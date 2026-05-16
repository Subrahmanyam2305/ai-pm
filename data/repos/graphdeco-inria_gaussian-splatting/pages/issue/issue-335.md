---
title: >-
  YDJ民科一句话读论文： GaussianSplatting & DreamGaussian[Splatting] & Dynamic/4D
  GaussianSplatting
type: issue
slug: issue-335
createdAt: '2023-10-18T13:20:51Z'
number: 335
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 10
created_at: '2023-10-18T13:20:51Z'
closed_at: '2024-02-10T00:12:01Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/335'
---
# YDJ民科一句话读论文： GaussianSplatting & DreamGaussian[Splatting] & Dynamic/4D GaussianSplatting

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 10

本人真的是民科(scientist-guise layman?)，正规的教育就中国西部一偏远农村上世纪初中毕业，所以瞎逼逼的，完全没有否定本文这种best paper先进性，反而是就当前很牛的算法在学习分析该方向的离想要的效果还有多远。 
（在外国朋友的项目下写中文，好像有点不太礼貌哈。）


A) 关于算法：
1）原始NeRF为了追求连续，搞得很慢，虽然光线用了采样。 hash和tensor-decom提速是另外一回事。
2）GaussSplat这里，抓点云，本质是在重点抓shape轮廓的关键点，这个就少了很多计算，而且确实还是关键点。 
   但问题是nerf采样还有机会抓住rgba上那些被pc丢掉的点。
   至少一个研究点是：如果colmap的pc相对于rgba纹理去比较，如果确实丢了很多关键点，得做一个colmap得修改产生pc++作为gausss输入点。文章这里大量频繁的tensor的操作（clone, remove等）
   感觉就图了一个快，自己的数据集上，效果提升没啥感觉。
   还有一个理解不知道对不对，点云做输入，都有了相当多的stereo的信息了。这不得算colmap-SfM（或者其他等价模块）的功劳吗？如果扣除这部分的效果，然后还能上best-paper?  （作者和论文都说了，论文中有相关的消融。 有sfm更好，不然有些部分容易模糊；我个人理解，有这个好初始值，不仅跟准，而且更快。）

B)关于代码：
这些大牛级的博士/科学家，做研究很厉害，虽然best paper，但代码写的真的不敢恭维。一堆的周边各种次要功能的代码(GUI, data processing, ...)，100+行的核心代码硬生生搞出几千行，好不容易才能撸出其中的关键模型和关键训练的部分。

用几行代码，给简化一下：
train():  #大写表示几个关键部件/步骤
    DATA: load cameras intrinsics & extrinsics  @./scene/dataset_readers.py  
    NETS: 算法点1-Network模型: create_from_pcd() @./scene/gaussian_model.py  #核心是pcd （其他ply都是恢复用，存为其他bin形式也行。其实那个ply用来存random/uniform的pc那个过程很快，完全没有必要写一个复杂的ply去又存又读的。开始训练的时候产生一个就好了；计算想要一样复现，一行代码控制一下seed就好了。）
  #由于这个算法的特点，所以不是常见的一个多层那种(比如参数去存priori)，它是从PointCloud的点/色做高斯化扩展表示后强拟合，所以参数也就集中在对应的点这里。个人理解，如果以后细节不够，需要增加点甚至粗细分阶段的优化，需要从这里改起。
        #主要这里：fused_point_cloud = torch.tensor(np.asarray(pcd.points)); fused_color = RGB2SH(torch.tensor(np.asarray(pcd.colors)); 和随后几行参数，opacity，R/t，scale
        #注：Scene @./scene/__init__.py 里面其实没啥，就存了点camera信息
    OPTIMIZER & SCHEDULER: 没有什么特殊的，Adam和简单控制了一下lr。
    LOOP:
        if iteration % 1000 == 0: gaussians.oneupSHdegree()  #increase SH-levels up to a maximum degree
        算法点2-GaussianRasterizer高斯栅格化渲染：render_pkg = render(viewpoint_cam, gaussians, pipe, background)  #render() @./gaussian_render/__init__.py
        算法点3-Densification致密化：gaussians.max_radii2D();  gaussians.add_densification_stats();  gaussians.densify_and_prune():clone+split+rune;  gaussians.reset_opacity()
        LOSS: alpah*L1 + (1-a)*SSIM

后面有空，搓个100行的代码丢上来。特别是不用SfM的PC做输入来优化。

2023-10-20:  路了一个300+行的版本，正确的。   额外还搞了一个mesh-extract的。 
参见：https://github.com/graphdeco-inria/gaussian-splatting/issues/350


