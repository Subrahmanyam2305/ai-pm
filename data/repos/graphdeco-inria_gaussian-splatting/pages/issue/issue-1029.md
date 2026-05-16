---
title: 'SIBR viewer Windoes, doesn''t show point view widget. '
type: issue
slug: issue-1029
createdAt: '2024-10-25T22:56:37Z'
number: 1029
state: open
labels: []
author: ForMyCat
assignees: []
comments: 1
created_at: '2024-10-25T22:56:37Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1029'
---
# SIBR viewer Windoes, doesn't show point view widget. 

**State**: open | **Labels**: none
**Author**: ForMyCat | **Comments**: 1

Hi, I encounter an issue with the prebuilt Windows SIBR view. It only shows blank when I do .\SIBR_remoteGaussian_app -m <checkpoints>. Please see the images attached below.

![image](https://github.com/user-attachments/assets/eb3646fa-89b6-46b6-ba0f-49719332c3bf)

And the powershell windows shows "Trying to connect..." without any other prompt:
![image](https://github.com/user-attachments/assets/30797058-faca-422c-8b83-ab2df25f9f41)

I have tried on 3 different Windows machiens but all encounter the same issues. I have also tried training a new checkpoint with the most up-to-date code but no luck. So I don't think the problem is caused by bad checkpoint. Previously about a few month ago I was able to use it without any problem. Can you shed some light on how I should debug or what's the issue here please? Thanks!
