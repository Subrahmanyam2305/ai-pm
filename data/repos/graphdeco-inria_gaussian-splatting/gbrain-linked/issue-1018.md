---
title: Using Docker build environment
type: issue
tags:
  - issue
---
# Using Docker build environment

**State**: closed | **Labels**: none
**Author**: hurun | **Comments**: 0

base images: pytorch/pytorch:2.0.0-cuda11.7-cudnn8-devel
after pulling images,
```bash
sudo docker run -tid \
                         --gpus all \
                         --net=host \
                         --name "gs" \
                         -v  "your dirs":/workspace/ \
                         pytorch/pytorch:2.0.0-cuda11.7-cudnn8-devel  /bin/bash

sudo docker exec -it gs /bin/bash
pip install   tqdm plyfile==0.8.1
pip install -e submodules/diff-gaussian-rasterization/
pip install -e  submodules/simple-knn/
```
for now, it can run trainning.

if you want to test train procedure, using this dataset
```bash 
wget https://huggingface.co/camenduru/gaussian-splatting/resolve/main/tandt_db.zip

unzip tandt_db.zip

python train.py -s  tandt/train
```

