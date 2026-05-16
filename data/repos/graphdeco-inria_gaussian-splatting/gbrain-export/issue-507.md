---
title: libembree problem/ build SIBR on Ubuntu22.04
type: issue
tags:
  - issue
---
# libembree problem/ build SIBR on Ubuntu22.04

**State**: closed | **Labels**: none
**Author**: dawnJiang | **Comments**: 2

I noticed that when building SIBR_viewer on Ubuntu22.04, it report a mistake about -lembree
It's because of the name problem on Ubuntu, when I try ```sudo apt-get install -y libembree-dev```, I found that it's name is 'lib/x86_64-linux-gnu/libembree3.so', so I have to make a symbolic link by ```sudo ln -s /lib/x86_64-linux-gnu/libembree3.so /lib/x86_64-linux-gnu/libembree.so``` it worked
