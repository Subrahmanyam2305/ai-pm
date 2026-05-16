---
title: Fail to build submodules
type: issue
slug: issue-128
createdAt: '2023-08-26T08:56:26Z'
number: 128
state: closed
labels: []
author: MichaelYu781
assignees: []
comments: 3
created_at: '2023-08-26T08:56:26Z'
closed_at: '2023-08-31T08:44:57Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/128'
---
# Fail to build submodules

**State**: closed | **Labels**: none
**Author**: MichaelYu781 | **Comments**: 3

hi, i have the problem when `pip install submodules/simple-knn`, the output is as follows:
```
running install
running bdist_egg
running egg_info
writing simple_knn.egg-info/PKG-INFO
writing dependency_links to simple_knn.egg-info/dependency_links.txt
writing top-level names to simple_knn.egg-info/top_level.txt
reading manifest file 'simple_knn.egg-info/SOURCES.txt'
writing manifest file 'simple_knn.egg-info/SOURCES.txt'
installing library code to build/bdist.linux-x86_64/egg
running install_lib
running build_ext
/home/yyy/anaconda3/envs/GS/lib/python3.7/site-packages/torch/utils/cpp_extension.py:820: UserWarning: There are no g++ version bounds defined for CUDA version 11.6
  warnings.warn(f'There are no {compiler_name} version bounds defined for CUDA version {cuda_str_version}')
building 'simple_knn._C' extension
Emitting ninja build file /home/yyy/CodeField/gaussian-splatting/submodules/simple-knn/build/temp.linux-x86_64-3.7/build.ninja...
Compiling objects...
Allowing ninja to set a default number of workers... (overridable by setting the environment variable MAX_JOBS=N)
1.8.2
g++ -pthread -shared -B /home/yyy/anaconda3/envs/GS/compiler_compat -L/home/yyy/anaconda3/envs/GS/lib -Wl,-rpath=/home/yyy/anaconda3/envs/GS/lib -Wl,--no-as-needed -Wl,--sysroot=/ /home/yyy/CodeField/gaussian-splatting/submodules/simple-knn/build/temp.linux-x86_64-3.7/spatial.o /home/yyy/CodeField/gaussian-splatting/submodules/simple-knn/build/temp.linux-x86_64-3.7/simple_knn.o /home/yyy/CodeField/gaussian-splatting/submodules/simple-knn/build/temp.linux-x86_64-3.7/ext.o -L/home/yyy/anaconda3/envs/GS/lib/python3.7/site-packages/torch/lib -L/usr/local/cuda-11.6/lib64 -lc10 -ltorch -ltorch_cpu -ltorch_python -lcudart -lc10_cuda -ltorch_cuda_cu -ltorch_cuda_cpp -o build/lib.linux-x86_64-3.7/simple_knn/_C.cpython-37m-x86_64-linux-gnu.so
g++: error: /home/yyy/CodeField/gaussian-splatting/submodules/simple-knn/build/temp.linux-x86_64-3.7/spatial.o: No such file or directory
g++: error: /home/yyy/CodeField/gaussian-splatting/submodules/simple-knn/build/temp.linux-x86_64-3.7/simple_knn.o: No such file or directory
g++: error: /home/yyy/CodeField/gaussian-splatting/submodules/simple-knn/build/temp.linux-x86_64-3.7/ext.o: No such file or directory
error: command 'g++' failed with exit status 1
```
