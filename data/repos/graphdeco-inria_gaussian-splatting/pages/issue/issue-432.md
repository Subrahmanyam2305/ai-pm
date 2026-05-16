---
title: Issue in the colmap_loader.py
type: issue
slug: issue-432
createdAt: '2023-11-06T07:22:44Z'
number: 432
state: open
labels: []
author: wenxuanou
assignees: []
comments: 3
created_at: '2023-11-06T07:22:44Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/432'
---
# Issue in the colmap_loader.py

**State**: open | **Labels**: none
**Author**: wenxuanou | **Comments**: 3

In [line 65 of scene/colmap_loader.py](https://github.com/graphdeco-inria/gaussian-splatting/blob/2eee0e26d2d5fd00ec462df47752223952f6bf4e/scene/colmap_loader.py#L65), there is a if statement multiplying -1 to qvec when q[0] is negative, which makes the output of ``qvec2rotmat(rotmat2qvec(quat))`` unmatch to the input ``quat``.

What is the reason for multiplying a -1 when computing the quaternion? 

Below is a script I wrote comparing the quaternion computation in Gaussian-splatting and the pytorch implementation.
```
import numpy as np
import torch
import torch.nn.functional as F

# Gaussian-splatting implementation
def qvec2rotmat(qvec):
    return np.array([
        [1 - 2 * qvec[2]**2 - 2 * qvec[3]**2,
         2 * qvec[1] * qvec[2] - 2 * qvec[0] * qvec[3],
         2 * qvec[3] * qvec[1] + 2 * qvec[0] * qvec[2]],
        [2 * qvec[1] * qvec[2] + 2 * qvec[0] * qvec[3],
         1 - 2 * qvec[1]**2 - 2 * qvec[3]**2,
         2 * qvec[2] * qvec[3] - 2 * qvec[0] * qvec[1]],
        [2 * qvec[3] * qvec[1] - 2 * qvec[0] * qvec[2],
         2 * qvec[2] * qvec[3] + 2 * qvec[0] * qvec[1],
         1 - 2 * qvec[1]**2 - 2 * qvec[2]**2]])

def rotmat2qvec(R):
    Rxx, Ryx, Rzx, Rxy, Ryy, Rzy, Rxz, Ryz, Rzz = R.flat
    K = np.array([
        [Rxx - Ryy - Rzz, 0, 0, 0],
        [Ryx + Rxy, Ryy - Rxx - Rzz, 0, 0],
        [Rzx + Rxz, Rzy + Ryz, Rzz - Rxx - Ryy, 0],
        [Ryz - Rzy, Rzx - Rxz, Rxy - Ryx, Rxx + Ryy + Rzz]]) / 3.0
    eigvals, eigvecs = np.linalg.eigh(K)
    qvec = eigvecs[[3, 0, 1, 2], np.argmax(eigvals)]
    if qvec[0] < 0:
        qvec *= -1
    return qvec

# Pytorch implementation (adjusted for numpy)
def _sqrt_positive_part(x):
    """
    Returns torch.sqrt(torch.max(0, x))
    but with a zero subgradient where x is 0.
    """
    ret = torch.zeros_like(x)
    positive_mask = x > 0
    ret[positive_mask] = torch.sqrt(x[positive_mask])
    return ret
    
def matrix_to_quaternion(matrix):
    """
    Convert rotations given as rotation matrices to quaternions.

    Args:
        matrix: Rotation matrices as tensor of shape (..., 3, 3).

    Returns:
        quaternions with real part first, as tensor of shape (..., 4).
    """
    matrix = torch.from_numpy(matrix)
    with torch.no_grad():
        if matrix.size(-1) != 3 or matrix.size(-2) != 3:
            raise ValueError(f"Invalid rotation matrix shape {matrix.shape}.")

        batch_dim = matrix.shape[:-2]
        m00, m01, m02, m10, m11, m12, m20, m21, m22 = torch.unbind(
            matrix.reshape(batch_dim + (9,)), dim=-1
        )

        q_abs = _sqrt_positive_part(
            torch.stack(
                [
                    1.0 + m00 + m11 + m22,
                    1.0 + m00 - m11 - m22,
                    1.0 - m00 + m11 - m22,
                    1.0 - m00 - m11 + m22,
                ],
                dim=-1,
            )
        )

        # we produce the desired quaternion multiplied by each of r, i, j, k
        quat_by_rijk = torch.stack(
            [
                torch.stack([q_abs[..., 0] ** 2, m21 - m12, m02 - m20, m10 - m01], dim=-1),
                torch.stack([m21 - m12, q_abs[..., 1] ** 2, m10 + m01, m02 + m20], dim=-1),
                torch.stack([m02 - m20, m10 + m01, q_abs[..., 2] ** 2, m12 + m21], dim=-1),
                torch.stack([m10 - m01, m20 + m02, m21 + m12, q_abs[..., 3] ** 2], dim=-1),
            ],
            dim=-2,
        )

        # We floor here at 0.1 but the exact level is not important; if q_abs is small,
        # the candidate won't be picked.
        flr = torch.tensor(0.1).to(dtype=q_abs.dtype, device=q_abs.device)
        quat_candidates = quat_by_rijk / (2.0 * q_abs[..., None].max(flr))

        # if not for numerical problems, quat_candidates[i] should be same (up to a sign),
        # forall i; we pick the best-conditioned one (with the largest denominator)

        quat_candidates = quat_candidates[
            F.one_hot(q_abs.argmax(dim=-1), num_classes=4) > 0.5, :  # pyre-ignore[16]
        ].reshape(batch_dim + (4,))
    return quat_candidates.cpu().detach().numpy()


if __name__ == "__main__":
    quat = np.array([-0.24186184, -0.26458945, -0.64748156, 0.67250494])  # this comes from a sample from my dataset

    rot = qvec2rotmat(quat)

    quat2 = rotmat2qvec(rot)
    quat3 = matrix_to_quaternion(rot)

    print("original quat: ", quat)
    print("rot: ", rot)

    print("output quat from 3dgs: ", quat2)  # this gives [ 0.24186184  0.26458945  0.64748156 -0.67250494]
    print("output quat from torch: ", quat3)  # this gives [-0.24186184 -0.26458945 -0.64748156  0.67250494]
```
