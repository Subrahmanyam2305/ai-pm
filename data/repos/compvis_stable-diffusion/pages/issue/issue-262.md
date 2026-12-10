---
title: What's the problem?
type: issue
slug: issue-262
createdAt: '2022-09-11T08:03:21Z'
number: 262
state: open
labels: []
author: Li-Mingshuang
assignees: []
comments: 7
created_at: '2022-09-11T08:03:21Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/262'
---
# What's the problem?

**State**: open | **Labels**: none
**Author**: Li-Mingshuang | **Comments**: 7

(ldm) D:\codes\github\stable-diffusion>python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms
Traceback (most recent call last):
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\urllib3\connectionpool.py", line 700, in urlopen
    self._prepare_proxy(conn)
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\urllib3\connectionpool.py", line 996, in _prepare_proxy
    conn.connect()
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\urllib3\connection.py", line 364, in connect
    self.sock = conn = self._connect_tls_proxy(hostname, conn)
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\urllib3\connection.py", line 499, in _connect_tls_proxy
    socket = ssl_wrap_socket(
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\urllib3\util\ssl_.py", line 453, in ssl_wrap_socket
    ssl_sock = _ssl_wrap_socket_impl(sock, context, tls_in_tls)
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\urllib3\util\ssl_.py", line 495, in _ssl_wrap_socket_impl
    return ssl_context.wrap_socket(sock)
  File "D:\programs\Anaconda3\envs\ldm\lib\ssl.py", line 500, in wrap_socket
    return self.sslsocket_class._create(
  File "D:\programs\Anaconda3\envs\ldm\lib\ssl.py", line 1040, in _create
    self.do_handshake()
  File "D:\programs\Anaconda3\envs\ldm\lib\ssl.py", line 1309, in do_handshake
    self._sslobj.do_handshake()
OSError: [Errno 0] Error

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\requests\adapters.py", line 489, in send
    resp = conn.urlopen(
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\urllib3\connectionpool.py", line 787, in urlopen
    retries = retries.increment(
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\urllib3\util\retry.py", line 592, in increment
    raise MaxRetryError(_pool, url, error or ResponseError(cause))
urllib3.exceptions.MaxRetryError: HTTPSConnectionPool(host='huggingface.co', port=443): Max retries exceeded with url: /CompVis/stable-diffusion-safety-checker/resolve/main/preprocessor_config.json (Caused by ProxyError('Cannot connect to proxy.', OSError(0, 'Error')))

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\transformers\feature_extraction_utils.py", line 403, in get_feature_extractor_dict
    resolved_feature_extractor_file = cached_path(
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\transformers\utils\hub.py", line 282, in cached_path
    output_path = get_from_cache(
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\transformers\utils\hub.py", line 485, in get_from_cache
    r = requests.head(url, headers=headers, allow_redirects=False, proxies=proxies, timeout=etag_timeout)
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\requests\api.py", line 100, in head
    return request("head", url, **kwargs)
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\requests\api.py", line 59, in request
    return session.request(method=method, url=url, **kwargs)
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\requests\sessions.py", line 587, in request
    resp = self.send(prep, **send_kwargs)
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\requests\sessions.py", line 701, in send
    r = adapter.send(request, **kwargs)
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\requests\adapters.py", line 559, in send
    raise ProxyError(e, request=request)
requests.exceptions.ProxyError: HTTPSConnectionPool(host='huggingface.co', port=443): Max retries exceeded with url: /CompVis/stable-diffusion-safety-checker/resolve/main/preprocessor_config.json (Caused by ProxyError('Cannot connect to proxy.', OSError(0, 'Error')))

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "scripts/txt2img.py", line 27, in <module>
    safety_feature_extractor = AutoFeatureExtractor.from_pretrained(safety_model_id)
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\transformers\models\auto\feature_extraction_auto.py", line 270, in from_pretrained
    config_dict, _ = FeatureExtractionMixin.get_feature_extractor_dict(pretrained_model_name_or_path, **kwargs)
  File "D:\programs\Anaconda3\envs\ldm\lib\site-packages\transformers\feature_extraction_utils.py", line 443, in get_feature_extractor_dict
    raise EnvironmentError(
OSError: Can't load feature extractor for 'CompVis/stable-diffusion-safety-checker'. If you were trying to load it from 'https://huggingface.co/models', make sure you don't have a local directory with the same name. Otherwise, make sure 'CompVis/stable-diffusion-safety-checker' is the correct path to a directory containing a preprocessor_config.json file
