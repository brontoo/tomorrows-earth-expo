"""Play the built mission with real browser inputs. Requires Python Playwright and Chromium."""
import argparse
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument('--site', default='http://localhost:4298')
parser.add_argument('--output', default='/tmp/hidden-forest-qa')
parser.add_argument('--width', type=int, default=1152)
parser.add_argument('--height', type=int, default=648)
parser.add_argument('--quality', choices=['balanced', 'reduced'], default='balanced')
parser.add_argument('--partial-only', action='store_true')
args = parser.parse_args()
output = Path(args.output)
output.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME_BIN'),
                                args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
    page = browser.new_page(viewport={'width': args.width, 'height': args.height})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda message: errors.append(message.text)
            if 'THREE.' in message.text and 'Error' in message.text else None)
    page.route('**/api/trpc/**', lambda route: route.fulfill(
        content_type='application/json', body=json.dumps([{'result': {'data': {'json': None}}}])))
    page.goto(args.site + '/eco-journey/abu-dhabi-world/mission', wait_until='domcontentloaded')
    main = page.locator('.forest-mission')
    expect(page.get_by_test_id('forest-timer')).to_contain_text('5:00', timeout=30000)
    start = page.get_by_role('button', name='Start mission')
    expect(start).to_be_enabled()
    page.get_by_role('combobox', name='Graphics').select_option('reduced' if args.partial_only else args.quality)
    start.click()
    expect(page.get_by_role('progressbar')).to_have_attribute('value', '12')
    page.wait_for_timeout(1700)
    page.screenshot(path=str(output / 'start.png'))
    action = page.get_by_test_id('forest-interact')

    kayak = page.get_by_test_id('forest-kayak')

    # Station banks alternate in pairs (west, west, east, east, ...), so the
    # kayak crossing is only part of the route before stations 3, 5, 7, 9, 11.
    def repair(index, cross):
        if not action.is_visible():
            page.keyboard.down('w')
            try:
                crossed = False
                for _ in range(160):
                    if action.is_visible():
                        break
                    if cross and kayak.is_visible() and kayak.is_enabled():
                        label = kayak.inner_text()
                        if 'Beach' in label:
                            page.keyboard.up('w')
                            page.keyboard.press('e')
                            page.wait_for_timeout(200)
                            page.keyboard.down('w')
                            crossed = True
                            page.wait_for_timeout(1400)
                        elif 'Board' in label and not crossed:
                            page.keyboard.up('w')
                            page.keyboard.press('e')
                            page.wait_for_timeout(200)
                            page.keyboard.down('w')
                    page.wait_for_timeout(450)
                else:
                    page.screenshot(path=str(output / f'failed-{index+1}.png'))
                    print(f'Repair {index+1}:', errors, flush=True)
                    raise TimeoutError(f'station {index+1} unreachable')
            finally:
                page.keyboard.up('w')
        expect(action).to_contain_text('Inspect station')
        if index in (0, 6, 9):
            page.screenshot(path=str(output / f'near-{index+1}.png'))
        page.keyboard.press('e')
        expect(action).not_to_contain_text('Inspect station')
        page.keyboard.press('e')
        expect(main).to_have_attribute('data-repairs', str(index + 1))
        if index in (0, 6, 9):
            page.wait_for_timeout(1700)
            page.screenshot(path=str(output / f'fixed-{index+1}.png'))

    if not args.partial_only:
        for i in range(12):
            repair(i, cross=i in (2, 4, 6, 8, 10))
            print(f'Repaired {i+1}/12', flush=True)
            if i in (3, 7):
                page.wait_for_timeout(1350)
                page.screenshot(path=str(output / f'mid-{i+1}.png'))
        expect(main).to_have_attribute('data-phase', 'restored')
        page.get_by_role('button', name='View the creek').click(timeout=10000)
        expect(page.get_by_role('progressbar')).to_have_attribute('value', '100')
        page.screenshot(path=str(output / 'restored.png'))
        assert not errors, errors
        print('Passed: 12 station pairs, progress stages and time-lapse. No JavaScript or Three.js errors.')
        browser.close()
        raise SystemExit(0)

    # Start the Reduced run on the live clock; mock time only once paused.
    repair(0, False)
    page.keyboard.press('Escape')
    expect(main).to_have_attribute('data-phase', 'paused')
    page.clock.install()
    clock = page.get_by_test_id('forest-timer').inner_text()
    page.clock.fast_forward(18000)
    assert page.get_by_test_id('forest-timer').inner_text() == clock
    page.get_by_role('button', name='Resume mission').press('Enter')
    page.clock.fast_forward(300100)
    expect(main).to_have_attribute('data-phase', 'expired')
    expect(main).to_have_attribute('data-repairs', '1')
    page.get_by_role('button', name='View the creek').press('Enter')
    expect(page.get_by_text('Partial recovery', exact=True)).to_be_visible()
    expect(page.get_by_role('progressbar')).to_have_attribute('value', '19')
    page.screenshot(path=str(output / 'expired.png'))
    assert not errors, errors
    print('Passed: Reduced graphics, pause and partial expiry. No JavaScript or Three.js errors.')
