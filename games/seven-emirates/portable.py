"""Create a local atlas folder from seven existing standalone mission exports."""
import json
from pathlib import Path
from shutil import copyfile
from subprocess import run
from sys import executable, argv

if len(argv) != 9:
    raise SystemExit("Usage: python3 portable.py OUTPUT_DIR ABU_DHABI DUBAI SHARJAH AJMAN UAQ RAK FUJAIRAH")
out = Path(argv[1])
games = [Path(arg) for arg in argv[2:]]
if not all(f.is_file() for f in games):
    raise SystemExit("Supply seven standalone HTML files, in mission order.")
(out / "games").mkdir(parents=True, exist_ok=True)
page = out / "Start.html"
run([executable, "build.py", str(page)], check=True)
page.write_text(page.read_text(encoding="utf-8").replace("<html lang=", "<html data-offline lang=", 1), encoding="utf-8")
for i, game in enumerate(games):
    payload = json.dumps(game.read_text(encoding="utf-8"), ensure_ascii=False)
    (out / "games" / f"{i}.js").write_text(f"window.atlasGame{i}={payload};\n", encoding="utf-8")
copyfile("portable.txt", out / "Read me.txt")
copyfile("Launch.py", out / "Launch.py")
