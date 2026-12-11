// Integração Kaggle Notebook (preserva 100% da persistência, importação kaggle.json e ações rápidas).

import { STORAGE_KEYS, safeGet, safeSet } from '../core/config.js';

export function initKaggleUI({
  kaggleUser,
  kaggleKey,
  kaggleSlug,
  kaggleStatus,
  kaggleJsonFile,
  btnKaggleStatus,
  btnKagglePull,
  btnKaggleOutput,
  btnKaggleRun,
  storage,
  onSendPrompt,
  log = () => {},
} = {}) {
  if (kaggleUser) kaggleUser.value = safeGet(STORAGE_KEYS.KAGGLE_USER, '', storage);
  if (kaggleKey) kaggleKey.value = safeGet(STORAGE_KEYS.KAGGLE_KEY, '', storage);
  if (kaggleSlug) kaggleSlug.value = safeGet(STORAGE_KEYS.KAGGLE_SLUG, '', storage);

  function syncUI() {
    if (!kaggleStatus) return;
    const hasCreds = Boolean(kaggleUser?.value.trim() && kaggleKey?.value.trim());
    const hasSlug = Boolean(kaggleSlug?.value.trim());
    if (hasCreds && hasSlug) {
      kaggleStatus.textContent = 'Conectado (Pronto)';
      kaggleStatus.style.color = '#4ade80';
    } else if (hasCreds) {
      kaggleStatus.textContent = 'Chave OK (Cole o link)';
      kaggleStatus.style.color = '#fbbf24';
    } else {
      kaggleStatus.textContent = 'Desconectado';
      kaggleStatus.style.color = '';
    }
  }
  syncUI();

  [
    [kaggleUser, STORAGE_KEYS.KAGGLE_USER],
    [kaggleKey, STORAGE_KEYS.KAGGLE_KEY],
    [kaggleSlug, STORAGE_KEYS.KAGGLE_SLUG],
  ].forEach(([el, key]) => {
    if (!el) return;
    el.addEventListener('input', () => {
      safeSet(key, el.value.trim(), storage);
      syncUI();
    });
  });

  if (kaggleJsonFile) {
    kaggleJsonFile.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const txt = await file.text();
        const json = JSON.parse(txt);
        if (json.username && json.key) {
          if (kaggleUser) kaggleUser.value = json.username;
          if (kaggleKey) kaggleKey.value = json.key;
          safeSet(STORAGE_KEYS.KAGGLE_USER, json.username, storage);
          safeSet(STORAGE_KEYS.KAGGLE_KEY, json.key, storage);
          syncUI();
          log('KAGGLE', `kaggle.json importado para @${json.username}!`, 'info');
        } else {
          log('KAGGLE', 'Arquivo JSON inválido (esperado username e key).', 'err');
        }
      } catch (err) {
        log('KAGGLE', `Erro ao ler kaggle.json: ${err.message}`, 'err');
      }
      e.target.value = '';
    });
  }

  if (btnKaggleStatus) btnKaggleStatus.addEventListener('click', () => onSendPrompt?.('Qual o status atual do meu notebook no Kaggle?', 'KAGGLE'));
  if (btnKagglePull) btnKagglePull.addEventListener('click', () => onSendPrompt?.('Leia o código do meu notebook no Kaggle e me diga rapidamente o que ele faz.', 'KAGGLE'));
  if (btnKaggleOutput) btnKaggleOutput.addEventListener('click', () => onSendPrompt?.('Verifique os outputs e resultados gerados pelo meu notebook no Kaggle.', 'KAGGLE'));
  if (btnKaggleRun) btnKaggleRun.addEventListener('click', () => onSendPrompt?.('Rode agora o meu notebook no Kaggle.', 'KAGGLE'));

  return {
    syncUI,
    getConfig() {
      return {
        username: kaggleUser?.value.trim() || safeGet(STORAGE_KEYS.KAGGLE_USER, '', storage),
        key: kaggleKey?.value.trim() || safeGet(STORAGE_KEYS.KAGGLE_KEY, '', storage),
        slug: kaggleSlug?.value.trim() || safeGet(STORAGE_KEYS.KAGGLE_SLUG, '', storage),
      };
    },
  };
}
