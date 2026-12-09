"""Compare identical Chromium input and network conditions against verified local media."""
import argparse
import asyncio
import json
import os
from pathlib import Path
import statistics
from urllib.parse import urlsplit

from playwright.async_api import async_playwright, expect


BASE = "https://hjqyhybgitdizfhwpdcv.supabase.co/storage/v1/object/public/seven-emirates-game/"
BOOK = "7e-1bc718ef5e77"
LIBRARY = "library-83e47f63f8ba623f"


def distribution(values):
    values = sorted(values)
    if not values:
        return {"count": 0}
    return {"count": len(values), "p50": round(statistics.median(values), 2),
            "p95": round(values[int((len(values) - 1) * .95)], 2)}


async def benchmark(browser, args, target, profile, low_memory):
    context = await browser.new_context(viewport={"width": 1280, "height": 900}, has_touch=True,
                                        reduced_motion="reduce" if low_memory else "no-preference")
    await context.add_init_script(f"Object.defineProperty(navigator,'deviceMemory',{{value:{2 if low_memory else 8}}})")
    await context.add_init_script("""(() => {
      window.bookCanvasClears = 0;
      const clear = CanvasRenderingContext2D.prototype.clearRect;
      CanvasRenderingContext2D.prototype.clearRect = function(...args) {
        if (this.canvas.closest?.('.frame-book-surface')) window.bookCanvasClears++;
        return clear.apply(this, args);
      };
    })()""")
    delivered = []

    async def media(route, directory, key):
        path = directory / key
        if not path.is_file():
            await route.abort()
            return
        image = path.suffix == ".webp"
        if image:
            size = path.stat().st_size
            await asyncio.sleep((30 if low_memory else 12) / 1000 + size / (4_000_000 if low_memory else 15_000_000))
        await route.fulfill(path=path, headers={"access-control-allow-origin": "*"})
        if image:
            delivered.append(size)

    async def originals(route):
        path = urlsplit(route.request.url).path.split("/seven-emirates-game/", 1)[-1]
        version, key = path.split("/", 1)
        folder = {BOOK: args.book, LIBRARY: args.library}.get(version)
        if folder:
            await media(route, folder, key)
        else:
            await route.abort()

    async def motion(route):
        await media(route, args.motion, urlsplit(route.request.url).path.rsplit(args.motion.name + "/", 1)[-1])

    async def api(route):
        names = urlsplit(route.request.url).path.rsplit("/", 1)[-1].split(",")
        await route.fulfill(json=[{"result": {"data": {"json": None if n == "auth.me" else []}}} for n in names])

    await context.route("https://fonts.googleapis.com/**", lambda route: route.abort())
    await context.route("https://fonts.gstatic.com/**", lambda route: route.abort())
    await context.route(BASE + "**", originals)
    await context.route("**/api/trpc/**", api)
    if args.motion:
        await context.route("https://motion.example.invalid/**", motion)
    page = await context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    cdp = await context.new_cdp_session(page)
    await cdp.send("Emulation.setCPUThrottlingRate", {"rate": 3 if low_memory else 1})
    started = asyncio.get_running_loop().time()
    await page.goto(target.rstrip("/") + "/eco-journey?bookDiagnostics=1", wait_until="domcontentloaded")
    player = page.locator(".frame-book-player")
    await expect(player).to_have_attribute("data-frame-displayed", "0", timeout=20000)
    first_paint_ms = round((asyncio.get_running_loop().time() - started) * 1000, 1)
    if profile == "motion":
        await page.get_by_label("Book quality").select_option("motion")
        await expect(player).to_have_attribute("data-frame-profile", "motion", timeout=20000)
    elif args.motion and await page.get_by_label("Book quality").count():
        await page.get_by_label("Book quality").select_option("full")
        await expect(player).to_have_attribute("data-frame-profile", "full", timeout=20000)
    await page.wait_for_timeout(350)
    canvas = player.locator("canvas")
    await canvas.scroll_into_view_if_needed()
    box = await canvas.bounding_box()
    assert box
    slider = player.get_by_role("slider")
    await page.evaluate("""() => {
      const player = document.querySelector('.frame-book-player');
      window.perfTrial = { started: performance.now(), paints: 0, blanks: 0, pointerToExactMs: [], pointerDeliveryMs: [] };
      window.perfLatestPointer = null;
      player.querySelector('canvas').addEventListener('pointermove', event => {
        if (!event.buttons && event.pointerType !== 'touch') return;
        window.perfLatestPointer = event.timeStamp;
        window.perfTrial.pointerDeliveryMs.push(performance.now() - event.timeStamp);
      }, true);
      window.perfWatch = new MutationObserver(records => {
        for (const row of records) if (row.attributeName === 'data-frame-displayed') {
          if (player.dataset.frameDisplayed === '') window.perfTrial.blanks++;
          else {
            window.perfTrial.paints++;
            if (window.perfLatestPointer !== null && player.dataset.frameDisplayed === player.dataset.frameRequested) {
              window.perfTrial.pointerToExactMs.push(performance.now() - window.perfLatestPointer);
              window.perfLatestPointer = null;
            }
          }
        }
        if (getComputedStyle(player.querySelector('canvas')).visibility !== 'visible') window.perfTrial.blanks++;
      });
      window.perfWatch.observe(player, { subtree: true, attributes: true,
        attributeFilter: ['style', 'data-frame-displayed'] });
    }""")
    delivered.clear()
    boundaries = [args.library and json.loads((args.library / "manifest.json").read_text())["frameCount"] or 0]
    source = json.loads((args.book / "manifest.json").read_text())
    boundaries += [boundaries[0] + row["startInclusive"] for row in source["chapters"][1:]]

    async def seek(frame):
        await slider.evaluate("""(el, frame) => {
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,String(frame));
          el.dispatchEvent(new Event('input',{bubbles:true}));
        }""", frame)
        await expect(player).to_have_attribute("data-frame-displayed", str(frame), timeout=15000)

    # Traverse the library-to-book join and all six book chapter boundaries in both directions.
    for boundary in boundaries:
        if boundary:
            for frame in (boundary - 1, boundary, boundary + 1, boundary - 1):
                await seek(frame)
    await seek(boundaries[0] + 140)
    x, y = box["x"] + box["width"] * .7, box["y"] + box["height"] * .47
    await page.mouse.move(x, y)
    await page.mouse.down()
    for _ in range(4):
        for i in list(range(1, 19)) + list(range(17, -1, -1)):
            await page.mouse.move(x - i * box["width"] * .013, y)
            await asyncio.sleep(.013)
    await page.mouse.up()
    await expect(player).to_have_attribute("data-frame-displayed", str(boundaries[0] + 140), timeout=15000)
    await cdp.send("Emulation.setTouchEmulationEnabled", {"enabled": True})
    await cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x, "y": y}]})
    await cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x - box["width"] * .2, "y": y}]})
    await cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    await expect(player).to_have_attribute("data-frame-displayed", str(boundaries[0] + 188), timeout=15000)
    output = await page.evaluate("""() => {
      window.perfWatch.disconnect();
      return { ...window.perfTrial, elapsed: performance.now() - window.perfTrial.started,
        diagnostics: window.__sevenEmiratesDiagnostics.snapshot(), canvasClears: window.bookCanvasClears };
    }""")
    samples = output["diagnostics"]["samples"]
    since = output["started"]
    recent = lambda kind: [r for r in samples.get(kind, []) if r["recordedAt"] >= since]
    durations = lambda kind: distribution([r["duration"] for r in recent(kind)])
    assert not errors, errors
    assert output["blanks"] == 0 and output["canvasClears"] == 0, output
    values = {
        "target": target, "profile": profile, "emulatedMemoryGiB": 2 if low_memory else 8,
        "cpuThrottle": 3 if low_memory else 1, "firstValidPaintMs": first_paint_ms,
        "inputToExactDisplayMs": distribution([r["duration"] for r in recent("requestToDisplay") if r["exact"]]),
        "inputToAnyDisplayMs": durations("requestToDisplay"), "decodeMs": durations("decode"),
        "browserPointerToExactMs": distribution(output["pointerToExactMs"]),
        "pointerEventDeliveryMs": distribution(output["pointerDeliveryMs"]),
        "queueMs": durations("queueWait"), "fetchMs": durations("transfer"),
        "integrityMs": durations("sha256"), "drawMs": durations("draw"),
        "exactPaintsOverRequested": [sum(r["exact"] for r in recent("requestToDisplay")), len(recent("input"))],
        "peakDecodedMiB": round(max(r["decodedBytes"] for r in recent("scheduler")) / 2**20, 2),
        "jsHeapEndMiB": round((output["diagnostics"]["memory"] or {}).get("usedJSHeapSize", 0) / 2**20, 2),
        "blankAfterFirstPaint": output["blanks"], "paintedChanges": output["paints"],
        "scenarioElapsedS": round(output["elapsed"] / 1000, 2),
        "deliveredFrames": len(delivered), "deliveredMiB": round(sum(delivered) / 2**20, 2),
        "staleRequestsCancelled": len(recent("abortStale")),
        "assertions": "library join and six chapter boundaries in both directions; sustained mouse reversals; native touch"
    }
    if profile == "motion":
        await player.evaluate("(element) => window.profileCanvas = element.querySelector('canvas')")
        await page.get_by_label("Book quality").select_option("full")
        await expect(player).to_have_attribute("data-frame-profile", "full", timeout=20000)
        await expect(player).to_have_attribute("data-frame-displayed", str(boundaries[0] + 188))
        assert await player.evaluate("(element) => element.querySelector('canvas') === window.profileCanvas")
        values["sameCanvasAfterProfileSwitch"] = True
    await context.close()
    return values


async def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--book", type=Path, required=True)
    parser.add_argument("--library", type=Path, required=True)
    parser.add_argument("--motion", type=Path)
    parser.add_argument("--target", action="append", required=True, help="URL,full or URL,motion")
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(
            executable_path=os.environ.get("PLAYWRIGHT_CHROMIUM_EXECUTABLE", "/usr/bin/chromium"),
            args=["--no-sandbox", "--enable-precise-memory-info"],
        )
        with args.output.open("w") as report:
            for target in args.target:
                url, profile = target.rsplit(",", 1)
                for low in (False, True):
                    row = await benchmark(browser, args, url, profile, low)
                    print(json.dumps({"chromium": browser.version, **row}), file=report, flush=True)
        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())
