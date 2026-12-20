# Arma demo.html desde index.html: sin nube (sin config, supabase ni sd-cloud) y con datos de ejemplo de demo.js.
import re, pathlib
r = pathlib.Path(__file__).resolve().parent.parent
h = (r / 'index.html').read_text(encoding='utf-8')
for s in ['<script src="/config.js"></script>', '<script src="/vendor/supabase.js"></script>', '<script src="/sd-cloud.js"></script>']:
    assert s in h, s
    h = h.replace(s, '')
h = h.replace('<script src="/logic.js"></script>', '<script src="/demo.js"></script>\n<script src="/logic.js"></script>', 1)
h = h.replace('<head>', '<head><meta name="robots" content="noindex">', 1)
(r / 'demo.html').write_text(h, encoding='utf-8')
print('demo.html listo')
