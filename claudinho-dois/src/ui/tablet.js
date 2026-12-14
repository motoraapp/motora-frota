import { safeGet, safeSet } from '../core/config.js';

export function tabletSettings({storage, vad, pause, interrupt, setMode, idle, sleep}) {
  const byId = id => document.getElementById(id);
  const persist = (id, apply) => {
    const field = byId(id);
    const saved = safeGet('c2.'+id, '', storage);
    if ([...field.options].some(o => o.value === saved)) field.value = saved;
    apply(field.value);
    field.addEventListener('change', () => {
      safeSet('c2.'+id,field.value,storage);
      apply(field.value,true);
    });
  };
  persist('voiceDelay', value => {
    vad.shortSilenceMs = Number(value);
    vad.mediumSilenceMs = Number(value)+400;
    vad.longSilenceMs = Number(value)+700;
  });
  persist('voiceGain', value => { vad.noiseMultiplier = Number(value); });
  persist('voiceEngine', (value, changed) => {
    if (!changed) return;
    pause();
    if (value === 'local') setMode('wake');
    byId('voiceHint').textContent = 'Escuta pausada. Toque em Ativar para usar a nova opção.';
  });
  persist('nightMode', value => {
    byId('orbCanvas').style.filter = value === 'on' ? 'brightness(48%)' : '';
  });
  let since = 0;
  persist('voiceWindow', () => { since = 0; });
  setInterval(() => {
    const seconds = Number(byId('voiceWindow').value);
    if (!seconds || !idle()) { since=0; return; }
    if (!since) since=Date.now();
    if (Date.now()-since >= seconds*1000) { since=0; sleep(); }
  },500);
  byId('cutVoice').onclick=interrupt;
  const note=byId('localNote'), project=byId('noteProject'), result=byId('noteResult');
  const key=()=> 'c2.nota.'+project.value.trim().toLowerCase();
  const read=()=>{note.value=safeGet(key(),'',storage);result.textContent='';};
  project.oninput=read;
  read();
  byId('noteSave').onclick=()=>{
    result.textContent=!project.value.trim()?'Informe o projeto.':
      safeSet(key(),note.value,storage)?'Nota salva no aparelho.':'Falha ao salvar.';
  };
  byId('noteDelete').onclick=()=>{
    if(!confirm('Apagar esta nota?'))return;
    try { storage.removeItem(key()); read(); result.textContent='Nota apagada.'; }
    catch {result.textContent='Falha ao apagar.';}
  };
  byId('noteExport').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([note.value],{type:'text/plain;charset=utf-8'}));
    a.download='claudinho-nota.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
  };
}
