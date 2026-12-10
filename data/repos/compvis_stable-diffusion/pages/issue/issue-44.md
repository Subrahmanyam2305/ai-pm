---
title: Ran the first part of code and got this error
type: issue
slug: issue-44
createdAt: '2022-08-20T05:27:00Z'
number: 44
state: open
labels: []
author: Zondakage
assignees: []
comments: 3
created_at: '2022-08-20T05:27:00Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/44'
---
# Ran the first part of code and got this error

**State**: open | **Labels**: none
**Author**: Zondakage | **Comments**: 3

Anyone able to provide some input on how to fix?

Installing pip dependencies: / Ran pip subprocess with arguments:
['E:\\AI\\Conda\\envs\\ldm\\python.exe', '-m', 'pip', 'install', '-U', '-r', 'C:\\Users\\KageStudio\\condaenv.pv04hvci.requirements.txt']
Pip subprocess output:

Pip subprocess error:
ERROR: File "setup.py" not found. Directory cannot be installed in editable mode: C:\Users\KageStudio

failed

CondaEnvException: Pip failed

>> : The term '>>' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:1
+ >> conda activate ldm
+ ~~
    + CategoryInfo          : ObjectNotFound: (>>:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
