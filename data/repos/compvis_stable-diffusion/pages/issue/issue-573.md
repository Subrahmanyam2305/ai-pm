---
title: '''Bad Substitution'' error message while running start.sh '
type: issue
slug: issue-573
createdAt: '2023-01-12T06:30:37Z'
number: 573
state: closed
labels: []
author: mateowoetam
assignees: []
comments: 0
created_at: '2023-01-12T06:30:37Z'
closed_at: '2023-01-13T00:28:41Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/573'
---
# 'Bad Substitution' error message while running start.sh 

**State**: closed | **Labels**: none
**Author**: mateowoetam | **Comments**: 0

Trying to install the program in Ubuntu 22.04 LTS, and I'm having a few error codes and couldn't find a straightforawd answer in the github Troubleshooting page.


```sh start.sh
start.sh: 3: Bad substitution
/usr/bin/git
git version 2.34.1
/home/user/Downloads/stable-diffusion-ai/installer_files/env/bin/conda
conda 22.9.0


Stable Diffusion UI

Stable Diffusion UI's git repository was already installed. Updating from main..
HEAD is now at 1da4b3d Not all browsers return the PerformanceEntry object on performance.measure(). Fix credit @JeLuf
Already on 'main'
Your branch is up to date with 'origin/main'.
Already up to date.
./scripts/on_sd_start.sh: /home/user/Downloads/stable-diffusion-ai/installer_files/env/bin/conda: /home/user/Downloads/Stable: bad interpreter: No such file or directory
./scripts/on_sd_start.sh: line 10: /etc/profile.d/conda.sh: No such file or directory
./scripts/on_sd_start.sh: /home/user/Downloads/stable-diffusion-ai/installer_files/env/bin/conda: /home/user/Downloads/Stable: bad interpreter: No such file or directory

EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE

ERROR: Failed to activate conda

Error downloading Stable Diffusion UI. Sorry about that, please try to:
 1. Run this installer again.
 2. If that doesn't fix it, please try the common troubleshooting steps at https://github.com/cmdr2/stable-diffusion-ui/wiki/Troubleshooting
 3. If those steps don't help, please copy *all* the error messages in this window, and ask the community at https://discord.com/invite/u9yhsFmEkB
 4. If that doesn't solve the problem, please file an issue at https://github.com/cmdr2/stable-diffusion-ui/issues

Thanks!


Press any key to continue^C
user@system:~/Downloads/stable-diffusion-ai$ ./developer_console.sh
Opening Stable Diffusion UI - Developer Console..

bash: /home/user/Downloads/stable-diffusion-ai/installer_files/env/bin/conda: /home/user/Downloads/Stable: bad interpreter: No such file or directory
bash: /etc/profile.d/conda.sh: No such file or directory
bash: /home/user/Downloads/stable-diffusion-ai/installer_files/env/bin/conda: /home/user/Downloads/Stable: bad interpreter: No such file or directory
Environment Info:
/usr/bin/git
git version 2.34.1
/home/user/Downloads/stable-diffusion-ai/installer_files/env/bin/conda
bash: /home/user/Downloads/stable-diffusion-ai/installer_files/env/bin/conda: /home/user/Downloads/Stable: bad interpreter: No such file or directory

bash: /home/user/Downloads/stable-diffusion-ai/installer_files/env/bin/conda: /home/user/Downloads/Stable: bad interpreter: No such file or directory
bash: /etc/profile.d/conda.sh: No such file or directory
bash: /home/user/Downloads/stable-diffusion-ai/installer_files/env/bin/conda: /home/user/Downloads/Stable: bad interpreter: No such file or directory
/home/user/Downloads/stable-diffusion-ai/installer_files/env/bin/python
Python 3.11.0
bash: cd: stable-diffusion: No such file or directory
PYTHONPATH=/home/user/Downloads/stable-diffusion-ai:/home/user/Downloads/stable-diffusion-ai/env/lib/python3.8/site-packages

user@system:~/Downloads$ python --version
Python 3.11.0
user@system:~/Downloads$ ```
