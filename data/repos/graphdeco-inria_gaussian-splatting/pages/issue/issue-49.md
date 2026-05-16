---
title: Major visual quality change in newer code update?
type: issue
slug: issue-49
createdAt: '2023-07-21T10:29:22Z'
number: 49
state: closed
labels: []
author: henrypearce4D
assignees: []
comments: 7
created_at: '2023-07-21T10:29:22Z'
closed_at: '2023-07-23T20:10:19Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/49'
---
# Major visual quality change in newer code update?

**State**: closed | **Labels**: none
**Author**: henrypearce4D | **Comments**: 7

Hi, I went through the setup of installing the code on new machine yesterday and have noticed the results now have a major drop in visual quality. 

The test was the same dataset trained with the same settings, viewing the 7000 iteration.
My dataset is 59 source images at 3008 x 4112 and ran with the command -r 4


I tested copying my original gaussian-splatting project folder over to the new PC and ran the same training and the result was the same good quality as the original.

So my questions are;

- How can I see what version of the code I am running on the original PC?
- What changes have been made that might have caused this visual quality drop in the latest release?
- If we know the changes and the cause of this, are there options to disable it or other settings for the quality to match the original?

