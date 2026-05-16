---
title: multiple repo support syncing/tracking
type: issue
slug: issue-101
createdAt: '2026-04-13T14:13:43Z'
number: 101
state: open
labels:
  - enhancement
author: xapids
assignees: []
comments: 1
created_at: '2026-04-13T14:13:43Z'
url: 'https://github.com/garrytan/gbrain/issues/101'
---
# multiple repo support syncing/tracking

**State**: open | **Labels**: enhancement
**Author**: xapids | **Comments**: 1

Can gbrain support multiple repos?

Example: gbrain repo -AND- NL/markdown project repo support

## What problem does this solve?

1. Use case

Several markdown-based project repos contain meaningful documents and artifacts that must remain verbatim. GBrain should provide one searchable brain across those repos plus a dedicated gbrain repo for agent-written knowledge pages.

2. Required behavior

The project representation should:

- reflect each external repo’s current state
- stay updated as external repos change
- cite source documents faithfully
- preserve provenance to original artifacts
- remain searchable/queryable through GBrain
- preserve external markdown repos as read-only sources

3. Source and storage model

The project repos should be indexed, not rewritten.

PDFs, scans, signed docs, and media should live in GBrain storage and remain discoverable through linked markdown pages.

4. Current product shape

GBrain currently appears optimized for one indexed brain repo:

- `gbrain sync` is single-repo-centric
- sync state is shared
- slugs are repo-relative
- the page model favors parsed brain pages over external markdown repos as first-class read-only sources

## What does the solution look like?

Not sure, not a programmer. 

I asked my clanker:
1.0 Multi-source brain model: add `source_id` + `source_mode` (`mutable_brain_repo | readonly_repo | artifact_storage`) to every page/file.
2.0 Per-source sync state: replace global `sync.repo_path` / `sync.last_commit` with per-source anchors.
3.0 Namespaced identity: slug = `source_id:path`, so identical repo-relative paths never collide.
4.0 Read-only repo mode: `gbrain attach-repo /path --mode readonly` indexes markdown but forbids rewrite-back.
5.0 Mutable brain mode: `gbrain attach-repo /path --mode brain` preserves today’s editable brain-page workflow.
6.0 Source fidelity contract: readonly pages store raw markdown hash + original path; GBrain may parse, never normalize back.
7.0 Unified query layer: results label `brain page`, `source doc`, or `artifact wrapper`, with source + mutability.
8.0 Artifact wrappers: binaries in storage get lightweight markdown metadata pages; OCR/transcript optional.
9.0 Cross-linking: brain pages can reference readonly docs and storage artifacts without taking ownership.
10.0 CLI shape: `attach-repo`, `detach-repo`, `sources list`, `sync --source <id>|--all`.
11.0 Permissions: per-source write policy lets agents edit brain repo, read project repos, and access only allowed storage prefixes.
12.0 Default stance: keep single-brain-repo mode as default; multi-source stays explicit advanced mode.

## Side Note

I made this excalidraw visual to help me understand the intended workflows for when working with gbrain across devices. 

Possibly it would help your non-programmer audience get a grasp of it a little quicker.

<img width="4378" height="1648" alt="Image" src="https://github.com/user-attachments/assets/e79b60d6-fe12-4e4c-b4e2-9dac78958590" />

