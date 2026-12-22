# Express.js Interview Questions and Answers

Interview questions on Express.js, from routing and middleware basics to security, testing and production concerns. Examples target **Express 5** (the default `latest` release on npm since March 2025) on a current Node.js LTS, and use ES modules. Express 5 requires Node.js 18 or newer. Differences from Express 4 are called out where they matter, and question 15 lists them in one place.

Related: security concepts (CORS, CSRF, cookies, rate limiting, headers) are explained in the [Application Security guide](../security/README.md). Here they appear as Express implementations. Node core topics are in the [Node.js guide](../node/README.md).

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is Express.js and what does it add over Node's `http` module?](#1-what-is-expressjs-and-what-does-it-add-over-nodes-http-module)
  - [2. How do you install Express and create a basic server?](#2-how-do-you-install-express-and-create-a-basic-server)
  - [3. What is middleware in Express?](#3-what-is-middleware-in-express)
  - [4. What are the types of middleware?](#4-what-are-the-types-of-middleware)
  - [5. What is the difference between `app.use()`, `app.get()` and `app.all()`?](#5-what-is-the-difference-between-appuse-appget-and-appall)
  - [6. How do you handle different HTTP methods and chain handlers on one route?](#6-how-do-you-handle-different-http-methods-and-chain-handlers-on-one-route)
  - [7. How do you read route params, query strings and bodies?](#7-how-do-you-read-route-params-query-strings-and-bodies)
  - [8. What is the difference between `res.send()`, `res.json()` and `res.end()`?](#8-what-is-the-difference-between-ressend-resjson-and-resend)
  - [9. What is an Express Router and why use it?](#9-what-is-an-express-router-and-why-use-it)
  - [10. How do you serve static files?](#10-how-do-you-serve-static-files)
- [Intermediate Level](#intermediate-level)
  - [11. How do you parse request bodies, and what are the `req.body` pitfalls?](#11-how-do-you-parse-request-bodies-and-what-are-the-reqbody-pitfalls)
  - [12. How do you write custom middleware, including configurable middleware?](#12-how-do-you-write-custom-middleware-including-configurable-middleware)
  - [13. How do you handle errors in Express?](#13-how-do-you-handle-errors-in-express)
  - [14. What does `next()` do, and what are `next('route')` and `next(err)`?](#14-what-does-next-do-and-what-are-nextroute-and-nexterr)
  - [15. What changed between Express 4 and Express 5?](#15-what-changed-between-express-4-and-express-5)
  - [16. How do route path patterns work in Express 5?](#16-how-do-route-path-patterns-work-in-express-5)
  - [17. How do you validate request input?](#17-how-do-you-validate-request-input)
  - [18. How do you configure CORS?](#18-how-do-you-configure-cors)
  - [19. How do you handle file uploads?](#19-how-do-you-handle-file-uploads)
  - [20. How do cookies and sessions work, and which cookie flags matter?](#20-how-do-cookies-and-sessions-work-and-which-cookie-flags-matter)
  - [21. How do you implement authentication middleware?](#21-how-do-you-implement-authentication-middleware)
  - [22. What is the difference between `res.redirect()` and `res.render()`?](#22-what-is-the-difference-between-resredirect-and-resrender)
  - [23. How do you structure an Express project?](#23-how-do-you-structure-an-express-project)
  - [24. How should configuration and secrets be handled?](#24-how-should-configuration-and-secrets-be-handled)
- [Advanced Level](#advanced-level)
  - [25. What are the main security best practices for Express applications?](#25-what-are-the-main-security-best-practices-for-express-applications)
  - [26. How do you add rate limiting?](#26-how-do-you-add-rate-limiting)
  - [27. What does `trust proxy` do and why does it matter?](#27-what-does-trust-proxy-do-and-why-does-it-matter)
  - [28. How do you test an Express app?](#28-how-do-you-test-an-express-app)
  - [29. How do you shut down an Express server gracefully?](#29-how-do-you-shut-down-an-express-server-gracefully)
  - [30. How do you improve Express performance?](#30-how-do-you-improve-express-performance)
  - [31. How do you stream a response or send Server-Sent Events?](#31-how-do-you-stream-a-response-or-send-server-sent-events)
  - [32. How do you do logging and request tracing?](#32-how-do-you-do-logging-and-request-tracing)
  - [33. How do you handle request timeouts and slow clients?](#33-how-do-you-handle-request-timeouts-and-slow-clients)
  - [34. How do you version and paginate an API?](#34-how-do-you-version-and-paginate-an-api)
  - [35. How do you handle CSRF?](#35-how-do-you-handle-csrf)
  - [36. How do you deploy Express in production?](#36-how-do-you-deploy-express-in-production)
  - [37. When would you choose Express over Fastify, Koa, Hono or NestJS?](#37-when-would-you-choose-express-over-fastify-koa-hono-or-nestjs)
  - [38. How do you avoid common middleware ordering and "headers already sent" bugs?](#38-how-do-you-avoid-common-middleware-ordering-and-headers-already-sent-bugs)
- [Summary](#summary)

---

## Basic Level

### 1. What is Express.js and what does it add over Node's `http` module?

Express is a minimal web framework built on `node:http`. It adds:

- A routing layer (method + path matching, params, routers).
- A middleware pipeline for cross-cutting work (logging, auth, parsing).
- Helpers on the request and response (`req.query`, `res.json()`, `res.redirect()`, `res.sendFile()`).
- Built-in body parsers and static file serving.

It does not include an ORM, validation, auth or a template engine by default. Alternatives: Fastify (schema validation, faster serialization), Koa, Hono, NestJS (opinionated, can run on Express or Fastify).

### 2. How do you install Express and create a basic server?

```bash
npm install express
```

```javascript
// server.js (package.json has "type": "module")
import express from 'express';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello, World!' });
});

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, (error) => {
  // Express 5 passes startup errors (for example EADDRINUSE) to this callback
  if (error) throw error;
  console.log(`Listening on ${PORT}`);
});
```

Run with `node --watch server.js` during development. Node 20.6+ can load a `.env` file with `node --env-file=.env server.js`.

### 3. What is middleware in Express?

Middleware is a function `(req, res, next)` that runs between receiving a request and sending a response. It can read or change `req`/`res`, end the response, or call `next()` to pass control on. If it does neither, the request hangs.

Order matters. Middleware and routes run in the order they are registered, so body parsers, logging and auth must be registered before the routes that depend on them.

```javascript
app.use((req, res, next) => {
  req.startedAt = Date.now();
  next();
});
```

### 4. What are the types of middleware?

| Type | Registered with | Example |
| --- | --- | --- |
| Application-level | `app.use()`, `app.METHOD()` | logging, auth |
| Router-level | `router.use()`, `router.METHOD()` | per-resource validation |
| Error-handling | 4 arguments `(err, req, res, next)` | central error responder |
| Built-in | `express.json()`, `express.urlencoded()`, `express.static()`, `express.text()`, `express.raw()` | body parsing, static files |
| Third-party | `npm install` | `helmet`, `cors`, `morgan` or `pino-http`, `compression`, `multer`, `express-rate-limit`, `cookie-parser` |

`body-parser` is not needed as a separate dependency. Express includes it as `express.json()` and `express.urlencoded()`.

### 5. What is the difference between `app.use()`, `app.get()` and `app.all()`?

- `app.use(path?, fn)` matches any HTTP method and any URL that **starts with** `path` (default `/`). It strips the mount path from `req.url` inside the handler. Use it for middleware and mounting routers.
- `app.get(path, fn)` matches only GET (and HEAD) requests where the path matches **exactly**.
- `app.all(path, fn)` matches every method on an exact path. Useful for per-path guards.

```javascript
app.use('/api', apiRouter);          // /api, /api/users, /api/users/1
app.get('/api', handler);            // only GET /api
app.all('/secret', requireAdmin);    // every method on /secret
```

### 6. How do you handle different HTTP methods and chain handlers on one route?

```javascript
app.route('/users/:id')
  .get(getUser)
  .put(replaceUser)
  .patch(updateUser)
  .delete(deleteUser);
```

Use `app.get`, `app.post`, `app.put`, `app.patch`, `app.delete`. `app.route()` avoids repeating the path. Several handlers can be passed to one route: `app.post('/orders', auth, validate, createOrder)`. Express answers `HEAD` using the `GET` handler and `OPTIONS` with the allowed methods automatically.

### 7. How do you read route params, query strings and bodies?

```javascript
// GET /users/42?sort=name&tags=a&tags=b
app.get('/users/:id', (req, res) => {
  req.params.id;   // '42' (always a string)
  req.query.sort;  // 'name'
  req.query.tags;  // ['a', 'b']
});

app.post('/users', (req, res) => {
  req.body;        // parsed JSON, only if express.json() ran
});
```

Values are untrusted strings. A query value can also be an array or object (`?a=1&a=2`, `?a[b]=1` with the extended parser), so validate type before use. Convert and validate numbers explicitly (`Number.parseInt(id, 10)`).

To validate a param once for many routes, use `router.param('id', (req, res, next, id) => ...)`.

### 8. What is the difference between `res.send()`, `res.json()` and `res.end()`?

- `res.json(obj)` serializes with `JSON.stringify` (honoring the `json replacer`, `json spaces` settings) and sets `Content-Type: application/json`.
- `res.send(body)` picks `Content-Type` from the body type: string gives HTML, Buffer gives octet-stream, object gives JSON. It also sets `Content-Length` and `ETag`.
- `res.end()` is the raw Node method. It sends no headers or type inference, and is for streams or empty bodies.
- `res.sendStatus(404)` sends the status with its text as body.

Set the status with `res.status(201).json(data)`. In Express 5 `res.status()` only accepts integers from 100 to 999, and the 4.x forms `res.json(status, obj)`, `res.send(status)` and `res.sendfile()` were removed.

### 9. What is an Express Router and why use it?

`express.Router()` creates a mini-application with its own middleware and routes. Mount it under a prefix to split an app by feature.

```javascript
// routes/users.js
import { Router } from 'express';
const router = Router();

router.use(requireAuth);                 // applies only to this router
router.get('/', listUsers);
router.get('/:id', getUser);

export default router;

// app.js
import usersRouter from './routes/users.js';
app.use('/api/v1/users', usersRouter);
```

Pass `Router({ mergeParams: true })` when a child router needs params from the parent path (`/posts/:postId/comments`).

### 10. How do you serve static files?

```javascript
import path from 'node:path';

app.use(express.static(path.join(import.meta.dirname, 'public'), {
  maxAge: '1d',
  etag: true,
}));
// public/logo.png is served at /logo.png

app.use('/assets', express.static('public')); // served under /assets
```

`import.meta.dirname` is available from Node 20.11. In CommonJS use `__dirname`. Relative paths resolve against the process working directory, so build absolute paths. In production, a CDN or reverse proxy (nginx) normally serves static assets. Dotfiles are ignored by default.

---

## Intermediate Level

### 11. How do you parse request bodies, and what are the `req.body` pitfalls?

```javascript
app.use(express.json({ limit: '100kb' }));          // application/json
app.use(express.urlencoded({ extended: false }));   // HTML form posts
```

Pitfalls:

- In Express 5, `req.body` is `undefined` (not `{}`) when no parser matched. Destructuring `const { name } = req.body` then throws a `TypeError`. Guard with `req.body ?? {}` or validate the body.
- Parsers run only when the `Content-Type` matches. A client that omits `Content-Type: application/json` gets no parsed body.
- Registering the parser after the route means the route sees no body.
- `express.json()` is strict by default (objects and arrays only) and returns 400 for invalid JSON and 413 when over `limit`.
- Express 5 defaults `urlencoded` to `extended: false` (Node `querystring`). `extended: true` uses `qs` and allows nested objects, which widens the attack surface.
- Webhook signature checks need the raw bytes. Use `express.raw({ type: 'application/json' })` on that route, or the `verify` option, before JSON parsing.
- Never spread `req.body` into a database update or `Object.assign`. Pick allowed fields (mass assignment).

### 12. How do you write custom middleware, including configurable middleware?

```javascript
// Factory returns a middleware, so options can be passed in
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}

app.delete('/users/:id', requireAuth, requireRole('admin'), deleteUser);
```

Always either respond or call `next()`, and `return` after responding so the code below does not also run. Calling `next()` after sending a response leads to "Cannot set headers after they are sent".

### 13. How do you handle errors in Express?

An error-handling middleware has four parameters and is registered **after** all routes.

```javascript
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

app.get('/users/:id', async (req, res) => {
  const user = await db.users.find(req.params.id);
  if (!user) throw new HttpError(404, 'User not found');
  res.json(user);
});

// 404 for unmatched routes
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// central error handler
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);   // let Express close the connection
  const status = err.status ?? 500;
  if (status >= 500) req.log?.error(err);
  res.status(status).json({
    error: status >= 500 ? 'Internal Server Error' : err.message,
  });
});
```

**Express 5:** a rejected promise or thrown error from an `async` handler or middleware is passed to `next(err)` automatically. In Express 4 you needed `try/catch` plus `next(err)` or a wrapper such as `express-async-errors`. Errors in callbacks, timers or event emitters are still not caught. Pass them to `next(err)` yourself.

Do not leak stack traces or internal messages to clients in production. Express's default handler prints the stack unless `NODE_ENV=production`.

### 14. What does `next()` do, and what are `next('route')` and `next(err)`?

- `next()` continues to the next matching middleware or route handler.
- `next(err)` skips all non-error middleware and goes to the next error handler. (`next('route')` and `next('router')` are special strings, not errors.)
- `next('route')` skips the remaining handlers of the current route and moves to the next matching route.
- `next('router')` exits the current router and returns to the parent app.

```javascript
app.get('/users/:id', (req, res, next) => {
  if (req.params.id === 'me') return next('route');
  next();
}, getUserById);
app.get('/users/me', getCurrentUser);
```

### 15. What changed between Express 4 and Express 5?

| Area | Express 4 | Express 5 |
| --- | --- | --- |
| Async errors | Manual `next(err)` | Rejected promises forwarded to the error handler |
| Wildcards | `app.get('/*', ...)` | `app.get('/*splat', ...)`; use `/{*splat}` to also match `/` |
| Optional segment | `/:id?` | `/:id{/:sub}` braces syntax |
| Regex in string paths | `/:id(\\d+)` | Not supported; validate in the handler or use a RegExp object |
| `req.body` unparsed | `{}` | `undefined` |
| `urlencoded` default | `extended: true` | `extended: false` |
| `req.query` | Mutable property, `extended` parser | Getter (read only), `simple` parser by default |
| Removed | `app.del()`, `req.param()`, `res.sendfile()`, `res.json(status, obj)`, `res.send(status)`, `res.redirect('back')`, `app.param(fn)` | Use `app.delete()`, `req.params`/`req.query`/`req.body`, `res.sendFile()`, `res.status().json()`, `req.get('Referrer') ?? '/'` |
| `res.status()` | Any value | Integer 100-999 only |
| `app.listen` callback | No error argument | Receives startup error |
| `req.host` | Hostname without port | Includes the port |
| Node.js | 0.10+ | 18+ |

Migration: upgrade, run the official codemods (`npx @expressjs/codemod upgrade`), then fix route strings and `req.body` assumptions.

### 16. How do route path patterns work in Express 5?

Express 5 uses `path-to-regexp` v8. Patterns are plain strings, with no embedded regex.

```javascript
app.get('/users/:id', ...);              // named param
app.get('/files/*path', ...);            // wildcard, req.params.path is an array of segments
app.get('/docs{/:lang}', ...);           // optional: /docs and /docs/en
app.get('/flights/:from-:to', ...);      // params can sit next to a literal
app.get(/^\/user\/(\d+)$/, ...);         // RegExp objects still work
```

Characters `( ) [ ] ? + !` are reserved and must be escaped with `\\`. The old `?`, `*` and `+` modifiers and `(.*)` are gone, and an unnamed `*` is a startup error, which usually is the first failure seen after upgrading.

### 17. How do you validate request input?

Validate at the edge (body, params, query) with a schema library and return 400 or 422 with details. Common choices: Zod, Joi, Ajv (JSON Schema), express-validator.

```javascript
import { z } from 'zod';

const CreateUser = z.object({
  email: z.email(),
  age: z.coerce.number().int().min(0).optional(),
});

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: z.flattenError(result.error) });
  }
  req.valid = result.data;   // do not write to req.query in Express 5
  next();
};

app.post('/users', validate(CreateUser), createUser);
```

Use the parsed output (`req.valid`), not the raw body. Schemas strip or reject unknown keys, which blocks mass assignment. Never build SQL by string concatenation. Use parameterized queries.

### 18. How do you configure CORS?

The server only sends headers that tell the browser what it may allow. For how CORS works and common misconfigurations, see [Security question 10](../security/README.md#10-what-is-cors-and-what-are-common-misconfigurations).

```javascript
import cors from 'cors';

app.use(cors({
  origin: ['https://app.example.com'],   // never '*' together with credentials
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  credentials: true,
  maxAge: 600,
}));
```

The `cors` middleware answers the `OPTIONS` preflight. Register it before routes and before auth middleware, so preflights (which carry no credentials) are not rejected with 401.

### 19. How do you handle file uploads?

Use `multer` (multipart/form-data) or `busboy` for streaming. Limit size and type, and do not trust the client filename or MIME type.

```javascript
import multer from 'multer';

const upload = multer({
  storage: multer.memoryStorage(),            // or diskStorage / stream to S3
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) =>
    cb(null, ['image/png', 'image/jpeg'].includes(file.mimetype)),
});

app.post('/avatar', upload.single('avatar'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file' });
  res.status(201).json({ size: req.file.size });
});
```

Generate your own storage name (`crypto.randomUUID()`), keep uploads outside the static root, and for large files prefer direct-to-object-storage uploads with pre-signed URLs.

### 20. How do cookies and sessions work, and which cookie flags matter?

`cookie-parser` reads cookies, `res.cookie()` sets them, and `express-session` (or `cookie-session`) stores session state. With `express-session`, use a real store (Redis, database), not the default `MemoryStore`, which leaks memory and does not scale across processes.

```javascript
res.cookie('sid', value, {
  httpOnly: true,      // not readable by JavaScript (limits XSS impact)
  secure: true,        // HTTPS only
  sameSite: 'lax',     // CSRF mitigation; 'strict' is tighter
  maxAge: 60 * 60 * 1000,
});
```

Behind a proxy, set `app.set('trust proxy', 1)` or `secure` cookies will not be set because Express sees plain HTTP. Cookie-based auth needs CSRF protection (question 35). For what each flag does, see [Security question 13](../security/README.md#13-which-cookie-flags-should-session-cookies-use).

### 21. How do you implement authentication middleware?

```javascript
import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  const header = req.get('authorization') ?? '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Missing token' });
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],      // pin the algorithm
      issuer: 'my-api',
    });
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}
```

Use 401 when the caller is not authenticated and 403 when authenticated but not allowed. Keep access tokens short-lived with a refresh token, hash passwords with scrypt, argon2 or bcrypt, never store secrets in the token, and compare secrets with `crypto.timingSafeEqual`. Passport.js or a hosted identity provider (OIDC) is usually better than hand-rolled flows. For authentication versus authorization and for JWT pitfalls, see [Security question 6](../security/README.md#6-what-is-the-difference-between-authentication-and-authorization) and [question 29](../security/README.md#29-what-are-common-jwt-pitfalls).

### 22. What is the difference between `res.redirect()` and `res.render()`?

- `res.redirect(url)` sends a 302 (or the status you pass: 301, 303, 307, 308) with a `Location` header. The browser makes a new request. Use 303 after a POST (Post/Redirect/Get). Never redirect to an unvalidated user-supplied URL (open redirect).
- `res.render(view, data)` renders a template (EJS, Pug, Handlebars) configured with `app.set('view engine', ...)` and sends the HTML.

For JSON APIs neither is needed. `res.redirect('back')` was removed in Express 5.

### 23. How do you structure an Express project?

Separate the app from the server so tests can import the app without opening a port, and split code by feature or by layer.

```text
src/
  app.js            # builds and exports the Express app (no listen)
  server.js         # imports app, calls listen, handles shutdown signals
  config/           # env parsing and validation
  modules/
    users/
      users.routes.js       # HTTP: paths, middleware
      users.controller.js   # HTTP: req/res mapping
      users.service.js      # business logic, no req/res
      users.repository.js   # data access
  middleware/       # auth, error handler, validation
test/
```

Rules of thumb: controllers stay thin, services do not import `express`, configuration is read and validated once at startup, and a single error handler formats all error responses.

### 24. How should configuration and secrets be handled?

Read configuration from environment variables, validate it at startup, and fail fast if it is invalid. Do not commit `.env` files.

```javascript
import { z } from 'zod';

export const config = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.url(),
  JWT_SECRET: z.string().min(32),
}).parse(process.env);
```

Load a local file with `node --env-file=.env server.js` (Node 20.6+). In production, use the platform's secret store (Kubernetes secrets, AWS Secrets Manager, etc.). Set `NODE_ENV=production`, which makes Express and many libraries cache views and hide error details.

---

## Advanced Level

### 25. What are the main security best practices for Express applications?

Express-specific measures:

- `helmet()` for security headers (CSP, HSTS, `X-Content-Type-Options`). It also removes `X-Powered-By` (otherwise `app.disable('x-powered-by')`).
- Rate limiting with `express-rate-limit`, stricter on login and password-reset routes (question 26).
- Validate all input with schemas (question 17), and limit body size (`express.json({ limit })`).
- Restrict CORS to known origins (question 18). Add CSRF protection when using cookies (question 35).
- Set `trust proxy` correctly (question 27).
- With `res.sendFile`, pass a `root` option and never a raw user path, to prevent path traversal.
- Reject `$`-keys in request bodies to prevent NoSQL operator injection, and do not deep-merge untrusted objects into your own.
- Keep dependencies patched (`npm audit`, `npm ci` with a lockfile).

```javascript
import helmet from 'helmet';
app.use(helmet());
```

The underlying concepts are in the [Application Security guide](../security/README.md): [SQL injection](../security/README.md#21-what-is-sql-injection-and-how-do-you-prevent-it), [XSS](../security/README.md#7-what-is-cross-site-scripting-xss-and-how-do-you-prevent-it), [security headers](../security/README.md#15-which-security-headers-should-a-web-application-send), [SSRF](../security/README.md#34-what-is-ssrf-and-how-do-you-defend-against-it), [prototype pollution](../security/README.md#17-what-is-prototype-pollution) and [secrets management](../security/README.md#40-how-should-secrets-and-keys-be-managed).

### 26. How do you add rate limiting?

```javascript
import { rateLimit } from 'express-rate-limit';

app.set('trust proxy', 1);   // required behind one proxy, otherwise all users share the proxy IP

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
});
app.use('/api', limiter);
```

The default store is in process memory. With several instances, use a shared store (Redis) or enforce limits at the gateway or CDN. Rate limiting by IP alone is weak against distributed attacks. Also limit by user or API key, and use a stricter limit on login routes. The algorithms (token bucket, sliding window and others) are in [System Design question 14](../system-design/README.md#14-what-are-the-rate-limiting-algorithms), and the security angle is in [Security question 26](../security/README.md#26-how-do-you-prevent-brute-force-and-credential-stuffing).

### 27. What does `trust proxy` do and why does it matter?

Behind a load balancer or reverse proxy, the socket address is the proxy's. With `app.set('trust proxy', n)`, Express reads `X-Forwarded-For`, `X-Forwarded-Proto` and `X-Forwarded-Host` to set `req.ip`, `req.protocol` and `req.hostname`. This affects rate limiting, logging, `secure` cookies and redirects.

Set it to the exact number of proxy hops (or a subnet list), not `true`. `true` trusts the leftmost header value, which any client can spoof.

### 28. How do you test an Express app?

Export the app without calling `listen`, then call it with `supertest` using the built-in test runner (stable since Node 20).

```javascript
// app.test.js  (run with: node --test)
import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from './app.js';

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health').expect(200);
  assert.deepEqual(res.body, { status: 'ok' });
});
```

Test the error path, validation failures and auth separately. Mock only external boundaries (DB, HTTP clients) with `t.mock` from `node:test` or a fake in-memory repository. Jest and Vitest work equally well. Coverage: `node --test --experimental-test-coverage`.

Without `supertest`, start the server on port 0 (`app.listen(0)`) and use the global `fetch`.

### 29. How do you shut down an Express server gracefully?

`app.listen()` returns the Node `http.Server`, so graceful shutdown is the same as in plain Node: on `SIGTERM`, stop accepting connections with `server.close()`, drop idle keep-alive sockets with `server.closeIdleConnections()`, close pools, and force-close with `server.closeAllConnections()` after a grace period. See the full example in [Node.js question 37](../node/README.md#37-how-do-you-shut-down-a-nodejs-service-gracefully). Also expose a readiness endpoint that starts failing during shutdown so the load balancer stops routing new traffic.

### 30. How do you improve Express performance?

- Never block the event loop: avoid `*Sync` APIs, heavy JSON work and CPU loops in handlers. Offload to worker threads or a queue.
- Use `compression` only if the proxy or CDN does not already compress.
- Cache: HTTP caching (`ETag`, `Cache-Control`), and Redis or in-memory LRU for hot data.
- Use connection pooling for databases and keep-alive for outgoing HTTP.
- Paginate lists, select only needed columns, and add indexes.
- Stream large responses instead of buffering them.
- Run `NODE_ENV=production`, one process per core (cluster, PM2, or container replicas), and profile with `--cpu-prof` or `clinic` before optimizing.
- Use structured, asynchronous logging (`pino`). `console.log` to a pipe can be slow under load.

### 31. How do you stream a response or send Server-Sent Events?

`res` is a writable stream. Use `pipeline` so errors and client disconnects clean up the source.

```javascript
import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

app.get('/report.csv', async (req, res) => {
  res.type('text/csv');
  await pipeline(createReadStream('report.csv'), res);
});

// Server-Sent Events
app.get('/events', (req, res) => {
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });
  res.flushHeaders();
  const timer = setInterval(() => res.write(`data: ${Date.now()}\n\n`), 1000);
  req.on('close', () => clearInterval(timer));
});
```

Do not use `compression` on SSE routes without flushing. It buffers output.

### 32. How do you do logging and request tracing?

Use a structured JSON logger (`pino` with `pino-http`) and attach a request ID to each log line. `AsyncLocalStorage` carries it across `await`s without passing it through every function.

```javascript
import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';

export const als = new AsyncLocalStorage();

app.use((req, res, next) => {
  const id = req.get('x-request-id') ?? randomUUID();
  res.set('x-request-id', id);
  als.run({ id }, next);
});

// anywhere later: als.getStore()?.id
```

Never log passwords, tokens or full request bodies. Redact fields (pino `redact`). For distributed tracing use OpenTelemetry.

### 33. How do you handle request timeouts and slow clients?

Node's HTTP server has its own limits: `server.headersTimeout`, `server.requestTimeout` (default 300 s since Node 18), `server.keepAliveTimeout` (default 5 s) and `server.timeout`. Tune them, and keep `keepAliveTimeout` higher than the load balancer's idle timeout to avoid 502s.

For slow downstream calls, pass a deadline to outgoing requests:

```javascript
app.get('/proxy', async (req, res) => {
  const upstream = await fetch('https://api.example.com/data', {
    signal: AbortSignal.timeout(3000),   // rejects with TimeoutError
  });
  res.status(upstream.status).json(await upstream.json());
});
```

Express has no built-in per-route timeout. Use `connect-timeout` carefully, because it does not stop work already started, so prefer `AbortSignal`s that propagate cancellation.

### 34. How do you version and paginate an API?

- Versioning: URL prefix (`/api/v1`) mounted through routers is the simplest. Alternatives are a header or media type. Avoid breaking changes inside a version.
- Pagination: prefer cursor (keyset) pagination for large or changing data. Offset (`?page=&limit=`) is simple but slow on deep pages and can skip rows.

```javascript
app.get('/api/v1/posts', async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 20, 100);   // cap it
  const rows = await db.posts.afterId(req.query.cursor, limit + 1);
  const hasMore = rows.length > limit;
  const items = rows.slice(0, limit);
  res.json({ items, nextCursor: hasMore ? items.at(-1).id : null });
});
```

### 35. How do you handle CSRF?

The attack and the general defenses (`SameSite` cookies, anti-CSRF tokens, `Origin` / `Sec-Fetch-Site` checks) are in [Security question 9](../security/README.md#9-what-is-csrf-and-how-do-you-prevent-it). In Express, set `SameSite` on the session cookie (question 20) and add a token or an Origin check for state-changing routes. APIs that use `Authorization: Bearer` headers sent from JavaScript are not CSRF-prone. The old `csurf` package is deprecated. Use `csrf-csrf` or `csrf-sync`, or implement the Origin check yourself.

### 36. How do you deploy Express in production?

- Run behind a reverse proxy or load balancer (nginx, ALB) for TLS, compression, static assets and request buffering.
- Set `NODE_ENV=production` and `trust proxy`.
- Use a process manager or orchestrator (Docker + Kubernetes, PM2) with health checks and automatic restarts. Handle `SIGTERM` (question 29).
- Use one container per process and scale replicas, instead of `cluster` inside containers.
- Centralize logs and metrics. Pin Node to an LTS version in the Docker image and use `npm ci --omit=dev`.

### 37. When would you choose Express over Fastify, Koa, Hono or NestJS?

| Framework | Notes |
| --- | --- |
| Express | Largest ecosystem and hiring pool, minimal, slower serialization, no schema validation built in |
| Fastify | JSON Schema validation and serialization, plugin encapsulation, higher throughput, good TypeScript support |
| Koa | Smaller core by the Express authors, async-first, you assemble the rest |
| Hono | Tiny, Web-standard `Request`/`Response`, runs on Node, Deno, Bun and edge runtimes |
| NestJS | Opinionated, dependency injection and decorators, runs on Express or Fastify |

Pick Express for familiarity, ecosystem and simple services. Pick Fastify or Hono when throughput, built-in validation or portability matter. Benchmarks depend heavily on the workload, so measure your own.

### 38. How do you avoid common middleware ordering and "headers already sent" bugs?

Typical order: security headers and CORS, request ID and logging, body parsers, rate limiting, auth, routes, 404 handler, error handler.

Common causes of `ERR_HTTP_HEADERS_SENT`:

- Sending a response and then calling `next()` or sending again. Use `return res.json(...)`.
- Responding inside a callback or promise after the handler already responded.
- Throwing after streaming has started. In the error handler, check `res.headersSent` and delegate to `next(err)`.

---

## Summary

Know how the middleware chain and ordering work, what changed in Express 5 (async errors, path syntax, `req.body`, removed APIs), and how to validate, secure, test and shut down a service. Prepare to explain each trade-off with a short code example.
