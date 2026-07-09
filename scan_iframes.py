import re

with open("c:/Users/Administrator/Desktop/fifa/match_page.html", "r", encoding="utf-8") as f:
    text = f.read()

# Regular expression to extract iframe src
iframes = re.findall(r'<iframe[^>]*src=["\']([^"\']+)["\']', text, re.IGNORECASE)
print("Total iframes found:", len(iframes))
for idx, src in enumerate(iframes):
    print(f"Iframe #{idx}: {src}")

# Also look for any player source links in JavaScript (e.g. url, src, source)
js_sources = re.findall(r'src=["\']([^"\']+\.js[^"\']*)["\']', text, re.IGNORECASE)
print("\nJS Scripts found:")
for js in list(set(js_sources))[:20]:
    if "player" in js or "stream" in js or "livestream" in js:
        print("  -", js)
