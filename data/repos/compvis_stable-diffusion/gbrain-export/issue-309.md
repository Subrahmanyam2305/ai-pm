---
title: >-
  Failure creating conda env on OSX amd64 - ResolvePackageNotFound:
  cudatoolkit=11.3
type: issue
tags:
  - issue
---
# Failure creating conda env on OSX amd64 - ResolvePackageNotFound: cudatoolkit=11.3

**State**: open | **Labels**: none
**Author**: ivandov | **Comments**: 29

Following the guide in the `README.md`, I attempted the following command and received an error:

```
conda env create -f environment.yaml
Collecting package metadata (repodata.json): done
Solving environment: failed

ResolvePackageNotFound:
  - cudatoolkit=11.3
```

### Machine Details
- Macbook Pro, AMD64, macOS 12.5.1
- `conda` installed through `homebrew` with `brew install --cask miniconda`
