---
title: 'Error 803: system has unsupported display driver / cuda driver combination'
type: issue
tags:
  - issue
---
# Error 803: system has unsupported display driver / cuda driver combination

**State**: closed | **Labels**: none
**Author**: aleff-github | **Comments**: 1

Payload:  python scripts/txt2img.py --prompt "boy with pink hat studying" --plms --ckpt sd-v1-4.ckpt --skip_grid --n_samples 1 --H 384 --W 384

Error: RuntimeError: Unexpected error from cudaGetDeviceCount(). Did you run some cuda functions before calling NumCudaDevices() that might have already set an error? Error 803: system has unsupported display driver / cuda driver combination

