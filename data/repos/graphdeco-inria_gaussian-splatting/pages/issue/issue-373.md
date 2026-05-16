---
title: Running into simple-knn issue when setting up environment.yml
type: issue
slug: issue-373
createdAt: '2023-10-22T00:18:56Z'
number: 373
state: open
labels: []
author: reachomk
assignees: []
comments: 18
created_at: '2023-10-22T00:18:56Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/373'
---
# Running into simple-knn issue when setting up environment.yml

**State**: open | **Labels**: none
**Author**: reachomk | **Comments**: 18

Hi, 

I'm running into the following error when running:

`conda env create --file environment.yml`

Restarting and trying again did not fix the issue. 

`note: This error originates from a subprocess, and is likely not a problem with pip.
error: legacy-install-failure

× Encountered error while trying to install package.
╰─> simple-knn

note: This is an issue with the package mentioned above, not pip.
hint: See above for output from the failure.

failed

CondaEnvException: Pip failed`
