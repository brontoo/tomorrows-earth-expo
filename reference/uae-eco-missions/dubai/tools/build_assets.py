"""
Energy Smart Check: Dubai - Asset Preprocessing Pipeline
Reads all 22 images from Dec 18 - 08_47.zip (leaving the ZIP untouched),
performs strict outer-border edge-connected white background removal with
soft edge de-matting, slices 3-frame sprite sheets, aligns foot baselines,
verifies building cutaway alignment, and outputs:
  dubai/assets/*.webp   (optimized transparent/opaque WebP sprites)
  dubai/assets.js       (data-URI bundle for instant file:// & HTTP loading)

Usage: python dubai/tools/build_assets.py
"""
import base64
import io
import json
import os
import zipfile
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ZIP_PATH = os.path.join(ROOT, "Dec 18 - 08_47.zip")
OUT_DIR = os.path.join(ROOT, "dubai", "assets")
OUT_JS = os.path.join(ROOT, "dubai", "assets.js")
os.makedirs(OUT_DIR, exist_ok=True)


def load_zip():
    imgs = {}
    with zipfile.ZipFile(ZIP_PATH, "r") as zf:
        for name in zf.namelist():
            if name.lower().endswith((".jpg", ".jpeg", ".png")):
                imgs[name] = Image.open(io.BytesIO(zf.read(name))).convert("RGB")
    return imgs


def find_by_suffix(imgs, suffix):
    for name, im in imgs.items():
        if name.lower().endswith(suffix.lower()):
            return name, im
    raise KeyError(f"Asset with suffix {suffix} not found in ZIP")


def edge_flood_cutout(im, white_thresh=238, chroma_thresh=18, soft_floor=205):
    """
    Remove ONLY outer-border-connected near-white background pixels.
    Interior warm-ivory walls, pale sand-cream kandura, glass panes, and
    highlights remain 100% opaque and untouched.
    """
    arr = np.asarray(im, dtype=np.float32)
    mn = arr.min(axis=2)
    mx = arr.max(axis=2)
    near_white = (mn > white_thresh) & ((mx - mn) < chroma_thresh)

    # Label connected components of near-white and keep ONLY those touching image borders
    labeled, _ = ndimage.label(near_white)
    border_labels = np.unique(np.concatenate([
        labeled[0, :],
        labeled[-1, :],
        labeled[:, 0],
        labeled[:, -1],
    ]))
    border_labels = border_labels[border_labels > 0]
    bg = np.isin(labeled, border_labels)

    # Clean single-pixel JPEG speckles in the background mask
    bg = ndimage.binary_opening(bg, iterations=1)
    fg = ~bg

    alpha = fg.astype(np.float32)

    # Soft anti-aliased edge feathering strictly along the outer foreground boundary
    edge = fg & ~ndimage.binary_erosion(fg, iterations=2)
    darkness = np.clip((255.0 - mn) / max(1.0, 255.0 - soft_floor), 0.0, 1.0)
    alpha[edge] = np.minimum(alpha[edge], darkness[edge])
    alpha = ndimage.gaussian_filter(alpha, sigma=0.55)
    alpha[bg & ~ndimage.binary_dilation(fg, iterations=1)] = 0.0

    # Remove tiny isolated stray speckles outside main silhouette
    lab2, n2 = ndimage.label(alpha > 0.06)
    if n2 > 1:
        sizes = ndimage.sum(np.ones_like(alpha), lab2, range(1, n2 + 1))
        keep = np.zeros(n2 + 1, dtype=bool)
        keep[1:] = sizes > max(250, sizes.max() * 0.0025)
        alpha[~keep[lab2]] = 0.0

    # Color de-matting against pure white to eliminate white edge halos
    al = np.clip(alpha, 1e-3, 1.0)[..., None]
    rgb = (arr - (1.0 - al) * 255.0) / al
    rgb = np.clip(rgb, 0.0, 255.0)

    rgba = np.dstack([rgb, np.clip(alpha * 255.0, 0.0, 255.0)]).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def alpha_bbox(im, thresh=14):
    return im.getchannel("A").point(lambda v: 255 if v > thresh else 0).getbbox()


def crop_tight(im, pad=6, keep_main_only=False):
    if keep_main_only:
        arr = np.asarray(im).copy()
        al = arr[..., 3] > 6
        lab, n = ndimage.label(ndimage.binary_dilation(al, iterations=3))
        if n > 1:
            sizes = ndimage.sum(al, lab, range(1, n + 1))
            keep = np.zeros(n + 1, dtype=bool)
            keep[1:] = sizes >= sizes.max() * 0.08
            arr[~keep[lab], 3] = 0
            im = Image.fromarray(arr, "RGBA")
    bbox = alpha_bbox(im)
    if not bbox:
        return im
    l, t, r, b = bbox
    return im.crop((
        max(0, l - pad),
        max(0, t - pad),
        min(im.width, r + pad),
        min(im.height, b + pad),
    ))


def split_horizontal_sheet(im, expected=3, min_gap=18):
    """Split a horizontal multi-frame sprite sheet using empty alpha column gaps."""
    al = np.asarray(im.getchannel("A")) > 16
    cols = al.any(axis=0)
    parts = []
    start = None
    gap = 0
    for x, active in enumerate(cols):
        if active:
            if start is None:
                start = x
            gap = 0
        elif start is not None:
            gap += 1
            if gap >= min_gap:
                parts.append((start, x - gap + 1))
                start = None
                gap = 0
    if start is not None:
        parts.append((start, len(cols)))

    parts = [(s, e) for s, e in parts if (e - s) > 80]
    if len(parts) != expected:
        # Fallback: split into equal horizontal bands
        w = im.width // expected
        parts = [(i * w, (i + 1) * w) for i in range(expected)]

    frames = []
    for s, e in parts:
        sub = im.crop((s, 0, e, im.height))
        frames.append(crop_tight(sub, pad=6))
    return frames


def normalize_sprite_to_baseline(im, scale_factor, canvas_w=None, canvas_h=None, bottom_pad=4):
    """
    Scale a sprite by a consistent scale_factor and anchor its feet cleanly
    to bottom_pad above the bottom edge of the output frame.
    """
    nw = max(1, int(round(im.width * scale_factor)))
    nh = max(1, int(round(im.height * scale_factor)))
    resized = im.resize((nw, nh), Image.Resampling.LANCZOS)

    cw = canvas_w if canvas_w is not None else nw + 8
    ch = canvas_h if canvas_h is not None else nh + bottom_pad + 4
    out = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    x = (cw - nw) // 2
    y = ch - bottom_pad - nh
    out.paste(resized, (x, max(0, y)), resized)
    return out


def normalize_sheet_frames(frames, target_h, bottom_pad=4):
    """
    Normalize a 3-frame animation sheet so every frame shares the EXACT same
    canvas dimensions, consistent character height, and aligned foot baseline.
    """
    # Use median height of the frames so a slightly bent knee doesn't cause vertical pop
    ref_h = float(np.median([f.height for f in frames]))
    scale = target_h / max(1.0, ref_h)
    scaled = [
        f.resize((max(1, int(round(f.width * scale))), max(1, int(round(f.height * scale)))), Image.Resampling.LANCZOS)
        for f in frames
    ]
    cw = max(f.width for f in scaled) + 8
    ch = max(f.height for f in scaled) + bottom_pad + 6
    aligned = []
    for f in scaled:
        canvas = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        x = (cw - f.width) // 2
        y = ch - bottom_pad - f.height
        canvas.paste(f, (x, y), f)
        aligned.append(canvas)
    return aligned


def save_webp(key, im, quality=88, lossless=False):
    path = os.path.join(OUT_DIR, f"{key}.webp")
    im.save(path, "WEBP", quality=quality, lossless=lossless, method=5)
    return path


def main():
    imgs = load_zip()
    print(f"Loaded {len(imgs)} images from {os.path.basename(ZIP_PATH)}")

    manifest = {}
    saved_paths = {}

    # ------------------------------------------------------------------
    # 1. BUILDING CUTAWAYS (Waste Mode & Smart Efficiency Mode)
    # ------------------------------------------------------------------
    n_smart, im_smart_raw = find_by_suffix(imgs, "_c4fd576a.jpg")
    n_waste, im_waste_raw = find_by_suffix(imgs, "_73ad3a67.jpg")

    waste_rgba = edge_flood_cutout(im_waste_raw, white_thresh=240, chroma_thresh=16, soft_floor=208)
    smart_rgba = edge_flood_cutout(im_smart_raw, white_thresh=240, chroma_thresh=16, soft_floor=208)

    bw = alpha_bbox(waste_rgba)
    bs = alpha_bbox(smart_rgba)
    print(f"Building waste bbox: {bw} | smart bbox: {bs}")

    # Compute union bounding box so both building cutaways are 100% pixel-aligned
    ub = (
        max(0, min(bw[0], bs[0]) - 6),
        max(0, min(bw[1], bs[1]) - 6),
        min(waste_rgba.width, max(bw[2], bs[2]) + 6),
        min(waste_rgba.height, max(bw[3], bs[3]) + 6),
    )
    waste_crop = waste_rgba.crop(ub)
    smart_crop = smart_rgba.crop(ub)

    # Resize cleanly to 1600px wide for fast school-laptop rendering
    b_w = 1600
    b_h = int(round(waste_crop.height * (b_w / waste_crop.width)))
    waste_final = waste_crop.resize((b_w, b_h), Image.Resampling.LANCZOS)
    smart_final = smart_crop.resize((b_w, b_h), Image.Resampling.LANCZOS)

    saved_paths["buildingWaste"] = save_webp("buildingWaste", waste_final, quality=90)
    saved_paths["buildingSmart"] = save_webp("buildingSmart", smart_final, quality=90)
    print(f"Saved aligned building cutaways: {b_w}x{b_h}")

    # ------------------------------------------------------------------
    # 2. DUBAI SKYLINE & FOREGROUND STREET
    # ------------------------------------------------------------------
    n_sky, im_sky_raw = find_by_suffix(imgs, "_a50adb45.jpg")
    sky_w = 1600
    sky_h = int(round(im_sky_raw.height * (sky_w / im_sky_raw.width)))
    sky_final = im_sky_raw.resize((sky_w, sky_h), Image.Resampling.LANCZOS)
    saved_paths["skyline"] = save_webp("skyline", sky_final, quality=88)

    n_street, im_street_raw = find_by_suffix(imgs, "_55d75613.jpg")
    street_rgba = edge_flood_cutout(im_street_raw, white_thresh=238, chroma_thresh=18, soft_floor=200)
    street_crop = crop_tight(street_rgba, pad=2)
    st_w = 1600
    st_h = int(round(street_crop.height * (st_w / street_crop.width)))
    street_final = street_crop.resize((st_w, st_h), Image.Resampling.LANCZOS)
    saved_paths["street"] = save_webp("street", street_final, quality=88)
    print(f"Saved skyline ({sky_w}x{sky_h}) and street ({st_w}x{st_h})")

    # ------------------------------------------------------------------
    # 3. VEHICLES (EV Sedan & Dubai Hybrid Taxi)
    # ------------------------------------------------------------------
    for key, suffix in [("carEv", "_86fa08b5.jpg"), ("carTaxi", "_dbeee377.jpg")]:
        _, raw = find_by_suffix(imgs, suffix)
        cut = crop_tight(edge_flood_cutout(raw, white_thresh=238, chroma_thresh=18, soft_floor=200), pad=4)
        tw = 420
        th = int(round(cut.height * (tw / cut.width)))
        saved_paths[key] = save_webp(key, cut.resize((tw, th), Image.Resampling.LANCZOS), quality=88)
        print(f"Saved {key}: {tw}x{th}")

    # ------------------------------------------------------------------
    # 4. PLAYER CHARACTER (13 poses/sheets, baseline & scale normalized)
    # ------------------------------------------------------------------
    PLAYER_TARGET_H = 320  # Standing reference height in pixels

    # First measure idle raw height as our canonical character scale
    _, raw_idle = find_by_suffix(imgs, "_8e194f38.jpg")
    cut_idle = crop_tight(edge_flood_cutout(raw_idle, white_thresh=238, chroma_thresh=18, soft_floor=205), pad=4)
    idle_raw_h = cut_idle.height
    canonical_scale = PLAYER_TARGET_H / float(idle_raw_h)
    print(f"Player idle raw height: {idle_raw_h}px -> canonical scale: {canonical_scale:.4f}")

    # Single-pose player sprites
    # For poses with raised arms (adjust_wall, celebrate) or crouching (crouch_check),
    # we preserve true body proportion relative to idle!
    single_poses = [
        ("idle", "_8e194f38.jpg", "standing"),
        ("scanTablet", "_169028e8.jpg", "standing"),
        ("adjustWall", "_e0fe70ea.jpg", "raised_arm"),
        ("crouchCheck", "_f388028c.jpg", "crouch"),
        ("takeNotes", "_178c2797.jpg", "standing"),
        ("peekRoom", "_dde464e2.jpg", "standing"),
        ("alertStop", "_673ede59.jpg", "standing"),
        ("celebrate", "_6a1f3db9.jpg", "raised_arm"),
    ]

    for key, suffix, mode in single_poses:
        _, raw = find_by_suffix(imgs, suffix)
        cut = crop_tight(
            edge_flood_cutout(raw, white_thresh=238, chroma_thresh=18, soft_floor=205),
            pad=4,
            keep_main_only=(key != "crouchCheck"),
        )
        if mode == "standing":
            sc = PLAYER_TARGET_H / float(cut.height)
        elif mode == "raised_arm":
            # Raised hand adds ~6-10% above head; blend canonical scale with height
            sc = (PLAYER_TARGET_H * 1.04) / float(cut.height)
        elif mode == "crouch":
            # Crouching auditor is ~72% of standing height
            sc = (PLAYER_TARGET_H * 0.72) / float(cut.height)
        norm = normalize_sprite_to_baseline(cut, sc, bottom_pad=4)
        saved_paths[key] = save_webp(key, norm, quality=88)
        print(f"Saved player pose {key}: raw={cut.width}x{cut.height} -> out={norm.width}x{norm.height}")

    # 3-frame player animation sheets
    player_sheets = [
        ("walk", "_bf4ec245.jpg"),
        ("run", "_5024f4de.jpg"),
        ("stairsUp", "_d750b794.jpg"),
        ("stairsDown", "_1c013c92.jpg"),
        ("turn", "_804b8157.jpg"),
    ]
    for prefix, suffix in player_sheets:
        _, raw = find_by_suffix(imgs, suffix)
        cut = edge_flood_cutout(raw, white_thresh=238, chroma_thresh=18, soft_floor=205)
        frames = split_horizontal_sheet(cut, expected=3, min_gap=18)
        aligned = normalize_sheet_frames(frames, target_h=PLAYER_TARGET_H, bottom_pad=4)
        for i, fr in enumerate(aligned):
            key = f"{prefix}{i}"
            saved_paths[key] = save_webp(key, fr, quality=88)
        print(f"Saved player sheet {prefix}[0..{len(aligned)-1}]: {aligned[0].width}x{aligned[0].height}")

    # ------------------------------------------------------------------
    # 5. SIDEWALK PEDESTRIANS (3-frame sheets, conservative threshold for kandura!)
    # ------------------------------------------------------------------
    PED_TARGET_H = 260
    ped_sheets = [
        ("pedSuit", "_d18c0c3e.jpg", 238, 18),
        ("pedWoman", "_14b5b56f.jpg", 238, 18),
        # Extra-conservative threshold for pale warm-sand kandura so fabric stays 100% solid
        ("pedKandura", "_9e876e0c.jpg", 244, 12),
    ]
    for prefix, suffix, w_th, c_th in ped_sheets:
        _, raw = find_by_suffix(imgs, suffix)
        cut = edge_flood_cutout(raw, white_thresh=w_th, chroma_thresh=c_th, soft_floor=210)
        frames = split_horizontal_sheet(cut, expected=3, min_gap=18)
        aligned = normalize_sheet_frames(frames, target_h=PED_TARGET_H, bottom_pad=4)
        for i, fr in enumerate(aligned):
            key = f"{prefix}{i}"
            saved_paths[key] = save_webp(key, fr, quality=86)
        print(f"Saved pedestrian sheet {prefix}[0..{len(aligned)-1}]: {aligned[0].width}x{aligned[0].height}")

    # ------------------------------------------------------------------
    # 6. BUNDLE INTO dubai/assets.js (Data URIs for file:// & HTTP)
    # ------------------------------------------------------------------
    bundle = {}
    for key, path in saved_paths.items():
        with open(path, "rb") as f:
            b64 = base64.b64encode(f.read()).decode("ascii")
        bundle[key] = f"data:image/webp;base64,{b64}"

    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("// Auto-generated by dubai/tools/build_assets.py\n")
        f.write("window.DUBAI_ASSETS = ")
        json.dump(bundle, f)
        f.write(";\n")

    size_kb = os.path.getsize(OUT_JS) / 1024.0
    print(f"\nSUCCESS: Wrote {len(saved_paths)} WebP assets to dubai/assets/ and bundled dubai/assets.js ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
