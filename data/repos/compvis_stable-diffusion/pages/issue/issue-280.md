---
title: >-
  Would it be possible to change the scripts/txt2img.py to handle cpu jobs
  instead of cuda in CPUs where CUDA is unavailable?
type: issue
slug: issue-280
createdAt: '2022-09-14T19:45:23Z'
number: 280
state: open
labels: []
author: shyamalschandra
assignees: []
comments: 6
created_at: '2022-09-14T19:45:23Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/280'
---
# Would it be possible to change the scripts/txt2img.py to handle cpu jobs instead of cuda in CPUs where CUDA is unavailable?

**State**: open | **Labels**: none
**Author**: shyamalschandra | **Comments**: 6

Would it be possible to change the scripts/txt2img.py to handle cpu jobs instead of cuda in CPUs where CUDA is unavailable like iMacs?  Thanks in advance for your help!  While I wait for a response, I plan to modify the code with a command-line argument that can request the type of runtime prior to running the stable diffusion without gpu.  Please let me know if you have any pointers.   I already changed all the cuda strings to cpu strings but it is more work than that.
