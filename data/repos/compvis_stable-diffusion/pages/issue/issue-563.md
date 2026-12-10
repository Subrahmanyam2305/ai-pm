---
title: >-
  ERROR: For --editable=
  git+https://github.com/CompVis/taming-transformers.git@master#egg=taming-transformers,
  only bzr+URL, git+URL, hg+URL, svn+URL are currently supported
type: issue
slug: issue-563
createdAt: '2023-01-05T07:14:07Z'
number: 563
state: open
labels: []
author: SOTAMak1r
assignees: []
comments: 0
created_at: '2023-01-05T07:14:07Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/563'
---
# ERROR: For --editable= git+https://github.com/CompVis/taming-transformers.git@master#egg=taming-transformers, only bzr+URL, git+URL, hg+URL, svn+URL are currently supported

**State**: open | **Labels**: none
**Author**: SOTAMak1r | **Comments**: 0

I ran this command:
```
conda env create -f environment.yaml
```

but got:
```
Using Anaconda API: https://api.anaconda.org
Fetching package metadata .............
Solving package specifications: .
By downloading and using the CUDA Toolkit conda packages, you accept the terms and conditions of the CUDA End User License Agreement (EULA): https://docs.nvidia.com/cuda/eula/index.html

ERROR: For --editable= git+https://github.com/CompVis/taming-transformers.git@master#egg=taming-transformers, only bzr+URL, git+URL, hg+URL, svn+URL are currently supported

CondaValueError: pip returned an error.
```

how can I solve it?

