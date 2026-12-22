import assert from 'node:assert/strict';
import http from 'node:http';
import { test } from 'node:test';
import { createChatServer } from './chat-server.mjs';

const listen = (server) => new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));

// Mock OpenAI-compatible upstream that streams three tokens.
function createMockLlm({ fail = false } = {}) {
  const state = { aborted: false, lastBody: null };
  const server = http.createServer(async (req, res) => {
    let body = '';
    for await (const c of req) body += c;
    state.lastBody = JSON.parse(body);
    if (fail) return void res.writeHead(429).end('rate limited');
    res.writeHead(200, { 'content-type': 'text/event-stream' });
    res.on('close', () => { if (!res.writableFinished) state.aborted = true; });
    for (const t of ['Hel', 'lo', '!']) res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: t } }] })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
  });
  return { server, state };
}

test('streams tokens as SSE', async () => {
  const llm = createMockLlm();
  const llmPort = await listen(llm.server);
  const app = createChatServer({ baseUrl: `http://127.0.0.1:${llmPort}`, apiKey: 'test', model: 'mock' });
  const port = await listen(app);
  const res = await fetch(`http://127.0.0.1:${port}/chat`, {
    method: 'POST',
    body: JSON.stringify({ messages: [{ role: 'user', content: 'hi' }] }),
  });
  assert.equal(res.headers.get('content-type'), 'text/event-stream');
  const text = await res.text();
  const tokens = [...text.matchAll(/^data: (\{"token".*)$/gm)].map((m) => JSON.parse(m[1]).token);
  assert.equal(tokens.join(''), 'Hello!');
  assert.ok(text.includes('event: done'));
  assert.equal(llm.state.lastBody.stream, true);
  app.close(); llm.server.close();
});

test('maps upstream failure to 502 without leaking the body', async () => {
  const llm = createMockLlm({ fail: true });
  const llmPort = await listen(llm.server);
  const app = createChatServer({ baseUrl: `http://127.0.0.1:${llmPort}`, apiKey: 'test', model: 'mock' });
  const port = await listen(app);
  const res = await fetch(`http://127.0.0.1:${port}/chat`, { method: 'POST', body: JSON.stringify({ messages: [{ role: 'user', content: 'hi' }] }) });
  assert.equal(res.status, 502);
  assert.equal(await res.text(), 'upstream error');
  app.close(); llm.server.close();
});

test('rejects empty messages', async () => {
  const app = createChatServer({ baseUrl: 'http://127.0.0.1:1', apiKey: 'x', model: 'm' });
  const port = await listen(app);
  const res = await fetch(`http://127.0.0.1:${port}/chat`, { method: 'POST', body: JSON.stringify({ messages: [] }) });
  assert.equal(res.status, 400);
  app.close();
});