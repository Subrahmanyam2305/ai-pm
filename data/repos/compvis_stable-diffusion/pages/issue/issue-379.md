---
title: 'Problem with conda env create -f environment.yaml '
type: issue
slug: issue-379
createdAt: '2022-10-12T08:56:25Z'
number: 379
state: open
labels: []
author: frank01100110
assignees: []
comments: 3
created_at: '2022-10-12T08:56:25Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/379'
---
# Problem with conda env create -f environment.yaml 

**State**: open | **Labels**: none
**Author**: frank01100110 | **Comments**: 3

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

conda 4.12.0
Python 3.9.12
pip 21.2.4

Output:

```
ubuntu@instance-09:~$ cd stable-diffusion-cpuonly/
ubuntu@instance-09:~/stable-diffusion-cpuonly$ conda env create -f environment-cpuonly.yaml
Collecting package metadata (repodata.json): done
Solving environment: failed

ResolvePackageNotFound: 
  - pip=20.3
  - python=3.8.5

ubuntu@instance-09:~/stable-diffusion-cpuonly$ 



```

EDIT:
after a reboot now I get this:
```
ubuntu@instance-09:~/anaconda3$ env create -f environment-cpuonly.yaml 
env: ‘create’: No such file or directory
```
