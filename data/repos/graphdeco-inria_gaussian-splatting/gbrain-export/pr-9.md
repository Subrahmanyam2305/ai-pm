---
title: Fix tensor shape issue with tensorboard images
type: pr
tags:
  - pr
---
# PR #9: Fix tensor shape issue with tensorboard images

**State**: closed (merged)
**Author**: JonathonLuiten
**Changes**: +undefined/-undefined across undefined files
**Branch**: main → main

Added a batch dimension to the images so that tb_writer.add_images didn't break...

This might NOT be the desired behaviour, e.g. maybe there should be a different function like tb_writer.add_a_single_image or something, but this fix seems to work (stop the code breaking).
