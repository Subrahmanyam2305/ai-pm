---
title: Question on Densification
type: issue
slug: issue-404
createdAt: '2023-10-29T17:14:07Z'
number: 404
state: closed
labels: []
author: ljjTYJR
assignees: []
comments: 5
created_at: '2023-10-29T17:14:07Z'
closed_at: '2023-10-29T18:52:21Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/404'
---
# Question on Densification

**State**: closed | **Labels**: none
**Author**: ljjTYJR | **Comments**: 5

Hi,
Thanks for open-sourcing the excellent work.

I am doing some experiments on the code: If I want to disable the _Densification_ module, do I only need to comment on the following lines?

```python
    def densify_and_prune(self, max_grad, min_opacity, extent, max_screen_size):
        grads = self.xyz_gradient_accum / self.denom
        grads[grads.isnan()] = 0.0

        # self.densify_and_clone(grads, max_grad, extent)
        # self.densify_and_split(grads, max_grad, extent)

        prune_mask = (self.get_opacity < min_opacity).squeeze()
        # if max_screen_size:
        #     big_points_vs = self.max_radii2D > max_screen_size
        #     big_points_ws = self.get_scaling.max(dim=1).values > 0.1 * extent
        #     prune_mask = torch.logical_or(torch.logical_or(prune_mask, big_points_vs), big_points_ws)
        self.prune_points(prune_mask)

        torch.cuda.empty_cache()
```

I also commented on the _pruning_ lines because I noticed that If not, nearly all points will be pruned eventually.
