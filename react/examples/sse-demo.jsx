import { useEffect, useState } from 'react';

const MAX_EVENTS = 50;

/**
 * Subscribes to GET /events from node/sse-server/server.js.
 * The server sends one JSON payload per second: { time, value }, with an `id:` line.
 * Run the server (`node server.js`, port 3000) and the Vite dev server (port 5173,
 * the server's default CORS allow-list). EventSource needs an absolute URL when the
 * page and the API are on different origins.
 */
export default function SSEDemo({ url = 'http://localhost:3000/events' }) {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState('connecting');

  useEffect(() => {
    const es = new EventSource(url);

    es.onopen = () => setStatus('open');

    es.onmessage = (e) => {
      let data;
      try {
        data = JSON.parse(e.data);
      } catch {
        data = e.data;
      }
      // lastEventId comes from the server's `id:` line, so it is a stable key
      const entry = { id: e.lastEventId, data };
      setEvents((prev) => [entry, ...prev].slice(0, MAX_EVENTS));
    };

    // EventSource reconnects by itself (the server sends `retry: 3000`).
    // Closing here would stop that, so only report the state.
    es.onerror = () => {
      setStatus(es.readyState === EventSource.CLOSED ? 'closed' : 'reconnecting');
    };

    return () => es.close();
  }, [url]);

  return (
    <section aria-labelledby="sse-title">
      <h3 id="sse-title">Server-Sent Events Demo</h3>
      <p>
        Connected to: {url} (<span role="status">{status}</span>)
      </p>
      <ul>
        {events.map((ev) => (
          <li key={ev.id}>
            {typeof ev.data === 'object' ? JSON.stringify(ev.data) : String(ev.data)}
          </li>
        ))}
      </ul>
    </section>
  );
}
