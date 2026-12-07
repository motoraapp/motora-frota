// LISO: partes sem banco e sem internet (testadas em .github/scripts/teste-liso.mjs).

// pedido da Dara (07/12/2026): toda resposta do robô começa com uma destas, sorteada
export const SAUDACOES = ['Fala, seu liso', 'Quebrado', 'E aí, Ubero', 'Piranguero vei safado', 'Cú de aperta linguiça', 'Vai trabalhar, preguiçoso'];
// e na sexta-feira (horário de Brasília) termina com esta
export const SEXTA = 'Coitada da Ana, sua sorte é que ela te banca.';

export const APPS = ['Uber', '99', 'inDrive', 'iFood', 'Outro'];
export const TIPOS = ['Gasolina', 'Alimentação', 'Manutenção', 'Lavagem', 'Pedágio', 'Estacionamento', 'Internet / celular'];

export const hojeBR = (agora = new Date()) => agora.toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
export function ehSexta(agora = new Date()) {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short' }).format(agora) === 'Fri';
}
export const brl = (v) => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const fmtDia = (d) => String(d || '').split('-').reverse().join('/');
const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
export const dataOk = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s ?? ''));

// pedido da Dara (07/12/2026): na sexta, depois da frase da Ana, esta pergunta; e se os ganhos de segunda a sexta
// não somam R$ 2.000, a bronca da meta
export const PERGUNTA_SEXTA = 'Vai trabalhar amanhã ou vai viajar com o dinheiro da Ana?';
export const META_SEXTA = 'Não bateu a meta, vai ter que ralar amanhã, seu quebrado!!';
export const META_SEMANA = 2000;
// pedido da Dara (07/12/2026): ganho informado no sábado (Brasília) termina com esta
export const SABADO = 'Liso tem que trabalhar no sábado mesmo!!';
export function fraseSabado(agora = new Date()) {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short' }).format(agora) === 'Sat' ? SABADO : '';
}

// monta a resposta: saudação + corpo + (sexta) frase da Ana, pergunta e meta (semana = ganhos de segunda até hoje)
/** @param {string} corpo @param {Date} [agora] @param {() => number} [sorteio] @param {number | null} [semana] */
export function comSaudacao(corpo, agora = new Date(), sorteio = Math.random, semana = null) {
  const s = SAUDACOES[Math.floor(sorteio() * SAUDACOES.length) % SAUDACOES.length];
  const fim = ehSexta(agora) ? [SEXTA, PERGUNTA_SEXTA, ...(semana !== null && semana < META_SEMANA ? [META_SEXTA] : [])] : [];
  return [`${s}! 🤖`, String(corpo || '').trim(), ...fim].join('\n\n');
}

const diaMais = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const ontemDe = (hoje) => diaMais(hoje, -1);
export const segundaDe = (hoje) => diaMais(hoje, -((new Date(hoje + 'T12:00:00Z').getUTCDay() + 6) % 7));
// pedido da Dara (07/12/2026): domingo é folga, então na segunda não cobra o domingo
export const cobraOntem = (hoje) => new Date(ontemDe(hoje) + 'T12:00:00Z').getUTCDay() !== 0;
export const avisoOntem = (ontem) => `⚠️ Você não informou os ganhos e as despesas de ontem (${fmtDia(ontem).slice(0, 5)}). Manda aí, por exemplo: _uber 250 ontem_.`;

// "1.234,56", "250", "R$ 80,5", "80.50" -> número
export function valorDe(t) {
  let s = String(t ?? '').replace(/[^\d,.]/g, '');
  if (!s) return 0;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/\.\d{3}$/.test(s)) s = s.replace(/\./g, '');
  const n = Number(s);
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : 0;
}

export function appDe(t) {
  const n = norm(t).replace(/\s+/g, '');
  if (!n) return null;
  if (n.includes('uber')) return 'Uber';
  if (/(^|\s)99(\s|$)/.test(norm(t)) || n.includes('99pop') || n.includes('noventaenove')) return '99';
  if (n.includes('indrive') || n.includes('indriver')) return 'inDrive';
  if (n.includes('ifood')) return 'iFood';
  return null;
}
export function tipoDe(t) {
  const n = norm(t);
  if (!n) return null;
  if (/gasolina|combust|abastec|etanol|alcool|gnv|posto/.test(n)) return 'Gasolina';
  if (/almoc|janta|lanche|comida|aliment|cafe|marmita/.test(n)) return 'Alimentação';
  if (/manuten|oficina|mecanic|pneu|oleo|revis|peca/.test(n)) return 'Manutenção';
  if (/lava/.test(n)) return 'Lavagem';
  if (/pedagio/.test(n)) return 'Pedágio';
  if (/estacion/.test(n)) return 'Estacionamento';
  if (/internet|celular|credito|recarga|chip/.test(n)) return 'Internet / celular';
  const t2 = String(t).trim();
  return t2 ? t2.charAt(0).toUpperCase() + t2.slice(1, 40) : null;
}

// com lançamento esperando o SIM, "foi 99", "99", "indrive" troca o aplicativo dos ganhos que entraram como Uber
export function trocaApp(t) {
  const n = norm(t).replace(/^(foi|era|e|na|no|pelo|pela|do|da)\s+/, '').replace(/^(na|no|pelo|pela)\s+/, '').replace(/[!.]/g, '').trim();
  if (!n || /\d/.test(n.replace(/\b99\b/, '')) || /,/.test(n) || n.split(/\s+/).length > 2) return null; // com valor é lançamento
  return appDe(n) || (/^outro/.test(n) ? 'Outro' : null);
}
export function aplicarApp(p, app) {
  return { ...p, ganhos: p.ganhos.map((g) => (g.padrao ? { app, valor: g.valor, data: g.data, descricao: g.descricao } : g)) };
}

export function ehSim(t) { return /^(sim|s|ss|isso|pode|confirmo|ok|blz|beleza|manda|bora)[!. ]*$/.test(norm(t)); }
export function ehNao(t) { return /^(nao|n|cancela|cancelar|errado|esquece)[!. ]*$/.test(norm(t)); }

// período de um resumo: hoje, ontem, semana, mês (padrão: hoje)
export function periodoDe(t, hoje) {
  const n = norm(t);
  const d = new Date(hoje + 'T12:00:00Z');
  const iso = (x) => x.toISOString().slice(0, 10);
  if (/ontem/.test(n)) { d.setUTCDate(d.getUTCDate() - 1); return { inicio: iso(d), fim: iso(d), nome: 'ontem' }; }
  if (/semana/.test(n)) { const dow = (d.getUTCDay() + 6) % 7; const i = new Date(d); i.setUTCDate(d.getUTCDate() - dow); return { inicio: iso(i), fim: hoje, nome: 'nesta semana' }; }
  if (/mes|mês/.test(n)) return { inicio: hoje.slice(0, 8) + '01', fim: hoje, nome: 'neste mês' };
  return { inicio: hoje, fim: hoje, nome: 'hoje' };
}
export function ehResumo(t) { return /\b(quanto|resumo|saldo|total|relatorio|fiz|ganhei|gastei)\b/.test(norm(t)) && !/\d/.test(String(t)); }

// leitura simples, sem IA: cada pedaço "uber 250", "gasolina 80" (separados por vírgula, "e" ou linha)
export function lerSemIA(texto, hoje) {
  const ganhos = [], despesas = [];
  const partes = String(texto || '').split(/\n|,(?!\d)|;|\be\b/i).map((p) => p.trim()).filter(Boolean);
  for (let p of partes) {
    let app99 = false;
    const c = p.match(/^(?:na\s+|no\s+)?99\s+(?=\D*\d)/i); // "99 80": o 99 é o aplicativo
    if (c) { app99 = true; p = p.slice(c[0].length); }
    const m = p.match(/(r\$\s*)?\d[\d.,]*/i);
    if (!m) continue;
    const valor = valorDe(m[0]);
    const nome = p.replace(m[0], ' ').replace(/\b(na|no|de|do|da|com|em|reais|real|hoje|ontem|fiz|ganhei|gastei|paguei|abasteci)\b/gi, ' ').trim();
    const dia = /\bontem\b/i.test(p) ? ontemDe(hoje) : hoje; // "uber 250 ontem"
    if (!valor) continue;
    const app = app99 ? '99' : appDe(p.replace(m[0], ' '));
    if (app) ganhos.push({ app, valor, data: dia });
    else if (/abasteci/i.test(p)) despesas.push({ tipo: 'Gasolina', valor, data: dia });
    else if (!nome || /\b(fiz|ganhei|ganho|ganhos|corrida|corridas|rodei|faturei|apurei)\b/i.test(p)) ganhos.push({ app: null, valor, data: dia }); // sem aplicativo: Uber
    else despesas.push({ tipo: tipoDe(nome), valor, data: dia });
  }
  return { ganhos, despesas };
}

// confere o que a IA devolveu: só entra o que tem valor, nome e data válida (nunca depois de hoje)
export function limpar(l, hoje) {
  const dia = (d) => (dataOk(d) && d <= hoje ? d : hoje);
  // pedido da Dara (07/12/2026): ganho sem aplicativo entra como Uber, e a resposta avisa (padrao = true)
  const ganhos = (l?.ganhos || []).map((g) => {
    const nomeApp = String(g.app ?? '').trim(), semApp = !nomeApp || /^(null|nenhum|desconhecido|\?)$/i.test(nomeApp);
    return { app: semApp ? 'Uber' : (appDe(nomeApp) || nomeApp.slice(0, 30)), valor: valorDe(g.valor), data: dia(g.data), descricao: g.descricao ? String(g.descricao).slice(0, 200) : null, ...(semApp ? { padrao: true } : {}) };
  }).filter((g) => g.valor > 0 && g.valor < 100000);
  const despesas = (l?.despesas || []).map((d) => ({ tipo: tipoDe(d.tipo) || 'Outros', valor: valorDe(d.valor), data: dia(d.data), descricao: d.descricao ? String(d.descricao).slice(0, 200) : null })).filter((d) => d.valor > 0 && d.valor < 100000);
  return { ganhos, despesas };
}

export function textoPendente(p) {
  const linhas = [];
  if (p.ganhos.length) linhas.push('*Ganhos*', ...p.ganhos.map((g) => `• ${g.app}: ${brl(g.valor)} (${fmtDia(g.data)})${g.descricao ? ' · ' + g.descricao : ''}`));
  if (p.despesas.length) linhas.push((linhas.length ? '\n' : '') + '*Despesas*', ...p.despesas.map((d) => `• ${d.tipo}: ${brl(d.valor)} (${fmtDia(d.data)})${d.descricao ? ' · ' + d.descricao : ''}`));
  const uber = p.ganhos.some((g) => g.padrao)
    ? `\n\nVou adicionar como *Uber*. Se foi de outro aplicativo, me diz qual (ex.: _foi 99_ ou _inDrive_).` : '';
  return `Vou guardar isto:\n${linhas.join('\n')}${uber}\n\nResponde *SIM* para guardar ou *NÃO* para cancelar.`;
}

function linhasDe(p) {
  const linhas = [];
  if (p.ganhos.length) linhas.push('*Ganhos*', ...p.ganhos.map((g) => `• ${g.app}: ${brl(g.valor)} (${fmtDia(g.data)})${g.descricao ? ' · ' + g.descricao : ''}`));
  if (p.despesas.length) linhas.push((linhas.length ? '\n' : '') + '*Despesas*', ...p.despesas.map((d) => `• ${d.tipo}: ${brl(d.valor)} (${fmtDia(d.data)})${d.descricao ? ' · ' + d.descricao : ''}`));
  return linhas.join('\n');
}
// pedido da Dara (07/12/2026): o que ele manda entra direto no app, sem pedir SIM
export function textoGuardado(p) {
  const uber = p.ganhos.some((g) => g.padrao) ? '\n\nColoquei como *Uber*. Se foi de outro aplicativo, me diz qual (ex.: _foi 99_ ou _inDrive_).' : '';
  return `Guardado ✅\n${linhasDe(p)}${uber}\n\nSe errou, manda *remover* (apaga o último) ou _remover uber 250_.`;
}

// "remover", "apaga o último", "remover uber 250", "tira a gasolina 80" -> o que procurar ({} = o último lançado)
export function pedidoRemover(t) {
  const s = String(t ?? '').trim();
  const m = s.match(/^(remove|remover|remova|apaga|apagar|apague|exclui|excluir|exclua|tira|tirar|tire|deleta|deletar)\b\s*/i);
  if (!m) return null;
  const resto = s.slice(m[0].length).replace(/^(o|a|os|as)\s+/i, '').trim();
  const r = {};
  const app99 = /^(na\s+|no\s+)?99\s+(?=\d)/i.test(resto), semApp = resto.replace(/^(na\s+|no\s+)?99\s+(?=\d)/i, '');
  const valor = semApp.match(/\d[\d.,]*/);
  const vazias = new Set(['ultimo', 'ultima', 'lancamento', 'de', 'da', 'do', 'na', 'no', 'reais', 'r$', 'o', 'a']);
  const nome = semApp.replace(valor ? valor[0] : '', ' ').split(/\s+/).filter((w) => w && !vazias.has(norm(w))).join(' ');
  const app = app99 ? '99' : appDe(nome);
  if (app) r.app = app;
  else if (nome) r.tipo = tipoDe(nome);
  if (valor) r.valor = valorDe(valor[0]);
  return r;
}
export function textoRemover(x) {
  const p = { ganhos: (x.ganhos || []).map((g) => ({ app: g.app, valor: g.amount, data: g.earning_date })), despesas: (x.despesas || []).map((d) => ({ tipo: d.category, valor: d.amount, data: d.expense_date })) };
  return `Vou remover do app:\n${linhasDe(p)}\n\nResponde *SIM* para remover ou *NÃO* para manter.`;
}

export function textoResumo(nome, ganhos, despesas) {
  const tg = ganhos.reduce((a, x) => a + Number(x.amount || 0), 0), td = despesas.reduce((a, x) => a + Number(x.amount || 0), 0);
  const por = {}; ganhos.forEach((x) => { por[x.app] = (por[x.app] || 0) + Number(x.amount || 0); });
  const porD = {}; despesas.forEach((x) => { porD[x.category] = (porD[x.category] || 0) + Number(x.amount || 0); });
  const titulo = { hoje: 'de hoje', ontem: 'de ontem', 'nesta semana': 'da semana', 'neste mês': 'do mês' }[nome] || nome;
  const l = [`*Resumo ${titulo}*`, `Ganhos: ${brl(tg)}${Object.keys(por).length ? ' (' + Object.entries(por).map(([k, v]) => `${k} ${brl(v)}`).join(', ') + ')' : ''}`,
    `Despesas: ${brl(td)}${Object.keys(porD).length ? ' (' + Object.entries(porD).map(([k, v]) => `${k} ${brl(v)}`).join(', ') + ')' : ''}`,
    `${tg - td >= 0 ? 'Sobrou' : 'Faltou'}: ${brl(Math.abs(tg - td))}`];
  return l.join('\n');
}

// pedido da Dara (07/12/2026): depois de "desconectado", o robô reabre e avisa "esperando o código" sozinho; isso não
// apaga o "desconectado" (a página continua pedindo o número) até vir um código pedido pela página
export function situacaoNova(atual, nova, temCodigo) {
  return atual === 'desconectado' && nova === 'esperando o código' && !temCodigo ? 'desconectado' : nova;
}

// voz das respostas em áudio (vozes prontas do Gemini). Pedido da Dara (07/12/2026): trocar a Puck; escolha dela: Aoede
export const VOZ = 'Aoede';

export const AJUDA = 'Me manda assim:\n• *uber 250* ou *99 120* para ganho\n• *gasolina 80* ou *almoço 25* para despesa\n• Pode mandar vários juntos: _uber 250, 99 80, gasolina 100_\n• *resumo*, *resumo da semana* ou *resumo do mês* para ver quanto fez\n• *remover* apaga o último lançamento, ou _remover uber 250_\n\nTudo aparece no app: https://motoraapp.github.io/motora-frota/liso/';
