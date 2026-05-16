---
title: >-
  Link extractor only matches whitelisted top-level entity dirs — breaks for
  prefixed wikis
type: issue
slug: issue-726
createdAt: '2026-05-07T23:13:46Z'
number: 726
state: open
labels: []
author: PascalWagner
assignees: []
comments: 0
created_at: '2026-05-07T23:13:46Z'
url: 'https://github.com/garrytan/gbrain/issues/726'
---
# Link extractor only matches whitelisted top-level entity dirs — breaks for prefixed wikis

**State**: open | **Labels**: none
**Author**: PascalWagner | **Comments**: 0

## Problem

\`gbrain extract links\` (both \`--source fs\` and \`--source db\`) hardcodes the entity-dir whitelist at the START of the link path: \`people/\`, \`companies/\`, \`meetings/\`, etc.

This silently produces 0 links for any wiki that nests entity dirs under a domain prefix. For example, a multi-domain personal wiki structured like:

\`\`\`
shared/people/reza-rastegar.md
shared/people/dusty-jolitz.md
gyc/companies/dlp-capital.md
gyc/companies/avenir-aviation.md
\`\`\`

…has zero entity links extracted, even when wiki pages explicitly reference each other via standard markdown links like \`[Reza](shared/people/reza-rastegar.md)\`.

The result: \`gbrain extract all\` reports success but \`gbrain doctor\` shows \`Entity link coverage 0%\`. Users have no idea why their entity graph is empty unless they read the regex source.

## Proposal

Add a config knob \`entity_dir_prefixes\` that defaults to \`[]\` (current behavior, fully backwards compatible). When non-empty, the extractor allows the listed prefixes before the entity dir name in both the \`ENTITY_REF_RE\` and the bare-slug regex.

\`\`\`json
{
  \"entity_dir_prefixes\": [\"shared\", \"gyc\", \"co-living\", \"pwh\"]
}
\`\`\`

After this, \`[Reza](shared/people/reza-rastegar.md)\` extracts \`shared/people/reza-rastegar\` as the canonical slug (matches what's stored in \`pages.slug\`).

## Current workaround

Local patch maintained at https://github.com/PascalWagner/pascal-wiki/blob/main/shared/ai-tooling/patches/gbrain-link-extraction-prefix-dirs.patch — happy to convert to a proper PR with the config knob design.

## Version

\`gbrain 0.28.3\`. Wiki has 2,141 pages, all matching the prefix pattern; extractor finds 0 links until patched.
