# Writes src/content/image-manifest.json: { "/assets/...": [w, h] } for every raster under public/assets.
import json, os, sys
from PIL import Image
root = os.path.join(os.path.dirname(__file__), "..", "public")
out = {}
for d, _, files in os.walk(os.path.join(root, "assets")):
    for f in files:
        if f.lower().endswith((".png", ".jpg", ".jpeg", ".webp")):
            p = os.path.join(d, f)
            with Image.open(p) as im:
                out["/" + os.path.relpath(p, root).replace(os.sep, "/")] = list(im.size)
json.dump(dict(sorted(out.items())), open(os.path.join(root, "..", "src", "content", "image-manifest.json"), "w"), indent=0)
print(len(out), "images")
