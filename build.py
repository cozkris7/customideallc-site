#!/usr/bin/env python3
"""Builds the site pages from src/ so every page shares the same head, header and footer.

    python3 build.py

Each file in src/pages/ starts with @key: value lines (title, description, nav, path),
then a blank line, then the page body. {{story}} inserts src/partials/story.html.
"""
import pathlib, re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"
SITE = "https://customideallc.com/"

def part(name):
    return (SRC / "partials" / name).read_text()

head, header, footer = part("head.html"), part("header.html"), part("footer.html")

for page in sorted((SRC / "pages").glob("*.html")):
    text = page.read_text()
    meta, body = text.split("\n\n", 1)
    m = dict(re.findall(r"^@(\w+):\s*(.*)$", meta, re.M))
    nav = m.get("nav", "")
    path = m.get("path", page.name)
    body = body.replace("{{story}}", part("story.html"))
    h = header.replace(f'data-nav="{nav}"', f'data-nav="{nav}" aria-current="page"')
    out = (head
           .replace("{{title}}", m["title"])
           .replace("{{description}}", m["description"])
           .replace("{{url}}", SITE + ("" if path == "index.html" else path))
           .replace("{{extra_head}}", part("preload.html") if nav == "home" else "")
           .replace("{{page}}", nav)
           + h + body + footer)
    (ROOT / page.name).write_text(out)
    print("built", page.name)
