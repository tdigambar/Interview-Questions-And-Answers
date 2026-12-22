import http from 'node:http';

async function readJson(req, limit = 100_000) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw Object.assign(new Error('Body too large'), { status: 413 });
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

// Streams tokens from any OpenAI-compatible /chat/completions endpoint to the
// browser as Server-Sent Events.
export function createChatServer({ baseUrl, apiKey, model }) {
  return http.createServer(async (req, res) => {
    if (req.method !== 'POST' || req.url !== '/chat') {
      res.writeHead(404).end();
      return;
    }
    const controller = new AbortController();
    // If the client disconnects before we finish, stop paying for tokens.
    res.on('close', () => {
      if (!res.writableFinished) controller.abort();
    });
    try {
      const { messages } = await readJson(req);
      if (!Array.isArray(messages) || messages.length === 0) {
        res.writeHead(400).end('messages required');
        return;
      }
      const upstream = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model, messages, stream: true }),
        signal: controller.signal,
      });
      if (!upstream.ok) {
        // Do not forward upstream error bodies to the browser.
        res.writeHead(502).end('upstream error');
        return;
      }
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive' });
      const decoder = new TextDecoder();
      let buffer = '';
      for await (const chunk of upstream.body) {
        buffer += decoder.decode(chunk, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop(); // keep the incomplete tail
        for (const event of events) {
          const line = event.split('\n').find((l) => l.startsWith('data: '));
          if (!line) continue;
          const data = line.slice(6).trim();
          if (data === '[DONE]') continue;
          const token = JSON.parse(data).choices?.[0]?.delta?.content;
          if (token) res.write(`data: ${JSON.stringify({ token })}\n\n`);
        }
      }
      res.write('event: done\ndata: {}\n\n');
      res.end();
    } catch (err) {
      if (err.name === 'AbortError') return;
      if (!res.headersSent) res.writeHead(err.status ?? 500).end('error');
      else res.end(); // headers already sent: just close the stream
    }
  });
}