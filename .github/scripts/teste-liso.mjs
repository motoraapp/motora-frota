// LISO (robô do Cassio): leitura das mensagens, saudações e frase da sexta. Node puro, sem internet.
import assert from 'node:assert/strict';
import * as t from '../../supabase/functions/liso-robo/texto.js';

const h = '2026-12-07';
const l = t.limpar(t.lerSemIA('uber 250, 99 80,50 e gasolina 100\nfiz 120 na 99\nalmoço 25\nabasteci 50', h), h);
assert.deepEqual(l.ganhos.map((g) => [g.app, g.valor]), [['Uber', 250], ['99', 80.5], ['99', 120]]);
assert.deepEqual(l.despesas.map((d) => [d.tipo, d.valor]), [['Gasolina', 100], ['Alimentação', 25], ['Gasolina', 50]]);
assert.equal(t.valorDe('1.234,56'), 1234.56);
assert.equal(t.valorDe('R$ 1.000'), 1000);
// a IA não pode lançar no futuro nem valor zerado
const ia = t.limpar({ ganhos: [{ app: 'uber', valor: '300', data: '2030-01-01' }, { app: 'uber', valor: 0 }], despesas: [] }, h);
assert.deepEqual(ia.ganhos, [{ app: 'Uber', valor: 300, data: h, descricao: null }]);
// toda resposta começa com uma saudação da lista; só na sexta termina com a frase da Ana
for (let i = 0; i < t.SAUDACOES.length; i++) {
  const r = t.comSaudacao('corpo', new Date('2026-12-07T15:00:00Z'), () => i / t.SAUDACOES.length);
  assert.ok(r.startsWith(t.SAUDACOES[i] + '!'));
  assert.ok(!r.includes(t.SEXTA));
}
assert.ok(t.comSaudacao('corpo', new Date('2026-12-11T15:00:00Z')).includes(t.SEXTA)); // sexta
assert.ok(t.comSaudacao('corpo', new Date('2026-12-12T02:30:00Z')).includes(t.SEXTA)); // sexta 23:30 em Brasília
assert.ok(!t.comSaudacao('corpo', new Date('2026-12-12T03:30:00Z')).includes(t.SEXTA)); // sábado 00:30 em Brasília
assert.ok(t.ehSim('SIM') && t.ehSim('sim!') && t.ehNao('não') && !t.ehSim('uber 250'));
assert.deepEqual(t.periodoDe('resumo do mês', '2026-12-09'), { inicio: '2026-12-01', fim: '2026-12-09', nome: 'neste mês' });
assert.deepEqual(t.periodoDe('resumo da semana', '2026-12-09'), { inicio: '2026-12-07', fim: '2026-12-09', nome: 'nesta semana' });
// pedido da Dara (07/12/2026): ganho sem aplicativo entra como Uber e a resposta avisa
const sem = t.limpar(t.lerSemIA('fiz 250\n300', h), h);
assert.deepEqual(sem.ganhos.map((g) => [g.app, g.valor, g.padrao]), [['Uber', 250, true], ['Uber', 300, true]]);
assert.ok(t.textoPendente(sem).includes('Vou adicionar como *Uber*'));
assert.ok(!t.textoPendente(t.limpar(t.lerSemIA('99 80', h), h)).includes('Vou adicionar como'));
assert.deepEqual(t.limpar({ ganhos: [{ app: null, valor: 120 }] }, h).ganhos[0].app, 'Uber');
assert.equal(t.trocaApp('foi 99'), '99');
assert.equal(t.trocaApp('inDrive'), 'inDrive');
assert.equal(t.trocaApp('uber 250'), null);
assert.equal(t.trocaApp('sim'), null);
assert.equal(t.trocaApp('uber 1'), null); // bug 07/12: lançamento pequeno virava troca de app
assert.equal(t.trocaApp('99 80'), null);
assert.equal(t.trocaApp('99'), '99');
assert.deepEqual(t.aplicarApp(sem, '99').ganhos.map((g) => [g.app, g.padrao]), [['99', undefined], ['99', undefined]]);
// pedido da Dara (07/12/2026, 2ª): ganho e despesa entram direto, sem SIM; remover pede confirmação
const g1 = t.textoGuardado(sem);
assert.ok(g1.startsWith('Guardado ✅'));
assert.ok(!/Responda \*SIM\*/.test(g1));
assert.ok(g1.includes('Coloquei como *Uber*'));
assert.ok(!t.textoGuardado(t.limpar(t.lerSemIA('99 80', h), h)).includes('Coloquei como'));
assert.deepEqual(t.pedidoRemover('remover'), {});
assert.deepEqual(t.pedidoRemover('apaga o último'), {});
assert.deepEqual(t.pedidoRemover('remover uber 250'), { app: 'Uber', valor: 250 });
assert.deepEqual(t.pedidoRemover('exclui 99 80'), { app: '99', valor: 80 });
assert.deepEqual(t.pedidoRemover('tira a gasolina 80'), { tipo: 'Gasolina', valor: 80 });
assert.equal(t.pedidoRemover('uber 250'), null);
assert.equal(t.pedidoRemover('gasolina 80'), null);
const r1 = t.textoRemover({ ganhos: [{ app: 'Uber', amount: 250, earning_date: '2026-12-07' }], despesas: [] });
assert.ok(r1.includes('Vou remover') && r1.includes('Uber: R$') && r1.includes('*SIM*'));
assert.ok(t.AJUDA.includes('remover'));
// pedido da Dara (07/12/2026, 3ª): aviso de ontem sem lançamento; na sexta, pergunta e meta de R$ 2.000 (seg a sex)
assert.equal(t.ontemDe('2026-12-07'), '2026-12-06');
assert.equal(t.ontemDe('2026-12-01'), '2026-11-30');
assert.equal(t.segundaDe('2026-12-11'), '2026-12-07'); // sexta -> segunda
assert.equal(t.segundaDe('2026-12-07'), '2026-12-07');
assert.equal(t.segundaDe('2026-12-13'), '2026-12-07'); // domingo -> segunda da mesma semana
assert.match(t.avisoOntem('2026-12-06'), /não informou os ganhos e as despesas de ontem \(06\/12\)/);
const sexta = new Date('2026-12-11T15:00:00Z');
const fimMeta = t.comSaudacao('corpo', sexta, () => 0, 1999.99);
assert.ok(fimMeta.endsWith(`${t.SEXTA}\n\n${t.PERGUNTA_SEXTA}\n\n${t.META_SEXTA}`));
assert.equal(t.PERGUNTA_SEXTA, 'Vai trabalhar amanhã ou vai viajar com o dinheiro da Ana?');
assert.equal(t.META_SEXTA, 'Não bateu a meta, vai ter que ralar amanhã, seu quebrado!!');
assert.ok(t.comSaudacao('corpo', sexta, () => 0, 2000).endsWith(t.PERGUNTA_SEXTA)); // bateu: sem a bronca
assert.ok(!t.comSaudacao('corpo', new Date('2026-12-07T15:00:00Z'), () => 0, 0).includes(t.PERGUNTA_SEXTA)); // segunda: nada disso
// pedido da Dara (07/12/2026, 4ª): ganho informado no sábado termina com a frase do sábado
assert.equal(t.SABADO, 'Liso tem que trabalhar no sábado mesmo!!');
assert.equal(t.fraseSabado(new Date('2026-12-12T15:00:00Z')), t.SABADO); // sábado
assert.equal(t.fraseSabado(new Date('2026-12-12T02:30:00Z')), ''); // sexta 23:30 em Brasília
assert.equal(t.fraseSabado(new Date('2026-12-13T02:30:00Z')), t.SABADO); // sábado 23:30 em Brasília
assert.equal(t.fraseSabado(new Date('2026-12-07T15:00:00Z')), ''); // segunda
// revisão de coerência (07/12/2026, pedido da Dara)
// "uber 250 ontem" (o exemplo do próprio aviso) vai para ontem mesmo sem a IA
assert.deepEqual(t.lerSemIA('uber 250 ontem, gasolina 80', '2026-12-07').ganhos, [{ app: 'Uber', valor: 250, data: '2026-12-06' }]);
assert.equal(t.lerSemIA('uber 250 ontem, gasolina 80', '2026-12-07').despesas[0].data, '2026-12-07');
assert.equal(t.lerSemIA('ontem gastei 50 de gasolina', '2026-12-07').despesas[0].data, '2026-12-06');
// título do resumo
assert.ok(t.textoResumo('hoje', [], []).startsWith('*Resumo de hoje*'));
assert.ok(t.textoResumo('nesta semana', [], []).startsWith('*Resumo da semana*'));
assert.ok(t.textoResumo('neste mês', [], []).startsWith('*Resumo do mês*'));
assert.ok(t.textoResumo('ontem', [], []).startsWith('*Resumo de ontem*'));
// mesmo jeito de falar em todas as mensagens (manda/diz/responde, nunca mande/diga/responda)
const todas = [t.textoGuardado(sem), t.textoRemover({ ganhos: [{ app: 'Uber', amount: 1, earning_date: h }] }), t.AJUDA, t.avisoOntem('2026-12-06'), t.SEXTA, t.META_SEXTA, t.SABADO].join('\n');
assert.doesNotMatch(todas, /\b(Mande|mande|diga|Responda|responda|lance)\b/);
assert.doesNotMatch(todas, /\bq\b/); // "q" abreviado
// pedido da Dara (07/12/2026): WhatsApp desconectado -> a página pergunta o número de novo, igual ao primeiro acesso
// o robô reabre e manda "esperando o código" sozinho; isso não pode apagar o "desconectado" até ele pedir código novo
assert.equal(t.situacaoNova('desconectado', 'esperando o código', false), 'desconectado');
assert.equal(t.situacaoNova('desconectado', 'esperando o código', true), 'esperando o código'); // já veio com código
assert.equal(t.situacaoNova('pedindo código', 'esperando o código', false), 'esperando o código');
assert.equal(t.situacaoNova('desconectado', 'funcionando', false), 'funcionando');
assert.equal(t.situacaoNova('funcionando', 'desconectado', false), 'desconectado');
{
  const fs = await import('node:fs');
  const html = fs.readFileSync(new URL('../../liso/index.html', import.meta.url), 'utf8');
  const fonte = html.match(/function precisaNumero\([^)]*\) \{[^\n]*\}/);
  assert.ok(fonte, 'liso/index.html precisa ter function precisaNumero numa linha');
  const precisaNumero = new Function(`${fonte[0]}; return precisaNumero;`)();
  assert.equal(precisaNumero(null, null), true); // primeiro acesso
  assert.equal(precisaNumero({ whatsapp: '5562999998888' }, { situacao: 'desconectado' }), true);
  assert.equal(precisaNumero({ whatsapp: '5562999998888' }, { situacao: 'funcionando' }), false);
  assert.equal(precisaNumero({ whatsapp: '5562999998888' }, { situacao: 'esperando o código' }), false);
  assert.equal(precisaNumero({ whatsapp: '5562999998888' }, null), false);
  assert.doesNotMatch(html, /só guarda depois do seu/); // texto antigo: agora guarda direto
}
// pedido da Dara (07/12/2026): o aviso de ontem pula o domingo (na segunda não cobra o domingo)
assert.equal(t.cobraOntem('2026-12-07'), false); // segunda: ontem foi domingo
assert.equal(t.cobraOntem('2026-12-08'), true); // terça
assert.equal(t.cobraOntem('2026-12-13'), true); // domingo: cobra o sábado
// pedido da Dara (07/12/2026): trocar a voz do robô (era a Puck)
assert.equal(t.VOZ, 'Fenrir');
{
  const fs = await import('node:fs');
  const fn = fs.readFileSync(new URL('../../supabase/functions/liso-robo/index.ts', import.meta.url), 'utf8');
  assert.match(fn, /voiceName: VOZ/); // a função usa a voz daqui, não um nome escrito à mão
}
console.log('LISO: tudo certo.');
