---
title: 'Installation FAILED: too few arguments for template template parameter "Tuple"'
type: issue
slug: issue-301
createdAt: '2023-10-10T08:53:20Z'
number: 301
state: closed
labels: []
author: dvschuyl
assignees: []
comments: 1
created_at: '2023-10-10T08:53:20Z'
closed_at: '2023-10-14T16:48:57Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/301'
---
# Installation FAILED: too few arguments for template template parameter "Tuple"

**State**: closed | **Labels**: none
**Author**: dvschuyl | **Comments**: 1

I got the following error when trying to install the `submodules/diff-gaussian-rasterization`:

`C:\Users\<user>\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\include\pybind11\cast.h(1429): error: too few arguments for template template parameter "Tuple" detected during instantiation of class "pybind11::detail::tuple_caster<Tuple, Ts...> [with Tuple=std::pair, Ts=<T1, T2>]"`

I tried Python 3.7 and 3.11, CUDA versions 11.6, 11.8, and 12.2.
I tried creating the env separately as suggested [here](https://github.com/graphdeco-inria/gaussian-splatting/issues/297#issuecomment-1753921575), and also tried [this](https://github.com/graphdeco-inria/gaussian-splatting/issues/146#issuecomment-1697780349).

I'm running Windows 11 with VS2022. I already added CUDA, COLMAP, Python, and Visual Studio to the PATH.
