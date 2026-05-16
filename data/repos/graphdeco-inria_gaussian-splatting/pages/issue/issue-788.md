---
title: Build error on GCC 13 due to missing headers
type: issue
slug: issue-788
createdAt: '2024-05-04T15:12:42Z'
number: 788
state: open
labels: []
author: yklcs
assignees: []
comments: 1
created_at: '2024-05-04T15:12:42Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/788'
---
# Build error on GCC 13 due to missing headers

**State**: open | **Labels**: none
**Author**: yklcs | **Comments**: 1

[GCC 13 does not implicitly include cstdint](https://gcc.gnu.org/gcc-13/porting_to.html), which breaks builds.

```
diff-gaussian-rasterization/cuda_rasterizer/rasterizer_impl.h(24): error: namespace "std" has no member "uintptr_t"
          std::size_t offset = (reinterpret_cast<std::uintptr_t>(chunk) + alignment - 1) & ~(alignment - 1);
```

