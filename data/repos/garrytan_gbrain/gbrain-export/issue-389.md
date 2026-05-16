---
title: >-
  apply-migrations: hangs indefinitely on large brains (8800+ pages, schema v10
  → v24)
type: issue
tags:
  - issue
---
# apply-migrations: hangs indefinitely on large brains (8800+ pages, schema v10 → v24)

**State**: closed | **Labels**: none
**Author**: papiofficial | **Comments**: 1

## Bug Report

### Summary
`gbrain apply-migrations --yes --non-interactive` hangs indefinitely when migrating a large brain (8,817 pages, 9,896 embedded chunks) from schema v10 to v24. The process never progresses past the first migration step.

### Steps to Reproduce
1. Have a large brain (~8,800+ pages)
2. Run `gbrain apply-migrations --yes --non-interactive`
3. Process prints the v0.13.1 migration header and then hangs forever

### Output
```
⚠️  Schema version 10 is behind latest 24.
   Schema migrations run automatically on next connectEngine() / initSchema().
   To run them now: gbrain init --migrate-only

=== Applying migration v0.13.1: BrainWriter integrity + grandfather protection for existing pages. ===
[hangs]
```

### Expected Behavior
Migration should complete (or at minimum print progress and an ETA for large datasets).

### Suggested Fix
- Add per-migration progress output (e.g. "Processing page X of Y")
- Add a timeout or chunked migration strategy for large page counts
- Consider streaming migrations in batches to avoid hanging

### Environment
- OS: macOS Darwin 25.3.0 arm64
- Bun: 1.3.12
- gbrain: v0.19.0
- Brain size: 8,817 pages, 9,896 vector-embedded chunks

### Filed by
Peter Abilla (papiofficial) via OpenClaw agent
