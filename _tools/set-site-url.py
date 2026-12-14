#!/usr/bin/env python3
"""Keep the site's public URL and its search settings in one place.

Edit site_url in _tools/seo.config.json, then run:

    python3 _tools/set-site-url.py

It rewrites, in every page of every variant:
  - canonical, og:url, twitter and hreflang absolute URLs
  - every absolute URL inside the JSON-LD blocks (@id, url, contentUrl, item)
and per variant:
  - sitemap.xml (all four language URLs, xhtml alternates, lastmod)
  - robots.txt (crawlable, pointing at the sitemap)
  - _headers (no X-Robots-Tag)
It also removes any leftover noindex robots meta tag.

Safe to run more than once: it reads the current base out of the canonical tag,
so a second run with the same site_url changes nothing.
"""
import datetime
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG_PATH = os.path.join(ROOT, '_tools', 'seo.config.json')
SITE = json.load(open(CFG_PATH, encoding='utf-8'))['site_url'].rstrip('/')

VARIANTS = ['v8', 'sandhya', 'pratha', 'vana']
LANGS = [('hi', ''), ('en', 'english/'), ('mr', 'marathi/'), ('kn', 'kannada/')]

HEADERS = ("# GitHub Pages ignores this file (it is Netlify syntax).\n"
           "# Kept deliberately empty of headers: this site is meant to be\n"
           "# crawlable, so nothing here may send a noindex instruction.\n")
TODAY = datetime.date.today().isoformat()


def page_path(variant, path):
    return os.path.join(ROOT, variant, path, 'index.html')


CANON = re.compile(r'<link[^>]*rel="canonical"[^>]*>')
HREF = re.compile(r'href="([^"]+)"')
ROBOTS = re.compile(r'<meta[^>]*name="robots"[^>]*>')


def current_base(html, path):
    """The absolute base currently in use, read from the canonical tag."""
    m = CANON.search(html)
    if not m:
        raise SystemExit('no canonical tag; cannot tell the current base')
    h = HREF.search(m.group(0))
    if not h:
        raise SystemExit('canonical tag has no href')
    href = h.group(1)
    suffix = '/' + path if path else '/'
    if not href.endswith(suffix):
        raise SystemExit(f'canonical {href} does not end with {suffix}')
    return href[:-len(suffix)]


def sitemap(base):
    alts = ''.join(f'<xhtml:link rel="alternate" hreflang="{c}" href="{base}{"/" + p if p else "/"}"/>'
                   for c, p in LANGS)
    alts += f'<xhtml:link rel="alternate" hreflang="x-default" href="{base}/"/>'
    urls = ''.join(
        f'<url><loc>{base}{"/" + p if p else "/"}</loc>{alts}<lastmod>{TODAY}</lastmod></url>'
        for c, p in LANGS)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
            'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls + '\n</urlset>\n')


def robots(base):
    return ("User-agent: *\nAllow: /\n\n"
            f"Sitemap: {base}/sitemap.xml\n")


def main():
    for variant in VARIANTS:
        base = f'{SITE}/{variant}'
        for code, path in LANGS:
            f = page_path(variant, path)
            html = open(f, encoding='utf-8').read()
            old = current_base(html, path)
            if old != base:
                html = html.replace(old, base)
            html = ROBOTS.sub(lambda m: '' if 'noindex' in m.group(0) else m.group(0), html)
            open(f, 'w', encoding='utf-8').write(html)
        open(os.path.join(ROOT, variant, 'sitemap.xml'), 'w', encoding='utf-8').write(sitemap(base))
        open(os.path.join(ROOT, variant, 'robots.txt'), 'w', encoding='utf-8').write(robots(base))
        open(os.path.join(ROOT, variant, '_headers'), 'w', encoding='utf-8').write(HEADERS)
        print(f'{variant}: base {base}')


if __name__ == '__main__':
    main()
