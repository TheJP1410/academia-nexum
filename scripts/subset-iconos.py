"""Recorta la fuente de Material Symbols a los íconos que usa NEXUM (Fase 8, rendimiento).

Uso: python scripts/subset-iconos.py   (requiere: pip install fonttools brotli)

Busca en src/ todos los textos entre comillas que coinciden con el nombre de un ícono de la fuente
(así no se escapa ninguno, aunque venga de src/content/) y genera:
  - src/assets/fonts/material-symbols-nexum.woff2  (solo esos íconos, peso 400)
  - src/assets/fonts/iconos.json                   (lista; la prueba unitaria la compara con el código)
Vuelve a ejecutarlo si agregas un ícono nuevo.
"""
import json
import pathlib
import re

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ORIGEN = RAIZ / 'node_modules/@fontsource-variable/material-symbols-outlined/files/material-symbols-outlined-latin-wght-normal.woff2'
DESTINO = RAIZ / 'src/assets/fonts'

fuente = TTFont(ORIGEN)
cmap = fuente.getBestCmap()
glifo_a_letra = {g: chr(c) for c, g in cmap.items()}

# Ligaduras: secuencia de letras → glifo del ícono.
ligaduras = {}
for lookup in fuente['GSUB'].table.LookupList.Lookup:
    for st in lookup.SubTable:
        st = getattr(st, 'ExtSubTable', st)
        for primero, ligs in getattr(st, 'ligatures', {}).items():
            for lig in ligs:
                nombre = ''.join(glifo_a_letra.get(g, '?') for g in [primero, *lig.Component])
                ligaduras[nombre] = lig.LigGlyph

textos = set()
for archivo in (RAIZ / 'src').rglob('*'):
    if archivo.suffix in ('.ts', '.tsx') and '.test.' not in archivo.name:
        textos |= set(re.findall(r"""['"`]([a-z][a-z0-9_]{1,40})['"`]""", archivo.read_text(encoding='utf-8')))
usados = sorted(t for t in textos if t in ligaduras)

estatica = instantiateVariableFont(fuente, {'wght': 400})
opciones = subset.Options()
opciones.flavor = 'woff2'
opciones.layout_features = ['liga', 'rlig', 'calt']
opciones.layout_closure = False
opciones.notdef_outline = True
opciones.name_IDs = ['*']
sub = subset.Subsetter(opciones)
letras = 'abcdefghijklmnopqrstuvwxyz0123456789_'
sub.populate(text=letras, glyphs=[ligaduras[n] for n in usados])
sub.subset(estatica)
DESTINO.mkdir(parents=True, exist_ok=True)
estatica.save(DESTINO / 'material-symbols-nexum.woff2')
(DESTINO / 'iconos.json').write_text(json.dumps(usados, indent=2) + '\n', encoding='utf-8')
tam = (DESTINO / 'material-symbols-nexum.woff2').stat().st_size
print(f'{len(usados)} íconos · {tam / 1024:.1f} KB (antes {ORIGEN.stat().st_size / 1024:.0f} KB)')
