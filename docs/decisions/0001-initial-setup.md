# ADR 0001: Initial project setup

- Date: 2026-12-22
- Status: Accepted

## Context
The project is being brought up to the cc-core standard (js-ts profile). It used npm and
ESLint, with no formatter, tests, or CI. The source is plain JavaScript with no tsconfig.

## Decision
- pnpm replaces npm, with the version pinned through `packageManager`.
- Biome replaces ESLint and also handles formatting (single quotes, semicolons).
- Vitest runs the tests. GitHub Actions runs Biome and Vitest on pushes to `main` and on PRs.
- Type checking is left out for now, because the profile's `typecheck` step would fail
  without a tsconfig.

## Consequences
- One tool covers linting and formatting, and CI enforces both.
- The ESLint React plugins are gone, so React checks are limited to what Biome covers.
- After cloning, run `corepack enable`, `pnpm install`, and
  `git config core.hooksPath .githooks`.
- Follow-up: add type checking in its own PR, either with `checkJs` or by moving to TypeScript.
