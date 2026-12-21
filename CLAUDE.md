# clock — Project Instructions

> Project-scoped guidance. Personal preferences live in ~/.claude/CLAUDE.md.
> Portable engineering behavior comes from the cc-core plugin; this file holds
> only what is specific to THIS repo.

## Working agreement

**Ambiguity is a plan defect, not a question for mid-execution.** When the spec does not
determine the answer, stop, ask one focused question, and capture the gap so the spec
improves. Never infer silently to keep moving. The corollary already applies to scope:
if implementation reveals work materially larger than the task describes, that is a stop
condition — surface it, never absorb it quietly.

Human attention belongs in planning, not in per-step approval. Batch confirmations rather
than collecting them one at a time, and don't ask for a decision that has already been
made. This does not relax the safety gates: always confirm before installing
dependencies, spending money, deleting things, touching credentials, or writing outside
the working directory.

## Project context
TBD — replace with one paragraph describing what this project does.

## Stack & conventions
- Language/profile: js-ts
- Project-specific code conventions that differ from defaults: plain JavaScript
  (no TypeScript, type checking deferred); pnpm + Biome toolchain. See ADR 0001.

## Documentation workflow (if doc-heavy)
- Keep PRD, tech spec, and design docs cross-consistent (terminology, decisions,
  version headers) when editing any one of them. Run /docaudit before shipping.

## Plan discipline (if plan-driven)
- The plan (`docs/implementation-plan.md`) is a **living document**. When execution
  deviates — scope change, a new or abandoned task, a changed approach — reflect it in
  the plan in the *same* change, with a one-line rationale or a trailing *As built (date)*
  note. Don't let the plan drift from reality.
- Task IDs: `P<phase>.<task>` (implementation), `D<n>` (decision), `H<n>` (human-only),
  `C<phase>.<n>` (proposed capability — a proposal, never executable work).
  An unmet **H-task dependency is a hard block** — stop and surface it; never work around it.
  A **C task is never picked up directly** — it must first be promoted to P-task(s)/issues
  (`✅ Promoted (date) → <target>`) or declined (`✅ Declined (date) — reason`).
- Thread the task ID through the lifecycle: branch `type/<task-id>-short-desc`, and put the
  ID in the commit subject as a trailing token (e.g. `feat(scope): … (P3.2)`). On merge,
  mark the task `✅ merged ([#N](url))`. Run /plan-audit to catch any drift.

## Worktree hygiene
- For hands-on implementation work, prefer working in a dedicated worktree
  (`.claude/worktrees/<type>-<desc>/`) so the primary checkout stays free for
  parallel work. `/cc-core:implement-issue` does this automatically.

## Durable findings
- Ephemeral session state -> .claude/scratch/ (gitignored)
- Decisions + rationale -> docs/decisions/ (committed, reload after /compact)
- Tagged learnings -> docs/learnings/log.md (feeds /retro)

When you resolve a non-obvious issue, hit a gotcha, or discover unexpected behavior,
append a one-line entry to `docs/learnings/log.md` before moving on. Don't wait for
a checkpoint or session end — capture it while the context is fresh.

## Repo-specific notes
None yet.
