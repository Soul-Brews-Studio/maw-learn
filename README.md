# maw-learn

> **Status: scaffold** — stub handler only. Real parallel-agent implementation lands in follow-up PRs.
> Tracking issue: [Soul-Brews-Studio/maw-js#520](https://github.com/Soul-Brews-Studio/maw-js/issues/520)

`maw learn` explores a codebase with parallel [Haiku](https://www.anthropic.com/claude/haiku) agents and writes organized documentation to `$MAW_VAULT_ROOT/learn/<owner>/<repo>/`.

Migrated from the Oracle `/learn` skill (`~/.claude/skills/learn/SKILL.md`). The CLI surface, depth modes, and on-disk layout match the Oracle skill 1:1 so Oracles can swap the skill out for this plugin without losing existing docs.

## Install

```bash
maw plugin install @maw/learn
# or, from a plugin directory:
maw plugin link .
```

## Usage

```bash
maw learn <url-or-slug>          # default: 3 parallel agents, ~5 min
maw learn --fast <url-or-slug>   # 1 overview agent, ~2 min
maw learn --deep <url-or-slug>   # 5 parallel agents, ~10 min
maw learn --init                 # restore origin symlinks from .origins manifest
```

`<url-or-slug>` accepts:

- a full URL (`https://github.com/owner/repo`)
- `owner/repo` shorthand
- a slug from `ψ/memory/slugs.yaml`
- a local path to a repo

## Modes

| Flag       | Agents | Output files                                            | Use case                      |
|------------|--------|---------------------------------------------------------|-------------------------------|
| `--fast`   | 1      | `OVERVIEW.md`                                           | quick "what is this?" scan    |
| (default)  | 3      | `ARCHITECTURE.md`, `CODE-SNIPPETS.md`, `QUICK-REFERENCE.md` | normal exploration         |
| `--deep`   | 5      | above + `TESTING.md`, `API-SURFACE.md`                  | complex codebases, deep dive  |

All files land in `$MAW_VAULT_ROOT/learn/<owner>/<repo>/YYYY-MM-DD/HHMM_*.md`, so re-running the same day never overwrites earlier docs.

## API surface

```
POST /learn
{ "target": "owner/repo", "mode": "fast" | "default" | "deep", "init": false }
```

See [`src/types.ts`](./src/types.ts) for the full `LearnRequest` / `LearnResult` contract.

## Inspired by

The Oracle `/learn` skill — lives at `~/.claude/skills/learn/SKILL.md` in any
Oracle install. This plugin is a direct migration: same CLI, same on-disk
layout, same depth modes. The skill stays available for Oracles that prefer
inlined skills; the plugin is for Oracles that prefer `maw plugin` distribution.

## License

[BUSL-1.1](./LICENSE) — Copyright (c) 2026 Nat Weerawan. Non-commercial /
personal / educational / internal-business use granted. Converts to Apache 2.0
on 2040-04-18. See [`LICENSE`](./LICENSE) for full terms.
