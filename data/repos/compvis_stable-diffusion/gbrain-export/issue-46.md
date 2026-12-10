---
title: Access denied due to invalid subscription key or wrong API endpoint
type: issue
tags:
  - issue
---
# Access denied due to invalid subscription key or wrong API endpoint

**State**: open | **Labels**: none
**Author**: TkonstAL | **Comments**: 4

python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms
 eprint(line:60) :: Error when calling Cognitive Face API:
	status_code: 401
	code: 401
	message: Access denied due to invalid subscription key or wrong API endpoint. Make sure to provide a valid key for an active subscription and use a correct regional API endpoint for your resource.
Why does this arise?
