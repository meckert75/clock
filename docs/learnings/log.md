# Learnings log

Append-only. Each entry is one observation from a dev cycle. `/retro` reads this file
and proposes changes once an item recurs enough to clear the promotion threshold.

Tag each entry: `[toolkit]` (should change cc-core) or `[project]` (local to this repo).

Format:
`YYYY-MM-DD [toolkit|project] <one-line observation> (session: <branch>)`

## Entries
2026-12-22 [toolkit] bootstrap-project.sh always copies the profile-root pre-commit hook, so choosing the pnpm-biome toolchain leaves an npm/lint-staged hook that must be replaced by hand (session: chore/cc-core-bootstrap)
2026-12-22 [toolkit] js-ts CI template runs a typecheck step and Vitest unconditionally; plain-JS repos with no tsconfig or tests fail both (session: chore/cc-core-bootstrap)
