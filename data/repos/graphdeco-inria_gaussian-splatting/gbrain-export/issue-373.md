---
title: Running into simple-knn issue when setting up environment.yml
type: issue
tags:
  - issue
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
