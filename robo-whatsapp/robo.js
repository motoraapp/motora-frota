// ROBÔ DO WHATSAPP DO MOTORA — roda no HOSTLESS (hostless.cloud) ou no PC (LIGAR-ROBO.bat), sem tela e sem navegador (biblioteca Baileys).
// Envia as mensagens do MOTORA e só lê duas coisas: comprovante de motorista cadastrado e resposta do dono com código. A lógica fica em nucleo.js.
// Configuração (variáveis do Hostless): CHAVE_ROBO = chave do robô. Opcional: PORT (o Hostless define) e PASTA_ROBO
// (pasta da conexão; no PC o LIGAR-ROBO.bat usa a pasta "dados" ao lado do robô, fora da pasta temporária do Windows).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import makeWASocket, { useMultiFileAuthState, makeCacheableSignalKeyStore, fetchLatestBaileysVersion, downloadMediaMessage } from 'baileys';
import pino from 'pino';
import QRCode from 'qrcode';
import { criarRobo, mascarar } from './nucleo.js';

let chave = process.env.CHAVE_ROBO;
const CONFIG = path.join(path.dirname(fileURLToPath(import.meta.url)), 'config.json');
if (!chave && fs.existsSync(CONFIG)) chave = JSON.parse(fs.readFileSync(CONFIG, 'utf8')).chave_robo;
if (!chave) { console.log('Falta a chave do robô (variável CHAVE_ROBO).'); process.exit(1); }

const robo = criarRobo({
  baileys: { makeWASocket, useMultiFileAuthState, makeCacheableSignalKeyStore, fetchLatestBaileysVersion, downloadMediaMessage },
  logger: pino({ level: 'silent' }), // o registro da biblioteca traz o número da conta; fica desligado
  qrcode: QRCode,
  chave,
  porta: process.env.PORT || 8080,
  pastaBase: process.env.PASTA_ROBO || undefined,
  // o LIGAR-ROBO.bat (ou o Hostless) liga de novo, já com os arquivos novos
  aoReiniciar: () => { sair(0); },
});

// sair sempre guarda a conexão antes (revisão de 09/12/2026): fechar a janela ou um erro não podem perder as chaves novas
let saindo = false;
function sair(codigo) {
  if (saindo) return;
  saindo = true;
  const forcar = setTimeout(() => process.exit(codigo), 15000); // a cópia não pode segurar a saída para sempre
  robo.encerrar().catch(() => {}).finally(() => { clearTimeout(forcar); process.exit(codigo); });
}
for (const sinal of ['SIGTERM', 'SIGINT', 'SIGHUP', 'SIGBREAK']) process.on(sinal, () => sair(0)); // SIGHUP = fechar a janela no Windows
const hora = () => new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
// promessa esquecida com erro: registra e segue (antes derrubava o robô inteiro)
process.on('unhandledRejection', (e) => console.log(`[${hora()}]`, 'Erro solto (o robô segue):', mascarar(e && e.message ? e.message : e)));
// erro grave: guarda a conexão e sai; o LIGAR-ROBO.bat religa em 30 s com a conexão local
process.on('uncaughtException', (e) => { console.log(`[${hora()}]`, 'Erro grave, religando:', mascarar(e && e.message ? e.message : e)); sair(1); });
robo.iniciar();
