---
title: >-
  Provide --data_device option to put data on CPU to save VRAM for training
  (#14)
type: commit
tags:
  - commit
---
# Provide --data_device option to put data on CPU to save VRAM for training (#14)

**Author**: Pythonix Huang
**Date**: 2023-07-12T18:30:45Z
**SHA**: 989320fdf2563dc06bef852dc78ebd2cf820c5ba


* Provide --data_on_cpu option to save VRAM for training

when there are many training images such as in large scene, most of the VRAM are used to store training data, use --data_on_cpu  can help reduce VRAM and make it possible to train on GPU with less VRAM

* Fix data_on_cpu  effect on default mask

* --data_on_cpu to --data_device

* update readme

* format warning infos


---

## Related

- [[pr-14]]
