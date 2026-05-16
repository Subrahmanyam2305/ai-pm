---
title: Project 3D gaussian to pixel space
type: issue
tags:
  - issue
---
# Project 3D gaussian to pixel space

**State**: open | **Labels**: none
**Author**: saswat0 | **Comments**: 0

How can I find the projection of the 3D gaussian centers (`self._xyz` variable) for any camera? I used the camera parameters from the `cameras.json` file but the results aren't satisfactory (attached below). This is the snippet I use to project

```
c_matrix = some entry from the cameras.json file
tvec = np.array(c_matrix["position"])
rvec = np.array(c_matrix["rotation"])

fx = c_matrix["fx"]
fy = c_matrix["fy"]

width = c_matrix["width"]
height = c_matrix["height"]
cx, cy = width / 2, height / 2

camera_matrix = np.array([[fx, 0, cx], 
						[0, fy, cy], 
						[0, 0, 1]], np.float32) 

dist_coeffs = np.zeros((5, 1), np.float32) 

list_2D_points = []
for point in list_of_3D_points:
	x, y, z = point
	points_3d = np.array([[[x, y, z]]], np.float32)

	points_2d, _ = cv2.projectPoints(points_3d, 
									rvec, tvec, 
									camera_matrix, 
									dist_coeffs) 
	
	list_2D_points.append(points_2d)

scatter plot list_2D_points
```

Am I doing something wrong?

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/32325136/e27d1511-0e80-447c-a9c7-4fbdde03a666)

