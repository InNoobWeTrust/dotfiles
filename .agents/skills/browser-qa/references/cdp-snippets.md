# CDP Snippets Reference

**Opt-in exception only.** Use [terminal-browser](terminal-browser.md) for routine interaction. Load only for an authorized raw-CDP capability gap or explicit Chrome task after passing the [Chrome exception gate](chrome-connect.md#exception-gate).

> **Safety:** Write scripts to a caller-approved scratch path outside the repo. Requires `websockets` (and optional `httpx`). Run `uv run --with` only when packages are already available or registry access is explicitly authorized—never install packages otherwise. Supply the explicit loopback port of the approved isolated Chrome instance; never fall back to a personal profile.

## Minimal CDP Client

```python
import asyncio, base64, json, time, urllib.request
from pathlib import Path
import websockets

async def get_ws_url(port: int, poll_timeout: float = 30.0) -> str:
    """Poll only the explicitly approved Chrome endpoint."""
    deadline = time.time() + poll_timeout
    last_err: Exception | None = None
    while time.time() < deadline:
        try:
            data = json.loads(urllib.request.urlopen(f"http://127.0.0.1:{port}/json/version", timeout=2).read())
            return data["webSocketDebuggerUrl"]
        except Exception as e:
            last_err = e
            await asyncio.sleep(0.5)
    raise RuntimeError(f"Approved Chrome endpoint unreachable after {poll_timeout}s: {last_err}")

class CDP:
    def __init__(self, ws):
        self.ws = ws
        self._id = 0

    async def send(self, method: str, session_id: str | None = None, **params):
        self._id += 1
        msg: dict = {"id": self._id, "method": method, "params": params}
        if session_id:
            msg["sessionId"] = session_id
        await self.ws.send(json.dumps(msg))
        while True:
            resp = json.loads(await self.ws.recv())
            if resp.get("id") == self._id:
                if "error" in resp:
                    raise RuntimeError(resp["error"])
                return resp.get("result", {})

    async def screenshot(self, path: str, full_page: bool = False) -> str:
        r = await self.send("Page.captureScreenshot", format="png", captureBeyondViewport=full_page)
        Path(path).write_bytes(base64.b64decode(r["data"]))
        return path

    async def dom_click(self, selector: str, session_id: str | None = None):
        """Programmatic click (deviation from normal input); use only when authorized."""
        ok = await self.js(f"(()=>{{const e=document.querySelector({json.dumps(selector)});if(!e)return false;e.click();return true;}})()", session_id)
        if not ok:
            raise RuntimeError(f"dom_click: no match for {selector!r}")

    async def click(self, x: float, y: float, button: str = "left"):
        for t in ("mousePressed", "mouseReleased"):
            await self.send("Input.dispatchMouseEvent", type=t, x=x, y=y, button=button, clickCount=1)

    async def type_text(self, text: str):
        await self.send("Input.insertText", text=text)

    _KEYS = {
        "Enter": (13, "Enter", "\r"), "Tab": (9, "Tab", "\t"), "Escape": (27, "Escape", ""),
        "Backspace": (8, "Backspace", ""), "ArrowUp": (38, "ArrowUp", ""),
        "ArrowDown": (40, "ArrowDown", ""), "ArrowLeft": (37, "ArrowLeft", ""), "ArrowRight": (39, "ArrowRight", ""),
    }

    async def press_key(self, key: str, modifiers: int = 0):
        vk, code, text = self._KEYS.get(key, (ord(key[0]) if len(key) == 1 else 0, key, key if len(key) == 1 else ""))
        base = {"key": key, "code": code, "modifiers": modifiers, "windowsVirtualKeyCode": vk, "nativeVirtualKeyCode": vk}
        await self.send("Input.dispatchKeyEvent", type="keyDown", **base, **({"text": text} if text else {}))
        if text and len(text) == 1:
            await self.send("Input.dispatchKeyEvent", type="char", text=text, **{k: v for k, v in base.items() if k != "text"})
        await self.send("Input.dispatchKeyEvent", type="keyUp", **base)

    async def scroll(self, x: float, y: float, dy: float = -300, dx: float = 0):
        await self.send("Input.dispatchMouseEvent", type="mouseWheel", x=x, y=y, deltaX=dx, deltaY=dy)

    async def goto(self, url: str):
        return await self.send("Page.navigate", url=url)

    async def page_info(self) -> dict:
        r = await self.send("Runtime.evaluate",
            expression="JSON.stringify({url:location.href,title:document.title,w:innerWidth,h:innerHeight,sx:scrollX,sy:scrollY,pw:document.documentElement.scrollWidth,ph:document.documentElement.scrollHeight})",
            returnByValue=True)
        return json.loads(r["result"]["value"])

    async def js(self, expression: str, session_id: str | None = None):
        r = await self.send("Runtime.evaluate", session_id=session_id, expression=expression, returnByValue=True, awaitPromise=True)
        return r.get("result", {}).get("value")
```

## Tabs, waits, iframes, shadow DOM, dialogs & auth

```python
async def new_tab(cdp: CDP, url: str = "about:blank") -> tuple[str, str]:
    tid = (await cdp.send("Target.createTarget", url="about:blank"))["targetId"]
    sid = (await cdp.send("Target.attachToTarget", targetId=tid, flatten=True))["sessionId"]
    if url != "about:blank":
        await cdp.send("Page.navigate", url=url, session_id=sid)
    return tid, sid

async def list_tabs(cdp: CDP) -> list[dict]:
    skip = ("chrome://", "devtools://", "about:", "chrome-extension://")
    return [t for t in (await cdp.send("Target.getTargets"))["targetInfos"] if t["type"] == "page" and not t["url"].startswith(skip)]

async def switch_tab(cdp: CDP, target_id: str) -> str:
    await cdp.send("Target.activateTarget", targetId=target_id)
    return (await cdp.send("Target.attachToTarget", targetId=target_id, flatten=True))["sessionId"]

async def wait_for_selector(cdp: CDP, selector: str, timeout: float = 10.0) -> bool:
    deadline = time.time() + timeout
    while time.time() < deadline:
        if await cdp.js(f"!!document.querySelector({json.dumps(selector)})"):
            return True
        await asyncio.sleep(0.3)
    return False

async def wait_for_text(cdp: CDP, text: str, timeout: float = 10.0) -> bool:
    deadline = time.time() + timeout
    while time.time() < deadline:
        body = await cdp.js("document.body.innerText")
        if body and text in body:
            return True
        await asyncio.sleep(0.3)
    return False

async def wait_for_load(cdp: CDP, timeout: float = 15.0, idle_ms: float = 500) -> bool:
    """Network-idle heuristic (prefer wait_for_selector; re-inject after hard navigation)."""
    await cdp.js("""if (!window.__cdpWaitPatched) {
        window.__cdpWaitPatched = true; window.__cdpReqCount = 0;
        const oo = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function(...a){window.__cdpReqCount++;this.addEventListener('loadend',()=>window.__cdpReqCount--);return oo.apply(this,a);};
        const of = window.fetch;
        window.fetch = function(...a){window.__cdpReqCount++;return of.apply(this,a).finally(()=>window.__cdpReqCount--);};
    }""")
    deadline, idle_start = time.time() + timeout, None
    while time.time() < deadline:
        if await cdp.js("window.__cdpReqCount || 0") == 0:
            idle_start = idle_start or time.time()
            if (time.time() - idle_start) * 1000 >= idle_ms:
                return True
        else:
            idle_start = None
        await asyncio.sleep(0.1)
    return False

async def attach_iframe(cdp: CDP, url_substr: str) -> str | None:
    m = next((t for t in (await cdp.send("Target.getTargets"))["targetInfos"] if t["type"] == "iframe" and url_substr in t.get("url", "")), None)
    return (await cdp.send("Target.attachToTarget", targetId=m["targetId"], flatten=True))["sessionId"] if m else None

async def shadow_query(cdp: CDP, host_sel: str, inner_sel: str):
    return await cdp.js(f"document.querySelector({json.dumps(host_sel)})?.shadowRoot?.querySelector({json.dumps(inner_sel)})?.getBoundingClientRect()")

async def accept_dialog(cdp: CDP, prompt_text: str = ""):
    await cdp.send("Page.handleJavaScriptDialog", accept=True, promptText=prompt_text)

async def dismiss_dialog(cdp: CDP):
    await cdp.send("Page.handleJavaScriptDialog", accept=False)

async def is_auth_wall(cdp: CDP, patterns: list[str] | None = None) -> bool:
    url = (await cdp.page_info())["url"]
    return any(p in url for p in (patterns or ["/login", "/signin", "/auth", "/account/login"]))
```

If auth is required, report blocked access and follow [auth and secret handling](browser-run-cookbook.md#auth-and-secret-handling). Keep credentials/cookies out of logs, screenshots, and exported artifacts.

## Optional HTTP helper

Only when `httpx` is already available or authorized (otherwise use stdlib `urllib.request`, noting it doesn't follow POST redirects by default):

```python
from concurrent.futures import ThreadPoolExecutor
import httpx

_HTTP = httpx.Client(follow_redirects=True, timeout=20, headers={"User-Agent": "Mozilla/5.0"})
def http_get(url: str, headers: dict | None = None) -> str:
    r = _HTTP.get(url, headers=headers or {}); r.raise_for_status(); return r.text
def bulk_get(urls: list[str], workers: int = 20) -> list[str]:
    with ThreadPoolExecutor(max_workers=workers) as p: return list(p.map(http_get, urls))
```
