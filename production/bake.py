"""Offline Blender build. Inputs from the pinned repositories in production.md."""
from pathlib import Path
import ast, bpy, io, re, json, traceback, sys, textwrap, hashlib
from contextlib import contextmanager, redirect_stdout, suppress
root = Path(__file__).resolve().parent
src = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
# Use the add-on's local viewport execution in batch mode. No socket or registration.
module = (src / "addon.py").read_bytes()
if hashlib.sha256(module).hexdigest() != "cf957619f04998be726da94d8b6407f6ff0802715b7302b85cfd13b96938c6eb":
    raise ValueError("Use the reviewed add-on revision listed in production.md")
if hashlib.sha256((src / "base.obj").read_bytes()).hexdigest() != "8e761e6624b8f54536409135d1636da63b32486a90d4897f84e121d144f6fb4c":
    raise ValueError("This forearm fit requires MakeHuman hm08")
code = module.decode()
tree = ast.parse(code)
def lookup(t, name):
    return next(node for node in t.body if getattr(node, 'name', None) == name)
ctx = lookup(tree, '_script_context')
run = lookup(lookup(tree,'BlenderMCPServer'),'execute_code')
_FACTORY_RESET_RE = re.compile(r"\bread_factory_settings\b")
FACTORY_RESET_MESSAGE = "Reset unavailable during asset build"
exec('@contextmanager\n'+ast.get_source_segment(code, ctx))
exec(textwrap.dedent(ast.get_source_segment(code, run)))
local = 'from pathlib import Path\nsource=Path(%r)\nout=Path(%r)\n' % (str(src),str(root))
print(execute_code(None,local+(root/'geometry.py').read_text())['result'])
