---
title: Licensing questions
type: issue
slug: issue-151
createdAt: '2022-08-31T19:58:11Z'
number: 151
state: open
labels: []
author: randalloveson
assignees: []
comments: 0
created_at: '2022-08-31T19:58:11Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/151'
---
# Licensing questions

**State**: open | **Labels**: none
**Author**: randalloveson | **Comments**: 0

I have two questions about the licensing of this repository.

The first: It's not clear to me how the source code herein is intended to be licensed. The LICENSE file in master as of this writing seems to explicitly restrict itself to talking about the model, its weights, and derivatives of it. But there are also a number of scripts in this repo, which do not fit under that term. These components seem to be effectively unlicensed (at least on HEAD today). Maybe the source code could be released under a standard FOSS license, while the model weights are released under the model-specific license? Or perhaps the license should be modified to cover the source code somehow.

The second, and more important question: Is it the intent of the authors to release [this tree](https://github.com/CompVis/stable-diffusion/tree/f13bf9bf463d95b5a16aeadd2b02abde31f769f8) from the git history, including the source code and models within it, under the MIT license? Since this is a more permissive license than the one from Aug. 10 or Aug 22, it would be of interest if only development from Aug 10 onward was under the more restrictive licenses, and the repo could be forked from f13bf9b using the MIT license for everything. But I wouldn't be surprised if this was not the case, and the authors only intended to release the project (including its whole git history) under those more restrictive licenses.
