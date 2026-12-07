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
assert.ok(t.comSaudacao('corpo', new Date('2026-12-11T15:00:00Z')).endsWith(t.SEXTA)); // sexta
assert.ok(t.comSaudacao('corpo', new Date('2026-12-12T02:30:00Z')).endsWith(t.SEXTA)); // sexta 23:30 em Brasília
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
console.log('LISO: tudo certo.');
