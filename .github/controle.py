"""Controle van de website bij elke push (19/12/2026): dode links, de sitemap en de taalversies.
Een pagina met <meta name="robots" content="noindex"> is een verborgen pagina: ze mag niet in de sitemap staan en
een openbare pagina mag er niet naar linken. Gebruik: python3 .github/controle.py (vanuit de map van de website)."""
import os
import re
import sys
from html.parser import HTMLParser
from urllib.parse import unquote, urlparse

OVERSLAAN = ("mailto:", "tel:", "#", "data:", "javascript:", "taalkaart:", "intent:", "itms")


class Pagina(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.talen, self.robots = [], [], ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta" and a.get("name") == "robots":
            self.robots = a.get("content", "")
        if tag == "link" and a.get("rel") == "alternate" and a.get("hreflang"):
            self.talen.append(a.get("href", ""))
            return
        for k in ("href", "src", "poster"):
            if a.get(k) and not (tag == "link" and a.get("rel") == "canonical"):
                self.links.append(a[k])


def pad_van(url, vanaf=""):
    u = urlparse(url)
    if u.scheme in ("http", "https") and u.netloc not in ("taalkaart.be", "www.taalkaart.be"):
        return None  # een andere website
    p = unquote(u.path)
    doel = p.lstrip("/") if (u.netloc or p.startswith("/")) else os.path.normpath(os.path.join(os.path.dirname(vanaf), p))
    if doel in ("", "."):
        doel = "index.html"
    if doel.endswith("/") or os.path.isdir(doel):
        doel = os.path.join(doel, "index.html")
    return os.path.normpath(doel)


def main():
    paginas = {}
    for map_, mappen, bestanden in os.walk("."):
        mappen[:] = [m for m in mappen if not m.startswith(".")]
        for n in bestanden:
            if not n.endswith(".html"):
                continue
            pad = os.path.normpath(os.path.join(map_, n))
            tekst = open(pad, encoding="utf-8").read()
            if "/_expo/" in tekst:  # de webversie van de app: gebouwd, niet met de hand
                continue
            p = Pagina()
            p.feed(tekst)
            paginas[pad] = p
    fout = []
    # De aanmeldpagina voor leraren hoort niet in Google (noindex), maar de pagina Leraren mag ernaar linken
    # zodra Jules de accounts opent (branch leraren-open, 28/12/2026).
    OPEN_MAAR_NOINDEX = {"leraren/account.html"}
    verborgen = {pad for pad, p in paginas.items() if "noindex" in p.robots}
    for pad, p in paginas.items():
        for u in p.links:
            if u.startswith(OVERSLAAN) or "${" in u:
                continue
            doel = pad_van(u, pad)
            if doel is None:
                continue
            if not os.path.exists(doel):
                fout.append(f"{pad}: dode link naar {u}")
            elif doel in verborgen and pad not in verborgen and pad != "404.html" and doel not in OPEN_MAAR_NOINDEX:
                fout.append(f"{pad}: een openbare pagina linkt naar de verborgen pagina {doel}")
        for u in p.talen:
            doel = pad_van(u)
            if doel not in paginas:
                fout.append(f"{pad}: taalversie {u} bestaat niet")
            elif pad not in {pad_van(t) for t in paginas[doel].talen}:
                fout.append(f"{pad}: {doel} verwijst niet terug (hreflang)")
    for u in re.findall(r"<loc>([^<]+)", open("sitemap.xml", encoding="utf-8").read()):
        doel = pad_van(u)
        if not os.path.exists(doel):
            fout.append(f"sitemap.xml: {u} bestaat niet")
        elif doel in verborgen:
            fout.append(f"sitemap.xml: {u} is een verborgen pagina (noindex)")
    if os.path.exists("robots.txt"):
        robots = open("robots.txt", encoding="utf-8").read()
        for v in {os.path.dirname(v) for v in verborgen if os.path.dirname(v)}:
            if v in robots:
                fout.append("robots.txt noemt een verborgen map")
    for f in fout:
        print(f)
    print(f"{len(paginas)} pagina's nagekeken, {len(fout)} fout(en).")
    return 1 if fout else 0


if __name__ == "__main__":
    sys.exit(main())
