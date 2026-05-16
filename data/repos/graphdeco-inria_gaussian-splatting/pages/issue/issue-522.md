---
title: I Dont know how to solve it..
type: issue
slug: issue-522
createdAt: '2023-12-05T15:29:22Z'
number: 522
state: closed
labels: []
author: RetroFuturism7
assignees: []
comments: 2
created_at: '2023-12-05T15:29:22Z'
closed_at: '2023-12-06T09:23:13Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/522'
---
# I Dont know how to solve it..

**State**: closed | **Labels**: none
**Author**: RetroFuturism7 | **Comments**: 2

\ Ran pip subprocess with arguments:
['H:\\studysoftware\\Anacondaa\\envs\\gaussian_splatting\\python.exe', '-m', 'pip', 'install', '-U', '-r', 'H:\\PYTHONcode\\Nerf\\gaussian-splatting\\condaenv.yvukbrg5.requirements.txt', '--exists-action=b']
Pip subprocess output:
Processing h:\pythoncode\nerf\gaussian-splatting\submodules\diff-gaussian-rasterization
  Preparing metadata (setup.py): started
  Preparing metadata (setup.py): finished with status 'done'
Processing h:\pythoncode\nerf\gaussian-splatting\submodules\simple-knn
  Preparing metadata (setup.py): started
  Preparing metadata (setup.py): finished with status 'done'
Building wheels for collected packages: diff-gaussian-rasterization, simple-knn
  Building wheel for diff-gaussian-rasterization (setup.py): started
  Building wheel for diff-gaussian-rasterization (setup.py): finished with status 'error'
  Running setup.py clean for diff-gaussian-rasterization
  Building wheel for simple-knn (setup.py): started
  Building wheel for simple-knn (setup.py): finished with status 'error'
  Running setup.py clean for simple-knn
Failed to build diff-gaussian-rasterization simple-knn
Installing collected packages: simple-knn, diff-gaussian-rasterization
  Running setup.py install for simple-knn: started
  Running setup.py install for simple-knn: finished with status 'error'

Pip subprocess error:
  error: subprocess-exited-with-error

  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [98 lines of output]
      running bdist_wheel
      running build
      running build_py
      running build_ext
      H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:813: UserWarning: The detected CUDA version (11.8) has a minor version mismatch with the version that was used to compile PyTorch (11.6). Most likely this shouldn't be a problem.
        warnings.warn(CUDA_MISMATCH_WARN.format(cuda_str_version, torch.version.cuda))
      building 'diff_gaussian_rasterization._C' extension
      Emitting ninja build file H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\build.ninja...
      Compiling objects...
      Allowing ninja to set a default number of workers... (overridable by setting the environment variable MAX_JOBS=N)
      [1/5] cl /showIncludes /nologo /O2 /W3 /GL /DNDEBUG /MD /MD /wd4819 /wd4251 /wd4244 /wd4267 /wd4275 /wd4018 /wd4190 /EHsc -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\ext.cpp /FoH:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\ext.obj -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 /std:c++14
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.win-amd64-cpython-37/Release/ext.obj
      cl /showIncludes /nologo /O2 /W3 /GL /DNDEBUG /MD /MD /wd4819 /wd4251 /wd4244 /wd4267 /wd4275 /wd4018 /wd4190 /EHsc -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\ext.cpp /FoH:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\ext.obj -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 /std:c++14
      H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include\torch/cuda.h(5): fatal error C1083: Cannot open include file: 'cstdint': No such file or directory
      [2/5] C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/rasterizer_impl.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\cuda_rasterizer\rasterizer_impl.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/rasterizer_impl.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -IH:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.win-amd64-cpython-37/Release/cuda_rasterizer/rasterizer_impl.obj
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/rasterizer_impl.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\cuda_rasterizer\rasterizer_impl.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/rasterizer_impl.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -IH:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include\crt/host_config.h(231): fatal error C1083: Cannot open include file: 'crtdefs.h': No such file or directory
      rasterizer_impl.cu
      [3/5] C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/forward.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\cuda_rasterizer\forward.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/forward.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -IH:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.win-amd64-cpython-37/Release/cuda_rasterizer/forward.obj
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/forward.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\cuda_rasterizer\forward.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/forward.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -IH:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include\crt/host_config.h(231): fatal error C1083: Cannot open include file: 'crtdefs.h': No such file or directory
      forward.cu
      [4/5] C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\rasterize_points.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\rasterize_points.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\rasterize_points.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -IH:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.win-amd64-cpython-37/Release/rasterize_points.obj
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\rasterize_points.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\rasterize_points.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\rasterize_points.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -IH:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include\crt/host_config.h(231): fatal error C1083: Cannot open include file: 'crtdefs.h': No such file or directory
      rasterize_points.cu
      [5/5] C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/backward.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\cuda_rasterizer\backward.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/backward.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -IH:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.win-amd64-cpython-37/Release/cuda_rasterizer/backward.obj
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/backward.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\cuda_rasterizer\backward.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\build\temp.win-amd64-cpython-37\Release\cuda_rasterizer/backward.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -IH:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include\crt/host_config.h(231): fatal error C1083: Cannot open include file: 'crtdefs.h': No such file or directory
      backward.cu
      ninja: build stopped: subcommand failed.
      Traceback (most recent call last):
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 1814, in _run_ninja_build
          env=env)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\subprocess.py", line 512, in run
          output=stdout, stderr=stderr)
      subprocess.CalledProcessError: Command '['ninja', '-v']' returned non-zero exit status 1.

      The above exception was the direct cause of the following exception:

      Traceback (most recent call last):
        File "<string>", line 36, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "H:\PYTHONcode\Nerf\gaussian-splatting\submodules\diff-gaussian-rasterization\setup.py", line 32, in <module>
          'build_ext': BuildExtension
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\__init__.py", line 103, in setup
          return distutils.core.setup(**attrs)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\core.py", line 185, in setup
          return run_commands(dist)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\core.py", line 201, in run_commands
          dist.run_commands()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 969, in run_commands
          self.run_command(cmd)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 989, in run_command
          super().run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\wheel\bdist_wheel.py", line 368, in run
          self.run_command("build")
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 989, in run_command
          super().run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build.py", line 131, in run
          self.run_command(cmd_name)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 989, in run_command
          super().run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\command\build_ext.py", line 88, in run
          _build_ext.run(self)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 345, in run
          self.build_extensions()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 765, in build_extensions
          build_ext.build_extensions(self)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 467, in build_extensions
          self._build_extensions_serial()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 493, in _build_extensions_serial
          self.build_extension(ext)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\command\build_ext.py", line 249, in build_extension
          _build_ext.build_extension(self, ext)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 555, in build_extension
          depends=ext.depends,
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 747, in win_wrap_ninja_compile
          with_cuda=with_cuda)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 1492, in _write_ninja_file_and_compile_objects
          error_prefix='Error compiling objects for extension')
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 1824, in _run_ninja_build
          raise RuntimeError(message) from e
      RuntimeError: Error compiling objects for extension
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff-gaussian-rasterization
  error: subprocess-exited-with-error

  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [87 lines of output]
      running bdist_wheel
      running build
      running build_ext
      H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:813: UserWarning: The detected CUDA version (11.8) has a minor version mismatch with the version that was used to compile PyTorch (11.6). Most likely this shouldn't be a problem.
        warnings.warn(CUDA_MISMATCH_WARN.format(cuda_str_version, torch.version.cuda))
      building 'simple_knn._C' extension
      Emitting ninja build file H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\build.ninja...
      Compiling objects...
      Allowing ninja to set a default number of workers... (overridable by setting the environment variable MAX_JOBS=N)
      [1/3] cl /showIncludes /nologo /O2 /W3 /GL /DNDEBUG /MD /MD /wd4819 /wd4251 /wd4244 /wd4267 /wd4275 /wd4018 /wd4190 /EHsc -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\ext.cpp /FoH:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\ext.obj /wd4624 -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 /std:c++14
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/simple-knn/build/temp.win-amd64-cpython-37/Release/ext.obj
      cl /showIncludes /nologo /O2 /W3 /GL /DNDEBUG /MD /MD /wd4819 /wd4251 /wd4244 /wd4267 /wd4275 /wd4018 /wd4190 /EHsc -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\ext.cpp /FoH:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\ext.obj /wd4624 -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 /std:c++14
      H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include\torch/cuda.h(5): fatal error C1083: Cannot open include file: 'cstdint': No such file or directory
      [2/3] C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\simple_knn.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\simple_knn.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\simple_knn.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/simple-knn/build/temp.win-amd64-cpython-37/Release/simple_knn.obj
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\simple_knn.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\simple_knn.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\simple_knn.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include\crt/host_config.h(231): fatal error C1083: Cannot open include file: 'crtdefs.h': No such file or directory
      simple_knn.cu
      [3/3] C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\spatial.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\spatial.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\spatial.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/simple-knn/build/temp.win-amd64-cpython-37/Release/spatial.obj
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\spatial.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\spatial.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\spatial.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include\crt/host_config.h(231): fatal error C1083: Cannot open include file: 'crtdefs.h': No such file or directory
      spatial.cu
      ninja: build stopped: subcommand failed.
      Traceback (most recent call last):
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 1814, in _run_ninja_build
          env=env)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\subprocess.py", line 512, in run
          output=stdout, stderr=stderr)
      subprocess.CalledProcessError: Command '['ninja', '-v']' returned non-zero exit status 1.

      The above exception was the direct cause of the following exception:

      Traceback (most recent call last):
        File "<string>", line 36, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\setup.py", line 33, in <module>
          'build_ext': BuildExtension
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\__init__.py", line 103, in setup
          return distutils.core.setup(**attrs)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\core.py", line 185, in setup
          return run_commands(dist)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\core.py", line 201, in run_commands
          dist.run_commands()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 969, in run_commands
          self.run_command(cmd)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 989, in run_command
          super().run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\wheel\bdist_wheel.py", line 368, in run
          self.run_command("build")
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 989, in run_command
          super().run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build.py", line 131, in run
          self.run_command(cmd_name)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 989, in run_command
          super().run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\command\build_ext.py", line 88, in run
          _build_ext.run(self)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 345, in run
          self.build_extensions()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 765, in build_extensions
          build_ext.build_extensions(self)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 467, in build_extensions
          self._build_extensions_serial()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 493, in _build_extensions_serial
          self.build_extension(ext)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\command\build_ext.py", line 249, in build_extension
          _build_ext.build_extension(self, ext)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 555, in build_extension
          depends=ext.depends,
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 747, in win_wrap_ninja_compile
          with_cuda=with_cuda)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 1492, in _write_ninja_file_and_compile_objects
          error_prefix='Error compiling objects for extension')
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 1824, in _run_ninja_build
          raise RuntimeError(message) from e
      RuntimeError: Error compiling objects for extension
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for simple-knn
  error: subprocess-exited-with-error

  × Running setup.py install for simple-knn did not run successfully.
  │ exit code: 1
  ╰─> [105 lines of output]
      running install
      H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py:66: SetuptoolsDeprecationWarning: setup.py install is deprecated.
      !!

              ********************************************************************************
              Please avoid running ``setup.py`` directly.
              Instead, use pypa/build, pypa/installer or other
              standards-based tools.

              See https://blog.ganssle.io/articles/2021/10/setup-py-deprecated.html for details.
              ********************************************************************************

      !!
        self.initialize_options()
      running build
      running build_ext
      H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:813: UserWarning: The detected CUDA version (11.8) has a minor version mismatch with the version that was used to compile PyTorch (11.6). Most likely this shouldn't be a problem.
        warnings.warn(CUDA_MISMATCH_WARN.format(cuda_str_version, torch.version.cuda))
      building 'simple_knn._C' extension
      creating H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build
      creating H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37
      creating H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release
      Emitting ninja build file H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\build.ninja...
      Compiling objects...
      Allowing ninja to set a default number of workers... (overridable by setting the environment variable MAX_JOBS=N)
      [1/3] cl /showIncludes /nologo /O2 /W3 /GL /DNDEBUG /MD /MD /wd4819 /wd4251 /wd4244 /wd4267 /wd4275 /wd4018 /wd4190 /EHsc -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\ext.cpp /FoH:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\ext.obj /wd4624 -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 /std:c++14
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/simple-knn/build/temp.win-amd64-cpython-37/Release/ext.obj
      cl /showIncludes /nologo /O2 /W3 /GL /DNDEBUG /MD /MD /wd4819 /wd4251 /wd4244 /wd4267 /wd4275 /wd4018 /wd4190 /EHsc -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\ext.cpp /FoH:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\ext.obj /wd4624 -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 /std:c++14
      H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include\torch/cuda.h(5): fatal error C1083: Cannot open include file: 'cstdint': No such file or directory
      [2/3] C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\simple_knn.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\simple_knn.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\simple_knn.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/simple-knn/build/temp.win-amd64-cpython-37/Release/simple_knn.obj
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\simple_knn.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\simple_knn.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\simple_knn.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include\crt/host_config.h(231): fatal error C1083: Cannot open include file: 'crtdefs.h': No such file or directory
      simple_knn.cu
      [3/3] C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\spatial.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\spatial.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\spatial.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      FAILED: H:/PYTHONcode/Nerf/gaussian-splatting/submodules/simple-knn/build/temp.win-amd64-cpython-37/Release/spatial.obj
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc --generate-dependencies-with-compile --dependency-output H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\spatial.obj.d --use-local-env -Xcompiler /MD -Xcompiler /wd4819 -Xcompiler /wd4251 -Xcompiler /wd4244 -Xcompiler /wd4267 -Xcompiler /wd4275 -Xcompiler /wd4018 -Xcompiler /wd4190 -Xcompiler /EHsc -Xcudafe --diag_suppress=base_class_has_different_dll_interface -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\torch\csrc\api\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\TH -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\include -IH:\studysoftware\Anacondaa\envs\gaussian_splatting\Include -c H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\spatial.cu -o H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\build\temp.win-amd64-cpython-37\Release\spatial.obj -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86
      C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include\crt/host_config.h(231): fatal error C1083: Cannot open include file: 'crtdefs.h': No such file or directory
      spatial.cu
      ninja: build stopped: subcommand failed.
      Traceback (most recent call last):
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 1814, in _run_ninja_build
          env=env)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\subprocess.py", line 512, in run
          output=stdout, stderr=stderr)
      subprocess.CalledProcessError: Command '['ninja', '-v']' returned non-zero exit status 1.

      The above exception was the direct cause of the following exception:

      Traceback (most recent call last):
        File "<string>", line 36, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "H:\PYTHONcode\Nerf\gaussian-splatting\submodules\simple-knn\setup.py", line 33, in <module>
          'build_ext': BuildExtension
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\__init__.py", line 103, in setup
          return distutils.core.setup(**attrs)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\core.py", line 185, in setup
          return run_commands(dist)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\core.py", line 201, in run_commands
          dist.run_commands()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 969, in run_commands
          self.run_command(cmd)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 989, in run_command
          super().run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\command\install.py", line 78, in run
          return orig.install.run(self)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\install.py", line 697, in run
          self.run_command('build')
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 989, in run_command
          super().run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build.py", line 131, in run
          self.run_command(cmd_name)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 989, in run_command
          super().run_command(command)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\command\build_ext.py", line 88, in run
          _build_ext.run(self)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 345, in run
          self.build_extensions()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 765, in build_extensions
          build_ext.build_extensions(self)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 467, in build_extensions
          self._build_extensions_serial()
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 493, in _build_extensions_serial
          self.build_extension(ext)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\command\build_ext.py", line 249, in build_extension
          _build_ext.build_extension(self, ext)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 555, in build_extension
          depends=ext.depends,
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 747, in win_wrap_ninja_compile
          with_cuda=with_cuda)
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 1492, in _write_ninja_file_and_compile_objects
          error_prefix='Error compiling objects for extension')
        File "H:\studysoftware\Anacondaa\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 1824, in _run_ninja_build
          raise RuntimeError(message) from e
      RuntimeError: Error compiling objects for extension
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
error: legacy-install-failure

× Encountered error while trying to install package.
╰─> simple-knn

note: This is an issue with the package mentioned above, not pip.
hint: See above for output from the failure.
WARNING: There was an error checking the latest version of pip.

failed

CondaEnvException: Pip failed
