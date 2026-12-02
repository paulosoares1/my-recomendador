// Gera MIP-Algodao-cartao.pdf (navegável) a partir de ../js/*.js. Uso: node gerar.js
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const dir=path.join(__dirname,'..');
const rd=f=>fs.readFileSync(path.join(dir,f),'utf8');
const app=rd('js/app.js');
const nawfSrc=app.slice(app.indexOf('$("#nawfsvg").innerHTML=')).split('/* capação */')[0].replace('$("#nawfsvg").innerHTML=','window.NAWFSVG=');
const NWsrc=app.slice(app.indexOf('const NW=')).split('function nseg')[0];
const css=`
@page{size:A4;margin:14mm 12mm 16mm}
*{box-sizing:border-box}
body{font:10.5pt/1.4 Inter,Arial,sans-serif;color:#13231d;margin:0}
h1{font:800 26pt/1.1 Archivo,Arial;margin:0 0 4mm;color:#0f3d2e}
h2{font:800 17pt/1.15 Archivo,Arial;margin:0 0 3mm;color:#0f3d2e;border-bottom:2px solid #2f8f5b;padding-bottom:2mm}
h3{break-after:avoid;font:700 11pt Archivo,Arial;margin:4mm 0 1.5mm;color:#0f3d2e}
a{color:inherit;text-decoration:none}
.pg{break-before:page}
.capa{padding-top:30mm}.capa p{font-size:12pt;max-width:150mm}
.nota{font-size:9pt;color:#5b6d66;margin-top:4mm}
.idx{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5mm 8mm}
.idx a{display:flex;gap:2mm;padding:1.6mm 2.5mm;border:1px solid #cfdcd5;border-radius:6px;font-size:9.5pt}
.idx a b{min-width:7mm;color:#2f8f5b}
.sec2{display:flex;flex-wrap:wrap;gap:1.5mm}
.top{font-size:8.5pt;color:#2f8f5b;float:right}
.wk{break-inside:avoid;border:1px solid #cfdcd5;border-radius:8px;padding:3mm 4mm;margin-bottom:4mm}
.wk .h{display:flex;gap:3mm;align-items:center;margin-bottom:2mm}
.wk .n{font:800 20pt Archivo,Arial;color:#fff;background:#2f8f5b;border-radius:8px;min-width:12mm;text-align:center;padding:1mm 0}
.wk .ph{font:700 12pt Archivo,Arial}.wk .m{font-size:9pt;color:#5b6d66}
.chips{display:flex;flex-wrap:wrap;gap:1.5mm;margin:1mm 0 2mm}
.chip{display:inline-flex;align-items:center;gap:1.5mm;border:1px solid #b7c9bf;border-radius:99px;padding:.6mm 3mm .6mm .6mm;font-size:9pt}
.chip svg{width:6.5mm;height:6.5mm;border-radius:50%;background:#e6efe9}
.chip.k{background:#ffcf3f;border-color:#ffcf3f;font-weight:700}
.chip.bic{background:#d2301a;border-color:#d2301a;color:#fff;font-weight:700}
.lab{font:700 8pt Inter;text-transform:uppercase;letter-spacing:.05em;color:#5b6d66}
.tag{display:inline-block;background:#e6efe9;border-radius:6px;padding:.5mm 2mm;font-size:9pt;margin:0 1mm 1mm 0}
.tag.r{background:#d9ecf8}
.tip{background:#fff6d6;border-radius:6px;padding:2mm 3mm;font-size:9.5pt}
.fi{break-inside:avoid;border:1px solid #cfdcd5;border-radius:8px;padding:3.5mm 4.5mm;margin-bottom:5mm}
.fi .t{font:800 14pt Archivo,Arial}.fi .t i{display:block;font:italic 9.5pt Inter;color:#5b6d66}
.pics{display:flex;gap:3mm;margin:2mm 0}
.pics figure{margin:0;width:30mm}.pics svg{width:30mm;height:30mm;border-radius:8px;background:#e6efe9;display:block}
.pics figcaption{font-size:7.5pt;color:#5b6d66}
.lv{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm;margin:2mm 0}
.lv div{border-radius:6px;padding:2mm;font-size:8.8pt}.lv b{display:block;font-size:8.5pt}
.lv .a{background:#e3f3e8}.lv .b{background:#fff3cc}.lv .c{background:#fde0da}
.rw{font-size:9.5pt;margin:1.2mm 0}.rw b{display:block;font:700 8pt Inter;text-transform:uppercase;letter-spacing:.04em;color:#5b6d66}
table{border-collapse:collapse;width:100%;font-size:9.5pt;break-inside:avoid}
td,th{border:1px solid #cfdcd5;padding:1.8mm 2.5mm;text-align:left;vertical-align:top}th{background:#e6efe9}
.ok{background:#e3f3e8}.warn{background:#fff3cc}.bad{background:#fde0da}
.scale{display:flex;gap:1.5mm;margin:2mm 0}.scale div{flex:1;color:#fff;padding:2mm;border-radius:6px;font-size:9pt;font-weight:600}
.nawf{display:flex;gap:6mm;align-items:flex-start}.nawf svg{width:48mm;flex:none}
.am{background:#fff1d6;border:2px solid #f5a524}.chip.am{background:#fff1d6;border:2px solid #f5a524;color:#13231d}
.cen{break-inside:avoid;border:2px solid #f5a524;background:#fffaf0;border-radius:8px;padding:3mm 4mm;margin-bottom:4mm}.cen h3{margin-top:0}.cen .c{font-size:9pt;color:#5b6d66;margin-bottom:1.5mm}
.cl{margin-top:1mm;break-inside:avoid}.cl td{padding:1mm 2mm;font-size:8.5pt;background:#fffaf0}.cl td:first-child{width:38mm}
.mob{padding:.3mm 2mm;border-radius:99px;font-size:8.5pt;font-weight:700}.mob.m{background:#d9ecf8}.mob.p{background:#fde0da}
`;
(async()=>{
const b=await chromium.launch();const p=await b.newPage();
await p.setContent('<meta charset=utf-8><body></body>');
for(const f of ['js/ilustracoes.js','js/dados.js'])await p.addScriptTag({content:rd(f).replace(/^const /gm,'var ')});
await p.addScriptTag({content:nawfSrc.replace(/^const /gm,'var ')});
await p.addScriptTag({content:NWsrc.replace(/^const /gm,'var ')});
await p.addStyleTag({content:css});
await p.addStyleTag({content:'@import url("https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Inter:wght@400;600;700&display=swap");'}).catch(()=>{});
await p.evaluate(()=>{
 const R_="r:",id=(t,k)=>`${t}-${k}`;
 const range=i=>i===20?[141,null]:[i===0?0:i*7+1,i*7+7];
 const chip=(t,k,label,prio)=>`<a class="chip${prio?(k==="bic"?" bic":" k"):""}" href="#${id(t,k)}">${A[({p:P,d:D,f:F})[t][k].im[0][0]]}${label}</a>`;
 const sec=(t,l,items)=>items.length?`<div class="lab">${l}</div><div class="chips">${items.join("")}</div>`:"";
 const CEN=[["Quente e seco","31 °C, 8 dias sem chuva",31,8],["Quente e úmido","29 °C, chuva ontem",29,1],["Ameno e úmido","26 °C, chuva ontem",26,1],["Fresco e encharcado","22 °C, chuva hoje",22,0],["Ameno e seco","24 °C, 8 dias sem chuva",24,8]];
 const climaSem=w=>{const its=[...w[1].map(x=>["p",x[0]]),...w[2].map(k=>["d",k])];const seen=new Set();const u=its.filter(([t,k])=>!seen.has(k)&&seen.add(k));
  const rows=CEN.map(([t,c,T,d])=>{const ks=u.filter(([tt,k])=>RISCO[k]&&RISCO[k](T,d));return ks.length?`<tr><td><b>${t}</b><br><span class="m">${c}</span></td><td><div class="chips" style="margin:0">${ks.map(([tt,k])=>`<a class="chip am" href="#${tt}-${k}">${A[({p:P,d:D})[tt][k].im[0][0]]}${({p:P,d:D})[tt][k].n}</a>`).join("")}</div></td></tr>`:""}).join("");
  return `<div class="lab" style="margin-top:2mm">Clima: o que tende a aparecer nesta semana (<a href="#clima" style="text-decoration:underline">guia completo</a>)</div>`+(rows?`<table class="cl">${rows}</table>`:`<div class="m">Nenhum dos itens desta semana é favorecido de forma especial por esses cenários.</div>`)};
 const weeks=W.map((w,i)=>{const[a,bb]=range(i);return`<div class="wk" id="sem-${i+1}"><div class="h"><div class="n">${i===20?"21+":i+1}</div><div><div class="ph">${w[0]}</div><div class="m">${bb?a+"–"+bb:a+"+"} DAE · a semana conta a partir da emergência</div></div><a class="top" style="margin-left:auto" href="#indice">↑ índice</a></div>
 ${sec("p","Pragas em foco (amarelo = prioridade, vermelho = bicudo em foco)",w[1].map(x=>chip("p",x[0],x[1],x[2])))}
 ${sec("d","Doenças",w[2].map(k=>chip("d",k,D[k].n)))}
 ${sec("f","Deficiências mais comuns nesta fase",w[3].map(k=>chip("f",k,F[k].n)))}
 ${w[4].length?`<div class="lab">Crescimento e outros pontos</div><div>${w[4].map(x=>x.startsWith(R_)?`<a class="tag r" href="#regulador">${x.slice(2)}</a>`:`<span class="tag">${x}</span>`).join("")}</div>`:""}
 <div class="tip">${w[5]}</div>${climaSem(w)}</div>`}).join("");
 const ficha=(t,k)=>{const x=({p:P,d:D,f:F})[t][k];
  const rows=t==="f"?[["Como reconhecer",x.rec],["Por onde começa",x.ini],["Mobilidade",`Na planta: <span class="mob ${x.pl}">${x.pl==="m"?"móvel":"pouco móvel"}</span> · No solo: ${x.soT}`],["Fase mais exigente",x.ep],["Para lembrar",x.cur]]
  :[["Como reconhecer",x.rec],[t==="p"?"Onde olhar":"Por onde começa",x.ini],["Clima que favorece",x.cli],[t==="p"?"Ciclo":"Como se espalha",x.cic],["Curiosidade",x.cur]];
  return`<div class="fi" id="${id(t,k)}"><a class="top" href="#indice">↑ índice</a><div class="t">${t==="f"?"Deficiência de "+x.n:x.n}${x.s?`<i>${x.s}</i>`:""}</div>
  <div class="pics">${x.im.map(([a,c])=>`<figure>${A[a]}<figcaption>${c}</figcaption></figure>`).join("")}</div>
  <div class="lv"><div class="a"><b>Abaixo do dano</b>${x.lv[0]}</div><div class="b"><b>Atenção</b>${x.lv[1]}</div><div class="c"><b>Grave</b>${x.lv[2]}</div></div>
  ${rows.map(r=>`<div class="rw"><b>${r[0]}</b>${r[1]}</div>`).join("")}</div>`};
 const list=(t,S)=>Object.keys(S).map(k=>ficha(t,k)).join("");
 const idxLinks=(t,S,pre="")=>Object.keys(S).map(k=>`<a href="#${id(t,k)}">${S[k].n}</a>`).join("");

 const TXT={pul:"5 ou mais dias sem chuva e 20 °C ou mais",mb:"7 ou mais dias sem chuva e 25 °C ou mais",aca:"7 ou mais dias sem chuva e 27 °C ou mais",tri:"5 ou mais dias sem chuva",elas:"5 ou mais dias sem chuva e 26 °C ou mais",spod:"7 ou mais dias sem chuva e 25 °C ou mais",chl:"5 ou mais dias sem chuva e 25 °C ou mais",bic:"chuva nos últimos 3 dias e 25 °C ou mais",rosca:"chuva nos últimos 2 dias (solo úmido)",dazul:"7 ou mais dias sem chuva (pulgão favorecido)",nema:"10 ou mais dias sem chuva (sintoma aparece)",ralu:"chuva nos últimos 3 dias e 20 a 30 °C",malvo:"chuva nos últimos 2 dias e 25 a 29 °C",ramu:"chuva nos últimos 2 dias e 28 °C ou mais",mang:"chuva ontem ou hoje e 26 °C ou mais",alt:"chuva nos últimos 2 dias e 25 a 30 °C",podr:"chuva nos últimos 2 dias",mela:"chuva nos últimos 2 dias e 24 °C ou menos (até V1)",estr:"4 ou mais dias sem chuva e 30 °C ou mais (até V2)"};
 const nomeR=k=>(P[k]||D[k]).n,tipoR=k=>P[k]?"p":"d";
 const regras=Object.keys(RISCO).map(k=>`<tr class="am"><td><a href="#${tipoR(k)}-${k}"><b>${nomeR(k)}</b></a></td><td>${TXT[k]}</td></tr>`).join("");
 const cens=CEN.map(([t,c,T,d])=>{const ks=Object.keys(RISCO).filter(k=>RISCO[k](T,d));return`<div class="cen"><h3>${t}</h3><div class="c">Exemplo: ${c}</div><div class="chips">${ks.length?ks.map(k=>`<a class="chip am" href="#${tipoR(k)}-${k}">${A[(P[k]||D[k]).im[0][0]]}${nomeR(k)}</a>`).join(""):"Nenhum problema em especial."}</div></div>`}).join("");
 const nw=[[3,"≤ 4 nós"],[5,"5 nós"],[6,"6 nós"],[7,"7 nós"],[8,"8+ nós"]].map(([n,l])=>{const[c,t,m]=NW[n];return`<tr class="${c}"><td><b>${l}</b></td><td>${t}</td><td>${m}</td></tr>`}).join("");
 const mob=Object.keys(F).map(k=>{const x=F[k];return`<tr><td><b>${x.n}</b></td><td><span class="mob ${x.pl}">${x.pl==="m"?"móvel":"pouco móvel"}</span></td><td>${x.soT}</td><td>${x.ini}</td><td>${x.ep}</td></tr>`}).join("");
 document.body.innerHTML=`
 <div class="capa" id="capa"><h1>MIP do algodão, semana a semana</h1><p>Cartão de campo para o monitoramento de pragas, doenças e deficiências, da emergência (semana 1) até a abertura de capulhos (semana 21+). Toque nos itens para navegar: índice, semanas, fichas, regulador.</p>
 <p>Cada semana mostra o foco da entrada e o que olhar sem deixar o resto de lado. Cada ficha traz como reconhecer, onde olhar, clima que favorece e os níveis <b>abaixo do dano</b>, <b>atenção</b> e <b>grave</b>.</p>
 <p class="nota">Os níveis são referências práticas. Confirme com o protocolo da fazenda ou da consultoria antes de decidir; não são recomendação oficial. A semana segue os dias após a emergência (DAE): semana 1 = 0–7 DAE, semana n = (n−1)·7+1 a n·7 DAE.</p></div>
 <div class="pg" id="indice"><h2>Índice</h2>
 <h3>Semanas</h3><div class="idx">${W.map((w,i)=>`<a href="#sem-${i+1}"><b>${i===20?"21+":i+1}</b>${w[0]}</a>`).join("")}</div>
 <h3>Metodologia</h3><div class="idx"><a href="#regulador"><b>→</b>Crescimento e regulador</a><a href="#nawf"><b>→</b>Nós acima da flor branca</a><a href="#capacao"><b>→</b>Capação (115 a 130 DAE)</a><a href="#clima"><b>→</b>Clima: o que tende a aparecer</a><a href="#nutrientes"><b>→</b>Mobilidade dos nutrientes</a></div>
 <h3>Pragas</h3><div class="idx">${idxLinks("p",P)}</div>
 <h3>Doenças</h3><div class="idx">${idxLinks("d",D)}</div>
 <h3>Deficiências</h3><div class="idx">${idxLinks("f",F)}</div></div>
 <div class="pg"><h2>Semanas</h2>${weeks}</div>
 <div class="pg" id="regulador"><a class="top" href="#indice">↑ índice</a><h2>Crescimento e regulador</h2>
 <p>Até o cut-out, o alvo é entrenó de ~5 cm e crescimento médio de 0,8 a 1,2 cm/dia. Do florescimento em diante, o indicador principal é o número de nós acima da flor branca, junto com o crescimento diário.</p>
 <h3>1. Medição de altura</h3>
 <p><b>Comece a medir a altura das plantas a partir de V4</b> (semana V4–V5) e repita a cada visita. Calcule: (altura de hoje − altura da última medição) ÷ dias entre as medições. Meça sempre as mesmas plantas, do colo ao ponteiro.</p>
 <div class="scale"><div style="background:#d2442f">Abaixo de 0,8 cm/dia: algodão travado</div><div style="background:#2f8f5b">0,8 a 1,2 cm/dia: faixa ideal</div><div style="background:#1f6fa8">Acima de 1,2 cm/dia: vigor alto, o que é muito bom; segurar o entrenó com regulador</div></div>
 <p><b>Entrenó:</b> alvo de ~5 cm (referência prática de 4,5 a 5,5 cm). Acima disso, reforçar o regulador; muito curto, cuidado com excesso de regulador ou planta travada.</p>
 <h3 id="nawf">2. Nós acima da flor branca (a partir do florescimento)</h3>
 <div class="nawf">${window.NAWFSVG?`<svg viewBox="0 0 200 300">${window.NAWFSVG}</svg>`:""}<div>
 <p><b>Como contar:</b> comece no primeiro nó do ponteiro que já tem uma folha pelo menos do tamanho de uma moeda; ele é o nó 1. Desça contando até o último nó antes da flor branca de primeira posição no ramo.</p>
 <p>Exemplo do desenho: contou 6 nós e a flor branca está no 7º nó, então são <b>6 nós acima da flor branca</b>.</p></div></div>
 <table style="margin-top:4mm"><tr><th>Nós acima da flor branca</th><th>Leitura</th><th>Ação</th></tr>${nw}</table>
 <h3 id="capacao">3. Capação (115 a 130 DAE)</h3>
 <p>Na janela de capação, carrega-se nas doses de regulador para subir a flor branca até o primeiro nó do ponteiro. Considere a carga de estruturas produtivas, a umidade do solo, o corte de chuvas e a previsão de chuva.</p>
 <table><tr><th>Cenário</th><th>Decisão</th></tr>
 <tr class="bad"><td>Pouca chuva prevista e umidade reduzindo</td><td>Capar logo.</td></tr>
 <tr class="ok"><td>Pivô: não falta umidade, boa carga de pegamentos</td><td>Capar.</td></tr>
 <tr class="warn"><td>Pivô com carga baixa</td><td>Pode postergar para recuperar estruturas, já que a umidade está garantida.</td></tr>
 <tr class="warn"><td>Sequeiro com poucos pegamentos (perda por apodrecimento por excesso de chuva ou por pragas) e chuvas adiante</td><td>Postergar a capação para fazer mais nós e recuperar no ponteiro o que foi perdido.</td></tr>
 <tr class="ok"><td>Sequeiro com boa carga e umidade</td><td>Capar na janela.</td></tr></table>
 <p class="nota">Sem chuva não adianta postergar: sem umidade a planta não faz nós nem estruturas. Depois de 130 DAE a capação já passou da janela.</p></div>

 <div class="pg" id="clima"><a class="top" href="#indice">↑ índice</a><h2>Clima: o que tende a aparecer</h2>
 <p>No PDF não dá para digitar a temperatura e a última chuva, então use este guia: veja a <b>temperatura média do dia</b> e há <b>quantos dias choveu pela última vez</b>, ache o cenário mais parecido e olhe os itens em âmbar. Toque no nome para abrir a ficha. No cartão para celular (link), os campos destacam isso automaticamente.</p>
 ${cens}
 <h3>Regra usada para cada problema</h3>
 <table><tr><th>Problema</th><th>Tende a aparecer com</th></tr>${regras}</table>
 <p class="nota">São referências práticas, a validar com o protocolo da fazenda ou da consultoria. Deficiências não entram.</p></div>
 <div class="pg" id="nutrientes"><a class="top" href="#indice">↑ índice</a><h2>Mobilidade dos nutrientes</h2>
 <p>Nutriente <b>móvel</b> na planta: o sintoma começa no terço inferior (folhas velhas). <b>Pouco móvel</b>: começa nas folhas novas e no ponteiro.</p>
 <table><tr><th>Nutriente</th><th>Na planta</th><th>No solo</th><th>Começa</th><th>Fase mais exigente</th></tr>${mob}</table></div>
 <div class="pg"><h2>Fichas: pragas</h2>${list("p",P)}</div>
 <div class="pg"><h2>Fichas: doenças</h2>${list("d",D)}</div>
 <div class="pg"><h2>Fichas: deficiências</h2>${list("f",F)}</div>`;
});
await p.waitForTimeout(800);
await p.pdf({path:path.join(dir,'MIP-Algodao-cartao.pdf'),format:'A4',printBackground:true,outline:true,tagged:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font-size:8px;width:100%;text-align:center;color:#5b6d66">MIP do algodão · <span class="pageNumber"></span>/<span class="totalPages"></span></div>',margin:{top:'14mm',bottom:'16mm',left:'12mm',right:'12mm'}});
await b.close();})();
