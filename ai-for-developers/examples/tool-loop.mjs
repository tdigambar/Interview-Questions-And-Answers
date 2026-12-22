// Function-calling loop. `model` is any async function that takes messages and
// returns either { content } or { tool_calls: [{ id, name, arguments }] }.
export async function runAgent({ model, tools, messages, maxSteps = 5 }) {
  const history = [...messages];
  for (let step = 0; step < maxSteps; step++) {
    const reply = await model(history);
    if (!reply.tool_calls?.length) return { answer: reply.content, history, steps: step + 1 };
    history.push({ role: 'assistant', tool_calls: reply.tool_calls });
    for (const call of reply.tool_calls) {
      let result;
      try {
        const tool = tools[call.name];
        if (!tool) throw new Error(`Unknown tool: ${call.name}`);
        const args = typeof call.arguments === 'string' ? JSON.parse(call.arguments) : call.arguments;
        result = await tool.run(args);
      } catch (err) {
        // Feed errors back so the model can correct itself.
        result = { error: err.message };
      }
      history.push({ role: 'tool', tool_call_id: call.id, content: JSON.stringify(result) });
    }
  }
  throw new Error(`Agent did not finish within ${maxSteps} steps`);
}