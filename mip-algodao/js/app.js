/* MIP Algodão — lógica da interface */
const $=s=>document.querySelector(s),em=$("#em");
try{const v=localStorage.getItem("mipEm");if(v)em.value=v}catch(e){}
let sel=0,gt="p",nawf=6;
const SRC={p:P,d:D,f:F};
const bicKey=i=>W[i][1].some(p=>p[0]==="bic"&&p[2]);
const fmt=d=>d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"});
const emD=()=>{const[y,m,d]=em.value.split("-").map(Number);return new Date(y,m-1,d)};
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const daeHoje=()=>{const t=new Date();t.setHours(0,0,0,0);return Math.round((t-emD())/864e5)};
function curWeek(){const dae=daeHoje();return{dae,w:dae<0?-1:Math.min(20,dae<=7?0:Math.floor((dae-1)/7))}}
const range=i=>i===20?[141,null]:[i===0?0:i*7+1,i*7+7];
/* ficha */
function ficha(t,k){
 const x=SRC[t][k];
 const fotos=(typeof FOTOS!=="undefined"&&FOTOS[k])||[];
 const pics=fotos.map((f,i)=>`<figure><div data-f="${k}:${i}"><img src="${f.arquivo}" alt="${f.legenda}" loading="lazy"></div><figcaption>${f.legenda}${f.credito?` · Foto: ${f.credito}`:""}</figcaption></figure>`).join("")+x.im.map(([a,c])=>`<figure><div class="ilu">${A[a]}</div><figcaption>${c} (ilustração)</figcaption></figure>`).join("");
 const url="https://www.google.com/search?tbm=isch&q="+encodeURIComponent(x.q);
 const rows=t==="f"?[["Como reconhecer",x.rec],["Por onde começa",x.ini],["Mobilidade",`Na planta: <span class="mob ${x.pl}">${x.pl==="m"?"móvel":"pouco móvel"}</span> · No solo: <span class="mob ${x.so}">${x.soT}</span>`],["Fase mais exigente",x.ep],["Para lembrar",x.cur]]
 :[["Como reconhecer",x.rec],[t==="p"?"Onde olhar":"Por onde começa",x.ini],["Clima que favorece",x.cli],[t==="p"?"Ciclo":"Como se espalha",x.cic],["Curiosidade",x.cur]];
 $("#sheet").innerHTML=`<div class="fi"><div class="top"><div><b>${t==="f"?"Deficiência de "+x.n:x.n}</b>${x.s?`<i>${x.s}</i>`:""}</div><button class="x" data-close aria-label="Fechar">×</button></div>
 <div class="pics">${pics}</div>
 <a class="photo" href="${url}" target="_blank" rel="noopener">Ver fotos reais <span>abre busca de imagens fora do cartão</span></a>
 ${t!=="f"&&favor(k)?`<div class="amb">Pelo clima informado (${f1(clima().T)} °C, ${clima().dias} dia(s) sem chuva), este problema tende a aparecer agora.</div>`:""}<div class="lv"><div class="a"><strong>Abaixo do dano</strong>${x.lv[0]}</div><div class="b"><strong>Atenção</strong>${x.lv[1]}</div><div class="c"><strong>Grave</strong>${x.lv[2]}</div></div>
 <div class="rows">${rows.map(r=>`<div><strong>${r[0]}</strong>${r[1]}</div>`).join("")}</div></div>`;
 $("#sheet").classList.add("on");$("#sheet").scrollTop=0;document.body.style.overflow="hidden";$("#sheet .x").focus()}
function closeSheet(){$("#sheet").classList.remove("on");document.body.style.overflow=""}
function zoom(a){$("#zimg").innerHTML=A[a];$("#zoom").classList.add("on")}
function zoomFoto(id){const[k,i]=id.split(":");const f=FOTOS[k][+i];$("#zimg").innerHTML=`<img src="${f.arquivo}" alt="${f.legenda}">`;$("#zoom").classList.add("on")}
$("#sheet").addEventListener("click",e=>{const z=e.target.closest("[data-z]");if(z)return zoom(z.dataset.z);const ph=e.target.closest("[data-f]");if(ph)return zoomFoto(ph.dataset.f);if(e.target.closest("[data-close]")||e.target.id==="sheet")closeSheet()});
$("#zoom").addEventListener("click",()=>$("#zoom").classList.remove("on"));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if($("#zoom").classList.contains("on"))$("#zoom").classList.remove("on");else closeSheet();return}if(e.target.tagName==="INPUT"||e.target.tagName==="SELECT"||$("#sheet").classList.contains("on"))return;if(e.key==="ArrowRight")go(sel+1);if(e.key==="ArrowLeft")go(sel-1)});
/* semanas */
function rulers(){
 $("#phases").innerHTML=PH.map(p=>`<div style="--w:${p[1]}">${p[0]}</div>`).join("");
 const cw=curWeek();
 $("#weeks").innerHTML=W.map((w,i)=>`<button class="${bicKey(i)?"b ":""}${i===cw.w?"now ":""}${i===sel?"sel":""}" data-i="${i}" aria-pressed="${i===sel}" aria-label="Semana ${i+1}">${i===20?"21+":i+1}</button>`).join("");
 $("#hoje").textContent=cw.dae<0?`Emergência em ${-cw.dae} dia(s)`:`Hoje: ${cw.dae} DAE · semana ${cw.w+1}`}
const clima=()=>{const T=parseFloat(($("#tm").value||"").replace(",",".")),c=$("#ch").value;if(!(T>-10)||!c)return null;const[y,m,d]=c.split("-").map(Number),h=new Date();h.setHours(0,0,0,0);const dias=Math.max(0,Math.round((h-new Date(y,m-1,d))/864e5));return{T,dias}};
const favor=k=>{const c=clima();return !!(c&&RISCO[k]&&RISCO[k](c.T,c.dias))};
const chip=(t,k,label,prio)=>`<button class="chip${prio?(k==="bic"?" bic":" k"):""}${t!=="f"&&favor(k)?" am":""}" data-t="${t}" data-k="${k}">${A[SRC[t][k].im[0][0]]}<span>${label}</span>${t!=="f"&&favor(k)?"<em>favorecido</em>":""}</button>`;
const block=(title,items)=>items.length?`<div class="sec"><h3>${title}</h3><div class="chips">${items.join("")}</div></div>`:"";
function card(){
 const w=W[sel],[a,b]=range(sel),d0=add(emD(),a),per=b?`${fmt(d0)} a ${fmt(add(emD(),b))}`:`a partir de ${fmt(d0)}`;
 $("#card").innerHTML=`<div class="head"><div class="wk"><small>Semana</small>${sel===20?"21+":sel+1}</div><div><div class="ph">${w[0]}</div><div class="meta">${b?a+"–"+b:a+"+"} DAE · ${per}</div></div><div class="nav"><button id="pv" aria-label="Semana anterior" ${sel===0?"disabled":""}>‹</button><button id="nx" aria-label="Próxima semana" ${sel===20?"disabled":""}>›</button></div></div>`+
 block("Pragas em foco (amarelo = prioridade)",w[1].map(p=>chip("p",p[0],p[1],p[2])))+
 block("Doenças",w[2].map(k=>chip("d",k,D[k].n)))+
 block("Deficiências mais comuns nesta fase",w[3].map(k=>chip("f",k,F[k].n)))+
 (w[4].length?`<div class="sec"><h3>Crescimento e outros pontos</h3><div class="chips">${w[4].map(x=>x.startsWith(R)?`<a class="tag r" href="#regulador">${x.slice(2)}</a>`:`<span class="tag">${x}</span>`).join("")}</div></div>`:"")+
 `<div class="tip">${w[5]}</div>`}
function climaTxt(){const c=clima(),el=$("#clima");try{localStorage.setItem("mipClima",JSON.stringify([$("#tm").value,$("#ch").value]))}catch(e){}
 if(!c){el.textContent="Informe temperatura e última chuva para destacar em âmbar o que tende a aparecer.";return}
 const ks=[...Object.keys(P),...Object.keys(D)].filter(favor).map(k=>(P[k]||D[k]).n);
 el.textContent=`${f1(c.T)} °C · ${c.dias===0?"choveu hoje":c.dias+" dia(s) sem chuva"} → favorece: ${ks.length?ks.join(", "):"nenhum problema em especial"}.`}
["#tm","#ch"].forEach(id=>$(id).addEventListener("input",()=>{climaTxt();card()}));
try{const v=JSON.parse(localStorage.getItem("mipClima")||"null");if(v){$("#tm").value=v[0];$("#ch").value=v[1]}}catch(e){}
function go(i){sel=Math.max(0,Math.min(20,i));rulers();card()}
$("#weeks").addEventListener("click",e=>{const b=e.target.closest("button");if(b)go(+b.dataset.i)});
$("#card").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.id==="pv")go(sel-1);else if(b.id==="nx")go(sel+1);else if(b.dataset.k)ficha(b.dataset.t,b.dataset.k)});
/* guia */
function gal(){
 const S=SRC[gt];
 $("#grid").innerHTML=Object.keys(S).map(k=>`<button class="tile" data-k="${k}">${A[S[k].im[0][0]]}${S[k].n}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("sel",b.dataset.t===gt))}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b){gt=b.dataset.t;gal()}});
$("#grid").addEventListener("click",e=>{const b=e.target.closest("button");if(b)ficha(gt,b.dataset.k)});
$("#mtab").innerHTML=Object.keys(F).map(k=>{const x=F[k];return`<tr><td data-l="Nutriente"><b>${x.n}</b></td><td data-l="Na planta"><span class="mob ${x.pl}">${x.pl==="m"?"móvel":"pouco móvel"}</span></td><td data-l="No solo">${x.soT}</td><td data-l="Começa">${x.ini}</td><td data-l="Mais exigente">${x.ep}</td></tr>`}).join("");
/* crescimento */
const num=id=>parseFloat(($(id).value||"").replace(",","."));
const f1=v=>v.toLocaleString("pt-BR",{maximumFractionDigits:1});
const f2=v=>v.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
function growth(){
 const h1=num("#h1"),h0=num("#h0"),d=num("#dd"),n1=num("#n1"),n0=num("#n0");
 if(!(h1>0)||!(h0>=0)||!(d>0)){$("#gro").innerHTML=`<div class="out">Preencha altura de hoje, altura anterior e dias entre medições.</div>`;return}
 const r=(h1-h0)/d;let c,t,m;
 if(r<0.8){c="bad";t="Travado";m="Crescimento abaixo de 0,8 cm/dia. Verificar umidade do solo, nutrição, pragas e se o regulador está pesado; reduzir ou suspender o regulador até a planta voltar a crescer."}
 else if(r<=1.2){c="ok";t="Faixa ideal";m="Crescimento entre 0,8 e 1,2 cm/dia. Manter o manejo de regulador, buscando entrenós de ~5 cm."}
 else{c="warn";t="Vigor alto";m="Acima de 1,2 cm/dia: planta com vigor, o que é bom. Ajustar o regulador para segurar entrenós em ~5 cm e evitar dossel fechado demais (mais ramulária, mancha-alvo e podridão)."}
 let en="";
 if(n1>n0&&n0>0){const e=(h1-h0)/(n1-n0);en=entr(e,"Entrenó dos nós novos")}
 else if(n1>0){en=entr(h1/n1,"Entrenó médio da planta")}
 $("#gro").innerHTML=`<div class="out ${c}"><span class="big">${f2(r)}</span> cm/dia<b>${t}</b><p>${m}</p></div>${en}`}
function entr(e,lab){let c,m;
 if(e>5.5){c="warn";m="Entrenós mais longos que 5 cm: reforçar o regulador."}
 else if(e>=4.5){c="ok";m="Entrenós perto de 5 cm: no alvo."}
 else{c="bad";m="Entrenós curtos: cuidado com excesso de regulador ou planta travada."}
 return`<div class="out ${c}"><span class="big">${f1(e)}</span> cm<b>${lab}</b><p>${m}</p></div>`}
["#h1","#h0","#dd","#n1","#n0"].forEach(id=>$(id).addEventListener("input",growth));
/* NAWF */
const NW={3:["bad","Planta em cut-out","4 nós ou menos: a planta está entrando em cut-out. Se ainda quiser nós novos, tirar o regulador imediatamente e entrar com adubação foliar para recuperar a planta, voltar a crescer e afastar a flor branca do ponteiro até 6 nós."],
4:["bad","Entrando em cut-out","4 nós ou menos: a planta está entrando em cut-out. Se ainda quiser nós novos, tirar o regulador imediatamente e entrar com adubação foliar para recuperar a planta, voltar a crescer e afastar a flor branca do ponteiro até 6 nós."],
5:["warn","Atenção","5 nós: reduzir ou tirar o regulador temporariamente para a planta recuperar a distância entre a flor branca e o ponteiro."],
6:["ok","Crescimento saudável","6 nós acima da flor branca: equilíbrio entre crescimento e carga. Manter o manejo."],
7:["warn","Atenção: vigor","7 nós: atenção para necessidade de regulador; a planta está crescendo mais rápido do que a flor sobe."],
8:["warn","Vigor alto","8 ou mais nós: vigor alto; reforçar o regulador para segurar o crescimento."]};
function nseg(){$("#nseg").innerHTML=[3,4,5,6,7,8].map(n=>`<button class="${n===nawf?"sel":""}" data-n="${n}">${n===3?"≤3":n===8?"8+":n}</button>`).join("");
 const[c,t,m]=NW[nawf];const dae=num("#cdae");
 const late=dae>=115?`<p><strong>Já estamos com ${dae} DAE:</strong> na janela de capação, o objetivo muda: carregar regulador e subir a flor branca até o ponteiro (veja o item 3).</p>`:"";
 $("#nout").innerHTML=`<div class="out ${c}"><b>${t}</b><p>${m}</p>${late}</div>`}
$("#nseg").addEventListener("click",e=>{const b=e.target.closest("button");if(b){nawf=+b.dataset.n;nseg()}});
$("#nawfsvg").innerHTML=(()=>{let s=`<path d="M100 290V22" stroke="#5b8a3c" stroke-width="5"/>`;
 for(let i=0;i<8;i++){const y=40+i*32,side=i%2?1:-1,x2=100+side*44;
  s+=`<circle cx="100" cy="${y}" r="5" fill="#2f7a44"/><path d="M100 ${y}L${x2} ${y-10}" stroke="#5b8a3c" stroke-width="3"/>`+
  (i<6?`<g transform="translate(${x2-50*.3} ${y-10-74*.3}) scale(.3)"><path d="${LF}" fill="#5ea66e" stroke="#2d6b3c" stroke-width="3"/></g>`:"")+
  (i<6?`<circle cx="${100-side*20}" cy="${y}" r="11" fill="#2f8f5b"/><text x="${100-side*20}" y="${y+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" font-family="Inter">${i+1}</text>`:"")}
 const y7=40+6*32;
 s+=`<g transform="translate(56 ${y7-10})">${[0,72,144,216,288].map(a=>`<ellipse rx="7" ry="12" fill="#fffdf2" stroke="#c9c19a" transform="rotate(${a}) translate(0 -9)"/>`).join("")}<circle r="4" fill="#f3d36a"/></g>`;
 s+=`<text x="112" y="${y7+4}" font-size="11" font-weight="700" fill="#13231d" font-family="Inter">7º nó:</text><text x="112" y="${y7+18}" font-size="11" font-weight="700" fill="#13231d" font-family="Inter">flor branca</text>`;
 s+=`<circle cx="100" cy="24" r="7" fill="#7cbf5a"/><text x="134" y="14" font-size="9" fill="#2d6b3c" font-family="Inter">folha ≥ moeda</text><text x="134" y="25" font-size="9" fill="#2d6b3c" font-family="Inter">= nó 1</text>`;
 return s})();
/* capação */
function cap(){
 const dae=num("#cdae"),sis=$("#csis").value,car=$("#ccar").value,chu=$("#cchu").value,umi=$("#cumi").value;let c,t,m;
 if(!(dae>=0)){$("#cout").innerHTML="";return}
 if(dae<115){c="";t="Fora da janela";m=`Com ${dae} DAE ainda é cedo para capar. Siga o indicador de nós acima da flor branca (alvo de 6 nós). A janela de capação é de 115 a 130 DAE.`}
 else if(sis==="p"){if(car==="b"){c="ok";t="Capar";m="No pivô, com boa carga de estruturas: carregar nas doses de regulador e subir a flor branca até o ponteiro."}else{c="warn";t="Pode postergar";m="No pivô a umidade está garantida. Com carga baixa, dá para segurar a capação, fazer mais nós e recuperar estruturas no ponteiro."}}
 else if(chu==="n"||(umi==="r"&&chu==="n")){c="bad";t="Capar logo";m="No sequeiro, com pouca chuva prevista e umidade caindo, a planta não vai fazer novos nós nem estruturas. Capar logo para concentrar a energia nas maçãs que já existem."}
 else if(car==="r"){c="warn";t="Postergar a capação";m="Sequeiro com carga baixa (perdas por apodrecimento ou pragas) e chuvas adiante: postergar a capação para fazer mais nós e recuperar no ponteiro o que foi perdido. Acompanhar se a chuva prevista se confirma."}
 else{c="ok";t="Capar na janela";m="Sequeiro com boa carga e umidade: capar dentro da janela, carregando regulador para subir a flor branca até o ponteiro."}
 if(dae>130&&c!==""){m+=" Atenção: já passou de 130 DAE."}
 $("#cout").innerHTML=`<div class="out ${c}"><b>${t}</b><p>${m}</p></div>`}
["#cdae","#csis","#ccar","#cchu","#cumi"].forEach(id=>$(id).addEventListener("input",()=>{cap();nseg()}));
em.addEventListener("change",()=>{try{localStorage.setItem("mipEm",em.value)}catch(e){}const c=curWeek();$("#cdae").value=Math.max(0,c.dae);cap();go(c.w<0?0:c.w)});
const c0=curWeek();$("#cdae").value=Math.max(0,c0.dae);
go(c0.w<0?0:c0.w);climaTxt();gal();growth();nseg();cap();
