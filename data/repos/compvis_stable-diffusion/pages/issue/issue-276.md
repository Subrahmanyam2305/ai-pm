---
title: Load Test failed incase more than 7 requests at the same time
type: issue
slug: issue-276
createdAt: '2022-09-14T07:46:55Z'
number: 276
state: open
labels: []
author: dungle01
assignees: []
comments: 0
created_at: '2022-09-14T07:46:55Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/276'
---
# Load Test failed incase more than 7 requests at the same time

**State**: open | **Labels**: none
**Author**: dungle01 | **Comments**: 0

Hi,

I deployed this model to Vertex AI with 1 compute node, "n1-highmem-4" and 'NVIDIA_TESLA_V100'.

Then I did a load test with Jmeter with Number of Threads: 8, Loop count: 1 ( 8 requests at the same time ), the result is 100% failed. It's 100% success with only 6 requests at the same time

I saw that it failed at this PLMSSampler step:
samples_ddim, _ = sampler.sample(S=ddim_steps,
conditioning=c,
batch_size=n_samples,
shape=shape,
verbose=False,
unconditional_guidance_scale=scale,
unconditional_conditioning=uc,
eta=ddim_eta,
x_t=start_code
)

Any ideas how to deal with this situation ?

Regards
