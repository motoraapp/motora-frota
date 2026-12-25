// Confere somente a apresentação, com perfis fictícios e sem rede.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const s = readFileSync('index.html', 'utf8');
const sw = readFileSync('sw.js', 'utf8');
const funcoes = s.slice(s.indexOf('function fotoDaFrota('), s.indexOf('function renderDriverPanel('));
const { fotoDaFrota, capaDaFrota } = Function('esc','fmtMoney', funcoes + '\nreturn {fotoDaFrota, capaDaFrota}')(String, n => 'R$ ' + n);
const carros = [
    [{model:'I/FIAT PALIO ATTRACT 1.4', version:'ATTRACT 1.4', color:'Branca', year:'2015'}, 'palio.png'],
    [{model:'HYUNDAI/HB20S', version:'10M COMFOR', color:'Cinza', year:'2023/2024'}, 'hb20s.png'],
    [{model:'I/BYD DOLPHIN GS 180EV', color:'Cinza', year:'2026/2027'}, 'dolphin.webp']
];
for (const [v, foto] of carros) {
    assert.equal(fotoDaFrota(v), foto);
    assert.ok(existsSync('frota/' + foto) && sw.includes('frota/' + foto));
    assert.equal(fotoDaFrota({...v, color:'Vermelho'}), '');
    assert.equal(fotoDaFrota({...v, model_year:'2019'}), '');
    const d = {pix_due_at:'2099-12-10T23:59:59-03:00'};
    assert.match(capaDaFrota(v, d, {abertoTotal:500, total:0}), /R\$ 500/);
    assert.match(capaDaFrota(v, d, {abertoTotal:500, total:250}), /Em atraso: R\$ 250/);
    for (const saldo of [null, {abertoTotal:0}]) assert.doesNotMatch(capaDaFrota(v, d, saldo), /R\$|Vence em/);
    assert.equal(capaDaFrota(v, {pix_extra:{contrato_encerrado:{}}}, {abertoTotal:500}), '');
}
for (const model of ['HB20', 'HB20 Sense','Dolphin Mini','Dolphin Plus','Palio Weekend','Kwid']) assert.equal(fotoDaFrota({model}), '');
assert.equal(fotoDaFrota(null), '');
console.log('ok: três carros, versões diferentes, contrato encerrado, saldo e atraso');
