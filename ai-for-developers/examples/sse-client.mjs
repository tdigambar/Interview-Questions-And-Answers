// Parses a Server-Sent Events byte stream into { event, data } objects.
// Works in browsers and Node 18+ (anything with a ReadableStream body).
export async function* parseSse(body) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const frames = buffer.split('\n\n');
      buffer = frames.pop(); // the last piece may be an incomplete frame
      for (const frame of frames) {
        let event = 'message';
        const data = [];
        for (const line of frame.split('\n')) {
          if (line.startsWith('event: ')) event = line.slice(7);
          else if (line.startsWith('data: ')) data.push(line.slice(6));
        }
        if (data.length) yield { event, data: data.join('\n') };
      }
    }
  } finally {
    reader.releaseLock();
  }
}

// POSTs the chat history and yields tokens as they arrive.
export async function* streamChat(url, messages, signal) {
  const res = await fetch(url, { method: 'POST', body: JSON.stringify({ messages }), signal });
  if (!res.ok) throw new Error(`Chat request failed: ${res.status}`);
  for await (const { event, data } of parseSse(res.body)) {
    if (event === 'done') return;
    yield JSON.parse(data).token;
  }
}