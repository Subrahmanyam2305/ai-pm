---
title: ': SSL certificate problem: self-signed certificate in certificate chain'
type: issue
slug: issue-523
createdAt: '2023-12-05T16:04:20Z'
number: 523
state: closed
labels: []
author: NelsonBML
assignees: []
comments: 1
created_at: '2023-12-05T16:04:20Z'
closed_at: '2023-12-05T16:28:31Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/523'
---
# : SSL certificate problem: self-signed certificate in certificate chain

**State**: closed | **Labels**: none
**Author**: NelsonBML | **Comments**: 1

Hi Authors & and thanks so much for the research & repo!

I keep gettying into this problem when I try to clone the repo (Windows 10).

I keep being denied SSL credentials when it gets to the submodules: "submodules/diff-gaussian-rasterization"  "submodules/simple-knn / "SIBR_viewers"

Here is part of the error messages when cloning:

Cloning into 'D:/gaussian_splatting_local_clone/gaussian-splatting/SIBR_viewers'...
fatal: unable to access 'https://gitlab.inria.fr/sibr/sibr_core.git/': **_SSL certificate problem: self-signed certificate in certificate chain_**
fatal: clone of 'https://gitlab.inria.fr/sibr/sibr_core.git' into submodule path 'D:/gaussian_splatting_local_clone/gaussian-splatting/SIBR_viewers' failed
Failed to clone 'SIBR_viewers'. Retry scheduled
 Then...

Cloning into 'D:/gaussian_splatting_local_clone/gaussian-splatting/submodules/simple-knn'...
fatal: unable to access 'https://gitlab.inria.fr/bkerbl/simple-knn.git/': **_SSL certificate problem: self-signed certificate in certificate chain_**
fatal: clone of 'https://gitlab.inria.fr/bkerbl/simple-knn.git' into submodule path 'D:/gaussian_splatting_local_clone/gaussian-splatting/submodules/simple-knn' failed
Failed to clone 'submodules/simple-knn'. Retry scheduled

Many thanks.

Awaiting your response.

Best,

Nelson


