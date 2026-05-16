---
title: How to design even optimze the create/destroy/move mixed policy in ADC?
type: issue
slug: issue-393
createdAt: '2023-10-26T14:22:58Z'
number: 393
state: open
labels: []
author: yuedajiong
assignees: []
comments: 0
created_at: '2023-10-26T14:22:58Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/393'
---
# How to design even optimze the create/destroy/move mixed policy in ADC?

**State**: open | **Labels**: none
**Author**: yuedajiong | **Comments**: 0

for example:

#---
if iteration % (position_lr_max_steps//30) == 0: gsNetwork.oneupSHdegree()     #hyperparameter 30, related to 30000.

#---
densification_interval = position_lr_max_steps//300
opacity_reset_interval = position_lr_max_steps//10
densify_from_iter = position_lr_max_steps//6
densify_until_iter = position_lr_max_steps//2
densify_grad_threshold = 0.0002

#---
densify_and_clone(grads, max_grad, extent, optimizer)    #clone condition: > threshold  max_grad=default:0.0002
densify_and_split(grads, max_grad, extent, optimizer)    #split condition: > threshold  max_grad=default:0.0002
prune_mask = (self.get_opacity < min_opacity).squeeze()  #prune condition: < threshold  min_opacity=default:0.005

#---
if iteration < densify_until_iter:  #xyz,clone/split/prune,opacity,...   #else just optimize parameters in render:  screenspace_points@render, opacity, scale, rotation, featur


