---
title: ‘0.5 bias’ in 'SH_to_RGB'
type: issue
tags:
  - issue
---
# ‘0.5 bias’ in 'SH_to_RGB'

**State**: closed | **Labels**: none
**Author**: hjr37 | **Comments**: 1

Thank you for your surprising work.
I found that **‘0.5’** was added during the **‘SH_to_RGB’** process, as shown in the following image. In addition, if the RGB value from SH coefficients is not fed into a **Sigmoid activation function**, will this result in a RGB value greater than **'1.0'**, which is unreasonable for the normalized RGB value.
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/116424970/f883cfa7-9eda-4cfa-b1dc-a661e6811c3f)

