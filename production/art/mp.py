import bpy,os,shutil,sys
S='/tmp/claude-0/s/037886986156/scratchpad'
def setup():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    d=os.path.join(bpy.utils.user_resource('EXTENSIONS'),'user_default'); os.makedirs(d,exist_ok=True)
    if not os.path.exists(d+'/mpfb'): shutil.copytree(S+'/dl/u/mpfb',d+'/mpfb')
    import addon_utils
    bpy.context.preferences.extensions.repos  # touch
    addon_utils.extensions_refresh(ensure_wheels=False) if hasattr(addon_utils,'extensions_refresh') else None
    addon_utils.enable('bl_ext.user_default.mpfb',default_set=True)
def svc(n):
    import importlib; return importlib.import_module('bl_ext.user_default.mpfb.services.'+n)
