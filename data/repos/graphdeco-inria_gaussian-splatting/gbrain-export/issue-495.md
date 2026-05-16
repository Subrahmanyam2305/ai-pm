---
title: Can we increase GS‘ speed by an order of magnitude?
type: issue
tags:
  - issue
---
# Can we increase GS‘ speed by an order of magnitude?

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 0

Hi, our dear math and computer graphics experts, can we increase GS‘ speed by an order of magnitude?

e.g:

computeCov3D(scale, rotation)  in  forward.cu
    scale  #vector_3
    rotation  #quaternion_vector_4

1) official & conventional implementation:
    scale vector_3  -->  scale matrix_3x3    #[optional *modifier]
                                                                  #[optional: normalize quaternion]
    rotation vector_4  -->  rotation matrix_3x3
    M = scale * rotate 
    Sigma = transpose(M) * M
    Cov3d vector_6 =  upper_right_for_symmetric(Sigma)

2) faster implementation:l
    refer to above, we can see:  not only time, but also space, we can optimize it:
    directly implement a function based on low-level instructions:   cov3d_vector_6 = my_fast_cov3d(scale_vector_3, rotation_quaternion_vector_4)

3) fastest implmentation:
   in advanced,can we directly leaning the cov3d_vector_6 instead of scale_vector_3 and rotation_quaternion_vector_4?
    (I am still studying, no strong math and CG background, I am no sure. but I am sure that this is a simple and naive question to that CV/CG and math experts.)

  


