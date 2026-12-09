#!/usr/bin/env python3
"""Verify gateway routes in the built browser app with isolated session fixtures."""
import argparse
import json
import re
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


def fixture_context(browser, args, role=None, viewport=(1440, 1000), reduced=False):
    context = browser.new_context(
        viewport={"width": viewport[0], "height": viewport[1]},
        reduced_motion="reduce" if reduced else "no-preference",
        has_touch=viewport[0] < 600,
    )
    if role:
        context.add_cookies([{"name": "gateway_test_session", "value": role, "url": args.app}])

    def api(route):
        request = route.request
        methods = urlsplit(request.url).path.rsplit("/", 1)[1].split(",")
        cookie = request.headers.get("cookie", "")
        active_role = next(
            (value for value in ("student", "teacher", "admin", "public")
             if f"gateway_test_session={value}" in cookie),
            None,
        )
        user = {"id": 7, "name": "Expo Tester", "email": "expo@example.test", "role": active_role}
        headers = {}
        payload = []
        for method in methods:
            if method in ("auth.loginWithEmail", "auth.registerUser"):
                headers["set-cookie"] = "gateway_test_session=student; Path=/; HttpOnly; SameSite=Lax"
                data = {"success": True, "user": {**user, "role": "student"}}
            elif method == "auth.me":
                data = user if active_role else None
            elif method == "admin.getExpoSchedule":
                assert active_role, "Expo made a protected request without a session"
                data = {"eventDate": "2099-05-20" if active_role == "teacher" else "2026-05-20",
                        "submissionDeadline": "2026-05-05"}
            elif method == "projects.getStats":
                data = {"totalProjects": 6, "totalStudents": 10}
            elif method == "categories.getAll":
                data = [{"id": 1, "slug": "clean-energy", "name": "Clean Energy",
                         "description": "Produce cleaner energy", "colorTheme": "green"}]
            elif method == "assignments.getMyAssignment":
                data = None
            else:
                data = []
            payload.append({"result": {"data": {"json": data}}})
        route.fulfill(json=payload, headers=headers)

    def frame(route):
        request_path = urlsplit(route.request.url).path
        suffix = request_path.split("/7e-1bc718ef5e77/", 1)[1]
        path = args.frames / suffix
        assert path.is_file(), str(path)
        route.fulfill(path=path, headers={"access-control-allow-origin": "*"})

    context.route("**/api/trpc/**", api)
    if args.frames:
        context.route("**/7e-1bc718ef5e77/**", frame)
    context.route("https://api.open-meteo.com/**", lambda route: route.fulfill(
        json={"current_weather": {"temperature": 25, "windspeed": 8, "weathercode": 0}},
        headers={"access-control-allow-origin": "*"},
    ))
    for host in ("fonts.googleapis.com", "fonts.gstatic.com"):
        context.route(f"https://{host}/**", lambda route: route.abort())
    return context


def gateway(page, app):
    page.goto(app)
    expect(page.get_by_role("heading", name="Shape the world you inherit.")).to_be_visible()
    expect(page.get_by_role("heading", name="Sustainability Projects")).to_be_visible()
    expect(page.get_by_role("heading", name="Gaming Experience")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")


def test_browser(browser, args):
    app = args.app.rstrip("/")
    guest = fixture_context(browser, args)
    page = guest.new_page()
    resources = []
    errors = []
    page.on("request", lambda request: resources.append(request.url))
    page.on("pageerror", lambda error: errors.append(str(error)))
    gateway(page, app)
    expect(page.get_by_role("link", name="Enter the Expo")).to_have_attribute("href", "/login?redirectTo=%2Fexpo")
    assert page.locator(".gateway-art img").evaluate_all("images => images.every(img => img.complete && img.naturalWidth > 0)")
    assert not any(re.search(r"(three\.module|GLTFLoader|FrameTravelBook|\.glb|mediapipe|supabase\.co/storage)", url) for url in resources)
    page.screenshot(path=args.output / "gateway-desktop.jpg", quality=89)

    page.get_by_role("link", name="Enter the Expo").click()
    expect(page).to_have_url(f"{app}/login?redirectTo=%2Fexpo")
    expect(page.get_by_text("Tomorrow’s Earth Expo", exact=True).first).to_be_visible()
    expect(page.locator(".entry-login-form")).to_have_css("opacity", "1")
    page.screenshot(path=args.output / "login.jpg", quality=89)
    page.get_by_label("Email address").fill("expo@example.test")
    page.get_by_label("Password", exact=True).fill("FixturePassword1")
    page.get_by_role("button", name="Sign in & continue").click()
    expect(page).to_have_url(f"{app}/expo")
    expect(page.get_by_role("heading", name="Tomorrow's Earth Expo")).to_be_visible()
    expect(page.get_by_text("Awaiting the next confirmed Expo date.")).to_be_visible()
    expect(page.get_by_role("heading", name="Sustainability project categories")).to_be_attached()
    for section in ("Environment & Sustainability News", "Wildlife Observations", "Our Mission", "Upcoming Environmental Days"):
        expect(page.get_by_text(section, exact=False).first).to_be_attached()
    page.screenshot(path=args.output / "expo.jpg", quality=89)
    expect(page.get_by_role("link", name="Submit a project", exact=True)).to_be_attached()
    page.get_by_role("link", name="All Experiences", exact=True).first.click()
    expect(page).to_have_url(f"{app}/")
    expect(page.get_by_role("link", name="Enter the Expo")).to_have_attribute("href", "/expo")
    page.get_by_role("link", name="Enter the Expo").click()
    expect(page).to_have_url(f"{app}/expo")
    for route in ("/project-submission", "/project-submission/1", "/category/1/subcategory/solar/submit"):
        page.goto(app + route)
        expect(page.get_by_role("heading", name="Submit Your Project")).to_be_visible()
    assert not errors, errors
    guest.close()

    outsider = fixture_context(browser, args, reduced=True)
    page = outsider.new_page()
    page.add_init_script('localStorage.setItem("mock-user", JSON.stringify({role:"admin",name:"Fake"}))')
    page.goto(app + "/expo")
    expect(page).to_have_url(f"{app}/login?redirectTo=%2Fexpo")
    page.goto(app + "/dashboard")
    expect(page).to_have_url(f"{app}/login?redirectTo=%2Fdashboard")
    gateway(page, app)
    page.get_by_role("link", name="Start Exploring").click()
    expect(page).to_have_url(f"{app}/eco-journey")
    book = page.locator('[data-book-engine="frames"]')
    expect(book).to_be_visible()
    if args.frames:
        expect(page.get_by_role("slider", name="Book frame")).to_be_visible(timeout=15000)
        expect(page.get_by_text("Frame 0 / 1672", exact=True)).to_be_visible()
        page.get_by_role("button", name="Dubai", exact=True).first.click()
        expect(page.get_by_role("button", name="Dubai", exact=True).first).to_have_attribute("aria-current", "page", timeout=15000)
    page.screenshot(path=args.output / "gaming.jpg", quality=89)
    page.get_by_role("link", name="All Experiences", exact=True).click()
    expect(page).to_have_url(f"{app}/")
    outsider.close()

    newcomer = fixture_context(browser, args)
    page = newcomer.new_page()
    page.goto(app + "/login?redirectTo=%2Fexpo")
    page.get_by_role("link", name="Create an account").click()
    expect(page).to_have_url(app + "/signup?redirectTo=%2Fexpo")
    page.get_by_placeholder("Full Name").fill("Expo Tester")
    page.get_by_placeholder("Email Address").fill("expo@example.test")
    page.get_by_placeholder("Password", exact=True).fill("FixturePassword1")
    page.get_by_placeholder("Confirm").fill("FixturePassword1")
    page.get_by_role("button", name="Create Account").click()
    expect(page).to_have_url(app + "/expo")
    newcomer.close()

    for role in ("admin", "teacher", "student", "public"):
        context = fixture_context(browser, args, role)
        page = context.new_page()
        gateway(page, app)
        page.goto(app + "/expo")
        expect(page.get_by_role("heading", name="Tomorrow's Earth Expo")).to_be_visible()
        if role == "teacher":
            expect(page.get_by_role("timer", name=re.compile("May 20, 2099"))).to_be_visible()
        if role != "public":
            page.goto(app + "/dashboard")
            expect(page).to_have_url(f"{app}/{role}/dashboard")
        context.close()

    for width, height in ((768, 1024), (390, 844), (320, 720)):
        context = fixture_context(browser, args, viewport=(width, height), reduced=True)
        page = context.new_page()
        gateway(page, app)
        page.keyboard.press("Tab")
        expect(page.get_by_role("link", name="Skip to experiences")).to_be_focused()
        page.keyboard.press("Enter")
        page.keyboard.press("Tab")
        expect(page.get_by_role("link", name="Enter the Expo")).to_be_focused()
        assert page.locator(".gateway-art img").first.evaluate("(img) => getComputedStyle(img).transitionDuration") == "0s"
        if width == 390:
            page.evaluate("document.activeElement.blur(); window.scrollTo(0, 0)")
            page.screenshot(path=args.output / "gateway-mobile.jpg", quality=89, full_page=True)
        context.close()

    print("Passed gateway, guest protection, cookie-backed login fixture, role redirects, project routes, game return, and responsive keyboard/reduced-motion checks.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--app", default="http://127.0.0.1:4298")
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--frames", type=Path, help="Directory containing the original manifest and frame packs")
    args = parser.parse_args()
    args.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
        try:
            test_browser(browser, args)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
