---
title: '[Medium] Missing SRI on CDN-Loaded marked.js in Published HTML'
type: issue
slug: issue-70
createdAt: '2026-04-12T17:07:34Z'
number: 70
state: open
labels: []
author: garagon
assignees: []
comments: 0
created_at: '2026-04-12T17:07:34Z'
url: 'https://github.com/garrytan/gbrain/issues/70'
---
# [Medium] Missing SRI on CDN-Loaded marked.js in Published HTML

**State**: open | **Labels**: none
**Author**: garagon | **Comments**: 0

## Summary

Published HTML documents load the `marked` library from jsDelivr CDN without
Subresource Integrity (SRI) verification:

```html
<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
```

No `integrity` attribute. No `crossorigin` attribute. The URL uses `npm/marked`
(latest version), meaning the CDN resolves to whichever version is current.

For password-protected documents, this creates a supply chain risk: a compromised
CDN script executes in the same context as the decryption code and can:
1. Hook `document.getElementById('content').innerHTML` to steal decrypted text
2. Override `sanitizeHtml` to exfiltrate content
3. Read `localStorage` to steal saved passwords

## Location

```
src/commands/publish.ts:317
```

## Impact

- CDN compromise or MITM allows JS injection into published brain pages
- Password-protected pages: decrypted content exfiltration
- Plaintext pages: content theft, phishing overlay injection

## Reproduction

See `src/commands/publish.ts:317`.

## Metadata

| | |
|---|---|
| Severity | Medium |
| Category | Insufficient Verification of Data Authenticity |
| Confidence | High |
| Finding ID | R3-F004 |

---

Reported as part of a security review of this repository. Happy to coordinate timing on disclosure or clarify any detail.

