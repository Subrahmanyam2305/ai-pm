---
title: Could I get transform matrix form Mip360 real world dataset?
type: issue
slug: issue-821
createdAt: '2024-05-20T18:31:23Z'
number: 821
state: open
labels: []
author: Lalalalex
assignees: []
comments: 0
created_at: '2024-05-20T18:31:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/821'
---
# Could I get transform matrix form Mip360 real world dataset?

**State**: open | **Labels**: none
**Author**: Lalalalex | **Comments**: 0

I try to get transform matrix form Mip360 real world dataset.
In the folder of gaussian model, there is a file cameras.json:
{"id": 0, "img_name": "_DSC9040", "width": 5025, "height": 3312, "position": [-0.044550560003616964, 1.4236172811064225, 2.92660596573917], "rotation": [[-0.9982609640488053, -0.010911420501731176, 0.057930894684822855], [-0.023242959401519592, 0.9759623621223222, -0.2166961756904737], [-0.054173909722383416, -0.21766581868371465, -0.974518742191313]], "fy": 4285.457130435278, "fx": 4328.590804346088}

I try to define transform_matrix = [[-0.9982609640488053, -0.010911420501731176, 0.057930894684822855, -0.044550560003616964], [-0.023242959401519592, 0.9759623621223222, -0.2166961756904737, 1.4236172811064225], [-0.054173909722383416, -0.21766581868371465, -0.974518742191313, 2.92660596573917], [0.0, 0.0, 0.0, 1.0]]))

but it seems wrong.

How could I get the transform matrix from this rotate and position matrix or from Mip360 real world dataset?
