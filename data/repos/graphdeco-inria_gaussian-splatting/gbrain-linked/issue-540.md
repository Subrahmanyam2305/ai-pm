---
title: >-
  A perhaps great, perhaps stupid idea: more than one ideas to extract mesh from
  GS.
type: issue
tags:
  - issue
---
# A perhaps great, perhaps stupid idea: more than one ideas to extract mesh from GS.

**State**: open | **Labels**: none
**Author**: yuedajiong | **Comments**: 2

1.  add  regulirization items, force:  a) algin points to surface,  b)flatten every point。  (refer: SuGaR https://arxiv.org/abs/2311.12775)
     
2.  learn a mapping fucction,  mesh = f_gs_to_mesh(gs_points_convergent,  [cameras_in_trainset, target_images_in_trainset])
    on this direction, I suppose we can learn the regular pattern(intuitively, there should be), that is better than a hard-code algorithm(maybe difficult) which do the mapping.i

great-masters, any comment?
   
