---
title: torch.cuda.OutOfMemoryError
type: issue
slug: issue-656
createdAt: '2023-03-10T12:29:00Z'
number: 656
state: closed
labels: []
author: hunain7867
assignees: []
comments: 1
created_at: '2023-03-10T12:29:00Z'
closed_at: '2023-04-06T13:16:43Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/656'
---
# torch.cuda.OutOfMemoryError

**State**: closed | **Labels**: none
**Author**: hunain7867 | **Comments**: 1

hello there so i just got into using stable diffusion I had a few previous problems like my sd was running on my integrated graphics I could rid of that issue by reinstalling the drivers and setting my GPU RTX 3050 4gb vram as my main graphic hardware. so now everything was smooth with creating images but then I wanted to make a textual inversion embedding of myself but when I tried to run it following Aitrepreneur's video I ran into this error I mean I haven't used my GPU before it said tried to allocate  96.00 MiB (GPU 0; 4.00 GiB total capacity; 3.25 GiB already allocated; 0 bytes free; 3.40 GiB reserved in total by PyTorch)  it says its already allocated what does it mean ? I know I'm a noob but from my understanding it requires 100mb but I have 4gb which is reserved how do I change that so that sd can use the reserved memory 
i apologize in advance for my stupidity 
oh and I am using automatic 1111 sd 

and it says " If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation." how do I do that should I just run it in a cmd window or git bash ?

here is the full message

" File "C:\ai\stable-diffusion-webui\modules\sd_hijack_optimizations.py", line 129, in split_cross_attention_forward
    s2 = s1.softmax(dim=-1, dtype=q.dtype)
torch.cuda.OutOfMemoryError: CUDA out of memory. Tried to allocate 96.00 MiB (GPU 0; 4.00 GiB total capacity; 3.25 GiB already allocated; 0 bytes free; 3.40 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF
"



