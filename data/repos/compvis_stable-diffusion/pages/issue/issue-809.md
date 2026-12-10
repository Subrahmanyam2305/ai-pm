---
title: How to write the data config in v1-inference.yaml by myself?
type: issue
slug: issue-809
createdAt: '2023-11-17T08:59:57Z'
number: 809
state: open
labels: []
author: liuchangzong
assignees: []
comments: 1
created_at: '2023-11-17T08:59:57Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/809'
---
# How to write the data config in v1-inference.yaml by myself?

**State**: open | **Labels**: none
**Author**: liuchangzong | **Comments**: 1

It looks like there should have the data config in the v1-inference.yaml.

Because in the main.py of line 663[https://github.com/CompVis/stable-diffusion/blob/main/main.py#L663](url), we need config.data.

Should I write it by myself? or where can I find the source code or tutorial to write it.

Can anyone help me please?

ps: it looks like animatediff code have write the class webVid10M to load a dataset.
