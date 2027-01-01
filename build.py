"""Une src/ en un solo index.html. Uso: python3 build.py"""
from pathlib import Path
import subprocess
src = Path(__file__).parent / "src"
subprocess.run(["node", str(Path(__file__).parent / "tools" / "enlaces.js")], check=True)  # módulo -> notas relacionadas
files = [src / "data.js", src / "data2.js", *sorted((src / "plus").glob("*.js"))]
files += [p for p in (src / "gym2.js", src / "labs.js") if p.exists()]
files += [src / "final.js", src / "cerebro" / "enlaces.js", src / "ciclo.js"]
files += [src / "programa" / f"{n}.js" for n in ("a", "b", "c", "info")] + [src / "app.js"]
page = (src / "shell.html").read_text(encoding="utf-8")
code = "\n".join(p.read_text(encoding="utf-8") for p in files)
code = code.replace("/*PROGRAMA*/", (src / "programa" / "vista.js").read_text(encoding="utf-8"))  # comparte el ámbito de app.js
assert "/*APP*/" in page and "</script" not in code
(src.parent / "index.html").write_text(page.replace("/*APP*/", code), encoding="utf-8")

# Segundo cerebro: src/cerebro/ -> cerebro/index.html
c = src / "cerebro"
page = (c / "shell.html").read_text(encoding="utf-8").replace("<!--DEFS-->", (c / "defs.html").read_text(encoding="utf-8"))
code = "\n".join(["const NOTAS=[],R=(s,...v)=>String.raw(s,...v).replace(/\\\\([`$])/g,\"$1\");", (c / "mods.js").read_text(encoding="utf-8")]
                 + [p.read_text(encoding="utf-8") for p in sorted((c / "notas").glob("*.js"))]
                 + [(c / "app.js").read_text(encoding="utf-8")])
assert "/*APP*/" in page and "</script" not in code
out = src.parent / "cerebro"
out.mkdir(exist_ok=True)
(out / "index.html").write_text(page.replace("/*APP*/", code), encoding="utf-8")
