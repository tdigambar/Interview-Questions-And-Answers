// Cosine similarity and chunking utilities.
export function cosineSimilarity(a, b) {
  if (a.length !== b.length) throw new Error('Vectors must have the same length');
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (na === 0 || nb === 0) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

// Fixed-size chunks measured in words, with overlap so a sentence cut at a
// boundary still appears whole in one of the neighbouring chunks.
export function chunkByWords(text, { size = 120, overlap = 20 } = {}) {
  if (overlap >= size) throw new Error('overlap must be smaller than size');
  const words = text.split(/\s+/).filter(Boolean);
  const chunks = [];
  for (let start = 0; start < words.length; start += size - overlap) {
    chunks.push(words.slice(start, start + size).join(' '));
    if (start + size >= words.length) break;
  }
  return chunks;
}

// Structure-aware chunking: split on blank lines (paragraphs), then pack
// paragraphs into chunks of at most maxChars. A single oversized paragraph
// is split by sentence.
export function chunkByParagraph(text, { maxChars = 500 } = {}) {
  const units = text
    .split(/\n\s*\n/)
    .flatMap((p) => (p.length <= maxChars ? [p.trim()] : p.match(/[^.!?]+[.!?]*\s*/g).map((s) => s.trim())))
    .filter(Boolean);
  const chunks = [];
  let current = '';
  for (const unit of units) {
    if (current && current.length + unit.length + 1 > maxChars) {
      chunks.push(current);
      current = unit;
    } else {
      current = current ? `${current}\n${unit}` : unit;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}