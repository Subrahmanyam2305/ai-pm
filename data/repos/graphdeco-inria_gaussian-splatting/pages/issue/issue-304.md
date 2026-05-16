---
title: There are only 2 images in the directory "images" after run the "convert.py".
type: issue
slug: issue-304
createdAt: '2023-10-10T12:20:57Z'
number: 304
state: closed
labels: []
author: Relif-me
assignees: []
comments: 6
created_at: '2023-10-10T12:20:57Z'
closed_at: '2023-10-21T14:02:27Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/304'
---
# There are only 2 images in the directory "images" after run the "convert.py".

**State**: closed | **Labels**: none
**Author**: Relif-me | **Comments**: 6

I meet a issue when I run "python convert.py -s ./data" to deal with my data.

The directory structure in the data directory is as follows. there are 226 images.
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/124853470/64c1a2a0-6f8b-4ce4-9413-adf95c32e201)
Then I run the following command:

"python convert.py -s ./data"

And then I only get two images in the "data/images" directory.

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/124853470/17760960-8359-434a-b8bf-3dd295790c9d)

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/124853470/c5db8aa2-f750-494e-a2d7-f3ce44a58e6f)

This makes subsequent training impossible.
I want to know what the problem is. It bothers me.
Thanks!
