# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 28/12/2026, 09:52:01. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14538 linhas)

16: <!-- Tailwind CSS compilado (sem observador em tempo real para toque instantâneo) -->
18: <!-- Font Awesome Icons -->
20: <!-- PDF.js para renderizar PDFs -->
22: <!-- pdf-lib para gerar contratos em A4 profissional -->
24: <!-- Gera o QR code do Pix a partir do copia e cola -->
26: <!-- Supabase (banco de dados online) -->
142: <!-- Sistema de design do MOTORA: cores, tipografia e componentes -->
147: <!-- Header Principal -->
161: <!-- Controles do Header -->
163: <!-- Botão Status Online/Offline (Motorista) -->
171: <!-- Ativar Notificações -->
176: <!-- Temas -->
181: <!-- Logout Button -->
190: <!-- Conteúdo Principal -->
193: <!-- TELA DE LOGIN -->
194: #secLogin
228: #modalAcesso
245: <!-- ESCOLHA DA DEMONSTRAÇÃO (login teste / teste) -->
246: #secDemoEscolha
261: <!-- TELA PÚBLICA DE ASSINATURA OFICIAL VIA GOV.BR (?assinar=token) -->
262: #secGovBrInvite
276: <!-- PAINEL DO MOTORISTA -->
277: #secDriverPanel
279: <!-- Card do Veículo Vinculado -->
295: <!-- Renderizado via JS: Status "Em dia" ou "Em atraso" -->
314: <!-- Botão "Instalar app" (só aparece em celular Android, fora do próprio app) -->
319: <!-- Aviso: nova versão do app Android -->
322: <!-- Aviso vermelho: notificações desligadas -->
325: <!-- Aviso vermelho: CNH vencida (com botão para enviar a nova) -->
329: <!-- Aviso de Pix / pagamento pendente -->
332: <!-- Navegação de Abas -->
350: <!-- Conteúdo das Abas Motorista -->
353: <!-- Aba CRLV-e -->
354: #tabDrvCrlv
359: <!-- Renderizado dinamicamente -->
363: <!-- Aba Contrato -->
364: #tabDrvContract
374: <!-- Renderizado dinamicamente -->
378: <!-- Aba Vistoria -->
379: #tabDrvInspection
386: <!-- Aba Pagamento -->
387: #tabDrvPayment
400: <!-- Caução e multas do motorista -->
402: <!-- Valor e descrição da cobrança -->
412: <!-- Seção Pix -->
426: <!-- QR Code Renderizado aqui -->
462: <!-- Seção Upload de Comprovante -->
479: <!-- Lista de comprovantes -->
484: <!-- Recibos quando o contrato está encerrado -->
491: <!-- Folha do Pix do Asaas (aparece na tela inicial do motorista quando o Pix foi criado) -->
507: <!-- PAINEL MASTER (ADMINISTRAÇÃO) -->
508: #secMasterPanel
548: <!-- Aviso: falta criar a tabela dos termos no banco -->
551: <!-- SUB-ABA: GESTÃO DE VEÍCULOS -->
553: <!-- Lista de Veículos -->
569: <!-- Renderizado via JS -->
576: <!-- Form de Adicionar Veículo -->
623: <!-- SUB-ABA: CONTRATOS DE LOCAÇÃO E VISTORIAS -->
723: <!-- SUB-ABA: GESTÃO DE MOTORISTAS -->
729: <!-- Lista de Motoristas (sem moldura: os cartões já são a moldura) -->
734: <!-- Cartões dos motoristas: renderizados em renderMasterPanel (cartão curto + "Mais ações") -->
739: <!-- Fichas Arquivadas (após marcar caução pago) -->
748: <!-- Form de Adicionar Motorista -->
843: <!-- Barra de baixo do dono (só no design novo) -->
854: <!-- MODAL PRIMEIRO LOGIN -->
855: #modalFirstLogin
889: <!-- MODAL OBRIGATÓRIO: ATIVAR NOTIFICAÇÕES (MOTORISTA) -->
890: #modalNotif
903: <!-- MODAL VISTORIA (MASTER) -->
904: #modalInspection
917: <!-- MODAL CONFIGURAÇÕES (MASTER) -->
918: #modalSettings
1058: <!-- MODAL TEMAS -->
1059: #modalThemes
1070: <!-- MODAL DADOS DE ACESSO DO MOTORISTA NOVO -->
1071: #modalCreds
1086: <!-- JANELA DE CONFIRMAÇÃO DO APP (substitui confirm/prompt do navegador; ver uiDialogo) -->
1101: <!-- MODAL FICHA DO MOTORISTA (MASTER) -->
1102: #modalDriverFile
1144: <!-- CONTRATO DE LOCAÇÃO (rental_contracts + ações) -->
1148: <!-- ENCERRAMENTO DE CONTRATO (profiles.pix_extra.contrato_encerrado) -->
1177: <!-- CAUÇÃO do motorista (guardada em profiles.pix_extra.caucao) -->
1192: <!-- MULTAS E OUTRAS DESPESAS a pagar pelo motorista (profiles.pix_extra.multas) -->
1261: <!-- MODAL CONTROLE FINANCEIRO (MASTER) -->
1262: <!-- RECIBO DE PAGAMENTO (MASTER -> motorista pelo WhatsApp) -->
1263: #modalRecibo
1282: <!-- ÁREA DO PIX (MASTER): escolhe o motorista e envia, edita ou exclui o Pix -->
1283: #modalPixArea
1299: <!-- ÁREA IA (MASTER): mensagens de WhatsApp prontas para cada aviso enviado ao motorista -->
1300: #modalIA
1382: <!-- MEUS RECIBOS (motorista): todos os recibos pagos, cada um em PDF -->
1383: <!-- TROCAR MINHA SENHA (motorista e dono) -->
1384: #modalEditVeh
1421: #modalSenha
1444: #modalAvisoDev
1470: #modalMeusRecibos
1488: <!-- E-MAIL: a IA escreve, o dono confere e só então envia (sai pela conta Google do dono) -->
1489: #modalEmail
1509: <!-- RELATÓRIO DO FINANCEIRO (segue o período e os filtros escolhidos) -->
1510: #modalReport
1525: #modalFinCardDetail
1538: #modalFinance
1572: <!-- FILTROS -->
1622: <!-- DESPESAS DO APLICATIVO (gasolina, alimentação...) -->
1642: <!-- MODAL DESPESAS DO VEÍCULO (MASTER) -->
1643: #modalExpenses
1678: <!-- MODAL NOVO PIX -->
1679: #modalNewPix
1731: <!-- VALORES DA COBRANÇA: aluguel do carro (automático) + acréscimo − desconto -->
1789: <!-- CORRIGIR RECIBO: muda só o texto e o período; valor e comprovante não mudam -->
1790: #modalCorrigirRecibo
1804: <!-- MODAL WIZARD DE CONTRATO DE LOCAÇÃO -->
1805: #modalContractWizard
1821: <!-- Seleção Motorista & Veículo -->
1833: <!-- Locador -->
1854: <!-- Locatário -->
1875: <!-- Veículo -->
1898: <!-- Configuração Comercial -->
1974: <!-- Anexo I: Termo de Vistoria e Entrega Integrado -->
2042: <!-- Cláusulas editáveis -->
2054: <!-- Prévia -->
2068: <!-- MODAL DETALHE, ASSINATURAS E HISTÓRICO DO CONTRATO -->
2069: #modalContractDetail
2082: <!-- MODAL GERADOR DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO) -->
2083: #modalInspectionTerm
2144: <!-- Fotos da vistoria (lote + reuso + análise IA + confirmação obrigatória de avarias) -->
2167: <!-- Resumo de Avarias Confirmadas + Checklist Bilateral + Ressalvas -->
2207: <!-- MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA -->
2208: #modalInspectionTermDetail
2221: <!-- MODAL CONFIRMAÇÃO DE DANO DETECTADO PELA IA (OBRIGATÓRIO ANTES DE NOMEAR) -->
2222: #modalInspDamageConfirm
2237: <!-- MODAL VISUALIZADOR DE DOCUMENTOS/COMPROVANTES -->
2238: #modalDocViewer
2246: #modalDocBody
2247: <!-- Conteúdo pré-visualizado -->
2253: #modalTerms
2267: <!-- NOTIFICAÇÕES TOAST -->
2284: lsGet()
2285: lsSet()
2286: lsDel()
2309: demoLoginRole()
2313: demoId()
2314: demoSave()
2315: demoSaved()
2317: *datas no horário de Brasília*
2318: demoLocal()
2319: demoParts()
2320: demoDay()
2321: demoNextDue()
2326: *dados fictícios (4 meses)*
2327: demoBuild()
2573: *documentos fictícios (imagem gerada na hora)*
2574: *documentos e fotos fictícios (desenhados na hora; campos com AAAA/0000 e tarja "NÃO É REAL")*
2575: demoDocBlob()
2653: *"banco de dados" na memória, com a mesma forma de uso do Supabase*
2654: demoQuery()
2677: out()
2683: run()
2724: demoOnUpdate()
2734: demoOnInsert()
2881: demoClient()
3084: demoStart()
3092: demoStop()
3098: abrirDemo()
3105: trocarDemo()
3110: demoBanner()
3125: toEmail()
3129: showLogin()
3133: esc()
3138: toBRTInput()
3151: parseBRTInputToIso()
3160: dataHoraBR()
3174: uiDialogo()
3222: uiConfirm()
3231: uiPrompt()
3237: friendlyError()
3247: unwrapInvokeResult()
3267: devicePrefs()
3270: saveDevicePrefs()
3273: docRef()
3274: viewDocIdx()
3276: setBusy()
3319: **TEMAS**
3328: currentTheme()
3333: applyTheme()
3334: openThemes()
3344: pickTheme()
3350: toggleDarkMode()
3352: **DESIGN NOVO / ANTIGO (escolhido pelo dono; o dos motoristas fica no banco e vale para todos)**
3354: loadDesignCfg()
3361: applyDesign()
3378: markMasterNav()
3385: fillDesignCfg()
3390: saveDesign()
3404: showToast()
3413: **TROCAR MINHA SENHA (o motorista troca a senha padrão por uma só dele)**
3414: senhaErro()
3415: abrirSenha()
3424: salvarIaCodigo()
3434: fecharSenha()
3435: salvarSenha()
3458: loginUserInput()
3463: loginErro()
3467: verSenha()
3477: acessoEl()
3478: acessoErro()
3479: abrirAcesso()
3500: fecharAcesso()
3505: acessoUsarCodigo()
3509: acessoCancelar()
3519: chamarAcesso()
3527: salvarAcesso()
3559: verificarTrocaAcesso()
3571: handleLogin()
3628: logout()
3649: saveFirstLoginPreferences()
3672: carregarDados()
3704: aplicarDados()
3745: loadAndRender()
3774: autoRefresh()
3816: markUpdated()
3821: reload()
3826: renderApp()
3875: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3878: masterBack()
3880: viewAsDriver()
3903: exitViewAs()
3923: viewOnly()
3924: renderViewAsBanner()
3934: showSection()
3939: withBtn()
3947: toggleDriverStatus()
3956: isOnline()
3958: updateStatusToggleUI()
3971: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
3980: checkApkUpdate()
3995: updateInstallApkButton()
4018: drvMuseEl()
4019: drvMuseId()
4020: drvMuseLimparChave()
4021: drvMuseOcultarChave()
4026: drvMuseReset()
4027: drvMuseStatus()
4028: drvMuseAlterar()
4029: drvMuseCopiar()
4032: fotoDaFrota()
4044: imagemDaFrota()
4049: capaDaFrota()
4067: renderDriverPanel()
4352: switchDriverTab()
4367: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4370: parsePixKey()
4374: normalizePixKey()
4382: pixKeyLooksOk()
4390: togglePixKeyFields()
4396: updatePixKeyPlaceholder()
4407: folhaPixAsaas()
4426: fecharFolhaPix()
4427: copiarFolhaPix()
4433: copyPixKey()
4440: copyPixCode()
4452: receiptBadge()
4462: receiptMasterBox()
4489: receiptAction()
4496: confirmReceipt()
4514: rejectReceipt()
4526: recheckReceipt()
4535: uploadReceipt()
4558: switchMasterTab()
4577: maskPhone()
4586: waLink()
4591: allVeh()
4592: allDrv()
4593: chargeVehicleId()
4605: enviarPedidoParcialAsaas()
4622: pedirPixParcial()
4632: restaurarPixTotal()
4637: responderPixParcial()
4661: contrato30Info()
4691: encerrarContrato()
4708: encerrarContratoPrompt()
4721: reativarContrato()
4745: marcarCaucaoPagoArquivar()
4766: desarquivarFicha()
4784: deliveryInspectionHtml()
4823: uploadDeliveryPhotos()
4850: delDeliveryPhoto()
4868: addCauDesconto()
4893: puxarMultaCaucao()
4914: delCauDesconto()
4936: dfCauDescontosHtml()
4969: dfContratoRender()
5013: encerrarContratoConfirmFicha()
5020: renderMasterPanel()
5187: renderArchivedDrivers()
5232: handleAddVehicle()
5272: deleteVehicle()
5273: cancelDeleteVehicle()
5275: confirmDeleteVehicle()
5299: abrirEditarVeiculo()
5321: evReadStoredCrlv()
5346: evReadChosenCrlv()
5362: fecharEditarVeiculo()
5363: salvarEditarVeiculo()
5400: drvCauMostra()
5407: drvCauLer()
5415: handleAddDriver()
5493: marcarSituacao()
5503: updateDriverPaymentStatus()
5514: cobrancaAberta()
5518: proximoDiaISO()
5519: mudarDiaPagamento()
5532: tirarEncargos()
5553: aplicarDiaPagamento()
5583: deleteDriver()
5584: cancelDeleteDriver()
5586: confirmDeleteDriver()
5608: isImageFile()
5610: prepareFile()
5632: uploadFile()
5643: fileUrl()
5654: downloadName()
5658: renderFilePreview()
5678: renderPdfToCanvas()
5705: viewDoc()
5726: **DINHEIRO**
5727: parseMoney()
5736: fmtCentavos()
5740: mascaraCentavos()
5758: fmtMoney()
5759: fmtDate()
5760: todayISO()
5762: **CONFIGURAÇÕES (Gemini e Google Drive)**
5764: loadConfigStatus()
5769: paintConfig()
5774: fillOwnerVehicleSelect()
5780: saveOwnerVehicle()
5802: locadorMerged()
5815: getLocadoresList()
5835: locadorForVehicle()
5844: fillLocadorSettings()
5864: cfgOnLocadorChange()
5865: upsertLocadorInList()
5895: deleteLocadorSetting()
5911: saveLocadorSettings()
5939: openSettings()
5956: fillWhatsLocadora()
5964: salvarWhatsLocadora()
5975: closeSettings()
5976: saveConfig()
5986: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5987: renderAsaasDrivers()
6014: toggleDriverAsaas()
6046: getAtrasoCfg()
6050: fillAtrasoCfg()
6057: saveAtrasoCfg()
6074: atrasoDataBR()
6079: atrasoPrazoUtil()
6086: calcEncargosAtraso()
6105: ehLinhaEncargo()
6106: calcAtrasoMotorista()
6154: atualizarPixAtraso()
6167: loadAsaasInfo()
6181: saveAsaas()
6189: testarAsaas()
6196: copiarAsaas()
6200: testDrive()
6207: resyncDrive()
6215: **FICHA DO MOTORISTA**
6220: museEl()
6221: limparMuse()
6229: statusMuse()
6248: alterarMuse()
6272: copiarMuse()
6286: limparCodigoSenha()
6290: gerarCodigoSenha()
6305: copiarCodigoSenha()
6311: openDriverFile()
6350: closeDriverFile()
6352: saveDriverFile()
6419: aiFillDriver()
6458: **CONTROLE FINANCEIRO**
6459: finRange()
6476: dayBR()
6477: inRange()
6479: onFinPeriodChange()
6485: fillFinFilters()
6493: clearFinFilters()
6497: updateFinFilterCount()
6506: openFinance()
6512: switchFinTab()
6523: finCardBtn()
6531: closeFinCardDetail()
6532: closeFinance()
6534: collectRentFinData()
6588: **METAS (02/12/2026, pedido da Dara)**
6592: metaBarra()
6596: metaSituacao()
6601: metaApp()
6632: metaAluguel()
6677: metaProjApp()
6686: metaProjAlu()
6697: metaLinha()
6700: abrirMetaDetalhe()
6772: fecharMetaDetalhe()
6773: renderMetas()
6778: renderFinance()
6837: openFinCardDetail()
7044: openFinExtrato()
7139: renderFinExtratoView()
7220: openFinExtratoReport()
7237: renderFinGrafico()
7257: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
7259: okEmail()
7261: openEmailCompose()
7282: closeEmailCompose()
7283: sendEmailCompose()
7298: emailRecibo()
7303: emailIA()
7311: **RELATÓRIO DO FINANCEIRO**
7313: finFiltersText()
7318: finPeriodText()
7325: buildReportHtml()
7347: openFinReport()
7357: closeFinReport()
7358: printFinReport()
7362: shareFinReport()
7372: emailFinReport()
7378: **DESPESAS DO VEÍCULO**
7380: openExpenses()
7392: closeExpenses()
7393: fillExpenseTypes()
7398: createExpenseType()
7413: aiReadExpense()
7445: renderExpenses()
7467: saveExpense()
7494: deleteExpense()
7523: inspSlotLabel()
7526: normalizeInspDbSlot()
7529: photoDamageBadge()
7538: buildVehicleInspectionReport()
7575: copyVehicleInspectionText()
7583: photoCard()
7625: inspectionHtml()
7705: hydrateImages()
7711: openInspection()
7719: closeInspection()
7723: renderInspectionModal()
7730: uploadInspection()
7787: deleteInspectionPhoto()
7807: fmtDue()
7813: nextDueLocal()
7824: openNewPix()
7854: **CAUÇÃO DO MOTORISTA**
7855: cauOf()
7856: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7857: devOf()
7858: devCobrancas()
7860: devPrevisao()
7868: dfDevRender()
7895: dfDevIr()
7896: dfDevSalvar()
7901: dfDevAvisar()
7907: dfDevDesfazer()
7911: dfDevReceber()
7920: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7924: cauPlano()
7932: cauParcela()
7939: cauParcelasTexto()
7943: cauNext()
7950: dfCauFill()
7960: dfCauCalc()
7988: dfCauRead()
8001: expTypeName()
8005: driverFinVehicleId()
8017: cauEntradaItem()
8031: cauPagoDespesaItem()
8046: **CAUÇÃO: quanto já foi pago**
8048: cauStatus()
8058: obsResumoHtml()
8059: cauResumoHtml()
8064: **MULTAS E OUTRAS DESPESAS**
8065: multasOf()
8067: multaPagaAuto()
8072: multasAbertas()
8073: multasPendentes()
8074: multasResumoHtml()
8082: cobOf()
8083: dfCobFill()
8089: dfCobRead()
8092: dfCobInfo()
8102: cobResumoHtml()
8106: ajustesOf()
8110: ajusteVale()
8111: isoDia()
8113: vencProxima()
8114: previsaoProxima()
8128: previsaoHtml()
8132: dfAjRender()
8138: addAjuste()
8147: delAjuste()
8152: abrirAjustes()
8153: renderProxCobrancas()
8159: savePixExtra()
8167: dfMultFill()
8175: fdPaga()
8176: dfMultRender()
8185: toggleMultas()
8192: addMulta()
8202: delMulta()
8210: multaPaga()
8219: renderDriverExtras()
8247: mondayAfter()
8255: renderDriverProfileExtras()
8321: semanaDoPix()
8327: **MEUS RECIBOS (área do motorista)**
8329: meusRecibosLista()
8333: reciboRowHtml()
8341: renderEncerradoRecibos()
8346: openMeuReciboDireto()
8350: abrirAvisoDev()
8356: fecharAvisoDev()
8357: avisoDevTexto()
8364: enviarAvisoDev()
8384: openMeusRecibos()
8391: closeMeusRecibos()
8392: reciboPdfHtml()
8403: verMeuRecibo()
8410: voltarMeusRecibos()
8411: pdfMeuRecibo()
8415: shareMeuRecibo()
8424: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
8425: editVehicleRent()
8442: nextParcel()
8448: fillNewPixValues()
8484: newPixParts()
8515: **PERÍODO E VENCIMENTO DA COBRANÇA**
8516: dataISO()
8517: dataDe()
8518: dataMais()
8519: dataBR()
8520: diasEntre()
8521: isoSP()
8522: pixPeriodo()
8529: pixDesc()
8530: pixDiasPeriodo()
8535: marcarAjustesPorVenc()
8540: pixDatasNovo()
8549: pixDatasMudou()
8560: pixAluguelProporcional()
8568: pixPeriodoInfo()
8581: pixAddLinha()
8588: pixLinhas()
8590: descSoma()
8600: calcNewPix()
8609: **RECIBO DE PAGAMENTO**
8613: receiptValue()
8614: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8615: atrasoDados()
8619: cobrarAtraso()
8636: allocatePix()
8669: seloPagamento()
8675: reciboData()
8698: fmtDateTimeBR()
8699: reciboTexto()
8750: openRecibo()
8767: closeRecibo()
8768: **CORRIGIR RECIBO**
8770: corrigirLinhaHtml()
8780: openCorrigirRecibo()
8803: closeCorrigirRecibo()
8804: corrigirLer()
8810: corrigirSoma()
8817: salvarCorrigirRecibo()
8834: copyRecibo()
8839: reciboCanvas()
8856: reciboPdfBlob()
8874: shareReciboPdf()
8890: rotularTabelas()
8908: areaAberta()
8909: markAreas()
8919: closeAreas()
8923: toggleArea()
8931: dobraSalva()
8932: setDobra()
8937: toggleDobra()
8944: dobraTopo()
8951: renderMasterResumo()
8965: renderMasterTopo()
8987: loadIA()
9009: updateIABadge()
9014: loadIASetting()
9020: paintIASwitch()
9026: toggleIA()
9033: loadRobo()
9042: iaPrepararQr()
9047: copiarCodigoRobo()
9067: paintRobo()
9096: pedirCodigoRobo()
9105: toggleRobo()
9120: iaTodosGerar()
9138: iaTodosCancelar()
9142: iaTodosConfirmar()
9156: loadIARules()
9161: iaAbrirPdf()
9167: renderIARules()
9171: saveIARules()
9176: addIARule()
9181: delIARule()
9185: openIA()
9200: closeIA()
9201: iaShow()
9202: iaPhone()
9207: renderIA()
9249: iaAprovar()
9258: iaPhone2()
9259: iaSend()
9290: iaMark()
9301: iaDelete()
9312: openPixArea()
9321: closePixArea()
9322: renderPixArea()
9363: irParaMotorista()
9374: openEditPix()
9412: deletePix()
9424: closeNewPix()
9426: saveNewPix()
9517: pushSupported()
9518: isIOS()
9519: isStandalone()
9520: b64ToBytes()
9526: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9531: notifStatus()
9539: stepsList()
9543: notifHelpHtml()
9577: renderNotifModal()
9589: checkDriverNotifications()
9622: activateFromModal()
9635: refreshNotifButton()
9654: subscribePush()
9669: enableNotifications()
9689: closeDocViewer()
9697: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9709: allFeaturesOn()
9710: feat()
9711: loadDriverFeatures()
9718: saveDriverFeatures()
9723: drawFeatureToggles()
9738: setAllFeatures()
9749: applyDriverFeatures()
9764: **PIX: conferência do código e QR code desenhado no aparelho**
9765: crc16()
9773: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9775: pixTxt()
9776: pixCampo()
9777: pixGerarCodigo()
9787: pixAutoLigado()
9788: pixAutoMudou()
9793: gerarPixAuto()
9809: pixRecebedorCarregar()
9820: pixRecebedorGuardar()
9827: pixValid()
9833: renderPixQr()
9843: previewNewPixQr()
9853: **FOTO DO MOTORISTA (recortada da CNH)**
9854: photoPath()
9855: fileToCanvas()
9874: cropPhoto()
9888: savePhoto()
9893: photoBoxFrom()
9899: fillAvatar()
9910: fillAvatars()
9923: storedFile()
9930: photoFromCnh()
9942: **FOTO DO PERFIL ACOMPANHA A CNH**
9945: cnhStamp()
9946: photoFiles()
9954: avatarPath()
9959: syncCnhPhotos()
9983: pickImage()
9986: changeDriverPhoto()
10002: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
10004: uploadTmp()
10011: clearTmp()
10016: aiReadFiles()
10022: okDateISO()
10024: noAccents()
10026: makeUsername()
10035: titleCase()
10036: syncNewDriverAccess()
10042: setNewDriverPhoto()
10047: pickNewDriverPhoto()
10051: resetNewDriverForm()
10059: newDriverDocChosen()
10093: anoCrlv()
10097: formatVehicleBrand()
10102: inferVehicleBrand()
10111: normalizeCrlvFields()
10130: applyCrlvFields()
10143: aiReadCrlv()
10157: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
10158: sendWelcomeEmail()
10164: showCredentials()
10175: demoAssistente()
10194: **PERGUNTAR À IA (ÁREA IA, só o master)**
10198: iaChatReset()
10199: iaNorm()
10200: iaAcha()
10206: iaVeicTxt()
10207: iaCamposVeic()
10208: iaDataOk()
10209: iaOpcoes()
10210: iaTodosMotoristas()
10214: iaFerramenta()
10309: renderIAChat()
10326: iaChatDica()
10327: iaChatEnviar()
10362: iaChatNota()
10363: iaCancelarCartao()
10364: iaConfirmarCartao()
10409: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
10410: syncAppFinState()
10419: renderAppEarnings()
10501: saveAppEarning()
10528: workDayISO()
10529: paintDayOff()
10538: renderDayOff()
10545: setDayOff()
10555: aiReadEarning()
10588: **DESPESAS DO APLICATIVO**
10590: appExpCustomTypes()
10591: fillAppExpTypes()
10598: onAppExpTypeChange()
10603: saveAppExpense()
10628: deleteAppExpense()
10637: deleteAppEarning()
10734: loadTermsAcceptances()
10746: termsOf()
10747: currentAcceptance()
10748: needsTermsAcceptance()
10751: fmtDateTime()
10754: termsPlainText()
10758: termsHash()
10766: openTermsGate()
10789: termsGateCheck()
10797: acceptTerms()
10817: acceptanceHtml()
10828: openTermsViewer()
10846: closeTerms()
10852: downloadTermsCopy()
10873: termsBadgeMaster()
10880: termsMasterDetail()
10921: renderTermsSetupBanner()
10934: copyTermsSql()
10944: cnhExpired()
10945: cnhWaiting()
10946: onlyDigits()
10947: normName()
10949: verifyCnh()
10961: renderCnhBanner()
10979: sendNewCnh()
11027: cnhBadgeMaster()
11035: applyPendingCnh()
11043: autoReadNewCnhs()
11061: cnhPendingHtml()
11075: recheckPendingCnh()
11085: rejectPendingCnh()
11095: showContractDoc()
11213: inspectPdfSignaturesBytes()
11232: readPdfFileAsBase64AndInspect()
11247: govBrSignersList()
11259: renderGovBrFlowBox()
11311: driverGovBrBlockHtml()
11340: govBrPublicAppBaseUrl()
11344: createGovBrInvite()
11376: submitMasterGovBrPdf()
11397: submitDriverGovBrPdf()
11416: loadGovBrInvitePage()
11487: submitGovBrInvitePdf()
11506: exitGovBrInviteToLogin()
11525: contractPeriodLabel()
11526: contractStatusBadge()
11530: pdfSafeText()
11542: contractPdfFileName()
11551: cwBuildDepositChargeText()
11593: cwBuildDepositClauseText()
11605: lcClauseStart()
11612: buildDefaultClauses()
11684: generateContractPdfBytes()
11703: drawHeader()
11708: newPage()
11715: ensureSpace()
11718: wrapLines()
11742: drawJustifiedLine()
12008: renderContractsTab()
12062: renderDriverRentalContractsBox()
12121: openContractForDriver()
12128: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
12130: closeContractWizard()
12131: cwPopulateSelects()
12139: cwPopulateLocadores()
12151: cwOnLocadorChange()
12160: defaultWitness1ForLocador()
12168: cwApplyDefaultWitness1()
12181: cwFillLocador()
12190: cwFillDepositFromDriver()
12218: cwFillDepositFromComercial()
12240: cwSyncClauseIdx()
12249: cwSyncDepositClauseOnly()
12250: cwUpdateTrialPreview()
12266: cwDepCalc()
12311: cwApplyDriverContractDefaults()
12328: cwFillDriver()
12347: cwUpdateCrlvBar()
12356: cwNeedsCrlvFill()
12360: cwRefreshMissingBoxIfVisible()
12369: cwReadVehicleCrlv()
12418: cwReadCurrentVehicleCrlv()
12424: cwFillVehicle()
12446: cwOnDriverChange()
12462: cwOnVehicleChange()
12475: cwDefaultChecklist()
12480: cwToggleVistoriaFields()
12485: cwRenderInspChecklist()
12504: cwRenderInspDamagesSummary()
12518: cwRenderInspPhotos()
12555: cwUpdateInspPhotoDamage()
12563: cwSyncVistoriaFromVehicle()
12580: cwImportSavedPhotos()
12596: cwUploadInspPhotos()
12636: cwAnalyzeInspWithAI()
12645: cwReadSnapshot()
12704: cwRenderClausesEditor()
12714: cwRebuildClauses()
12722: cwRenderPreview()
12777: cwTogglePreview()
12782: validateContractForEmission()
12799: openContractWizard()
12934: cwSyncSources()
12989: logContractHistory()
12998: persistContract()
13089: saveContractDraft()
13090: emitContract()
13092: ensureContractPdfBlob()
13103: downloadContractPdf()
13115: printContractPdf()
13128: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
13129: closeContractDetail()
13130: openContractDetail()
13203: saveContractSignatures()
13230: uploadSignedContractFile()
13252: terminateContractPrompt()
13267: clearDriverPathsIfMatching()
13277: cancelContractPrompt()
13293: deleteContractPrompt()
13347: inspectionTypeBadge()
13351: inspectionStatusBadge()
13355: inspectionPdfFileName()
13362: switchContractsSubtab()
13375: renderInspectionsTab()
13435: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
13436: runInspectionBatchAI()
13459: promptInspectionDamageConfirmation()
13537: processInspectionPhotosWithAI()
13593: analyzeSavedInspectionPhotos()
13609: renameInspectionPhoto()
13625: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13628: closeInspectionWizard()
13629: openInspectionWizard()
13693: iwCollectSavedPhotosFor()
13726: iwPopulateContractsAndBase()
13749: iwSyncHeaderAndLegal()
13761: iwOnTypeChange()
13767: iwOnVehicleChange()
13785: iwOnDriverChange()
13790: iwOnContractChange()
13797: iwImportSavedPhotos()
13808: iwUploadPhotos()
13861: iwResolveEntregaBaseline()
13882: iwRunAIOnList()
13908: iwAnalyzeWithAI()
13915: iwRenderPhotos()
13954: iwUpdatePhotoField()
13959: iwUpdatePhotoDamage()
13967: iwRemovePhoto()
13973: iwRenderDamagesSummary()
13988: iwRenderComparison()
14007: iwRenderChecklist()
14026: persistInspectionTerm()
14129: saveInspectionDraft()
14130: emitInspectionTerm()
14132: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
14133: blobToEmbeddableJpeg()
14163: embedBlobIntoPdf()
14176: generateInspectionPdfBytes()
14376: ensureInspectionPdfBlob()
14386: downloadInspectionPdf()
14398: printInspectionPdf()
14411: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
14412: closeInspectionDetail()
14413: openInspectionDetail()
14473: saveInspectionSignatures()
14499: uploadSignedInspectionFile()
14521: cancelInspectionPrompt()

## sw.js (62 linhas)

(sem itens)

## robo-whatsapp/nucleo.js (825 linhas)

28: mascarar()
31: numeroBR()
37: chaveTel()
44: empacotar()
54: credsValido()
59: abrirPacote()
73: abrirConteudo()
83: textoDe()
93: novoIdRobo()
94: ehDoRobo()
97: comRobo1()
98: comRobo()
105: numeroDoJid()
107: soBrasil()
111: separarPix()
118: criarRobo()
121: hora()
122: log()
132: pareado()
133: limparLocal()
136: motoraBruto()
152: motora()
158: avisarErroPareamento()
160: *conexão guardada no Supabase*
161: existeGuardada()
162: restaurar()
201: guardar()
229: agendarBackup()
235: *conexão com o WhatsApp*
236: agendarAbrir()
241: backoff()
246: falhaAoAbrir()
248: soltarSocket()
255: abrir()
284: aoMudar()
313: esquecerConexao()
319: aoCair()
335: reabrirQr()
360: *conectar pelo número*
361: verificarPareamento()
402: *quem pode receber (pedido do dono, 04/12/2026)*
406: listaPermitidos()
414: pode()
419: *fila de envio*
424: mandar()
440: conteudoDe()
448: mandarCodigoPix()
456: enviar()
475: enviarCopias()
499: marcarEnviada()
506: verReinicio()
517: sinalDeVida()
530: ciclo()
565: *mensagens recebidas (comprovante de motorista e resposta do dono)*
574: segDe()
577: conversaComigo()
584: guardarDono()
604: conferirDono()
611: aoReceber()
622: telefoneDe()
631: avisarArquivoSemNumero()
638: comRepeticao()
646: responder()
651: tratarRecebida()
710: *envios pedidos pelo dono (motorista cadastrado ou o próprio dono)*
711: destino()
720: ouvirDono()
732: entregarAtendimento()
742: avisarVivo()
748: cicloVivo()
755: receberArquivo()
774: *página do QR*
775: pagina()
789: *laços*
790: repetir()
797: iniciar()
809: encerrar()

## robo-whatsapp/robo.js (44 linhas)

31: sair()
38: hora()

## supabase/functions/_shared/origens.ts (19 linhas)

2: origensMotora()
8: protegerOrigem()

## supabase/functions/_shared/pix.ts (33 linhas)

3: camposPix()
16: pixConfere()

## supabase/functions/_shared/qr.ts (85 linhas)

15: controleQr()
16: rpc()
22: travar()
33: destravar()
36: pagamentosDe()
45: dono()
52: registrar()
62: limpar()

## supabase/functions/_shared/saldo.ts (138 linhas)

4: r2()
9: carregarAtraso()
14: atrasoDataBR()
19: atrasoPrazoUtil()
26: calcEncargosAtraso()
44: ehLinhaEncargo()
46: consultarSaldo()
57: calcularSaldo()

## supabase/functions/_shared/senha-vazada.ts (18 linhas)

4: senhaNaoVazada()

## supabase/functions/ar-aviso/index.ts (84 linhas)

11: json()
12: secret()
14: mandar()
32: ceuMetar()

## supabase/functions/ar-caes/index.ts (84 linhas)

11: json()
12: secret()
15: limpar()
17: configurar()
23: enviar()

## supabase/functions/ar-siri/index.ts (28 linhas)

6: texto()

## supabase/functions/liso-robo/gemini.ts (49 linhas)

6: modelosGemini()

## supabase/functions/liso-robo/index.ts (278 linhas)

12: serviceKey()
18: json()
21: secret()
25: sha256()
32: lerComIA()
49: resumo()
58: responder()
63: guardarPend()
125: acharParaRemover()
126: busca()
140: *áudio (pedido da Dara, 07/12/2026: igual ao robô do MOTORA)*
142: transcreve()
148: listaDeVozes()
158: pcmDeWav()
170: falaNvidia()
185: fala()
209: mp3()
218: saudar()
225: responderAudio()

## supabase/functions/motora-acesso/index.ts (85 linhas)

8: json()
9: invalido()
10: falha()
11: senhaValida()
14: atender()
35: checagem()
74: provarSenha()

## supabase/functions/motora-api-motorista/index.ts (244 linhas)

18: json()
21: erro()
22: negar()
23: brl()
24: reais()
30: dia()
31: data()
40: descricao()
49: imagemPix()
80: demoConfigurada()
82: moeda()
90: quando()
114: atender()
146: resposta()
205: aviso()

## supabase/functions/motora-asaas/index.ts (775 linhas)

26: serviceKey()
32: getAtrasoConfig()
33: saldoAbertoMotorista()
35: json()
37: brl()
38: r2()
40: secret()
45: asaas()
60: semCobranca()
64: gerarComTrava()
82: conferirAntes()
96: limparQrs()
112: avisar()
122: hojeBR()
123: proximoDia()
130: proximaParcela()
141: cauParcela()
150: ajusteVale()
153: tirarAjustes()
159: cobrarMotorista()
172: *valores (mesma regra do Novo Pix)*
202: *QR code Pix estático com o valor da semana (sem taxa até 100 Pix/mês)*
205: *atualiza o motorista (o banco cria o histórico e a data de pagamento sozinho)*
228: criarQrAsaasEUpload()
253: salvarQrParcialNoPerfil()
262: atualizarQrAtrasoMotorista()
263: qrAtraso()
298: cobrarTodos()
327: *pagamento recebido*
328: quemPagou()
362: pagamentoRecebido()
371: registrarPagamento()
428: atualizarPixRestante()
512: usuarioAuth()
521: ehMaster()
526: pixParcialMotorista()
532: gerarParcial()
592: autorizarParcial()
601: responderParcial()
640: pixDoLink()
663: conferirQrs()
678: pixDeTeste()
688: preparar()
689: limpa()
709: processar()
725: acao "pix_parcial"
728: acao "autorizar_parcial"
733: acao "pix_restante"
738: acao "pix_link"
739: acao "conferir_qrs"
740: acao "teste_pix"
741: acao "preparar"
744: acao "regenerar_saldo"
749: acao "atualizar_atraso"
760: acao "cobrar"

## supabase/functions/motora-assinatura/index.ts (542 linhas)

7: serviceKey()
27: json()
47: maskCpf()
53: inspectPdfSignatures()
77: makeToken()
84: resolveDoc()
92: publicDocSummary()
129: authUser()

## supabase/functions/motora-assistente/gemini.ts (49 linhas)

6: modelosGemini()

## supabase/functions/motora-assistente/index.ts (93 linhas)

7: serviceKey()
18: json()
20: secret()
24: ehMaster()
32: regrasDono()
38: s()
39: n()
52: instrucoes()

## supabase/functions/motora-backup/index.ts (99 linhas)

10: serviceKey()
16: json()
24: secret()
29: lerTabela()

## supabase/functions/motora-codigo/index.ts (113 linhas)

7: serviceKey()
13: json()
14: secret()
18: guarda()
22: gh()
27: shaArq()
28: textoEm()
29: b64()
33: aplica()
46: palavraCerta()

## supabase/functions/motora-dono/gemini.ts (49 linhas)

6: modelosGemini()

## supabase/functions/motora-dono/index.ts (508 linhas)

10: serviceKey()
16: json()
17: secret()
23: brl()
24: hoje()
25: diaBR()
26: fmtDia()
27: norm()
28: dataOk()
29: num()
30: veicTxt()
31: dig()
40: opcoes()
47: dados()
57: distribui()
67: soma()
70: formaPagar()
98: *as ferramentas: consultar_* respondem; propor_* devolvem {pedido} e nada é gravado aqui*
99: ferramenta()
102: carroDe()
103: umMotorista()
104: umCarro()
127: s()
169: pede()
236: mudaExtra()
241: falha()
242: executar()
280: s()
281: obj()
309: instrucoes()
326: lerDecisao()
328: aparar()
333: salvar()
336: atender()
399: *áudio: a IA ouve o dono e responde falando (sempre com modelos alternativos). A palavra secreta nunca vale por áudio*
400: transcreve()
406: listaDeVozes()
417: pcmDeWav()
429: falaNvidia()
444: fala()
468: mp3()

## supabase/functions/motora-lembretes/index.ts (319 linhas)

19: serviceKey()
25: json()
26: brl()
32: cauParcela()
41: ajusteVale()
44: tirarAjustes()
50: secret()
55: hojeBR()
56: diaBR()
57: proximoDia()
64: previsao()
78: formaAuto()
80: avisoDono()
105: avisoMotorista()
128: r2()
129: avisoAtraso()
156: **4) PIX AUTOMÁTICO DO MOTORA**
158: crc16()
163: campo()
164: txtPix()
165: codigoPix()
172: chaveNormal()
179: proximaParcela()
187: pixAutomatico()
194: *valores (mesma regra do Novo Pix e do Asaas)*
221: *atualiza o motorista (o banco cria o histórico e a data de pagamento sozinho)*
242: pixAutoTodos()
266: enviar()
275: lembrar()

## supabase/functions/motora-ler-veiculos/gemini.ts (49 linhas)

6: modelosGemini()

## supabase/functions/motora-ler-veiculos/index.ts (58 linhas)

6: serviceKey()
12: json()
13: secret()
35: aceita()
43: norm()

## supabase/functions/motora-link/index.ts (68 linhas)

10: resposta()
11: encerrado()
12: indisponivel()
14: operar()
20: lerPedido()
28: atender()

## supabase/functions/motora-login-as/index.ts (34 linhas)

5: json()
6: atender()

## supabase/functions/motora-push/gemini.ts (49 linhas)

6: modelosGemini()

## supabase/functions/motora-push/index.ts (463 linhas)

14: serviceKey()
25: json()
27: secret()
33: vapid()
47: copiaWhatsAppDono()
57: sendTo()
77: masterIds()
82: fmtDue()
86: fmtDia()
89: safeUrl()
91: **ÁREA IA (mensagens de WhatsApp)**
92: brl()
94: pixKey()
101: setting()
105: iaAtiva()
107: roboFuncionando()
113: baseMessage()
117: textoNovoPix()
124: regrasDono()
129: lerMensagem()
138: iaEscreve()
155: iaReescreveTodos()
169: motoristasDoAviso()
175: reciboDados()
211: gerarPdfRecibo()
216: limpa()
236: queueWhatsApp()
266: norm()
290: **fim da Área IA**
296: textoBoasVindas()
320: sendToDriver()
333: type "public_key"
342: type "sunday"
350: type "recibo_teste"
354: type "master_alert"
358: type "driver_alert"
370: type "test"
378: type "aprovar_msg"
389: type "todos_rascunho"
397: type "todos_enviar"
407: type "new_pix"
419: type "boas_vindas"
434: type "cobranca"

## supabase/functions/motora-qr-asaas/index.ts (28 linhas)

5: serviceKey()
11: json()

## supabase/functions/motora-robo/comandos.ts (64 linhas)

3: chaveFone()
11: lerComando()
16: norm()
20: escolher()
25: nomeNoInicio()
34: lista()
47: extensao()
59: decidirVez()

## supabase/functions/motora-robo/index.ts (273 linhas)

18: serviceKey()
24: json()
26: secret()
31: ehDono()
36: motoristaDoFone()
55: acao "permitidos"
66: acao "vez"
70: sinal()
78: acao "pendentes"
89: conta()
116: acao "freio"
126: acao "enviada"
132: acao "falhou"
144: *mensagens RECEBIDAS: só valem com o envio automático ligado*
147: *mensagem do dono: CONFIRMAR/RECUSAR de comprovante ou pedido para a IA (motora-dono)*
148: acao "atendimento"
163: acao "audio_dono"
169: acao "vivo"
173: acao "mensagem"
197: acao "comprovante_url"
216: acao "comprovante_salvar"
226: acao "comprovante_sem_numero"
231: acao "qr"
238: acao "parear_ver"
242: acao "parear_codigo"
249: acao "sessao_existe"
253: acao "sessao_enviar"
258: acao "sessao_baixar"
263: acao "sessao_apagar"

## supabase/functions/motora-sync/index.ts (573 linhas)

5: serviceKey()
17: json()
19: secret()
24: readFile()
33: drive()
42: stamp()
44: driverInfo()
50: syncDoc()
58: uploadReceipt()
66: syncPix()
78: syncExpense()
91: *DOCUMENTOS DO VEÍCULO, VISTORIA E TERMOS (envio automático ao Drive)*
92: vehicleInfo()
98: syncVehicleDoc()
105: syncInspection()
113: escHtml()
114: syncTerms()
129: *fim*
131: *E-MAIL: a IA escreve, o dono confere no app e confirma o envio*
132: regrasDono()
137: emailDraft()
155: sendEmail()
163: *fim do e-mail*
165: **LEITURA DE DOCUMENTOS E VISTORIA COM IA (Gemini)**
168: modelosGemini()
184: callGemini()
238: expensePrompt()
246: earningPrompt()
258: callGeminiDriver()
260: aiReadFiles()
273: aiAnalyzeInspection()
314: driverWelcome()
329: *CONFERÊNCIA DE COMPROVANTE COM IA*
336: geminiOnFiles()
346: nameWords()
350: brl()
351: dBR()
353: pushAlert()
362: notifyMasters()
363: notifyDriver()
365: verifyReceipt()
372: save()
421: checkDriverCnh()
436: dig()
457: driverCnhCheck()
467: dig()
492: aiRead()
514: type "doc"
515: type "receipt"
516: type "pix"
517: type "expense"
518: type "vehicle_doc"
519: type "inspection"
520: type "terms"
521: type "verify_receipt"
522: type "driver_cnh"
531: type "driver_cnh_check"
534: type "ai_read"
535: type "verify_receipt"
536: type "ai_read_files"
541: type "ai_analyze_inspection"
546: type "driver_welcome"
547: type "email_draft"
548: type "send_email"
550: type "drive_ping"
551: type "drive_resync"

## SQL aplicado no Supabase (supabase/*.sql)

- supabase/2026-11-01-novidades.sql: MOTORA — novidades de 01/11/2026 (APLICADO em 02/11/2026)
- supabase/2026-11-02-asaas-config.sql: MOTORA — 02/11/2026 (APLICADO em 02/11/2026)
- supabase/2026-11-02-periodo-cobranca.sql: MOTORA — período, vencimento e correção de recibo por cobrança (02/11/2026)
- supabase/2026-11-03-atendimento.sql: Atendimento de número desconhecido pelo robô (só o robô usa, pela função motora-robo)
- supabase/2026-11-03-atraso.sql: MOTORA — 03/11/2026 (APLICADO)
- supabase/2026-11-03-checa-robo.sql: Checagem do robô a cada 30 s: avisa o dono uma vez quando para e outra quando volta
- supabase/2026-11-03-devolucao-aprovar.sql: Depois do botão de devolução, nenhuma mensagem sai para o motorista sem a aprovação do dono
- supabase/2026-11-03-dono-assistente.sql: Conversa do dono com a IA pelo WhatsApp e o pedido que espera o SIM. Só as funções do servidor leem e gravam.
- supabase/2026-11-03-ia-codigo.sql: Palavra secreta e chave do GitHub da IA do dono: só o master grava; ninguém lê pelo app. A palavra fica só como resumo (hash).
- supabase/2026-11-03-ia-ganhos-app.sql: A IA do WhatsApp (motora-dono) grava ganhos e despesas de aplicativo depois do SIM do dono
- supabase/2026-11-03-lembretes.sql: MOTORA — 03/11/2026 (APLICADO em 03/11/2026)
- supabase/2026-11-03-whatsapp-dono.sql: WhatsApp do dono: avisos do master no número dele e confirmação de comprovante por resposta.
- supabase/2026-11-04-ar-avisos-grafico.sql: Ar-condicionado: histórico do quarto (gráfico) e avisos no celular. Só mexe na área "ar".
- supabase/2026-11-04-ar-condicionado.sql: Ar-condicionado (Gree ESP32): área isolada "ar" no projeto motora. Não toca nas tabelas do MOTORA.
- supabase/2026-11-04-conversa-antiga.sql: Conversa que já existia (04/11/2026, já aplicado): número que não é motorista e já conversava com a locadora
- supabase/2026-11-04-pix-automatico.sql: Pix automático do MOTORA e lembrete do meio-dia (já aplicado em 04/11/2026)
- supabase/2026-11-10-qr-asaas-whatsapp.sql: Mensagem de Pix de motorista no Asaas leva a imagem do QR code criada pelo Asaas (10/11/2026). Já aplicado no banco.
- supabase/2026-11-10-remove-picpay.sql: PicPay retirado do MOTORA (10/11/2026). Já aplicado no banco.
- supabase/2026-11-10-seguranca.sql: Segurança (10/11/2026). Já aplicado no banco.
- supabase/2026-11-12-atraso-juros-asaas.sql: MOTORA — 12/11/2026: Juros e multa por inadimplência alinhados ao Asaas (10% multa + 2% ao mês pro rata die, QR estático sem tarifa)
- supabase/2026-11-12-caucao-valor-contrato.sql: Inclui o valor pago de caução no encerramento de contrato e na mensagem ao motorista
- supabase/2026-11-12-contrato-caucao-arquivo.sql: Contagem de 30 dias da caução após encerramento do contrato + "Caução pago" e arquivamento da ficha
- supabase/2026-11-12-contrato-parcial-financeiro.sql: MOTORA: vincula histórico de Pix ao veículo, adiciona encerramento de contrato e atualização segura de QR parcial (Asaas)
- supabase/2026-11-12-modulo-contratos.sql: Módulo de Contratos de Locação (12/11/2026)
- supabase/2026-11-12-modulo-vistorias.sql: Módulo Unificado de Vistorias Veiculares e Devolução com IA (12/11/2026)
- supabase/2026-11-13-govbr-assinaturas.sql: Fluxo oficial de assinaturas eletrônicas via Portal GOV.BR (assinador.iti.br)
- supabase/2026-11-14-ar-acorda.sql: Nossa casinha (14/11/2026, placa versão 9): comando na hora. Cada comando novo em ar.cmd manda um "cutucão" pelo
- supabase/2026-11-14-ar-aviso.sql: Nossa casinha: notificação ao dono quando o ar liga ou desliga sem ele ter pedido (14/11/2026).
- supabase/2026-11-14-ar-evento.sql: Nossa casinha (14/11/2026): o bloco do ar mostra quem ligou/desligou e a que horas ("Desligado pelo automático às 18:20").
- supabase/2026-11-14-ar-historico.sql: Nossa casinha (14/11/2026): histórico para "Uso do ar" (horas ligado por dia), "24 h" (temperatura a cada 5 min com o
- supabase/2026-11-14-ar-push.sql: Nossa casinha: avisos no celular pelo próprio app (14/11/2026). Antes os avisos do ar iam como "master_alert" do
- supabase/2026-11-14-ar-siri.sql: Siri do "Nossa casinha": atalho do iPhone manda a frase para a função ar-siri, que usa uma chave só do dono.
- supabase/2026-11-14-ar-temp-dia.sql: Nossa casinha: máxima e mínima do quarto por dia (14/11/2026), para o gráfico "Temperatura máxima · últimos 7 dias".
- supabase/2026-11-15-ar-caes.sql: Nossa casinha: avisos de fome e sede dos cachorros Elvis, Belinha e Maya (15/11/2026).
- supabase/2026-11-15-ar-fora-real.sql: Nossa casinha: temperatura de lá fora MEDIDA, não prevista (15/11/2026, pedido do dono).
- supabase/2026-11-15-ar-janela.sql: Nossa casinha: lá fora mais frio = abrir a janela (15/11/2026, pedido do dono; placa versão 20).
- supabase/2026-11-23-ar-claudinho.sql: Nossa casinha (23/11/2026): comandos diretos (texto e áudio) do app para o Claudinho (J7) pela nuvem.
- supabase/2026-11-25-atraso-madrugada.sql: PIX DE ATRASO LOGO DEPOIS DA MEIA-NOITE (25/11/2026; já aplicado no Supabase)
- supabase/2026-11-25-aviso-devolucao.sql: AVISO DE DEVOLUÇÃO PELO MOTORISTA (25/11/2026, pedido do dono). Já aplicado no Supabase.
- supabase/2026-11-25-mudar-dia-pagamento.sql: MUDAR DIA DO PAGAMENTO e levar junto a cobrança em aberto (25/11/2026, pedido do dono; caso da Argelia)
- supabase/2026-11-25-remover-whatsapp-api.sql: REMOVER O WHATSAPP OFICIAL (API da Meta) (25/11/2026, pedido do dono: "remova tudo sobre a api da meta").
- supabase/2026-11-25-tirar-encargos.sql: TIRAR MULTA E JUROS PELO APP (25/11/2026, pedido do dono; antes foi feito à mão para o Soyer). Já aplicado no Supabase.
- supabase/2026-11-25-whatsapp-locadora.sql: WHATSAPP DA LOCADORA (25/11/2026, pedido do dono). Já aplicado no Supabase.
- supabase/2026-12-04-segura-hoje.sql: Pedido do dono (04/12/2026), JÁ APLICADO: hoje, motorista que já recebeu mensagem não recebe outra.
- supabase/2026-12-05-lembrete-12h-app-19h-whatsapp.sql: Pedido do dono (05/12/2026): no dia do pagamento, 12h = só notificação do app; 19h = só WhatsApp, começando com "LEMBRETE".
- supabase/2026-12-07-liso.sql: LISO (07/12/2026, pedido da Dara): ganhos e despesas de aplicativo do Cassio, separados do MOTORA.
- supabase/2026-12-11-claudinho-memoria-versao.sql: Migration segura, não-destrutiva e reversível para versionamento e exclusão sincronizada
- supabase/2026-12-16-api-motorista.sql: Muse pessoal: a chave em texto só sai na resposta de geração.
- supabase/2026-12-16-auditoria-financeiro.sql: Só novos eventos acionam o cálculo. Não há baixa retroativa.
- supabase/2026-12-16-pix-restante.sql: Webhooks RECEIVED e CONFIRMED podem chegar juntos. Encargos e recibo
- supabase/2026-12-17-validade-api-motorista.sql: Validade de 90 dias para chaves de motorista, inclusive as atuais a partir da migração.
- supabase/2026-12-23-muse-motorista.sql: Muse próprio do motorista, restrito ao piloto e à senha pessoal.
- supabase/2026-12-23-primeiro-acesso.sql: Primeiro acesso de novos motoristas e recuperação de senha. Não altera contas existentes.
- supabase/2026-12-23-remover-claudinho.sql: Remoção exclusiva de Claudinho, sem remover integração do ar ou seus dados.
- supabase/2026-12-25-link-parcial-ativar.sql: Ativar só depois de confirmar página e função. Sem disparo retroativo.
- supabase/2026-12-25-link-parcial.sql: Uma credencial por cobrança. Somente a função de servidor pode consultar o resumo.
- supabase/2026-12-25-seguranca-qrs-ativar.sql: Ligar só depois de publicar motora-asaas e motora-link novas.
- supabase/2026-12-25-seguranca-qrs-voltar.sql: VOLTAR ATRÁS (só se for preciso). Estado anterior registrado em 25/12/2026, commit c6512d7:
- supabase/2026-12-25-seguranca-qrs.sql: SEGURANÇA DO PIX PARCIAL (25/12/2026). Não altera valores, cobranças, recibos nem contratos.
- supabase/2026-12-28-link-parcial-fila.sql: Remove o bloqueio vencido de 04/12 que impedia o envio do link de Pix parcial.
- supabase/2026-12-28-link-parcial-foto.sql: Foto de perfil do titular. O cliente não escolhe o motorista nem o arquivo.
