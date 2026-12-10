---
title: Is the seed universal?
type: issue
slug: issue-112
createdAt: '2022-08-28T03:43:18Z'
number: 112
state: open
labels: []
author: ghost
assignees: []
comments: 5
created_at: '2022-08-28T03:43:18Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/112'
---
# Is the seed universal?

**State**: open | **Labels**: none
**Author**: ghost | **Comments**: 5

Hello, I have an old graphics card (see below) and I am using the exact same 1,4 model from huggingface but for some reason I am getting a different results for the same configuration.

![image](https://user-images.githubusercontent.com/30256166/187052990-9050bd30-e342-4cbe-bd52-a5b45360fb19.png)

```
prompt: alien monolith on the moon
sampler: k-diffusion
steps: 50
scale: 7
seed: 1344113883
```

Google Colab (same output on dreamstudio beta)
![image](https://user-images.githubusercontent.com/30256166/187052768-c8633691-2ac0-4542-b869-8c561492f0e6.png)

Jupyter Lab
![image](https://user-images.githubusercontent.com/30256166/187052784-d280db41-21a4-44c9-afbf-2ec86589deeb.png)

I reported this issue to the author of the notebook I'm using and they said it is a known issue that seed is non-reproducible/not universal because of the way it is currently being generated. https://github.com/FuouM/HidamariDiffusionColab/issues/1

I am hoping that you have any idea how to deal with this as it stands right now any changes to this is guaranteed to make AND break everyone's seed.


