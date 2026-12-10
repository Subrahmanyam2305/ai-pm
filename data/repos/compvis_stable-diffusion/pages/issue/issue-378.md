---
title: Error installing anaconda
type: issue
slug: issue-378
createdAt: '2022-10-12T08:42:45Z'
number: 378
state: open
labels: []
author: frank01100110
assignees: []
comments: 0
created_at: '2022-10-12T08:42:45Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/378'
---
# Error installing anaconda

**State**: open | **Labels**: none
**Author**: frank01100110 | **Comments**: 0

Specs:

OS: Ubuntu 22.04.1 LTS aarch64 
Host: KVM Virtual Machine virt-4.2 
Kernel: 5.15.0-1016-oracle 
Uptime: 3 hours, 16 mins 
Packages: 747 (dpkg), 6 (snap) 
Shell: bash 5.1.16 
Resolution: 1024x768 
Terminal: /dev/pts/0 
CPU: (4) 
GPU: 00:01.0 Red Hat, Inc. Virtio GPU 
Memory: 335MiB / 23988MiB 

Anaconda version: Anaconda3-2022.05-Linux-aarch64.sh

I get this at the end of the installation:

```Preparing transaction: done
Executing transaction: | 
done
ERROR conda.core.link:_execute(699): An error occurred while installing package 'defaults::gtk3-3.24.21-h1c650a6_2'.

LinkError: post-link script failed for package defaults::gtk3-3.24.21-h1c650a6_2
location of failed script: /home/ubuntu/anaconda3/bin/.gtk3-post-link.sh
==> script messages <==
<None>
==> script output <==
stdout: 
stderr: /home/ubuntu/anaconda3/.tmpbkdqkp7t: line 1: /tmp/_MEI3C0cj9/bin/conda: No such file or directory

CommandNotFoundError: Your shell has not been properly configured to use 'conda activate'.
To initialize your shell, run

    $ conda init <SHELL_NAME>

Currently supported shells are:
  - bash
  - fish
  - tcsh
  - xonsh
  - zsh
  - powershell

See 'conda init --help' for more information and options.

IMPORTANT: You may need to close and restart your shell after running 'conda init'.


gtk-update-icon-cache: Cache file created successfully.
/home/ubuntu/anaconda3/bin/gtk-query-immodules-3.0: error while loading shared libraries: libXi.so.6: cannot open shared object file: No such file or directory

return code: 127
```
