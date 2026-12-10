---
title: Unable to create environment | Numpy & Clang issues
type: issue
slug: issue-690
createdAt: '2023-04-07T05:20:23Z'
number: 690
state: open
labels: []
author: AnushkaBajpai31
assignees: []
comments: 0
created_at: '2023-04-07T05:20:23Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/690'
---
# Unable to create environment | Numpy & Clang issues

**State**: open | **Labels**: none
**Author**: AnushkaBajpai31 | **Comments**: 0

I am trying to create environment using the command:

`CONDA_SUBDIR=osx-arm64 conda env create -f environment.yaml`

I'm getting long list of warnings and errors.
<img width="1728" alt="Screenshot 2023-04-07 at 10 44 25 AM" src="https://user-images.githubusercontent.com/86293877/230545693-fb4677c3-e8ef-40e0-ba4e-ccbb8a3afa71.png">
<img width="1728" alt="Screenshot 2023-04-07 at 10 44 14 AM" src="https://user-images.githubusercontent.com/86293877/230545720-c2200314-7f0a-4b99-85b4-077b93ae79f4.png">
<img width="1728" alt="Screenshot 2023-04-07 at 10 44 04 AM" src="https://user-images.githubusercontent.com/86293877/230545729-b756ec25-e502-4d9b-af3c-e2f6a95e6712.png">
<img width="1728" alt="Screenshot 2023-04-07 at 10 43 55 AM" src="https://user-images.githubusercontent.com/86293877/230545734-bb76c6d5-442c-4186-b7fc-6e2632b20970.png">
<img width="1728" alt="Screenshot 2023-04-07 at 10 43 24 AM" src="https://user-images.githubusercontent.com/86293877/230545744-86fa17ac-1703-4a83-94c7-e0a582e4ebc8.png">
<img width="1728" alt="Screenshot 2023-04-07 at 10 43 14 AM" src="https://user-images.githubusercontent.com/86293877/230545752-f87e96ca-cf4a-43cf-a443-1312ceba7e05.png">
<img width="1728" alt="Screenshot 2023-04-07 at 10 42 54 AM" src="https://user-images.githubusercontent.com/86293877/230545760-23fabfcd-e5d1-47f7-9ace-3d4f9702ea91.png">

**Package details**:
Conda: 23.3.1
Python: 3.10.9

Apple clang version 14.0.0 (clang-1400.0.29.202)
Target: arm64-apple-darwin21.6.0
Thread model: posix
InstalledDir: /Applications/Xcode 2.app/Contents/Developer/Toolchains/XcodeDefault.xctoolchain/usr/bin

**Device details**:
Model Name:	         MacBook Pro
Model Identifier:	 MacBookPro18,2
Chip:	                  Apple M1 Max

Kindly help!
