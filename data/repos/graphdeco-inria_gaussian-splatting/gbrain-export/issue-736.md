---
title: question about color (spherical harmonics)
type: issue
tags:
  - issue
---
# question about color (spherical harmonics)

**State**: closed | **Labels**: none
**Author**: oUp2Uo | **Comments**: 0

Hi, when I try to set sh_degree=0 while trainig 3DGS, and I could get a good result by viewer.
Then I try to convert the result .ply to a normal .ply, by setting rgb value = `(sh * C0 + 0.5) * 255.0`.
And I get quite different color point cloud with the viewer rendered result.
I think sh_degree=0 should make SH equal RGB.
Why does the converted normal .ply have a different color?

Thank you.
