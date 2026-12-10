---
title: Use specific GPU on multi GPU systems
type: issue
tags:
  - issue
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

