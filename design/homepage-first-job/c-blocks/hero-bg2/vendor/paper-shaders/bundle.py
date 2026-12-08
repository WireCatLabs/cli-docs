"""Joins the Paper Shaders ESM files in esm/ into one classic script, so the prototype also opens from file://."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "esm"
OUT = ROOT / "paper-shaders.bundle.js"
ORDER = [
    "vertex-shader.js", "shader-utils.js", "shader-sizing.js", "get-shader-color-from-string.js",
    "get-shader-noise-texture.js", "shader-mount.js", "shaders/mesh-gradient.js", "shaders/grain-gradient.js",
    "shaders/dithering.js", "shaders/metaballs.js", "shaders/warp.js", "shaders/smoke-ring.js",
]
IMPORT = re.compile(r'^import\s*\{([^}]*)\}\s*from\s*"([^"]+)";\n', re.M)
EXPORT = re.compile(r'^export\s*\{([^}]*)\};\n', re.M)


def key(rel, spec):
    return str((Path(rel).parent / spec).as_posix()).replace("shaders/../", "").lstrip("./")


parts = ["/* Paper Shaders 0.0.84 (Apache-2.0, see LICENSE and NOTICE), joined by bundle.py. */", "(() => {", "const M = {}"]
exported = []
for rel in ORDER:
    text = (SRC / rel).read_text()
    text = re.sub(r"^//# sourceMappingURL=.*$", "", text, flags=re.M)
    imports = []
    for names, spec in IMPORT.findall(text):
        names = [n.strip() for n in names.split(",") if n.strip()]
        if names:
            imports.append(f"const {{ {', '.join(names)} }} = M[{key(rel, spec)!r}]")
    text = IMPORT.sub("", text)
    names = [n.strip() for n in EXPORT.search(text).group(1).split(",") if n.strip()]
    text = EXPORT.sub("", text)
    exported += names
    parts.append(f"M[{rel!r}] = (() => {{\n" + "\n".join(imports) + "\n" + text + f"\nreturn {{ {', '.join(names)} }}\n}})()")
parts.append("window.PaperShaders = Object.assign({}, ...Object.values(M))")
parts.append("})()")
OUT.write_text("\n".join(parts) + "\n")
print(OUT, len(exported), "exports")
