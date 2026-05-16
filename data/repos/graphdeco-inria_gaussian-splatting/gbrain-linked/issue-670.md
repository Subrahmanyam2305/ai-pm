---
title: Calrification on derivative variable names
type: issue
tags:
  - issue
---
# Calrification on derivative variable names

**State**: closed | **Labels**: none
**Author**: VladimirYugay | **Comments**: 3

Hey there,

1. In `backward.cu` `dL_dtx, dL_dty, dL_dtz` are derivatives w.r.t. Gaussian means in the camera space?
2. In `backward.cu` when I run `glm::mat3 T = W * J;` with the debugger, it gives me the same result if I'd do `T = J @ W` in numpy. I read that in opengl matrices I column-major, but still it's a bit unclear.
3. In `backward.cu` `dL_dTij` are derivatives w.r.t. `T = W * J` or `T = J * W` in "mathematical"/"theoretical" sense?  
