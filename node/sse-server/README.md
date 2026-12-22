# SSE example (Node.js)

A minimal Server-Sent Events (SSE) server using Express. `GET /events` streams a JSON payload every second.

## Files

- `server.js`: the server.
- `package.json`: depends only on `express`.

## Run

```bash
npm install
npm start
```

The server listens on `http://localhost:3000`. Try it:

```bash
curl -N http://localhost:3000/events
```

Each message looks like this:

```
id: 1
data: {"time":"2026-12-01T10:00:00.000Z","value":0.42}

```

Browser client:

```javascript
const es = new EventSource('http://localhost:3000/events');
es.onmessage = (e) => console.log(JSON.parse(e.data));
es.onerror = () => console.log('connection lost, the browser retries automatically');
```

The React demo in `react/examples/sse-demo.jsx` uses the same endpoint.

## Configuration

| Variable | Default | Purpose |
|----------|---------|---------|
| `PORT` | `3000` | HTTP port |
| `ALLOWED_ORIGINS` | `http://localhost:5173` | Comma-separated browser origins allowed by CORS |

PowerShell example: `$env:ALLOWED_ORIGINS = "http://localhost:5173,http://localhost:3001"; npm start`

## What the server does

- Sends `Content-Type: text/event-stream`, `Cache-Control: no-cache, no-transform`, `Connection: keep-alive`, and flushes the headers immediately.
- Sets `retry: 3000` so the browser waits 3 seconds before reconnecting, and numbers each message with `id:`.
- Sends a `: heartbeat` comment every 15 seconds so proxies do not close idle connections.
- Listens for the request `close` event, stops that client's timers and removes it, so disconnects do not leak intervals.
- Answers CORS explicitly: it echoes the `Origin` header only if it is in `ALLOWED_ORIGINS`.
- On `SIGINT` / `SIGTERM` it ends the open streams and exits.

Note: SSE is one-way (server to client). `EventSource` cannot send custom headers; use cookies or a query-string token for authentication.
