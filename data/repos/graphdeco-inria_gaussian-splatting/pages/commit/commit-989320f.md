---
title: >-
  Provide --data_device option to put data on CPU to save VRAM for training
  (#14)
type: commit
slug: commit-989320f
createdAt: '2023-07-12T18:30:45Z'
sha: 989320fdf2563dc06bef852dc78ebd2cf820c5ba
short_sha: 989320f
author: HrsPythonix
date: '2023-07-12T18:30:45Z'
message: "Provide --data_device option to put data on CPU to save VRAM for training (#14)\n\n* Provide --data_on_cpu option to save VRAM for training\r\n\r\nwhen there are many training images such as in large scene, most of the VRAM are used to store training data, use --data_on_cpu  can help reduce VRAM and make it possible to train on GPU with less VRAM\r\n\r\n* Fix data_on_cpu  effect on default mask\r\n\r\n* --data_on_cpu to --data_device\r\n\r\n* update readme\r\n\r\n* format warning infos"
url: >-
  https://github.com/graphdeco-inria/gaussian-splatting/commit/989320fdf2563dc06bef852dc78ebd2cf820c5ba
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
