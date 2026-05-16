---
title: 'Issue on local setup '
type: issue
slug: issue-759
createdAt: '2024-04-17T01:26:28Z'
number: 759
state: open
labels: []
author: ChenLingD
assignees: []
comments: 1
created_at: '2024-04-17T01:26:28Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/759'
---
# Issue on local setup 

**State**: open | **Labels**: none
**Author**: ChenLingD | **Comments**: 1

I was trying to run: conda env create --file environment.yml, but it continuously failed.

Here is the message from Conda:

Channels:
 - pytorch
 - conda-forge
 - defaults
Platform: win-64
Collecting package metadata (repodata.json): - Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCBF90>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/main/noarch/repodata.json.zst

Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCD290>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /conda-forge/noarch/repodata.json.zst

Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCD690>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/r/noarch/repodata.json.zst

Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCAE10>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/msys2/noarch/repodata.json.zst

Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCD410>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/msys2/win-64/repodata.json.zst

Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCD8D0>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/r/win-64/repodata.json.zst

Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCDAD0>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/main/win-64/repodata.json.zst

Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7446190>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pytorch/noarch/repodata.json.zst

Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCACD0>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /conda-forge/win-64/repodata.json.zst

Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCC150>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pytorch/win-64/repodata.json.zst

\ Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCE790>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/r/noarch/repodata.json.zst

Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE1010>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pytorch/win-64/repodata.json.zst

Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE0DD0>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pytorch/noarch/repodata.json.zst

Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCF190>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/msys2/win-64/repodata.json.zst

Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCEC90>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/msys2/noarch/repodata.json.zst

Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E78A7850>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/main/noarch/repodata.json.zst

Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCE290>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /conda-forge/noarch/repodata.json.zst

Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCF690>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/r/win-64/repodata.json.zst

Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE0F50>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /conda-forge/win-64/repodata.json.zst

Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FCFB90>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/main/win-64/repodata.json.zst

- Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE3FD0>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/main/win-64/repodata.json.zst

Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE3ED0>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /conda-forge/win-64/repodata.json.zst

\ Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE39D0>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/main/noarch/repodata.json.zst

Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE3350>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/r/noarch/repodata.json.zst

Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE3D90>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/r/win-64/repodata.json.zst

Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE3890>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/msys2/noarch/repodata.json.zst

Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE3610>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pytorch/noarch/repodata.json.zst

Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE3750>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pkgs/msys2/win-64/repodata.json.zst

Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE3B90>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /pytorch/win-64/repodata.json.zst

Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object at 0x000001A9E7FE3BD0>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')': /conda-forge/noarch/repodata.json.zst

failed

ProxyError: Conda cannot proceed due to an error in your proxy configuration.
Check for typos and other configuration errors in any '.netrc' file in your home directory,
any environment variables ending in '_PROXY', and any other system-wide proxy
configuration settings.

In addition, 2 issue constantly appears may causing the failure of local setup :
1. the path that I add in system environment variable always been auto deleted each time that I restart my laptop. 
2. Although I have Visual Studio 2019 16.11.34 installed, CUDA cannot detect the Visual Studio and report: Nsight for Visual Studio 2019
