---
title: >-
  Stereo Vision (Representation):  Where are we coming from? Where are we
  going?      
type: issue
slug: issue-478
createdAt: '2023-11-17T13:46:25Z'
number: 478
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 2
created_at: '2023-11-17T13:46:25Z'
closed_at: '2024-02-10T00:06:34Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/478'
---
# Stereo Vision (Representation):  Where are we coming from? Where are we going?      

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 2

If we, as prophets, knew the ultimate form of stereoscopic vision, especially the ultimate representation of three/four/five/...-dimensionality, how would we rethink the considerable time and effort spent today on various trending/hot but possibly transitional technologies?

point cloud*/gauss-points, surface/mesh, sdf/udf, volume, nerf*, function-based, ...
implicit/explicit
representation: 2.5D, 3D, 4D, 5D, ...
static/dynamic(time)
discrete/dontinuous
different physicial attributes (rigid-body/soft/particle);  surface/no-clean-surface;  transparent/translucent/opaque; ....)
light/material
intractive/not
heavy-reconstruciton,  image-condition-generation
camera-pose/free
...
...

as a layman:
    from mesh to nerf, from nerf* to gs, ...
    focus on speed, focus on quality, focus on dynamic, focus on interactive, ...
    from a to b, form b to c,  where is z?

I found:  what is the ultimate stereo representation is the FIRST problem, at least, we should consider "for the majority of situations": 
P1) explicit suface or volume | interactivie: for physicial interaction, such as in metaverse，in game,  in 3d-interactive-show, ... (not-only purely visually ...）
P2) dynamic/time: for dynamic-movie/video generation, live-digital-show, ...
P3) rigid-body first, ideally compatible with diverse physical properties:  interactive rigid,  purely-visual-object(anything in the distant background in a movie or game,  non-rigid, ...
P4) quality, no-UE5 quality, no momey, just an academic exploration, but commercial toy.   even need LOD, ...
P5) speed:   pure-render without differentable > non-differentable render in editor > differentable render in infer (fit-mode, or gen-mode) > differenntable render in train(gen-mode)
P6) single-image gen ...
P7) camera-pose automaticlly (algorithm-internal)
P8) lighting-able, (not only model generation(under differnt lights), but also model using(for different lighting+materials))...
P9) ...

NeRF: including Instant***,  still slow, non-editable, not-interactive, ...
GS:  weak-surface, not-interactive, no-lighting, ...


"Yes, as a layman in stereo vision and computer graphics, 
I am not only reflecting on the perplexing situation myself,
but also reading some papers and articles, 
such as '2308.02751 NeRFs: The Search for the Best 3D Representation'."


NO ANSWER, SO FAR。  
I'm in pain, can't go on.  --- it's just a joke.


What is the ultimate stereo representation ???
Where are we coming from? Where are we going?   


HAVE ANSWER!
Return to the place where the demiurge was born: 
select/design the ‘best’ stereo representation firstly, 
prioritize meeting more requirements based on priority as much as possible, rather than solely focusing on speed.
for example:  (iff on GS direction)
    flat-cloud-gauss-pointS and flat-single-guass-point to get an approximate surface   (done)
    learn from UV-map instead of SH for complex texture, and lighting-able, ... (todo, ideas so far)
    ......








