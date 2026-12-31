"""Check local references with exact casing, including on Windows."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
files = {p.relative_to(ROOT).as_posix() for p in ROOT.rglob("*") if p.is_file()}


class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name == "id":
                self.ids.add(value)
            elif name in ("href", "src"):
                self.links.append(value)


pages = {}
for path in sorted(files):
    if path.endswith(".html"):
        pages[path] = References()
        pages[path].feed((ROOT / path).read_text(encoding="utf-8"))

errors = []
for path, page in pages.items():
    for link in page.links:
        url = urlsplit(urljoin("/" + path, link))
        if url.scheme or url.netloc:
            continue
        target = url.path.lstrip("/") or "index.html"
        if target not in files or (
            url.fragment and target in pages and url.fragment not in pages[target].ids
        ):
            errors.append(f"{path} -> {link}")

if errors:
    raise SystemExit("\n".join(errors))
print(f"Local links passed on {len(pages)} pages.")
