---
title: Mapper failed with no output in sparse folder
type: issue
slug: issue-177
createdAt: '2023-09-08T08:21:47Z'
number: 177
state: closed
labels: []
author: janbro
assignees: []
comments: 10
created_at: '2023-09-08T08:21:47Z'
closed_at: '2023-09-09T17:59:05Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/177'
---
# Mapper failed with no output in sparse folder

**State**: closed | **Labels**: none
**Author**: janbro | **Comments**: 10

When running `python convert.py -s data\playroom\`, the conversion fails at the second Mapper step of undistorting the images. I looked into the distorted image folder and there is no output in the sparse folder, even though that step looks to be completed successfully. Tested using the playroom scene from the paper's website. Also tried with/without the resize flag.
https://github.com/graphdeco-inria/gaussian-splatting/blob/ea68bdf29c3b11d1a7ec2e5a11b1af2c266bd7f2/convert.py#L55-L78
```
Bundle adjustment report
------------------------
    Residuals : 28392
   Parameters : 3731
   Iterations : 3
         Time : 0.0306153 [s]
 Initial cost : 0.477419 [px]
   Final cost : 0.468947 [px]
  Termination : Convergence

  => Merged observations: 0
  => Completed observations: 11
  => Filtered observations: 1
  => Changed observations: 0.000738

==============================================================================
Retriangulation
==============================================================================

  => Completed observations: 19
  => Merged observations: 273
  => Retriangulated observations: 8

==============================================================================
Global bundle adjustment
==============================================================================

iter      cost      cost_change  |gradient|   |step|    tr_ratio  tr_radius  ls_iter  iter_time  total_time
   0  3.923088e+04    0.00e+00    2.36e+04   0.00e+00   0.00e+00  1.00e+04        0    2.78e-02    1.74e-01

CHOLMOD version 3.0.14, Oct 22, 2019: Symbolic Analysis: status: OK
  Architecture: Microsoft Windows
    sizeof(int):      4
    sizeof(SuiteSparse_long):  8
    sizeof(void *):   8
    sizeof(double):   8
    sizeof(Int):      4 (CHOLMOD's basic integer)
    sizeof(BLAS_INT): 4 (integer used in the BLAS)
  Results from most recent analysis:
    Cholesky flop count: 9.7363e+06
    Nonzeros in L:       49230
  memory blocks in use:          11
  memory in use (MB):           0.0
  peak memory usage (MB):       0.2
  maxrank:    update/downdate rank:   8
  supernodal control: 1 40 (supernodal if flops/lnz >= 40)
  nmethods:   number of ordering methods to try: 1
    method 0: natural
        flop count: 9.7363e+06
        nnz(L):     49230
  OK
ERROR:root:Mapper failed with code -1073741819. Exiting.
```
