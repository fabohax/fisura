#!/usr/bin/env python3
"""Check local links and image/script/style references in the static HTML pages."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]


class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = []
        self.ids = set()
        self.duplicate_ids = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        element_id = attrs.get("id")
        if element_id:
            if element_id in self.ids:
                self.duplicate_ids.add(element_id)
            self.ids.add(element_id)
        for key in ("href", "src"):
            value = attrs.get(key, "").strip()
            if value:
                self.paths.append((tag, key, value))


def resolve_reference(page, value):
    parsed = urlsplit(value)
    if parsed.scheme or parsed.netloc or value.startswith(("#", "//")):
        return None
    target = (page.parent / parsed.path).resolve()
    if target.is_file():
        return target
    if not target.suffix:
        for candidate in (target.with_suffix(".html"), target / "index.html"):
            if candidate.is_file():
                return candidate
    return target


def main():
    failures = []
    for page in sorted(ROOT.glob("*.html")):
        parser = References()
        parser.feed(page.read_text(encoding="utf-8"))
        for tag, key, value in parser.paths:
            target = resolve_reference(page, value)
            if target is not None and not target.is_file():
                failures.append(f"{page.relative_to(ROOT)}: missing {key} {value!r}")
        for element_id in sorted(parser.duplicate_ids):
            failures.append(f"{page.relative_to(ROOT)}: duplicate id {element_id!r}")

    if failures:
        print("Local reference check found issues:")
        print("\n".join(f"- {failure}" for failure in failures))
        return 1
    print("Local HTML references and IDs look consistent.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
