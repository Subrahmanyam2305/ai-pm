---
title: Randomness in the optimization progress
type: issue
slug: issue-89
createdAt: '2023-08-14T06:00:41Z'
number: 89
state: closed
labels: []
author: SJoJoK
assignees: []
comments: 19
created_at: '2023-08-14T06:00:41Z'
closed_at: '2023-08-17T10:50:44Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/89'
---
# Randomness in the optimization progress

**State**: closed | **Labels**: none
**Author**: SJoJoK | **Comments**: 19

Hello,
Thanks for your great work and detailed instructions! I have some confusion when processing my own scenes. Specifically, I'm trying to identify which part of the algorithm (or code) introduce randomness, resulting in fluctuations in performance.
For example, below are 45 results obtained under identical conditions: the same input, parameters, and a consistent random seed.
<img width="649" alt="image" src="https://github.com/graphdeco-inria/gaussian-splatting/assets/50450335/58441ad6-ee2f-4fa3-b02e-612ed7298b76">
The highest PSNR for the test set is 28.06, whereas the lowest stands at 24.23.
From what I've deduced, the algorithmic randomness stems from the **split** in the adaptive control of Gaussians, as it includes sampling. On the code side, randomness appears when "picking a random camera" to render a training view.

Additional Details:
I've made alterations to the `position_lr` (both initial and final), `scaling_lr`, `lambda_dssim`, and `percent_dense` (by the way, I noticed a discrepancy if I didn't go wrong: the default value for `percent_dense` is 0.01, which seems to be inconsistent with the README that mentions it as 0.1).
The scene consists of 20 forward-facing captured indoor images, somehow like LLFF dataset but more complex.
 
Thanks in advance for any help or advise.
