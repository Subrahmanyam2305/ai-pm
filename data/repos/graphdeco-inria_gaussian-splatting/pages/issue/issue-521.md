---
title: confusion about the normalization term in forward.cu
type: issue
slug: issue-521
createdAt: '2023-12-05T03:22:53Z'
number: 521
state: open
labels: []
author: WXizhi
assignees: []
comments: 1
created_at: '2023-12-05T03:22:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/521'
---
# confusion about the normalization term in forward.cu

**State**: open | **Labels**: none
**Author**: WXizhi | **Comments**: 1

Hello,authors. I relate Equ(20) in section 6.1 of EWA Splatting (Zwicker etal.2002) to Line343 in forward.cu `float alpha = min(0.99f, con_o.w * exp(power))` , which is supposed as 2D gaussian. However, I didn't find the normalization term   ![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/111741590/c6017867-ebfd-4354-86cd-9efbe274f4ad). Could you explain why the normalization term is omitted or whether it is calculated somewhere else? thank you a lot.



