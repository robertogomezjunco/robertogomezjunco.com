"""Actualiza data/latest.json con los tres videos largos más recientes del canal de YouTube.
Solo biblioteca estándar. Lo ejecuta el workflow .github/workflows/latest.yml cada hora."""
import json, os, glob, urllib.request, xml.etree.ElementTree as ET

CH = "UCfnDWSlJfuIFdD2VtdUX-zg"  # @rgomezjunco
FEEDS = [
    f"https://www.youtube.com/feeds/videos.xml?playlist_id=UULF{CH[2:]}",  # solo videos largos
    f"https://www.youtube.com/feeds/videos.xml?channel_id={CH}",           # respaldo: se filtran los Shorts
]
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
N = 3
UA = {"User-Agent": "Mozilla/5.0 (robertogomezjunco.com)"}

def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.read()

def videos():
    for url in FEEDS:
        try:
            root = ET.fromstring(get(url))
        except Exception as e:
            print("feed falló:", url, e); continue
        out = []
        for en in root.findall("a:entry", NS):
            vid = en.findtext("yt:videoId", namespaces=NS)
            link = en.find("a:link", NS)
            if not vid or (link is not None and "/shorts/" in link.get("href", "")):
                continue
            out.append({"id": vid, "title": (en.findtext("a:title", namespaces=NS) or "").strip(),
                        "published": en.findtext("a:published", namespaces=NS)})
        out.sort(key=lambda v: v["published"] or "", reverse=True)
        if out:
            return out[:N]
    return None

def thumb(vid):
    path = f"img/yt/{vid}.jpg"
    if os.path.exists(path):
        return path
    for name in ("maxresdefault", "hq720", "mqdefault"):
        try:
            data = get(f"https://i.ytimg.com/vi/{vid}/{name}.jpg")
            if len(data) > 3000:
                open(path, "wb").write(data); return path
        except Exception:
            pass
    return None

def main():
    vs = videos()
    if not vs:
        print("sin datos; no se cambia nada"); return
    os.makedirs("img/yt", exist_ok=True); os.makedirs("data", exist_ok=True)
    for v in vs:
        v["thumb"] = thumb(v["id"])
    keep = {f"img/yt/{v['id']}.jpg" for v in vs}
    for f in glob.glob("img/yt/*.jpg"):
        if f not in keep:
            os.remove(f)
    new = {"videos": vs}
    try:
        old = json.load(open("data/latest.json", encoding="utf-8"))
    except Exception:
        old = None
    if old == new:
        print("sin cambios"); return
    json.dump(new, open("data/latest.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("actualizado:", [v["title"] for v in vs])

if __name__ == "__main__":
    main()
