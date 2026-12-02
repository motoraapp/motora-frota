// Música (01/12/2026): aba "Música" no Nossa casinha (só no app de fora; a placa não muda). Visual no estilo do Spotify:
// Início (saudação, atalhos e carrosséis por estilo), Buscar (busca + "Navegar por todas as seções"), Sua Biblioteca
// (Músicas Curtidas e Tocadas recentemente), mini player embaixo e player em tela cheia.
// Fontes grátis e sem conta, testadas ao vivo:
//  • Músicas (padrão): busca no Piped (api.piped.private.coffee; o echostreamz fica de reserva, mas manda CORS duplicado)
//    e toca a faixa completa pelo player oficial do YouTube (IFrame Player API), com botão opcional de vídeo;
//  • Rádios ao vivo: Radio Browser — 40 mil+ rádios HTTPS do Brasil e do mundo;
//  • Audius: streaming MP3 livre direto.
// Nada carrega antes de abrir a aba (os botões do ar e da TV continuam rápidos). Curtidas e recentes ficam só neste celular.
(function(){
const $=i=>document.getElementById(i),abas=document.querySelector('.abas'),tv=$('pTv');if(!abas||!tv)return;
const APP='nossa-casinha';
const ler=(k,d)=>{try{const v=localStorage.getItem('mus.'+k);return v?JSON.parse(v):d}catch(e){return d}};
const gravar=(k,v)=>{try{localStorage.setItem('mus.'+k,JSON.stringify(v))}catch(e){}};
const fetchT=(u,o,ms)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||8000);return fetch(u,Object.assign({},o,{signal:c.signal})).finally(()=>clearTimeout(t))};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ytCapa=id=>'https://i.ytimg.com/vi/'+id+'/mqdefault.jpg';
const P={
 mus:'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
 radio:'M4 9h16v11H4zM8 4l8 5M8 14.5h.01M13 13h4M13 16h4',
 play:'M7 4v16l13-8z',pause:'M7 4h4v16H7zM14 4h4v16h-4z',
 prev:'M18 5v14L8 12zM6 5v14',next:'M6 5v14l10-7zM18 5v14',
 shuf:'M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5',
 rep:'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
 like:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z',
 vid:'M2 6a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6zm15 4l5-3v10l-5-3z',
 home:'M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3z',busca:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.8-4.8',
 bib:'M4 3v18M9.5 3v18M14.5 4.5l5.5 16',down:'M6 9l6 6 6-6',back:'M15 18l-6-6 6-6',rel:'M12 7v5l3 2M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z'
};
const ic=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+P[k]+'"/></svg>';

/* ---------- Destaques prontos (IDs reais conferidos no YouTube) ---------- */
const D=(vid,titulo,artista,dur)=>({id:'yt:'+vid,f:'yt',vid,titulo,artista,dur,capa:ytCapa(vid)});
const DESTAQUES=[
 D('HR4ZxjGQGYY','Duas Metades (Ao Vivo em Jurerê)','Jorge & Mateus',232),
 D('Z1ZKaR-9Kt4','Balada (Tchê Tchê Rere) — Ao Vivo','Gusttavo Lima',204),
 D('9Vt4XguN2-A','Última Saudade (Manifesto Musical 2)','Henrique & Juliano',155),
 D('eCyMh-mZ1B0','Infiel (Ao Vivo)','Marília Mendonça',210),
 D('xNRtGCwmoQw','Sou O Cara Pra Você (Ao Vivo)','Thiaguinho',202),
 D('zp7NtW_hKJI','A Sky Full Of Stars (Official Audio)','Coldplay',275),
 D('SETK2maosQY','Seu Astral (Ao Vivo em Jurerê)','Jorge & Mateus',206),
 D('0kiCQLdfgVg','Amor dos Outros (Manifesto Musical 2)','Henrique & Juliano',194),
 D('WkYqQctOi9g','Troca de Calçada','Marília Mendonça',205),
 D('pgHrRi91-Mk','Eu Não Iria — DVD O Embaixador (Ao Vivo)','Gusttavo Lima',202)
];

/* ---------- Fontes ---------- */
const youtube={nome:'Músicas',
 piped:['https://api.piped.private.coffee'],hosts:['https://echostreamz.com'],
 generos:['Sertanejo','Pagode','Funk','Pop','MPB','Rock','Eletrônica','Românticas','Gospel','Flashback','Lo-Fi','Dormir'],
 qGen:{Sertanejo:'sertanejo 2025 oficial',Pagode:'pagode ao vivo oficial',MPB:'mpb classicos brasil',Funk:'funk brasil hits',
  Pop:'pop hits official audio',Rock:'rock classics official audio','Eletrônica':'electronic dance hits','Românticas':'musicas romanticas brasileiras',
  'Lo-Fi':'lofi hip hop chill',Gospel:'gospel louvor brasil',Flashback:'flashback anos 80 90',Dormir:'musica relaxante para dormir'},
 async buscar(q){
  let ult=null;
  for(const h of this.piped){
   try{
    const r=await fetchT(h+'/search?q='+encodeURIComponent(q)+'&filter=videos',{},8000);
    if(!r.ok){ult=new Error('busca não respondeu ('+r.status+').');continue}
    const d=await r.json(),vistos=new Set(),out=[];
    for(const v of (d&&d.items)||[]){
     const m=/[?&]v=([\w-]{11})/.exec(v.url||'');if(!m||v.isShort||!(v.duration>20)||vistos.has(m[1]))continue;vistos.add(m[1]);
     out.push(D(m[1],v.title||'Sem título',v.uploaderName||'YouTube',Number(v.duration)||0));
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
    return d.filter(v=>v.videoId&&v.lengthSeconds>20).slice(0,25).map(v=>D(v.videoId,v.title||'Sem título',v.author||'YouTube',Number(v.lengthSeconds)||0));
   }catch(e){ult=e}
  }
  throw ult||new Error('busca fora do ar no momento.');
 },
 async alta(g){if(g==='Destaques')return DESTAQUES.slice();return this.buscar(this.qGen[g]||g)}};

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
  if(r.status===401||r.status===403)throw new Error('o Audius pediu uma chave. Veja "Ajustes da música" em Sua Biblioteca.');
  if(!r.ok)throw new Error('o Audius não respondeu ('+r.status+').');return (await r.json()).data||[]},
 mapa(t){return{id:'au:'+t.id,f:'au',raw:t.id,titulo:t.title,artista:(t.user&&t.user.name)||'Desconhecido',
  capa:(t.artwork&&(t.artwork['480x480']||t.artwork['150x150']))||'',dur:t.duration||0}},
 async alta(g){return (await this.pegar('/tracks/trending',{time:'week',genre:g==='Todos'?'':g})).filter(t=>t.is_streamable!==false).map(t=>this.mapa(t))},
 async buscar(q){return (await this.pegar('/tracks/search',{query:q})).filter(t=>t.is_streamable!==false).map(t=>this.mapa(t))},
 async url(t){const u=new URL(this.base+'/tracks/'+t.raw+'/stream');u.searchParams.set('app_name',APP);const ch=ler('chave','');if(ch)u.searchParams.set('api_key',ch);return u.href}};

const F={yt:youtube,rb:radio,au:audius};

/* ---------- Cores e capas ---------- */
const CORES=['#E13300','#1E3264','#8400E7','#E8115B','#148A08','#BC5900','#509BF5','#AF2896','#27856A','#477D95','#D84000','#7358FF','#0D73EC','#E91429','#8D67AB','#A56752'];
const corG=i=>CORES[i%CORES.length];
const hashH=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h%360};
const cor=t=>'hsl('+hashH(t.id)+',40%,30%)';
const capaP=t=>t.vid?ytCapa(t.vid):t.capa;                                       // lista e mini player
const capaG=t=>t.vid?'https://i.ytimg.com/vi/'+t.vid+'/hq720.jpg':t.capa;        // tela cheia (sem faixas pretas)
const arte=(t,c)=>{const s=capaP(t);return s?'<img class="'+c+'" src="'+esc(s)+'" alt="" loading="lazy" style="background:'+cor(t)+'">':
 '<span class="'+c+'" style="background:'+cor(t)+'" aria-hidden="true">'+esc((t.titulo||'♪').trim().charAt(0).toUpperCase())+'</span>'};

/* ---------- Visual (Spotify escuro) ---------- */
const st=document.createElement('style');st.textContent=
'body.mus-on{background:#121212}html.mus-trava{overflow:hidden}'+
':where(#pMus) button{background:none;padding:0;border-radius:0;min-height:0;font-size:inherit;font-weight:inherit;color:inherit;text-align:inherit}'+
'#pMus{width:100%;max-width:440px;display:flex;flex-direction:column;padding-bottom:calc(var(--mdock,120px) + 30px);color:#fff}#pMus :focus-visible,#aba-mus:focus-visible{outline:2px solid #1DB954;outline-offset:2px}'+
'#pMus svg,#aba-mus svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#aba-mus svg{width:22px;height:22px}'+
'.mh1{font-size:26px;font-weight:800;letter-spacing:-.02em;margin:6px 0 14px}.mh2{font-size:17px;font-weight:800;margin:6px 0 12px}'+
'.mchips{display:flex;gap:8px;margin-bottom:16px;overflow-x:auto;scrollbar-width:none}.mchips::-webkit-scrollbar,.mcar::-webkit-scrollbar{display:none}'+
'.mchips button{flex:none;min-height:40px;padding:0 16px;border-radius:999px;background:#2a2a2a;font-size:14px;font-weight:600}.mchips button[aria-pressed=true]{background:#1DB954;color:#000}'+
'.mquick{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:28px}'+
'.mqt{display:flex;align-items:center;gap:10px;height:56px;background:#2a2a2a;border-radius:6px;overflow:hidden;font-size:13.5px;font-weight:700}'+
'.mqa{width:56px;height:56px;flex:none;display:grid;place-items:center;color:#fff}.mqa svg{width:22px;height:22px}.mqt b{min-width:0;padding-right:8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
'.mqt[data-g=lk] svg,.mla svg,.mpart svg{fill:currentColor}'+
'.msec{margin-bottom:28px}.msh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.msh h2{font-size:21px;font-weight:800;letter-spacing:-.01em;margin:0;min-width:0}'+
'.mall{flex:none;min-height:44px;font-size:13px;font-weight:700;color:#b3b3b3}'+
'.mcar{display:flex;gap:14px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px;scroll-snap-type:x proximity;scroll-padding:0 16px}'+
'.mcard{flex:none;width:140px;display:flex;flex-direction:column;gap:4px;scroll-snap-align:start}'+
'.mca{width:140px;height:140px;border-radius:6px;object-fit:cover;display:grid;place-items:center;font-size:48px;font-weight:800;color:rgba(255,255,255,.9);margin-bottom:4px;box-shadow:0 6px 16px rgba(0,0,0,.35)}'+
'.mcard b{font-size:14px;font-weight:600;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
'.mcard span{font-size:13px;color:#b3b3b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mcard.toca b{color:#1DB954}'+
'.mcard.mesq{height:186px;border-radius:6px;background:linear-gradient(#242424 0 140px,transparent 0)}'+
'.mrows{list-style:none;margin:0;padding:0}.mrows li{display:flex;align-items:center;gap:4px}'+
'.mi{flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:6px 0}.mi>div{min-width:0}'+
'.mra{width:48px;height:48px;flex:none;border-radius:4px;object-fit:cover;display:grid;place-items:center;font-weight:800;font-size:20px}'+
'.mi b,.mi span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mi b{font-size:16px;font-weight:500}.mi span{font-size:13.5px;color:#b3b3b3;margin-top:2px}'+
'.mrows li.toca .mi b{color:#1DB954}.mrows .mesqr{height:52px;margin:6px 0;border-radius:4px;background:#242424}'+
'.mlk{width:44px;height:44px;flex:none;display:grid;place-items:center;color:#b3b3b3}.mlk[aria-pressed=true]{color:#1DB954}.mlk[aria-pressed=true] svg{fill:currentColor}'+
'.mvz{color:#b3b3b3;font-size:14px;padding:10px 0}.mvz button,.mre{color:#fff;font-weight:700;text-decoration:underline;min-height:44px}'+
'.mph{margin:-8px -16px 12px;padding:4px 16px 16px;background:linear-gradient(180deg,var(--c) 0,#121212 100%)}'+
'.mvolta{width:44px;height:44px;display:grid;place-items:center;margin-left:-10px}'+
'.mpart{width:min(200px,55vw);aspect-ratio:1;margin:4px auto 18px;border-radius:4px;box-shadow:0 10px 30px rgba(0,0,0,.5);display:grid;place-items:center;text-align:center;padding:14px;font-size:26px;font-weight:800;line-height:1.1;background:var(--c)}.mpart svg{width:72px;height:72px}'+
'.mph h1{font-size:24px;font-weight:800;margin:0 0 4px;letter-spacing:-.01em}.mph p{color:#b3b3b3;font-size:13.5px}'+
'.macts{display:flex;align-items:center;justify-content:flex-end;gap:14px;margin-top:6px}'+
'.mplay{width:56px;height:56px;border-radius:50%;background:#1DB954;color:#000;display:grid;place-items:center}.mplay svg,.mpp svg,#mmPP svg,#mAnt svg,#mProx svg{fill:currentColor;stroke:none}'+
'.mshf{width:44px;height:44px;display:grid;place-items:center;color:#b3b3b3}.mshf[aria-pressed=true]{color:#1DB954}'+
'.mbusca{display:flex;align-items:center;gap:10px;background:#fff;color:#121212;border-radius:6px;padding:0 12px;height:48px;margin-bottom:22px}.mbusca svg{flex:none}'+
'#mBusca{flex:1;min-width:0;background:none;color:#121212;border:0;border-radius:0;padding:0;font-size:16px;font-weight:600;caret-color:#1DB954}#mBusca::placeholder{color:#535353}#mBusca:focus-visible{outline:0}'+
'.mbrowse{display:grid;grid-template-columns:1fr 1fr;gap:12px}.mbt{height:92px;border-radius:8px;padding:12px;font-size:17px;font-weight:800;display:flex;align-items:flex-start;overflow:hidden}'+
'.mlib{display:flex;align-items:center;gap:12px;width:100%;padding:8px 0}.mla{width:64px;height:64px;border-radius:4px;display:grid;place-items:center;flex:none;color:#fff}'+
'.mlib b{display:block;font-size:16px;font-weight:600}.mlib small{display:block;color:#b3b3b3;font-size:13.5px;margin-top:2px}'+
'#mAj{margin-top:26px}#mAj p{color:#b3b3b3;font-size:14px;margin:8px 0}#mChF{flex-wrap:nowrap}#mChF input{flex:1;min-width:0}'+
'#mChF button{flex:none;background:#1DB954;color:#000;border-radius:999px;padding:0 18px;min-height:44px;font-weight:700}'+
'#mDock{position:fixed;left:0;right:0;bottom:0;z-index:58;padding:14px 8px env(safe-area-inset-bottom);display:flex;flex-direction:column;align-items:center;background:linear-gradient(180deg,rgba(18,18,18,0) 0,rgba(18,18,18,.9) 34%,#121212 70%)}'+
'body.mus-on .caes-barra{bottom:var(--mdock,0px);height:62px;padding-bottom:0;background:#121212;border-top:0}body.com-caes #mDock{padding-top:0;background:#121212}'+
'#mMini,.mnav{width:100%;max-width:440px}#mMini{position:relative;display:flex;align-items:center;gap:2px;height:58px;border-radius:8px;padding:0 4px 0 8px;overflow:hidden;margin-bottom:4px;box-shadow:0 4px 14px rgba(0,0,0,.4)}#mMini[hidden]{display:none}'+
'.mmopen{flex:1;min-width:0;display:flex;align-items:center;gap:10px;height:100%}#mmC{width:42px;height:42px;border-radius:4px;object-fit:cover;background:#282828;flex:none}'+
'.mmt{min-width:0}.mmt b,.mmt span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mmt b{font-size:14px;font-weight:600}.mmt span{font-size:13px;color:rgba(255,255,255,.7)}'+
'#mmPP{width:44px;height:44px;display:grid;place-items:center}#mMini .mlk{color:rgba(255,255,255,.8)}#mMini .mlk[aria-pressed=true]{color:#1DB954}'+
'.mmbar{position:absolute;left:8px;right:8px;bottom:0;height:2px;background:rgba(255,255,255,.25);border-radius:2px;overflow:hidden}.mmbar i{display:block;height:100%;width:0;background:#fff}'+
'.mnav{display:flex;height:56px}.mnav button{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:11px;font-weight:500;color:#b3b3b3}.mnav button[aria-current=page]{color:#fff}.mnav button[aria-current=page] svg{stroke-width:2.6}'+
'#mFull{position:fixed;inset:0;z-index:80;display:flex;flex-direction:column;gap:14px;padding:max(10px,env(safe-area-inset-top)) 24px max(22px,env(safe-area-inset-bottom));background:#121212;transform:translateY(100%);transition:transform .32s cubic-bezier(.2,.8,.2,1);pointer-events:none;overflow-y:auto}'+
'#mFull.on{transform:none;pointer-events:auto}#mFull>*{width:100%;max-width:440px;margin-inline:auto}'+
'.mfh{display:flex;align-items:center;justify-content:space-between;gap:8px}.mfh button{width:44px;height:44px;display:grid;place-items:center;flex:none}'+
'.mfctx{text-align:center;min-width:0}.mfctx small{display:block;font-size:11px;letter-spacing:.12em;color:rgba(255,255,255,.75)}.mfctx b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.mvid[aria-pressed=true]{color:#1DB954}.mvid[hidden]{visibility:hidden;display:grid}'+
'.mfart{position:relative;width:100%;max-width:min(440px,46vh)!important;aspect-ratio:1;margin:10px auto}'+
'#mCapa{width:100%;height:100%;object-fit:cover;border-radius:8px;box-shadow:0 14px 44px rgba(0,0,0,.55);background:#282828}.mfart.vid #mCapa{visibility:hidden}'+
'.myt{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);aspect-ratio:16/9;border-radius:8px;overflow:hidden;background:#000}'+
'.myt.oc{position:fixed;width:2px;height:2px;left:-9999px;top:0;opacity:.01;pointer-events:none;transform:none}'+
'.mfinfo{display:flex;align-items:center;gap:8px}.mtxt{flex:1;min-width:0}.mtxt b,.mtxt span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mtxt b{font-size:22px;font-weight:800;letter-spacing:-.01em}.mtxt span{font-size:16px;color:rgba(255,255,255,.7);margin-top:2px}'+
'#mBar{width:100%;accent-color:#fff;margin:0;padding:0;background:none;border-radius:0;min-height:24px}#mFull.vivo #mBar{display:none}'+
'.mtem{display:flex;justify-content:space-between;color:rgba(255,255,255,.7);font-size:12px;font-variant-numeric:tabular-nums;margin-top:-10px}#mFull.vivo .mtem{margin-top:0}'+
'.mctl{display:flex;justify-content:space-between;align-items:center}.mctl button{width:48px;height:48px;display:grid;place-items:center}.mctl button svg{width:28px;height:28px}'+
'.mctl .mpp{width:66px;height:66px;border-radius:50%;background:#fff;color:#000}.mctl button[aria-pressed=true]{color:#1DB954}'+
'#mMsg{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--mdock,120px) + 12px);z-index:85;background:#fff;color:#121212;font-size:14px;font-weight:600;padding:10px 16px;border-radius:8px;max-width:calc(100% - 32px);box-shadow:0 6px 20px rgba(0,0,0,.45)}'+
'#mMsg:empty{display:none}body.com-caes #mMsg{bottom:calc(var(--mdock,120px) + 74px)}'+
'@media(max-width:360px){#aba-mus svg{display:none}}@media(prefers-reduced-motion:reduce){#mFull{transition:none}}';
document.head.append(st);

const bt=document.createElement('button');bt.setAttribute('role','tab');bt.id='aba-mus';bt.setAttribute('aria-controls','pMus');bt.innerHTML=ic('mus')+'Música';abas.append(bt);
const px=document.createElement('div');px.id='pMus';px.setAttribute('role','tabpanel');px.setAttribute('aria-labelledby','aba-mus');px.hidden=true;
($('pBox')||tv).after(px);
px.innerHTML=
 '<div id="mMain"></div>'+
 '<div id="mDock"><div id="mMini" hidden><button class="mmopen" id="mmOpen"><img id="mmC" alt=""><span class="mmt"><b id="mmT"></b><span id="mmA"></span></span></button>'+
  '<button class="mlk" id="mmLk" aria-label="Curtir" aria-pressed="false">'+ic('like')+'</button><button id="mmPP" aria-label="Tocar">'+ic('play')+'</button><div class="mmbar"><i id="mmProg"></i></div></div>'+
  '<nav class="mnav" aria-label="Música"><button data-v="inicio">'+ic('home')+'Início</button><button data-v="buscar">'+ic('busca')+'Buscar</button><button data-v="bib">'+ic('bib')+'Sua Biblioteca</button></nav></div>'+
 '<div id="mFull" role="dialog" aria-modal="true" aria-label="Tocando agora" aria-hidden="true">'+
  '<div class="mfh"><button id="mfDown" aria-label="Fechar player">'+ic('down')+'</button><div class="mfctx"><small>TOCANDO DE</small><b id="mfCtx"></b></div>'+
  '<button class="mvid" id="mVid" aria-label="Mostrar vídeo" aria-pressed="false">'+ic('vid')+'</button></div>'+
  '<div class="mfart" id="mfArt"><img id="mCapa" alt=""><div class="myt oc" id="mYtBox"><div id="mYtEl"></div></div></div>'+
  '<div class="mfinfo"><div class="mtxt"><b id="mNome"></b><span id="mArt"></span></div><button class="mlk" id="mLk" aria-label="Curtir" aria-pressed="false">'+ic('like')+'</button></div>'+
  '<input id="mBar" type="range" min="0" max="1000" value="0" aria-label="Posição da música"><div class="mtem"><span id="mCur">0:00</span><span id="mDur">0:00</span></div>'+
  '<div class="mctl"><button id="mShuf" aria-label="Ordem aleatória" aria-pressed="false">'+ic('shuf')+'</button><button id="mAnt" aria-label="Anterior">'+ic('prev')+'</button>'+
  '<button class="mpp" id="mPP" aria-label="Tocar">'+ic('play')+'</button><button id="mProx" aria-label="Próxima">'+ic('next')+'</button>'+
  '<button id="mRep" aria-label="Repetir" aria-pressed="false">'+ic('rep')+'</button></div></div>'+
 '<p id="mMsg" role="status" aria-live="polite"></p>';
const au=document.createElement('audio');au.preload='none';px.append(au);
// Altura do rodapé da música (--mdock): na aba Música a barra dos cachorros (🍖 💧) fica logo ACIMA do menu Início/Buscar/Biblioteca,
// que fica no rodapé como no Spotify. O 'resize' avisa os cachorros para irem para a barra no lugar novo.
let mdockAnt=-1;function medirDock(){const h=px.hidden?0:$('mDock').offsetHeight;if(h===mdockAnt)return;mdockAnt=h;
 document.documentElement.style.setProperty('--mdock',h+'px');window.dispatchEvent(new Event('resize'))}
if('ResizeObserver' in window)new ResizeObserver(medirDock).observe($('mDock'));
px.addEventListener('error',e=>{const im=e.target;if(im&&im.tagName==='IMG'&&(im.classList.contains('mca')||im.classList.contains('mra')))im.removeAttribute('src')},true);

/* ---------- Estado ---------- */
const fonteSalva=ler('fonte4','yt');
const E={f:F[fonteSalva]?fonteSalva:'yt',view:'inicio',voltar:'inicio',pl:null,plLista:[],q:'',fila:[],i:-1,ctx:'',
 curt:ler('curtidas',[]),rec:ler('recentes',[]),alea:ler('alea',false),rep:ler('rep','nao'),tocando:false,verVid:false,aberto:false};
const atual=()=>E.fila[E.i];
const curtiu=t=>E.curt.some(x=>x.id===t.id);
const qtd=(n,um,v)=>n+' '+(n===1?um:v);
const tempo=s=>!isFinite(s)||s<=0?'0:00':Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
let mT=0;const msg=t=>{clearTimeout(mT);$('mMsg').textContent=t||'';if(t)mT=setTimeout(()=>{$('mMsg').textContent=''},4500)};
// capa: troca só quando muda; se a grande (hq720) não existir, o YouTube manda um quadrado cinza de 120 px: usa a média.
function capa(img,src,fb){if(img.dataset.want===(src||''))return;img.dataset.want=src||'';
 img.onerror=()=>{if(fb&&img.getAttribute('src')!==fb)img.src=fb;else img.removeAttribute('src')};
 img.onload=()=>{if(fb&&img.naturalWidth&&img.naturalWidth<=120&&img.getAttribute('src')!==fb)img.src=fb};
 if(src)img.src=src;else img.removeAttribute('src')}

const secs=()=>E.f==='yt'?['Destaques'].concat(youtube.generos):F[E.f].generos.slice();
function nomeG(g){if(g==='lk')return'Músicas Curtidas';if(g==='rec')return'Tocadas recentemente';
 if(E.f==='yt')return g==='Destaques'?'Destaques do momento':g==='Dormir'?'Para dormir':g;
 if(E.f==='rb')return g==='Brasil'?'Rádios do Brasil':'Rádios · '+g;
 return g==='Todos'?'Em alta no Audius':g}
const corPl=g=>g==='lk'?'#5038a0':g==='rec'?'#2e5c7a':corG(Math.max(0,secs().indexOf(g)));
const cache=new Map();
function listaDe(g){if(g==='lk')return Promise.resolve(E.curt.slice());if(g==='rec')return Promise.resolve(E.rec.slice());
 const k=E.f+':'+g;if(!cache.has(k)){const p=Promise.resolve().then(()=>F[E.f].alta(g));p.catch(()=>cache.delete(k));cache.set(k,p)}return cache.get(k)}

/* ---------- Telas ---------- */
let rTok=0,bTok=0,io=null,espera=0;
const chips=()=>'<div class="mchips" role="group" aria-label="De onde vêm as músicas">'+[['yt','Músicas'],['rb','Rádios'],['au','Audius']]
 .map(([k,n])=>'<button data-f="'+k+'" aria-pressed="'+(E.f===k)+'">'+n+'</button>').join('')+'</div>';
const vaz='<li class="mesqr"></li>'.repeat(6);
function render(){rTok++;if(io){io.disconnect();io=null}
 for(const b of px.querySelectorAll('.mnav button')){const on=E.view===b.dataset.v||(E.view==='lista'&&E.voltar===b.dataset.v);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 const m=$('mMain');if(E.view==='buscar')vBuscar(m);else if(E.view==='bib')vBib(m);else if(E.view==='lista')vLista(m);else vInicio(m);marcar()}

function vInicio(m){const h=new Date().getHours(),sd=h>=5&&h<12?'Bom dia':h>=12&&h<18?'Boa tarde':'Boa noite',gs=F[E.f].generos;
 const q=(g,bg,i)=>'<button class="mqt" data-g="'+esc(g)+'"><span class="mqa" style="background:'+bg+'">'+i+'</span><b>'+esc(nomeG(g))+'</b></button>';
 let s='<h1 class="mh1">'+sd+'</h1>'+chips()+'<div class="mquick">'+q('lk','linear-gradient(135deg,#450af5,#c4efd9)',ic('like'))+
  gs.slice(0,5).map((g,i)=>q(g,corG(i+1),ic(E.f==='rb'?'radio':'mus'))).join('')+'</div>';
 const sec=g=>'<section class="msec" data-g="'+esc(g)+'"><div class="msh"><h2>'+esc(nomeG(g))+'</h2><button class="mall" data-g="'+esc(g)+'" aria-label="Mostrar tudo: '+esc(nomeG(g))+'">Mostrar tudo</button></div>'+
  '<div class="mcar">'+'<div class="mcard mesq"></div>'.repeat(3)+'</div></section>';
 if(E.rec.length)s+=sec('rec');for(const g of secs())s+=sec(g);
 m.innerHTML=s;const all=[...m.querySelectorAll('.msec')];
 if('IntersectionObserver' in window){io=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){io.unobserve(x.target);encher(x.target)}},{rootMargin:'250px 0px'});all.forEach(x=>io.observe(x))}
 else all.forEach(encher)}
function encher(sec){const g=sec.dataset.g,car=sec.querySelector('.mcar'),tok=rTok;
 listaDe(g).then(l=>{if(tok!==rTok)return;l=l.slice(0,16);
  car.innerHTML=l.length?l.map((t,i)=>'<button class="mcard" data-i="'+i+'" data-id="'+esc(t.id)+'" aria-label="'+esc('Tocar '+t.titulo+', de '+t.artista)+'">'+arte(t,'mca')+
   '<b>'+esc(t.titulo)+'</b><span>'+esc(t.vivo?'Ao vivo · '+t.artista:t.artista)+'</span></button>').join(''):'<p class="mvz">Nada por aqui agora.</p>';
  car.onclick=e=>{const b=e.target.closest('.mcard[data-i]');if(b)tocarDe(l,+b.dataset.i,nomeG(g))};marcar()})
 .catch(()=>{if(tok!==rTok)return;car.innerHTML='<p class="mvz">Não carregou agora. <button class="mre">Tentar de novo</button></p>';
  car.querySelector('.mre').onclick=()=>{car.innerHTML='<div class="mcard mesq"></div>'.repeat(3);encher(sec)}})}

function linhas(ul,l,ctx,vazio){
 if(!l.length){ul.innerHTML='<li class="mvz">'+esc(vazio)+'</li>';return}
 ul.innerHTML=l.map((t,i)=>'<li data-i="'+i+'" data-id="'+esc(t.id)+'"><button class="mi" aria-label="'+esc('Tocar '+t.titulo+', de '+t.artista)+'">'+arte(t,'mra')+
  '<div><b>'+esc(t.titulo)+'</b><span>'+esc(t.artista+(t.vivo?' · Ao vivo':t.dur?' · '+tempo(t.dur):''))+'</span></div></button>'+
  '<button class="mlk" data-lk="'+esc(t.id)+'" aria-pressed="'+curtiu(t)+'" aria-label="'+esc('Curtir: '+t.titulo)+'">'+ic('like')+'</button></li>').join('');
 ul.onclick=e=>{const li=e.target.closest('li[data-i]');if(!li)return;const i=+li.dataset.i;if(e.target.closest('.mlk'))curtir(l[i]);else if(e.target.closest('.mi'))tocarDe(l,i,ctx)};marcar()}

function vLista(m){const g=E.pl,nm=nomeG(g),tok=rTok;E.plLista=[];
 m.innerHTML='<div class="mph" style="--c:'+corPl(g)+'"><button class="mvolta" aria-label="Voltar">'+ic('back')+'</button>'+
  '<div class="mpart" aria-hidden="true">'+(g==='lk'?ic('like'):g==='rec'?ic('rel'):esc(nm))+'</div><h1>'+esc(nm)+'</h1><p id="mPlSub"></p>'+
  '<div class="macts"><button class="mshf" aria-label="Ordem aleatória" aria-pressed="'+E.alea+'">'+ic('shuf')+'</button><button class="mplay" aria-label="'+esc('Tocar '+nm)+'">'+ic('play')+'</button></div></div>'+
  '<ul class="mrows" id="mRows">'+vaz+'</ul>';
 const sub=g==='lk'?'Só neste celular':g==='rec'?'Suas últimas':F[E.f].nome;$('mPlSub').textContent=sub;
 listaDe(g).then(l=>{if(tok!==rTok)return;E.plLista=l;
  $('mPlSub').textContent=sub+' · '+(g==='lk'||g==='rec'?qtd(l.length,'item','itens'):E.f==='rb'?qtd(l.length,'rádio','rádios'):qtd(l.length,'música','músicas'));
  linhas($('mRows'),l,nm,g==='lk'?'Toque no coração de uma música ou rádio para guardar aqui.':'Nada por aqui agora.')})
 .catch(e=>{if(tok!==rTok)return;$('mRows').innerHTML='<li class="mvz">Não deu para carregar: '+esc(e.message||'sem internet?')+'</li>'})}
function tocarPl(){const l=E.plLista;if(!l.length)return;const a=atual(),nm=nomeG(E.pl);
 if(a&&E.ctx===nm&&l.some(x=>x.id===a.id)){pp();return}tocarDe(l,E.alea?Math.floor(Math.random()*l.length):0,nm)}

function vBuscar(m){
 m.innerHTML='<h1 class="mh1">Buscar</h1>'+chips()+'<form class="mbusca" id="mForm" role="search">'+ic('busca')+
  '<input id="mBusca" type="search" enterkeyhint="search" autocomplete="off" placeholder="'+(E.f==='rb'?'Que rádio você quer ouvir?':'O que você quer ouvir?')+'" aria-label="Buscar"></form><div id="mRes"></div>';
 const inp=$('mBusca');inp.value=E.q;
 inp.addEventListener('input',()=>{clearTimeout(espera);espera=setTimeout(()=>{E.q=inp.value.trim();resultados()},450)});
 $('mForm').onsubmit=e=>{e.preventDefault();clearTimeout(espera);E.q=inp.value.trim();inp.blur();resultados()};resultados()}
function resultados(){const r=$('mRes');if(!r)return;const n=++bTok;
 if(!E.q){r.innerHTML='<h2 class="mh2">Navegar por todas as seções</h2><div class="mbrowse">'+secs().map((g,i)=>'<button class="mbt" data-g="'+esc(g)+'" style="background:'+corG(i)+'">'+esc(nomeG(g))+'</button>').join('')+'</div>';return}
 r.innerHTML='<ul class="mrows">'+vaz+'</ul>';
 F[E.f].buscar(E.q).then(l=>{if(n!==bTok)return;r.innerHTML='<h2 class="mh2"></h2><ul class="mrows"></ul>';r.firstChild.textContent='Resultados para “'+E.q+'”';
  linhas(r.querySelector('ul'),l,'Busca: '+E.q,'Nada encontrado. Tente outro nome.')})
 .catch(e=>{if(n!==bTok)return;r.innerHTML='<p class="mvz">Não deu para buscar: '+esc(e.message||'sem internet?')+'</p>'})}

function vBib(m){
 m.innerHTML='<h1 class="mh1">Sua Biblioteca</h1>'+
  '<button class="mlib" data-g="lk"><span class="mla" style="background:linear-gradient(135deg,#450af5,#c4efd9)">'+ic('like')+'</span><span><b>Músicas Curtidas</b><small>Playlist · '+qtd(E.curt.length,'item','itens')+'</small></span></button>'+
  '<button class="mlib" data-g="rec"><span class="mla" style="background:#2e5c7a">'+ic('rel')+'</span><span><b>Tocadas recentemente</b><small>'+qtd(E.rec.length,'item','itens')+'</small></span></button>'+
  '<details id="mAj"><summary>Ajustes da música</summary><p><b>Músicas</b> busca faixas completas e toca pelo player oficial do YouTube (no player aberto, toque na câmera para ver o vídeo). '+
  '<b>Rádios</b> toca mais de 40 mil estações ao vivo e <b>Audius</b> toca MP3 livre. Curtidas e recentes ficam só neste celular.</p>'+
  '<form id="mChF" class="r"><input id="mCh" type="password" autocomplete="off" placeholder="Chave do Audius (opcional)" aria-label="Chave do Audius"><button>Salvar</button></form></details>';
 $('mChF').onsubmit=e=>{e.preventDefault();gravar('chave',$('mCh').value.trim());$('mCh').value='';cache.clear();msg('Chave salva neste celular.')}}

$('mMain').addEventListener('click',e=>{
 const ch=e.target.closest('.mchips button');if(ch){if(E.f!==ch.dataset.f){E.f=ch.dataset.f;gravar('fonte4',E.f);render()}return}
 const pl=e.target.closest('.mqt,.mbt,.mall,.mlib');if(pl){if(E.view!=='lista')E.voltar=E.view;E.pl=pl.dataset.g;E.view='lista';render();window.scrollTo(0,0);return}
 if(e.target.closest('.mvolta')){E.view=E.voltar||'inicio';render();window.scrollTo(0,0);return}
 if(e.target.closest('.mplay')){tocarPl();return}
 const sh=e.target.closest('.mshf');if(sh){E.alea=!E.alea;gravar('alea',E.alea);sh.setAttribute('aria-pressed',E.alea);pintarTocando()}});
px.querySelector('.mnav').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(E.view===b.dataset.v&&b.dataset.v==='buscar'){const i=$('mBusca');if(i)i.focus();return}E.view=b.dataset.v;render();window.scrollTo(0,0)};

/* ---------- Motor (YouTube IFrame + áudio HTML5) ---------- */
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
function prog(c,d){if(!arrastando)$('mBar').value=d?c/d*1000:0;$('mCur').textContent=tempo(c);$('mDur').textContent=tempo(d);$('mmProg').style.width=(d?Math.min(100,c/d*100):0)+'%'}
function ligarTickYT(){
 clearInterval(ytTick);
 ytTick=setInterval(()=>{
  const t=atual();if(!t||t.f!=='yt'||!ytOk||!ytP||!E.tocando)return;
  try{prog(ytP.getCurrentTime()||0,ytP.getDuration()||t.dur||0)}catch(e){}
 },500);
}
function pararAudio(){try{au.pause();au.removeAttribute('src');au.load()}catch(e){}}
function pararYT(){clearInterval(ytTick);try{if(ytOk&&ytP&&ytP.stopVideo)ytP.stopVideo()}catch(e){}}

function marcar(){const a=atual();
 for(const el of px.querySelectorAll('#mMain [data-id]'))el.classList.toggle('toca',!!a&&el.dataset.id===a.id);
 for(const b of px.querySelectorAll('#mMain [data-lk]'))b.setAttribute('aria-pressed',E.curt.some(x=>x.id===b.dataset.lk));
 const on=E.tocando&&E.view==='lista'&&E.ctx===nomeG(E.pl);
 for(const b of px.querySelectorAll('.mplay')){b.innerHTML=ic(on?'pause':'play');b.setAttribute('aria-label',(on?'Pausar ':'Tocar ')+nomeG(E.pl))}}

function pintarTocando(){const t=atual();$('mMini').hidden=!t;if(!t){if(E.aberto)abrirFull(false);marcar();return}
 const h=hashH(t.id);$('mMini').style.background='hsl('+h+',32%,24%)';
 $('mFull').style.background='linear-gradient(180deg,hsl('+h+',42%,36%) 0%,hsl('+h+',30%,16%) 55%,#121212 100%)';
 capa($('mmC'),capaP(t));capa($('mCapa'),capaG(t),t.vid?ytCapa(t.vid):'');
 $('mmT').textContent=$('mNome').textContent=t.titulo;$('mmA').textContent=$('mArt').textContent=t.artista;
 $('mmOpen').setAttribute('aria-label','Abrir player: '+t.titulo+', de '+t.artista);
 $('mfCtx').textContent=E.ctx||F[t.f].nome;
 const v=E.verVid&&t.f==='yt';$('mVid').hidden=t.f!=='yt';$('mVid').setAttribute('aria-pressed',v);$('mVid').setAttribute('aria-label',v?'Esconder vídeo':'Mostrar vídeo');
 $('mYtBox').classList.toggle('oc',!v);$('mfArt').classList.toggle('vid',v);$('mFull').classList.toggle('vivo',!!t.vivo);
 if(t.vivo){$('mCur').textContent='Ao vivo';$('mDur').textContent='Rádio';$('mmProg').style.width='100%'}
 const pi=ic(E.tocando?'pause':'play'),pl=E.tocando?'Pausar':'Tocar';
 for(const b of [$('mPP'),$('mmPP')]){b.innerHTML=pi;b.setAttribute('aria-label',pl)}
 for(const b of [$('mLk'),$('mmLk')])b.setAttribute('aria-pressed',curtiu(t));
 $('mShuf').setAttribute('aria-pressed',E.alea);$('mRep').setAttribute('aria-pressed',E.rep!=='nao');
 $('mRep').setAttribute('aria-label','Repetir: '+{nao:'desligado',todas:'todas',uma:'só esta'}[E.rep]);$('mRep').style.opacity=E.rep==='uma'?'.75':'';
 marcar()}

function abrirFull(on){if(on&&!atual())return;E.aberto=on;$('mFull').classList.toggle('on',on);$('mFull').setAttribute('aria-hidden',!on);
 document.documentElement.classList.toggle('mus-trava',on);if(on)$('mfDown').focus();else if(!$('mMini').hidden&&!px.hidden)$('mmOpen').focus()}

function tocarDe(lista,i,ctx){erros=0;let f=lista.slice(),k=i;
 if(E.alea){const p=f.splice(i,1)[0];for(let j=f.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[f[j],f[r]]=[f[r],f[j]]}f=[p,...f];k=0}
 E.fila=f;E.i=k;E.ctx=ctx||'';tocar()}
let tPed=0;
async function tocar(){const t=atual();if(!t)return;const n=++tPed;E.tocando=true;
 E.rec=[Object.assign({},t),...E.rec.filter(x=>x.id!==t.id)].slice(0,30);gravar('recentes',E.rec);
 prog(0,t.dur||0);pintarTocando();
 if(t.f==='yt'){
  pararAudio();garantirYT();
  if(ytOk&&ytP)ytP.loadVideoById(t.vid);else ytPend=t.vid;
  sessao();return;
 }
 pararYT();E.verVid=false;
 try{const fo=F[t.f];if(!fo||!fo.url)throw new Error('fonte antiga');const u=await fo.url(t);if(n!==tPed)return;au.src=u;await au.play();erros=0}
 catch(e){if(n!==tPed||e.name==='NotAllowedError'){E.tocando=false;pintarTocando();return}pular()}
 sessao();pintarTocando()}
function pular(){if(++erros>4){erros=0;E.tocando=false;msg('Várias faixas não tocaram. Confira a internet.');pararAudio();pararYT();pintarTocando();return}
 msg('Essa não tocou. Indo para a próxima…');setTimeout(()=>prox(true),900)}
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
function curtir(t){if(!t)return;E.curt=curtiu(t)?E.curt.filter(x=>x.id!==t.id):[Object.assign({},t),...E.curt];gravar('curtidas',E.curt);
 if(E.view==='bib'||(E.view==='lista'&&E.pl==='lk')){const y=window.scrollY;render();window.scrollTo(0,y)}pintarTocando()}
function sessao(){const t=atual();if(!t||!('mediaSession' in navigator))return;
 const c=capaG(t);try{navigator.mediaSession.metadata=new MediaMetadata({title:t.titulo,artist:t.artista,album:E.ctx||'Nossa casinha',artwork:c?[{src:c,sizes:'512x512'}]:[]})}catch(e){}}
if('mediaSession' in navigator){const ms=navigator.mediaSession,h=(a,f)=>{try{ms.setActionHandler(a,f)}catch(e){}};
 h('play',pp);h('pause',pp);h('previoustrack',ant);h('nexttrack',()=>prox());h('seekto',d=>{const t=atual();if(!t||t.vivo)return;if(t.f==='yt'&&ytOk&&ytP)ytP.seekTo(d.seekTime,true);else au.currentTime=d.seekTime})}

au.addEventListener('timeupdate',()=>{const t=atual();if(!t||t.f==='yt'||t.vivo)return;prog(au.currentTime,au.duration||t.dur||0)});
au.addEventListener('play',()=>{E.tocando=true;pintarTocando()});au.addEventListener('pause',()=>{E.tocando=false;pintarTocando()});
au.addEventListener('ended',()=>prox(true));au.addEventListener('error',()=>{if(au.getAttribute('src')&&atual()&&atual().f!=='yt')pular()});
$('mBar').addEventListener('input',()=>{arrastando=true});
$('mBar').addEventListener('change',e=>{const t=atual();arrastando=false;if(!t||t.vivo)return;
 const d=t.f==='yt'&&ytOk&&ytP?(ytP.getDuration()||t.dur||0):(au.duration||t.dur||0);
 if(!d)return;const s=e.target.value/1000*d;
 if(t.f==='yt'&&ytOk&&ytP)ytP.seekTo(s,true);else au.currentTime=s});
$('mPP').onclick=pp;$('mmPP').onclick=pp;$('mProx').onclick=()=>prox();$('mAnt').onclick=ant;
$('mLk').onclick=()=>curtir(atual());$('mmLk').onclick=()=>curtir(atual());
$('mmOpen').onclick=()=>abrirFull(true);$('mfDown').onclick=()=>abrirFull(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&E.aberto)abrirFull(false)});
$('mVid').onclick=()=>{E.verVid=!E.verVid;pintarTocando()};
$('mShuf').onclick=()=>{E.alea=!E.alea;gravar('alea',E.alea);pintarTocando();for(const b of px.querySelectorAll('.mshf'))b.setAttribute('aria-pressed',E.alea)};
$('mRep').onclick=()=>{E.rep={nao:'todas',todas:'uma',uma:'nao'}[E.rep];gravar('rep',E.rep);pintarTocando()};

/* ---------- Aba ---------- */
let abriu=false;
function mostrar(on){px.hidden=!on;document.body.classList.toggle('mus-on',on);medirDock();if(!on){if(E.aberto)abrirFull(false);return}
 for(const id of ['pAr','pTv','pBox'])if($(id))$(id).hidden=true;
 for(const x of abas.children){const s=x===bt;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1}
 try{localStorage.setItem('aba','mus')}catch(e){}
 if(!abriu){abriu=true;render()}}
abas.addEventListener('click',e=>{const x=e.target.closest('[role=tab]');if(x)mostrar(x===bt)});
abas.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')mostrar(false)});
if(window.abaIni==='mus')mostrar(true);
})();
