"""Convert a beli-client JSON export into src/data/food.json for the website.

Usage:
    beli login --email you@example.com          # once, in a real terminal
    set PYTHONUTF8=1                             # Windows: avoid cp1252 errors
    beli export -f json -c RES,DES,BAK,COF -o beli-export.json
    python scripts/sync-beli.py beli-export.json

Only public-safe fields are kept (name, city, score, cuisines, price, note).
Coordinates, photos, visit dates and account data are dropped.
"""
import json
import sys
from datetime import date
from pathlib import Path

CATEGORY_MAP = {"DES": "Desserts", "BAK": "Bakeries", "RES": "Restaurants", "COF": "Coffee & Tea"}
BELI_PROFILE = "https://beliapp.co/app/sudarshanr10"
OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "food.json"


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("usage: python scripts/sync-beli.py <beli-export.json>")

    export = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    categories: dict[str, list[dict]] = {name: [] for name in CATEGORY_MAP.values()}

    for item in export.get("rated", []):
        name = CATEGORY_MAP.get(item.get("category"))
        if not name or item.get("score") is None:
            continue
        categories[name].append({
            "name": item["name"],
            "location": item.get("city") or "",
            "score": round(float(item["score"]), 1),
            "cuisines": item.get("cuisines") or [],
            "price": item.get("price") or "",
            "note": (item.get("note") or "").strip(),
            "_rank": item.get("rank", 0),
        })

    for spots in categories.values():
        spots.sort(key=lambda s: s["_rank"])
        for s in spots:
            del s["_rank"]

    data = {
        "beliUrl": BELI_PROFILE,
        "updated": date.today().isoformat(),
        "categories": categories,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    counts = ", ".join(f"{k}: {len(v)}" for k, v in categories.items())
    print(f"Wrote {OUT} ({counts})")


if __name__ == "__main__":
    main()
