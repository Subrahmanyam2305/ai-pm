---
title: 'Loss not significantly decreasing '
type: issue
slug: issue-1050
createdAt: '2024-11-05T12:11:25Z'
number: 1050
state: closed
labels: []
author: lzfdw
assignees: []
comments: 3
created_at: '2024-11-05T12:11:25Z'
closed_at: '2024-11-06T12:39:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1050'
---
# Loss not significantly decreasing 

**State**: closed | **Labels**: none
**Author**: lzfdw | **Comments**: 3

Hello, I am encountering some issues while training. Here are the details:

Loss: The Loss does not decrease significantly during training and remains relatively high.
Training time: The training time is much shorter than expected.
Output point cloud: The point cloud generated after training is sparse (both in quantity and quality).

I use [Here](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/datasets/input/tandt_db.zip) to train. But the result is bad. Here are screenshots of my training process , the output point cloud file and the result.

training process:
![1](https://github.com/user-attachments/assets/b137f9e1-8867-480d-864a-60d89c96df60)

point cloud file:
![2](https://github.com/user-attachments/assets/5a6f23da-b844-4ff3-b49a-db81fe68cc6c)

 results:
![3](https://github.com/user-attachments/assets/8d879909-0132-42d7-8634-f2e79490be28)

![4](https://github.com/user-attachments/assets/da8aba4d-974c-4623-93d9-c78b0ba2dd65)

I can't find the problem

