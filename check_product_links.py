"""Check the portfolio's product navigation before publishing."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.request import urlopen
import argparse


DEMO = "https://mmm-studio-demo.pages.dev/"
PAGES = ("index.html", "about.html", "projects.html", "experience.html",
         "contact.html", "products.html")


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_nav = False
        self.navigation = set()
        self.links = set()

    def handle_starttag(self, tag, attributes):
        attributes = dict(attributes)
        if tag == "nav":
            self.in_nav = True
        if tag == "a" and (href := attributes.get("href")):
            self.links.add(href)
            if self.in_nav:
                self.navigation.add(href)

    def handle_endtag(self, tag):
        if tag == "nav":
            self.in_nav = False


def check(root, live):
    for page in PAGES:
        if live:
            with urlopen(f"{live.rstrip('/')}/{page}", timeout=15) as response:
                content = response.read().decode("utf-8")
        else:
            content = (root / page).read_text(encoding="utf-8")
        document = Links()
        document.feed(content)
        missing = {"products.html", DEMO} - document.navigation
        if missing:
            raise SystemExit(f"{page}: missing navigation links {', '.join(sorted(missing))}")
        if page == "products.html" and not {"case-study-mmm.html", "contact.html"} <= document.links:
            raise SystemExit("The product page must link to the case study and feedback.")
    if live:
        with urlopen(DEMO, timeout=15) as response:
            if 'data-mode="demo"' not in response.read().decode("utf-8"):
                raise SystemExit("The public product link did not open the read-only demo.")
    print(f"Product navigation passed on {len(PAGES)} pages.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--live", help="Check a published portfolio URL and the public demo.")
    args = parser.parse_args()
    check(Path(__file__).resolve().parent, args.live)
