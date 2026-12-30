# Guia do código do MOTORA (índice por assunto)

**Para a IA, antes de qualquer mudança:**
1. Ache o assunto abaixo. Ele diz o **arquivo** e o **nome** das funções e telas.
2. Ache a **linha** com Grep no `MAPA-LINHAS.md` (ex.: `Grep "saveNewPix" MAPA-LINHAS.md`) ou direto no arquivo.
3. Leia **só aquele trecho** (Read com `offset`/`limit`, ~40 a 120 linhas). **Nunca leia o `index.html` inteiro** (7 mil linhas, linhas enormes).
4. Depois de mudar, rode `node ferramentas/mapa.mjs` para atualizar o mapa. Se criou um assunto novo, acrescente uma linha aqui.
5. As regras de negócio (o que cada coisa deve fazer) ficam no `CLAUDE.md`. Este guia diz **onde** fica cada coisa.
6. A skill `mudar-motora` (`.claude/skills/`) tem este passo a passo; o agente `localizador` (`.claude/agents/`, modelo barato) faz buscas grandes e devolve só arquivo:linha.

Funções do Supabase: o código fica em `supabase/functions/<nome>/`. Para publicar, use `deploy_edge_function` com **todos** os arquivos da pasta (index.ts + comandos.ts/gemini.ts quando houver), sempre com `verify_jwt: false`. O código publicado é igual ao do GitHub; confira a data antes de publicar por cima.

---

## App (tudo em `index.html`)

| Assunto | Onde (funções / telas `#id`) |
|---|---|
| Tela de login, senha, erro de login | `#secLogin`, `handleLogin`, `loginUserInput`, `loginErro`, `showLogin`; primeiro acesso `#modalFirstLogin`, `saveFirstLoginPreferences` |
| Primeiro acesso/recuperação de senha | `modalAcesso`, `abrirAcesso`, `salvarAcesso`, `verificarTrocaAcesso`, `gerarCodigoSenha`. SQL `supabase/2026-12-23-primeiro-acesso.sql`: senha inicial 24h, cinco tentativas, conta Auth bloqueada até nova senha; código do master 15min, uso único, nenhum envio automático adicional. Pendência dos atuais somente marca estado privado, verificada na abertura e foreground. Edge `motora-acesso` (sem sessão até ativação), `motora-login-as` bloqueia pendências. |
| Trocar minha senha | seção "TROCAR MINHA SENHA", `#modalSenha` |
| Modo demonstração (dados fictícios) | `demoBuild` (dados), `demoClient` (banco falso), `demoDocBlob` (documentos desenhados), `abrirDemo`, `trocarDemo`, `demoBanner`, `#secDemoEscolha`, `demoAssistente` (IA falsa) |
| Carregar dados do banco | `reload` |
| Privacidade do painel do motorista | `loadDriverFeatures`, `renderApp`, `limparConta`, `limparPainelMotorista` e `loadAndRender`. Falha de leitura, nova tentativa, fim de sessão e troca de motorista. |
| Fotos dos carros no perfil | `fotoDaFrota`, `imagemDaFrota`, `capaDaFrota` em `index.html`, imagens em `frota/` e estilos em `design-premium.css`. |
| Visual, temas e aparência | `design-premium.css` (variáveis no topo; seção 19 = regras da revisão de 12/11); `applyDesign`, `fillDesignCfg`, `saveDesign` |
| Janela de confirmação do app (no lugar de confirm/prompt) | `#uiDialogo`, `uiDialogo`, `uiConfirm`, `uiPrompt` |
| Cartões dos motoristas (lista do dono) | `#tblDriversList` em `renderMasterPanel`, `marcarSituacao`, `confirmReceipt`, `rejectReceipt`, `receiptMasterBox` |
| Selo PG parcial | `seloPagamento` usa `allocatePix` por cobrança principal; âmbar em dia e vermelho quando em atraso. Exibição apenas, sem alterar payment_status, ordenação, saldo ou encargos. |
| Painel do dono (abas, barra de baixo) | `#secMasterPanel`, `switchMasterTab`, `toggleArea` |
| Painel do motorista (abas CRLV-e, Contrato, Pagamento, Vistoria) | `#secDriverPanel`, `renderDriverPanel`, `switchDriverTab`, `renderDriverExtras`, `renderDriverProfileExtras` (caução/próxima semana) |
| Folha do Pix do Asaas na tela inicial do motorista | `#folhaPix`, `folhaPixAsaas`, `fecharFolhaPix`, `copiarFolhaPix` |
| Funções do motorista ligadas/desligadas | seção "FUNÇÕES DO MOTORISTA" |
| Muse do motorista (ficha) | `dfMuseStatus`, `statusMuse`, `alterarMuse`, `copiarMuse`. Gerar revoga a anterior. Revogar encerra o acesso. |
| Muse nos ajustes do motorista | `drvMuseAjustes`, `drvMuseStatus`, `drvMuseAlterar`, `drvMuseCopiar`; migration `supabase/2026-12-23-muse-motorista.sql` depois de primeiro acesso. Somente sessão do próprio motorista com AMR password, sem pendência de senha e permitido pelo piloto. Chave exibida uma vez, prompt separado. |
| Ficha do motorista (dono) | `#modalDriverFile`, `openDriverFile`, `saveDriverFile`, `closeDriverFile` |
| Contratos de locação (PDF A4, wizard, assinatura e histórico) | `#subMasterContracts`, `#dfRentalContractsBox`, `#modalContractWizard`, `#modalContractDetail`, `openContractWizard`, `generateContractPdfBytes`, `buildDefaultClauses`, `openContractDetail`, `renderContractsTab`, `saveLocadorSettings`, `supabase/2026-11-12-modulo-contratos.sql` |
| Forma de cobrança / dia do pagamento / Pix automático do MOTORA | `cobOf`, `dfCobFill`, `dfCobRead`, `dfCobInfo`, `cobResumoHtml` (perto de "DIA DO PAGAMENTO e PAGAMENTO AUTOMÁTICO") |
| Mudar dia do pagamento levando a cobrança em aberto | `mudarDiaPagamento`, `aplicarDiaPagamento`, `cobrancaAberta` (perto de `marcarSituacao`); banco `master_mudar_dia` |
| Caução | seções "CAUÇÃO DO MOTORISTA" e "CAUÇÃO: quanto já foi pago" (`cauOf`, `cauNext`, `cauStatus`, `dfCauFill`, `dfCauRead`) |
| Multas e despesas do motorista | seção "MULTAS E OUTRAS DESPESAS" (`multasOf`, `multasPendentes`, `dfMultFill`) |
| Ajustes da próxima cobrança | `ajustesOf`, `dfAjRender`, `previsaoProxima` |
| Devolução do veículo | seção "DEVOLUÇÃO DO VEÍCULO" (`devOf`, `devPrevisao`, `dfDevRender`, `dfDevAvisar`, `dfDevReceber`) |
| Aviso de devolução pelo motorista | `#btnAvisoDev`, `#modalAvisoDev`, `abrirAvisoDev`, `avisoDevTexto`, `enviarAvisoDev`; banco `driver_avisar_devolucao` |
| WhatsApp da locadora (número que recebe os avisos dos motoristas) | Configurações, `#cfgWhatsLoc`, `fillWhatsLocadora`, `salvarWhatsLocadora`; `app_settings` `whatsapp_locadora` |
| Novo Pix / Editar / Excluir Pix | `#modalNewPix`, `openNewPix`, `fillNewPixValues`, `newPixParts`, `calcNewPix`, `saveNewPix`, `openEditPix`, `deletePix`; datas: seção "PERÍODO E VENCIMENTO" |
| Pix copia e cola gerado no app (BR Code) | seção "PIX COPIA E COLA GERADO NO APARELHO" (`pixGerarCodigo`, `gerarPixAuto`, `pixRecebedorCarregar/Guardar`), `crc16`, `pixValid`, `renderPixQr`, `previewNewPixQr` |
| Chave Pix (tipos, formato) | seção "CHAVE PIX" (`parsePixKey`, `normalizePixKey`, `pixKeyLooksOk`) |
| Área do Pix | `#modalPixArea`, `renderPixArea` |
| Abatimento dos pagamentos | `allocatePix` |
| Recibo / Corrigir recibo / Meus recibos | seções "RECIBO DE PAGAMENTO", "CORRIGIR RECIBO", "MEUS RECIBOS"; `#modalRecibo`, `#modalCorrigirRecibo`, `#modalMeusRecibos`, `reciboTexto` |
| Início do atraso do Asaas | 04h de Brasília. `supabase/2026-12-30-pix-atraso-04h.sql`, `2026-12-30-atraso-na-emissao.sql`, `_shared/saldo.ts` e `qrAtraso`. Só o Pix de atraso ativado libera encargos e muda o status. |
| Cobrar atraso | seção "COBRAR ATRASO" (`atrasoDados`, `cobrarAtraso`) |
| Tirar multa e juros (dispensar encargos de atraso) | `tirarEncargos` (cartão "Mais ações" e Área do Pix); banco `master_tirar_encargos` + parte comum `pix_volta_qr_semana` |
| Área IA (mensagens WhatsApp, robô, QR) | `#modalIA`, `openIA`, `renderIA`, `loadIA`, `toggleIA`, `loadRobo` |
| Perguntar à IA (assistente do dono) | seção "PERGUNTAR À IA" (`iaFerramenta`, `iaConfirmarCartao`) |
| Financeiro / relatório / despesas do carro | `#modalFinance`, `openFinance`, `renderFinance`, `switchFinTab`; `#modalReport`; seção "DESPESAS DO VEÍCULO", `#modalExpenses` |
| Ganhos e despesas de aplicativo | seções "GANHOS APLICATIVO" e "DESPESAS DO APLICATIVO" |
| Asaas (configuração) | seção "ASAAS (Financeiro)" |
| Configurações (Gemini, Drive) | seção "CONFIGURAÇÕES", `#modalSettings` |
| Veículos (editar carro, CRLV-e) | `abrirEditarVeiculo`, `#modalEditVeh` |
| CNH (vencida, nova, foto do perfil) | `verifyCnh`, `renderCnhBanner`, `sendNewCnh`, `applyPendingCnh`, `autoReadNewCnhs`; seções "FOTO DO MOTORISTA" e "FOTO DO PERFIL ACOMPANHA A CNH" |
| Leitura automática de documentos (IA) | seção "LEITURA AUTOMÁTICA DE DOCUMENTOS" |
| Cadastro de motorista novo (e-mail com senha) | seção "E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO", `handleAddDriver` |
| Entrar na conta do motorista | seção "MASTER ENTRA NA CONTA REAL DO MOTORISTA" |
| Notificações | seção "NOTIFICAÇÕES OBRIGATÓRIAS", `#modalNotif` |
| Botão Instalar app (APK) | seção "BOTÃO INSTALAR APP" |
| Termos de uso | `#modalTerms` |
| Celular: tabelas viram cartões | CSS `@media (max-width: 639px)`, `rotularTabelas` |
| PWA / cache | `sw.js`, `manifest.json` |

## Robô do WhatsApp (PC do dono)

Reserva no Positivo: RETIRADO em 06/12/2026 (o robô voltou à versão de 05/12). A ação `vez` continua na `motora-robo`, sem uso.

Código: `robo-whatsapp/nucleo.js` (lógica) + `robo.js` (liga). No PC roda a cópia em `Desktop/Thiago/MOTORA/Robo-MOTORA` (copiar o `nucleo.js` e pedir o reinício: `app_settings.whatsapp_robo.reiniciar_em`). Testes: `robo-whatsapp/test/robo.test.js` (para rodar, a pasta precisa de `node_modules`: use um link para `Desktop/Thiago/MOTORA/Robo-MOTORA/node_modules`).

| Assunto | Onde |
|---|---|
| Conexão, QR, queda, pareamento pelo número | `nucleo.js`: `abrir`, `aoMudar`, `aoCair`, `reabrirQr`, `verificarPareamento`; sessão guardada: `restaurar`, `guardar` |
| Envio das mensagens da fila (1 por minuto) | `nucleo.js`: `ciclo`, `enviar`, `enviarCopias`, `marcarEnviada` |
| Mensagem recebida (comprovante, dono, desconhecido) | `nucleo.js`: `aoReceber`, `tratarRecebida`, `receberArquivo` |
| Conversa que já existia (não responde) | `nucleo.js`: `conversaAntiga`, `aoHistorico`; servidor: `motora-robo/index.ts` `acao "atendimento"` (status `antiga`) |
| Mensagem do dono e sinal de vida do robô (o atendimento da Dara saiu em 09/12/2026) | servidor `supabase/functions/motora-robo/index.ts` `acao "atendimento"` (só o dono) e `"vivo"`; no robô `entregarAtendimento`, `cicloVivo` |
| Urgência da mensagem do motorista | `comandos.ts`: `nivelPorPalavras`, `promptNivel`, `MINUTOS_NIVEL`; `index.ts`: `nivelDaMensagem` |
| CONFIRMAR / RECUSAR comprovante | `motora-robo/index.ts` `acao "mensagem"`, `comandos.ts` `lerComando`, `escolher` |
| Pedidos do dono pela IA (SIM) e áudio | `supabase/functions/motora-dono/index.ts`; no robô `ouvirDono` |

## Funções do servidor (Supabase)

| Função | Para que serve / onde mexer |
|---|---|
| `motora-push` | notificações e mensagens de WhatsApp (`sendToDriver`, `textoNovoPix`, recibo PDF `gerarPdfRecibo`, `type` "new_pix", "driver_alert", "master_alert", "cobranca", "boas_vindas", "todos_*") |
| `motora-lembretes` | lembretes (dono 8h30, motorista 12h e 19h, atraso 9h) e **Pix automático do MOTORA** 10h (`pixAutomatico`, `codigoPix`) |
| `motora-api-motorista` | Consulta individual, só leitura, GET com `x-api-key`. Ações `resumo`, `pix_atual`, `lembretes`, `historico`. SQL `supabase/2026-12-16-api-motorista.sql`, teste `.github/scripts/teste-api-motorista.mjs`. Incluir `_shared/saldo.ts` na publicação da API e do Asaas. |
| Proteção das APIs | Teste local com Node 24 `node .github/scripts/teste-protecao-api.mjs`. Migração pendente `supabase/2026-12-17-validade-api-motorista.sql` após a de 16/12. Chaves existentes vencem 90 dias após aplicação e novas vencem em 90 dias. Antes do vencimento, o master gera outra e substitui no Muse. A anterior é revogada imediatamente. |
| Reforços de senha e origem | `_shared/senha-vazada.ts` verifica somente prefixo SHA-1 na API gratuita Pwned Passwords (padding, timeout, sem log); falha ou vazamento impede nova senha e não consome código. Troca voluntária via aplicativo consulta o servidor antes do Auth; não é política nativa Supabase. `_shared/origens.ts` libera GitHub Pages e HTTPS exato via `ASAAS_ORIGENS`, `MOTORISTA_ORIGENS`, `ACESSO_ORIGENS` ou `LOGIN_AS_ORIGENS`; sem Origin mantém autenticação normal; outros bloqueados. |
| Origens e alertas | Configurar `ASAAS_ORIGENS` e `MOTORISTA_ORIGENS` com origens exatas separadas por vírgula, incluindo as dos apps. Sem lista, somente a origem padrão GitHub Pages é liberada. Testar OPTIONS e login em homologação. Chamadas sem Origin seguem a autenticação normal. Monitorar picos de `asaas.acesso` e `motorista.acesso` (401, 403, 429) nos logs. Configurar notificações no monitoramento da operação. |
| Piloto Muse | O acesso e a seção da ficha ficam restritos à demonstração (`pix_extra.muse_demonstracao === true`). Liberar reais exige autorização do dono e configuração privada `app_settings.muse_api_real_enabled` com valor JSON booleano verdadeiro. Ausente ou falso bloqueia reais, sem revogar chaves. `muse_demo_config` define aluguel semanal/caução/pago em reais e modelo fictício do veículo (sem expor placa real), histórico simulado e Pix semanal não pagável; caução separada. |
| Imagem do Pix no Muse | `imagemPix` e `_shared/pix.ts` validam QR atual, motorista, valor e CRC. URL privada por 10 min ou PNG local do código. Sem Pix pagável na demonstração. Teste em `teste-api-motorista.mjs`. |
| Multa única e rateio | `supabase/2026-12-16-auditoria-financeiro.sql`, `_shared/saldo.ts`, `allocatePix` e `calcAtrasoMotorista`. Sawyer deve R$ 500 após pagar R$ 1.000 de R$ 1.500. Multa de R$ 50 preservada após pagar mais R$ 250. Juros futuros sobre R$ 250. Teste em `teste-financeiro.mjs`. |
| Auditoria do financeiro | `collectRentFinData`, `metaProjAlu`, `renderAppEarnings`. Recebimentos parciais, vencimento no período, caução quitada e filtros de despesas. `verificar_envios_pix` alerta o dono se a chamada falhar. |
| Link temporário do WhatsApp | Página `pagar/`, função `motora-link`, SQL `2026-12-25-link-parcial*.sql` e `2026-12-28-link-parcial-*.sql` (fila e foto de perfil), teste local `.github/scripts/teste-link-parcial.mjs`. |
| Códigos Pix: registro, trava, cancelamento | `_shared/qr.ts` (`controleQr`), `motora-asaas` (`gerarComTrava`, `conferirAntes`, `limparQrs`, `registrarPagamento`, `conferirQrs`, `pixDoLink`), SQL `2026-12-25-seguranca-qrs*.sql` (`motora_pix_qrs`, `motora_qr_trocar`, `motora_link_operar`). Teste `.github/scripts/teste-seguranca-pix.mjs`. |
| Pix de teste isolado (R$ 1,00) | `pixDeTeste` em `motora-asaas`, SQL `2026-12-25-teste-pix-isolado*.sql` (esquema `motora_teste`). |
| Pedido de Pix pelo motorista | `#drvValorParcial`, `pedirPixParcial`, `pixParcialMotorista` em `motora-asaas`. Depois do prazo o pedido sai sem autorização. |
| Pix do restante após pagamento parcial | `supabase/2026-12-16-pix-restante.sql` (`pix_ao_confirmar_recibo`, `master_tirar_encargos`), `motora-asaas` (`atualizarPixRestante`, `saldoAbertoMotorista`), `index.html` (`qrRestante`). Teste Soyer em `.github/scripts/teste-pix-restante.mjs` (R$ 1.500,00 − R$ 1.000,00 → Pix R$ 500,00). |
| `motora-asaas` | cobrança automática, confirmação pelo banco e Pix parcial/autorização (`cobrarMotorista`, `pagamentoRecebido`, `pixParcialMotorista`, `autorizarParcial`) |
| `motora-robo` | ponte com o robô do WhatsApp (ver acima) |
| `motora-bb` | pausada (conferência no extrato do BB; código fora do GitHub, ver CLAUDE.md) |
| `motora-dono` | IA do dono pelo WhatsApp (`propor_*`, `executar`) |
| `motora-assistente` | "Perguntar à IA" do app |
| `motora-codigo` | mudança de tela pela IA (ramo `teste-ia`) |
| `motora-backup` | backup diário |
| `motora-ler-veiculos` | lê cor/ano do CRLV-e |
| `motora-sync` | leitura de comprovante pela IA (**não está no GitHub**, só no Supabase) |
| `gemini.ts` (cópia em várias funções) | `tentarGemini`: troca de modelo até responder (regra fixa do dono) |

Horários (crons): ver `select jobname, schedule from cron.job` no Supabase (UTC = Brasília + 3h). SQL de cada mudança: `supabase/*.sql` (lista no fim do `MAPA-LINHAS.md`).

## Página "Cachorros articulados" (`ar/cachorros/`, gerada; não edite à mão)

| Assunto | Onde |
|---|---|
| Página, botões e desenho no canvas | `ar/cachorros/index.html`: `montarPoses`, `atualizarBotoes`, `desenhar`, `terminarQuadro` (troca suave pela `foto`), `desenharPose`/`efeitoPose` (poses desenhadas) |
| Contas do movimento (testadas) | trecho `// ---------- poses ----------`: `pataPose`, `pose`, `apoiarNoChao` (pés no chão); `suavizarTroca`; `cabecaAtual` + `BOCA_DO_PISCAR` (piscar) |
| Peças, juntas e solas | `ar/cachorros/rig.js` (gerado); poses desenhadas e escalas em `ar/cachorros/poses.js` (gerado) |
| Origem (fora do Git) | PC do dono, `Desktop/Thiago/cachorro`: `animar.html` e `ferramentas/` (`recortar.py`, `listar_poses.py`, `testar_pose.py`, `verificar_movimentos.py`, `publicar.py`) |
| Teste | `.github/scripts/teste-ar-cachorros.mjs` |
| Cachorros da tela do app (sprites do dono) | `ar/caes/desenho.js`: `quadroDe` (que desenho cada ação mostra: giro antes de deitar, tremor, respiração, piscar) e `desenharCao`; `ar/caes/sprites-dados.js` (gerado por `ferramentas/caes-sprites.ps1`); `ar/caes/rota.js` (só horizontal, troca de faixa fora da tela); comportamento em `ar/caes/dogs3d.js` (`EVENTOS`, `ocioso`, `ranzinza`, `irDormir`, `andar`) |
| Arrastar cachorro com o dedo / lugar guardado | `ar/caes/dogs3d.js`: `casa` (lê `casinha_caes_lugar`), `soltarDedo`, `voltarParaBarra` (botão `bCaesLugar` em `ar/caes/iniciar.js`) |
| Aba Música do Nossa casinha | `ar/musica.js` (tudo: fontes `youtube`/`radio`, telas `vInicio`/`vBuscar`/`vBib`/`vLista`, player `tocar`/`pintarTocando`, rodapé `medirDock`) |
| Metas (aplicativo e aluguéis) | `#finMetas`, `renderMetas`, `metaApp`, `metaAluguel` |

## LISO (ganhos do Cassio, fora do MOTORA)
| Assunto | Onde |
|---|---|
| Página, login, número, código do robô | `liso/index.html`: `entrar`, `salvarNumero`, `verRobo`, `carregar`, `salvarGanho`, `salvarDespesa` |
| Respostas do robô (saudações, sexta, SIM) | `supabase/functions/liso-robo/texto.js`, `index.ts` (`responder`) |
| Robô no PC | `robo-liso/nucleo.js` (`tratar`, `verPedido`, `ehConversaComigo`) |
