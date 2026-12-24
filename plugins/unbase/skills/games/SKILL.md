---
name: games
description: Add online features to a browser game with Unbase, with no backend. Use when the user wants leaderboards, high scores, achievements, unlocks, cloud saves, player accounts, friends, mail or a shared world map in an HTML or JavaScript game, including games on itch.io.
---

# Unbase for browser games

A static game can use these with only the project's **anon key**. Get it from `get_auth_settings`, or the dashboard. Never put the secret key in a game.

| Feature | Read first |
|---|---|
| Scores, boards, cheat rules, achievements, save codes | [references/leaderboards.md](references/leaderboards.md) |
| Players, cloud saves, friends, mail, world claims, map | [references/players.md](references/players.md) |

## Leaderboard in one step

A new project already has an `all` and a `daily` board ranking one integer, `score`:

```html
<script src="https://api.unbase.dev/v1/leaderboard.js" data-key="ANON_KEY"></script>
<div id="leaderboard"></div>
<script>
  const lb = UnbaseLeaderboard;
  const board = lb.widget(document.getElementById("leaderboard"), { boards: ["all", "daily"] });
  let run;
  async function onGameStart() { run = await lb.start(); }
  async function onGameOver(score) {
    const res = await lb.submit(run, { name: lb.getName() || "Player", values: { score } });
    if (!res.ok) console.warn(res.error.message);
    board.refresh();
  }
</script>
```

Hook these into the game's real start and game-over code.

## Easy to get wrong

- Call `start()` when play begins, not at game over: the server times the run. Each run submits once and expires after 6 hours, so call `start()` again on every restart.
- SDK calls never throw. Check `res.ok`.
- `PUT /leaderboards/config` replaces the **whole** config, and removing a board deletes its scores. `GET` it, edit that, and confirm with the user before removing or re-sorting a board.
- Every configured field is required on every submit, and unknown ones are refused.
- Achievements are granted by the server from accepted runs. Don't add a client-side "unlock" call.
- For cloud saves, send the `version` the save is based on. On `409 save_conflict`, load the newer save and merge; don't overwrite it.
- Use the id from `await UnbaseLeaderboard.ready()` as the player `device`, so identity survives blocked storage on itch.io.
- Scores from a browser can be forged. Add plausibility rules that fit the game, and don't promise it is cheat-proof.

Before the game ships, check that the project is claimed (`setup` skill). Unclaimed projects are deleted after 7 days, scores included.
