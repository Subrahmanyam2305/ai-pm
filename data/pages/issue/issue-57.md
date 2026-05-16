---
title: Use wick_search and wick_fetch
type: issue
slug: issue-57
createdAt: '2026-04-11T23:32:57Z'
number: 57
state: closed
labels:
  - enhancement
author: myleshorton
assignees: []
comments: 1
created_at: '2026-04-11T23:32:57Z'
closed_at: '2026-05-10T03:36:15Z'
url: 'https://github.com/garrytan/gbrain/issues/57'
---
# Use wick_search and wick_fetch

**State**: closed | **Labels**: enhancement
**Author**: myleshorton | **Comments**: 1

**What problem does this solve?**
When your agent is crawling anything, WebFetch is easy to detect and block. Wick solves that using techniques from censorship circumvention and particularly using Chrome's actual networking library Cronet. So it's much harder to fingerprint and just a much better default. Free and open source. https://getwick.dev


**What does the solution look like?**
brew tap wickproject/wick && brew install wick && wick setup

or

npm install -g wick-mcp


**Alternatives considered**

None.
