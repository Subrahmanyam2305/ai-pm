---
title: 'img2img: Uncomplete process in the cmd window'
type: issue
slug: issue-427
createdAt: '2022-10-25T14:49:36Z'
number: 427
state: open
labels: []
author: HakkamDaRed
assignees: []
comments: 1
created_at: '2022-10-25T14:49:36Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/427'
---
# img2img: Uncomplete process in the cmd window

**State**: open | **Labels**: none
**Author**: HakkamDaRed | **Comments**: 1

Hey everyone,

I'm quite new to all this SD thing, and I only roughly understand how it works.
Still, I noticed something suspicious and don't know if it's normal.

When I use txt2img, it works fine, every sampling steps are done.
But when I try to use img2img, it seems like the Total progress cannot reach 100% because the line above has a reduced amount of steps to do ( why ? ) and when it reaches 100%, all the work is considered done.
You can see it better on this pic:

![Errors with img2img](https://user-images.githubusercontent.com/116443671/197804125-c1500b28-3a18-4d37-b7de-e73e4e784afa.png)

My question is: is this a real problem or is it normal and explanable by some coding science I just can't understand ? ^^

Thanks for your help, cheers ;)


PS: I used this tuto to install SD on my computer:
https://www.youtube.com/watch?v=oTrmgXuc3e8

And just replaced "attention.py" and "model.py" with the ones proposed here:
https://www.reddit.com/r/StableDiffusion/comments/xalaws/test_update_for_less_memory_usage_and_higher/
To have better performances and higher resolutions.
