---
title: Why should lvlb_weights be implemented like this when parameterized as "x0"
type: issue
slug: issue-674
createdAt: '2023-03-24T11:23:45Z'
number: 674
state: open
labels: []
author: HWH-2019
assignees: []
comments: 6
created_at: '2023-03-24T11:23:45Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/674'
---
# Why should lvlb_weights be implemented like this when parameterized as "x0"

**State**: open | **Labels**: none
**Author**: HWH-2019 | **Comments**: 6

I don't understand why this is implemented like this:
```python
  if self.parameterization == "eps":
      lvlb_weights = self.betas ** 2 / (
              2 * self.posterior_variance * to_torch(alphas) * (1 - self.alphas_cumprod))
  elif self.parameterization == "x0":
      lvlb_weights = 0.5 * np.sqrt(torch.Tensor(alphas_cumprod)) / (2. * 1 - torch.Tensor(alphas_cumprod)) # Confusing
  else:
      raise NotImplementedError("mu not supported")
```
I think it should be implemented like this:
![image](https://user-images.githubusercontent.com/59130930/227507496-cc8f961f-b663-4a94-b534-99c3aeba8539.png)

I want to add parameterization as "v", how can I modify the code, divide by alpha squared, or whatever
