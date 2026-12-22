import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';

const RUNBOOKS: Record<string, string> = {
  'high-cpu': 'Check the deploy timeline, then profile with --cpu-prof. Roll back if CPU rose right after a deploy.',
  'db-connections': 'Check pool size against max_connections and look for leaked connections in recent deploys.',
};

function createServer(): McpServer {
  const server = new McpServer({ name: 'runbooks', version: '1.0.0' });

  server.registerTool(
    'get-runbook',
    {
      description: 'Look up an on-call runbook by topic. Read-only.',
      inputSchema: z.object({
        topic: z.string().min(1).max(50).describe('Topic key, for example high-cpu'),
      }),
    },
    async ({ topic }) => {
      const text = RUNBOOKS[topic];
      if (!text) {
        // isError lets the model see the failure and try another topic.
        return { content: [{ type: 'text', text: `No runbook for "${topic}". Known: ${Object.keys(RUNBOOKS).join(', ')}` }], isError: true };
      }
      return { content: [{ type: 'text', text }] };
    },
  );

  return server;
}

void serveStdio(createServer);
console.error('runbooks MCP server running on stdio'); // stdout is the protocol channel