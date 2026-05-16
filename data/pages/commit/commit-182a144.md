---
title: >-
  v0.33.1.1 fix: Voyage output_dimension + flexible-dim guard + OOM-cap rethrow
  (#962)
type: commit
slug: commit-182a144
createdAt: '2026-05-13T16:21:21Z'
sha: 182a144272a5a7d279648fb15e2dc072c0478f6f
short_sha: 182a144
author: garrytan
date: '2026-05-13T16:21:21Z'
message: >-
  v0.33.1.1 fix: Voyage output_dimension + flexible-dim guard + OOM-cap rethrow
  (#962)


  * fix: send Voyage output_dimension on embedding requests


  * fixup: drop voyage-4-nano from flexible-dim set


  Voyage's hosted /embeddings endpoint accepts `output_dimension` only for

  the seven flexible-dim models (voyage-4-large, voyage-4, voyage-4-lite,

  voyage-3-large, voyage-3.5, voyage-3.5-lite, voyage-code-3). voyage-4-nano

  is an open-weight variant Voyage lists separately as fixed 1024-dim — the

  hosted API rejects the parameter for it.


  The recipe docstring previously claimed "all v4 variants" have flexible

  dims, which is what led to nano being added to the allowlist in the first

  place. Tighten the comment to name the hosted trio explicitly and call out

  nano-as-open-weight.


  Convert the test case at test/ai/gateway.test.ts from a positive assertion

  (voyage-4-nano returns { dimensions: 512 }) to a negative regression pin

  (voyage-4-nano returns undefined), so a future contributor can't silently

  re-add nano without breaking this test.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * fix: Voyage OOM-cap rethrow + flexible-dim runtime validation (Codex P3
  follow-ups)


  Two follow-ups from Codex's adversarial review of PR #962, both
  Voyage-adjacent

  correctness fixes that the original PR scope had filed as TODOs.


  1. gateway.ts:619 Voyage OOM cap was theatrical

  -------------------------------------------------

  voyageCompatFetch's inbound response rewriter is wrapped in a try/catch that

  falls back to the original response on parse failure — correct for "Voyage

  returned JSON I can't reshape, let the SDK handle it." But the per-embedding

  Layer 2 OOM cap at line 619 threw a bare `new Error(...)`, which the same

  catch silently swallowed. Net result: an oversized base64 response (Layer 1

  skipped because no Content-Length header) returned through to the AI SDK and

  could OOM the worker on JSON.parse.


  Fix: introduce `VoyageResponseTooLargeError`, throw it at both cap sites

  (Content-Length Layer 1 at line 595 and per-embedding Layer 2 at line 619),

  and rethrow it from the inbound try/catch via `if (err instanceof

  VoyageResponseTooLargeError) throw err`. Pre-existing fall-back-on-parse-error

  behavior for other thrown errors is preserved.


  Regression-pinned by 2 new behavioral tests (mock fetch returns oversized

  Content-Length / oversized base64; embed() throws with the expected message)

  and a structural assertion in test/voyage-response-cap.test.ts that the

  `instanceof VoyageResponseTooLargeError ⇒ throw` line stays put.


  2. Voyage flexible-dim runtime validation + doctor check

  -------------------------------------------------------

  A brain configured for a Voyage flexible-dim model (voyage-4-large,

  voyage-3-large, voyage-3.5, voyage-3.5-lite, voyage-4, voyage-4-lite,

  voyage-code-3) without an explicit `embedding_dimensions` would fall back to

  DEFAULT_EMBEDDING_DIMENSIONS=1536 — an OpenAI default that Voyage rejects.

  Voyage's only accepted values are {256, 512, 1024, 2048}. Pre-fix the failure

  surfaced as an HTTP 400 from Voyage that often got misclassified as a

  transient network error.


  Fix:

  - `dims.ts` exports `VOYAGE_VALID_OUTPUT_DIMS` and `isValidVoyageOutputDim`.

  - `dimsProviderOptions` throws `AIConfigError` with a paste-ready fix command
    (`gbrain config set embedding_dimensions ...`) when a Voyage flexible-dim
    model is configured with an invalid dim value.
  - `gbrain models doctor` gets a new `embedding_config` probe that runs first
    (zero tokens) and surfaces the misconfiguration before any chat/expansion
    probes spend a single token. New probe status `config` + optional `fix`
    hint rendered in human output.

  Regression-pinned by 6 new unit tests covering the AIConfigError throw,

  exact valid-values set, the bypass path for fixed-dim Voyage models, and

  the fix-hint contents.


  * chore: bump version and changelog (v0.33.1.1)


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * docs: update project documentation for v0.33.1.1


  Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>


  ---------


  Co-authored-by: Eva <eva@100yen.org>

  Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/182a144272a5a7d279648fb15e2dc072c0478f6f
---
# v0.33.1.1 fix: Voyage output_dimension + flexible-dim guard + OOM-cap rethrow (#962)

**Author**: Garry Tan
**Date**: 2026-05-13T16:21:21Z
**SHA**: 182a144272a5a7d279648fb15e2dc072c0478f6f


* fix: send Voyage output_dimension on embedding requests

* fixup: drop voyage-4-nano from flexible-dim set

Voyage's hosted /embeddings endpoint accepts `output_dimension` only for
the seven flexible-dim models (voyage-4-large, voyage-4, voyage-4-lite,
voyage-3-large, voyage-3.5, voyage-3.5-lite, voyage-code-3). voyage-4-nano
is an open-weight variant Voyage lists separately as fixed 1024-dim — the
hosted API rejects the parameter for it.

The recipe docstring previously claimed "all v4 variants" have flexible
dims, which is what led to nano being added to the allowlist in the first
place. Tighten the comment to name the hosted trio explicitly and call out
nano-as-open-weight.

Convert the test case at test/ai/gateway.test.ts from a positive assertion
(voyage-4-nano returns { dimensions: 512 }) to a negative regression pin
(voyage-4-nano returns undefined), so a future contributor can't silently
re-add nano without breaking this test.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* fix: Voyage OOM-cap rethrow + flexible-dim runtime validation (Codex P3 follow-ups)

Two follow-ups from Codex's adversarial review of PR #962, both Voyage-adjacent
correctness fixes that the original PR scope had filed as TODOs.

1. gateway.ts:619 Voyage OOM cap was theatrical
-------------------------------------------------
voyageCompatFetch's inbound response rewriter is wrapped in a try/catch that
falls back to the original response on parse failure — correct for "Voyage
returned JSON I can't reshape, let the SDK handle it." But the per-embedding
Layer 2 OOM cap at line 619 threw a bare `new Error(...)`, which the same
catch silently swallowed. Net result: an oversized base64 response (Layer 1
skipped because no Content-Length header) returned through to the AI SDK and
could OOM the worker on JSON.parse.

Fix: introduce `VoyageResponseTooLargeError`, throw it at both cap sites
(Content-Length Layer 1 at line 595 and per-embedding Layer 2 at line 619),
and rethrow it from the inbound try/catch via `if (err instanceof
VoyageResponseTooLargeError) throw err`. Pre-existing fall-back-on-parse-error
behavior for other thrown errors is preserved.

Regression-pinned by 2 new behavioral tests (mock fetch returns oversized
Content-Length / oversized base64; embed() throws with the expected message)
and a structural assertion in test/voyage-response-cap.test.ts that the
`instanceof VoyageResponseTooLargeError ⇒ throw` line stays put.

2. Voyage flexible-dim runtime validation + doctor check
-------------------------------------------------------
A brain configured for a Voyage flexible-dim model (voyage-4-large,
voyage-3-large, voyage-3.5, voyage-3.5-lite, voyage-4, voyage-4-lite,
voyage-code-3) without an explicit `embedding_dimensions` would fall back to
DEFAULT_EMBEDDING_DIMENSIONS=1536 — an OpenAI default that Voyage rejects.
Voyage's only accepted values are {256, 512, 1024, 2048}. Pre-fix the failure
surfaced as an HTTP 400 from Voyage that often got misclassified as a
transient network error.

Fix:
- `dims.ts` exports `VOYAGE_VALID_OUTPUT_DIMS` and `isValidVoyageOutputDim`.
- `dimsProviderOptions` throws `AIConfigError` with a paste-ready fix command
  (`gbrain config set embedding_dimensions ...`) when a Voyage flexible-dim
  model is configured with an invalid dim value.
- `gbrain models doctor` gets a new `embedding_config` probe that runs first
  (zero tokens) and surfaces the misconfiguration before any chat/expansion
  probes spend a single token. New probe status `config` + optional `fix`
  hint rendered in human output.

Regression-pinned by 6 new unit tests covering the AIConfigError throw,
exact valid-values set, the bypass path for fixed-dim Voyage models, and
the fix-hint contents.

* chore: bump version and changelog (v0.33.1.1)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* docs: update project documentation for v0.33.1.1

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

---------

Co-authored-by: Eva <eva@100yen.org>
Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
