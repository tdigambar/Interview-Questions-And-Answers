'use strict';

const express = require('express');

const app = express();

const PORT = Number(process.env.PORT) || 3000;
const HEARTBEAT_MS = 15000;
const EVENT_INTERVAL_MS = 1000;
// Explicit CORS allow-list (comma-separated). Default: Vite dev server.
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable('x-powered-by');

// Explicit CORS: echo the Origin back only if it is on the allow-list.
// EventSource sends no custom headers, so only GET and OPTIONS are needed.
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Every open connection, so they can be closed on shutdown
const clients = new Set();
let nextEventId = 1;

// GET /events - streams a JSON payload every second
app.get('/events', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no' // stop nginx from buffering the stream
  });

  // Tell the browser to wait 3s before reconnecting, and flush the headers now
  res.write('retry: 3000\n\n');
  res.flushHeaders();

  const sendEvent = () => {
    const payload = { time: new Date().toISOString(), value: Math.random() };
    // "id" lets the browser send Last-Event-ID when it reconnects
    res.write(`id: ${nextEventId++}\ndata: ${JSON.stringify(payload)}\n\n`);
  };

  sendEvent();
  const eventTimer = setInterval(sendEvent, EVENT_INTERVAL_MS);
  // A comment line keeps proxies from closing an idle connection
  const heartbeatTimer = setInterval(() => res.write(': heartbeat\n\n'), HEARTBEAT_MS);

  clients.add(res);

  // Runs when the client disconnects (tab closed, EventSource.close(), network drop)
  req.on('close', () => {
    clearInterval(eventTimer);
    clearInterval(heartbeatTimer);
    clients.delete(res);
    res.end();
  });
});

app.get('/', (req, res) => res.send('SSE example server. Use GET /events'));

const server = app.listen(PORT, () => {
  console.log(`SSE server listening on http://localhost:${PORT}`);
  console.log(`Allowed origins: ${ALLOWED_ORIGINS.join(', ')}`);
});

// Graceful shutdown: end open streams, otherwise server.close() waits forever
const shutdown = (signal) => {
  console.log(`${signal} received, closing ${clients.size} stream(s)...`);
  for (const res of clients) res.end();
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5000).unref();
};
process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
