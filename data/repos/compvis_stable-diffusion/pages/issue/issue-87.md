---
title: Use specific GPU on multi GPU systems
type: issue
slug: issue-87
createdAt: '2022-08-25T06:26:37Z'
number: 87
state: open
labels: []
author: F0rt1s
assignees: []
comments: 7
created_at: '2022-08-25T06:26:37Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/87'
---
# Use specific GPU on multi GPU systems

**State**: open | **Labels**: none
**Author**: F0rt1s | **Comments**: 7

How do I switch to a second GPU?
When I change the txt2img script to
```
...
device = torch.device("cuda:1") if torch.cuda.is_available() else torch.device("cpu")
...
with precision_scope("cuda:1"):
...
```
I get the error "RuntimeError: User specified autocast device_type must be 'cuda' or 'cpu'".
If I only change:
```
device = torch.device("cuda:1") if torch.cuda.is_available() else torch.device("cpu")
```
I get "RuntimeError: Expected all tensors to be on the same device, but found at least two devices, cuda:1 and cuda:0! (when checking argument for argument index in method wrapper__index_select)"
Any ideas?

