---
title: >-
  AssertionError: would build wheel with unsupported tag ('cp37', 'cp38',
  'linux_x86_64')
type: issue
slug: issue-856
createdAt: '2024-06-19T07:27:00Z'
number: 856
state: open
labels: []
author: leomessi999
assignees: []
comments: 0
created_at: '2024-06-19T07:27:00Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/856'
---
# AssertionError: would build wheel with unsupported tag ('cp37', 'cp38', 'linux_x86_64')

**State**: open | **Labels**: none
**Author**: leomessi999 | **Comments**: 0

Thank you for your great work，How can I solve the following problem when I install simple_knn
 File "<string>", line 36, in <module>
    File "<pip-setuptools-caller>", line 34, in <module>
    File "/home/disk2/wyz/VastGaussian/submodules/simple-knn/setup.py", line 33, in <module>
      'build_ext': BuildExtension
    File "/home/wyz/miniconda3/envs/Geo3DGS/lib/python3.7/site-packages/setuptools/__init__.py", line 103, in setup
      return distutils.core.setup(**attrs)
    File "/home/wyz/miniconda3/envs/Geo3DGS/lib/python3.7/site-packages/setuptools/_distutils/core.py", line 185, in setup
      return run_commands(dist)
    File "/home/wyz/miniconda3/envs/Geo3DGS/lib/python3.7/site-packages/setuptools/_distutils/core.py", line 201, in run_commands
      dist.run_commands()
    File "/home/wyz/miniconda3/envs/Geo3DGS/lib/python3.7/site-packages/setuptools/_distutils/dist.py", line 969, in run_commands
      self.run_command(cmd)
    File "/home/wyz/miniconda3/envs/Geo3DGS/lib/python3.7/site-packages/setuptools/dist.py", line 963, in run_command
      super().run_command(command)
    File "/home/wyz/miniconda3/envs/Geo3DGS/lib/python3.7/site-packages/setuptools/_distutils/dist.py", line 988, in run_command
      cmd_obj.run()
    File "/home/wyz/miniconda3/envs/Geo3DGS/lib/python3.7/site-packages/wheel/bdist_wheel.py", line 405, in run
      impl_tag, abi_tag, plat_tag = self.get_tag()
    File "/home/wyz/miniconda3/envs/Geo3DGS/lib/python3.7/site-packages/wheel/bdist_wheel.py", line 356, in get_tag
      ), f"would build wheel with unsupported tag {tag}"
  AssertionError: would build wheel with unsupported tag ('cp37', 'cp38', 'linux_x86_64')
