---
title: 'feat: normalized media evidence import'
type: issue
slug: issue-645
createdAt: '2026-05-05T10:46:02Z'
number: 645
state: open
labels: []
author: 100yenadmin
assignees: []
comments: 0
created_at: '2026-05-05T10:46:02Z'
url: 'https://github.com/garrytan/gbrain/issues/645'
---
# feat: normalized media evidence import

**State**: open | **Labels**: none
**Author**: 100yenadmin | **Comments**: 0

## TL;DR

Normalized media evidence is still useful, but it should be an adapter interchange contract that feeds upstream-native GBrain media storage, not a parallel media subsystem. Host runtimes such as OpenClaw, Codex Desktop, Claude Code, or Hermes may perform OCR/image/video/text extraction differently; GBrain should accept a stable normalized payload and write searchable pages/files/evidence using the native media primitives upstream already owns.

```mermaid
flowchart LR
  Media["image / video / audio / PDF / transcript"] --> Host["host extraction adapter"]
  Host --> Payload["gbrain.media-extraction.v1"]
  Payload --> Importer["GBrain import/write path"]
  Importer --> Native["upstream-native pages/files/raw_data/chunks"]
  Native --> Search["search / query / query --image"]
```

## Why This Matters

Different hosts have different model access and file-handling abilities. Some can call an OAuth-backed runtime; some can use API-key providers; some can only pass text/transcripts. A normalized payload lets those hosts interoperate with GBrain without each one inventing a different evidence shape.

At the same time, upstream GBrain should keep one canonical storage/search model. The adapter payload should not fork the database model.

## Scope

Good upstream target:

- define or document `gbrain.media-extraction.v1`
- accept normalized media evidence from host adapters
- convert it into upstream-native pages/files/raw data/chunks
- keep payload validation strict
- avoid claims of full binary image/video understanding unless the host/provider path actually supports it

Not the target:

- a competing media table model
- OpenClaw-only product claims in core docs
- a generic model-completion route in GBrain core
- forcing all hosts to support binary media

## Acceptance Criteria For A Future PR

- Add a small importer or documented adapter path for normalized media evidence.
- Validate schema version and required fields.
- Preserve source identity and file identity.
- Preserve existing tags/metadata on re-import unless explicitly overwritten.
- Store searchable text/evidence in upstream-native page/chunk/raw-data structures.
- Include fixtures for image, PDF/text, and video-transcript payloads.
- Clearly document that binary understanding depends on host/provider capability.

## Agent Implementation Notes

Do not revive PR #646 as-is. Rebuild against current upstream media primitives. Start with the storage/write mapping first; extraction routes and host-specific OAuth behavior belong in host adapters, not core.

