---
title: Error In Step 4@Schmidi321  @yzslab @jakubcerveny @emepetres @gdrett
type: issue
tags:
  - issue
---
# Error In Step 4@Schmidi321  @yzslab @jakubcerveny @emepetres @gdrett

**State**: open | **Labels**: none
**Author**: Vaidik501 | **Comments**: 5

              @Schmidi321  @yzslab @jakubcerveny @emepetres @gdrett 
After trying a full day I was able to successfully install submodules. I followed the following steps.

1. Created a Conda environment: `conda create -n gaussian_splatting python=3.7`
2. activate the conda environment: `conda activate gaussian_splatting`
3. install the torch with cuda version following this [[issue](https://github.com/Turoad/lanedet/issues/29)] `pip install torch==1.9.0+cu102 torchvision==0.10.0+cu102 torchaudio==0.9.0 -f https://download.pytorch.org/whl/torch_stable.html`
4. install submodule/diff-gaussian-rasterization pkg: `pip install submodules/diff-gaussian-rasterization`
5. install submodule/simple-knn ` pip install submodules/simple-knn`
6. Then install the rest of the packages 

Hope this helps. thanks.

_Originally posted by @wgcban in https://github.com/graphdeco-inria/gaussian-splatting/issues/297#issuecomment-1753921575_
            


---

## Related

- [[contributor-yzslab]]
- [[contributor-jakubcerveny]]
- [[contributor-emepetres]]
- [[contributor-gdrett]]
