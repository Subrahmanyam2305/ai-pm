---
title: >-
  Integrations recipes need either/or credential groups for ClawVisor vs Google
  OAuth
type: issue
slug: issue-303
createdAt: '2026-04-21T22:22:25Z'
number: 303
state: open
labels: []
author: alexputici
assignees: []
comments: 0
created_at: '2026-04-21T22:22:25Z'
url: 'https://github.com/garrytan/gbrain/issues/303'
---
# Integrations recipes need either/or credential groups for ClawVisor vs Google OAuth

**State**: open | **Labels**: none
**Author**: alexputici | **Comments**: 0

## Summary

`gbrain integrations status` currently treats every `secrets:` entry as required simultaneously.

That breaks the canonical credential-gateway pattern for recipes that intentionally support **either**:
- ClawVisor (`CLAWVISOR_URL` + `CLAWVISOR_AGENT_TOKEN`), or
- direct Google OAuth (`GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET`)

In practice, the health checks are already modeled as `any_of`, but the status/configured logic is not. So a valid ClawVisor setup still shows the Google env vars as missing, which makes the recipe layer misrepresent the real installation state.

## Why this is a bug

I re-read `docs/integrations/README.md` first before changing anything. That helped catch an important distinction:
- `any_of` is canonical already, but only for **health_checks**
- there is currently no recipe-frontmatter syntax for **alternative credential groups**

So this is not just a bad local setup. The recipe model is missing a way to express "one of these credential bundles satisfies the recipe".

## Repro shape

Recipes affected locally:
- `credential-gateway`
- `email-to-brain`
- `calendar-to-brain`

Observed behavior with only ClawVisor configured:
- `CLAWVISOR_URL` set
- `CLAWVISOR_AGENT_TOKEN` set
- `GOOGLE_CLIENT_ID` unset
- `GOOGLE_CLIENT_SECRET` unset

Before patch:
- `gbrain integrations status credential-gateway` showed the Google vars as missing
- recipe status stayed weaker than the actual valid setup implied by the health checks
- overall integration model treated both auth paths as cumulatively required

Expected:
- ClawVisor should count as a fully valid credential path
- direct Google OAuth should also count as a fully valid credential path
- status output should show the unused path as optional/alternative, not missing-required

## Local patch

I implemented and tested a local patch at commit `773b01e` (local only, not publicly reachable from a fork in this environment).

Patch summary:
- introduce `secret_sets` in recipe frontmatter for either/or credential bundles
- keep `any_of` for health checks only
- update status/configured resolution to accept any fully satisfied `secret_set`
- show unused alternative secrets as optional in CLI output
- document `secret_sets` in `docs/integrations/README.md`
- add tests for parsing + resolution behavior

Diffstat:

```text
 docs/integrations/README.md   |  9 +++++
 recipes/calendar-to-brain.md  |  5 +++
 recipes/credential-gateway.md |  5 +++
 recipes/email-to-brain.md     |  5 +++
 src/commands/integrations.ts  | 83 ++++++++++++++++++++++++++++++++----------
 test/integrations.test.ts     | 81 +++++++++++++++++++++++++++++++++++++++++
 6 files changed, 174 insertions(+), 14 deletions(-)
```

Key shape of the patch:

```yaml
secret_sets:
  - label: ClawVisor
    secrets: [CLAWVISOR_URL, CLAWVISOR_AGENT_TOKEN]
  - label: Google OAuth
    secrets: [GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET]
```

and then `integrations.ts` resolves recipe status against those sets instead of treating the whole `secrets:` list as one mandatory block.

## Verification

Local test run after the patch:

```bash
bun test test/integrations.test.ts
# 112 pass, 0 fail
```

And the live status output became correct for the ClawVisor setup:
- `credential-gateway` → ACTIVE
- `email-to-brain` → ACTIVE
- `calendar-to-brain` → CONFIGURED
- `gbrain integrations doctor --json` → overall `ok`

## Offer

I'm happy to open a PR if you want this upstream. Filing as an issue with the tested patch shape for now — let me know if you'd like me to send the PR.

