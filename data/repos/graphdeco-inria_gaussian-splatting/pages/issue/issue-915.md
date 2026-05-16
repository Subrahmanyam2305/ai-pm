---
title: SIBR remote viewer
type: issue
slug: issue-915
createdAt: '2024-07-30T16:38:44Z'
number: 915
state: open
labels: []
author: wjmenu
assignees: []
comments: 0
created_at: '2024-07-30T16:38:44Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/915'
---
# SIBR remote viewer

**State**: open | **Labels**: none
**Author**: wjmenu | **Comments**: 0

**Problem Description:**
Hey, I have some issues with the remote viewer. I am training the model on a remote machine through SSH connection and want to view it on a different machine. Hence, I want to use the remote viewer provided. I am forwarding the traffic from my viewing host to the listening port on the host running the training. I've tried to no avail : 
`ssh -L 6009:127.0.0.1:6009<username>@<training-host-ip>`
I've also selected different ports that I know are open, but no success. I am not very experienced with port forwarding so any help is welcome. 
Thank you in advance.

P.S. is the remote viewer still possible post-training? Because the documentation does not specify how to configure the remote viewer after training is done.

**System details**
_Forwarding_ :
Ubuntu 22.04.4
RTX 4090 

_Receiving_ :
Windows 11
RTX 4060

