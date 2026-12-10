---
title: 'EnvironmentNameNotFound: Could not find conda environment: ldm'
type: issue
slug: issue-643
createdAt: '2023-03-05T07:13:54Z'
number: 643
state: open
labels: []
author: ArsStels
assignees: []
comments: 1
created_at: '2023-03-05T07:13:54Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/643'
---
# EnvironmentNameNotFound: Could not find conda environment: ldm

**State**: open | **Labels**: none
**Author**: ArsStels | **Comments**: 1

I followed the instructions given in the source ([Pikabu](https://pikabu.ru/story/instruktsiya_po_ustanovke_i_ispolzovaniyu_neyroseti_stablediffusion_na_sobstvennom_zheleze_9399520)) to install stable-diffusion. I had no problems with the installation, but the execution of these two commands is not possible:

`conda activate ldm`
`conda install pytorch torchvision -c pytorch`

Correspondingly, the result of running the first command and the second:

[1]:`conda activate ldm`
```
EnvironmentNameNotFound: Could not find conda environment: ldm
You can list all discoverable environments with `conda info --envs`.
```

[2]:`conda install pytorch torchvision -c pytorch`
```
Collecting package metadata (current_repodata.json): failed
CondaSSLError: OpenSSL appears to be unavailable on this machine. OpenSSL is required to
download and install packages.
Exception: HTTPSConnectionPool(host='conda.anaconda.org', port=443): Max retries exceeded with url: /pytorch/win-64/current_repodata.json (Caused by SSLError("Can't connect to HTTPS URL because the SSL module is not available."))
```

