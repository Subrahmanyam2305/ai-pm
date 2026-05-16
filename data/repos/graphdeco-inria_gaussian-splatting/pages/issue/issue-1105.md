---
title: 'On dummy camera placement : Open3D vs GS renders'
type: issue
slug: issue-1105
createdAt: '2024-12-12T15:54:34Z'
number: 1105
state: open
labels: []
author: leblond14u
assignees: []
comments: 2
created_at: '2024-12-12T15:54:34Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1105'
---
# On dummy camera placement : Open3D vs GS renders

**State**: open | **Labels**: none
**Author**: leblond14u | **Comments**: 2

Hi, 

I followed the #506 issue to get new camera placed in my scene. 
However I'm encountering an issue with the placement of those cameras. 
I have a pose in 3D that is following the C2W coordinate system and a rotation (to flip the axes to colmap like cameras). 
So what I've done is placing the new camera pose at this C2W position and rotation like so : 
``` 
pose[:3, 3] = torch.from_numpy(path_center).float()
pose[1, 3] += 500
        
# Rotation for BEV: 90-degree rotation around X-axis to look down along Y-axis (COLMAP coordinate system).
R_BEV = torch.tensor([[1,  0,  0],   # X-axis remains the same
                           [0,  0,  -1],   # Z becomes Y
                           [0, 1,  0]])  # Y becomes -Z

pose[:3, :3] = R_BEV  # Update the rotation part with BEV rotation

pose = np.linalg.inv(pose.numpy())  # Convert to NumPy array
self.R = pose[:3, :3]  # Rotation matrix for the camera
self.T = pose[:3, 3]   # Translation vector for the camera
```
When applying those operations with open3D I can see my coordinate system is indeed well positioned in space with the right axes switch to make it to the colmap format. 
However with the GS process I noticed that my renders were taken with a shift in camera position. 
I suspect it could come from the fact the operations are done the OpenGL way but I didn't succeed yet to find the right transform.

Thanks in advance,
Best,

Hugo

