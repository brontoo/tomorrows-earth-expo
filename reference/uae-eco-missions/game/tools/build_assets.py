"""
Mangrove Guardians - asset pipeline.
Reads the original Google Flow images from the ZIP, removes the white
backgrounds (edge flood-fill + soft de-matting), crops / splits sprite
sheets, and writes:
  game/assets/*.webp      (inspectable files)
  game/assets.js          (data-URI bundle so the game runs from file://)
Usage:  python game/tools/build_assets.py
"""
import base64, io, json, os, sys, zipfile
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ZIP = os.path.join(ROOT, "Dec 16 - 08_58.zip")
OUT_DIR = os.path.join(ROOT, "game", "assets")
OUT_JS = os.path.join(ROOT, "game", "assets.js")
EXTRA_DIR = os.path.join(ROOT, "game", "extra_sprites")
os.makedirs(OUT_DIR, exist_ok=True)


def load_zip():
    imgs = {}
    with zipfile.ZipFile(ZIP) as z:
        for n in z.namelist():
            if n.lower().endswith((".jpg", ".jpeg", ".png")):
                imgs[n] = Image.open(io.BytesIO(z.read(n))).convert("RGB")
    return imgs


def find(imgs, *keys):
    for n, im in imgs.items():
        if all(k.lower() in n.lower() for k in keys):
            return im
    raise KeyError(keys)


def cutout(im, white=232, soft=200, remove_inner_white=False):
    """Remove the white background connected to the image borders."""
    a = np.asarray(im).astype(np.float32)
    mn = a.min(axis=2)
    mx = a.max(axis=2)
    near_white = (mn > white) & ((mx - mn) < 22)
    lab, _ = ndimage.label(near_white)
    border = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    border = border[border > 0]
    bg = np.isin(lab, border)
    if remove_inner_white:
        # Also remove pure-white enclosed gaps (e.g. between paddle shaft, arms, and kayak)
        bg = bg | ((mn > 243) & ((mx - mn) < 11))
    # close tiny holes in background (jpeg noise)
    bg = ndimage.binary_opening(bg, iterations=1)
    fg = ~bg
    alpha = fg.astype(np.float32)
    # soft edge: pixels on the fg boundary get alpha from their darkness
    edge = fg & ~ndimage.binary_erosion(fg, iterations=2)
    darkness = np.clip((255.0 - mn) / (255.0 - soft), 0, 1)
    alpha[edge] = darkness[edge]
    alpha = ndimage.gaussian_filter(alpha, 0.6)
    alpha[bg & ~ndimage.binary_dilation(fg, iterations=1)] = 0
    # remove small speckles
    lab2, n2 = ndimage.label(alpha > 0.05)
    if n2 > 1:
        sizes = ndimage.sum(np.ones_like(alpha), lab2, range(1, n2 + 1))
        keep = np.zeros(n2 + 1, bool)
        keep[1:] = sizes > max(400, sizes.max() * 0.004)
        alpha[~keep[lab2]] = 0
    # de-matte white
    al = np.clip(alpha, 1e-3, 1)[..., None]
    rgb = (a - (1 - al) * 255.0) / al
    rgb = np.clip(rgb, 0, 255)
    rgba = np.dstack([rgb, alpha * 255]).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def crop(im, pad=8):
    bbox = im.getchannel("A").point(lambda v: 255 if v > 10 else 0).getbbox()
    if not bbox:
        return im
    l, t, r, b = bbox
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))


def split_columns(im, min_gap=12):
    """Split a horizontal sprite sheet at empty alpha columns."""
    al = np.asarray(im.getchannel("A")) > 10
    cols = al.any(axis=0)
    parts, start, gap = [], None, 0
    for x, c in enumerate(cols):
        if c:
            if start is None:
                start = x
            gap = 0
        elif start is not None:
            gap += 1
            if gap >= min_gap:
                parts.append((start, x - gap + 1))
                start, gap = None, 0
    if start is not None:
        parts.append((start, len(cols)))
    return [crop(im.crop((s, 0, e, im.height))) for s, e in parts if e - s > 40]


def split_components(im, min_frac=0.15):
    al = np.asarray(im.getchannel("A")) > 20
    al = ndimage.binary_dilation(al, iterations=3)
    lab, n = ndimage.label(al)
    objs = ndimage.find_objects(lab)
    sizes = ndimage.sum(al, lab, range(1, n + 1))
    out = []
    for i, sl in enumerate(objs):
        if sizes[i] < sizes.max() * min_frac:
            continue
        sub = np.asarray(im)[sl].copy()
        mask = lab[sl] == (i + 1)
        sub[..., 3] = sub[..., 3] * mask
        out.append((sl[1].start, crop(Image.fromarray(sub, "RGBA"))))
    out.sort(key=lambda t: t[0])
    return [o[1] for o in out]


def split_aligned_kayak(im, pad=8):
    """Split a 3-frame kayak sheet and pixel-lock all 3 frames on the yellow kayak hull."""
    frames = split_columns(im, min_gap=6)
    if len(frames) != 3:
        # Fallback: split into 3 equal thirds
        w = im.width // 3
        frames = [crop(im.crop((i * w, 0, (i + 1) * w, im.height))) for i in range(3)]
    for i, fr in enumerate(frames):
        # Remove any tiny stray island from an adjacent frame
        al = np.asarray(fr.getchannel("A")) > 15
        lb, nf = ndimage.label(al)
        if nf > 1:
            sz = ndimage.sum(al, lb, range(1, nf + 1))
            keep = np.zeros(nf + 1, bool)
            keep[1:] = sz > sz.max() * 0.02
            arr = np.asarray(fr).copy()
            arr[~keep[lb], 3] = 0
            frames[i] = crop(Image.fromarray(arr, "RGBA"))
    anchors = []
    for fr in frames:
        arr = np.asarray(fr)
        r, g, b, a = arr[..., 0], arr[..., 1], arr[..., 2], arr[..., 3]
        hull = (a > 120) & (r > 170) & (g > 120) & (b < 115) & ((r.astype(int) - b.astype(int)) > 60)
        ys, xs = np.where(hull)
        if len(xs) > 50:
            cx = float(np.median(xs))
            cy = float(np.percentile(ys, 92))
        else:
            cx, cy = fr.width / 2.0, fr.height * 0.8
        anchors.append((cx, cy))
    left_max = int(np.ceil(max(cx for cx, _ in anchors))) + pad
    right_max = int(np.ceil(max(fr.width - cx for fr, (cx, _) in zip(frames, anchors)))) + pad
    up_max = int(np.ceil(max(cy for _, cy in anchors))) + pad
    down_max = int(np.ceil(max(fr.height - cy for fr, (_, cy) in zip(frames, anchors)))) + pad
    W = left_max + right_max
    H = up_max + down_max
    aligned = []
    for fr, (cx, cy) in zip(frames, anchors):
        canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        canvas.paste(fr, (int(round(left_max - cx)), int(round(up_max - cy))), fr)
        aligned.append(canvas)
    # anchorY = fraction from bottom of canvas to hull waterline
    anchor_y = down_max / float(H)
    return aligned, anchor_y


def fit(im, max_h=None, max_w=None):
    w, h = im.size
    s = 1.0
    if max_h and h > max_h:
        s = min(s, max_h / h)
    if max_w and w * s > max_w:
        s = min(s, max_w / w)
    if s < 1:
        im = im.resize((max(1, int(w * s)), max(1, int(h * s))), Image.LANCZOS)
    im.info["orig"] = (w, h)
    return im


bundle = {}
meta = {}


def save(name, im, q=86, fmt="WEBP"):
    buf = io.BytesIO()
    if fmt == "JPEG":
        im.convert("RGB").save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        mime, ext = "image/jpeg", "jpg"
    else:
        im.save(buf, "WEBP", quality=q, method=6)
        mime, ext = "image/webp", "webp"
    data = buf.getvalue()
    with open(os.path.join(OUT_DIR, f"{name}.{ext}"), "wb") as f:
        f.write(data)
    bundle[name] = f"data:{mime};base64," + base64.b64encode(data).decode()
    ow, oh = im.info.get("orig", im.size)
    meta[name] = {"w": im.width, "h": im.height, "ow": ow, "oh": oh}
    if "anchorY" in im.info:
        meta[name]["ay"] = round(im.info["anchorY"], 4)
    print(f"  {name:18s} {im.width}x{im.height}  {len(data)//1024} KB")


def main():
    imgs = load_zip()
    print("Loaded", len(imgs), "images")

    # Backdrops
    save("skyline", fit(find(imgs, "skyline"), max_w=2400), q=84, fmt="JPEG")
    envs = [(n, im) for n, im in imgs.items() if "mangrove_forest" in n.lower()]
    for n, im in envs:
        key = "envHealthy" if "05e355f7" in n else "envWithered"
        save(key, fit(im, max_w=1920), q=80, fmt="JPEG")

    # Player poses
    save("kayak", fit(crop(cutout(find(imgs, "paddling"))), max_h=420))
    for view, fname in [("Side", "kayak_side_sheet.jpg"), ("Front", "kayak_front_sheet.jpg"), ("Back", "kayak_back_sheet.jpg")]:
        fpath = os.path.join(EXTRA_DIR, fname)
        if os.path.exists(fpath):
            raw = Image.open(fpath).convert("RGB")
            frames, ay = split_aligned_kayak(cutout(raw, remove_inner_white=True))
            print(f"  kayak{view} frames:", len(frames), f"anchorY={ay:.3f}")
            for i, fr in enumerate(frames):
                fr_fit = fit(fr, max_h=420)
                fr_fit.info["anchorY"] = ay
                save(f"kayak{view}{i}", fr_fit)
    save("idle", fit(crop(cutout(find(imgs, "idle"))), max_h=520))
    save("search", fit(crop(cutout(find(imgs, "searching"))), max_h=440))
    save("fix", fit(crop(cutout(find(imgs, "fixing"))), max_h=520))
    save("celebrate", fit(crop(cutout(find(imgs, "celebrating"))), max_h=560))
    walk = split_columns(cutout(find(imgs, "walking")))
    print("  walk frames:", len(walk))
    for i, fr in enumerate(walk[:3]):
        save(f"walk{i}", fit(fr, max_h=520))
    for view, fname in [("Front", "walk_front_sheet.jpg"), ("Back", "walk_back_sheet.jpg")]:
        fpath = os.path.join(EXTRA_DIR, fname)
        if os.path.exists(fpath):
            raw = Image.open(fpath).convert("RGB")
            frames = split_columns(cutout(raw), min_gap=8)
            print(f"  walk{view} frames:", len(frames))
            for i, fr in enumerate(frames[:3]):
                save(f"walk{view}{i}", fit(fr, max_h=520))

    # Tools sheet
    tools = split_columns(cutout(find(imgs, "tools")))
    print("  tools:", len(tools))
    for name, im in zip(["wrench", "cutter", "net", "sapling"], tools):
        save(name, fit(im, max_h=300))

    # Props
    save("stationRepaired", fit(crop(cutout(find(imgs, "268c57f5"))), max_h=520))
    save("stationBroken", fit(crop(cutout(find(imgs, "df87796e"))), max_h=520))
    save("turtleFree", fit(crop(cutout(find(imgs, "9c5cebd6"))), max_w=520))
    save("turtleTrapped", fit(crop(cutout(find(imgs, "da20e393"))), max_w=520))
    save("plastic", fit(crop(cutout(find(imgs, "plastic"))), max_w=560))

    # Wildlife
    save("flamingo", fit(crop(cutout(find(imgs, "flamingo"))), max_h=420))
    save("heron", fit(crop(cutout(find(imgs, "heron"))), max_h=420))
    save("ray", fit(crop(cutout(find(imgs, "eagle_ray"))), max_w=520))
    fish = split_components(cutout(find(imgs, "fish")))
    print("  fish:", len(fish))
    for i, f in enumerate(fish[:4]):
        save(f"fish{i}", fit(f, max_w=200))

    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("/* Auto-generated by tools/build_assets.py - do not edit */\n")
        f.write("window.GAME_ASSET_META = " + json.dumps(meta) + ";\n")
        f.write("window.GAME_ASSETS = " + json.dumps(bundle) + ";\n")
    print("Wrote", OUT_JS, os.path.getsize(OUT_JS) // 1024, "KB")


if __name__ == "__main__":
    main()
