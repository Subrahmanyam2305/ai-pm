---
title: Errors on first run following howtogeek install instructions
type: issue
slug: issue-733
createdAt: '2023-05-24T16:01:31Z'
number: 733
state: open
labels: []
author: abtzpro
assignees: []
comments: 0
created_at: '2023-05-24T16:01:31Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/733'
---
# Errors on first run following howtogeek install instructions

**State**: open | **Labels**: none
**Author**: abtzpro | **Comments**: 0

(ldm) C:\stable-diffusion\stable-diffusion-main>python scripts/txt2img.py --prompt "a close-up portrait of a cat by pablo picasso, vivid, abstract art, colorful, vibrant" --plms --n_iter 5 --n_samples 1
C:\Users\peepd\.conda\envs\ldm\lib\site-packages\transformers\models\clip\feature_extraction_clip.py:28: FutureWarning: The class CLIPFeatureExtractor is deprecated and will be removed in version 5 of Transformers. Please use CLIPImageProcessor instead.
  warnings.warn(
`text_config_dict` is provided which will be used to initialize `CLIPTextConfig`. The value `text_config["id2label"]` will be overriden.
Global seed set to 42
Loading model from models/ldm/stable-diffusion-v1/model.ckpt
Global Step: 470000
LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 859.52 M params.
making attention of type 'vanilla' with 512 in_channels
Working with z of shape (1, 4, 32, 32) = 4096 dimensions.
making attention of type 'vanilla' with 512 in_channels
Traceback (most recent call last):
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\urllib3\connectionpool.py", line 449, in _make_request
    six.raise_from(e, None)
  File "<string>", line 3, in raise_from
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\urllib3\connectionpool.py", line 444, in _make_request
    httplib_response = conn.getresponse()
  File "C:\Users\peepd\.conda\envs\ldm\lib\http\client.py", line 1347, in getresponse
    response.begin()
  File "C:\Users\peepd\.conda\envs\ldm\lib\http\client.py", line 307, in begin
    version, status, reason = self._read_status()
  File "C:\Users\peepd\.conda\envs\ldm\lib\http\client.py", line 268, in _read_status
    line = str(self.fp.readline(_MAXLINE + 1), "iso-8859-1")
  File "C:\Users\peepd\.conda\envs\ldm\lib\socket.py", line 669, in readinto
    return self._sock.recv_into(b)
  File "C:\Users\peepd\.conda\envs\ldm\lib\ssl.py", line 1241, in recv_into
    return self.read(nbytes, buffer)
  File "C:\Users\peepd\.conda\envs\ldm\lib\ssl.py", line 1099, in read
    return self._sslobj.read(len, buffer)
socket.timeout: The read operation timed out

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\requests\adapters.py", line 487, in send
    resp = conn.urlopen(
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\urllib3\connectionpool.py", line 787, in urlopen
    retries = retries.increment(
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\urllib3\util\retry.py", line 550, in increment
    raise six.reraise(type(error), error, _stacktrace)
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\urllib3\packages\six.py", line 770, in reraise
    raise value
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\urllib3\connectionpool.py", line 703, in urlopen
    httplib_response = self._make_request(
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\urllib3\connectionpool.py", line 451, in _make_request
    self._raise_timeout(err=e, url=url, timeout_value=read_timeout)
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\urllib3\connectionpool.py", line 340, in _raise_timeout
    raise ReadTimeoutError(
urllib3.exceptions.ReadTimeoutError: HTTPSConnectionPool(host='huggingface.co', port=443): Read timed out. (read timeout=10.0)

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "scripts/txt2img.py", line 352, in <module>
    main()
  File "scripts/txt2img.py", line 246, in main
    model = load_model_from_config(config, f"{opt.ckpt}")
  File "scripts/txt2img.py", line 55, in load_model_from_config
    model = instantiate_from_config(config.model)
  File "c:\stable-diffusion\stable-diffusion-main\ldm\util.py", line 85, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "c:\stable-diffusion\stable-diffusion-main\ldm\models\diffusion\ddpm.py", line 461, in __init__
    self.instantiate_cond_stage(cond_stage_config)
  File "c:\stable-diffusion\stable-diffusion-main\ldm\models\diffusion\ddpm.py", line 519, in instantiate_cond_stage
    model = instantiate_from_config(config)
  File "c:\stable-diffusion\stable-diffusion-main\ldm\util.py", line 85, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "c:\stable-diffusion\stable-diffusion-main\ldm\modules\encoders\modules.py", line 141, in __init__
    self.tokenizer = CLIPTokenizer.from_pretrained(version)
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\transformers\tokenization_utils_base.py", line 1771, in from_pretrained
    resolved_vocab_files[file_id] = cached_file(
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\transformers\utils\hub.py", line 417, in cached_file
    resolved_file = hf_hub_download(
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\huggingface_hub\utils\_validators.py", line 120, in _inner_fn
    return fn(*args, **kwargs)
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\huggingface_hub\file_download.py", line 1364, in hf_hub_download
    http_get(
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\huggingface_hub\file_download.py", line 505, in http_get
    r = _request_wrapper(
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\huggingface_hub\file_download.py", line 442, in _request_wrapper
    return http_backoff(
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\huggingface_hub\utils\_http.py", line 212, in http_backoff
    response = session.request(method=method, url=url, **kwargs)
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\requests\sessions.py", line 587, in request
    resp = self.send(prep, **send_kwargs)
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\requests\sessions.py", line 701, in send
    r = adapter.send(request, **kwargs)
  File "C:\Users\peepd\.conda\envs\ldm\lib\site-packages\requests\adapters.py", line 533, in send
    raise ReadTimeout(e, request=request)
requests.exceptions.ReadTimeout: HTTPSConnectionPool(host='huggingface.co', port=443): Read timed out. (read timeout=10.0)

(ldm) C:\stable-diffusion\stable-diffusion-main>
