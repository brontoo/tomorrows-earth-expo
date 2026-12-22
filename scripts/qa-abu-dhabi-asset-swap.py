#!/usr/bin/env python3
"""Verify replacement assets and inspect the standalone forest against a built site."""
import argparse
import json
import os
import statistics
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--site', default='http://localhost:4298')
parser.add_argument('--output', default='/tmp/abu-dhabi-asset-swap-qa', type=Path)
args = parser.parse_args()
args.output.mkdir(parents=True, exist_ok=True)
prefix = '/worlds/abu-dhabi/'
old = {'mangrove-hero.glb', 'mangrove-low.glb', 'mangrove-far.glb',
       'roots-study.glb', 'wildlife/little-bird.glb'}
new = {'grey-mangrove-hero.glb', 'grey-mangrove-low.glb', 'grey-mangrove-far.glb',
       'grey-mangrove-roots.glb', 'wildlife/coastal-heron.glb'}
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROME_BIN'),
                                args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
    metrics = {}

    def load_page(throttle=1, mobile=False):
        context = browser.new_context(viewport={'width': 800 if mobile else 1152,
                                                'height': 600 if mobile else 720},
                                      has_touch=mobile, device_scale_factor=1)
        for name in old:
            res = context.request.get(args.site + prefix + name,
                                      headers={'Accept': 'application/octet-stream'})
            # Static hosts with an SPA fallback answer 200 with index.html for missing
            # files; the functional check is that no GLB payload is served.
            assert res.status == 404 or not res.headers.get('content-type', '').startswith('model/gltf-binary'), (name, res.status, res.headers.get('content-type'))
        page = context.new_page()
        cdp = context.new_cdp_session(page)
        cdp.send('Emulation.setCPUThrottlingRate', {'rate': throttle})
        if mobile:
            page.add_init_script("Object.defineProperty(navigator, 'deviceMemory', {get: () => 2});")
        else:
            # The sandbox reports one core, which makes the scene's constrained tier
            # skip on-demand hero and roots loads. Spoof a desktop core count so the
            # deferred-load wiring can be exercised.
            page.add_init_script("Object.defineProperty(navigator, 'hardwareConcurrency', {get: () => 8});")
        errors, assets = [], {}
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('console', lambda msg: errors.append(msg.text) if 'THREE.' in msg.text and 'Error' in msg.text else None)

        def record(response):
            path = urlparse(response.url).path
            if path.startswith(prefix) and path.endswith('.glb'):
                assert response.ok and response.headers.get('content-type', '').startswith('model/gltf-binary'), response.url
                assets[path[len(prefix):]] = int(response.headers.get('content-length', 0))

        page.on('response', record)
        page.route('**/api/trpc/**', lambda route: route.fulfill(json=[
            {'result': {'data': {'json': None if procedure == 'auth.me' else []}}}
            for procedure in urlparse(route.request.url).path.split('/api/trpc/')[-1].split(',')]))
        return context, page, errors, assets

    context, page, errors, assets = load_page()
    page.goto(args.site + '/eco-journey/abu-dhabi-world', wait_until='domcontentloaded')
    world = page.locator('.forest-world.is-ready')
    expect(world).to_be_visible(timeout=30000)
    assert 'grey-mangrove-hero.glb' not in assets and 'grey-mangrove-roots.glb' not in assets, assets
    page.get_by_role('button', name='Explore', exact=True).click()
    page.get_by_role('button', name='Inspect the grey mangrove', exact=True).click()
    page.wait_for_timeout(1200)
    page.screenshot(path=str(args.output / 'explore-canopy.png'))
    # The hero tier is gated on a healthy pixel ratio, which software rendering downgrades;
    # verify the baked hero GLB through the comparison lab instead.
    page.goto(args.site + '/experiments/abu-dhabi-mangrove', wait_until='domcontentloaded')
    page.get_by_role('button', name='Compare models', exact=True).click()
    page.locator('#lab-source').select_option('existing')
    with page.expect_response(lambda res: res.url.endswith('grey-mangrove-hero.glb') and res.ok, timeout=30000):
        page.locator('#lab-detail').select_option('hero')
    page.wait_for_timeout(1500)
    page.screenshot(path=str(args.output / 'explore-hero-tree.png'))
    page.goto(args.site + '/eco-journey/abu-dhabi-world', wait_until='domcontentloaded')
    expect(page.locator('.forest-world.is-ready')).to_be_visible(timeout=90000)
    page.get_by_role('button', name='Explore', exact=True).click()
    page.get_by_role('button', name='Watch the bird in flight', exact=True).click()
    page.wait_for_timeout(2400)
    page.screenshot(path=str(args.output / 'explore-heron.png'))
    page.get_by_label('Exploration area').select_option('roots')
    with page.expect_response(lambda res: res.url.endswith('grey-mangrove-roots.glb') and res.ok, timeout=30000):
        page.get_by_role('button', name='Reveal underground roots', exact=True).click()
    page.wait_for_timeout(1600)
    page.screenshot(path=str(args.output / 'explore-roots.png'))
    assert new <= set(assets), assets
    assert not errors, errors
    metrics['exploration_assets'] = assets
    context.close()

    for quality in ('balanced', 'reduced'):
        context, page, errors, assets = load_page(throttle=3, mobile=True)
        page.goto(args.site + '/eco-journey/abu-dhabi-world/mission', wait_until='domcontentloaded')
        page.get_by_role('combobox', name='Graphics').select_option(quality, timeout=30000)
        page.get_by_role('button', name='Start mission').click()
        page.wait_for_timeout(1000)
        # Canvas calls measure actual renders, rather than display animation frames between renders.
        frames = page.evaluate('''() => new Promise(resolve => {
          const canvas = document.querySelector('.forest-mission canvas');
          const gl = canvas.getContext('webgl2');
          const times = [], start = performance.now();
          const names = ['drawArrays','drawElements','drawElementsInstanced','drawArraysInstanced'];
          const originals = names.map(name => gl[name]);
          names.forEach((name, i) => { gl[name] = function(...args) {
            const now = performance.now();
            if (!times.length || now-times[times.length-1]>18) times.push(now);
            return originals[i].apply(this,args);
          }; });
          setTimeout(() => {
            names.forEach((name,i) => { gl[name]=originals[i]; });
            resolve({times, elapsed: performance.now()-start, pixels: canvas.width*canvas.height});
          }, 5200);
        })''')
        # The draw-call grouping is approximate if submission of a single frame takes >18 ms.
        d = [b-a for a,b in zip(frames['times'],frames['times'][1:])]
        assert d, frames
        metrics[f'mission_{quality}_software_proxy'] = {
            'medianDrawGroupIntervalMs': round(statistics.median(d), 1),
            'drawGroupsPerSecond': round(1000*len(d)/frames['elapsed'], 1),
            'canvasPixels': frames['pixels'], 'assets': assets,
            'harness': 'Software WebGL; 3x CPU throttle; 800x600 CSS viewport; advertised 2 GiB; early stationary combat-free mission only; not physical-device performance',
        }
        assert 'grey-mangrove-far.glb' in assets and 'mission/field-explorer.glb' in assets, assets
        assert ('grey-mangrove-low.glb' in assets) == (quality == 'balanced'), assets
        assert 'grey-mangrove-hero.glb' not in assets, assets
        assert not errors, errors
        page.screenshot(path=str(args.output / f'mission-{quality}-800x600.png'))
        context.close()
    (args.output / 'asset-swap-report.json').write_text(json.dumps(metrics, indent=2) + '\n')
    print(json.dumps(metrics, indent=2))
