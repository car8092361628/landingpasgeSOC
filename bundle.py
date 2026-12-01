#!/usr/bin/env python3
"""Genera wind-soc-landing.html: un solo archivo con el CSS y el JS integrados.

Uso:
    python3 bundle.py

Lee index.html, css/landing.css y js/landing.js, y escribe
wind-soc-landing.html junto a ellos. El resultado se abre con doble
clic o se puede subir a cualquier alojamiento estático.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "wind-soc-landing.html"

LINK = '<link rel="stylesheet" href="css/landing.css">'
SCRIPT = '<script src="js/landing.js" defer></script>'


def main() -> int:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "css" / "landing.css").read_text(encoding="utf-8")
    js = (ROOT / "js" / "landing.js").read_text(encoding="utf-8")

    for tag in (LINK, SCRIPT):
        if html.count(tag) != 1:
            print("Se esperaba exactamente una vez en index.html: " + tag, file=sys.stderr)
            return 1

    html = html.replace(LINK, "<style>\n" + css.replace("</style", "<\\/style") + "\n</style>")
    html = html.replace(SCRIPT + "\n", "").replace(SCRIPT, "")

    inline = "<script>\n" + js.replace("</script", "<\\/script") + "\n</script>\n"
    head, sep, tail = html.rpartition("</body>")
    if not sep:
        print("index.html no tiene </body>", file=sys.stderr)
        return 1
    OUT.write_text(head + inline + sep + tail, encoding="utf-8")

    print("Generado %s (%.1f KB)" % (OUT.name, OUT.stat().st_size / 1024))
    return 0


if __name__ == "__main__":
    sys.exit(main())
