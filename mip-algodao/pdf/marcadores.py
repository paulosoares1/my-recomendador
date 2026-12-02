# Adiciona marcadores (painel lateral do leitor de PDF). Uso: python3 -I marcadores.py
from pypdf import PdfReader, PdfWriter
import os
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','MIP-Algodao-cartao.pdf')
r=PdfReader(f);w=PdfWriter();w.append(r)
alvos={"MIP do algodão, semana a semana":"Capa","Índice":"Índice","Semanas":"Semanas","Crescimento e regulador":"Crescimento e regulador","Clima: o que tende a aparecer":"Clima: o que tende a aparecer","Mobilidade dos nutrientes":"Mobilidade dos nutrientes","Fichas: pragas":"Fichas: pragas","Fichas: doenças":"Fichas: doenças","Fichas: deficiências":"Fichas: deficiências"}
vis=set()
for i,p in enumerate(r.pages):
    t=(p.extract_text() or "").strip().split("\n")
    for ln in t[:3]:
        ln=ln.replace("↑ índice","").strip()
        if ln in alvos and ln not in vis:
            vis.add(ln);w.add_outline_item(alvos[ln],i)
w.add_metadata({"/Title":"MIP do algodão, semana a semana"})
w.page_mode="/UseOutlines"
w.write(f)
print(sorted(vis))
