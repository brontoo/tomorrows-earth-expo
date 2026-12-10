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

    def repair(index):
        if not action.is_visible():
            page.keyboard.down('w')
            try:
                action.wait_for(state='visible', timeout=28000)
            except Exception:
                page.screenshot(path=str(output / f'failed-{index+1}.png'))
                print(f'Repair {index+1}:', errors, flush=True)
                raise
            finally:
                page.keyboard.up('w')
        expect(action).to_contain_text('Inspect station')
        page.keyboard.press('e')
        expect(action).not_to_contain_text('Inspect station')
        page.keyboard.press('e')
        expect(main).to_have_attribute('data-repairs', str(index + 1))

    if not args.partial_only:
        for i in range(12):
            repair(i)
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
    repair(0)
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
