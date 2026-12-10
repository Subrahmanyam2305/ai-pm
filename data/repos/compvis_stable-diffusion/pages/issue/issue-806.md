---
title: CLIPTextEmbedder
type: issue
slug: issue-806
createdAt: '2023-11-07T14:42:45Z'
number: 806
state: closed
labels: []
author: ghost
assignees: []
comments: 4
created_at: '2023-11-07T14:42:45Z'
closed_at: '2023-11-20T02:22:46Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/806'
---
# CLIPTextEmbedder

**State**: closed | **Labels**: none
**Author**: ghost | **Comments**: 4

Hi, I am having the following problem when running

> python scripts/txt2img.py

I understand from the _cond_stage_config_ in the _v1-inference.yaml_ file that the text encoder used is called from _huggingface_, and I can run txt2img.py normally through this encoder, but if I set the _con_stage_config_ to call the text encoder from the clip official website encoder from the clip website, it results in an image that has nothing to do with the text. while I changed 

> cond_stage_config:
>         target: ldm.modules.encoders.modules.FrozenCLIPEmbedder
to
> cond_stage_config:
>         target: ldm.modules.encoders.modules.FrozenCLIPTextEmbedder
in the _v1-inference.yaml_ file.

```python
class FrozenCLIPEmbedder(AbstractEncoder):
    """Uses the CLIP transformer encoder for text (from Hugging Face)"""
    def __init__(self, version="openai/clip-vit-large-patch14", device="cuda", max_length=77):
        super().__init__()
        self.tokenizer = CLIPTokenizer.from_pretrained(version)
        self.transformer = CLIPTextModel.from_pretrained(version)
        self.device = device
        self.max_length = max_length
        self.freeze()

    def freeze(self):
        self.transformer = self.transformer.eval()
        for param in self.parameters():
            param.requires_grad = False

    def forward(self, text):
        batch_encoding = self.tokenizer(text, truncation=True, max_length=self.max_length, return_length=True,
                                        return_overflowing_tokens=False, padding="max_length", return_tensors="pt")
        tokens = batch_encoding["input_ids"].to(self.device)
        outputs = self.transformer(input_ids=tokens)            

        z = outputs.last_hidden_state 
        return z

    def encode(self, text):
        return self(text)


class FrozenCLIPTextEmbedder(nn.Module):
    """
    Uses the CLIP transformer encoder for text.
    """
    def __init__(self, version='ViT-L/14', device="cuda", max_length=77, n_repeat=1, normalize=True):
        super().__init__()
        self.model, _ = clip.load(version, jit=False, device="cpu")
        self.device = device
        self.max_length = max_length
        self.n_repeat = n_repeat
        self.normalize = normalize

    def freeze(self):
        self.model = self.model.eval()
        for param in self.parameters():
            param.requires_grad = False

    def forward(self, text):
        tokens = clip.tokenize(text).to(self.device)
        z = self.model.encode_text(tokens)
        if self.normalize:
            z = z / torch.linalg.norm(z, dim=1, keepdim=True)
        return z

    def encode(self, text):
        z = self(text)
        if z.ndim==2:
            z = z[:, None, :]
        z = repeat(z, 'b 1 d -> b k d', k=self.n_repeat)
        return z     
``` 

Is this because stablediffusion is trained with the huggingface text encoder, which causes the text to not work when using FrozenCLIPTextEmbedder as the encoder?
