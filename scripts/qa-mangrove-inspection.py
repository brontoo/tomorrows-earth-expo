#!/usr/bin/env python3
"""Exercise the experimental grove and record browser-local inspection evidence."""
import argparse
import json
import re
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def test_inspection(browser, origin, output):
    url = origin.rstrip("/") + "/experiments/abu-dhabi-mangrove"
    contexts = []
    errors = []

    def setup(**options):
        context = browser.new_context(**options)
        contexts.append(context)

        def api(route):
            names = route.request.url.split("?")[0].split("/")[-1].split(",")
            result = [None if name == "auth.me" else [] for name in names]
            route.fulfill(json=[{"result": {"data": {"json": value}}} for value in result])

        context.route("**/api/trpc/**", api)
        context.route("https://fonts.googleapis.com/**", lambda route: route.abort())
        context.route("https://fonts.gstatic.com/**", lambda route: route.abort())
        page = context.new_page()
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda message: errors.append(message.text)
                if "Shader Error" in message.text else None)
        page.goto(url, wait_until="domcontentloaded")
        return page

    page = setup(viewport={"width": 1320, "height": 870}, device_scale_factor=1)
    expect(page.get_by_role("heading", name="Grey mangrove lab")).to_be_visible()
    expect(page.get_by_role("button", name="Inspect a tree")).to_be_enabled(timeout=25000)
    navigation_to_grove_ready_ms = round(page.evaluate("performance.now()"))
    page.locator(".lab-diagnostics summary").click()
    stats = {}

    def measure(label):
        page.get_by_role("button", name="Measure orbit").click()
        sample = page.get_by_test_id("field-sample")
        expect(sample).to_contain_text("FPS", timeout=25000)
        entries = {field: page.get_by_test_id(f"field-{field}").inner_text()
                   for field in ("triangles", "calls", "load", "bytes", "heap", "resources")}
        stats[label] = dict(entries, orbit=sample.inner_text())

    def capture(name):
        page.locator(".lab-view").screenshot(path=output / f"{name}.jpg", quality=89)

    measure("grove-12")
    capture("grove")
    page.get_by_label("Trees in grove").select_option("48")
    measure("grove-48")
    canvas = page.locator(".lab-canvas canvas")
    bounds = canvas.bounding_box()
    assert bounds is not None
    found = False
    for y in (0.34, 0.42, 0.29, 0.51):
        for x in (0.56, 0.62, 0.7, 0.42, 0.34, 0.27, 0.81):
            coords = {"x": int(x * bounds["width"]), "y": int(y * bounds["height"])}
            canvas.hover(position=coords)
            if page.locator(".lab-canvas").get_attribute("data-selectable") == "true":
                canvas.click(position=coords)
                found = True
                break
        if found:
            break
    assert found, "No grove tree was selectable on the canvas"
    expect(page.get_by_role("heading", name="Canopy")).to_be_visible()
    expect(page.get_by_test_id("field-triangles")).not_to_have_text(stats["grove-48"]["triangles"])
    measure("inspection-canopy")
    capture("canopy")
    for feature in ("Leaves", "Trunk", "Lateral roots", "Pneumatophores"):
        page.get_by_role("button", name=feature, exact=True).click()
        expect(page.get_by_role("heading", name=feature, exact=True)).to_be_visible()
        expect(page.get_by_role("link", name="Botanical source")).to_be_visible()
        if feature == "Leaves":
            page.wait_for_timeout(650)
            capture("leaves")
        if feature == "Lateral roots":
            expect(page.get_by_role("button", name="Cutaway")).to_have_attribute("aria-pressed", "true")
            page.wait_for_timeout(650)
            capture("cutaway")
    page.get_by_role("button", name="Cutaway").click()
    expect(page.get_by_role("button", name="Cutaway")).to_have_attribute("aria-pressed", "false")
    for label in ("Low", "Mid", "High"):
        page.get_by_role("button", name=label, exact=True).click()
        expect(page.get_by_role("button", name=label, exact=True)).to_have_attribute("aria-pressed", "true")
        if label != "Mid":
            page.wait_for_timeout(650)
            capture(f"tide-{label.lower()}")
    page.get_by_role("button", name="Lateral roots").click()
    page.wait_for_timeout(650)
    measure("inspection-cutaway-high")
    page.get_by_role("button", name="Rotate left").click()
    page.get_by_role("button", name="Zoom in").click()
    page.get_by_role("button", name="Reset scene").click()
    expect(page.get_by_test_id("field-mode")).to_have_text("12-tree GLB grove")
    expect(page.get_by_role("button", name="Low", exact=True)).to_have_attribute("aria-pressed", "true")
    page.get_by_role("button", name="Compare models").click()
    for source in ("existing", "procedural"):
        page.get_by_label("Model", exact=True).select_option(source)
        expect(page.get_by_test_id("triangles")).to_have_text(re.compile(r"^[1-9][0-9,]*$"), timeout=15000)
        for angle in ("Whole tree", "Branching"):
            page.get_by_role("button", name=angle, exact=True).click()
            capture(f"{source}-{angle.lower().replace(' ', '-')}")
    page = setup(viewport={"width": 390, "height": 844}, device_scale_factor=2,
                 is_mobile=True, has_touch=True, reduced_motion="reduce")
    page.get_by_role("button", name="Inspect a tree").tap(timeout=25000)
    page.get_by_role("button", name="Lateral roots").tap()
    expect(page.get_by_role("button", name="Cutaway")).to_have_attribute("aria-pressed", "true")
    page.get_by_role("button", name="High", exact=True).tap()
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    page.screenshot(path=output / "touch-cutaway.jpg", full_page=True, quality=88)
    for context in contexts:
        context.close()
    assert not errors, errors
    return {
        "chromium": browser.version,
        "renderer": "ANGLE SwiftShader software",
        "desktopViewport": [1320, 870],
        "navigationToGroveReadyMs": navigation_to_grove_ready_ms,
        "samples": stats,
        "touchAndReducedMotion": "passed",
        "canvasSelection": "passed",
        "runtimeErrors": errors,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", default="http://127.0.0.1:4298")
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--chromium", default="/usr/bin/chromium")
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.chromium, args=[
            "--no-sandbox", "--enable-unsafe-swiftshader", "--use-angle=swiftshader",
            "--enable-precise-memory-info",
        ])
        report = test_inspection(browser, args.url, args.output)
        browser.close()
    result = json.dumps(report, indent=2) + "\n"
    (args.output / "inspection-metrics.json").write_text(result)
    print(result)


if __name__ == "__main__":
    main()
