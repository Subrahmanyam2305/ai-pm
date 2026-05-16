---
title: >-
  `gbrain doctor` recommends `gbrain link-extract` and `gbrain timeline-extract`
  which are not actual commands
type: issue
tags:
  - issue
  - bug
---
# `gbrain doctor` recommends `gbrain link-extract` and `gbrain timeline-extract` which are not actual commands

**State**: open | **Labels**: bug
**Author**: croneill-hackclaw | **Comments**: 0

The doctor health check output recommends running:

> Run: gbrain link-extract && gbrain timeline-extract

Both commands fail with "Unknown command". Looking at `gbrain --help`, the equivalent post-import enrichment appears to be `gbrain dream`. Either the doctor message should be updated to recommend `gbrain dream`, or the missing commands should be added/aliased.
