---
title: the representation of high-fidelity colors/lighting under the GS direction.
type: issue
slug: issue-589
createdAt: '2024-01-03T08:31:27Z'
number: 589
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 0
created_at: '2024-01-03T08:31:27Z'
closed_at: '2024-02-09T23:13:28Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/589'
---
# the representation of high-fidelity colors/lighting under the GS direction.

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 0

Dear CG great master:
I sincerely seek advices. 
Because GS currently does not consider lighting, and I lack experience in this area, it is difficult to estimate. 
If we want to create the lighting/color effects of characters and objects in UE-5 like MetaHuman or The Matrix Awakens, can it be achieved with SH level-3? 
If not, would the computational cost be unacceptably high by increasing the SH level? 
If it is still not feasible, if direct and indirect lighting need to be considered, should the GS-SH results be refined to a non-simplified lighting representation (such as cubemaps or something else?), or even use more complex lighting directly in GS++ training?
