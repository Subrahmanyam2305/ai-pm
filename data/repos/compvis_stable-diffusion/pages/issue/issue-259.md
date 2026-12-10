---
title: Diffusion Stalls After 50th Iteration Loop
type: issue
slug: issue-259
createdAt: '2022-09-10T15:52:55Z'
number: 259
state: closed
labels: []
author: MojoJojo43
assignees: []
comments: 2
created_at: '2022-09-10T15:52:55Z'
closed_at: '2022-09-13T21:15:26Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/259'
---
# Diffusion Stalls After 50th Iteration Loop

**State**: closed | **Labels**: none
**Author**: MojoJojo43 | **Comments**: 2

**SOLUTION** - It was indeed my cores heating up that was causing the stall. I tweaked my fan settings using GPU Tweak III and that did the trick!

Howdy all,

Every time I run "--n_iter", it hangs once it goes over the 50th iteration. So for example, if I add let's say "--n_iter 100" to my prompt and let it run, then somewhere along the way it ends up hanging. This morning I woke up and noticed it hung at 52/100. 

GPU is fine, never got over 90 degrees so I ruled out heat being an issue..... I think. No idea what I'm talking about over here.

Any thoughts or suggestions?

Thanks

UPDATE

I have to take back the 90 degrees comment. I looked in the log and realized I was looking at the wrong date. It did actually get up to 98 degrees...... so pretty friggin hot. I moved my system so that the exhaust is pointing out towards the middle of the room instead of towards the wall with fans redirecting the air. 

We shall see.
