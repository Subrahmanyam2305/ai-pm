---
title: img2img seems to not unload VRAM after it finishes generation?
type: issue
slug: issue-231
createdAt: '2022-09-08T15:15:23Z'
number: 231
state: closed
labels: []
author: benedlore
assignees: []
comments: 0
created_at: '2022-09-08T15:15:23Z'
closed_at: '2022-09-08T15:54:39Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/231'
---
# img2img seems to not unload VRAM after it finishes generation?

**State**: closed | **Labels**: none
**Author**: benedlore | **Comments**: 0

I've based a bot of mine on this repo and noticed over time eventually the bot will start running out of memory for operations that previously it could do just fine (running on a 3090). I took a look and it was idling at ~23GB/24GB used when no image generation was happening. I restarted it and did a couple basic tests and noticed that if I continually to text to image generations, the VRAM increases to a point and then stays there indefinitely, but with img2img it increases much further and does not unload after it finishes generating the images. 

I was hoping someone could help me figure out how to make it unload whatever memory it needed for that specific operation once it finishes generating images, but while keeping the model loaded. 

Very basic stats:

- GPU Idling no bot loaded: **0.1GB/24GB VRAM used**
- Model loaded (but no generations made): **4.9GB/24GB VRAM used**
- After any number of text to image generations: **7.9GB/24GB VRAM used**
 
Then, img2img causes it to additive load more and more until it is sitting there at almost 100% VRAM usage even when it is not generating anything. I would like to figure out how to get it back down to that 7.9GB or 4.9GB, because I do need a small amount of VRAM off the top for other bot functionality, and when it is idling at 99% VRAM usage, it makes that impossible.
