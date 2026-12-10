---
title: 'Error 803: system has unsupported display driver / cuda driver combination'
type: issue
slug: issue-439
createdAt: '2022-10-28T15:13:53Z'
number: 439
state: closed
labels: []
author: aleff-github
assignees: []
comments: 1
created_at: '2022-10-28T15:13:53Z'
closed_at: '2022-11-10T08:37:55Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/439'
---
# Error 803: system has unsupported display driver / cuda driver combination

**State**: closed | **Labels**: none
**Author**: aleff-github | **Comments**: 1

Payload:  python scripts/txt2img.py --prompt "boy with pink hat studying" --plms --ckpt sd-v1-4.ckpt --skip_grid --n_samples 1 --H 384 --W 384

Error: RuntimeError: Unexpected error from cudaGetDeviceCount(). Did you run some cuda functions before calling NumCudaDevices() that might have already set an error? Error 803: system has unsupported display driver / cuda driver combination

