---
title: convert.py missing glew32.dll?
type: issue
slug: issue-202
createdAt: '2023-09-15T18:37:43Z'
number: 202
state: closed
labels: []
author: divljikunic
assignees: []
comments: 1
created_at: '2023-09-15T18:37:43Z'
closed_at: '2023-09-15T18:45:12Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/202'
---
# convert.py missing glew32.dll?

**State**: closed | **Labels**: none
**Author**: divljikunic | **Comments**: 1

I'm sure this is not a bug, but some kind of dependency issue on my end. Hopefully it's ok to post this question here, presuming 'convert.py' was written by the authors.

I've manage to generate a sparse point cloud in colmap using footage taken with a 360 camera. The camera model used was 'opencv_fisheye' since that was the only model that could successful tackle this. 

Obviously I now need to convert to (simple_)pinhole, however when using the conver.py script it gives a "**_System Error: ... glew32.dll was not found. Reinstalling the program may fix this problem._**" 

A pretty basic openGL dependency, so could this be a simple matter of fixing some environment variables? If so, which?

"Plan B" was to use Colmap GUI (since that has glew32.dll in it's 3rd party subfolder) to undistort the images. I remember being able to manually overwrite the camera model, resave it and then trick train.py to run (using previously undistorted images and "fake" simple_pinhole cameras), but that doesn't seem to work in this particular case (maybe because there is only 1 camera shared between 1000s of images).
