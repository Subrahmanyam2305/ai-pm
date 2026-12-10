---
title: Specific package not found in conda
type: issue
tags:
  - issue
---
# Specific package not found in conda

**State**: open | **Labels**: none
**Author**: yoshimi-I | **Comments**: 0

Hello Stable Diffusion Team,

I am currently trying to set up the environment for the Stable Diffusion project, but I am encountering some issues with the environment.yaml file. When I attempt to create the environment using conda env create -f environment.yaml, I receive the following error message:
```
ResolvePackageNotFound: 
  - python=3.8.5
  - pip=20.3
  - torchvision=0.12.0
  - cudatoolkit=11.3

```

I have tried updating Conda and adjusting the package versions in the environment.yaml file, but the issue persists.
