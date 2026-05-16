---
title: Q about COLMAP Camera Model?
type: issue
tags:
  - issue
---
# Q about COLMAP Camera Model?

**State**: closed | **Labels**: none
**Author**: TwiceMao | **Comments**: 4

In your dataset_readers.py, the code only handles the camera models SIMPLE_PINHOLE and PINHOLE, but does not handle the SIMPLE_RADIAL type. I would like to ask if there is any rationale for this? The reason I can think of may be that the 3D Gaussian may not perform well after COLMAP processing with the camera model set to SIMPLE_RADIAL. Thank you for your answer~
@Snosixtyboo 
@grgkopanas 


---

## Related

- [[contributor-Snosixtyboo]]
