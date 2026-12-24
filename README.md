# Unbase docs (public mirror)

Public, plain-text mirror of the [Unbase](https://unbase.dev) documentation. It
exists so AI agents running in sandboxes can fetch the docs over a commonly
allowlisted domain (`raw.githubusercontent.com`) even when the rendered site is
out of reach. The source of truth lives in the private `Instant-db` repo under
`docs/`; this repo mirrors it at the root of the `main` branch.

## Raw URLs

- https://raw.githubusercontent.com/gonelf/unbase-docs/main/quickstart.md
- https://raw.githubusercontent.com/gonelf/unbase-docs/main/auth.md
- https://raw.githubusercontent.com/gonelf/unbase-docs/main/migrating.md
- https://raw.githubusercontent.com/gonelf/unbase-docs/main/llms.txt
- https://raw.githubusercontent.com/gonelf/unbase-docs/main/openapi.yaml

Feeding an agent? Start with `llms.txt` — a single dense API reference:

```bash
curl https://raw.githubusercontent.com/gonelf/unbase-docs/main/llms.txt
```

## Claude Code plugin

Query your Unbase project from Claude, and build apps and games on it:

```
/plugin marketplace add gonelf/unbase-docs#main
/plugin install unbase@unbase
```

See [`plugins/unbase`](plugins/unbase).
