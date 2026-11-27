"""Fetch a free-license photo from Wikimedia Commons and make Neon layers for it.

Usage:  python3 tools/photo.py "alarm clock" clock                      search Wikimedia Commons
        python3 tools/photo.py --file photo.jpg clock "Credit line"     use a photo you have (e.g. from Pexels/Unsplash)
Makes:  public/photos/<name>-duo.jpg    darkened purple duotone of the photo (the background layer)
        public/photos/<name>-edges.png  cyan outlines traced from the photo (the neon layer, transparent)
        public/photos/<name>-orig.jpg   the downloaded original
and records the author + license in public/photos/credits.json (put these credits in the video description).

Only public-domain / CC0 / CC BY images are used (no ShareAlike, NonCommercial or NoDerivatives).
"""
import json, os, re, ssl, subprocess, sys, urllib.error, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f"{ROOT}/public/photos"
UA = "NeonHypothesisVideoTool/1.0 (educational video production)"
CA = "/root/.ccr/ca-bundle.crt"
CTX = ssl.create_default_context(cafile=CA) if os.path.exists(CA) else ssl.create_default_context()


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, context=CTX, timeout=60) as r:
        return r.read()


def license_ok(name: str) -> bool:
    n = name.upper()
    if any(bad in n for bad in ("SA", "NC", "ND", "GFDL", "FAIR USE")):
        return False
    return n.startswith(("CC0", "PUBLIC DOMAIN", "PD", "CC BY ")) or n in ("CC BY", "NO RESTRICTIONS")


def strip_html(s: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s or "")).strip()


def search(query: str):
    params = {
        "action": "query", "format": "json", "generator": "search", "gsrnamespace": "6", "gsrlimit": "30",
        "gsrsearch": f"{query} filetype:bitmap", "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": "1920",
    }
    data = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)))
    pages = sorted(data.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        meta = ii.get("extmetadata", {})
        lic = meta.get("LicenseShortName", {}).get("value", "")
        w, h = ii.get("width", 0), ii.get("height", 0)
        if not license_ok(lic) or w < 900 or h < 500:
            continue
        yield {
            "title": p["title"], "page": ii.get("descriptionurl"), "url": ii.get("thumburl") or ii.get("url"),
            "license": lic, "author": strip_html(meta.get("Artist", {}).get("value", "")) or "Unknown", "w": w, "h": h,
        }


def ff(*args):
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *args], check=True)


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    os.makedirs(OUT, exist_ok=True)
    if sys.argv[1] == "--file":
        src, name = sys.argv[2], sys.argv[3]
        credit = sys.argv[4] if len(sys.argv) > 4 else "Own / provided photo"
        orig = f"{OUT}/{name}-orig.jpg"
        ff("-i", src, "-q:v", "2", orig)
        pick = {"title": os.path.basename(src), "author": credit, "license": "provided", "page": ""}
    else:
        query, name = sys.argv[1], sys.argv[2]
        try:
            pick = next(search(query), None)
        except urllib.error.HTTPError as e:
            sys.exit(f"Wikimedia refused the search (HTTP {e.code}; 429 = rate limit on this shared address). "
                     "Try again later, or download a free photo from pexels.com / unsplash.com and use --file.")
        if not pick:
            sys.exit(f"No free-license photo found for '{query}'. Try other words.")
        orig = f"{OUT}/{name}-orig.jpg"
        open(orig, "wb").write(get(pick["url"]))
    # even out brightness first, so dark night photos and bright day photos end up alike
    stats = subprocess.run(["ffmpeg", "-hide_banner", "-i", orig, "-vf", "scale=480:-2,format=gray,signalstats,metadata=print:key=lavfi.signalstats.YAVG",
                            "-f", "null", "-"], capture_output=True, text=True).stderr
    m = re.findall(r"YAVG=([\d.]+)", stats)
    mean = max(0.03, min(0.97, float(m[-1]) / 255)) if m else 0.4
    import math
    g = math.log(0.40) / math.log(mean)  # gamma that moves the average to ~40% grey
    lut = f"lutyuv=y='clip(255*pow(val/255\\,{g:.3f})\\,0\\,255)'"
    # background layer: grayscale -> darkened purple duotone
    ff("-i", orig, "-vf", f"scale=1920:-2,format=gray,{lut},eq=contrast=1.15,format=rgb24,"
       "colorchannelmixer=rr=0.34:rg=0:rb=0:gr=0.15:gg=0:gb=0:br=0.55:bg=0:bb=0,vignette=angle=PI/3.2", "-q:v", "3", f"{OUT}/{name}-duo.jpg")
    # neon layer: traced edges in cyan on transparency
    ff("-i", orig, "-vf", f"scale=1920:-2,format=gray,{lut},gblur=sigma=2.2,edgedetect=low=0.12:high=0.32,"
       "format=rgba,geq=r=34:g=228:b=255:a='r(X,Y)'", f"{OUT}/{name}-edges.png")
    credits_path = f"{OUT}/credits.json"
    credits = json.load(open(credits_path)) if os.path.exists(credits_path) else {}
    credits[name] = {k: pick[k] for k in ("title", "author", "license", "page")}
    json.dump(credits, open(credits_path, "w"), indent=1)
    print(f"{name}: {pick['title']} by {pick['author']} ({pick['license']})\n  {pick['page']}")


if __name__ == "__main__":
    main()
