---
title: How to debug .cu files
type: issue
tags:
  - issue
---
# How to debug .cu files

**State**: open | **Labels**: none
**Author**: seanzhuh | **Comments**: 7

Hi, thanks for your wonderful work and neat cuda implementation with clear file structures.

A starting point to learn 3d gaussian splatting would be to jump into every piece of code and see what they are actually doing. Unfortunately however, the pdb from python does not support debug in cuda/c++ files. I've searched the internet and found a seemingly viable solution. 

The solution is that, open two terminals, one is shell1 and the other is shell2. In shell 2, enter python shell, then in shell 1, `ps -aux | grep python` and run `cuda-gdb -p PID` to attach to the python process in shell 1. Then breakpoints can be set via `break forward.cu:429`. After setting breakpoints, run `continue` in shell 2. Then in  shell 1, `import os`, and `os.system('python train.py')`. 

The above pipeline works under projects written in pure cuda. The whole project can be compiled using `nvcc -Xcompiler -fPIC -std=c++11 -shared -arch=sm_60 -G -g -o t383.so t383.cu -DFIX` for instance.

However, since 3dgs is a mix of python, c++, and cuda. I didn't know how to specify these arguments in setup.py or CMakeLists.txt files. As a result, when set breakpoints using `break forward.cu:497`, cuda-gdb complains that it can not find the source files, which I guess the problem is in linking stage? 

Can someone help with this?
