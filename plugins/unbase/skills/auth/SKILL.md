---
name: auth
description: Add sign-up, sign-in and sessions for an app's end users with Unbase Auth. Use when the user wants login, registration, magic links, password reset or JWT verification in an app built on Unbase, or is replacing Supabase Auth.
---

# Unbase Auth

Every project has an auth service for the app's end users at `${UNBASE_PROJECT_URL}/auth`. Read [references/auth.md](references/auth.md) for the endpoints, the Session object and complete form examples before writing code.

## Which key goes where

- **Anon key** (`unbase_….pk.<sig>`): safe in the browser. Send it in an `apikey` header to sign users up and in. It can't read tables or files.
- **Secret key**: server only.

`get_auth_settings` returns `anonKey`, `authUrl`, `jwtSecret` and `userCount`. If the tool isn't there (server versions before 0.1.1), the app's server can read the same data from `GET ${UNBASE_PROJECT_URL}/auth/settings` with the secret key, or the user can copy it from the dashboard under **Settings → Auth**. `jwtSecret` can forge a session for any user: keep it on the server, and don't print it.

## Build it

1. The browser calls `/signup`, `/signin`, or `/magiclink` then `/verify`, and gets a Session.
2. The browser sends `accessToken` to the app's server.
3. The server verifies it as an **HS256** JWT with `jwtSecret`, pinning the algorithm and checking that `iss` is the project id and `exp` hasn't passed.
4. The server filters queries by the token's `sub`. There is no row-level security, so this check is the only thing separating users. Never take a user id from the request body.

## Easy to get wrong

- Refresh tokens are single-use. Store the new one from every `/token` call, and don't let two tabs refresh at once.
- Access tokens last 1 hour.
- `/magiclink` and `/recover` link to `redirectTo?token=…`. Always pass `redirectTo`, and build that page; without it the link goes to unbase.dev.
- `/recover` reports success whether or not the account exists. Keep the message in the UI just as neutral.
- To store profile data, make your own table keyed by the user id (`user_…`).
