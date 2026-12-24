# Unbase plugin for Claude Code

Query your [Unbase](https://unbase.dev) project from Claude, and build apps and games on its database, auth, storage and leaderboards.

## Install

```
/plugin marketplace add gonelf/unbase-docs#main
/plugin install unbase@unbase
```

Claude Code asks for two values, both shown when you create a project at [unbase.dev](https://unbase.dev):

- **Project URL** (`UNBASE_PROJECT_URL`)
- **Secret key** (`UNBASE_SECRET_KEY`), kept in Claude Code's credential store

You can leave them blank and run `/plugin configure unbase@unbase` later. Restart Claude Code after changing them.

## What's inside

| | |
|---|---|
| MCP server | [`@unbase-mcp/server`](https://www.npmjs.com/package/@unbase-mcp/server), bound to your project: `query`, `get_usage`, and `get_auth_settings` (from server version 0.1.1). Needs Node 18+. |
| `/unbase:setup` | Connect, claim or re-key a project |
| `/unbase:database` | SQL, app integration, file storage, moving from Postgres |
| `/unbase:auth` | Sign-in for your app's users |
| `/unbase:games` | Leaderboards, achievements, cloud saves and more for browser games |

Claude picks the skills up on its own; the commands run them directly.

The secret key gives Claude full read and write access to that project. Use a separate project if you don't want it near production data.

Docs: [unbase.dev/docs](https://unbase.dev/docs)
