// Talks to the MCP server without a library and lists its tools. Node.js 20.12 or newer.
// Usage: node --env-file=.env scripts/list-tools.mjs
const url = process.env.POSTHARE_MCP_URL ?? 'https://posthare.com/mcp';
const key = process.env.POSTHARE_API_KEY;
if (!key) throw new Error('Set POSTHARE_API_KEY first. See .env.example.');

let id = 0;
async function call(method, params = {}) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: ++id, method, params }),
  });
  const answer = await response.json();
  if (answer.error) throw new Error(`${response.status} ${JSON.stringify(answer.error)}`);
  return answer.result;
}

const { serverInfo } = await call('initialize', {
  protocolVersion: '2025-06-18',
  capabilities: {},
  clientInfo: { name: 'posthare-mcp-examples', version: '1.0.0' },
});
console.log(`${serverInfo.name} ${serverInfo.version}`);

const { tools } = await call('tools/list');
for (const tool of tools) {
  const mark = tool.annotations?.readOnlyHint ? 'reads ' : 'writes';
  console.log(mark, tool.name.padEnd(26), tool.title ?? '');
}
console.log(`${tools.length} tools`);
