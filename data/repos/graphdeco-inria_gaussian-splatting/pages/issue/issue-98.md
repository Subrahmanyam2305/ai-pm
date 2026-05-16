---
title: Stereo 3D Rendering Modes
type: issue
slug: issue-98
createdAt: '2023-08-17T21:27:18Z'
number: 98
state: closed
labels: []
author: AndrewHazelden
assignees: []
comments: 9
created_at: '2023-08-17T21:27:18Z'
closed_at: '2023-10-21T14:04:13Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/98'
---
# Stereo 3D Rendering Modes

**State**: closed | **Labels**: none
**Author**: AndrewHazelden | **Comments**: 9

When the `--rendering-mode 1` CLI flag is enabled the built-in "Anaglyph" stereo 3D rendering option is enabled. 

It would be nice to have support for several different stereo 3D rendering modes. This would allow passive stereo 3D displays to be used when connected with an "extended desktop" monitor output mode in the display preferences.

Additional rendering modes like SBS (Side by Side), OU (Over/Under), and Interlace stereo 3D output would be possible with the addition of several extra fragment shaders in the "shaders\core\" folder.

## Stereo SBS Output Example

Here is a patched version of the "anaglyph.fp" file that supports Side By Side stereo3D output:

```
/*
 * Copyright (C) 2020, Inria
 * GRAPHDECO research group, https://team.inria.fr/graphdeco
 * All rights reserved.
 *
 * This software is free for non-commercial, research and evaluation use 
 * under the terms of the LICENSE.md file.
 *
 * For inquiries contact sibr@inria.fr and/or George.Drettakis@inria.fr
 */


#version 420

layout(binding = 0) uniform sampler2D left;
layout(binding = 1) uniform sampler2D right;
layout(location= 0) out vec4 out_color;

in vec2 vertex_coord;

void main(void) {
    vec2 texcoord = (vertex_coord + vec2(1.0)) / 2.0;
    vec2 tl = vec2(texcoord.x / 0.5, texcoord.y);
    vec2 tr = vec2(texcoord.x / 0.5, texcoord.y);
    vec4 cl = texture(left, tl);
    vec4 cr = texture(right, tr);
    out_color = vertex_coord.x < 0 ? vec4(cl.r, cl.g, cl.b, 1.0) : vec4(cr.r, cr.g, cr.b, 1.0);
}
```



![SBS Stereo Output](https://github.com/graphdeco-inria/gaussian-splatting/assets/909728/71776257-9475-4fc8-b2a3-85dc72dc9278)

