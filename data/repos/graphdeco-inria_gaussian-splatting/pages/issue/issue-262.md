---
title: Running through an issue during environment creation
type: issue
slug: issue-262
createdAt: '2023-10-01T01:40:39Z'
number: 262
state: closed
labels: []
author: mgalvi
assignees: []
comments: 3
created_at: '2023-10-01T01:40:39Z'
closed_at: '2024-02-12T11:27:30Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/262'
---
# Running through an issue during environment creation

**State**: closed | **Labels**: none
**Author**: mgalvi | **Comments**: 3

After all the instalations, when I try to create the environment into \anaconda3 in .cmd I get the following series of errors

```
CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/Operators.h'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/RedispatchFunctions.cpp'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/RedispatchFunctions.h'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/RegisterBackendSelect.cpp'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/RegisterCodegenUnboxedKernels.cpp'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/RegisterDispatchKey.cpp'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/RegisterFunctionalization.cpp'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/RegisterSchema.cpp'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/RegistrationDeclarations.h'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/TensorBody.h'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/TensorMethods.cpp'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/UfuncCPU.cpp'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/UfuncCPUKernel.cpp'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/UnboxingFunctions.cpp'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/UnboxingFunctions.h'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at C:\Users\me\anaconda3\pkgs\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0
appears to be corrupted. The path 'Lib/site-packages/torchgen/packaged/ATen/templates/aten_interned_strings.h'
specified in the package manifest cannot be found.
```

Have anybody faced something similar? I will try reinstalling everything to see if it works out.
