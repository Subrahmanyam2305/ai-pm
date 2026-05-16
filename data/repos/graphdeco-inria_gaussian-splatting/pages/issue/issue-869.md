---
title: >-
  About visualiazation with SIBR viewers. How does it generate the 3d model.
  What files are important in the process.
type: issue
slug: issue-869
createdAt: '2024-06-27T06:28:29Z'
number: 869
state: open
labels: []
author: CPuwell
assignees: []
comments: 2
created_at: '2024-06-27T06:28:29Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/869'
---
# About visualiazation with SIBR viewers. How does it generate the 3d model. What files are important in the process.

**State**: open | **Labels**: none
**Author**: CPuwell | **Comments**: 2

I use 3dgs to train a model and got a .pth file. Then, I convert it into .ply file. But I did not have the cfg_args file and the colmap. I want to know how to generate these files and what usage do they have. I know when using SIBR, the viewer need files like:
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/63085183/b2293c9c-946c-434d-8025-c21210596a0d)

But my model is like(the cfg_args is copied from the files in the former picture, but it still work and I got the 3d model in viewer):
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/63085183/19529c65-0814-431a-a097-ac913f538374)
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/63085183/fbc29ca7-e7a7-4c67-800d-fd8fb1a4329e)
The point_cloud.ply is the output file of my model. The script I write to generate .ply file is:
```python
import argparse
import torch
from scene.gaussian_model import GaussianModel

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--model-path', '-m', required=True, help='Path to the pretrained model')
    parser.add_argument('--ply-path', '-p', required=True, help='Path to save the PLY file')
    args = parser.parse_args()

    # 创建模型实例
    model = GaussianModel(sh_degree=3, use_img_feats=True)

    # 加载预训练模型参数
    pretrained_params = torch.load(args.model_path)
    model.set_params(pretrained_params)

    # 保存为PLY文件
    model.save_ply(args.ply_path)

if __name__ == '__main__':
    main()
``` 
I copied the cfg_args file to the model I got. And the model I got do not have a source file written in the cfg_args file(which point to a colmap file). Although it do not have all files in the former model(which in the 0000 folder) but I still got the 3d model by applying SIBR viewer which is different from the 3d model of the former one.
I am confused that whether the source file matter? And which files are important in the former folder.
cfg_args:
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/63085183/cce49e65-fce2-4f16-8440-c691fe61b513)

