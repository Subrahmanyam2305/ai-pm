---
title: environment.yml uses cuda 11.6 not 11.8 as documentation suggests
type: issue
tags:
  - issue
---
# environment.yml uses cuda 11.6 not 11.8 as documentation suggests

**State**: closed | **Labels**: none
**Author**: dialectrics | **Comments**: 1

Initially when building from source on Ubuntu 23.04 I ran into errors building submodules. The errors indicated a CUDA version mismatch which led me to realize that environment.yml calls out "cudatoolkit=11.6" despite the documentation saying to avoid 11.6 and use 11.8 instead. Once I changed it to 11.8 it built just fine. Seems like a simple oversight and an easy fix unless I'm missing something. 
