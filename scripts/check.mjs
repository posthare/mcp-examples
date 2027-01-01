// Checks that every JSON file parses and that all manifests point to the same server and version.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
const server = 'https://posthare.com/mcp';
for (const path of ['.mcp.json', 'mcp.json', 'clients/cursor.mcp.json', 'clients/api-key.mcp.json']) {
  assert.equal(read(path).mcpServers.posthare.url, server, path);
}
assert.equal(read('clients/vscode.mcp.json').servers.posthare.url, server);
assert.equal(read('gemini-extension.json').mcpServers.posthare.httpUrl, server);
const versions = ['.claude-plugin/plugin.json', '.cursor-plugin/plugin.json', 'gemini-extension.json'].map((path) => read(path).version);
assert.equal(new Set(versions).size, 1, 'versions differ');
assert.equal(read('.claude-plugin/marketplace.json').plugins[0].name, read('.claude-plugin/plugin.json').name);
// claude-plugin/ is the package for Claude's plugin directory. It holds copies, because the directory does not accept links between folders.
for (const path of ['.mcp.json', 'skills/social-posts/SKILL.md', 'LICENSE']) {
  const text = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  assert.equal(text(`claude-plugin/${path}`), text(path), `claude-plugin/${path} differs`);
}
console.log('ok');
