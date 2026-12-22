import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chunkByParagraph, chunkByWords, cosineSimilarity } from './vector-utils.mjs';

test('cosine similarity', () => {
  assert.equal(cosineSimilarity([1, 0], [1, 0]), 1);
  assert.equal(cosineSimilarity([1, 0], [0, 1]), 0);
  assert.ok(Math.abs(cosineSimilarity([1, 2], [2, 4]) - 1) < 1e-12); // scale does not matter
  assert.equal(cosineSimilarity([0, 0], [1, 1]), 0);
  assert.throws(() => cosineSimilarity([1], [1, 2]));
});

test('chunkByWords overlaps neighbouring chunks', () => {
  const text = Array.from({ length: 10 }, (_, i) => `w${i}`).join(' ');
  const chunks = chunkByWords(text, { size: 4, overlap: 1 });
  assert.deepEqual(chunks, ['w0 w1 w2 w3', 'w3 w4 w5 w6', 'w6 w7 w8 w9']);
});

test('chunkByParagraph packs paragraphs and splits oversized ones', () => {
  const text = 'Para one.\n\nPara two.\n\n' + 'Long sentence number one. '.repeat(10);
  const chunks = chunkByParagraph(text, { maxChars: 60 });
  assert.ok(chunks.every((c) => c.length <= 60));
  assert.equal(chunks[0], 'Para one.\nPara two.\nLong sentence number one.');
});