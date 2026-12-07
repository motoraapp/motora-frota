// ROBÔ DO LISO (07/12/2026, pedido da Dara): robô exclusivo do Cassio, separado do robô do MOTORA, no mesmo PC.
// Fica conectado ao WhatsApp do Cassio (como "aparelho conectado") e só lê a conversa dele com ele mesmo.
// Cada mensagem vai para a função liso-robo, que entende o ganho/despesa, pede o SIM e devolve a resposta.
// Configuração: config.json com { "chave_robo": "..." } (fora do Git). A conexão fica na pasta "sessao".
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import makeWASocket, { useMultiFileAuthState, makeCacheableSignalKeyStore, fetchLatestBaileysVersion, downloadMediaMessage } from 'baileys';
import pino from 'pino';
import { criarRobo } from './nucleo.js';

const BASE = path.dirname(fileURLToPath(import.meta.url));
let chave = process.env.CHAVE_LISO;
const CONFIG = path.join(BASE, 'config.json');
if (!chave && fs.existsSync(CONFIG)) chave = JSON.parse(fs.readFileSync(CONFIG, 'utf8')).chave_robo;
if (!chave) { console.log('Falta a chave do robô do LISO (config.json).'); process.exit(1); }

const robo = criarRobo({
  baileys: { makeWASocket, useMultiFileAuthState, makeCacheableSignalKeyStore, fetchLatestBaileysVersion, downloadMediaMessage },
  logger: pino({ level: 'silent' }),
  chave,
  pasta: path.join(BASE, 'sessao'),
});
process.on('SIGTERM', () => { robo.encerrar().finally(() => process.exit(0)); });
process.on('SIGINT', () => { robo.encerrar().finally(() => process.exit(0)); });
robo.iniciar();
