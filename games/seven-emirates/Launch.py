"""Optional alternative when the browser blocks opening Start.html directly."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import webbrowser

root = Path(__file__).resolve().parent
with ThreadingHTTPServer(("127.0.0.1", 8742), partial(SimpleHTTPRequestHandler, directory=str(root))) as server:
    url = "http://127.0.0.1:8742/Start.html"
    print("Open", url, "in a browser. Press Ctrl+C here to close the local server.", flush=True)
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
