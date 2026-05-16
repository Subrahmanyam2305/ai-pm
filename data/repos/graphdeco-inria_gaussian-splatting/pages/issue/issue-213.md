---
title: >-
  Here's a recommendation to greatly enhance the usefulness of Gaussian
  Splatting
type: issue
slug: issue-213
createdAt: '2023-09-19T06:12:11Z'
number: 213
state: closed
labels: []
author: Aphexus
assignees: []
comments: 4
created_at: '2023-09-19T06:12:11Z'
closed_at: '2023-10-10T20:05:59Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/213'
---
# Here's a recommendation to greatly enhance the usefulness of Gaussian Splatting

**State**: closed | **Labels**: none
**Author**: Aphexus | **Comments**: 4

You should be able to use AI image generation on the data to paint the scene to make it even more crystal clear and patch up any missing or inaccurate data.

That is, hypothetically you could plug in to something like stable diffusion to fill in missing data in real time or even modify the scene(e.g., say to add missing parts to "randomize" the data or remove things).

That is, using 3D stable diffusion techniques + Gaussian splatting should allow one to generate 3d worlds in much higher detail using 3D image data. These could be used to build game world. This this obviously can't be done in real time but the option then is to use stable diffusion or other AI techniques to fill in missing Gaussian data before hand.

In fact, maybe a hybrid approach could be used where the training is ran on both simultaneously in a parallel solver. E.g., generate Gaussian data that drives the stable diffusion which then drives the Gaussian training that then drives the stable diffusion etc.

Hypothetically you could also use it to build 3d worlds that use the topological aspects captured from the image set but are "painted" differently according to, say, command prompts like chatGPT. 

E.g., rather than having to have to build a 3D world for a game one can simply use such a technique with some text prompts to generate the world.

One could get quite crazy with the idea and use some type of  hierarchy to define regions in the world which drive changes in the world such as a large Gaussian that defines a category that is put in to the chatGPT prompt. The spatial hierarchy drives the categorical information. This allows, for example, one to then make global changes independently of the local changes.

e.g., "Winter" and "Summer" would be two large scale "Gaussians" that drive the environment generated. One could also then "blend" between the two because one would have Gaussian splattings from both sides(the summer and winter) so one could have smooth transitions.

It may be possible, for example, to use AI image generation to increase the resolution(generating splattings) which can then be used to optimize the scenery to reduce the storage requirements further.

At some point one can then use Gaussian Splattering as models themselves in the same vein as assets are used in 3D programs(of course this is already being done but one doesn't have the ability yet to morph those models using something like stable diffusion).







