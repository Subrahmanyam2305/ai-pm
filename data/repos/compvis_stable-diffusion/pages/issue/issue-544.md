---
title: >-
  Does it make sense to train a model from scratch on a specific product
  category (such as computer keyboards)?
type: issue
slug: issue-544
createdAt: '2022-12-20T22:32:01Z'
number: 544
state: open
labels: []
author: dustyny
assignees: []
comments: 4
created_at: '2022-12-20T22:32:01Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/544'
---
# Does it make sense to train a model from scratch on a specific product category (such as computer keyboards)?

**State**: open | **Labels**: none
**Author**: dustyny | **Comments**: 4

I am running some experiments with product photography to test if SD can solve a specific business use case. 

Does it make sense to train a model from scratch on a specific product category? So let's say I want a model that is trained only on computer keyboards. Does the model need other/random image data to get good results or could I reduce the data set and create a very narrowly focused model? 

If so what would you guess would be a minimum number of images? 

I have 2700 products, 3800 images (can be flipped to give 7600), the products are on a white background, no other objects there. I have multiple versions of the product from 1-4 different angles. They are all positioned in the same place in the middle of the image.  

The text descriptions have been generated in natural language from the specifications and they all use the exact same terminology. I generated the text based on anything that should be visible in the image, the different parts of the keyboard using the correct industry terminology, what color each part is, what type of keyboard it is, the number of keys it has, the keyboard layout, language, material type, height, width, depth, etc. If needed I can get higher resolution versions of the same image and slice them up to produce higher detail sections of the product, that could increase the dataset up to 13,800 images.. 

Would appreciate anyone's thoughts on if this make sense to try and if it does, what type of settings should i be considering with such a small dataset. 




