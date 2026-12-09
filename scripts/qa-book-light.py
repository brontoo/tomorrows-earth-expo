"""Verify the default bundled motion release without contacting the Full HD host."""
import argparse
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--app", default="http://127.0.0.1:4315")
parser.add_argument("--book", type=Path, required=True)
parser.add_argument("--library", type=Path, required=True)
args = parser.parse_args()
roots = {"7e-1bc718ef5e77": args.book, "library-83e47f63f8ba623f": args.library}

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    for viewport in ({"width": 1440, "height": 1000}, {"width": 390, "height": 844}):
        context = browser.new_context(viewport=viewport, has_touch=viewport["width"] == 390)
        page = context.new_page()
        errors, remote, motion = [], [], []
        full_allowed = False
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda response: motion.append(response.status)
                if "/book-motion/" in response.url and response.url.endswith(".webp") else None)

        def cdn(route):
            path = urlsplit(route.request.url).path
            remote.append(path)
            if not full_allowed:
                route.abort()
                return
            version, key = path.split("/seven-emirates-game/", 1)[1].split("/", 1)
            route.fulfill(path=roots[version] / key, headers={"access-control-allow-origin": "*"})

        def api(route):
            count = len(urlsplit(route.request.url).path.rsplit("/", 1)[1].split(","))
            route.fulfill(json=[{"result": {"data": {"json": None}}}] * count)

        context.route("https://*.supabase.co/storage/**", cdn)
        context.route("**/api/trpc/**", api)
        context.route("https://fonts.googleapis.com/**", lambda route: route.abort())
        page.goto(args.app + "/eco-journey?bookDiagnostics=1", wait_until="domcontentloaded")
        player = page.locator(".frame-book-player")
        expect(player).to_have_attribute("data-frame-profile", "motion", timeout=15000)
        expect(player).to_have_attribute("data-frame-displayed", "0")
        quality = page.get_by_label("Book quality")
        expect(quality).to_have_value("motion")
        expect(quality.locator("option:checked")).to_have_text("Motion (540p)")
        expect(page.get_by_role("button", name="Fujairah", exact=True)).to_be_enabled()
        canvas = player.locator("canvas")
        canvas.press("ArrowRight")
        expect(player).to_have_attribute("data-frame-displayed", "1")
        page.get_by_role("button", name="Fujairah", exact=True).click()
        expect(page.get_by_role("heading", name="Fujairah", exact=True)).to_be_visible()
        chosen_frame = player.get_attribute("data-frame-displayed")
        assert not remote, remote
        assert motion and all(status in (200, 304) for status in motion), motion
        dimensions = page.evaluate("""() =>
            [...new Set(window.__sevenEmiratesDiagnostics.snapshot().samples.decode.map(
                ({width, height}) => width + 'x' + height
            ))]""")
        assert dimensions == ["960x540"], dimensions
        canvas.evaluate("canvas => window.savedBookCanvas = canvas")
        full_allowed = True
        quality.select_option("full")
        expect(player).to_have_attribute("data-frame-profile", "full", timeout=15000)
        expect(player).to_have_attribute("data-frame-displayed", chosen_frame)
        assert canvas.evaluate("canvas => canvas === window.savedBookCanvas")
        assert any(key.endswith(".webp") for key in remote)
        quality.select_option("motion")
        expect(player).to_have_attribute("data-frame-profile", "motion", timeout=15000)
        expect(player).to_have_attribute("data-frame-displayed", chosen_frame)
        assert not errors, errors
        context.close()
    browser.close()

print("Passed desktop and mobile: bundled 540p startup with the Full HD host blocked, keyboard and chapter navigation, and both quality switches on the same canvas.")
