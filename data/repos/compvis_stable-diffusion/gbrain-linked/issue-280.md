---
title: >-
  Would it be possible to change the scripts/txt2img.py to handle cpu jobs
  instead of cuda in CPUs where CUDA is unavailable?
type: issue
tags:
  - issue
---
# Would it be possible to change the scripts/txt2img.py to handle cpu jobs instead of cuda in CPUs where CUDA is unavailable?

**State**: open | **Labels**: none
**Author**: shyamalschandra | **Comments**: 6

Would it be possible to change the scripts/txt2img.py to handle cpu jobs instead of cuda in CPUs where CUDA is unavailable like iMacs?  Thanks in advance for your help!  While I wait for a response, I plan to modify the code with a command-line argument that can request the type of runtime prior to running the stable diffusion without gpu.  Please let me know if you have any pointers.   I already changed all the cuda strings to cpu strings but it is more work than that.
