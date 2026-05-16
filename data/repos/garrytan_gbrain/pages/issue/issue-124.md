---
title: >-
  Recipe proposal: email-archive-to-brain (historical email import from Google
  Takeout)
type: issue
slug: issue-124
createdAt: '2026-04-14T20:00:14Z'
number: 124
state: open
labels: []
author: lloydarmbrust
assignees: []
comments: 1
created_at: '2026-04-14T20:00:14Z'
url: 'https://github.com/garrytan/gbrain/issues/124'
---
# Recipe proposal: email-archive-to-brain (historical email import from Google Takeout)

**State**: open | **Labels**: none
**Author**: lloydarmbrust | **Comments**: 1

GBrain has email-to-brain for ongoing collection, but nothing for historical import. People with 10+ years of Gmail can't get that history into their brain.

I'd like to contribute a recipe that takes Google Takeout .mbox files and produces native GBrain pages (people, companies, projects, ideas, concepts) with provenance back to message IDs.

The pipeline: parse .mbox to SQLite (deterministic, using mbox-reader + mailparser + bun:sqlite), then the agent extracts entities batch by batch, resolves identities, materializes two-layer markdown pages, and imports via gbrain import + embed.

This would ship as a recipe markdown + companion TypeScript scripts in `scripts/email-archive-to-brain/`. The scripts handle the deterministic parts (parsing, normalization, materialization). The agent handles the judgment parts (extraction, identity disambiguation). This follows the "code for data, LLMs for judgment" pattern but with pre-built scripts for the complex parsing that's too error-prone to generate from scratch each install.

Full design doc with architecture, page templates, error catalog, and test plan: https://gist.github.com/lloydarmbrust/04996a9dfe6c1a0fa0b6d95f06262d68

Would you accept a PR for this? Any concerns about the approach, particularly shipping companion scripts with a recipe?
