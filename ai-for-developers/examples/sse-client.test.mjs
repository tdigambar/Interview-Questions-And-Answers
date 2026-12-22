import assert from 'node:assert/strict';
import http from 'node:http';
import { test } from 'node:test';
import { createChatServer } from './chat-server.mjs';
import { parseSse, streamChat } from './sse-client.mjs';

const listen = (server) => new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));

test('parseSse reassembles frames split across chunks', async () => {
  const encoder = new TextEncoder();
  const pieces = ['data: {"token":"He', 'llo"}\n', '\ndata: {"token":"!"}\n\nevent: done\nda', 'ta: {}\n\n'];
  const body = new ReadableStream({
    start(controller) {
      for (const p of pieces) controller.enqueue(encoder.encode(p));
      controller.close();
    },
  });
  const events = [];
  for await (const e of parseSse(body)) events.push(e);
  assert.deepEqual(events.map((e) => e.event), ['message', 'message', 'done']);
  assert.equal(JSON.parse(events[0].data).token, 'Hello');
});

test('streamChat yields tokens from the chat server', async () => {
  const llm = http.createServer(async (req, res) => {
    for await (const _ of req); // drain the request body
    res.writeHead(200, { 'content-type': 'text/event-stream' });
    for (const t of ['Hi', ' there']) res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: t } }] })}\n\n`);
    res.end('data: [DONE]\n\n');
  });
  const llmPort = await listen(llm);
  const app = createChatServer({ baseUrl: `http://127.0.0.1:${llmPort}`, apiKey: 'k', model: 'm' });
  const port = await listen(app);
  const tokens = [];
  for await (const t of streamChat(`http://127.0.0.1:${port}/chat`, [{ role: 'user', content: 'x' }])) tokens.push(t);
  assert.equal(tokens.join(''), 'Hi there');
  app.close(); llm.close();
});