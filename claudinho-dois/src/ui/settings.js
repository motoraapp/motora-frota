import { getHubConfig } from '../core/config.js';
// Gerenciador de UI de configurações, modo tela cheia só olhinhos, modo soletrar senha,
// validação de credenciais de provedores e atualização segura do Service Worker.

import {
  CLAUDINHO_VERSAO,
  STORAGE_KEYS,
  getCloudMemoryKey,
  getProviderKey,
  getSelectedProvider,
  getSelectedVoice,
  isBargeInEnabled,
  isFallbackAllowed,
  isStaticHost,
  safeGet,
  safeSet,
  setProviderKey,
} from '../core/config.js';
import { PROVIDER_CATALOG } from '../ai/providers.js';

const PT_SPELL_MAP = {
  a: 'a', á: 'a', b: 'b', bê: 'b', be: 'b', c: 'c', cê: 'c', ce: 'c',
  d: 'd', dê: 'd', de: 'd', e: 'e', é: 'e', ê: 'e', f: 'f', efe: 'f', éfe: 'f',
  g: 'g', gê: 'g', ge: 'g', h: 'h', agá: 'h', aga: 'h', i: 'i', í: 'i',
  j: 'j', jota: 'j', k: 'k', ká: 'k', ka: 'k', cá: 'k', ca: 'k',
  l: 'l', ele: 'l', éle: 'l', m: 'm', eme: 'm', ême: 'm', n: 'n', ene: 'n', êne: 'n',
  o: 'o', ó: 'o', ô: 'o', p: 'p', pê: 'p', pe: 'p', q: 'q', quê: 'q', que: 'q',
  r: 'r', erre: 'r', érre: 'r', s: 's', esse: 's', ésse: 's', t: 't', tê: 't', te: 't',
  u: 'u', ú: 'u', v: 'v', vê: 'v', ve: 'v', w: 'w', dáblio: 'w', dablio: 'w', double: 'w',
  x: 'x', xis: 'x', xiz: 'x', y: 'y', ípsilon: 'y', ipsilon: 'y', ypsilon: 'y',
  z: 'z', zê: 'z', ze: 'z',
  zero: '0', um: '1', uma: '1', dois: '2', duas: '2', três: '3', tres: '3',
  quatro: '4', cinco: '5', seis: '6', meia: '6', sete: '7', oito: '8', nove: '9',
  arroba: '@', ponto: '.', traço: '-', traco: '-', hífen: '-', hifen: '-', menos: '-',
  underline: '_', sublinhado: '_', exclamação: '!', exclamacao: '!',
  interrogação: '?', interrogacao: '?', hashtag: '#', cerquilha: '#',
  cifrão: '$', cifrao: '$', porcento: '%', asterisco: '*', mais: '+', igual: '=',
  barra: '/', espaço: ' ', espaco: ' ',
};

export function attachVersionBadge() {
  const show = () => {
    if (document.getElementById('versaoClaudinho')) return;
    const el = document.createElement('div');
    el.id = 'versaoClaudinho';
    el.textContent = CLAUDINHO_VERSAO + " · Tablet 02";
    el.style.cssText = 'position:fixed;left:8px;bottom:calc(6px + env(safe-area-inset-bottom));z-index:99999;font:11px/1.2 ui-monospace,Menlo,monospace;color:rgba(255,255,255,.45);pointer-events:none;';
    document.body.appendChild(el);
  };
  if (document.body) show();
  else document.addEventListener('DOMContentLoaded', show);
}

export function attachSaveButton(input, onSave) {
  if (!input || input.dataset.temSalvar) return;
  input.dataset.temSalvar = '1';
  const linha = document.createElement('div');
  linha.style.cssText = 'display:flex;gap:6px;align-items:center;width:100%;margin-top:6px;';
  input.parentNode.insertBefore(linha, input);
  linha.appendChild(input);
  input.style.flex = '1 1 auto';
  input.style.minWidth = '0';
  input.style.marginTop = '0';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn-primary';
  btn.textContent = 'Salvar';
  btn.style.cssText = 'flex:0 0 auto;padding:8px 12px;white-space:nowrap;';

  const aviso = document.createElement('div');
  aviso.style.cssText = 'font-size:12px;margin:2px 0 4px;min-height:14px;';
  linha.insertAdjacentElement('afterend', aviso);

  btn.addEventListener('click', async () => {
    const valor = input.value.trim();
    input.value = valor;
    btn.disabled = true;
    aviso.style.color = '#94a3b8';
    aviso.textContent = 'Salvando...';
    try {
      const msg = await onSave(valor);
      aviso.style.color = '#4ade80';
      aviso.textContent = msg || 'Salvo ✓';
    } catch (err) {
      aviso.style.color = '#f87171';
      aviso.textContent = err.message || 'Não consegui salvar';
    } finally {
      btn.disabled = false;
    }
  });
  linha.appendChild(btn);

  const ajustar = () => {
    const esc = input.classList.contains('hidden');
    linha.style.display = esc ? 'none' : 'flex';
    aviso.style.display = esc ? 'none' : '';
  };
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(ajustar).observe(input, { attributes: true, attributeFilter: ['class'] });
  }
  ajustar();
}

export function initFullscreenMode({ btnFullscreenEyes, btnGearToggle, onWakeLock, onModeChange }) {
  const staticHost = isStaticHost();
  const isStandalonePWA =
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  const isMobileScreen = window.innerWidth <= 820;

  let eyesOnlyMode = false;

  function setEyesFullscreen(enable, triggerNativeFs = false) {
    eyesOnlyMode = enable;
    document.body.classList.toggle('eyes-fullscreen', enable);
    document.body.classList.toggle('pwa-settings-open', !enable && (staticHost || isStandalonePWA || isMobileScreen));

    if (btnGearToggle) {
      const showGear = enable || staticHost || isStandalonePWA || isMobileScreen;
      btnGearToggle.classList.toggle('hidden', !showGear);
      btnGearToggle.innerHTML = enable ? '&#9881;' : '&times;';
      btnGearToggle.title = enable ? 'Abrir configurações e informações' : 'Voltar para tela limpa (só olhinhos)';
      btnGearToggle.setAttribute('aria-label', btnGearToggle.title);
    }
    try { onModeChange?.(enable); } catch (_) {}

    if (enable) {
      onWakeLock?.();
      if (triggerNativeFs && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  if (btnFullscreenEyes) btnFullscreenEyes.addEventListener('click', () => setEyesFullscreen(true, true));
  if (btnGearToggle) btnGearToggle.addEventListener('click', () => setEyesFullscreen(!eyesOnlyMode, false));

  if (staticHost || isStandalonePWA || isMobileScreen) {
    setEyesFullscreen(true, false);
  }

  return { setEyesFullscreen, isEyesOnly: () => eyesOnlyMode };
}

export function initSettingsPanel({
  aiProvider,
  aiApiKey,
  voiceSelect,
  aiKeyHelp,
  providerStatus,
  aiManager,
  antigravity,
  memory,
  storage,
  onBargeInToggle,
  onProviderChanged,
  log = () => {},
}) {
  // Restaura voz salva
  if (voiceSelect) {
    voiceSelect.value = getSelectedVoice(storage);
    voiceSelect.addEventListener('change', () => {
      safeSet(STORAGE_KEYS.VOICE, voiceSelect.value, storage);
      log('ES8311', `Voz neural alterada para ${voiceSelect.value}`, 'sys');
    });
  }

  // Cria seletor de modelo dinâmico por provedor
  let modelSelect = document.getElementById('aiModelSelect');
  if (!modelSelect && aiApiKey) {
    modelSelect = document.createElement('select');
    modelSelect.id = 'aiModelSelect';
    modelSelect.title = 'Modelo do provedor selecionado';
    aiApiKey.insertAdjacentElement('beforebegin', modelSelect);
    modelSelect.addEventListener('change', () => {
      const prov = aiProvider ? aiProvider.value : 'groq';
      safeSet(STORAGE_KEYS.AI_MODEL_PREFIX + prov, modelSelect.value, storage);
      if (prov === 'groq') safeSet(STORAGE_KEYS.GROQ_MODEL, modelSelect.value, storage);
      log('IA', `Modelo de ${prov} alterado para ${modelSelect.value}`, 'sys');
    });
  }

  // Opções de consentimento: reserva de IA (grupo IA) e interromper pela voz (grupo Voz).
  // Cada uma é criada só se não existir e ligada uma única vez.
  function criarCheck(id, texto, depoisDe) {
    let chk = document.getElementById(id);
    if (chk || !depoisDe) return chk;
    const label = document.createElement('label');
    label.className = 'check-row';
    label.innerHTML = `<input type="checkbox" id="${id}" /><span></span>`;
    label.querySelector('span').textContent = texto;
    depoisDe.insertAdjacentElement('afterend', label);
    return document.getElementById(id);
  }

  const chkFallback = criarCheck(
    'chkAllowFallback',
    'Permitir fallback automático para outro provedor de IA (opcional)',
    aiKeyHelp || aiApiKey
  );
  if (chkFallback && !chkFallback.dataset.ligado) {
    chkFallback.dataset.ligado = '1';
    chkFallback.checked = isFallbackAllowed(storage);
    chkFallback.addEventListener('change', () => {
      safeSet(STORAGE_KEYS.ALLOW_FALLBACK, chkFallback.checked ? '1' : '0', storage);
      log('IA', chkFallback.checked ? 'Fallback automático entre provedores AUTORIZADO.' : 'Fallback automático desativado (usa apenas o provedor escolhido).', 'sys');
    });
  }

  const chkBargeIn = criarCheck(
    'chkBargeIn',
    'Permitir interromper a fala do Claudinho pela voz (quando AEC disponível)',
    voiceSelect
  );
  if (chkBargeIn && !chkBargeIn.dataset.ligado) {
    chkBargeIn.dataset.ligado = '1';
    chkBargeIn.checked = isBargeInEnabled(storage);
    chkBargeIn.addEventListener('change', () => {
      safeSet(STORAGE_KEYS.BARGE_IN, chkBargeIn.checked ? '1' : '0', storage);
      onBargeInToggle?.(chkBargeIn.checked);
    });
  }

  if (!document.getElementById('diagSummaryLine') && voiceSelect) {
    const diag = document.createElement('div');
    diag.id = 'diagSummaryLine';
    diag.className = 'mono-dim diag-line';
    voiceSelect.insertAdjacentElement('afterend', diag);
  }

  function populateModels(providerId) {
    if (!modelSelect) return;
    const cat = PROVIDER_CATALOG[providerId] || PROVIDER_CATALOG.groq;
    modelSelect.innerHTML = '';
    const saved = safeGet(
      STORAGE_KEYS.AI_MODEL_PREFIX + providerId,
      providerId === 'groq' ? safeGet(STORAGE_KEYS.GROQ_MODEL, cat.defaultModel, storage) : cat.defaultModel,
      storage
    );
    const list = cat.models.includes(saved) ? cat.models : [saved, ...cat.models].filter(Boolean);
    for (const m of list) {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = `Modelo: ${m}`;
      if (m === saved) opt.selected = true;
      modelSelect.appendChild(opt);
    }
  }

  function syncProviderUI() {
    if (!aiProvider || !aiApiKey) return;
    const prov = aiProvider.value;
    const cat = PROVIDER_CATALOG[prov] || PROVIDER_CATALOG.groq;
    aiApiKey.classList.toggle('hidden', !cat.needsKey);
    if (cat.keyPlaceholder) aiApiKey.placeholder = cat.keyPlaceholder;
    if (aiKeyHelp) aiKeyHelp.classList.toggle('hidden', prov !== 'groq');
    aiApiKey.value = getProviderKey(prov, storage);
    populateModels(prov);

    if (providerStatus) {
      if (!cat.needsKey) {
        providerStatus.textContent = `${cat.label} (Pronto)`;
      } else if (aiApiKey.value.trim()) {
        providerStatus.textContent = `${cat.label} (Chave OK)`;
      } else {
        providerStatus.textContent = `${cat.label} (Cole a chave)`;
      }
    }
  }

  if (aiProvider) {
    aiProvider.value = getSelectedProvider(storage);
    aiProvider.addEventListener('change', () => {
      safeSet(STORAGE_KEYS.AI_PROVIDER, aiProvider.value, storage);
      syncProviderUI();
      onProviderChanged?.(aiProvider.value);
    });
  }

  if (aiApiKey) {
    aiApiKey.addEventListener('input', () => {
      const prov = aiProvider ? aiProvider.value : 'groq';
      setProviderKey(prov, aiApiKey.value, storage);
      syncProviderUI();
    });
  }

  syncProviderUI();

  // Campos do Hub (Antigravity / Voz Neural do PC) e chave de memória na nuvem
  function criarCampoHub(id, placeholder, storageKey, tipo, slotId) {
    if (!aiApiKey || document.getElementById(id)) return null;
    const inp = document.createElement('input');
    inp.id = id;
    inp.type = tipo;
    inp.placeholder = placeholder;
    inp.className = aiApiKey.className.replace('hidden', '').trim();
    inp.style.display = 'block';
    inp.style.marginTop = '6px';
    inp.autocomplete = 'off';
    inp.value = safeGet(storageKey, '', storage);
    inp.addEventListener('input', () => safeSet(storageKey, inp.value.trim(), storage));
    const slot = slotId ? document.getElementById(slotId) : null;
    if (slot) {
      slot.appendChild(inp); // cada campo no seu grupo (PC ou Memória)
    } else {
      const ref = document.getElementById('hubTokenInput') || document.getElementById('hubUrlInput') || aiApiKey;
      ref.insertAdjacentElement('afterend', inp);
    }
    return inp;
  }

  const hubUrlInput = criarCampoHub('hubUrlInput', 'Endereço do PC (Codex)', STORAGE_KEYS.HUB_URL, 'url', 'hubFieldsSlot');
  if (hubUrlInput) hubUrlInput.value = getHubConfig(storage).rawUrl;
  const hubTokenInput = criarCampoHub('hubTokenInput', 'Token do PC (config.json do hub)', STORAGE_KEYS.HUB_TOKEN, 'password', 'hubFieldsSlot');
  getCloudMemoryKey(storage);
  const memChaveInput = criarCampoHub('memChaveInput', 'Chave da memória (use a mesma em outro aparelho)', STORAGE_KEYS.CLOUD_KEY, 'text', 'memFieldsSlot');

  if (memChaveInput) {
    memChaveInput.addEventListener('change', () => {
      if (memChaveInput.value.trim().length >= 16) memory.loadFromCloud();
    });
  }

  // Botões "Salvar" com validação real de credenciais
  attachSaveButton(aiApiKey, async (valor) => {
    const prov = aiProvider ? aiProvider.value : 'groq';
    setProviderKey(prov, valor, storage);
    if (aiProvider) safeSet(STORAGE_KEYS.AI_PROVIDER, prov, storage);
    if (prov === 'groq') aiManager.getAdapter('groq')?.clearModelCache?.();
    syncProviderUI();
    if (!valor) return 'Chave apagada ✓';

    const adapter = aiManager.getAdapter(prov);
    if (!adapter) return 'Salvo ✓';
    const check = await adapter.validateCredentials(valor);
    if (!check.ok) throw new Error(`Salva, mas inválida: ${check.reason || 'recusada'}`);
    return `Salvo ✓ — ${adapter.info.label} validado`;
  });

  attachSaveButton(hubUrlInput, async (valor) => {
    const limpo = valor.replace(/\/+$/, '');
    if (limpo && !/^https:\/\//i.test(limpo) && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(limpo)) {
      throw new Error('Use um endereço seguro https://');
    }
    safeSet(STORAGE_KEYS.HUB_URL, limpo, storage);
    return limpo ? 'Salvo ✓' : 'Endereço apagado ✓';
  });

  attachSaveButton(hubTokenInput, async (valor) => {
    safeSet(STORAGE_KEYS.HUB_TOKEN, valor, storage);
    if (!valor) return 'Token apagado ✓';
    const base = getHubConfig(storage).url;
    if (!base) return 'Salvo ✓ (falta o endereço do PC)';
    const res = await antigravity.testarConexao({ url: base, token: valor });
    if (res.authFailed) throw new Error('Salvo, mas o PC recusou esse token');
    return res.ok ? 'Salvo ✓ — PC respondeu' : `Salvo ✓ (${res.reason})`;
  });

  attachSaveButton(memChaveInput, async (valor) => {
    if (valor.length < 16) throw new Error('A chave da memória precisa ter pelo menos 16 caracteres');
    safeSet(STORAGE_KEYS.CLOUD_KEY, valor, storage);
    await memory.loadFromCloud();
    return 'Salvo ✓ — memória sincronizada';
  });

  return {
    syncProviderUI,
    getDiagSummaryEl: () => document.getElementById('diagSummaryLine'),
  };
}

export function createPasswordSpellingController({
  chkAllowPassword,
  btnPasswordMode,
  pwMaskDisplay,
  statePill,
  heardLine,
  replyLine,
  storage,
  speak,
  playChime,
  onExitToListening,
  log = () => {},
}) {
  let active = false;
  let typedCount = 0;

  if (chkAllowPassword) {
    chkAllowPassword.checked = safeGet(STORAGE_KEYS.ALLOW_PW, '0', storage) === '1';
    chkAllowPassword.addEventListener('change', () => {
      safeSet(STORAGE_KEYS.ALLOW_PW, chkAllowPassword.checked ? '1' : '0', storage);
      if (!chkAllowPassword.checked && active) setActive(false, false);
      log('SECURITY', chkAllowPassword.checked ? 'Digitação de senhas AUTORIZADA pelo usuário.' : 'Digitação de senhas desativada.', 'warn');
    });
  }

  function updateUI() {
    if (btnPasswordMode) {
      btnPasswordMode.textContent = active ? 'Modo Digitar Senha: ATIVO (Parar)' : 'Modo Digitar Senha: OFF';
      btnPasswordMode.classList.toggle('pw-active', active);
    }
    if (pwMaskDisplay) {
      pwMaskDisplay.textContent = active ? `${'•'.repeat(Math.min(20, typedCount))} (${typedCount})` : '';
    }
    if (active && statePill) {
      statePill.textContent = 'MODO SENHA (SOLETRAR)';
    }
  }

  function setActive(next, announce = true) {
    if (next && (!chkAllowPassword || !chkAllowPassword.checked)) {
      if (heardLine) heardLine.textContent = 'Marque "Autorizar digitar senhas" primeiro!';
      if (replyLine) replyLine.textContent = 'Para sua segurança, marque a caixa de autorização no painel antes de soletrar senhas.';
      if (announce) speak('Para sua segurança, marque a caixa de autorização de senhas no painel primeiro.');
      return false;
    }
    active = next;
    if (active) {
      typedCount = 0;
      log('SECURITY', 'Modo Soletrar Senha ATIVADO (nunca enviado à IA).', 'warn');
      if (heardLine) heardLine.textContent = 'Soletrando senha (mascarado)...';
      if (replyLine) replyLine.textContent = 'Clique no campo da senha e soletre letra por letra. Diga "confirmar senha" ou "parar senha".';
      if (announce) speak('Modo senha ativado. Clique no campo e soletre letra por letra.');
    } else {
      log('SECURITY', `Modo Soletrar Senha encerrado (${typedCount} caracteres).`, 'sys');
      onExitToListening?.();
    }
    updateUI();
    return true;
  }

  if (btnPasswordMode) {
    btnPasswordMode.addEventListener('click', () => setActive(!active));
  }

  async function typeOneKey({ text = '', special = '' }) {
    try {
      const res = await fetch('/api/type-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorized: Boolean(chkAllowPassword && chkAllowPassword.checked),
          text,
          special,
        }),
      });
      return res.ok;
    } catch (_) {
      return false;
    }
  }

  async function handleVoice(rawSpoken) {
    const lower = String(rawSpoken || '').toLowerCase().trim();
    if (!active) {
      if (/\b(autorizo\s+digitar\s+senha|modo\s+digitar\s+senha|modo\s+senha|vou\s+soletrar\s+(?:uma\s+)?senha|digitar\s+(?:minha\s+)?senha)\b/i.test(lower)) {
        setActive(true, true);
        return true;
      }
      return false;
    }

    if (/\b(parar\s+senha|cancelar\s+senha|sair\s+do\s+modo\s+senha|fechar\s+senha)\b/i.test(lower)) {
      setActive(false, false);
      if (replyLine) replyLine.textContent = 'Modo senha encerrado.';
      speak('Modo senha encerrado.');
      return true;
    }
    if (/\b(confirmar\s+senha|enviar\s+senha|dar\s+enter|apertar\s+enter|enter|pronto)\b/i.test(lower)) {
      await typeOneKey({ special: 'ENTER' });
      playChime(880, 0.12);
      setActive(false, false);
      if (replyLine) replyLine.textContent = 'Senha confirmada com Enter!';
      speak('Senha confirmada.');
      return true;
    }
    if (/\b(apagar|apaga|backspace|voltar|corrige)\b/i.test(lower)) {
      const ok = await typeOneKey({ special: 'BACKSPACE' });
      if (ok && typedCount > 0) typedCount--;
      playChime(390, 0.08);
      updateUI();
      log('SECURITY', '1 caractere apagado (BACKSPACE).', 'sys');
      return true;
    }

    const cleaned = lower
      .replace(/jogo\s+da\s+velha/g, 'hashtag')
      .replace(/ponto\s+de\s+exclama[cç][aã]o/g, 'exclamação')
      .replace(/ponto\s+de\s+interroga[cç][aã]o/g, 'interrogação')
      .replace(/letra\s+/g, '')
      .replace(/n[uú]mero\s+/g, '')
      .replace(/[,;]/g, ' ');

    const tokens = cleaned.split(/\s+/).filter(Boolean);
    const chars = [];
    let nextUpper = false;
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (/^mai[uú]scul[ao]$/.test(tok)) {
        if (chars.length > 0 && i === tokens.length - 1) chars[chars.length - 1] = chars[chars.length - 1].toUpperCase();
        else nextUpper = true;
        continue;
      }
      if (/^min[uú]scul[ao]$/.test(tok)) {
        nextUpper = false;
        continue;
      }
      if (PT_SPELL_MAP[tok]) {
        chars.push(nextUpper ? PT_SPELL_MAP[tok].toUpperCase() : PT_SPELL_MAP[tok]);
        nextUpper = false;
      } else if (/^[a-z0-9]$/.test(tok)) {
        chars.push(nextUpper ? tok.toUpperCase() : tok);
        nextUpper = false;
      } else if (/^\d+$/.test(tok)) {
        for (const d of tok) chars.push(d);
        nextUpper = false;
      }
    }

    if (!chars.length) {
      log('SECURITY', 'Nenhuma letra reconhecida na soletração.', 'warn');
      return true;
    }
    for (const ch of chars) {
      const ok = await typeOneKey({ text: ch });
      if (ok) {
        typedCount++;
        playChime(680, 0.05);
      }
    }
    updateUI();
    if (heardLine) heardLine.textContent = `Digitado: ${'•'.repeat(Math.min(20, typedCount))}`;
    log('SECURITY', `${chars.length} caractere(s) digitado(s) (mascarado).`, 'info');
    return true;
  }

  return { handleVoice, isActive: () => active, setActive };
}

// Registro e atualização segura do Service Worker: NUNCA recarrega durante fala, gravação ou tarefa ativa!
export function registerSafeServiceWorker({ state, antigravity, log = () => {} }) {
  if (!('serviceWorker' in navigator)) return;
  let waitingWorker = null;
  let reloadScheduled = false;

  const canReloadNow = () => !state.isBusyForReload() && !antigravity.isWorking;

  const showUpdateBanner = (worker) => {
    waitingWorker = worker;
    if (document.getElementById('swUpdateBanner')) return;
    const banner = document.createElement('div');
    banner.id = 'swUpdateBanner';
    banner.style.cssText =
      'position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:99998;' +
      'background:#0f172a;border:1px solid #38bdf8;color:#e2e8f0;padding:8px 12px;border-radius:10px;' +
      'font:12px/1.3 system-ui,sans-serif;display:flex;align-items:center;gap:8px;box-shadow:0 8px 24px rgba(0,0,0,.5);';
    banner.innerHTML = '<span>Nova versão pronta</span>';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Atualizar';
    btn.className = 'btn btn-primary btn-sm';
    btn.style.cssText = 'padding:5px 10px;font-size:11px;';
    btn.addEventListener('click', () => {
      if (waitingWorker) waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    });
    banner.appendChild(btn);
    document.body.appendChild(banner);
    log('PWA', 'Nova versão disponível (aguardando momento seguro para atualizar).', 'sys');
  };

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloadScheduled) return;
    const tryReload = () => {
      if (canReloadNow()) {
        reloadScheduled = true;
        window.location.reload();
      } else {
        setTimeout(tryReload, 2500);
      }
    };
    tryReload();
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js?v=21')
      .then((reg) => {
        if (reg.waiting) showUpdateBanner(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              if (canReloadNow()) {
                nw.postMessage({ type: 'SKIP_WAITING' });
              } else {
                showUpdateBanner(nw);
              }
            }
          });
        });
        reg.update().catch(() => {});
      })
      .catch(() => {});
  });
}
