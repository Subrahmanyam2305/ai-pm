---
title: >-
  SIBR Viwer cannot view the internal network --ip 172.16.9.83 --port 11023
  training
type: issue
slug: issue-1314
createdAt: '2026-01-30T01:18:24Z'
number: 1314
state: open
labels: []
author: Moeus
assignees: []
comments: 1
created_at: '2026-01-30T01:18:24Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1314'
---
# SIBR Viwer cannot view the internal network --ip 172.16.9.83 --port 11023 training

**State**: open | **Labels**: none
**Author**: Moeus | **Comments**: 1

python train.py -s "$DATA_PATH" --iterations 6000 -r 1 --ip 0.0.0.0 --port 11023
I am training on a Linux server with the IP address 172.16.9.83

./SIBR_remoteGaussian_app --ip 172.16.9.83 --port 11023
Running the viewer on Windows, it starts normally, but nothing is visible
What is going on here?
