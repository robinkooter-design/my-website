#!/usr/bin/env python3
"""
MAD MADRID ARTES DIGITALES - sets up the hidden city versions.

How it works:
  - The cities are listed in cities.json (in this same folder).
  - For every city this script makes a secret folder next to index.html
    (for example malaga-k3v9q2x7td/) with:
      * tiny loader pages (index.html, odyssey.html, ...). They hold NO
        content: they show the normal page from the main site and add
        the city's own items. So changes on the main site appear in
        every city automatically, without running this script again.
      * city.js: that city's own items (from cities.json).
  - A city without a "folder" gets a new random secret folder name,
    which is saved back into cities.json. Existing folder names are
    never changed, so links you already shared keep working.

Run it from Terminal ONLY after changing cities.json
(or after adding a completely new page to the main site):
  python3 ~/Documents/my-website/_cities-setup/build_cities.py

NEVER upload this _cities-setup folder: it contains the secret links.
"""

import json
import re
import secrets
import string
import sys
from pathlib import Path

SETUP = Path(__file__).resolve().parent
SITE = SETUP.parent
DATA = SETUP / "cities.json"

SHOWS = {  # page name -> (short name, full name)
    "tutankhamun": ("Tutankhamun", "Tutankhamun"),
    "pompeii":     ("Pompeii", "The Last Days of Pompeii"),
    "titanic":     ("Titanic", "The Legend of the Titanic"),
    "cleopatra":   ("Cleopatra", "Cleopatra"),
    "odyssey":     ("Odyssey", "The Odyssey"),
}
RESERVED = {"css", "js", "images", "_cities-setup", ".claude"}

LOADER_PAGE = """<!doctype html>
<!-- Hidden city version: this page has no content of its own. It shows the
     normal page of the main site plus this city's items (see city.js).
     Made by _cities-setup/build_cities.py - do not edit. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="referrer" content="no-referrer">
  <title>MAD MADRID ARTES DIGITALES</title>
  <script src="city.js"></script>
  <script src="../js/city-loader.js" defer></script>
</head>
<body></body>
</html>
"""


def fail(msg):
    print("\nSTOPPED: " + msg + "\n")
    sys.exit(1)


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def new_folder(name):
    chars = string.ascii_lowercase + string.digits
    return slug(name) + "-" + "".join(secrets.choice(chars) for _ in range(10))


def city_data(city):
    s = slug(city["name"])
    items = []
    for m in city.get("materials", []):
        short, full = SHOWS[m["show"]]
        items.append({
            "show": m["show"],
            "link": m["link"],
            "photo": m.get("photo") or "images/{}-{}-materials.jpg".format(s, m["show"]),
            "caption": m.get("caption") or "{} · {}".format(city["name"], full),
            "title": m.get("title") or "{} Materials".format(city["name"]),
            "subtitle": m.get("subtitle") or "{} · Click to open".format(short),
        })
    return {"name": city["name"], "slug": s, "materials": items}


def main():
    try:
        data = json.loads(DATA.read_text(encoding="utf-8"))
    except json.JSONDecodeError as err:
        fail("cities.json has a typo near line {} (check quotes, commas and brackets).".format(err.lineno))

    changed = False
    seen = set()
    for city in data.get("cities", []):
        if not city.get("name"):
            fail("every city needs a \"name\".")
        if not city.get("folder"):
            city["folder"] = new_folder(city["name"])
            changed = True
        folder = city["folder"]
        if folder in RESERVED or folder in seen or not re.fullmatch(r"[a-z0-9-]+", folder):
            fail("the folder name \"{}\" cannot be used.".format(folder))
        seen.add(folder)
        for m in city.get("materials", []):
            if m.get("show") not in SHOWS:
                fail("unknown show \"{}\" for {}. Use one of: {}.".format(
                    m.get("show"), city["name"], ", ".join(SHOWS)))
            if not m.get("link"):
                fail("a materials folder for {} has no \"link\".".format(city["name"]))

    if changed:
        DATA.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    pages = sorted(p.name for p in SITE.glob("*.html"))
    print()
    for city in data.get("cities", []):
        out = SITE / city["folder"]
        out.mkdir(exist_ok=True)
        for page in pages:
            (out / page).write_text(LOADER_PAGE, encoding="utf-8")
        (out / "city.js").write_text(
            "/* Made from _cities-setup/cities.json by build_cities.py - do not edit. */\n"
            "window.MAD_CITY = " + json.dumps(city_data(city), indent=2, ensure_ascii=False) + ";\n",
            encoding="utf-8")
        print("  {:<12} /{}/".format(city["name"], city["folder"]))
    print("\nDone. Remember: never upload the _cities-setup folder.\n")


if __name__ == "__main__":
    main()
