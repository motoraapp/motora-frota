// Recibo em PDF no formato de COMPROVANTE DE PAGAMENTO (pedido do dono, 05/12/2026):
// faixa com o nome, "Pagamento realizado", valor grande, data e hora, quem pagou, quem recebeu,
// forma de pagamento, ID da transação, o que foi pago e a autenticação. Uma página só, estreita como os dos bancos.
// Recebe a biblioteca pdf-lib por parâmetro (Deno usa "npm:pdf-lib"; o teste usa uma falsa).
// Testado em .github/scripts/teste-recibo-comprovante.mjs.

const LARG = 360, MARG = 26;
const brl = (v) => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
// a fonte padrão do PDF não tem emoji nem alguns sinais: troca ou tira para não quebrar
const limpa = (t) => String(t ?? '').replace(/[−–]/g, '-').replace(/[^\n\x20-\x7E\xA0-\xFF—•]/g, '').replace(/\s+$/g, '');
function dataHora(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return { dia: '', hora: '' };
  const tz = { timeZone: 'America/Sao_Paulo' };
  return {
    dia: d.toLocaleDateString('pt-BR', tz),
    hora: d.toLocaleTimeString('pt-BR', { ...tz, hour: '2-digit', minute: '2-digit' }),
  };
}
function quebrar(fonte, texto, tam, largura) {
  const out = [];
  for (const bruta of limpa(texto).split('\n')) {
    let linha = '';
    for (const p of bruta.split(' ')) {
      const t = linha ? linha + ' ' + p : p;
      if (fonte.widthOfTextAtSize(t, tam) > largura && linha) { out.push(linha); linha = p; } else linha = t;
    }
    out.push(linha);
  }
  return out;
}

/**
 * dados = { motorista, recebedor, valor, dataHora (ISO), forma, idTransacao, autenticacao, itens: [{periodo, descricao}] }
 */
export async function desenharComprovante(lib, dados) {
  const { PDFDocument, StandardFonts, rgb } = lib;
  const pdf = await PDFDocument.create();
  const fonte = await pdf.embedFont(StandardFonts.Helvetica);
  const negrito = await pdf.embedFont(StandardFonts.HelveticaBold);
  const cinza = rgb(0.42, 0.45, 0.5), escuro = rgb(0.09, 0.11, 0.15), azul = rgb(0.06, 0.2, 0.45), verde = rgb(0.05, 0.55, 0.3), linhaCor = rgb(0.86, 0.88, 0.91);
  const util = LARG - 2 * MARG;
  const { dia, hora } = dataHora(dados.dataHora);

  // monta a lista de blocos antes, para saber a altura da página
  const campos = [];
  const secao = (titulo) => campos.push({ secao: titulo });
  const campo = (rotulo, valor) => { if (limpa(valor)) campos.push({ rotulo, linhas: quebrar(negrito, valor, 10.5, util) }); };
  secao('Quem pagou');
  campo('Nome', dados.motorista);
  secao('Quem recebeu');
  campo('Nome', dados.recebedor || 'MOTORA');
  secao('Detalhes do pagamento');
  campo('Forma de pagamento', dados.forma || 'Pix');
  campo('Data e hora', dia ? `${dia} às ${hora}` : '');
  if (limpa(dados.idTransacao)) campo('ID da transação', dados.idTransacao);
  for (const it of dados.itens || []) campo(it.periodo ? `Referente a ${it.periodo}` : 'Referente a', it.descricao || 'Aluguel do carro');

  let altura = 270;
  for (const c of campos) altura += c.secao ? 34 : 16 + c.linhas.length * 14;
  altura += 44;
  const page = pdf.addPage([LARG, altura]);
  let y = altura;

  // faixa de cima
  page.drawRectangle({ x: 0, y: y - 64, width: LARG, height: 64, color: azul });
  page.drawText('MOTORA', { x: MARG, y: y - 30, size: 16, font: negrito, color: rgb(1, 1, 1) });
  page.drawText('Comprovante de pagamento', { x: MARG, y: y - 48, size: 10, font: fonte, color: rgb(0.85, 0.9, 1) });
  y -= 100;

  // situação + valor em destaque
  page.drawCircle({ x: MARG + 8, y: y + 4, size: 8, color: verde });
  page.drawText('Pagamento realizado', { x: MARG + 22, y, size: 11, font: negrito, color: verde });
  y -= 34;
  page.drawText('Valor', { x: MARG, y, size: 9, font: fonte, color: cinza });
  y -= 30;
  page.drawText(limpa(brl(dados.valor)), { x: MARG, y, size: 26, font: negrito, color: escuro });
  y -= 22;
  if (dia) page.drawText(`${dia} às ${hora}`, { x: MARG, y, size: 10, font: fonte, color: cinza });
  y -= 26;

  for (const c of campos) {
    if (c.secao) {
      y -= 10;
      page.drawLine({ start: { x: MARG, y: y + 8 }, end: { x: LARG - MARG, y: y + 8 }, thickness: 0.8, color: linhaCor });
      y -= 10;
      page.drawText(c.secao.toUpperCase(), { x: MARG, y, size: 8.5, font: negrito, color: azul });
      y -= 14;
      continue;
    }
    page.drawText(limpa(c.rotulo), { x: MARG, y, size: 8.5, font: fonte, color: cinza });
    y -= 14;
    for (const l of c.linhas) { page.drawText(l, { x: MARG, y, size: 10.5, font: negrito, color: escuro }); y -= 14; }
    y -= 2;
  }

  // rodapé
  y -= 12;
  page.drawLine({ start: { x: MARG, y }, end: { x: LARG - MARG, y }, thickness: 0.8, color: linhaCor });
  y -= 16;
  if (limpa(dados.autenticacao)) {
    page.drawText('Autenticação', { x: MARG, y, size: 7.5, font: fonte, color: cinza }); y -= 11;
    page.drawText(limpa(dados.autenticacao), { x: MARG, y, size: 7.5, font: fonte, color: cinza }); y -= 13;
  }
  page.drawText('Documento gerado pelo MOTORA.', { x: MARG, y, size: 7.5, font: fonte, color: cinza });
  return await pdf.save();
}
