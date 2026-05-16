---
title: libembree problem/ build SIBR on Ubuntu22.04
type: issue
slug: issue-507
createdAt: '2023-11-30T03:43:39Z'
number: 507
state: closed
labels: []
author: dawnJiang
assignees: []
comments: 2
created_at: '2023-11-30T03:43:39Z'
closed_at: '2024-02-09T23:53:06Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/507'
---
# libembree problem/ build SIBR on Ubuntu22.04

**State**: closed | **Labels**: none
**Author**: dawnJiang | **Comments**: 2

I noticed that when building SIBR_viewer on Ubuntu22.04, it report a mistake about -lembree
It's because of the name problem on Ubuntu, when I try ```sudo apt-get install -y libembree-dev```, I found that it's name is 'lib/x86_64-linux-gnu/libembree3.so', so I have to make a symbolic link by ```sudo ln -s /lib/x86_64-linux-gnu/libembree3.so /lib/x86_64-linux-gnu/libembree.so``` it worked
