---
title: Unable to visualise
type: issue
slug: issue-1034
createdAt: '2024-10-28T03:06:51Z'
number: 1034
state: closed
labels: []
author: Sanctuary345
assignees: []
comments: 0
created_at: '2024-10-28T03:06:51Z'
closed_at: '2024-11-23T04:41:22Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1034'
---
# Unable to visualise

**State**: closed | **Labels**: none
**Author**: Sanctuary345 | **Comments**: 0

When I run the viewer.py, the following error is reported.
load model from output/rubble/rubble_c9_r4/point_cloud/iteration_30000/point_cloud.ply
load output/rubble/rubble_c9_r4/cameras.json
up vector = tensor([ 0.0080, -0.9967, -0.0813])
(viser) Client build looks out of date. Building now...
 * Environment already exists: /storage/public/home/2022032005/miniconda3_pan/envs/DH/lib/python3.10/site-packages/viser/client/.nodeenv
Traceback (most recent call last):
  File "/storage/public/home/2022032005/PycharmProject/CityGaussian/viewer.py", line 581, in <module>
    viewer.start()
  File "/storage/public/home/2022032005/PycharmProject/CityGaussian/viewer.py", line 295, in start
    server = viser.ViserServer(host=self.host, port=self.port)
  File "/storage/public/home/2022032005/miniconda3_pan/envs/DH/lib/python3.10/site-packages/viser/_viser.py", line 364, in _actual_init
    _client_autobuild.ensure_client_is_built()
  File "/storage/public/home/2022032005/miniconda3_pan/envs/DH/lib/python3.10/site-packages/viser/_client_autobuild.py", line 61, in ensure_client_is_built
    node_bin_dir = _install_sandboxed_node()
  File "/storage/public/home/2022032005/miniconda3_pan/envs/DH/lib/python3.10/site-packages/viser/_client_autobuild.py", line 112, in _install_sandboxed_node
    assert (node_bin_dir / "npx").exists()
AssertionError
How do I fix it?
