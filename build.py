"""Une src/ en un solo index.html. Uso: python3 build.py"""
from pathlib import Path
src = Path(__file__).parent / "src"
files = [src / "data.js", src / "data2.js", *sorted((src / "plus").glob("*.js"))]
files += [p for p in (src / "gym2.js", src / "labs.js") if p.exists()]
files += [src / "final.js", src / "app.js"]
page = (src / "shell.html").read_text(encoding="utf-8")
code = "\n".join(p.read_text(encoding="utf-8") for p in files)
assert "/*APP*/" in page and "</script" not in code
(src.parent / "index.html").write_text(page.replace("/*APP*/", code), encoding="utf-8")
