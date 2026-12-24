"""Une src/ en un solo index.html. Uso: python3 build.py"""
from pathlib import Path
src = Path(__file__).parent / "src"
page = (src / "shell.html").read_text(encoding="utf-8")
for mark, name in (("/*DATA*/", "data.js"), ("/*DATA2*/", "data2.js"), ("/*APP*/", "app.js")):
    page = page.replace(mark, (src / name).read_text(encoding="utf-8"))
(src.parent / "index.html").write_text(page, encoding="utf-8")
