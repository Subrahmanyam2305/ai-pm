---
title: Unable to specify save frequency
type: issue
tags:
  - issue
---
# Unable to specify save frequency

**State**: open | **Labels**: none
**Author**: monsieurpooh | **Comments**: 2

In VQGAN there was a "save_every" arg where it would save the image to disk after each k iterations. There doesn't seem to be this feature here; I thought it was n_iter but that just starts new ones from scratch.
