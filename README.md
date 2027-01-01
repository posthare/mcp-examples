# Posthare MCP examples

Use [Posthare](https://posthare.com/ai/mcp?utm_source=github&utm_medium=repository&utm_campaign=posthare_global_launch_2026&utm_content=mcp-examples) from Claude, ChatGPT, Cursor, VS Code and other AI clients. Your assistant can plan, schedule and publish posts to 15 networks, check the result for every account, and answer App Store and Google Play reviews.

- **Server:** `https://posthare.com/mcp` (remote, streamable HTTP, nothing to install)
- **Sign-in:** OAuth in your browser, or an API key for clients without OAuth
- **Tools:** 35 ([list below](#tools))
- **Official MCP Registry:** `com.posthare/mcp`

[Watch a short demo (21 seconds)](https://youtu.be/Yjqhra981xU): Claude schedules a post, a mistake is corrected, and later it tells you what failed.

You need a Posthare account. MCP is part of every plan, including the 7-day trial (a card is required).

## Connect

**Claude Code**

```bash
claude mcp add --scope user --transport http posthare https://posthare.com/mcp
```

Then type `/mcp` and sign in. Or install this repository as a plugin, which also adds a [skill](skills/social-posts/SKILL.md) for safe posting:

```
/plugin marketplace add posthare/mcp-examples
/plugin install posthare@posthare
```

**Claude (web, desktop, mobile)**: open Customize > Connectors, search for "Posthare Social Scheduler", or add a custom connector with the address above.

**Cursor**: copy [`clients/cursor.mcp.json`](clients/cursor.mcp.json) to `.cursor/mcp.json`, or use the button on [posthare.com/ai/mcp](https://posthare.com/ai/mcp).

**VS Code**: copy [`clients/vscode.mcp.json`](clients/vscode.mcp.json) to `.vscode/mcp.json`.

**Gemini CLI**

```bash
gemini extensions install https://github.com/posthare/mcp-examples
```

**Clients without OAuth**: create a key in Posthare under **Settings > API & MCP** and use [`clients/api-key.mcp.json`](clients/api-key.mcp.json). Keep the key in an environment variable, not in the file.

## Try it

[`prompts/`](prompts/README.md) has prompts for planning a week, adapting one text to several networks, posting a video, finding failed posts and answering reviews. A short one to start with:

> List my connected accounts and show my next three free posting times.

A whole conversation with Claude, including a mistake it made: [How to schedule social media posts from Claude using MCP](https://posthare.com/blog/schedule-posts-from-claude-with-mcp?utm_source=github&utm_medium=repository&utm_campaign=posthare_global_launch_2026&utm_content=mcp-examples).

## Check the connection from a script

```bash
cp .env.example .env    # add an API key with read access
node --env-file=.env scripts/list-tools.mjs
```

The script needs Node.js 20.12 or newer and no packages. It only reads the tool list.

## Tools

| Area | Tools |
|---|---|
| Accounts | `list_accounts`, `list_groups`, `list_pinterest_boards`, `get_tiktok_creator_info` |
| Posts | `create_post`, `list_posts`, `get_post`, `cancel_post`, `delete_post`, `retry_post`, `duplicate_post`, `reschedule_post`, `publish_held_post`, `stop_repeat`, `next_free_slots` |
| Drafts | `list_drafts`, `get_draft`, `save_draft`, `delete_draft` |
| Media | `upload_media`, `upload_media_from_url`, `create_upload_url`, `complete_upload`, `open_upload_window`, `get_upload_window_files` |
| Results | `get_analytics` |
| App reviews | `list_review_apps`, `list_reviews`, `get_review`, `reply_to_review` |
| Webhooks | `list_webhooks`, `create_webhook`, `delete_webhook`, `test_webhook` |

`upload_window_ticket` is the 35th tool. It is used by the upload window itself, and assistants do not see it.

## Safety

- Tools that publish, delete or reach other services are marked, so a client can ask you first. Leave those confirmations on.
- `create_post` never publishes by accident: it needs a time or an explicit `publish_now: true`.
- Everything an assistant plans appears in your Posthare calendar, where you can change or cancel it.
- You can disconnect a client at any time under **Settings > API & MCP > Connected apps**.
- Text in store reviews is written by strangers. Posthare marks it as untrusted so an assistant does not follow instructions inside it.

## Related

- [api-examples](https://github.com/posthare/api-examples): REST API examples in JavaScript, Python and curl
- [n8n-nodes-posthare](https://github.com/posthare/n8n-nodes-posthare): Posthare node for n8n
- [automation-templates](https://github.com/posthare/automation-templates): ready n8n workflows and a GitHub Action

Documentation: https://posthare.com/developers. Questions: support@posthare.com. Released under the [MIT licence](LICENSE).
