---
title: Build error on GCC 13 due to missing headers
type: issue
tags:
  - issue
---
# Build error on GCC 13 due to missing headers

**State**: open | **Labels**: none
**Author**: yklcs | **Comments**: 1

[GCC 13 does not implicitly include cstdint](https://gcc.gnu.org/gcc-13/porting_to.html), which breaks builds.

```
diff-gaussian-rasterization/cuda_rasterizer/rasterizer_impl.h(24): error: namespace "std" has no member "uintptr_t"
          std::size_t offset = (reinterpret_cast<std::uintptr_t>(chunk) + alignment - 1) & ~(alignment - 1);
```

