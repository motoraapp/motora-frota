// Música (01/12/2026): aba "Música" no Nossa casinha (só no app de fora; a placa não muda).
// Toca músicas completas e rádios ao vivo de graça e sem conta, usando fontes testadas ao vivo do GitHub:
//  • Músicas completas (padrão): busca via Invidious (n-ce/ytify -> echostreamz.com) + reprodução oficial via YouTube IFrame Player API (com botão opcional de Vídeo);
//  • Rádios ao vivo: Radio Browser (segler-alex/radiobrowser-api-rust) — 40 mil+ rádios HTTPS do Brasil e do mundo;
//  • Audius: AudiusProject/audius-protocol — streaming MP3 livre direto.
// Nada carrega antes de abrir a aba (os botões do ar e da TV continuam rápidos). Curtidas ficam só neste celular.
(function(){
const $=i=>document.getElementById(i),abas=document.querySelector('.abas'),tv=$('pTv');if(!abas||!tv)return;
const APP='nossa-casinha';
const ler=(k,d)=>{try{const v=localStorage.getItem('mus.'+k);return v?JSON.parse(v):d}catch(e){return d}};
const gravar=(k,v)=>{try{localStorage.setItem('mus.'+k,JSON.stringify(v))}catch(e){}};
const fetchT=(u,o,ms)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||8000);return fetch(u,Object.assign({},o,{signal:c.signal})).finally(()=>clearTimeout(t))};
const ytCapa=id=>'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';
const P={
 mus:'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
 play:'M7 4v16l13-8z',pause:'M7 4h4v16H7zM14 4h4v16h-4z',
 prev:'M18 5v14L8 12zM6 5v14',next:'M6 5v14l10-7zM18 5v14',
 shuf:'M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5',
 rep:'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
 like:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z',
 vid:'M2 6a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6zm15 4l5-3v10l-5-3z'
};
const ic=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+P[k]+'"/></svg>';

/* ---------- Coleções prontas (IDs reais verificados) ---------- */
const DESTAQUES=[
 {id:'yt:Z1ZKaR-9Kt4',f:'yt',vid:'Z1ZKaR-9Kt4',titulo:'Balada (Tchê Tchê Rere) — Ao Vivo',artista:'Gusttavo Lima',dur:204,capa:ytCapa('Z1ZKaR-9Kt4')},
 {id:'yt:pgHrRi91-Mk',f:'yt',vid:'pgHrRi91-Mk',titulo:'Eu Não Iria — DVD O Embaixador (Ao Vivo)',artista:'Gusttavo Lima',dur:202,capa:ytCapa('pgHrRi91-Mk')},
 {id:'yt:aaLYhwadeE0',f:'yt',vid:'aaLYhwadeE0',titulo:'Vagabundo (feat. Luis Fonsi)',artista:'Gusttavo Lima',dur:213,capa:ytCapa('aaLYhwadeE0')},
 {id:'yt:PLq2A_GJbDw',f:'yt',vid:'PLq2A_GJbDw',titulo:'Bala Alojada (Ao Vivo)',artista:'Gusttavo Lima',dur:220,capa:ytCapa('PLq2A_GJbDw')},
 {id:'yt:HR4ZxjGQGYY',f:'yt',vid:'HR4ZxjGQGYY',titulo:'Duas Metades (Ao Vivo em Jurerê)',artista:'Jorge & Mateus',dur:232,capa:ytCapa('HR4ZxjGQGYY')},
 {id:'yt:SETK2maosQY',f:'yt',vid:'SETK2maosQY',titulo:'Seu Astral (Ao Vivo em Jurerê)',artista:'Jorge & Mateus',dur:206,capa:ytCapa('SETK2maosQY')},
 {id:'yt:9Vt4XguN2-A',f:'yt',vid:'9Vt4XguN2-A',titulo:'Última Saudade (Manifesto Musical 2)',artista:'Henrique & Juliano',dur:155,capa:ytCapa('9Vt4XguN2-A')},
 {id:'yt:0kiCQLdfgVg',f:'yt',vid:'0kiCQLdfgVg',titulo:'Amor dos Outros (Manifesto Musical 2)',artista:'Henrique & Juliano',dur:194,capa:ytCapa('0kiCQLdfgVg')},
 {id:'yt:eCyMh-mZ1B0',f:'yt',vid:'eCyMh-mZ1B0',titulo:'Infiel (Ao Vivo)',artista:'Marília Mendonça',dur:210,capa:ytCapa('eCyMh-mZ1B0')},
 {id:'yt:WkYqQctOi9g',f:'yt',vid:'WkYqQctOi9g',titulo:'Troca de Calçada',artista:'Marília Mendonça',dur:205,capa:ytCapa('WkYqQctOi9g')},
 {id:'yt:xNRtGCwmoQw',f:'yt',vid:'xNRtGCwmoQw',titulo:'Sou O Cara Pra Você (Ao Vivo)',artista:'Thiaguinho',dur:202,capa:ytCapa('xNRtGCwmoQw')},
 {id:'yt:zp7NtW_hKJI',f:'yt',vid:'zp7NtW_hKJI',titulo:'A Sky Full Of Stars (Official Audio)',artista:'Coldplay',dur:275,capa:ytCapa('zp7NtW_hKJI')}
];

/* ---------- Fontes de música ---------- */
const youtube={nome:'Músicas',
 hosts:['https://echostreamz.com'],
 generos:['Destaques','Gusttavo Lima','Sertanejo','Pagode','MPB','Funk','Pop','Rock','Eletrônica','Lo-Fi','Gospel','Flashback','Dormir'],
 qGen:{'Gusttavo Lima':'Gusttavo Lima oficial',Sertanejo:'sertanejo 2025 oficial',Pagode:'pagode ao vivo oficial',MPB:'mpb classicos brasil',
  Funk:'funk brasil hits',Pop:'pop hits official audio',Rock:'rock classics official audio','Eletrônica':'electronic dance hits',
  'Lo-Fi':'lofi hip hop chill',Gospel:'gospel louvor brasil',Flashback:'flashback anos 80 90',Dormir:'musica relaxante para dormir'},
 // Busca (01/12/2026): o echostreamz manda o cabeçalho CORS duplicado e o navegador recusa (só tocavam os Destaques).
 // Agora busca primeiro no Piped (api.piped.private.coffee, CORS certo, testado ao vivo); o echostreamz fica de reserva.
 piped:['https://api.piped.private.coffee'],
 async buscar(q){
  let ult=null;
  for(const h of this.piped){
   try{
    const r=await fetchT(h+'/search?q='+encodeURIComponent(q)+'&filter=videos',{},8000);
    if(!r.ok){ult=new Error('busca não respondeu ('+r.status+').');continue}
    const d=await r.json(),vistos=new Set(),out=[];
    for(const v of (d&&d.items)||[]){
     const m=/[?&]v=([\w-]{11})/.exec(v.url||'');if(!m||v.isShort||!(v.duration>20)||vistos.has(m[1]))continue;vistos.add(m[1]);
     out.push({id:'yt:'+m[1],f:'yt',vid:m[1],titulo:v.title||'Sem título',artista:v.uploaderName||'YouTube',dur:Number(v.duration)||0,capa:ytCapa(m[1])});
     if(out.length>=25)break;
    }
    if(out.length)return out;
   }catch(e){ult=e}
  }
  for(const h of this.hosts){
   try{
    const r=await fetchT(h+'/api/v1/search?q='+encodeURIComponent(q)+'&type=video',{},8000);
    if(!r.ok){ult=new Error('busca não respondeu ('+r.status+').');continue}
    const d=await r.json();if(!Array.isArray(d))continue;
    return d.filter(v=>v.videoId&&v.lengthSeconds>20).slice(0,25).map(v=>({
     id:'yt:'+v.videoId,f:'yt',vid:v.videoId,titulo:v.title||'Sem título',artista:v.author||'YouTube',
     dur:Number(v.lengthSeconds)||0,capa:ytCapa(v.videoId)
    }));
   }catch(e){ult=e}
  }
  throw ult||new Error('busca fora do ar no momento.');
 },
 async alta(g){if(!g||g==='Destaques')return DESTAQUES.slice();return this.buscar(this.qGen[g]||g)}};

const radio={nome:'Rádios',
 bases:['https://de1.api.radio-browser.info/json','https://de2.api.radio-browser.info/json','https://fi1.api.radio-browser.info/json'],
 generos:['Brasil','Sertanejo','MPB','Pagode','Funk','Pop','Rock','Flashback','Românticas','Eletrônica','Lo-Fi','Gospel','Jazz','Clássica','Dormir'],
 tags:{Sertanejo:{tag:'sertanejo',cc:'BR'},MPB:{tag:'mpb',cc:'BR'},Pagode:{tag:'pagode',cc:'BR'},Funk:{tag:'funk',cc:'BR'},
  Pop:{tag:'pop',cc:'BR'},Rock:{tag:'rock',cc:'BR'},Flashback:{tag:'flashback',cc:'BR'},'Românticas':{tag:'romantic',cc:'BR'},
  'Eletrônica':{tag:'electronic'},'Lo-Fi':{tag:'lofi'},Gospel:{tag:'gospel',cc:'BR'},Jazz:{tag:'jazz'},'Clássica':{tag:'classical'},Dormir:{tag:'sleep'}},
 async pegar(par){
  let ult=null;
  for(const b of this.bases){
   try{
    const u=new URL(b+'/stations/search');
    u.searchParams.set('hidebroken','true');u.searchParams.set('order','clickcount');u.searchParams.set('reverse','true');u.searchParams.set('limit','60');
    for(const k in par)if(par[k])u.searchParams.set(k,par[k]);
    const r=await fetchT(u,{},7000);if(!r.ok){ult=new Error('rádios não responderam ('+r.status+').');continue}
    const raw=await r.json(),vistos=new Set(),out=[];
    for(const s of raw){
     const st=s.url_resolved||s.url||'';
     if(!/^https:\/\//i.test(st)||vistos.has(st))continue;
     vistos.add(st);
     const tags=(s.tags||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,2).join(' · ');
     out.push({id:'rb:'+s.stationuuid,f:'rb',raw:s.stationuuid,titulo:(s.name||'Rádio').trim(),
      artista:[s.countrycode,tags].filter(Boolean).join(' · ')||'Rádio ao vivo',
      capa:/^https:\/\//i.test(s.favicon||'')?s.favicon:'',dur:0,vivo:true,stream:st});
     if(out.length>=35)break;
    }
    return out;
   }catch(e){ult=e}
  }
  throw ult||new Error('não foi possível carregar as rádios.');
 },
 alta(g){if(!g||g==='Brasil')return this.pegar({countrycode:'BR'});const c=this.tags[g]||{tag:g.toLowerCase()};return this.pegar(c.cc?{tag:c.tag,countrycode:c.cc}:{tag:c.tag})},
 buscar(q){return this.pegar({name:q})},
 async url(t){if(!t.stream)throw new Error('sem link da rádio');return t.stream}};

const audius={nome:'Audius',base:'https://api.audius.co/v1',
 generos:['Todos','Electronic','Hip-Hop/Rap','Pop','Rock','R&B/Soul','Lo-Fi','Latin','Jazz','Acoustic','Classical'],
 async pegar(cam,par){const u=new URL(this.base+cam);u.searchParams.set('app_name',APP);for(const k in par)if(par[k])u.searchParams.set(k,par[k]);
  const ch=ler('chave',''),r=await fetchT(u,{headers:ch?{Authorization:'Bearer '+ch}:{}},7000);
  if(r.status===401||r.status===403)throw new Error('o Audius pediu uma chave. Veja "Ajustes da música" lá embaixo.');
  if(!r.ok)throw new Error('o Audius não respondeu ('+r.status+').');return (await r.json()).data||[]},
 mapa(t){return{id:'au:'+t.id,f:'au',raw:t.id,titulo:t.title,artista:(t.user&&t.user.name)||'Desconhecido',
  capa:(t.artwork&&(t.artwork['480x480']||t.artwork['150x150']))||'',dur:t.duration||0}},
 async alta(g){return (await this.pegar('/tracks/trending',{time:'week',genre:g==='Todos'?'':g})).filter(t=>t.is_streamable!==false).map(t=>this.mapa(t))},
 async buscar(q){return (await this.pegar('/tracks/search',{query:q})).filter(t=>t.is_streamable!==false).map(t=>this.mapa(t))},
 async url(t){const u=new URL(this.base+'/tracks/'+t.raw+'/stream');u.searchParams.set('app_name',APP);const ch=ler('chave','');if(ch)u.searchParams.set('api_key',ch);return u.href}};

const F={yt:youtube,rb:radio,au:audius};

/* ---------- Visual (estilo Spotify escuro integrado ao Nossa casinha) ---------- */
const st=document.createElement('style');st.textContent=
'#pMus{width:100%;max-width:420px;display:flex;flex-direction:column;gap:14px}#pMus svg,#aba-mus svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
'#pMus button{min-height:44px}#aba-mus:focus-visible,#pMus button:focus-visible,#pMus input:focus-visible{outline:2px solid #1DB954;outline-offset:2px}'+
'.mseg{display:flex;gap:2px;padding:3px;background:rgba(118,118,128,.24);border-radius:12px;overflow-x:auto;scrollbar-width:none}.mseg::-webkit-scrollbar{display:none}'+
'.mseg button{flex:1 0 auto;border-radius:9px;background:none;color:#a1a1a6;font-weight:700;padding:0 12px;font-size:14px;white-space:nowrap}.mseg button[aria-pressed=true]{background:#1DB954;color:#0b120d}'+
'#mBusca{width:100%;min-height:44px;font-size:16px;border-radius:999px;border:0;padding:0 16px;background:rgba(255,255,255,.12);color:#f5f5f7}'+
'.mgen{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -2px;padding:0 2px}.mgen::-webkit-scrollbar{display:none}'+
'.mgen button{flex:none;border-radius:999px;padding:0 14px;background:rgba(255,255,255,.1);color:#f5f5f7;font-size:14px;font-weight:600}.mgen button[aria-pressed=true]{background:#f5f5f7;color:#121212}'+
'.mtoc{display:none;background:linear-gradient(180deg,rgba(29,185,84,.22),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:14px;gap:12px;flex-direction:column}.mtoc.on{display:flex}.mtoc.vivo #mBar{display:none}'+
'.mtop{display:flex;gap:12px;align-items:center}.mtop img{width:64px;height:64px;border-radius:10px;object-fit:cover;background:#242424;flex:none}'+
'.mtxt{flex:1;min-width:0}.mtxt b,.mtxt span,.mi b,.mi span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mtxt b{font-size:16px}.mtxt span,.mi span{color:#b3b3b3;font-size:13.5px}'+
'.myt{width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000}.myt.oc{position:fixed;width:2px;height:2px;left:-9999px;top:0;opacity:.01;pointer-events:none}'+
'#mBar{width:100%;accent-color:#1DB954;margin:0}.mtem{display:flex;justify-content:space-between;color:#b3b3b3;font-size:12px;font-variant-numeric:tabular-nums;margin-top:-6px}.mtoc.vivo .mtem{margin-top:0}'+
'.mctl{display:flex;justify-content:space-between;align-items:center}.mctl button{width:46px;height:46px;border-radius:50%;background:none;color:#f5f5f7;display:grid;place-items:center;padding:0}'+
'.mctl .mpp{width:58px;height:58px;background:#1DB954;color:#0b120d}.mctl .mpp svg{fill:currentColor;stroke:none;width:26px;height:26px}.mctl button[aria-pressed=true]{color:#1DB954}'+
'.mlk{width:44px;height:44px;border-radius:50%;background:none;color:#b3b3b3;display:grid;place-items:center;padding:0;flex:none}.mlk[aria-pressed=true]{color:#1DB954}.mlk[aria-pressed=true] svg{fill:currentColor}'+
'.mvid{width:44px;height:44px;border-radius:50%;background:none;color:#b3b3b3;display:grid;place-items:center;padding:0;flex:none}.mvid[aria-pressed=true]{color:#1DB954}'+
'#mTit{font-size:20px;font-weight:800;margin:4px 0 0}#mMsg{color:#b3b3b3;font-size:14px;margin:0;min-height:0}'+
'.mlis{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}.mlis li{display:flex;align-items:center;gap:6px;border-radius:10px}'+
'.mlis .mi{flex:1;min-width:0;display:flex;align-items:center;gap:12px;text-align:left;background:none;color:#f5f5f7;padding:6px;border-radius:10px}'+
'.mlis .mi img{width:48px;height:48px;border-radius:6px;object-fit:cover;background:#242424;flex:none}.mlis .mi div{min-width:0}.mlis li.toca{background:rgba(29,185,84,.12)}.mlis li.toca .mi b{color:#1DB954}'+
'.mvz{color:#b3b3b3;font-size:14px;padding:10px 6px}'+
'#mAj p{color:#b3b3b3;font-size:14px}#mAj input{width:100%;min-height:44px;font-size:16px;border-radius:12px;border:0;padding:0 14px;background:rgba(255,255,255,.1);color:#f5f5f7}'+
'#mChF{flex-wrap:nowrap;margin-top:8px}#mChF input{flex:1;min-width:0}#mChF button{flex:none;padding:0 16px}'+
'@media(max-width:360px){#aba-mus svg{display:none}}'+
'.mesq{height:60px;border-radius:10px;background:rgba(255,255,255,.07)}';
document.head.append(st);

const bt=document.createElement('button');bt.setAttribute('role','tab');bt.id='aba-mus';bt.setAttribute('aria-controls','pMus');bt.innerHTML=ic('mus')+'Música';abas.append(bt);
const px=document.createElement('div');px.id='pMus';px.setAttribute('role','tabpanel');px.setAttribute('aria-labelledby','aba-mus');px.hidden=true;
($('pBox')||tv).after(px);
px.innerHTML=
 '<div class="mtoc" id="mToc" aria-label="Tocando agora"><div class="mtop"><img id="mCapa" alt=""><div class="mtxt"><b id="mNome"></b><span id="mArt"></span></div>'+
  '<button class="mvid" id="mVid" aria-label="Mostrar vídeo" aria-pressed="false" title="Vídeo">'+ic('vid')+'</button>'+
  '<button class="mlk" id="mLk" aria-label="Curtir" aria-pressed="false">'+ic('like')+'</button></div>'+
  '<div class="myt oc" id="mYtBox"><div id="mYtEl"></div></div>'+
  '<input id="mBar" type="range" min="0" max="1000" value="0" aria-label="Posição da música"><div class="mtem"><span id="mCur">0:00</span><span id="mDur">0:00</span></div>'+
  '<div class="mctl"><button id="mShuf" aria-label="Ordem aleatória" aria-pressed="false">'+ic('shuf')+'</button><button id="mAnt" aria-label="Anterior">'+ic('prev')+'</button>'+
  '<button class="mpp" id="mPP" aria-label="Tocar">'+ic('play')+'</button><button id="mProx" aria-label="Próxima">'+ic('next')+'</button>'+
  '<button id="mRep" aria-label="Repetir: desligado" aria-pressed="false">'+ic('rep')+'</button></div></div>'+
 '<div class="mseg" role="group" aria-label="De onde vêm as músicas"><button data-f="yt">Músicas</button><button data-f="rb">Rádios</button><button data-f="au">Audius</button><button data-f="lk">Curtidas</button></div>'+
 '<form id="mForm" role="search"><input id="mBusca" type="search" enterkeyhint="search" autocomplete="off" placeholder="Buscar música ou artista (ex: Gusttavo Lima)" aria-label="Buscar música ou rádio"></form>'+
 '<div class="mgen" id="mGen" role="group" aria-label="Estilo"></div>'+
 '<h2 id="mTit"></h2><p id="mMsg" role="status" aria-live="polite"></p><ul class="mlis" id="mLis"></ul>'+
 '<details id="mAj"><summary>Ajustes da música</summary><p><b>Músicas</b> busca faixas completas (como Gusttavo Lima, Sertanejo, Pagode, Pop) e toca pelo player oficial do YouTube (toque no ícone de câmera para ver o vídeo). <b>Rádios</b> toca mais de 40 mil estações ao vivo pelo Radio Browser e <b>Audius</b> toca MP3 livre direto.</p>'+
 '<form id="mChF" class="r"><input id="mCh" type="password" autocomplete="off" placeholder="Chave do Audius (opcional)" aria-label="Chave do Audius"><button>Salvar</button></form></details>';
const au=document.createElement('audio');au.preload='none';px.append(au);

/* ---------- Estado & Motor Híbrido (YouTube IFrame + Audio HTML5) ---------- */
const fonteSalva=ler('fonte4','yt');
const fIni=(fonteSalva==='lk'||F[fonteSalva])?fonteSalva:'yt';
const E={f:fIni,g:F[fIni]?F[fIni].generos[0]:'Destaques',q:'',lista:[],fila:[],i:-1,curt:ler('curtidas',[]),alea:ler('alea',false),rep:ler('rep','nao'),tocando:false,verVid:false};
const atual=()=>E.fila[E.i];
const curtiu=t=>E.curt.some(x=>x.id===t.id);
const tempo=s=>!isFinite(s)||s<=0?'0:00':Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const capa=(img,src)=>{img.onerror=()=>{img.onerror=null;img.removeAttribute('src')};if(src)img.src=src;else img.removeAttribute('src')};
const msg=t=>{$('mMsg').textContent=t||''};

let ytP=null,ytOk=false,ytPend=null,ytTick=0,erros=0,arrastando=false;
function garantirYT(){
 if(window.YT&&window.YT.Player){iniciarYT();return}
 if($('mYtApi'))return;
 const s=document.createElement('script');s.id='mYtApi';s.src='https://www.youtube.com/iframe_api';document.head.append(s);
}
const prevReady=window.onYouTubeIframeAPIReady;
window.onYouTubeIframeAPIReady=function(){if(typeof prevReady==='function')prevReady();iniciarYT()};
function iniciarYT(){
 if(ytP)return;
 ytP=new YT.Player('mYtEl',{width:'100%',height:'100%',
  playerVars:{autoplay:1,controls:1,playsinline:1,rel:0,modestbranding:1,origin:location.origin},
  events:{
   onReady:()=>{ytOk=true;if(ytPend){const v=ytPend;ytPend=null;ytP.loadVideoById(v)}},
   onStateChange:ev=>{
    if(!atual()||atual().f!=='yt')return;
    if(ev.data===YT.PlayerState.PLAYING){E.tocando=true;erros=0;pintarTocando();ligarTickYT()}
    else if(ev.data===YT.PlayerState.PAUSED){E.tocando=false;pintarTocando()}
    else if(ev.data===YT.PlayerState.ENDED){E.tocando=false;prox(true)}
   },
   onError:()=>{if(atual()&&atual().f==='yt')pular()}
  }});
}
function ligarTickYT(){
 clearInterval(ytTick);
 ytTick=setInterval(()=>{
  const t=atual();if(!t||t.f!=='yt'||!ytOk||!ytP||!E.tocando)return;
  try{const c=ytP.getCurrentTime()||0,d=ytP.getDuration()||t.dur||0;
   if(!arrastando)$('mBar').value=d?c/d*1000:0;$('mCur').textContent=tempo(c);$('mDur').textContent=tempo(d)}catch(e){}
 },500);
}
function pararAudio(){try{au.pause();au.removeAttribute('src');au.load()}catch(e){}}
function pararYT(){clearInterval(ytTick);try{if(ytOk&&ytP&&ytP.stopVideo)ytP.stopVideo()}catch(e){}}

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
 $('mVid').hidden=t.f!=='yt';$('mVid').setAttribute('aria-pressed',E.verVid&&t.f==='yt');
 $('mYtBox').classList.toggle('oc',!(E.verVid&&t.f==='yt'));
 if(t.vivo){$('mCur').textContent='Ao vivo';$('mDur').textContent='Rádio'}
 $('mPP').innerHTML=ic(E.tocando?'pause':'play');$('mPP').setAttribute('aria-label',E.tocando?'Pausar':'Tocar');
 $('mLk').setAttribute('aria-pressed',curtiu(t));$('mLk').setAttribute('aria-label',curtiu(t)?'Tirar das curtidas':'Curtir');
 $('mShuf').setAttribute('aria-pressed',E.alea);$('mRep').setAttribute('aria-pressed',E.rep!=='nao');
 $('mRep').setAttribute('aria-label','Repetir: '+{nao:'desligado',todas:'todas',uma:'só esta'}[E.rep]);$('mRep').style.opacity=E.rep==='uma'?'.75':''}

function pintarTopo(){for(const b of px.querySelectorAll('.mseg button'))b.setAttribute('aria-pressed',b.dataset.f===E.f);
 const gen=$('mGen');gen.innerHTML='';gen.hidden=E.f==='lk';$('mForm').hidden=E.f==='lk';
 $('mBusca').placeholder=E.f==='rb'?'Buscar rádio ou estilo':'Buscar música ou artista (ex: Gusttavo Lima)';
 if(E.f!=='lk')F[E.f].generos.forEach(g=>{const b=document.createElement('button');b.textContent=g;b.setAttribute('aria-pressed',g===E.g&&!E.q);
  b.onclick=()=>{E.g=g;E.q='';$('mBusca').value='';pintarTopo();carregar()};gen.append(b)})}

let pedido=0;
async function carregar(){const n=++pedido;msg('');
 if(E.f==='lk'){$('mTit').textContent='Curtidas';E.lista=E.curt.slice();pintarLista();return}
 const fo=F[E.f];
 $('mTit').textContent=E.q?'Resultados para "'+E.q+'"':
  E.f==='yt'?(E.g==='Destaques'?'Destaques do momento':E.g):
  E.f==='rb'?(E.g==='Brasil'?'Rádios do Brasil':'Rádios · '+E.g):
  E.g!=='Todos'?E.g:'Em alta no Audius';
 $('mLis').innerHTML='<li class="mesq"></li>'.repeat(5);
 try{const l=E.q?await fo.buscar(E.q):await fo.alta(E.g);if(n!==pedido)return;E.lista=l;if(!l.length)msg('Nada encontrado.');pintarLista()}
 catch(e){if(n!==pedido)return;E.lista=[];pintarLista();msg('Não deu para carregar: '+(e.message||'sem internet?'))}}

/* ---------- Tocar ---------- */
function tocarDe(lista,i){erros=0;let f=lista.slice(),k=i;
 if(E.alea){const p=f.splice(i,1)[0];for(let j=f.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[f[j],f[r]]=[f[r],f[j]]}f=[p,...f];k=0}
 E.fila=f;E.i=k;tocar()}
let tPed=0;
async function tocar(){const t=atual();if(!t)return;const n=++tPed;E.tocando=true;pintarTocando();pintarLista();
 if(t.f==='yt'){
  pararAudio();garantirYT();
  if(ytOk&&ytP)ytP.loadVideoById(t.vid);else ytPend=t.vid;
  sessao();return;
 }
 pararYT();E.verVid=false;
 try{const fo=F[t.f];if(!fo||!fo.url)throw new Error('fonte antiga');const u=await fo.url(t);if(n!==tPed)return;au.src=u;await au.play();erros=0}
 catch(e){if(n!==tPed||e.name==='NotAllowedError'){E.tocando=false;pintarTocando();return}pular()}
 sessao();pintarTocando();pintarLista()}
function pular(){if(++erros>4){erros=0;E.tocando=false;msg('Várias faixas não tocaram. Confira a internet.');pararAudio();pararYT();pintarTocando();return}
 msg('Essa não tocou. Indo para a próxima…');setTimeout(()=>{msg('');prox(true)},900)}
function prox(auto){if(!E.fila.length)return;
 if(auto&&E.rep==='uma'){if(atual().f==='yt'&&ytOk&&ytP){ytP.seekTo(0,true);ytP.playVideo()}else{au.currentTime=0;au.play().catch(()=>{})}return}
 if(E.i<E.fila.length-1)E.i++;else if(E.rep==='todas'||!auto)E.i=0;else{E.tocando=false;pararAudio();pararYT();pintarTocando();return}tocar()}
function ant(){const t=atual();if(!t)return;
 const c=t.f==='yt'&&ytOk&&ytP?(ytP.getCurrentTime()||0):(au.currentTime||0);
 if(c>3&&!t.vivo){if(t.f==='yt'&&ytOk&&ytP)ytP.seekTo(0,true);else au.currentTime=0;return}
 E.i=E.i>0?E.i-1:E.fila.length-1;tocar()}
function pp(){const t=atual();if(!t)return;
 if(t.f==='yt'){if(!ytOk||!ytP)return;if(E.tocando){ytP.pauseVideo();E.tocando=false}else{ytP.playVideo();E.tocando=true}pintarTocando();return}
 if(!au.src)return tocar();if(au.paused){au.play().catch(()=>{});E.tocando=true}else{au.pause();E.tocando=false}pintarTocando()}
function curtir(t){E.curt=curtiu(t)?E.curt.filter(x=>x.id!==t.id):[Object.assign({},t),...E.curt];gravar('curtidas',E.curt);
 if(E.f==='lk')E.lista=E.curt.slice();pintarLista();pintarTocando()}
function sessao(){const t=atual();if(!t||!('mediaSession' in navigator))return;
 try{navigator.mediaSession.metadata=new MediaMetadata({title:t.titulo,artist:t.artista,album:'Nossa casinha',artwork:t.capa?[{src:t.capa,sizes:'480x480'}]:[]})}catch(e){}}
if('mediaSession' in navigator){const ms=navigator.mediaSession,h=(a,f)=>{try{ms.setActionHandler(a,f)}catch(e){}};
 h('play',pp);h('pause',pp);h('previoustrack',ant);h('nexttrack',()=>prox());h('seekto',d=>{const t=atual();if(!t||t.vivo)return;if(t.f==='yt'&&ytOk&&ytP)ytP.seekTo(d.seekTime,true);else au.currentTime=d.seekTime})}

au.addEventListener('timeupdate',()=>{const t=atual();if(!t||t.f==='yt')return;
 if(t.vivo){$('mCur').textContent='Ao vivo';$('mDur').textContent='Rádio';return}
 const d=au.duration||t.dur||0;if(!arrastando)$('mBar').value=d?au.currentTime/d*1000:0;
 $('mCur').textContent=tempo(au.currentTime);$('mDur').textContent=tempo(d)});
au.addEventListener('play',()=>{E.tocando=true;pintarTocando()});au.addEventListener('pause',()=>{E.tocando=false;pintarTocando()});
au.addEventListener('ended',()=>prox(true));au.addEventListener('error',()=>{if(au.getAttribute('src')&&atual()&&atual().f!=='yt')pular()});
$('mBar').addEventListener('input',()=>{arrastando=true});
$('mBar').addEventListener('change',e=>{const t=atual();arrastando=false;if(!t||t.vivo)return;
 const d=t.f==='yt'&&ytOk&&ytP?(ytP.getDuration()||t.dur||0):(au.duration||t.dur||0);
 if(!d)return;const s=e.target.value/1000*d;
 if(t.f==='yt'&&ytOk&&ytP)ytP.seekTo(s,true);else au.currentTime=s});
$('mPP').onclick=pp;$('mProx').onclick=()=>prox();$('mAnt').onclick=ant;$('mLk').onclick=()=>atual()&&curtir(atual());
$('mVid').onclick=()=>{E.verVid=!E.verVid;pintarTocando()};
$('mShuf').onclick=()=>{E.alea=!E.alea;gravar('alea',E.alea);pintarTocando()};
$('mRep').onclick=()=>{E.rep={nao:'todas',todas:'uma',uma:'nao'}[E.rep];gravar('rep',E.rep);pintarTocando()};
px.querySelector('.mseg').onclick=e=>{const b=e.target.closest('button');if(!b)return;E.f=b.dataset.f;E.g=F[E.f]?F[E.f].generos[0]:'Todos';E.q='';$('mBusca').value='';gravar('fonte4',E.f);pintarTopo();carregar()};
let espera=0;
$('mBusca').addEventListener('input',e=>{clearTimeout(espera);espera=setTimeout(()=>{E.q=e.target.value.trim();pintarTopo();carregar()},450)});
$('mForm').onsubmit=e=>{e.preventDefault();clearTimeout(espera);E.q=$('mBusca').value.trim();$('mBusca').blur();pintarTopo();carregar()};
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
