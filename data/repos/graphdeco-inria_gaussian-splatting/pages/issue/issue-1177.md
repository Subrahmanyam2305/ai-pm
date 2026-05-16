---
title: 'AttributeError: ''GroupParams'' object has no attribute ''depths'''
type: issue
slug: issue-1177
createdAt: '2025-03-01T01:07:33Z'
number: 1177
state: closed
labels: []
author: RichardMLuu
assignees: []
comments: 2
created_at: '2025-03-01T01:07:33Z'
closed_at: '2025-03-01T01:30:05Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1177'
---
# AttributeError: 'GroupParams' object has no attribute 'depths'

**State**: closed | **Labels**: none
**Author**: RichardMLuu | **Comments**: 2

I run the following command:
```
python render.py -m "F:/datasets/3dgs/models/playroom" -s "F:/datasets/3dgs/db/playroom"
```
Then, the error message appears as follows.
```
Looking for config file in F:/datasets/3dgs/models/playroom\cfg_args
Config file found: F:/datasets/3dgs/models/playroom\cfg_args
Rendering F:/datasets/3dgs/models/playroom
Loading trained model at iteration 30000 [01/03 08:51:31]
Traceback (most recent call last):
  File "F:\Projects2\gaussian-splatting\render.py", line 90, in <module>
    render_sets(model.extract(args), args.iteration, pipeline.extract(args), args.skip_train, args.skip_test,
  File "F:\Projects2\gaussian-splatting\render.py", line 58, in render_sets
    scene = Scene(dataset, gaussians, load_iteration=iteration, shuffle=False)
  File "F:\Projects2\gaussian-splatting\scene\__init__.py", line 44, in __init__
    scene_info = sceneLoadTypeCallbacks["Colmap"](args.source_path, args.images, args.depths, args.eval, args.train_test_exp)
AttributeError: 'GroupParams' object has no attribute 'depths'
```


