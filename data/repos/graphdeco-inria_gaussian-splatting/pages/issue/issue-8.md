---
title: simple-knn build failure
type: issue
slug: issue-8
createdAt: '2023-07-10T19:54:48Z'
number: 8
state: closed
labels: []
author: dllu
assignees: []
comments: 1
created_at: '2023-07-10T19:54:48Z'
closed_at: '2023-07-10T21:11:31Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/8'
---
# simple-knn build failure

**State**: closed | **Labels**: none
**Author**: dllu | **Comments**: 1

With CUDA 12.0 and pytorch 2.0, it seems that simple-knn has the following build failure:

```
/home/dllu/builds/gaussian-splatting/submodules/simple-knn/simple_knn.cu(196): error: namespace "thrust" has no member "sequence"
```

It seems it is likely that will fail on other versions of CUDA as well but I haven't tried...

This is fixed with the following change:
```diff
diff --git a/simple_knn.cu b/simple_knn.cu
index 4828d2b..f99fee4 100644
--- a/simple_knn.cu
+++ b/simple_knn.cu
@@ -8,6 +8,7 @@
 #include <vector>
 #include <cuda_runtime_api.h>
 #include <thrust/device_vector.h>
+#include <thrust/sequence.h>

 #define __CUDACC__
 #include <cooperative_groups.h>
@@ -207,4 +208,4 @@ void SimpleKNN::knn(int P, float3* points, float* meanDists)
        boxMeanDist << <num_boxes, BOX_SIZE >> > (P, points, indices_sorted.data().get(), boxes.data().get(), meanDists);

        cudaFree(result);
-}
\ No newline at end of file
+}
```

(malheureusement je ne sais pas comment créer un PR sur https://gitlab.inria.fr/bkerbl/simple-knn)
