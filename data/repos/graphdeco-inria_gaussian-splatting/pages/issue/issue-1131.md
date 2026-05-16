---
title: >-
  Significant Performance Discrepancy Between Latest and Older Versions on the
  Same Dataset
type: issue
slug: issue-1131
createdAt: '2025-01-06T03:56:17Z'
number: 1131
state: open
labels: []
author: irisfreesiri
assignees: []
comments: 2
created_at: '2025-01-06T03:56:17Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1131'
---
# Significant Performance Discrepancy Between Latest and Older Versions on the Same Dataset

**State**: open | **Labels**: none
**Author**: irisfreesiri | **Comments**: 2

Hi,

I recently checked out two different versions of the Gaussian Splatting project on my machine:

Latest version: Commit 54c035f (released on October 31, 2024)
Older version: Commit d9fad7b (released on February 13, 2024)
I ran both versions on the same dataset (coffee), but the results differed significantly. Specifically, the latest version produced much lower scores compared to the older version.

training result form latest version:
![image](https://github.com/user-attachments/assets/d30542c8-d264-4d5f-9815-b83c6ce3a61d)
![image](https://github.com/user-attachments/assets/716e8517-4586-47dd-a5a5-3c2071cc53c3)

training result form older version:
![image](https://github.com/user-attachments/assets/d9f3e7a9-6a87-404d-845e-97b19e0918c9)
![image](https://github.com/user-attachments/assets/e2cd53f2-2e2a-4728-9d13-de0c3011e5a5)

This makes me wonder if there were any changes introduced between these versions that might have affected the performance. Unfortunately, I couldn't identify any obvious reasons for this discrepancy from the commit history.

Is anyone actively maintaining this project? If so, could you clarify if there were intentional changes that might explain the difference in results?

Any help or insights would be greatly appreciated.

Thank you!


