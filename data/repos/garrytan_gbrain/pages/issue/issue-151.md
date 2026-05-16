---
title: Archil as supabase alternative + improved data retrieval?
type: issue
slug: issue-151
createdAt: '2026-04-16T12:53:34Z'
number: 151
state: closed
labels:
  - enhancement
author: xapids
assignees: []
comments: 2
created_at: '2026-04-16T12:53:34Z'
closed_at: '2026-05-10T03:36:17Z'
url: 'https://github.com/garrytan/gbrain/issues/151'
---
# Archil as supabase alternative + improved data retrieval?

**State**: closed | **Labels**: enhancement
**Author**: xapids | **Comments**: 2

Archil is a POSIX-compatible cloud filesystem that sits in front of S3-compatible storage and makes remote data behave like a local disk. It adds a shared high-performance caching layer, strong read-after-write consistency for mounted clients, and syncs changes back to the underlying bucket. It seems especially relevant for large attachment, dataset, and agent-workspace workflows.

https://archil.com

CEO Hunter Leath - https://x.com/jhleath
Recommended posts he wrote about file management and data retrieval:
- https://x.com/jhleath/status/2025954549886796284?s=20
- https://x.com/jhleath/status/2044426491468079515
- https://x.com/jhleath/status/2043711932168028665

**Possible Implementation**

 Current GBrain mental model → potential Archil model
 - GBrain stores knowledge primitives in PGLite/Postgres/pgvector; that stays unchanged.
 - Binary files currently live behind pluggable storage backends plus redirect/mirror/restore flows.
 - File access today is mediated by storage.ts + file-resolver.ts + breadcrumb indirection.
 - With Archil, many large files could instead live on a mounted shared filesystem while still syncing to the underlying S3 bucket.
 - That could collapse parts of the storage adapter + redirect machinery into normal local-path reads/writes.


 **Potential implications**

Upside:
 - Simpler mental model for large files: “just a path,” not upload/download/redirect choreography.
 - Better fit for shared agent workloads, datasets, model artifacts, and multi-instance access.
 - Could reduce repo-bloat pressure while preserving local-like workflows.
 
Downside
- Introduces a new infra dependency and Linux/FUSE-style mount assumptions.
- Archil’s shared-write semantics and eventual sync to the underlying bucket may complicate concurrent mutation flows.

 Would you be interested in exploring an Archil-backed file layer for GBrain, either as a new storage backend or as a replacement for part of the current file migration/resolution stack?


