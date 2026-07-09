import asyncio
import json
import ssl
import struct

# We'll use raw websocket via the websockets library or fallback to basic approach
# First try with urllib approach to the JSON API

import urllib.request

ctx = ssl._create_unverified_context()
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    "Referer": "https://m.yyzb80.com/room/7988511",
    "Origin": "https://m.yyzb80.com",
}

# The utils.js references json.ncctrials.com for preconnect
# Let's try the common Chinese streaming platform API pattern
# Many use /api/live/anchor/roomId format

base_domains = [
    "https://json.ncctrials.com",
    "https://api.ncctrials.com",
    "https://m.yyzb80.com",
    "https://www.yyzb80.com",
]

paths = [
    "/api/anchor/room/7988511",
    "/api/live/anchor/room/7988511",
    "/anchor/room/7988511",
    "/api/room/detail/7988511",
    "/api/v2/room/7988511",
    "/api/anchor/detail?id=7988511",
    "/live/room/detail?roomId=7988511",
    "/api/anchor/info?roomId=7988511",
    "/api/live/room/detail?roomId=7988511",
    "/api/room/stream?roomId=7988511",
]

# Only try m.yyzb80.com paths since json.ncctrials.com all 404'd
for base in ["https://m.yyzb80.com", "https://www.yyzb80.com"]:
    for path in paths:
        url = base + path
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, context=ctx, timeout=5) as resp:
                data = resp.read().decode("utf-8")
                print("SUCCESS:", url)
                try:
                    j = json.loads(data)
                    print(json.dumps(j, indent=2, ensure_ascii=False)[:800])
                except:
                    print("Raw:", data[:400])
                print()
        except urllib.error.HTTPError as e:
            if e.code != 404:
                print("HTTP", e.code, ":", url)
                try:
                    body = e.read().decode("utf-8", errors="replace")[:200]
                    print("  Body:", body)
                except:
                    pass
        except Exception as e:
            pass

# Try fetching the Socolive stream player plugin directly
print("\n=== TRYING SOCOLIVE STREAM PLAYER ===")
socolive_urls = [
    "https://socoliven.cv/wp-content/plugins/stream-player-plugin/player.php?id=vjxm8ghewkoxr6o",
    "https://socoliven.cv/wp-content/plugins/livestream-core/core/ajax.php?action=get_stream&id=vjxm8ghewkoxr6o",
    "https://socoliven.cv/wp-json/livestream/v1/stream/vjxm8ghewkoxr6o",
]

for url in socolive_urls:
    try:
        req = urllib.request.Request(url, headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "Referer": "https://socoliven.cv/",
            "X-Requested-With": "XMLHttpRequest",
        })
        with urllib.request.urlopen(req, context=ctx, timeout=8) as resp:
            data = resp.read().decode("utf-8", errors="replace")
            print("SUCCESS:", url)
            print(data[:500])
    except Exception as e:
        print("FAIL:", url, "->", str(e)[:100])
