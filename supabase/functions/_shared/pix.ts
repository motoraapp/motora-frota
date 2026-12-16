// BR Code de valor fixo. A conferência evita anexar o código de outra semana
// (ou de um parcial) ao saldo informado no lembrete ou na API.
export function camposPix(c: string) {
  const campos = new Map<string, string>();
  for (let i = 0; i < c.length;) {
    const tag = c.slice(i, i + 2), tam = c.slice(i + 2, i + 4);
    if (!/^\d{4}$/.test(tag + tam) || campos.has(tag)) return null;
    i += 4;
    if (i + Number(tam) > c.length) return null;
    campos.set(tag, c.slice(i, i + Number(tam)));
    i += Number(tam);
  }
  return campos;
}

export function pixConfere(codigo: string | null, valor: number, proteger = false) {
  const c = codigo?.trim();
  if (!c || !c.startsWith("000201") || !/6304[0-9a-f]{4}$/i.test(c) || !(valor > 0)) return null;
  let crc = 0xffff;
  for (const b of new TextEncoder().encode(c.slice(0, -4))) {
    crc ^= b << 8;
    for (let j = 0; j < 8; j++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  if (crc !== parseInt(c.slice(-4), 16)) return null;
  const tags = camposPix(c);
  if (tags?.get("53") !== "986" || Number(tags.get("54")) !== valor) return null;
  const conta = camposPix(tags.get("26") || "");
  if (conta?.get("00")?.toLowerCase() !== "br.gov.bcb.pix") return null;
  const chave = conta.get("01");
  if (chave && proteger && !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(chave)) return null;
  return chave || conta.get("25") ? c : null;
}
