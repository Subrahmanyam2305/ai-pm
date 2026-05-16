---
title: Pip Failed on Linux Platform
type: issue
slug: issue-1021
createdAt: '2024-10-23T04:00:59Z'
number: 1021
state: open
labels: []
author: Chen-Suyi
assignees: []
comments: 2
created_at: '2024-10-23T04:00:59Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1021'
---
# Pip Failed on Linux Platform

**State**: open | **Labels**: none
**Author**: Chen-Suyi | **Comments**: 2

I encountered the following error when running `conda env create --file environment.yml`

>   note: This error originates from a subprocess, and is likely not a problem with pip.                                                                                                                
> error: legacy-install-failure                                                                                                                                                                         
>                                                                                                                                                                                                       
> × Encountered error while trying to install package.                                                                                                                                                  
> ╰─> simple_knn                                                                                                                                                                                        
>                                                                                                                                                                                                       
> note: This is an issue with the package mentioned above, not pip.                                                                                                                                     
> hint: See above for output from the failure.                                                                                                                                                          
>                                                                                                                                                                                                       
> failed                                                                                                                                                                                                
>                                                                                                                                                                                                       
> CondaEnvException: Pip failed

I knew it was a common problem, and there had been a bunch of solutions on Issues. However, I tried the existing solutions one by one, and all of them failed. I guess that is because most of the solutions are for Windows, while I am using Linux.

How can I solve this problem on a Linux platform?

Platform: Ubuntu 20.04.5 LTS
CUDA Version: 11.4
