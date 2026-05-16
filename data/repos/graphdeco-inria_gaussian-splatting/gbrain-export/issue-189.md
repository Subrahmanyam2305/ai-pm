---
title: Handle Distortion when computing metrics
type: issue
tags:
  - issue
---
# Handle Distortion when computing metrics

**State**: closed | **Labels**: none
**Author**: ThomasParistech | **Comments**: 2

Thanks for your great work :fire: 

As a pre-processing step we have to undistort our images if the COLMAP model has an OPENCV camera instead of a PINHOLE.

However, when I look at the "full_eval" script it seems like we don't apply the distortion back. In this case, the metrics can't be directly compared against the metrics of another NeRF-like method that renders the actual distorted image.

What's your thoughts on this?
* Should we re-train COLMAP with a PINHOLE model?
* Should we render slightly larger undistorted images and apply the distortion afterwards?
