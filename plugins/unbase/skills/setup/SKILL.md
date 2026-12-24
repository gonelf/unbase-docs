---
name: setup
description: Connect Claude to an Unbase project, or create and claim one. Use when the user wants to set up or connect Unbase, asks where to get their project URL or keys, wants to keep an anonymous project from expiring or rotate a leaked key, or when the Unbase MCP tools are missing, ask for a projectId, or fail with unauthorized.
---

# Set up Unbase

Two values connect a project:

| Value | Looks like |
|---|---|
| `UNBASE_PROJECT_URL` | `https://api.unbase.dev/v1/projects/unbase_xxxxxxxxxxxx` |
| `UNBASE_SECRET_KEY` | `unbase_xxxxxxxxxxxx.<signature>` |

The secret key has full access to the project. Don't ask the user to paste it into the chat, print it, or commit it.

## 1. Get a project

Projects on the hosted API are created in a browser, because creation runs a bot check. Don't try to create one with curl or the `create_project` (`create_database` in older versions) tool; it is refused with `403`.

- **No signup:** the user opens https://unbase.dev and copies the two values. The secret key is shown once.
- **With an account:** https://unbase.dev/login, then create a named project in the dashboard.

## 2. Connect Claude

Ask the user to run `/plugin configure unbase@unbase`, fill in both values, and restart Claude Code. The key goes into Claude Code's credential store.

## 3. Check it

Call the Unbase `get_usage` tool, then `query` with `SELECT name FROM sqlite_master WHERE type = 'table'`.

- **`query` asks for a `projectId` (or `dbId`) and `token`:** the plugin isn't configured, or Claude Code wasn't restarted.
- **`unauthorized`:** the key belongs to another project, or was rotated.
- **No Unbase tools:** the server needs Node 18+ and `npx`. The user can see its error under `/mcp`.

## 4. Connect the app

The plugin's settings only reach the MCP server. App code needs its own copy of both values, in a git-ignored `.env`. Create the file with placeholders for the user to fill in, and check `.gitignore` covers it.

## Keep the project

A project created without an account is on the `anonymous` plan (`get_usage` shows `plan`) and is **deleted after 7 days**. Mention this before the user builds something they mean to keep. They claim it for free at https://unbase.dev/claim with an email address; the keys stay the same.

## Rotate a leaked key

The user can rotate it from the dashboard, or with `POST ${UNBASE_PROJECT_URL}/rotate-key` and `Authorization: Bearer <secret key>`. The old key stops working at once and the new one is shown once, so confirm first, then update every place that uses it, including this plugin.
