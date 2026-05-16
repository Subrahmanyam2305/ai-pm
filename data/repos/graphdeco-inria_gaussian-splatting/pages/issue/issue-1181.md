---
title: Performance Discrepancy in ECEF Alignment for 3D Geospatial Models
type: issue
slug: issue-1181
createdAt: '2025-03-06T07:02:59Z'
number: 1181
state: open
labels: []
author: cl886699
assignees: []
comments: 0
created_at: '2025-03-06T07:02:59Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1181'
---
# Performance Discrepancy in ECEF Alignment for 3D Geospatial Models

**State**: open | **Labels**: none
**Author**: cl886699 | **Comments**: 0

I hope this message finds you well. I have been using the 3dgs library for training and aligning 3D geospatial models in the Earth-Centered, Earth-Fixed (ECEF) coordinate system. While experimenting with the library, I have encountered a significant performance drop in my models after aligning them in ECEF compared to their pre-alignment state.
Questions:
Parameter Tuning:
Is it possible that the performance drop can be mitigated by adjusting certain parameters in the training or alignment process?
If so, could you suggest which parameters to tweak and provide any guidance on how to do so effectively?
Order of Operations:
Is the approach of training the models first and then aligning them to ECEF correct, or should the alignment be done prior to training?
Alternatively, is there a recommended workflow that combines training and alignment in a way that preserves model performance?
Thank you very much for your time and assistance. I look forward to your response.
