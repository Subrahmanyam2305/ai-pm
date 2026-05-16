---
title: >-
  How are the 3D Gaussians, which are not rendered from the current viewpoint,
  updated through the loss gradients?
type: issue
slug: issue-712
createdAt: '2024-03-18T03:02:33Z'
number: 712
state: closed
labels: []
author: democheng
assignees: []
comments: 0
created_at: '2024-03-18T03:02:33Z'
closed_at: '2024-03-18T08:35:16Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/712'
---
# How are the 3D Gaussians, which are not rendered from the current viewpoint, updated through the loss gradients?

**State**: closed | **Labels**: none
**Author**: democheng | **Comments**: 0

Thank you for your gread work and the open source code.
Before ask this question, I have read all the issues related with "grad", but I  didn't find the answer.

I loaded a model with 1200 images, and I always choose the same image when selecting the training viewpoint; when I set the gradients of the 3D Gaussians seen by that image to False, the loss still changes.
```
    def visible_training(self, idxs_input):
        # no_grad_idxs = ~idxs_input # set False to the unvisible 3D Gaussians
        no_grad_idxs = idxs_input # set False to the visible 3D Gaussians, the loss should remain unchanged, In fact, it has changed. 
        for idx in range(len(self.optimizer.param_groups)):
            self.optimizer.param_groups[idx]['params'][0][no_grad_idxs].requires_grad_(False)
        self.optimizer.step()
        self.optimizer.zero_grad(set_to_none = True)
        for idx in range(len(self.optimizer.param_groups)):
            self.optimizer.param_groups[idx]['params'][0][no_grad_idxs].requires_grad_(True)
        return

```

```
idxs_input = render_pkg["visibility_filter"]
```

I want retrain part of the large scene with some image list, but the 3D Gaussians, which are not rendered from the current viewpoint, are also updated through the loss gradients.
