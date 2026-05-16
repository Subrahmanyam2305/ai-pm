---
title: Meaning of features_dc and features_rest
type: issue
slug: issue-728
createdAt: '2024-03-26T08:09:37Z'
number: 728
state: open
labels: []
author: robofar
assignees: []
comments: 3
created_at: '2024-03-26T08:09:37Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/728'
---
# Meaning of features_dc and features_rest

**State**: open | **Labels**: none
**Author**: robofar | **Comments**: 3

Hello. I know that color of 3D Gaussian in this paper is represented by spherical harmonics (SH). By looking at `gaussian_splatting.py` I see there are two attributes of class `GaussianModel`:

- `features_dc`
- `features_rest`

I suppose these attributes represent color and spherical harmonics somehow, but can someone tell me why we have two attributes, and what each of them represent? I couldn't infer 100% from the code itself

Also code from `gaussian_model.py` specifically method `create_from_pcd` is having this part of code:
```
fused_color = RGB2SH(torch.tensor(np.asarray(pcd.colors)).float().cuda())
features = torch.zeros((fused_color.shape[0], 3, (self.max_sh_degree + 1) ** 2)).float().cuda()
features[:, :3, 0 ] = fused_color
features[:, 3:, 1:] = 0.0
```

followed by:
```
self._features_dc = nn.Parameter(features[:,:,0:1].transpose(1, 2).contiguous().requires_grad_(True))
self._features_rest = nn.Parameter(features[:,:,1:].transpose(1, 2).contiguous().requires_grad_(True))
```

Can someone explain:

1. What is fused_color
2. What features represent (and why one part is assigned fused_color another 0)
3. What `features_dc` and `features_rest` are from this context
