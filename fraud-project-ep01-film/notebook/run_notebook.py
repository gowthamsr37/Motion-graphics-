"""Runs the notebook cell by cell without jupyter and stores the outputs in it. Usage: python run_notebook.py <folder with payments.csv>"""
import ast, contextlib, io, json, os, pathlib, sys
p = pathlib.Path(__file__).resolve().with_name("ep01_the_data_is_lying.ipynb"); nb = json.load(open(p)); g = {}; os.chdir(sys.argv[1]); n = 0
for c in nb["cells"]:
    if c["cell_type"] != "code": continue
    n += 1; tree = ast.parse("".join(c["source"])); last = tree.body.pop() if isinstance(tree.body[-1], ast.Expr) else None; b = io.StringIO()
    with contextlib.redirect_stdout(b):
        exec(compile(tree, "cell", "exec"), g); v = eval(compile(ast.Expression(last.value), "cell", "eval"), g) if last else None
    out = [dict(output_type="stream", name="stdout", text=b.getvalue().splitlines(True))] if b.getvalue() else []
    if v is not None: out.append(dict(output_type="execute_result", execution_count=n, metadata={}, data={"text/plain": repr(v).splitlines(True), **({"text/html": v.to_html().splitlines(True)} if hasattr(v, "to_html") else {})}))
    c["execution_count"] = n; c["outputs"] = out; print(f"[{n}]", b.getvalue().strip() or repr(v)[:260])
json.dump(nb, open(p, "w"), indent=1)
