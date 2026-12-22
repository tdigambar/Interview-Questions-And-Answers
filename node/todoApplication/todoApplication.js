// todoApplication.js
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ==================== CONFIGURATION ====================
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'todoapp';
const COLLECTION_NAME = 'todos';
const PORT = process.env.PORT || 5000;
// Comma-separated list of allowed browser origins (explicit, not "*")
const CORS_ORIGINS = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const PRIORITIES = ['low', 'medium', 'high'];
const SORTABLE_FIELDS = ['createdAt', 'updatedAt', 'title', 'priority', 'dueDate', 'completed'];
const MAX_PAGE_SIZE = 100;

// ==================== MIDDLEWARE ====================
app.use(express.json({ limit: '100kb' }));
app.use(cors({ origin: CORS_ORIGINS }));

// ==================== DATABASE ====================
let client;
let todosCollection;

const connectDB = async () => {
  if (todosCollection) return todosCollection;

  client = new MongoClient(MONGODB_URI);
  await client.connect();
  const db = client.db(DB_NAME);
  todosCollection = db.collection(COLLECTION_NAME);

  // Indexes for filtering, sorting and text search
  await todosCollection.createIndex({ title: 'text', description: 'text' });
  await todosCollection.createIndex({ completed: 1 });
  await todosCollection.createIndex({ priority: 1 });
  await todosCollection.createIndex({ createdAt: -1 });

  return todosCollection;
};

const closeDB = async () => {
  if (client) await client.close();
  client = undefined;
  todosCollection = undefined;
};

// Fail fast with 503 when the database is not connected yet
app.use('/api', (req, res, next) => {
  if (!todosCollection) {
    return res.status(503).json({ success: false, message: 'Database not connected' });
  }
  next();
});

// ==================== HELPERS ====================
const sendServerError = (res, message, error) => {
  // Log details server-side; never leak internals to the client
  console.error(`${message}:`, error);
  res.status(500).json({ success: false, message });
};

const isValidObjectId = (id) => ObjectId.isValid(id) && String(new ObjectId(id)) === id;

// partial = true is used by PUT: only validate the fields that were sent
const validateTodo = (data, { partial = false } = {}) => {
  const errors = [];
  const { title, description, priority, completed, dueDate, tags } = data;

  if (title === undefined || title === null) {
    if (!partial) errors.push('Title is required');
  } else if (typeof title !== 'string') {
    errors.push('Title must be a string');
  } else {
    const trimmed = title.trim();
    if (trimmed.length === 0) errors.push('Title is required');
    else if (trimmed.length < 3) errors.push('Title must be at least 3 characters');
    else if (trimmed.length > 100) errors.push('Title cannot exceed 100 characters');
  }

  if (description !== undefined && description !== null) {
    if (typeof description !== 'string') errors.push('Description must be a string');
    else if (description.length > 500) errors.push('Description cannot exceed 500 characters');
  }

  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    errors.push('Priority must be low, medium, or high');
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    errors.push('Completed must be a boolean');
  }

  if (dueDate !== undefined && dueDate !== null && dueDate !== '') {
    if (Number.isNaN(new Date(dueDate).getTime())) errors.push('Due date must be a valid date');
  }

  if (tags !== undefined) {
    if (!Array.isArray(tags) || tags.length > 20 || tags.some((t) => typeof t !== 'string' || t.length > 50)) {
      errors.push('Tags must be an array of at most 20 strings (max 50 characters each)');
    }
  }

  return errors;
};

const sendValidationError = (res, errors) =>
  res.status(400).json({ success: false, message: 'Validation failed', errors });

const sendInvalidId = (res) =>
  res.status(400).json({ success: false, message: 'Invalid todo ID format' });

const sendNotFound = (res) =>
  res.status(404).json({ success: false, message: 'Todo not found' });

// ==================== ROUTES ====================
// NOTE: static paths (/overdue, /stats/summary, /completed/all) are declared
// before "/:id" routes so Express does not treat them as an id.

// 1. CREATE - Add new todo
app.post('/api/todos', async (req, res) => {
  try {
    const errors = validateTodo(req.body);
    if (errors.length > 0) return sendValidationError(res, errors);

    const { title, description, priority, dueDate, tags } = req.body;
    const now = new Date();
    const newTodo = {
      title: title.trim(),
      description: description?.trim() || '',
      completed: false,
      priority: priority || 'medium',
      dueDate: dueDate ? new Date(dueDate) : null,
      tags: tags || [],
      createdAt: now,
      updatedAt: now
    };

    const result = await todosCollection.insertOne(newTodo);

    res.status(201).json({
      success: true,
      message: 'Todo created successfully',
      data: { _id: result.insertedId, ...newTodo }
    });
  } catch (error) {
    sendServerError(res, 'Error creating todo', error);
  }
});

// 2. READ - Get all todos with filtering, pagination, sorting and search
app.get('/api/todos', async (req, res) => {
  try {
    const { completed, priority, search, sortBy = 'createdAt', order = 'desc' } = req.query;

    // Query-string values can be arrays/objects (e.g. ?priority[$ne]=x), so
    // accept plain strings only to prevent operator injection.
    const isString = (v) => typeof v === 'string';
    if ([completed, priority, search, sortBy, order].some((v) => v !== undefined && !isString(v))) {
      return res.status(400).json({ success: false, message: 'Invalid query parameters' });
    }

    const filter = {};
    if (completed !== undefined) filter.completed = completed === 'true';
    if (priority) filter.priority = priority;
    if (search) filter.$text = { $search: search };

    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), MAX_PAGE_SIZE);
    const skip = (page - 1) * limit;

    const sortField = SORTABLE_FIELDS.includes(sortBy) ? sortBy : 'createdAt';
    const sortOptions = { [sortField]: order === 'asc' ? 1 : -1 };

    const [todos, total] = await Promise.all([
      todosCollection.find(filter).sort(sortOptions).skip(skip).limit(limit).toArray(),
      todosCollection.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      count: todos.length,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      data: todos
    });
  } catch (error) {
    sendServerError(res, 'Error fetching todos', error);
  }
});

// 3. READ - Get overdue todos (must be declared before "/api/todos/:id")
app.get('/api/todos/overdue', async (req, res) => {
  try {
    const overdueTodos = await todosCollection
      .find({ completed: false, dueDate: { $lt: new Date(), $ne: null } })
      .toArray();

    res.status(200).json({ success: true, count: overdueTodos.length, data: overdueTodos });
  } catch (error) {
    sendServerError(res, 'Error fetching overdue todos', error);
  }
});

// 4. READ - Get statistics
app.get('/api/todos/stats/summary', async (req, res) => {
  try {
    const [total, completed, byPriority] = await Promise.all([
      todosCollection.countDocuments({}),
      todosCollection.countDocuments({ completed: true }),
      todosCollection.aggregate([{ $group: { _id: '$priority', count: { $sum: 1 } } }]).toArray()
    ]);

    const priorityStats = Object.fromEntries(byPriority.map((item) => [item._id, item.count]));

    res.status(200).json({
      success: true,
      data: { total, completed, pending: total - completed, byPriority: priorityStats }
    });
  } catch (error) {
    sendServerError(res, 'Error fetching statistics', error);
  }
});

// 5. DELETE - Delete all completed todos
app.delete('/api/todos/completed/all', async (req, res) => {
  try {
    const result = await todosCollection.deleteMany({ completed: true });

    res.status(200).json({
      success: true,
      message: `${result.deletedCount} completed todo(s) deleted`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    sendServerError(res, 'Error deleting completed todos', error);
  }
});

// 6. READ - Get single todo by ID
app.get('/api/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return sendInvalidId(res);

    const todo = await todosCollection.findOne({ _id: new ObjectId(id) });
    if (!todo) return sendNotFound(res);

    res.status(200).json({ success: true, data: todo });
  } catch (error) {
    sendServerError(res, 'Error fetching todo', error);
  }
});

// 7. UPDATE - Update todo by ID (only the fields that are sent)
app.put('/api/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return sendInvalidId(res);

    const errors = validateTodo(req.body, { partial: true });
    if (errors.length > 0) return sendValidationError(res, errors);

    const { title, description, completed, priority, dueDate, tags } = req.body;
    const updateData = { updatedAt: new Date() };
    if (title !== undefined && title !== null) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description ? description.trim() : '';
    if (completed !== undefined) updateData.completed = completed;
    if (priority !== undefined) updateData.priority = priority;
    if (dueDate !== undefined) updateData.dueDate = dueDate ? new Date(dueDate) : null;
    if (tags !== undefined) updateData.tags = tags;

    // MongoDB driver v6 returns the document itself (or null), not { value }
    const updated = await todosCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );
    if (!updated) return sendNotFound(res);

    res.status(200).json({ success: true, message: 'Todo updated successfully', data: updated });
  } catch (error) {
    sendServerError(res, 'Error updating todo', error);
  }
});

// 8. PATCH - Toggle todo completion status (atomic, single round trip)
app.patch('/api/todos/:id/toggle', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return sendInvalidId(res);

    // An aggregation-pipeline update lets MongoDB flip the flag atomically
    const updated = await todosCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      [{ $set: { completed: { $not: ['$completed'] }, updatedAt: '$$NOW' } }],
      { returnDocument: 'after' }
    );
    if (!updated) return sendNotFound(res);

    res.status(200).json({ success: true, message: 'Todo status toggled successfully', data: updated });
  } catch (error) {
    sendServerError(res, 'Error toggling todo status', error);
  }
});

// 9. DELETE - Delete todo by ID
app.delete('/api/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) return sendInvalidId(res);

    const deleted = await todosCollection.findOneAndDelete({ _id: new ObjectId(id) });
    if (!deleted) return sendNotFound(res);

    res.status(200).json({ success: true, message: 'Todo deleted successfully', data: deleted });
  } catch (error) {
    sendServerError(res, 'Error deleting todo', error);
  }
});

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    database: todosCollection ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Error handling middleware (4 arguments are required by Express)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Invalid JSON body' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ success: false, message: 'Request body too large' });
  }
  sendServerError(res, 'Something went wrong!', err);
});

// ==================== SERVER LIFECYCLE ====================
const startServer = async (port = PORT) => {
  await connectDB();
  console.log('MongoDB connected');

  const server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
    console.log(`API available at http://localhost:${port}/api/todos`);
  });

  const shutdown = (signal) => {
    console.log(`${signal} received, shutting down...`);
    server.close(async () => {
      await closeDB();
      process.exit(0);
    });
    // Force exit if connections do not drain in time
    setTimeout(() => process.exit(1), 10000).unref();
  };
  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));

  return server;
};

// Only start listening when run directly (`node todoApplication.js`),
// not when imported by the tests.
if (require.main === module) {
  startServer().catch((error) => {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  });
}

module.exports = { app, connectDB, closeDB, startServer };