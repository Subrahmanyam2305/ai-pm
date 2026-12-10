---
title: 'conda env create -f environment.yaml fail, how to solve incompatible packages?'
type: issue
slug: issue-704
createdAt: '2023-04-20T09:08:14Z'
number: 704
state: open
labels: []
author: zhangyouxun
assignees: []
comments: 1
created_at: '2023-04-20T09:08:14Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/704'
---
# conda env create -f environment.yaml fail, how to solve incompatible packages?

**State**: open | **Labels**: none
**Author**: zhangyouxun | **Comments**: 1

**os: maxOS 12.5.1 M1 chip**

`(youxun_test) zhangyouxun@zhangyouxun stable-diffusion % conda env create -f environment.yaml
Collecting package metadata (repodata.json): done
Solving environment: \ 
Found conflicts! Looking for incompatible packages.
This can take several minutes.  Press CTRL-C to abort.
failed                                                                                                                                                                                                                
Solving environment: - 
Found conflicts! Looking for incompatible packages.
This can take several minutes.  Press CTRL-C to abort.
failed                                                                                                                                                                                                                

UnsatisfiableError: The following specifications were found to be incompatible with each other:

Output in format: Requested package -> Available versions

Package python conflicts for:
pytorch=1.11.0 -> typing_extensions -> python[version='3.10.*|3.6.12|3.6.12|3.7.10|3.7.10|3.7.12|3.8.12|3.8.16|3.9.16|>=3.11,<3.12.0a0|>=3.11,<3.12.0a0|>=3.6|>=3.5|>=3.7|3.9.10|3.7.9|3.6.9|3.6.9|3.6.9|3.6.9|>=3.8|3.8.*|3.9.*',build='4_73_pypy|5_73_pypy|0_73_pypy|0_73_pypy|0_73_pypy|0_73_pypy|*_cpython|0_73_pypy|0_73_pypy|1_73_pypy|5_73_pypy|3_73_pypy|2_73_pypy|1_73_pypy|0_73_pypy']
torchvision=0.12.0 -> python[version='>=3.10,<3.11.0a0|>=3.9,<3.10.0a0|>=3.9,<3.10.0a0|>=3.8,<3.9.0a0|>=3.8,<3.9.0a0',build=*_cpython]
pip=20.3 -> python[version='>=3']
pytorch=1.11.0 -> python[version='>=3.10,<3.11.0a0|>=3.10,<3.11.0a0|>=3.8,<3.9.0a0|>=3.9,<3.10.0a0|>=3.8,<3.9.0a0|>=3.9,<3.10.0a0',build=*_cpython]
torchvision=0.12.0 -> numpy[version='>=1.21.5,<2.0a0'] -> python[version='3.10.*|>=3.11,<3.12.0a0|>=3.6|>=3.7,<4.0|>=3.6,<4.0|3.9.*|3.8.*',build=*_cpython]
pip=20.3 -> setuptools -> python[version='!=3.0,!=3.1,!=3.2,!=3.3,!=3.4|>=3.10,<3.11.0a0|>=3.10,<3.11.0a0|>=3.8,<3.9.0a0|>=3.9,<3.10.0a0|>=3.11,<3.12.0a0|>=3.7|>=3.8|>=3.8,<3.9.0a0|>=3.9,<3.10.0a0|>=3.11,<3.12.0a0|2.7.*|>=3.6',build=*_cpython]
python=3.8.5

Package wheel conflicts for:
pip=20.3 -> wheel
python=3.8.5 -> pip -> wheel

Package setuptools conflicts for:
torchvision=0.12.0 -> pytorch[version='>=1.11.0,<1.12.0a0'] -> setuptools
pip=20.3 -> setuptools
pytorch=1.11.0 -> setuptools
python=3.8.5 -> pip -> setuptools

Package certifi conflicts for:
pip=20.3 -> setuptools -> certifi[version='>=2016.9.26']
torchvision=0.12.0 -> requests -> certifi[version='>=2017.4.17']
pytorch=1.11.0 -> setuptools -> certifi[version='>=2016.9.26']

Package expat conflicts for:
pytorch=1.11.0 -> python[version='>=3.9,<3.10.0a0'] -> expat[version='>=2.4.1,<3.0a0']
pip=20.3 -> python[version='>=3'] -> expat[version='>=2.4.1,<3.0a0']
torchvision=0.12.0 -> python[version='>=3.9,<3.10.0a0'] -> expat[version='>=2.4.1,<3.0a0']
numpy=1.19.2 -> python[version='>=3.9,<3.10.0a0'] -> expat[version='>=2.4.1,<3.0a0']

Package numpy conflicts for:
numpy=1.19.2
torchvision=0.12.0 -> numpy[version='>=1.19.5,<2.0a0|>=1.21.5,<2.0a0']
torchvision=0.12.0 -> pytorch[version='>=1.11.0,<1.12.0a0'] -> numpy[version='>=1.21.6,<2.0a0']
pytorch=1.11.0 -> numpy[version='>=1.19.5,<2.0a0|>=1.21.6,<2.0a0|>=1.21.5,<2.0a0']

Package pytorch conflicts for:
torchvision=0.12.0 -> pytorch[version='>=1.11.0,<1.12.0a0']
pytorch=1.11.0`


how to solve this problem ? 
