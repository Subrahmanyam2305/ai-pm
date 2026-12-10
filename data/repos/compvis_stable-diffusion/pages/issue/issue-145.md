---
title: '"ResolvePackageNotFound" - Env creation'
type: issue
slug: issue-145
createdAt: '2022-08-31T12:22:01Z'
number: 145
state: closed
labels: []
author: Apoo711
assignees: []
comments: 5
created_at: '2022-08-31T12:22:01Z'
closed_at: '2022-09-01T08:16:54Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/145'
---
# "ResolvePackageNotFound" - Env creation

**State**: closed | **Labels**: none
**Author**: Apoo711 | **Comments**: 5

When attempting to create an env by running these commands;
```
conda env create -f environment.yaml
conda activate ldm
```
I get;
```
ResolvePackageNotFound: 
  - cudatoolkit=11.3
  - pytorch=1.11.0
  - pip=20.3
  - torchvision=0.12.0
  - python=3.8.5
  ```

How can I fix this?

Some additional info:
```
OS: Ubuntu 22.04.1 LTS aarch64 
Host: KVM Virtual Machine virt-4.2 
Kernel: 5.15.0-1016-oracle 
CPU: (4) 
GPU: 00:01.0 Red Hat, Inc. Virtio GPU 
Memory: 23988MiB
```
