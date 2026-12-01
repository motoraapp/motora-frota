// Música (01/12/2026): aba "Música" no Nossa casinha (só no app de fora; a placa não muda).
// Toca rádios ao vivo e músicas completas por streaming, de graça e sem conta, usando projetos open source do GitHub:
//  • Rádios ao vivo (padrão): segler-alex/radiobrowser-api-rust (https://github.com/segler-alex/radiobrowser-api-rust) — 40 mil+ rádios do Brasil e do mundo;
//  • Músicas: sumitkolhe/jiosaavn-api (https://github.com/sumitkolhe/jiosaavn-api) — vários servidores espelho + opção de servidor próprio;
//  • Audius: AudiusProject/audius-protocol (https://github.com/AudiusProject/audius-protocol) — plataforma open source de música livre;
//  • Internet Archive: selos independentes e músicas Creative Commons (archive.org/details/netlabels).
// Nada carrega antes de abrir a aba (os botões do ar e da TV continuam rápidos). Curtidas ficam só neste celular.
(function(){
const $=i=>document.getElementById(i),abas=document.querySelector('.abas'),tv=$('pTv');if(!abas||!tv)return;
const APP='nossa-casinha';
// Ponte no servidor (função ar-musica do Supabase): o iPhone dá "Load failed" falando direto com esses catálogos; se a ponte falhar, tenta direto.
const PONTE='https://epswrtcwszhbapaxdpzz.supabase.co/functions/v1/ar-musica';
const ler=(k,d)=>{try{const v=localStorage.getItem('mus.'+k);return v?JSON.parse(v):d}catch(e){return d}};
const gravar=(k,v)=>{try{localStorage.setItem('mus.'+k,JSON.stringify(v))}catch(e){}};
const dec=s=>{if(!s||!/&[#a-z0-9]+;/i.test(s))return s||'';const e=document.createElement('textarea');e.innerHTML=s;return e.value};
const fetchT=(u,o,ms)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||7000);return fetch(u,Object.assign({},o,{signal:c.signal})).finally(()=>clearTimeout(t))};
async function viaPonte(par,ms){const u=new URL(PONTE);for(const k in par)if(par[k])u.searchParams.set(k,par[k]);
 const r=await fetchT(u,{},ms||15000);if(!r.ok)throw new Error('servidores ocupados no momento ('+r.status+').');return r.json()}
try{const v=localStorage.getItem('mus.servidor');if(v&&!localStorage.getItem('mus.srv'))localStorage.setItem('mus.srv',v)}catch(e){}
const P={mus:'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',play:'M7 4v16l13-8z',pause:'M7 4h4v16H7zM14 4h4v16h-4z',
 prev:'M18 5v14L8 12zM6 5v14',next:'M6 5v14l10-7zM18 5v14',shuf:'M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5',rep:'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
 like:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z'};
const ic=(k,ch)=>'<svg viewBox="0 0 24 24" aria-hidden="true"'+(ch?' class="ch"':'')+'><path d="'+P[k]+'"/></svg>';

/* ---------- Fontes de música ---------- */
const radio={nome:'Rádios',
 bases:['https://de1.api.radio-browser.info/json','https://de2.api.radio-browser.info/json','https://fi1.api.radio-browser.info/json'],
 generos:['Brasil','Sertanejo','MPB','Pagode','Funk','Pop','Rock','Flashback','Românticas','Eletrônica','Lo-Fi','Gospel','Jazz','Clássica','Dormir'],
 tags:{Sertanejo:{tag:'sertanejo',cc:'BR'},MPB:{tag:'mpb',cc:'BR'},Pagode:{tag:'pagode',cc:'BR'},Funk:{tag:'funk',cc:'BR'},
  Pop:{tag:'pop',cc:'BR'},Rock:{tag:'rock',cc:'BR'},Flashback:{tag:'flashback',cc:'BR'},'Românticas':{tag:'romantic',cc:'BR'},
  'Eletrônica':{tag:'electronic'},'Lo-Fi':{tag:'lofi'},Gospel:{tag:'gospel',cc:'BR'},Jazz:{tag:'jazz'},'Clássica':{tag:'classical'},Dormir:{tag:'sleep'}},
 async pegar(par){
  let ult=null;
  const fontes=[()=>viaPonte(Object.assign({s:'rb'},par))].concat(this.bases.map(b=>async()=>{
    const u=new URL(b+'/stations/search');
    u.searchParams.set('hidebroken','true');u.searchParams.set('order','clickcount');u.searchParams.set('reverse','true');u.searchParams.set('limit','60');
    for(const k in par)if(par[k])u.searchParams.set(k,par[k]);
    const r=await fetchT(u,{},7000);if(!r.ok)throw new Error('rádios não responderam ('+r.status+').');return r.json()}));
  for(const pegarLista of fontes){
   try{
    const raw=await pegarLista(),vistos=new Set(),out=[];
    if(!Array.isArray(raw))throw new Error('resposta estranha das rádios.');
    for(const s of raw){
     const st=s.url_resolved||s.url||'';
     if(!/^https:\/\//i.test(st)||vistos.has(st))continue;
     vistos.add(st);
     const tags=(s.tags||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,2).join(' · ');
     const sub=[s.countrycode,tags].filter(Boolean).join(' · ');
     out.push({id:'rb:'+s.stationuuid,f:'rb',raw:s.stationuuid,titulo:(s.name||'Rádio').trim(),artista:sub||'Rádio ao vivo',
      capa:/^https:\/\//i.test(s.favicon||'')?s.favicon:'',dur:0,vivo:true,stream:st});
     if(out.length>=35)break;
    }
    return out;
   }catch(e){ult=e}
  }
  throw ult||new Error('não foi possível carregar as rádios.');
 },
 alta(g){
  if(!g||g==='Brasil')return this.pegar({countrycode:'BR'});
  const c=this.tags[g]||{tag:g.toLowerCase()};
  return this.pegar(c.cc?{tag:c.tag,countrycode:c.cc}:{tag:c.tag});
 },
 buscar(q){return this.pegar({name:q})},
 async url(t){if(!t.stream)throw new Error('sem link da rádio');return t.stream}};

const saavn={nome:'Músicas',
 basesPadrao:['https://melotune.harshbits.com/api','https://jio-saavn-api-sigma.vercel.app/api','https://saavn.sumit.co/api','https://saavn.dev/api'],
 generos:['Destaques','Brasil','Sertanejo','MPB','Pagode','Funk','Pop','Rock','Eletrônica','Lo-Fi','Hip-Hop','Românticas','Gospel','Jazz','Clássica','Dormir'],
 qGen:{Destaques:'top hits',Brasil:'musica brasileira',Sertanejo:'sertanejo',MPB:'mpb brasil',Pagode:'pagode samba',Funk:'funk brasil',
  Pop:'pop hits',Rock:'rock classics','Eletrônica':'electronic dance','Lo-Fi':'lofi chill','Hip-Hop':'hip hop hits',
  'Românticas':'romanticas',Gospel:'gospel louvor',Jazz:'smooth jazz','Clássica':'classical piano',Dormir:'sleep relaxing'},
 listaBases(){
  const p=ler('srv','').trim().replace(/\/+$/,'');
  return p?[p,...this.basesPadrao]:this.basesPadrao;
 },
 async pegar(cam,par){
  let ult=null;
  try{const id=cam.startsWith('/songs/')?decodeURIComponent(cam.slice(7)):'';const j=await viaPonte({s:'sv',q:par.query,id,b:ler('srv','')},20000);return j.data||j}catch(e){ult=e}
  for(const b of this.listaBases()){
   try{
    const u=new URL(b+cam);for(const k in par)if(par[k]!==undefined&&par[k]!=='')u.searchParams.set(k,par[k]);
    const r=await fetchT(u,{},6000);
    if(r.status===429||r.status===403){ult=new Error('servidores públicos ocupados no momento. Use Rádios ou Audius, ou configure um servidor próprio em Ajustes.');continue}
    if(!r.ok){ult=new Error('servidor não respondeu ('+r.status+').');continue}
    const j=await r.json();return j.data||j;
   }catch(e){ult=e}
  }
  throw ult||new Error('catálogo ocupado no momento. Use Rádios, Audius ou Archive.');
 },
 melhor(arr,pref){
  if(!Array.isArray(arr)||!arr.length)return '';
  for(const q of pref){const x=arr.find(i=>i&&i.quality===q&&(i.url||i.link));if(x)return x.url||x.link}
  const u=arr[arr.length-1];return (u&&(u.url||u.link))||'';
 },
 mapa(t){
  const stream=this.melhor(t.downloadUrl,['320kbps','160kbps','96kbps','48kbps']);
  if(!stream)return null;
  const capa=this.melhor(t.image,['500x500','150x150']);
  const arts=(t.artists&&Array.isArray(t.artists.primary)&&t.artists.primary.length)
   ?t.artists.primary.map(a=>dec(a.name)).filter(Boolean).join(', ')
   :dec(t.primaryArtists||'Desconhecido');
  return{id:'sv:'+t.id,f:'sv',raw:t.id,titulo:dec(t.name||t.title||'Sem título'),artista:arts||'Desconhecido',
   capa,dur:Number(t.duration)||0,stream,link:t.url||''};
 },
 async buscar(q){
  const d=await this.pegar('/search/songs',{query:q,page:0,limit:30});
  return ((d&&d.results)||[]).map(t=>this.mapa(t)).filter(Boolean);
 },
 alta(g){return this.buscar(this.qGen[g]||g||'top hits')},
 async url(t){
  if(t.stream)return t.stream;
  const d=await this.pegar('/songs/'+encodeURIComponent(t.raw),{});
  const s=Array.isArray(d)?d[0]:d,m=s&&this.mapa(s);
  if(!m||!m.stream)throw new Error('sem áudio');
  t.stream=m.stream;return m.stream;
 }};

const audius={nome:'Audius',base:'https://api.audius.co/v1',
 generos:['Todos','Electronic','Hip-Hop/Rap','Pop','Rock','R&B/Soul','Lo-Fi','Alternative','Latin','Jazz','House','Ambient','Acoustic','Classical','Reggae','Funk'],
 async pegar(cam,par){const u=new URL(this.base+cam);u.searchParams.set('app_name',APP);for(const k in par)if(par[k])u.searchParams.set(k,par[k]);
  const ch=ler('chave',''),r=await fetchT(u,{headers:ch?{Authorization:'Bearer '+ch}:{}},7000);
  if(r.status===401||r.status===403)throw new Error('o Audius pediu uma chave. Veja "Ajustes da música" lá embaixo.');
  if(!r.ok)throw new Error('o Audius não respondeu ('+r.status+').');return (await r.json()).data||[]},
 mapa(t){return{id:'au:'+t.id,f:'au',raw:t.id,titulo:t.title,artista:(t.user&&t.user.name)||'Desconhecido',
  capa:(t.artwork&&(t.artwork['480x480']||t.artwork['150x150']))||'',dur:t.duration||0,link:'https://audius.co'+(t.permalink||'')}},
 async alta(g){return (await this.pegar('/tracks/trending',{time:'week',genre:g==='Todos'?'':g})).filter(t=>t.is_streamable!==false).map(t=>this.mapa(t))},
 async buscar(q){return (await this.pegar('/tracks/search',{query:q})).filter(t=>t.is_streamable!==false).map(t=>this.mapa(t))},
 async url(t){const u=new URL(this.base+'/tracks/'+t.raw+'/stream');u.searchParams.set('app_name',APP);const ch=ler('chave','');if(ch)u.searchParams.set('api_key',ch);return u.href}};

const archive={nome:'Internet Archive',
 generos:['Todos','Electronic','Jazz','Rock','Hip Hop','Classical','Ambient','Folk','Blues','Lo-fi','Chiptune'],
 async achar(q){const u=new URL('https://archive.org/advancedsearch.php');
  u.searchParams.set('q','('+q+') AND mediatype:audio AND (collection:netlabels OR collection:opensource_audio OR licenseurl:*creativecommons*)');
  ['identifier','title','creator'].forEach(f=>u.searchParams.append('fl[]',f));u.searchParams.set('sort[]','downloads desc');u.searchParams.set('rows','40');u.searchParams.set('output','json');
  const r=await fetchT(u,{},8000);if(!r.ok)throw new Error('o Internet Archive não respondeu ('+r.status+').');
  const um=v=>Array.isArray(v)?v[0]:v;
  return ((await r.json()).response||{docs:[]}).docs.map(d=>({id:'ia:'+d.identifier,f:'ia',raw:d.identifier,titulo:um(d.title)||d.identifier,
   artista:um(d.creator)||'Internet Archive',capa:'https://archive.org/services/img/'+d.identifier,dur:0,link:'https://archive.org/details/'+d.identifier}))},
 alta(g){return this.achar(g&&g!=='Todos'?'subject:"'+g+'"':'collection:netlabels')},
 buscar(q){return this.achar(q.replace(/[()"]/g,' '))},
 async url(t){const base='https://archive.org/download/'+t.raw+'/';if(t.arq)return base+encodeURIComponent(t.arq);
  const m=await (await fetchT('https://archive.org/metadata/'+encodeURIComponent(t.raw),{},8000)).json();
  const fs=(m.files||[]).filter(f=>/\.mp3$/i.test(f.name)),a=fs.find(f=>/MP3/.test(f.format||''))||fs[0];
  if(!a)throw new Error('sem MP3');t.arq=a.name;if(a.title)t.titulo=a.title;if(a.length)t.dur=parseFloat(a.length)||0;return base+encodeURIComponent(a.name)}};

const F={rb:radio,sv:saavn,au:audius,ia:archive};

/* ---------- Visual (mesmo padrão do app: escuro, blocos translúcidos, azul #0a84ff) ---------- */
const st=document.createElement('style');st.textContent=
'#pMus{width:100%;max-width:420px;display:flex;flex-direction:column;gap:14px}#pMus svg,#aba-mus svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
'#pMus button{min-height:44px}#aba-mus:focus-visible,#pMus button:focus-visible,#pMus input:focus-visible{outline:2px solid #0a84ff;outline-offset:2px}'+
'.mseg{display:flex;gap:2px;padding:3px;background:rgba(118,118,128,.24);border-radius:12px;overflow-x:auto;scrollbar-width:none}.mseg::-webkit-scrollbar{display:none}'+
'.mseg button{flex:1 0 auto;border-radius:9px;background:none;color:#a1a1a6;font-weight:600;padding:0 10px;font-size:14px;white-space:nowrap}.mseg button[aria-pressed=true]{background:#636366;color:#f5f5f7}'+
'#mBusca{width:100%;min-height:44px;font-size:16px;border-radius:12px;border:0;padding:0 14px;background:rgba(255,255,255,.1);color:#f5f5f7}'+
'.mgen{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -2px;padding:0 2px}.mgen::-webkit-scrollbar{display:none}'+
'.mgen button{flex:none;border-radius:999px;padding:0 14px;background:rgba(255,255,255,.1);color:#f5f5f7;font-size:14px}.mgen button[aria-pressed=true]{background:#f5f5f7;color:#10141c;font-weight:600}'+
'.mtoc{display:none;background:rgba(255,255,255,.07);border-radius:18px;padding:14px;gap:12px;flex-direction:column}.mtoc.on{display:flex}.mtoc.vivo #mBar{display:none}'+
'.mtop{display:flex;gap:12px;align-items:center}.mtop img{width:64px;height:64px;border-radius:10px;object-fit:cover;background:#2c2c2e;flex:none}'+
'.mtxt{flex:1;min-width:0}.mtxt b,.mtxt span,.mi b,.mi span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mtxt b{font-size:17px}.mtxt span,.mi span{color:#a1a1a6;font-size:14px}'+
'#mBar{width:100%;accent-color:#0a84ff;margin:0}.mtem{display:flex;justify-content:space-between;color:#a1a1a6;font-size:12px;font-variant-numeric:tabular-nums;margin-top:-6px}.mtoc.vivo .mtem{margin-top:0}'+
'.mctl{display:flex;justify-content:space-between;align-items:center}.mctl button{width:48px;height:48px;border-radius:50%;background:none;color:#f5f5f7;display:grid;place-items:center;padding:0}'+
'.mctl .mpp{width:60px;height:60px;background:#f5f5f7;color:#10141c}.mctl .mpp svg{fill:currentColor;stroke:none;width:26px;height:26px}.mctl button[aria-pressed=true]{color:#0a84ff}'+
'.mlk{width:44px;height:44px;border-radius:50%;background:none;color:#a1a1a6;display:grid;place-items:center;padding:0;flex:none}.mlk[aria-pressed=true]{color:#ff375f}.mlk[aria-pressed=true] svg{fill:currentColor}'+
'#mTit{font-size:20px;font-weight:700;margin:4px 0 0}#mMsg{color:#a1a1a6;font-size:14px;margin:0;min-height:0}'+
'.mlis{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}.mlis li{display:flex;align-items:center;gap:6px;border-radius:12px}'+
'.mlis .mi{flex:1;min-width:0;display:flex;align-items:center;gap:12px;text-align:left;background:none;color:#f5f5f7;padding:6px;border-radius:12px}'+
'.mlis .mi img{width:48px;height:48px;border-radius:8px;object-fit:cover;background:#2c2c2e;flex:none}.mlis .mi div{min-width:0}.mlis li.toca .mi b{color:#0a84ff}'+
'.mfx{display:flex;flex-direction:column;gap:2px}.mvz{color:#a1a1a6;font-size:14px;padding:8px 6px}'+
'#mAj p{color:#a1a1a6;font-size:14px}#mAj input{width:100%;min-height:44px;font-size:16px;border-radius:12px;border:0;padding:0 14px;background:rgba(255,255,255,.1);color:#f5f5f7}'+
'#mChF,#mSrvF{flex-wrap:nowrap;margin-top:8px}#mChF input,#mSrvF input{flex:1;min-width:0}#mChF button,#mSrvF button{flex:none;padding:0 16px}'+
'@media(max-width:360px){#aba-mus svg{display:none}}'+
'.mesq{height:60px;border-radius:12px;background:rgba(255,255,255,.07)}';
document.head.append(st);

const bt=document.createElement('button');bt.setAttribute('role','tab');bt.id='aba-mus';bt.setAttribute('aria-controls','pMus');bt.innerHTML=ic('mus')+'Música';abas.append(bt);
const px=document.createElement('div');px.id='pMus';px.setAttribute('role','tabpanel');px.setAttribute('aria-labelledby','aba-mus');px.hidden=true;
($('pBox')||tv).after(px);
px.innerHTML=
 '<div class="mtoc" id="mToc" aria-label="Tocando agora"><div class="mtop"><img id="mCapa" alt=""><div class="mtxt"><b id="mNome"></b><span id="mArt"></span></div>'+
  '<button class="mlk" id="mLk" aria-label="Curtir" aria-pressed="false">'+ic('like')+'</button></div>'+
  '<input id="mBar" type="range" min="0" max="1000" value="0" aria-label="Posição da música"><div class="mtem"><span id="mCur">0:00</span><span id="mDur">0:00</span></div>'+
  '<div class="mctl"><button id="mShuf" aria-label="Ordem aleatória" aria-pressed="false">'+ic('shuf')+'</button><button id="mAnt" aria-label="Anterior">'+ic('prev')+'</button>'+
  '<button class="mpp" id="mPP" aria-label="Tocar">'+ic('play')+'</button><button id="mProx" aria-label="Próxima">'+ic('next')+'</button>'+
  '<button id="mRep" aria-label="Repetir: desligado" aria-pressed="false">'+ic('rep')+'</button></div></div>'+
 '<div class="mseg" role="group" aria-label="De onde vêm as músicas"><button data-f="rb">Rádios</button><button data-f="sv">Músicas</button><button data-f="au">Audius</button><button data-f="ia">Archive</button><button data-f="lk">Curtidas</button></div>'+
 '<form id="mForm" role="search"><input id="mBusca" type="search" enterkeyhint="search" autocomplete="off" placeholder="Buscar rádio ou estilo" aria-label="Buscar música ou rádio"></form>'+
 '<div class="mgen" id="mGen" role="group" aria-label="Estilo"></div>'+
 '<h2 id="mTit"></h2><p id="mMsg" role="status" aria-live="polite"></p><ul class="mlis" id="mLis"></ul>'+
 '<details id="mAj"><summary>Ajustes da música</summary><p><b>Rádios</b> usa o Radio Browser (40 mil+ estações ao vivo, sem limite). <b>Músicas</b> tenta vários espelhos abertos da JioSaavn API; se quiser seu próprio servidor sem limite de uso, cole o endereço abaixo (ex.: <code>https://seu-app.vercel.app/api</code>).</p>'+
 '<form id="mSrvF" class="r"><input id="mSrv" type="url" autocomplete="off" placeholder="Servidor próprio de Músicas (opcional)" aria-label="Servidor próprio de Músicas"><button>Salvar</button></form>'+
 '<form id="mChF" class="r"><input id="mCh" type="password" autocomplete="off" placeholder="Chave do Audius (opcional)" aria-label="Chave do Audius"><button>Salvar</button></form></details>';
const au=document.createElement('audio');au.preload='none';px.append(au);

/* ---------- Estado ---------- */
const fonteSalva=ler('fonte3','rb');
const fIni=(fonteSalva==='lk'||F[fonteSalva])?fonteSalva:'rb';
const E={f:fIni,g:F[fIni]?F[fIni].generos[0]:'Todos',q:'',lista:[],fila:[],i:-1,curt:ler('curtidas',[]),alea:ler('alea',false),rep:ler('rep','nao')};
const atual=()=>E.fila[E.i];
const curtiu=t=>E.curt.some(x=>x.id===t.id);
const tempo=s=>!isFinite(s)||s<=0?'0:00':Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const capa=(img,src)=>{img.onerror=()=>{img.onerror=null;img.removeAttribute('src')};if(src)img.src=src;else img.removeAttribute('src')};
const msg=t=>{$('mMsg').textContent=t||''};

function pintarLista(){const ul=$('mLis'),a=atual();ul.innerHTML='';
 if(!E.lista.length){if(E.f==='lk')ul.innerHTML='<li class="mvz">Toque no coração de uma música ou rádio para guardar aqui.</li>';return}
 E.lista.forEach((t,i)=>{const li=document.createElement('li');if(a&&a.id===t.id)li.className='toca';
  li.innerHTML='<button class="mi"><img alt="" loading="lazy"><div><b></b><span></span></div></button><button class="mlk" aria-pressed="'+curtiu(t)+'">'+ic('like')+'</button>';
  capa(li.querySelector('img'),t.capa);li.querySelector('b').textContent=t.titulo;
  li.querySelector('span').textContent=t.artista+(t.vivo?' · Ao vivo':t.dur?' · '+tempo(t.dur):'');
  li.querySelector('.mi').setAttribute('aria-label','Tocar '+t.titulo+', de '+t.artista);
  li.querySelector('.mlk').setAttribute('aria-label',(curtiu(t)?'Tirar das curtidas: ':'Curtir: ')+t.titulo);
  li.querySelector('.mi').onclick=()=>tocarDe(E.lista,i);li.querySelector('.mlk').onclick=()=>curtir(t);ul.append(li)})}

function pintarTocando(){const t=atual();$('mToc').classList.toggle('on',!!t);$('mToc').classList.toggle('vivo',!!(t&&t.vivo));if(!t)return;
 capa($('mCapa'),t.capa);$('mNome').textContent=t.titulo;$('mArt').textContent=t.artista;
 if(t.vivo){$('mCur').textContent='Ao vivo';$('mDur').textContent='Rádio'}
 const pa=!au.paused;$('mPP').innerHTML=ic(pa?'pause':'play');$('mPP').setAttribute('aria-label',pa?'Pausar':'Tocar');
 $('mLk').setAttribute('aria-pressed',curtiu(t));$('mLk').setAttribute('aria-label',curtiu(t)?'Tirar das curtidas':'Curtir');
 $('mShuf').setAttribute('aria-pressed',E.alea);$('mRep').setAttribute('aria-pressed',E.rep!=='nao');
 $('mRep').setAttribute('aria-label','Repetir: '+{nao:'desligado',todas:'todas',uma:'só esta'}[E.rep]);$('mRep').style.opacity=E.rep==='uma'?'.75':''}

function pintarTopo(){for(const b of px.querySelectorAll('.mseg button'))b.setAttribute('aria-pressed',b.dataset.f===E.f);
 const gen=$('mGen');gen.innerHTML='';gen.hidden=E.f==='lk';$('mForm').hidden=E.f==='lk';
 $('mBusca').placeholder=E.f==='rb'?'Buscar rádio ou estilo':'Buscar música ou artista';
 if(E.f!=='lk')F[E.f].generos.forEach(g=>{const b=document.createElement('button');b.textContent=g;b.setAttribute('aria-pressed',g===E.g&&!E.q);
  b.onclick=()=>{E.g=g;E.q='';$('mBusca').value='';pintarTopo();carregar()};gen.append(b)})}

let pedido=0;
async function carregar(){const n=++pedido;msg('');
 if(E.f==='lk'){$('mTit').textContent='Curtidas';E.lista=E.curt.slice();pintarLista();return}
 const fo=F[E.f];
 $('mTit').textContent=E.q?'Resultados para "'+E.q+'"':
  E.f==='rb'?(E.g==='Brasil'?'Rádios do Brasil':'Rádios · '+E.g):
  E.f==='sv'?(E.g==='Destaques'?'Destaques':E.g):
  E.g!=='Todos'?E.g:(E.f==='au'?'Em alta nesta semana':'Mais ouvidas');
 $('mLis').innerHTML='<li class="mesq"></li>'.repeat(5);
 try{const l=E.q?await fo.buscar(E.q):await fo.alta(E.g);if(n!==pedido)return;E.lista=l;if(!l.length)msg('Nada encontrado.');pintarLista()}
 catch(e){if(n!==pedido)return;E.lista=[];pintarLista();msg('Não deu para carregar: '+(e.message||'sem internet?'))}}

/* ---------- Tocar ---------- */
function tocarDe(lista,i){erros=0;let f=lista.slice(),k=i;
 if(E.alea){const p=f.splice(i,1)[0];for(let j=f.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[f[j],f[r]]=[f[r],f[j]]}f=[p,...f];k=0}
 E.fila=f;E.i=k;tocar()}
let tPed=0,erros=0;
async function tocar(){const t=atual();if(!t)return;const n=++tPed;pintarTocando();pintarLista();
 try{const u=await F[t.f].url(t);if(n!==tPed)return;au.src=u;await au.play();erros=0}
 catch(e){if(n!==tPed||e.name==='NotAllowedError')return;pular()}
 sessao();pintarTocando();pintarLista()}
function pular(){if(++erros>4){erros=0;msg('Várias faixas não tocaram. Confira a internet.');au.pause();pintarTocando();return}
 msg('Essa não tocou. Indo para a próxima…');setTimeout(()=>{msg('');prox(true)},900)}
function prox(auto){if(!E.fila.length)return;
 if(auto&&E.rep==='uma'){au.currentTime=0;au.play().catch(()=>{});return}
 if(E.i<E.fila.length-1)E.i++;else if(E.rep==='todas'||!auto)E.i=0;else{au.pause();pintarTocando();return}tocar()}
function ant(){if(au.currentTime>3){au.currentTime=0;return}E.i=E.i>0?E.i-1:E.fila.length-1;tocar()}
function pp(){if(!atual())return;if(!au.src)return tocar();au.paused?au.play().catch(()=>{}):au.pause()}
function curtir(t){E.curt=curtiu(t)?E.curt.filter(x=>x.id!==t.id):[Object.assign({},t),...E.curt];gravar('curtidas',E.curt);
 if(E.f==='lk')E.lista=E.curt.slice();pintarLista();pintarTocando()}
function sessao(){const t=atual();if(!t||!('mediaSession' in navigator))return;
 try{navigator.mediaSession.metadata=new MediaMetadata({title:t.titulo,artist:t.artista,album:'Nossa casinha',artwork:t.capa?[{src:t.capa,sizes:'500x500'}]:[]})}catch(e){}}
if('mediaSession' in navigator){const ms=navigator.mediaSession,h=(a,f)=>{try{ms.setActionHandler(a,f)}catch(e){}};
 h('play',()=>au.play());h('pause',()=>au.pause());h('previoustrack',ant);h('nexttrack',()=>prox());h('seekto',d=>{if(!(atual()&&atual().vivo))au.currentTime=d.seekTime})}

let arrastando=false;
au.addEventListener('timeupdate',()=>{const t=atual();if(t&&t.vivo){$('mCur').textContent='Ao vivo';$('mDur').textContent='Rádio';return}
 const d=au.duration||(t||{}).dur||0;if(!arrastando)$('mBar').value=d?au.currentTime/d*1000:0;
 $('mCur').textContent=tempo(au.currentTime);$('mDur').textContent=tempo(d)});
au.addEventListener('play',pintarTocando);au.addEventListener('pause',pintarTocando);au.addEventListener('ended',()=>prox(true));
au.addEventListener('error',()=>{if(au.getAttribute('src')&&atual())pular()});
$('mBar').addEventListener('input',()=>{arrastando=true});
$('mBar').addEventListener('change',e=>{const t=atual();if(t&&t.vivo){arrastando=false;return}const d=au.duration||(t||{}).dur||0;if(d)au.currentTime=e.target.value/1000*d;arrastando=false});
$('mPP').onclick=pp;$('mProx').onclick=()=>prox();$('mAnt').onclick=ant;$('mLk').onclick=()=>atual()&&curtir(atual());
$('mShuf').onclick=()=>{E.alea=!E.alea;gravar('alea',E.alea);pintarTocando()};
$('mRep').onclick=()=>{E.rep={nao:'todas',todas:'uma',uma:'nao'}[E.rep];gravar('rep',E.rep);pintarTocando()};
px.querySelector('.mseg').onclick=e=>{const b=e.target.closest('button');if(!b)return;E.f=b.dataset.f;E.g=F[E.f]?F[E.f].generos[0]:'Todos';E.q='';$('mBusca').value='';gravar('fonte3',E.f);pintarTopo();carregar()};
let espera=0;
$('mBusca').addEventListener('input',e=>{clearTimeout(espera);espera=setTimeout(()=>{E.q=e.target.value.trim();pintarTopo();carregar()},500)});
$('mForm').onsubmit=e=>{e.preventDefault();clearTimeout(espera);E.q=$('mBusca').value.trim();$('mBusca').blur();pintarTopo();carregar()};
$('mSrv').value=ler('srv','');
$('mSrvF').onsubmit=e=>{e.preventDefault();gravar('srv',$('mSrv').value.trim());msg('Servidor salvo neste celular.');if(E.f==='sv')carregar()};
$('mChF').onsubmit=e=>{e.preventDefault();gravar('chave',$('mCh').value.trim());$('mCh').value='';msg('Chave salva neste celular.');if(E.f==='au')carregar()};

/* ---------- Aba ---------- */
let abriu=false;
function mostrar(on){px.hidden=!on;if(!on)return;
 for(const id of ['pAr','pTv','pBox'])if($(id))$(id).hidden=true;
 for(const x of abas.children){const s=x===bt;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1}
 try{localStorage.setItem('aba','mus')}catch(e){}
 if(!abriu){abriu=true;pintarTopo();carregar()}}
abas.addEventListener('click',e=>{const x=e.target.closest('[role=tab]');if(x)mostrar(x===bt)});
abas.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')px.hidden=true});
if(window.abaIni==='mus')mostrar(true);
})();
