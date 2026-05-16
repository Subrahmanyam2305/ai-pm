---
title: Conversion pil to torch introduces potential cuda error
type: issue
slug: issue-430
createdAt: '2023-11-05T12:12:59Z'
number: 430
state: open
labels: []
author: xvdp
assignees: []
comments: 0
created_at: '2023-11-05T12:12:59Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/430'
---
# Conversion pil to torch introduces potential cuda error

**State**: open | **Labels**: none
**Author**: xvdp | **Comments**: 0

PILtoTorch() does not fix contiguity, causing issues sometimes on cuda conversion
this should fix the problem.


```python
def PILtoTorch(pil_image, resolution, pin_memory=True):
    resized_image_PIL = pil_image.resize(resolution)
    resized_image = torch.from_numpy(np.array(resized_image_PIL, dtype=np.float32)) / 255.0
    if resized_image.ndim == 2:
        resized_image = resized_image[None]
    resized_image = resized_image.permute(2, 0, 1).contiguous()
    if pin_memory:
        resized_image.pin_memory = True
    return resized_image
   ```
