---
title: some questions about the ply model property?
type: issue
slug: issue-298
createdAt: '2023-10-10T06:16:27Z'
number: 298
state: closed
labels: []
author: daxue2017
assignees: []
comments: 9
created_at: '2023-10-10T06:16:27Z'
closed_at: '2023-10-10T19:14:09Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/298'
---
# some questions about the ply model property?

**State**: closed | **Labels**: none
**Author**: daxue2017 | **Comments**: 9

use notepad ++ open the ply model, 
the ply format is below:

ply
format binary_little_endian 1.0
element vertex 66290
property float x
property float y
property float z
property float nx
property float ny
property float nz
property float f_dc_0
property float f_dc_1
property float f_dc_2
property float f_rest_0
property float f_rest_1
~~~~~~~~~~~~~
property float f_rest_43
property float f_rest_44
property float opacity
property float scale_0
property float scale_1
property float scale_2
property float rot_0
property float rot_1
property float rot_2
property float rot_3
end_header


-------------------------------------
the non zero property is 

property float x
property float y
property float z
property float f_dc_0
property float f_dc_1
property float f_dc_2
property float opacity
property float scale_0
property float scale_1
property float scale_2
property float rot_0
property float rot_1
property float rot_2
property float rot_3
-----------------------------
**then , what is the f_dc_0,f_dc_1,f_dc_2,  rot_0,rot_1,rot_2,rot_3  ?**
