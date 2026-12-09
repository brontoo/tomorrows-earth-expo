"""Measure camera-mode interaction with generated Chromium video and synthetic hand samples.

Only installation into a disposable copy is supported. Run the release build in each
copy after installation. Pin the real Model B in application builds as usual.
"""
import argparse
import asyncio
import importlib.util
import json
from pathlib import Path

from playwright.async_api import async_playwright, expect


def load_metrics_helpers():
    spec = importlib.util.spec_from_file_location("book_performance", Path(__file__).with_name("qa-book-performance.py"))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def install_fixture(copy):
    if (copy / ".git").exists():
        raise ValueError("Use a disposable source export without .git")
    runtime = copy / "client/src/components/book/gestures/HandTrackingRuntime.ts"
    source = runtime.read_text()
    start = source.index("export async function createBookRecognizer")
    end = source.index("const dependencies", start)
    runtime.write_text(source[:start] + """
export async function createBookRecognizer(
  _modelId: GestureModelId = "current"
): Promise<Recognizer> {
  return {
    recognizeForVideo() {
      const fixture = window as Window & { bookCameraFixture?: HandSample };
      const end = performance.now() + 4;
      while (performance.now() < end) { /* simulate fixed inference CPU occupancy */ }
      return fixture.bookCameraFixture ?? {};
    },
    close() {},
  };
}

""" + source[end:])


async def run(browser, url, cadence, book, library):
    helpers = load_metrics_helpers()
    ctx = await browser.new_context(viewport={"width": 1280, "height": 900}, permissions=["camera"])
    delivered = {"bytes": 0}

    async def originals(route):
        version, key = route.request.url.split("/seven-emirates-game/", 1)[1].split("/", 1)
        directory = {helpers.BOOK: book, helpers.LIBRARY: library}.get(version)
        if not directory or not (directory / key).is_file():
            await route.abort()
            return
        path = directory / key
        if path.suffix == ".webp":
            await asyncio.sleep(.018 + path.stat().st_size / 12_000_000)
            delivered["bytes"] += path.stat().st_size
        await route.fulfill(path=path, headers={"access-control-allow-origin": "*"})

    async def api(route):
        await route.fulfill(json=[{"result": {"data": {"json": None}}}])

    await ctx.route(helpers.BASE + "**", originals)
    await ctx.route("**/api/trpc/**", api)
    await ctx.route("https://fonts.googleapis.com/**", lambda route: route.abort())
    page = await ctx.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    await page.goto(url.rstrip("/") + f"/eco-journey?bookDiagnostics=1&gestureCadence={cadence}", wait_until="domcontentloaded")
    player = page.locator(".frame-book-player")
    await expect(player).to_have_attribute("data-frame-displayed", "0", timeout=15000)
    camera = page.get_by_role("complementary", name="Optional hand controls")
    await expect(camera).to_have_attribute("data-camera-status", "off")
    await page.get_by_role("button", name="Enable Hand Controls").click()
    await expect(camera).to_have_attribute("data-camera-status", "active", timeout=15000)
    await page.wait_for_function("document.querySelector('.book-gesture-preview video').srcObject?.getVideoTracks()[0]?.readyState === 'live'")
    await page.evaluate("""() => {
      window.makePose = (kind, x, y = .27, pinch = false) => {
        const hand = Array.from({length:21}, () => ({x,y:.6,z:0}));
        hand[0].y=.91; hand[9].y=.65; hand[5].y=.67; hand[17].y=.69;
        hand[8]={x,y,z:0}; hand[4]={x:pinch ? x + .01 : x-.2,y:pinch ? y : .5,z:0};
        window.bookCameraFixture = {landmarks:[hand],gestures:[[{categoryName:kind,score:.99}]]};
      };
      window.cameraFixtureStart=performance.now();
    }""")
    await page.wait_for_timeout(700)
    await page.evaluate("""async () => {
      for (let i=0;i<88;i++) {
        const wave=(i%44)/44*2*Math.PI;
        makePose('Closed_Fist', .5+.27*Math.sin(wave));
        await new Promise(resolve=>setTimeout(resolve,55));
      }
    }""")
    await page.wait_for_function("""() => window.__sevenEmiratesDiagnostics.snapshot().samples.requestToDisplay
      .some(sample => sample.frame > 0 && sample.recordedAt >= window.cameraFixtureStart)""")
    await page.evaluate("makePose('Pointing_Up', .5)")
    pointer = page.locator(".book-gesture-pointer")
    await expect(pointer).to_be_visible()
    await page.evaluate("window.bookCameraFixture={}")
    await expect(pointer).to_have_count(0)
    data = await page.evaluate("""() => {
      const diagnostics = window.__sevenEmiratesDiagnostics.snapshot();
      return {durationMs: performance.now()-cameraFixtureStart, samples: diagnostics.samples,
        heap: diagnostics.memory?.usedJSHeapSize};
    }""")
    worker_probe = await page.evaluate("""async () => {
      if (!window.Worker || !window.OffscreenCanvas) return null;
      const bitmap = await createImageBitmap(document.querySelector('.book-gesture-preview video'));
      const script = new Blob([`
        self.onmessage = ({data}) => {
          const {bitmap} = data;
          try {
            importScripts(data.wasm);
            const surface = new OffscreenCanvas(bitmap.width, bitmap.height);
            surface.getContext('2d').drawImage(bitmap, 0, 0);
            self.postMessage({width:surface.width, height:surface.height, classicWasmLoader:true});
          } catch (error) {
            self.postMessage({error:String(error)});
          } finally { bitmap.close(); }
        };
      `], {type:'application/javascript'});
      const url = URL.createObjectURL(script);
      const worker = new Worker(url);
      try {
        return await new Promise(resolve => {
          const timeout = setTimeout(() => resolve({error:'Worker probe timed out'}), 5000);
          worker.onmessage = event => {clearTimeout(timeout); resolve(event.data);};
          worker.onerror = () => {clearTimeout(timeout); resolve({error:'Worker probe failed'});};
          worker.postMessage({bitmap, wasm:location.origin+'/mediapipe/wasm/vision_wasm_internal.js'}, [bitmap]);
        });
      } finally { worker.terminate(); URL.revokeObjectURL(url); }
    }""")
    await page.get_by_role("button", name="Disable Camera").click()
    await expect(camera).to_have_attribute("data-camera-status", "off")
    await page.wait_for_function("document.querySelector('.book-gesture-preview video').srcObject === null")
    assert not errors, errors
    samples = data["samples"]
    result = {
        "url": url, "intervalSettingMs": cadence, "fixture": "Chromium generated video; synthetic poses and 4 ms recognizer occupancy",
        "durationMs": round(data["durationMs"], 1),
        "inferenceMs": helpers.distribution([r["duration"] for r in samples["inference"]]),
        "observedInferenceIntervalMs": helpers.distribution([r["interval"] for r in samples["inference"] if r["interval"] is not None]),
        "gestureProcessingMs": helpers.distribution([r["duration"] for r in samples["gestureProcessing"]]),
        "gestureRequestToExactFrameMs": helpers.distribution([r["duration"] for r in samples["requestToDisplay"] if r["exact"]]),
        "jsHeapEndMiB": round(data["heap"] / 2**20, 2) if data["heap"] else None,
        "workerCapabilityProbe": worker_probe,
        "checks": "explicit camera opt-in; live generated video track; fist navigation; cursor on point; tracking loss hides cursor; shutdown removes stream",
    }
    await ctx.close()
    return result


async def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--install-fixture", type=Path)
    parser.add_argument("--target", action="append")
    parser.add_argument("--book", type=Path)
    parser.add_argument("--library", type=Path)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    if args.install_fixture:
        install_fixture(args.install_fixture)
        return

    async with async_playwright() as pw:
        browser = await pw.chromium.launch(executable_path="/usr/bin/chromium", args=[
            "--no-sandbox", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream",
            "--enable-precise-memory-info",
        ])
        with args.output.open("w") as report:
            for item in args.target:
                url, cadence = item.rsplit(",", 1)
                row = await run(browser, url, int(cadence), args.book, args.library)
                print(json.dumps({"chromium": browser.version, **row}), file=report, flush=True)
        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())
