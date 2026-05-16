---
title: >-
  Any great-master tell me why the authors (even alpha-fold-2 authors) use
  quaternion for rotation representation? and other quesitons.   is my
  understanding right?
type: issue
slug: issue-448
createdAt: '2023-11-09T13:15:03Z'
number: 448
state: open
labels: []
author: yuedajiong
assignees: []
comments: 1
created_at: '2023-11-09T13:15:03Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/448'
---
# Any great-master tell me why the authors (even alpha-fold-2 authors) use quaternion for rotation representation? and other quesitons.   is my understanding right?

**State**: open | **Labels**: none
**Author**: yuedajiong | **Comments**: 1

1. if we use raw N*N matrix to represent rotation, not only the data size is bigger than quaternion, but also:
    for rigid-body transformation, we need guarantee the matrix is orthogonal: R R^t=I
    how to guarantee?
    a) design the regular/loss, not very good (weak constraint);
    b) use svd in network, like this:
                U, S, Vt = torch.linalg.svd(R_soso)
                correction = torch.diag(torch.tensor([1, 1, torch.sign(torch.det(R_soso))], device=R_soso.device))
                R_good= (U @ correction) @ Vt
    c) directly use quaternion/Q4 as parameter, and this will avoid svd.   (same trick in alpha-fold-2)
        when we need the raw R, we can convert Q to R.   （of course, more computing)
        for unit Q constraint, no simpler math- idea, so used normlize_2 to guarantee.

2. not only rotation matrix vs. quaternion, but also others parameters like eq.6:  Sigma = R S S^t R^t
   the authors used similar mathematical method to guarantee correctness.

--- right?

3. for other paramers,  every output of '@property  def get_***(self):' is correct value for algorithm, the self._*** = nn.Parameter()  is NN internal parameter only.  (I guessed the auther's coding intent and style.)
  correctness: unit_Q = normalize_2(rotation);   ranged_opacity = sigmoid(opacity);  better_color_feature = cat_different_lr(ds,rest);   
  efficient:  efficient_scale = exp(scale)

4. So far, I can not get the beauty of the design of colore features on SH way?  by default, the paper uses a bigger parameter with shape (point_number, 16, 3) .  a direct and stupid idea is use rgb(p,3) as color, '''IFF''' the size of gauss-point is small enough (of course, more gauss-points.), or the object/scene is very simple, such as we use GS to reconstruct the resin-toy objects for game.
   In other words, the color/SH parameters are very big, is there any other math trick or engenering trick can reduce the parameter-size? is the SH the best way? for example, can we reduce (P,2^4<16>,3) to (P,3,3)?  can we change the K in (P,K,3) by shape size or other condition?  if the K can be adaptive, update it by gradients or other policy?

5. if the storage is not a problem, can we convert that 'compressed' parameters such as Q to expaned format, and the rendering speed will be faster.

6. can we reduce the atomic data-type, such as use float8/float16 for opacity or other parameters?  or save quantified parameter to .ply file?  maybe smaller.

any comment?



