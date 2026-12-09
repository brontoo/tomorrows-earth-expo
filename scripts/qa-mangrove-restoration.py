#!/usr/bin/env python3
"""Exercise physical controls and capture repeatable software-rendered scene metrics."""
import argparse
import json
import re
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def set_fixtures(context):
    def api(route):
        names = route.request.url.split("?")[0].split("/")[-1].split(",")
        route.fulfill(json=[{"result": {"data": {"json": None if n == "auth.me" else []}}} for n in names])
    context.route("**/api/trpc/**", api)
    for host in ("fonts.googleapis.com", "fonts.gstatic.com"):
        context.route(f"https://{host}/**", lambda route: route.abort())


def coordinates(page):
    loc = page.locator(".restore-player-dot")
    expect(loc).to_be_visible()
    style = loc.get_attribute("style")
    x, z = re.findall(r"([\d.]+)%", style)
    return float(x) * .26 - 13, float(z) * .36 - 23


def approach(page, goal, limit=20):
    for _ in range(limit):
        x, z = coordinates(page)
        dx, dz = goal[0] - x, goal[1] - z
        if abs(dx) < .9 and abs(dz) < .85:
            return
        key = ("d" if dx > 0 else "a") if abs(dx) > abs(dz) else ("s" if dz > 0 else "w")
        page.keyboard.down(key)
        page.wait_for_timeout(max(180,min(470, max(abs(dx), abs(dz)) * 180)))
        page.keyboard.up(key)
        page.wait_for_timeout(135)
    raise AssertionError(f"Cannot approach {goal}; at {coordinates(page)}")


def run(browser, args):
    url = args.app.rstrip("/") + "/experiments/abu-dhabi-restoration"
    errors = []
    result = {}

    for quality in ("balanced", "reduced"):
        context = browser.new_context(viewport={"width": 1280, "height": 800}, device_scale_factor=1)
        set_fixtures(context)
        page = context.new_page()
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda msg: errors.append(msg.text) if "Shader Error" in msg.text else None)
        page.goto(url, wait_until="domcontentloaded")
        expect(page.get_by_role("heading", name="Operation Restore", exact=True)).to_be_visible(timeout=25000)
        page.get_by_label("Graphics quality").select_option(quality)
        expect(page.get_by_test_id("timer")).to_contain_text("30:00")
        page.get_by_role("button", name="Start mission").click()
        expect(page.get_by_role("heading", name="Collect equipment from the locker")).to_be_visible()
        page.locator(".restore-performance summary").click()
        expect(page.get_by_test_id("restore-graphics")).to_contain_text("FPS",timeout=15000)
        page.wait_for_timeout(2850)
        result[quality] = page.get_by_test_id("restore-graphics").inner_text()
        result[f"{quality}SceneSubmission"] = page.locator(".restore-performance p").nth(1).inner_text()
        page.locator(".restore-performance summary").click()
        page.screenshot(path=args.output / f"world-{quality}.jpg", quality=88)
        if quality == "balanced":
            context.close()
            continue
        approach(page,(-7.1,10.1))
        expect(page.get_by_role("button", name="E Equipment locker")).to_be_enabled()
        page.keyboard.press("e")
        expect(page.get_by_label("Selected tool")).to_have_value("gloves")
        approach(page,(-6,3.3))
        expect(page.get_by_role("button", name="E Discarded plastic bottle")).to_be_visible()
        page.keyboard.press("e")
        expect(page.get_by_text("Waste 1/3", exact=False)).to_be_visible()
        approach(page,(-5.2,7))
        page.get_by_role("button", name="E Waste sorting cart").click()
        expect(page.get_by_role("dialog", name="Waste sorting cart")).to_be_visible()
        page.get_by_role("button", name="metal", exact=True).click()
        expect(page.get_by_role("status").filter(has_text="Wrong waste stream")).to_be_visible()
        page.get_by_role("button", name="plastic", exact=True).click()
        page.get_by_role("button", name="Dispatch cart (1)").click()
        expect(page.get_by_role("status").filter(has_text="Sorted waste cart dispatched")).to_be_visible()
        page.screenshot(path=args.output / "sorting.jpg", quality=88)
        page.get_by_role("button", name="Close panel").click()
        page.get_by_role("button", name="Pause", exact=True).click()
        expect(page.get_by_role("heading", name="Mission paused")).to_be_visible()
        paused = page.get_by_test_id("timer").locator("b").inner_text()
        page.wait_for_timeout(1250)
        expect(page.get_by_test_id("timer").locator("b")).to_have_text(paused)
        page.get_by_role("button", name="Resume", exact=True).click()
        expect(page.get_by_role("heading", name="Collect the baseline water sample")).to_be_visible()
        approach(page,(-4.3,1.25))
        approach(page,(4.3,1.25),30)
        page.get_by_label("Selected tool").select_option("kit")
        page.get_by_role("button",name="Show touch controls").focus()
        approach(page,(5.1,7.7))
        expect(page.get_by_role("button", name="E Stormwater outfall")).to_be_visible()
        page.keyboard.press("e")
        expect(page.get_by_text("Runoff source confirmed.",exact=False)).to_be_visible()
        approach(page,(4.6,-4.45),35)
        expect(page.get_by_role("button", name="E Estuary sampling station")).to_be_visible()
        page.keyboard.press("e")
        expect(page.get_by_text("Baseline sample logged.",exact=False)).to_be_visible()
        approach(page,(7.3,2.6),35)
        page.get_by_label("Selected tool").select_option("wrench")
        page.get_by_role("button", name="E Runoff treatment pad").click()
        expect(page.get_by_role("dialog",name="Runoff treatment pad")).to_be_visible()
        page.get_by_role("button",name="Place component").click()
        expect(page.get_by_role("button",name="Cell 2, Sediment chamber")).to_be_visible()
        page.get_by_role("button",name="Test flow").click()
        expect(page.get_by_role("status").filter(has_text="No valid flow")).to_be_visible()
        page.get_by_role("button",name="Cell 3",exact=True).click()
        page.get_by_label("Component type",exact=True).select_option("elbow")
        page.get_by_role("button",name="Place component").click()
        page.get_by_role("button",name="Cell 7",exact=True).click()
        page.get_by_label("Component type",exact=True).select_option("filter")
        page.get_by_role("button",name="Rotate clockwise").click()
        page.get_by_role("button",name="Place component").click()
        page.get_by_role("button",name="Cell 11",exact=True).click()
        page.get_by_label("Component type",exact=True).select_option("elbow-left")
        page.get_by_role("button",name="Place component").click()
        page.get_by_role("button",name="Test flow").click()
        expect(page.get_by_role("button",name="Treatment running")).to_be_disabled()
        page.screenshot(path=args.output / "treatment.jpg", quality=88)
        page.get_by_role("button",name="Close panel").click()
        page.get_by_label("Selected tool").select_option("radio")
        page.get_by_role("button",name="Show touch controls").focus()
        approach(page,(5.25,-8.6),35)
        expect(page.get_by_role("button",name="E Entangled coastal bird")).to_be_visible()
        page.get_by_role("button",name="E Entangled coastal bird").click()
        page.get_by_role("button",name="Set an exclusion buffer").click()
        page.get_by_role("button",name="Report by radio").click()
        expect(page.get_by_text("Response team notified.",exact=False)).to_be_visible()
        page.screenshot(path=args.output / "wildlife.jpg", quality=88)
        page.get_by_role("button",name="Close panel").click()
        approach(page,(4.3,-18.55),40)
        approach(page,(-4.35,-18.55),40)
        approach(page,(-4.25,-10.0),40)
        page.get_by_label("Selected tool").select_option("wrench")
        expect(page.get_by_role("button",name="E Blocked tidal inlet")).to_be_visible()
        page.get_by_role("button",name="E Blocked tidal inlet").click()
        expect(page.get_by_text("The obstruction is clear.",exact=False)).to_be_visible()
        approach(page,(-8.7,-14.55),30)
        page.get_by_role("button",name="E Native seedling nursery").click()
        page.get_by_role("button",name="Load one native seedling").click()
        expect(page.get_by_text("Carried 1/2",exact=False)).to_be_visible()
        page.get_by_role("button",name="Close panel").click()
        approach(page,(-5.2,-13.45),24)
        page.get_by_label("Selected tool").select_option("kit")
        page.get_by_role("button",name="E Eroded planting plot A").click()
        page.get_by_role("button",name="Survey elevation and sediment").click()
        expect(page.get_by_text("Field stage: surveyed",exact=True)).to_be_visible()
        page.get_by_role("button",name="Close panel").click()
        page.get_by_label("Selected tool").select_option("spade")
        page.get_by_role("button",name="E Eroded planting plot A").click()
        page.get_by_role("button",name="Prepare with spade").click()
        page.get_by_role("button",name="Plant seedling").click()
        page.get_by_role("button",name="Mark protection buffer").click()
        expect(page.get_by_text("Field stage: protected",exact=True)).to_be_visible()
        page.screenshot(path=args.output / "planting.jpg", quality=88)
        page.get_by_role("button",name="Close panel").click()
        page.get_by_label("Selected tool").select_option("kit")
        page.get_by_role("button",name="E Eroded planting plot A").click()
        page.get_by_role("button",name="Monitor seedling").click()
        expect(page.get_by_text("Field stage: monitored",exact=True)).to_be_visible()
        page.get_by_role("button",name="Close panel").click()
        box=page.locator(".restore-canvas canvas").bounding_box()
        assert box is not None
        x,y=box["x"]+box["width"]*.52,box["y"]+box["height"]*.48
        page.mouse.move(x,y)
        page.mouse.down()
        page.mouse.move(x+65,y+12,steps=5)
        page.mouse.up()
        page.mouse.wheel(0,135)
        # A time-expired browser report without changing the application clock.
        page.clock.install()
        page.clock.fast_forward(31*60_000)
        expect(page.get_by_role("heading",name="Time expired — restoration report")).to_be_visible(timeout=12000)
        page.get_by_role("button",name="3 years").click()
        expect(page.get_by_text("Illustrative habitat index",exact=False)).to_be_visible()
        page.screenshot(path=args.output / "report.jpg", quality=88)
        page.get_by_role("button",name="Restart mission").click()
        expect(page.get_by_test_id("timer")).to_contain_text("30:00")
        context.close()

    context=browser.new_context(viewport={"width":390,"height":844}, device_scale_factor=1,
                                is_mobile=True, has_touch=True, reduced_motion="reduce")
    set_fixtures(context)
    page=context.new_page()
    page.goto(url, wait_until="domcontentloaded")
    expect(page.get_by_label("Reduce motion")).to_be_checked(timeout=20000)
    page.get_by_role("button",name="Start mission").tap()
    expect(page.get_by_role("button",name="Move left",exact=True)).to_be_visible()
    move=page.get_by_role("button",name="Move left",exact=True)
    start=coordinates(page)
    bounds=move.bounding_box()
    assert bounds is not None
    touch=context.new_cdp_session(page)
    touch.send("Input.dispatchTouchEvent", {"type":"touchStart","touchPoints":[
        {"x":bounds["x"]+bounds["width"]/2,"y":bounds["y"]+bounds["height"]/2}
    ]})
    page.wait_for_timeout(1050)
    touch.send("Input.dispatchTouchEvent", {"type":"touchEnd","touchPoints":[]})
    assert coordinates(page)[0] < start[0], "Touch movement did not move the officer"
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    page.screenshot(path=args.output / "touch.jpg", quality=88)
    context.close()
    assert not errors, errors
    return {"browser":browser.version,"viewport":[1280,800],"graphics":result,
            "checks":"physical movement, collection, sorting, pause, pipe placement and validation, professional response, planting, monitoring, camera input, expiry and touch",
            "renderer":"ANGLE SwiftShader software","runtimeErrors":errors}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--app",default="http://127.0.0.1:4298")
    parser.add_argument("--output",type=Path,required=True)
    args=parser.parse_args()
    args.output.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as playwright:
        browser=playwright.chromium.launch(executable_path="/usr/bin/chromium",args=[
            "--no-sandbox","--enable-unsafe-swiftshader","--use-angle=swiftshader",
            "--enable-precise-memory-info"])
        result=run(browser,args)
        browser.close()
    (args.output/"browser-report.json").write_text(json.dumps(result,indent=2)+"\n")
    print(json.dumps(result,indent=2))


if __name__=="__main__":
    main()
