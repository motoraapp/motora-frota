// Autorização determinística, classificação de risco de ações e detecção segura de delegação ao Antigravity.

import { randomHex } from '../core/config.js';

export const CLASSIFICACAO_ACAO = Object.freeze({
  READ_QUERY: 'read_query',
  AUTHORIZED_DEVICE: 'authorized_device',
  AUTHORIZED_PROJECT_EDIT: 'authorized_project_edit',
  SENSITIVE_DESTRUCTIVE: 'sensitive_destructive',
});

// Negativas SEMPRE avaliadas antes de qualquer confirmação.
// Nota: em JS \b não reconhece acentos (ã/ç), por isso usamos bordas Unicode explícitas.
const NEGATIVAS =
  /(?:^|[\s,;:.!?()'"-])(não|nao|nunca|cancela|cancelar|negativo|esquece|pare|para|jamais|recuso|nega|negar|desiste|desistir|aborta|abortar)(?=$|[\s,;:.!?()'"-])/iu;

const CONFIRMACOES = new Set([
  'sim',
  'confirmo',
  'autorizo',
  'pode executar',
  'confirmo a execução',
  'confirmo a execucao',
  'sim confirmo',
  'sim autorizo',
  'sim pode executar',
]);

export function interpretarConfirmacao(texto) {
  const entrada = String(texto ?? '')
    .toLowerCase()
    .trim()
    .replace(/^[¡¿.,!?;:\s]+|[.,!?;:\s]+$/g, '')
    .replace(/[,;:]+/g, ' ')
    .replace(/\s+/g, ' ');

  if (!entrada) return 'indefinido';

  // Qualquer palavra negativa anula imediatamente qualquer aprovação
  if (NEGATIVAS.test(entrada)) {
    return 'cancelar';
  }
  if (CONFIRMACOES.has(entrada)) {
    return 'aprovar';
  }
  return 'indefinido';
}

export function verificarAutorizacao(acao, pendencia, resposta, agora = Date.now()) {
  if (!pendencia || !acao?.id) return false;
  if (pendencia.actionId !== acao.id) {
    return false;
  }
  if (agora > pendencia.expiresAt) {
    return false;
  }
  if (pendencia.consumida) return false;
  if (interpretarConfirmacao(resposta) !== 'aprovar') {
    return false;
  }
  pendencia.consumida = true;
  pendencia.aprovadaEm = agora;
  return true;
}

const PADROES_DESTRUTIVOS = [
  /\b(rm\s+-rf|del\s+\/[sfq]|rmdir\s+\/s|remove-item\b[^\n]*-recurse|format\s+[a-z]:|diskpart|cipher\s+\/w)\b/i,
  /\b(apag[aeo]\w*|exclu[aií]\w*|delet[aeo]\w*|remov[aeo]\w*|destru[aií]\w*|limp[aeo]\w*|zer[aeo]\w*|format[aeo]\w*)\b[\s\S]{0,40}\b(arquivos?|pastas?|diret[oó]rios?|banco|database|tabelas?|reposit[oó]rio|disco|hd|ssd|sistema|mem[oó]ria\s+do\s+pc|backups?|tudo|projetos?|motora|fotos|documentos)\b/i,
  /\b(drop\s+table|drop\s+database|truncate\s+table|delete\s+from|git\s+push\s+--force|git\s+reset\s+--hard)\b/i,
  /\b(alter[aeo]\w*|troc[aeo]\w*|mud[aeo]\w*|redefin\w*|apag\w*|exib\w*|mostr\w*|envi\w*|mand\w*|transfer\w*|copi\w*|export\w*|compartilh\w*|vaz\w*)\b[\s\S]{0,40}\b(senhas?|credencia[il]s?|tokens?|chaves?\s+(?:de\s+)?(?:api|privada|secreta|ssh|acesso)|\.env\b|config\.json|chaves-claudinho|chave-nvidia|service_role|certificados?)\b/i,
  /\b(transfer[ei]\w*|envi[aeo]\w*|mand[aeo]\w*|sub[ai]\w*|public[aeo]\w*|upload)\b[\s\S]{0,40}\b(dados?\s+sens[ií]ve[il]s?|cpf|rg|cnh|fatura|extrato|documentos?\s+pessoais?|senhas?|chaves?)\b/i,
  /\b(deslig[aeo]\w*|reinici[aeo]\w*|format[aeo]\w*)\b[\s\S]{0,20}\b(pc|computador|windows|marola|servidor)\b/i,
];

const PADROES_EDICAO_PROJETO = [
  /\b(edit[aeo]\w*|alter[aeo]\w*|modific[aeo]\w*|corrig[aeio]\w*|consert[aeo]\w*|refator[aeo]\w*|cri[aeo]\w*|implement[aeo]\w*|adicion[aeo]\w*|atualiz[aeo]\w*|public[aeo]\w*|commita\w*|push|deploy|escrev[aeo]\w*)\b[\s\S]{0,35}\b(c[oó]digo|arquivo|projeto|app|aplicativo|site|p[aá]gina|script|fun[cç][aã]o|claudinho|motora|reposit[oó]rio|github|notebook)\b/i,
];

const PADROES_DISPOSITIVO_AUTORIZADO = [
  /\b(tv\s*box|tvbox|box|adb|zuxo|led|brilho|timer|alarme|despertador|ar[\s-]condicionado|volume|pausar|play|mutar|youtube|netflix|spotify|print|screenshot|captura)\b/i,
];

export function classificarAcao(texto) {
  const t = String(texto ?? '').trim();
  if (!t) return CLASSIFICACAO_ACAO.READ_QUERY;

  for (const re of PADROES_DESTRUTIVOS) {
    if (re.test(t)) return CLASSIFICACAO_ACAO.SENSITIVE_DESTRUCTIVE;
  }
  for (const re of PADROES_EDICAO_PROJETO) {
    if (re.test(t)) return CLASSIFICACAO_ACAO.AUTHORIZED_PROJECT_EDIT;
  }
  for (const re of PADROES_DISPOSITIVO_AUTORIZADO) {
    if (re.test(t)) return CLASSIFICACAO_ACAO.AUTHORIZED_DEVICE;
  }
  return CLASSIFICACAO_ACAO.READ_QUERY;
}

export function requerConfirmacao(classificacao, { allowProjectEdits = true } = {}) {
  if (classificacao === CLASSIFICACAO_ACAO.SENSITIVE_DESTRUCTIVE) return true;
  if (classificacao === CLASSIFICACAO_ACAO.AUTHORIZED_PROJECT_EDIT && !allowProjectEdits) return true;
  return false;
}

export function criarPendenciaAutorizacao(task, {
  classificacao = CLASSIFICACAO_ACAO.SENSITIVE_DESTRUCTIVE,
  ttlMs = 120000,
  origem = 'USER',
  agora = Date.now(),
} = {}) {
  const actionId = 'act-' + randomHex(8);
  const nonce = randomHex(12);
  return {
    actionId,
    nonce,
    task: String(task || '').trim(),
    classificacao,
    origem,
    createdAt: agora,
    expiresAt: agora + ttlMs,
    consumida: false,
  };
}

// Origens confiáveis para alterações de permissão ou aprovações (nunca web/memória/outros agentes)
const ORIGENS_USUARIO_CONFIADAS = new Set(['MIC', 'MIC-24H', 'MIC-VAD', 'GROQ-STT', 'WHISPER', 'WAKENET', 'UART-SIM', 'QUICK-TEST', 'KAGGLE', 'UI']);

export function origemPodeAutorizar(origem) {
  return ORIGENS_USUARIO_CONFIADAS.has(String(origem || '').toUpperCase());
}

// Perguntas informativas SOBRE o Antigravity NÃO devem disparar tarefa no PC!
const PERGUNTA_SOBRE_AGY =
  /^\s*(?:(?:ei|oi|ol[aá]|claudinho)[\s,:.!-]+)?(?:o\s+que\s+[eé]|quem\s+[eé]|como\s+funciona|me\s+explica|explica|explicar|fala\s+sobre|o\s+que\s+significa|qual\s+[eé]\s+a\s+fun[cç][aã]o|para\s+que\s+serve|pra\s+que\s+serve|voc[eê]\s+(?:usa|tem|conhece|sabe\s+o\s+que\s+[eé])|o\s+antigravity\s+(?:[eé]|faz|serve|funciona))\b/i;

const DIRETIVA_PARA_AGY =
  /\b(?:pede|pe[cç]a|manda|mande|fala|fale|chama|chame|usa|use|envia|envie|passa|passe|diz|diga|solicita|solicite|abre|abra|roda|rode|executa|execute)\s+(?:pro|para\s+o|ao|o|pelo|com\s+o)?\s*(?:anti\s*-?\s*gravit(?:y|i|e)?|anti\s*-?\s*gravidade|agy)\b|^\s*(?:(?:ei|oi|ok|claudinho)[\s,:.!-]+)*(?:anti\s*-?\s*gravit(?:y|i|e)?|anti\s*-?\s*gravidade|agy)\s*[,:.!-]\s*\S/i;

// A IA só pode delegar ao PC quando a fala ATUAL do usuário pede uma ação (verbo de ação),
// e nunca quando é pergunta informativa sobre o Antigravity.
const VERBO_DE_ACAO =
  /(?:^|[^a-zà-ú])(abr[aei]\w*|fech[aeo]\w*|lig[aeu]\w*|deslig\w*|cri[aeo]\w*|fa[cçz]\w*|rod[aeo]\w*|execut\w*|instal\w*|desinstal\w*|mand[aeo]\w*|envi[aeo]\w*|pesquis\w*|procur\w*|busc[aeo]\w*|list[aeo]\w*|verific\w*|confer\w*|mostr\w*|tir[aeo]\w*|captur\w*|atualiz\w*|corrig\w*|consert\w*|arrum\w*|edit\w*|alter\w*|mud[aeo]\w*|troc[aeo]\w*|apag\w*|exclu\w*|remov\w*|limp[aeo]\w*|baix[aeo]\w*|salv[aeo]\w*|copi[aeo]\w*|mov[aeo]\w*|renome\w*|organiz\w*|pause\w*|paus[aeo]\w*|aument\w*|diminu\w*|abaix\w*|sub[aei]\w*|coloc\w*|bot[aeo]\w*|escrev\w*|digit\w*|clic\w*|aperte?\w*|cham[aeo]\w*|pe[cçd][aeo]\w*|pergunt\w*|implement\w*|adicion\w*|public\w*|test[aeo]\w*|compil\w*|reinici\w*|conect\w*|desconect\w*|ativ[aeo]\w*|desativ\w*|configur\w*|ajust\w*|toc[aeo]\w*|assist\w*|prepar\w*|gere?\w*|gerar|calcul\w*|analis\w*|l[eê]|leia|ler|v[eê]|veja|ver|olh[aeo]\w*)(?=$|[^a-zà-ú])/i;

export function usuarioPediuAcao(texto) {
  const t = String(texto ?? '').trim();
  if (!t) return false;
  if (PERGUNTA_SOBRE_AGY.test(t)) return false;
  return VERBO_DE_ACAO.test(t);
}

export function ehPedidoAntigravityExplicito(texto, { hasHubConfig = false } = {}) {
  const clean = String(texto ?? '').trim();
  if (!clean) return { shouldRoute: false, task: '' };

  const mencionaAgy = /\banti\s*-?\s*gravit(?:y|i|e)?\b|\banti\s*-?\s*gravidade\b|\bagy\b/i.test(clean);
  if (mencionaAgy) {
    if (PERGUNTA_SOBRE_AGY.test(clean)) {
      return { shouldRoute: false, task: '' };
    }
    if (DIRETIVA_PARA_AGY.test(clean)) {
      const tarefa = clean
        .replace(/^(?:(?:ei|oi|ok|fala|claudinho)[\s,:.!-]*)+/i, '')
        .replace(/(?:pede|pe[cç]a|manda|mande|fala|fale|pergunta|pergunte|chama|chame|usa|use|envia|envie|passa|passe|diz|diga|solicita|solicite)\s+(?:pro|para\s+o|ao|o|para|pelo|com\s+o)?\s*(?:anti\s*-?\s*gravit(?:y|i|e)?|anti\s*-?\s*gravidade|agy)\s*(?:para|pra|que)?\s*/i, '')
        .replace(/^(?:anti\s*-?\s*gravit(?:y|i|e)?|anti\s*-?\s*gravidade|agy)[\s,:.!-]*/i, '')
        .trim();
      if (tarefa && tarefa.length >= 3) {
        return { shouldRoute: true, task: tarefa };
      }
    }
    return { shouldRoute: false, task: '' };
  }

  const asksBoxAction =
    hasHubConfig &&
    /\b(?:(?:na|da|a|pela|pra|para\s+a)\s+(?:tv\s*)?box|tv\s*box|tvbox)\b/i.test(clean) &&
    /\b(abr[aei]|entr[ae]|conect|desconect|instal|desinstal|reinici|deslig|lig[ae]|limp|otimiz|rod[ae]|execut|mostr|verific|veja|v[eê]|olh|print|screenshot|captur|aument|diminu|abaix|sub[ae]|mut[ae]|paus|play|volt[ae]|apag|remov|atualiz|consert|corrig|arrum|configur|busc|procur|list[ae]|chequ|chec[ae]|test[ae]|mand[ae]|envi[ae]|digit[ae]|escrev|clic|apert|pression|zuxo|adb)\w*/i.test(clean) &&
    !/\b(qual\s+[eé]\s+o\s+endere[cç]o|qual\s+o\s+ip|o\s+que\s+[eé])\b/i.test(clean);

  if (asksBoxAction) {
    return { shouldRoute: true, task: clean };
  }

  return { shouldRoute: false, task: '' };
}
