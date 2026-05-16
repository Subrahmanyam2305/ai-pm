---
title: Fix tensor shape issue with tensorboard images
type: pr
slug: pr-9
createdAt: '2023-07-10T22:40:37Z'
number: 9
state: closed
merged: true
author: JonathonLuiten
reviewers: []
created_at: '2023-07-10T22:40:37Z'
merged_at: '2023-07-10T22:45:56Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/pull/9'
base: main
head: main
---
# PR #9: Fix tensor shape issue with tensorboard images

**State**: closed (merged)
**Author**: JonathonLuiten
**Changes**: +undefined/-undefined across undefined files
**Branch**: main → main

Added a batch dimension to the images so that tb_writer.add_images didn't break...

This might NOT be the desired behaviour, e.g. maybe there should be a different function like tb_writer.add_a_single_image or something, but this fix seems to work (stop the code breaking).
