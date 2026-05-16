---
title: SIBR installation failed at json.hpp
type: issue
tags:
  - issue
---
# SIBR installation failed at json.hpp

**State**: open | **Labels**: none
**Author**: mingqiJ | **Comments**: 3

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/98499594/61583c4a-6d8a-4a88-9c54-3ec15030d322)

It is so weird why my installation failed at here. 

gaussian-splatting/SIBR_viewers/src/./projects/remote/json.hpp:3954:14: fatal error: filesystem: No such file or directory

#include < filesystem >

My environment is ubuntu 2204 cmake 3.24 gcc 7.5 cuda 11.8
