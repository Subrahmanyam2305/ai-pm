---
title: 'NameError: Name ''device'' is not defined'
type: issue
slug: issue-517
createdAt: '2022-12-01T19:10:19Z'
number: 517
state: open
labels: []
author: Zoranvedek
assignees: []
comments: 2
created_at: '2022-12-01T19:10:19Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/517'
---
# NameError: Name 'device' is not defined

**State**: open | **Labels**: none
**Author**: Zoranvedek | **Comments**: 2

I'm at a road block and have no idea as to  how to  move forward:


NameError                                 Traceback (most recent call last)
[<ipython-input-8-59f78828dc28>](https://localhost:8080/#) in <module>
    548 # dispatch to appropriate renderer
    549 if anim_args.animation_mode == '2D' or anim_args.animation_mode == '3D':
--> 550     render_animation(args, anim_args)
    551 elif anim_args.animation_mode == 'Video Input':
    552     render_input_video(args, anim_args)

[<ipython-input-8-59f78828dc28>](https://localhost:8080/#) in render_animation(args, anim_args)
    199     predict_depths = (anim_args.animation_mode == '3D' and anim_args.use_depth_warping) or anim_args.save_depth_maps
    200     if predict_depths:
--> 201         depth_model = DepthModel(device)
    202         depth_model.load_midas(models_path)
    203         if anim_args.midas_weight < 1.0:

NameError: name 'device' is not defined



....any  help is appreciated. 
