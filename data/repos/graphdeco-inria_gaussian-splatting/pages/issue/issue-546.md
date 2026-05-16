---
title: Install submodules\diff-gaussian-rasterization failed
type: issue
slug: issue-546
createdAt: '2023-12-13T10:57:37Z'
number: 546
state: closed
labels: []
author: daviszhu88
assignees: []
comments: 1
created_at: '2023-12-13T10:57:37Z'
closed_at: '2024-02-09T23:38:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/546'
---
# Install submodules\diff-gaussian-rasterization failed

**State**: closed | **Labels**: none
**Author**: daviszhu88 | **Comments**: 1

FAILED: C:/Hongwei/Research/Graphics/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.win-amd64-cpython-37/Release/rasterize_points.obj
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.6\bin\nvcc --generate-dependencies-with-compile --dependency-output C:\Hongwei\Research\Graphics\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\rasterize_points.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IC:\miniconda3\envs\gaussian_splatting\lib\site-packages\torch\include -IC:\miniconda3\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IC:\miniconda3\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IC:\miniconda3\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.6\include" -IC:\miniconda3\envs\gaussian_splatting\include -IC:\miniconda3\envs\gaussian_splatting\Include "-IC:\Program Files (x86)\Microsoft Visual Studio\2019\BuildTools\VC\Tools\MSVC\14.29.30133\include" "-IC:\Program Files (x86)\Windows Kits\NETFXSDK\4.8\include\um" "-IC:\Program Files (x86)\Windows Kits\10\include\10.0.19041.0\ucrt" "-IC:\Program Files (x86)\Windows Kits\10\include\10.0.19041.0\shared" "-IC:\Program Files (x86)\Windows Kits\10\include\10.0.19041.0\um" "-IC:\Program Files (x86)\Windows Kits\10\include\10.0.19041.0\winrt" "-IC:\Program Files (x86)\Windows Kits\10\include\10.0.19041.0\cppwinrt" -c C:\Hongwei\Research\Graphics\gaussian-splatting\submodules\diff-gaussian-rasterization\rasterize_points.cu -o C:\Hongwei\Research\Graphics\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\rasterize_points.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -IC:\Hongwei\Research\Graphics\gaussian-splatting\submodules\diff-gaussian-rasterization\third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0
      C:/miniconda3/envs/gaussian_splatting/lib/site-packages/torch/include\c10/macros/Macros.h(143): warning C4067: unexpected tokens following preprocessor directive - expected a newline
      C:\miniconda3\envs\gaussian_splatting\lib\site-packages\torch\include\pybind11\detail/common.h(108): warning C4005: 'HAVE_SNPRINTF': macro redefinition
      C:\miniconda3\envs\gaussian_splatting\include\pyerrors.h(490): note: see previous definition of 'HAVE_SNPRINTF'
      C:/miniconda3/envs/gaussian_splatting/lib/site-packages/torch/include\c10/macros/Macros.h(143): warning C4067: unexpected tokens following preprocessor directive - expected a newline
      C:\miniconda3\envs\gaussian_splatting\lib\site-packages\torch\include\pybind11\detail/common.h(108): warning C4005: 'HAVE_SNPRINTF': macro redefinition
      C:\miniconda3\envs\gaussian_splatting\include\pyerrors.h(490): note: see previous definition of 'HAVE_SNPRINTF'
      C:/miniconda3/envs/gaussian_splatting/lib/site-packages/torch/include\c10/core/SymInt.h(84): warning #68-D: integer conversion resulted in a change of sign

      C:\miniconda3\envs\gaussian_splatting\lib\site-packages\torch\include\pybind11\cast.h(1429): error: too few arguments for template template parameter "Tuple"
                detected during instantiation of class "pybind11::detail::tuple_caster<Tuple, Ts...> [with Tuple=std::pair, Ts=<T1, T2>]"
      (1507): here

      C:\miniconda3\envs\gaussian_splatting\lib\site-packages\torch\include\pybind11\cast.h(1503): error: too few arguments for template template parameter "Tuple"

2 errors detected in the compilation of "C:/Hongwei/Research/Graphics/gaussian-splatting/submodules/diff-gaussian-rasterization/rasterize_points.cu".
