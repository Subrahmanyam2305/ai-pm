---
title: Loading TUM RGBD
type: issue
slug: issue-1084
createdAt: '2024-11-26T15:10:34Z'
number: 1084
state: closed
labels: []
author: leblond14u
assignees: []
comments: 0
created_at: '2024-11-26T15:10:34Z'
closed_at: '2024-11-28T09:51:35Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1084'
---
# Loading TUM RGBD

**State**: closed | **Labels**: none
**Author**: leblond14u | **Comments**: 0

Hi GS community, 

I'm having trouble loading the TUM RGBD sequences. 
I successfully converted other datasets but when converting this one the GS camera path (as seen in the viewer and training result) is wrong. 

To my understanding the TUM poses are C2W poses with a COLMAP camera coordinate system (Z forward, X right and Y down). So in order to format it to a COLMAP sequence I just need to invert the poses with : 
``` 
R_w2c = R_c2w.T
t_w2c = -R_w2c @ t_c2w
```
And get the pose in my `images.txt` file as quaternion and translations. 
However this procedure is leading me to a wrong camera path during GS training... The camera end up under my initial gaussian representation.
It might be the same issue as in #595 but there's not much detail on the topic in this one.

Can anybody point me the thing I missed in my approach ? 

Best regards,
Have a nice day,

Hugo

