---
title: >-
  RuntimeError when the number of prompts from a file causes a partial sample
  batch
type: issue
tags:
  - issue
---
# RuntimeError when the number of prompts from a file causes a partial sample batch

**State**: open | **Labels**: none
**Author**: ikarth | **Comments**: 1

Using the `--from-file` option and supplying a list of prompts that has a length that is not a multiple of `n_samples` causes the following error:
```
RuntimeError: einsum(): operands do not broadcast with remapped shapes [original->remapped]: [48, 4096, 40]->[48, 4096, 1, 40] [40, 77, 40]->[40, 1, 77, 40]
```

I'm on Windows 10, though I doubt it matters for this one.
