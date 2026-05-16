---
title: 'A perhaps great, perhaps foolish idea:    reconstruct stereo in 1 minute.'
type: issue
slug: issue-539
createdAt: '2023-12-10T01:37:53Z'
number: 539
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 0
created_at: '2023-12-10T01:37:53Z'
closed_at: '2024-02-09T23:40:34Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/539'
---
# A perhaps great, perhaps foolish idea:    reconstruct stereo in 1 minute.

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 0

In Chinese:

看过了立体生成/立体重构方向，各种路线，数百上千篇论文，从输入单/多图片，到最后输出立体特别是mesh(显式的精准的shape），中间的逻辑大概三类：
1）如果图多，视角全，主要当成一个重构问题，死命的fit。
2）如果图少，视角少，主要当成一个条件生成问题，死命的利用训练见过的priori。
3）偶尔，在上面类别2中，偶有在gen之后fine-tune来fit几下的。

第一，经过反复折腾，我发现很多场景/对象，GS其实是很难recon出很干净正确的。 比如我用一个法师树脂玩具，放在G一个不太干净的白色背景下，其实这个场景是个2-object场景：墙面和法师。 但GS其实不会understand，只会在法师背后绕一团忽远忽近的浮云状的，从视觉上来满足所见相似即可。  这个时候，如果利用上SfM输出的sparse-point-cloud作为初始，就好很多。意思是，好的初始化，对最后质量的效果，比论文消融部分的那个数字，要显著得多。

第二，从很sparse的那点初始点（甚至一些随机点），到最后高质量细节逼真的输出，这中间“增剪移”很久，最后不仅在位置变化其实很大，点数甚至要差2个数量级。 这个过程即使是很快的GS，也要花很多分钟。

SO，我的想法是，哪怕多视图，还是训练一个见过各种对象场景的模型，给定单多张图片，先利用这个生成模型的infer，产生一个和最终输出大体相似的，（因为SfM的sparse点和final的点，还是差别很大，不仅位置，还有数量（数量级）），然后再GS这里fit精修。   这个过程可能，前面infer数秒，后面几十秒，可能1分钟内能搞出来。




