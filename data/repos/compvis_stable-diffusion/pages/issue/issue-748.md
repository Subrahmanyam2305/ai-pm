---
title: why my img2img don't work?
type: issue
slug: issue-748
createdAt: '2023-06-15T12:04:38Z'
number: 748
state: open
labels: []
author: bluesky3079
assignees: []
comments: 0
created_at: '2023-06-15T12:04:38Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/748'
---
# why my img2img don't work?

**State**: open | **Labels**: none
**Author**: bluesky3079 | **Comments**: 0

An error occurred when I tried to execute the program.
Task exception was never retrieved
future: <Task finished name='nn37331xphf_246' coro=<Queue.process_events() done, defined at D:\sd.webui\webui\venv\lib\site-packages\gradio\queueing.py:343> exception=WebSocketDisconnect(1006)>
Traceback (most recent call last):
  File "D:\sd.webui\webui\venv\lib\site-packages\gradio\queueing.py", line 347, in process_events
    client_awake = await self.gather_event_data(event)
  File "D:\sd.webui\webui\venv\lib\site-packages\gradio\queueing.py", line 220, in gather_event_data
    data, client_awake = await self.get_message(event, timeout=receive_timeout)
  File "D:\sd.webui\webui\venv\lib\site-packages\gradio\queueing.py", line 453, in get_message
    data = await asyncio.wait_for(
  File "D:\sd.webui\system\Python\lib\asyncio\tasks.py", line 445, in wait_for
    return fut.result()
  File "D:\sd.webui\webui\venv\lib\site-packages\starlette\websockets.py", line 133, in receive_json
    self._raise_on_disconnect(message)
  File "D:\sd.webui\webui\venv\lib\site-packages\starlette\websockets.py", line 105, in _raise_on_disconnect
    raise WebSocketDisconnect(message["code"])
starlette.websockets.WebSocketDisconnect: 1006

Someone said that it might be affected by antivirus software.Even though I have turned off the software, the issue persists.
Which step is causing the problem?
