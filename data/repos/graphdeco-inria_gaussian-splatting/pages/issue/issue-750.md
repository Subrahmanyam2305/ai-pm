---
title: >-
  What is the 'correct' 'data range' in gaussian splatting .ply?  especial for
  different render/viewers.
type: issue
slug: issue-750
createdAt: '2024-04-12T10:13:15Z'
number: 750
state: open
labels: []
author: yuedajiong
assignees: []
comments: 0
created_at: '2024-04-12T10:13:15Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/750'
---
# What is the 'correct' 'data range' in gaussian splatting .ply?  especial for different render/viewers.

**State**: open | **Labels**: none
**Author**: yuedajiong | **Comments**: 0

I tried a mini demo, but different renders/viewers, have diffent output images (not view diff).

Does anybody help to point out my error? 


This is a mini demo (only 4 points):

def gauss(rgb2sh=1, log4exp=1):
    p = [
            [0.0, 0.0, 0.0],
            [1.0, 0.0, 0.0],
            [0.0, 1.0, 0.0],
            [0.0, 0.0, 1.0],
        ]  #[-1,+1] * factor
    c = [
            [0.6, 0.5, 0.4], 
            [1.0, 0.0, 0.0], 
            [0.0, 1.0, 0.0], 
            [0.0, 0.0, 1.0],
        ]  #[0,1] -> rgb2sh()
    a = [
            [1.0],
            [0.7],
            [0.4],
            [0.1],
        ]  #[0,1]
    s = [
            [0.10, 0.10, 0.10],
            [0.05, 0.05, 0.10],
            [0.15, 0.15, 0.10],
            [0.20, 0.20, 0.10],
        ]  #[-∞,+∞] -> log4exp()
    r = [
            [1.0, 0.0, 0.0, 0.0],
            [1.0, 0.0, 0.0, 0.0],
            [1.0, 0.0, 0.0, 0.0],
            [1.0, 0.0, 0.0, 0.0],
        ]  #[-1, 1]  #unit-quaternion
    return np.concatenate([np.array(p), (np.array(c)-0.5)/0.28209479177387814 if rgb2sh else np.array(c), np.array(a), np.log(np.array(s)) if log4exp else np.array(s), np.array(r)], axis=-1).astype(np.float32)


And this is my wanted image/one view:

![gs__rgb2sh_1__log4exp_1 ply](https://github.com/graphdeco-inria/gaussian-splatting/assets/52232153/e4c7bbee-0547-4d62-880c-ad666368671c)




my mini data_maker and mini file_viewer:

[00 GS_make__GS_view.zip](https://github.com/graphdeco-inria/gaussian-splatting/files/14957376/00.GS_make__GS_view.zip)

















