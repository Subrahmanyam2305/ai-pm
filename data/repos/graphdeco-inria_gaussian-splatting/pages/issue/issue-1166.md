---
title: convert error
type: issue
slug: issue-1166
createdAt: '2025-02-17T08:29:15Z'
number: 1166
state: open
labels: []
author: SakuraTau
assignees: []
comments: 0
created_at: '2025-02-17T08:29:15Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1166'
---
# convert error

**State**: open | **Labels**: none
**Author**: SakuraTau | **Comments**: 0

Thanks for your great work, I'm running python convert.py -s data and the page keeps getting stuck on the following page:
CHOLMOD version 3.0.14, Oct 22, 2019: Symbolic Analysis: status: OK
  Architecture: Linux
    sizeof(int): 4
    sizeof(SuiteSparse_long): 8
    sizeof(void *): 8
    sizeof(double): 8
    sizeof(Int): 4 (CHOLMOD's basic integer)
    sizeof(BLAS_INT): 4 (integer used in the BLAS)
  Results from most recent analysis.
    Cholesky flop count: 9.5041e+06
    Nonzeros in L: 46665
  memory blocks in use: 11
  memory in use (MB): 0.0
  peak memory usage (MB): 0.2
  maxrank: update/downdate rank: 8
  supernodal control: 1 40 (supernodal if flops/lnz >= 40)
  nmethods: number of ordering methods to try: 1
    method 0: natural
        flop count: 9.5041e+06
        nnz(L): 46665
  OK
And there is no file in the generated sparse folder, what is the problem and how should I fix it?


![Image](https://github.com/user-attachments/assets/256f430e-2535-4e12-9e84-28071047617e)
