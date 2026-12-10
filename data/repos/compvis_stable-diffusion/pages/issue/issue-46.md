---
title: Access denied due to invalid subscription key or wrong API endpoint
type: issue
slug: issue-46
createdAt: '2022-08-20T20:49:56Z'
number: 46
state: open
labels: []
author: TkonstAL
assignees: []
comments: 4
created_at: '2022-08-20T20:49:56Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/46'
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
