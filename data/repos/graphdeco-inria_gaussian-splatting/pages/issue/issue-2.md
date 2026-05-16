---
title: Module install error
type: issue
slug: issue-2
createdAt: '2023-07-10T11:39:27Z'
number: 2
state: closed
labels: []
author: henrypearce4D
assignees: []
comments: 5
created_at: '2023-07-10T11:39:27Z'
closed_at: '2023-07-10T12:29:35Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/2'
---
# Module install error

**State**: closed | **Labels**: none
**Author**: henrypearce4D | **Comments**: 5

Error running;
`conda env create --file environment.yml`

message;
```
Installing pip dependencies: - Ran pip subprocess with arguments:
['C:\\Users\\admin\\.conda\\envs\\gaussian_splatting\\python.exe', '-m', 'pip', 'install', '-U', '-r', 'C:\\gaussian-splatting\\condaenv.5o1tubvd.requirements.txt', '--exists-action=b']
Pip subprocess output:

Pip subprocess error:
ERROR: Directory 'submodules/diff-gaussian-rasterization' is not installable. Neither 'setup.py' nor 'pyproject.toml' found.

failed

CondaEnvException: Pip failed
```

Because these modules are not installed I cannot run train.py

```
(gaussian_splatting) C:\gaussian-splatting>python train.py -s C:\gaussian-splatting\data\test
Traceback (most recent call last):
  File "train.py", line 16, in <module>
    from gaussian_renderer import render, network_gui
  File "C:\gaussian-splatting\gaussian_renderer\__init__.py", line 14, in <module>
    from diff_gaussian_rasterization import GaussianRasterizationSettings, GaussianRasterizer
ModuleNotFoundError: No module named 'diff_gaussian_rasterization'
```

These folders are empty, should they contain anything.. any suggestions?
