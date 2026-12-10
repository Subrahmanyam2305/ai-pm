---
title: The setting of batchsize and training time
type: issue
slug: issue-214
createdAt: '2022-09-07T12:51:06Z'
number: 214
state: open
labels: []
author: pushi
assignees: []
comments: 1
created_at: '2022-09-07T12:51:06Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/214'
---
# The setting of batchsize and training time

**State**: open | **Labels**: none
**Author**: pushi | **Comments**: 1

Thank you for your excellent work!
We are tried to reproduce your results, but we note that the batchsize for a single GPU is very small (i.e., 4). Could you explain why you use so small batchsize on an A100 GPU?
<img width="254" alt="image" src="https://user-images.githubusercontent.com/6791806/188877005-48bceee6-3eb3-42ad-8a3c-1dbcc058fef6.png">
Was the Stable diffusion model trained for about 24 days on 256 A100 GPUs？
<img width="884" alt="image" src="https://user-images.githubusercontent.com/6791806/188880455-d814d914-dc15-4777-bb36-698387f49f72.png">

Could you provide the configuration file and related codes (including the dataloader and the 10% dropping of the text-condition) for training the model? we note that there is only an inference configuration file here.
<img width="599" alt="image" src="https://user-images.githubusercontent.com/6791806/188886715-ee6f8118-2c12-4cc8-8025-2ba5e7d2ec84.png">

