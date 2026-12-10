---
title: system has unsupported display driver / cuda driver combination
type: issue
tags:
  - issue
---
# system has unsupported display driver / cuda driver combination

**State**: closed | **Labels**: none
**Author**: aleff-github | **Comments**: 1

Computer: Dell XPS 15

OS: Ubuntu 22

Payload: python scripts/txt2img.py --prompt "boy with pink hat studying, in the style of Van Gogh" --plms --ckpt sd-v1-4.ckpt --skip_grid --n_samples 1 --H 384 --W 384 --seed 42

Error: `RuntimeError: Unexpected error from cudaGetDeviceCount(). Did you run some cuda functions before calling NumCudaDevices() that might have already set an error? Error 803: system has unsupported display driver / cuda driver combination`
