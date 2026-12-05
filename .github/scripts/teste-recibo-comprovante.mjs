// Pedido do dono (05/12/2026): o recibo em PDF tem que ser igual a um comprovante de pagamento
// (valor em destaque, data e hora, quem pagou, quem recebeu, forma, ID da transação e o que foi pago).
// Usa um "pdf-lib" falso que só anota o que foi escrito: sem dependência nova.
// Uso: node .github/scripts/teste-recibo-comprovante.mjs
import assert from 'node:assert/strict';
import { desenharComprovante } from '../../supabase/functions/motora-push/recibo-pdf.js';

function libFalsa() {
  const textos = [], paginas = [];
  const fonte = { widthOfTextAtSize: (t, s) => String(t).length * s * 0.5 };
  const page = { drawText: (t) => textos.push(String(t)), drawRectangle() {}, drawLine() {}, drawCircle() {}, getHeight: () => 0 };
  return {
    textos, paginas,
    lib: {
      rgb: (r, g, b) => ({ r, g, b }),
      StandardFonts: { Helvetica: 'h', HelveticaBold: 'hb' },
      PDFDocument: { create: async () => ({ addPage: (sz) => { paginas.push(sz); return page; }, embedFont: async () => fonte, save: async () => new Uint8Array([37, 80, 68, 70]) }) },
    },
  };
}

const dados = {
  motorista: 'Soyer Teste da Silva', recebedor: 'Thiago Gomes Borges', valor: 650, dataHora: '2026-12-02T14:37:00-03:00',
  forma: 'Pix', idTransacao: 'E1234567820261202173700ABCDEF', autenticacao: '5cc3f4d1-296f-484a-bc24-935f68622e59',
  itens: [{ periodo: '02/12/2026 a 08/12/2026', descricao: 'Aluguel do carro · Caução 3/8' }],
};
const f = libFalsa();
const bytes = await desenharComprovante(f.lib, dados);
const tudo = f.textos.join('\n');
assert.equal(f.paginas.length, 1, 'cabe numa página só, como um comprovante');
for (const esperado of ['Comprovante de pagamento', 'R$', '650,00', '02/12/2026', '14:37', 'Soyer Teste da Silva', 'Thiago Gomes Borges',
  'Pix', 'E1234567820261202173700ABCDEF', '02/12/2026 a 08/12/2026', 'Aluguel do carro', 'Pagamento realizado']) {
  assert.ok(tudo.includes(esperado), `o comprovante mostra: ${esperado}`);
}
assert.ok(tudo.indexOf('650,00') < tudo.indexOf('Soyer Teste da Silva'), 'o valor vem antes de quem pagou, em destaque');
assert.ok(bytes.length > 0);
// sem ID da transação (pagamento conferido pelo dono) o campo não aparece vazio
const g = libFalsa();
await desenharComprovante(g.lib, { ...dados, idTransacao: '' });
assert.ok(!g.textos.some((t) => /ID da transa/i.test(t)), 'sem ID, não mostra a linha do ID');
// caracteres que a fonte do PDF não tem não podem quebrar o recibo
const h = libFalsa();
await desenharComprovante(h.lib, { ...dados, itens: [{ periodo: '', descricao: 'Aluguel − desconto 🙂' }] });
assert.ok(h.textos.some((t) => t.includes('Aluguel - desconto')));
console.log('ok: recibo no formato de comprovante de pagamento');
