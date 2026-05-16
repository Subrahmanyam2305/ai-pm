---
title: The SIBR viewer discards some gaussians near the cameras
type: issue
tags:
  - issue
---
# The SIBR viewer discards some gaussians near the cameras

**State**: closed | **Labels**: none
**Author**: Master-cai | **Comments**: 12

Hi guys! I'm using other implement of gaussian-splatting to train the gaussians,  and I convert them into the SIBR style to use the SIBR_viewer. But the rendered images seem weird that the SIBR drops some gaussians in the "Splats" model, but works normal in other two model: "Initial Points" and "Ellipsoids". I don't know what's going on. The following is some examples when snapping to camera 0:

### in Splats model
<img width="1532" alt="image" src="https://github.com/user-attachments/assets/431e6884-1c4a-4a45-b058-0a5eee114054">

### in Initial Points model
<img width="1532" alt="image" src="https://github.com/user-attachments/assets/15abb653-ea89-49bd-869d-6bf50254de7c">

### in Ellipsoids model
<img width="1532" alt="image" src="https://github.com/user-attachments/assets/d901d0c1-d6b3-4eff-b770-eba3ad485eec">

cc @Snosixtyboo @graphdeco @gdrett 


---

## Related

- [[contributor-Snosixtyboo]]
- [[contributor-graphdeco]]
- [[contributor-gdrett]]
