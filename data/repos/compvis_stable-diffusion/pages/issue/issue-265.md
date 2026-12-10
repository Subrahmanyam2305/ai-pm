---
title: How to properly format --from-file?
type: issue
slug: issue-265
createdAt: '2022-09-12T03:29:30Z'
number: 265
state: open
labels: []
author: MojoJojo43
assignees: []
comments: 4
created_at: '2022-09-12T03:29:30Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/265'
---
# How to properly format --from-file?

**State**: open | **Labels**: none
**Author**: MojoJojo43 | **Comments**: 4

Been looking since yesterday and haven't found the answer lol.

How in the heck do we accomplish executing multiple prompts from a txt file? Is there an example somewhere that shows exactly what to do?

THanks!

UPDATE

So I started tinkering around and basically just brute-forced it with every way possible. I am able to get it to read the prompts from a text file but the samples are a bit bizarre to say the least. Here is what I have come up with. This is my initial command:

`python scripts/txt2img.py --ckpt sd-v1-4.ckpt --from-file prompt-test.txt --n_samples 2 --seed 43 --n_iter 4`

and these are the two prompts located in the prompt-test.txt:

```
--prompt "classic cars"

--prompt "amazing tree house"
```
What's weird is that the first image created for the prompt is fine, but the second image is always some sort of monstrosity. So the images will be sequentially, birdhouse, monstrosity, classic car, monstrosity, birdhouse, monstrosity classic car, monstrosity, birdhouse, monstrosity....... you get the picture.

What could be causing this strangness?


