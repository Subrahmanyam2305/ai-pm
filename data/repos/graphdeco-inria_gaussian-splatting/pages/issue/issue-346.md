---
title: 'Recursive install not working causes missing files in submodules. '
type: issue
slug: issue-346
createdAt: '2023-10-20T02:06:30Z'
number: 346
state: open
labels: []
author: ZeroSaturn
assignees: []
comments: 23
created_at: '2023-10-20T02:06:30Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/346'
---
# Recursive install not working causes missing files in submodules. 

**State**: open | **Labels**: none
**Author**: ZeroSaturn | **Comments**: 23

PIP install also fails when making the environment in Conda, most likely because of the missing submodules, then as a result it won't let me train. I have seen multiple other issues relating to this and have not found a solution that could fix it. 

PS C:\Users\sarae\Desktop> git clone https://github.com/graphdeco-inria/gaussian-splatting --recursive
Cloning into 'gaussian-splatting'...
remote: Enumerating objects: 709, done.
remote: Counting objects: 100% (370/370), done.
remote: Compressing objects: 100% (58/58), done.
remote: Total 709 (delta 334), reused 312 (delta 312), pack-reused 339
Receiving objects: 100% (709/709), 2.11 MiB | 19.68 MiB/s, done.
Resolving deltas: 100% (416/416), done.
      0 [main] sh 623 dofork: child -1 - forked process 9364 died unexpectedly, retry 0, exit code 0xC0000142, errno 11
C:/Program Files/Git/mingw64/libexec/git-core\git-submodule: fork: retry: Resource temporarily unavailable
1064380 [main] sh 623 dofork: child -1 - forked process 17200 died unexpectedly, retry 0, exit code 0xC0000142, errno 11
C:/Program Files/Git/mingw64/libexec/git-core\git-submodule: fork: retry: Resource temporarily unavailable
3130708 [main] sh 623 dofork: child -1 - forked process 12676 died unexpectedly, retry 0, exit code 0xC0000142, errno 11
C:/Program Files/Git/mingw64/libexec/git-core\git-submodule: fork: retry: Resource temporarily unavailable
7196055 [main] sh 623 dofork: child -1 - forked process 7084 died unexpectedly, retry 0, exit code 0xC0000142, errno 11
C:/Program Files/Git/mingw64/libexec/git-core\git-submodule: fork: retry: Resource temporarily unavailable
15253012 [main] sh 623 dofork: child -1 - forked process 18400 died unexpectedly, retry 0, exit code 0xC0000142, errno 11
C:/Program Files/Git/mingw64/libexec/git-core\git-submodule: fork: Resource temporarily unavailable
PS C:\Users\sarae\Desktop>
![Screenshot (13)](https://github.com/graphdeco-inria/gaussian-splatting/assets/68143191/9cf0c3f2-73a6-45f6-b792-181710e1b193)

