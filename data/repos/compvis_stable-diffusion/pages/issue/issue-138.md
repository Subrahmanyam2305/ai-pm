---
title: Japan's prime minister has become a girl.
type: issue
slug: issue-138
createdAt: '2022-08-30T23:52:14Z'
number: 138
state: open
labels: []
author: huideyeren
assignees: []
comments: 1
created_at: '2022-08-30T23:52:14Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/138'
---
# Japan's prime minister has become a girl.

**State**: open | **Labels**: none
**Author**: huideyeren | **Comments**: 1

I am using Memeplex, a service that uses Stable Diffusion, and when I entered the name of the Japanese Prime Minister, Fumio Kishida, and had it generate an image, it turned out to be of a girl.

https://memeplex.app/v/6dee3f3c39d9ab766f3a1f9676fb978c94c5fb717b86c031eb3faadc77a7a6e2
https://memeplex.app/v/3ba6dc03f4b05615a0c68190ce63ea4932059fd73af1664ca20af93eedf6a723

The service translates Japanese words into English and then gives the English words to the AI as keywords. Currently, the service seems to work correctly up to the translation part, but it seems that the AI given the word "Fumio Kishida" in English does not recognize that Mr. Fumio Kishida is the Prime Minister of Japan, and generates a girl.

In terms of whether Stable Diffusion correctly recognizes a given person's name, the accuracy seems to be lower among Asians such as Japanese, Chinese, and Koreans. The problem with Japanese, Chinese, and Korean is that they use ideographs (kanji) and many homonyms appear. Some modifications may be necessary to improve the recognition accuracy of Japanese, Chinese, and Korean.

In addition, it seems that Westerners tend to recognize the names of people more correctly than Asians. There is a problem that it is difficult to correctly recognize Asian names due to the large number of homonyms, but we would like to see some improvement in the recognition accuracy of Asian names.

I personally hope that the gender disparity in Japan will be improved, and I had a hearty laugh at the Prime Minister who became a girl.

I sincerely hope that Asian people's names will be more correctly recognized.
