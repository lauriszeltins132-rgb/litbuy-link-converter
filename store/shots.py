"""Render store screenshots. Needs: the repo served at http://localhost:3481 and the compiled render.swift binary.
python3 store/shots.py <render-binary>"""
import subprocess, sys, time
from urllib.parse import urlencode

RENDER = sys.argv[1]
BASE = f"http://localhost:3481/store/shot.html?v={int(time.time())}&"  # v= busts WebKit's disk cache
W = "https://weidian.com/item.html?itemID=7908673244"
KAKO = "https://www.kakobuy.com/item/details?" + urlencode({"url": W, "affcode": "abc"})

SHOTS = [
    ("1-current-tab", "dark", "Weidian to LitBuy<br><em>in one click</em>",
     "Open the popup on a Weidian or agent item page and the LitBuy link is ready.",
     {"fresh": 1, "tab": W}),
    ("2-paste-any-link", "light", "Paste any<br><em>agent link</em>",
     "Agent links that point to a Weidian item convert too. Open the item on LitBuy or copy the link.",
     {"fresh": 1, "input": KAKO}),
    ("3-your-invite-code", "dark", "Your invite code,<br><em>your choice</em>",
     "Existing LitBuy invite codes are kept unless you change them. Switch SMKS off at any time.",
     {"fresh": 1, "input": "https://litbuy.com/product/weidian/7908673244?inviteCode=FRIEND"}),
    ("4-clear-results", "light", "Clear answers,<br><em>no broken links</em>",
     "Weidian items only. Taobao, Tmall and 1688 links are flagged instead of converted.",
     {"fresh": 1, "input": "https://item.taobao.com/item.htm?id=1"}),
]

for name, theme, title, sub, frame in SHOTS:
    url = BASE + urlencode({"title": title, "sub": sub, "frame": urlencode(frame)})
    subprocess.run([RENDER, url, f"store/screenshots/{name}.png", "1280", "800", theme], check=True)

tile = BASE + urlencode({"tile": 1, "w": 440, "h": 280, "title": "Weidian to LitBuy<br><em>in one click</em>",
                         "sub": "Free, open source, no data collected."})
subprocess.run([RENDER, tile, "store/screenshots/promo-440x280.png", "440", "280", "dark"], check=True)
