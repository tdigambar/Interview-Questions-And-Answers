import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runAgent } from './tool-loop.mjs';

const tools = {
  get_order: {
    run: async ({ orderId }) => {
      if (orderId !== 'A1') throw new Error('Order not found');
      return { orderId, status: 'shipped' };
    },
  },
};

// Scripted mock model: first asks for a tool, then answers using the tool result.
function scriptedModel(script) {
  let i = 0;
  return async (messages) => script[i++](messages);
}

test('calls a tool, then answers from the result', async () => {
  const model = scriptedModel([
    () => ({ tool_calls: [{ id: 'c1', name: 'get_order', arguments: '{"orderId":"A1"}' }] }),
    (messages) => ({ content: `Your order is ${JSON.parse(messages.at(-1).content).status}.` }),
  ]);
  const res = await runAgent({ model, tools, messages: [{ role: 'user', content: 'Where is A1?' }] });
  assert.equal(res.answer, 'Your order is shipped.');
  assert.equal(res.steps, 2);
});

test('tool errors and unknown tools are returned to the model', async () => {
  const seen = [];
  const model = scriptedModel([
    () => ({ tool_calls: [{ id: 'c1', name: 'get_order', arguments: { orderId: 'ZZ' } }, { id: 'c2', name: 'delete_db', arguments: {} }] }),
    (messages) => { seen.push(...messages.filter((m) => m.role === 'tool').map((m) => m.content)); return { content: 'Sorry, I could not find it.' }; },
  ]);
  await runAgent({ model, tools, messages: [{ role: 'user', content: 'x' }] });
  assert.deepEqual(seen, ['{"error":"Order not found"}', '{"error":"Unknown tool: delete_db"}']);
});

test('stops after maxSteps', async () => {
  const model = async () => ({ tool_calls: [{ id: 'c', name: 'get_order', arguments: { orderId: 'A1' } }] });
  await assert.rejects(runAgent({ model, tools, messages: [], maxSteps: 3 }), /within 3 steps/);
});