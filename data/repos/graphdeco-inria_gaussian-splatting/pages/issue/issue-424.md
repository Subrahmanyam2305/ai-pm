---
title: a real case
type: issue
slug: issue-424
createdAt: '2023-11-02T12:21:23Z'
number: 424
state: open
labels: []
author: yuedajiong
assignees: []
comments: 12
created_at: '2023-11-02T12:21:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/424'
---
# a real case

**State**: open | **Labels**: none
**Author**: yuedajiong | **Comments**: 12

1. video

https://github.com/graphdeco-inria/gaussian-splatting/assets/52232153/0fa1dffa-d86b-420b-bf16-ac0f81220a0d

2. 120 frames images (360 degree, background segmented) and colmap transforms.json
[wizard.zip](https://github.com/graphdeco-inria/gaussian-splatting/files/13238558/wizard.zip)

3. trained .ply/gauss-point-cloud,  default training parameter,  random point-cloud as input(not colmap output)
[ply_030000_o.zip](https://github.com/graphdeco-inria/gaussian-splatting/files/13238584/ply_030000_o.zip)

4. capturing from webgl viewer (https://antimatter15.com/splat/),  quality soso, no correct depth/surface. 
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/52232153/6bc687a5-f85c-4d5b-9d42-df244abecff9)
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/52232153/a92343e0-0e3a-4fa3-956b-09ef1b7c16bb)

and, I have tried this viewer (https://poly.cam/gaussian-splatting) the object looks better, but still garbage points around.
maybe as @clement-chupin said, this is caused by the big black background.

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/52232153/58b82e60-fea6-4167-aae3-3464cfa57ee5)
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/52232153/921b280e-8cae-4607-89fa-cb1d58ef1a6c)
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/52232153/81e70e7a-ce60-421c-8ba2-a7c74262bbb4)

now, we can see, even though we do not require mesh, the GS has NOT good consistency.  that is, for same point in 3d space, there are different lighting, clarity.   especial from new camera viewpoints.   And I found, the camera distance is very sensitive, especial go nearly. 

a lesson to me: "use official viewer",  some unofficial viewers have diffent rendering qualities.
I will try official viewer, maybe better, but just in 2D.  (but the artifacts/float  points like cloud), still existing) 

5. the mesh is worse than the images, not upload.


SO:   looking good visually In 2D doesn't equate to being more accurate physical realism in 3D. 


