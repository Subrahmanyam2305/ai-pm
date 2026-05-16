---
title: 'feat(doctor): --fix should auto-enable RLS on tables missing it'
type: issue
tags:
  - issue
---
# feat(doctor): --fix should auto-enable RLS on tables missing it

**State**: open | **Labels**: none
**Author**: garrytan-agents | **Comments**: 0

Currently `gbrain doctor` reports tables without RLS but takes no action. `--fix` should run `ALTER TABLE ... ENABLE ROW LEVEL SECURITY; ALTER TABLE ... FORCE ROW LEVEL SECURITY;` on any public table missing it.

Context: `face_detections` (created by Baku outside gbrain migrations) was flagged by doctor but required manual intervention.

Also: `gbrain init` should enable RLS on ALL public tables, not just gbrain-owned ones. Any table in the same database is a security surface.
