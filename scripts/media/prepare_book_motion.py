"""Build a separate, content-addressed WebP profile from verified source releases."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path, PurePosixPath
import re
import shutil
import tempfile

from PIL import Image


def read_release(root, output, executor, size, quality):
    manifest_bytes = (root / "manifest.json").read_bytes()
    source = json.loads(manifest_bytes)
    records = source["frames"]
    version = source["mediaVersion"]
    if not re.fullmatch(r"[a-z0-9][a-z0-9.-]{1,100}", version):
        raise ValueError("Invalid source release name")
    if (source["width"], source["height"]) != (1920, 1080) or len(records) != source["frameCount"]:
        raise ValueError("Expected a complete 1920x1080 source release")

    def convert(item):
        index, record = item
        key = PurePosixPath(record["url"])
        if record["index"] != index or key.is_absolute() or ".." in key.parts:
            raise ValueError(f"Invalid source frame {index}")
        src = (root / key).resolve()
        if not src.is_relative_to(root) or src.suffix != ".webp":
            raise ValueError(f"Invalid source path {key}")
        data = src.read_bytes()
        if len(data) != record["byteLength"] or sha256(data).hexdigest() != record["sha256"]:
            raise ValueError(f"Source integrity check failed for {key}")
        destination = output / version / key
        destination.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(BytesIO(data)) as image:
            if image.size != (1920, 1080) or image.format != "WEBP":
                raise ValueError(f"Unexpected source dimensions or format for {key}")
            image.convert("RGB").resize(size, Image.Resampling.LANCZOS).save(
                destination, "WEBP", quality=quality, method=4
            )
        result = destination.read_bytes()
        with Image.open(BytesIO(result)) as image:
            if image.size != size or image.format != "WEBP":
                raise ValueError(f"Unexpected output for {key}")
            image.load()
        return {
            "index": index,
            "url": destination.relative_to(output).as_posix(),
            "width": size[0],
            "height": size[1],
            "byteLength": len(result),
            "sha256": sha256(result).hexdigest(),
        }

    return {
        "sourceVersion": version,
        "sourceManifestSha256": sha256(manifest_bytes).hexdigest(),
        "frames": list(executor.map(convert, enumerate(records))),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--book", type=Path, required=True)
    parser.add_argument("--library", type=Path)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--workers", type=int, default=6)
    parser.add_argument("--height", type=int, choices=[540, 720], default=720)
    args = parser.parse_args()
    size = (args.height * 16 // 9, args.height)
    quality = 62 if args.height == 540 else 80
    args.output.mkdir(parents=True, exist_ok=True)
    temporary = Path(tempfile.mkdtemp(prefix=".motion-", dir=args.output))
    try:
        with ThreadPoolExecutor(max_workers=args.workers) as executor:
            releases = {"book": read_release(args.book.resolve(), temporary, executor, size, quality)}
            if args.library:
                releases["library"] = read_release(args.library.resolve(), temporary, executor, size, quality)
        manifest = {"schemaVersion": 1, "profile": f"motion-{args.height}p", "width": size[0], "height": size[1],
                    "releases": releases}
        payload = (json.dumps(manifest, separators=(",", ":")) + "\n").encode()
        digest = sha256(payload).hexdigest()
        (temporary / "manifest.json").write_bytes(payload)
        destination = args.output / f"motion-{digest[:16]}"
        temporary.rename(destination)
        print(json.dumps({"directory": str(destination), "manifestSha256": digest,
                          "frames": {name: len(media["frames"]) for name, media in releases.items()},
                          "encodedBytes": {name: sum(frame["byteLength"] for frame in media["frames"])
                                           for name, media in releases.items()}}, indent=2))
    finally:
        if temporary.is_dir():
            shutil.rmtree(temporary)


if __name__ == "__main__":
    main()
