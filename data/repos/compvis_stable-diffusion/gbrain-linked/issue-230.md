---
title: >-
  RuntimeError: PytorchStreamReader failed reading file data/11: invalid header
  or archive is corrupted
type: issue
tags:
  - issue
---
# RuntimeError: PytorchStreamReader failed reading file data/11: invalid header or archive is corrupted

**State**: open | **Labels**: none
**Author**: unlustucru | **Comments**: 0

I'm a newbie and I don't understand why I am getting this error:

`File "/Users/me/miniconda3/envs/ldm/lib/python3.9/site-packages/torch/serialization.py", line 997, in load_tensor
storage = zip_file.get_storage_from_record(name, numel, torch._UntypedStorage).storage()._untyped()
RuntimeError: PytorchStreamReader failed reading file data/11: invalid header or archive is corrupted
`

Any idea what causes this?
