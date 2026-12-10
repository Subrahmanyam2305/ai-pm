---
title: 'How to import the module '
type: issue
slug: issue-591
createdAt: '2023-01-24T16:06:21Z'
number: 591
state: open
labels: []
author: sci205
assignees: []
comments: 1
created_at: '2023-01-24T16:06:21Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/591'
---
# How to import the module 

**State**: open | **Labels**: none
**Author**: sci205 | **Comments**: 1

Hi! 
I'm building a model that should use stable diffusion. 
I'm using poetry to build up the environment, so I run " poetry add git+https://github.com/CompVis/stable-diffusion.git" and this correctly adds latent-diffusion in my .toml file.
Now I need to import it in my code, but I'm having problems: normally I would simply write "import latent-diffusion", but since the name contains a minus it's not possible to import it this way.
Hope someone could help, thanks!
