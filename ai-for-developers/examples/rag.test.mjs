import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answer, ingest, InMemoryVectorStore } from './rag.mjs';

const docs = [
  { id: 'refunds', title: 'Refund policy', tenant: 'acme', text: 'Refunds are issued within 14 days of purchase.\n\nDigital goods are refundable only if not downloaded.' },
  { id: 'shipping', title: 'Shipping', tenant: 'acme', text: 'Standard shipping takes 3 to 5 business days.' },
  { id: 'other', title: 'Other tenant refunds', tenant: 'globex', text: 'Globex refunds take 30 days.' },
];

// Fake generator: echoes the first context line so the test can see what the model received.
const generate = async (messages) => `Based on context: ${messages[1].content.split('\n')[1]} [1]`;

test('retrieves the relevant chunk and cites it', async () => {
  const store = new InMemoryVectorStore();
  await ingest(store, docs);
  const res = await answer(store, 'How many days until refunds are issued?', { generate, tenant: 'acme' });
  assert.equal(res.citations[0].docId, 'refunds');
  assert.match(res.text, /14 days/);
});

test('tenant filter blocks other tenants data', async () => {
  const store = new InMemoryVectorStore();
  await ingest(store, docs);
  const res = await answer(store, 'Globex refunds 30 days', { generate, tenant: 'acme' });
  assert.ok(res.citations.every((c) => c.docId !== 'other'));
});

test('refuses when nothing relevant is found', async () => {
  const store = new InMemoryVectorStore();
  await ingest(store, docs);
  const res = await answer(store, 'quantum chromodynamics', { generate, tenant: 'acme' });
  assert.deepEqual(res.citations, []);
  assert.match(res.text, /do not know/);
});