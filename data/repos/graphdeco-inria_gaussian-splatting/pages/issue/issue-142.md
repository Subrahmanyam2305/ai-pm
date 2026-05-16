---
title: diff-gaussian-rasterization fails to build
type: issue
slug: issue-142
createdAt: '2023-08-29T07:14:53Z'
number: 142
state: closed
labels: []
author: SvenKratz
assignees: []
comments: 5
created_at: '2023-08-29T07:14:53Z'
closed_at: '2023-09-12T16:11:50Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/142'
---
# diff-gaussian-rasterization fails to build

**State**: closed | **Labels**: none
**Author**: SvenKratz | **Comments**: 5

When running python setup.py install, I always get pybind tuple template errors. I tried cuda 116, 117 Python 3.9.7 and Python 3.10.12. Unfortunately I cannot find a solution. Any suggestions?

```
C:\Users\xxx\.pyenv\pyenv-win\versions\3.7.9\lib\site-packages\torch\include\pybind11\cast.h(1429): error: too few arguments for template template parameter "Tuple"
          detected during instantiation of class "pybind11::detail::tuple_caster<Tuple, Ts...> [with Tuple=std::pair, Ts=<T1, T2>]"
(1507): here

C:\Users\xxx\.pyenv\pyenv-win\versions\3.7.9\lib\site-packages\torch\include\pybind11\cast.h(1503): error: too few arguments for template template parameter "Tuple"
          detected during instantiation of class "pybind11::detail::tuple_caster<Tuple, Ts...> [with Tuple=std::pair, Ts=<T1, T2>]"
(1507): here

2 errors detected in the compilation of "rasterize_points.cu".
error: command 'C:\\Program Files\\NVIDIA GPU Computing Toolkit\\CUDA\\v11.6\\bin\\nvcc.exe' failed with exit status 1
```
