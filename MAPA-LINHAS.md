# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 29/12/2026, 22:41:55. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14689 linhas)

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
283: <!-- Card do Veículo Vinculado -->
299: <!-- Renderizado via JS: Status "Em dia" ou "Em atraso" -->
318: <!-- Botão "Instalar app" (só aparece em celular Android, fora do próprio app) -->
323: <!-- Aviso: nova versão do app Android -->
326: <!-- Aviso vermelho: notificações desligadas -->
329: <!-- Aviso vermelho: CNH vencida (com botão para enviar a nova) -->
333: <!-- Aviso de Pix / pagamento pendente -->
336: <!-- Navegação de Abas -->
354: <!-- Conteúdo das Abas Motorista -->
357: <!-- Aba CRLV-e -->
358: #tabDrvCrlv
363: <!-- Renderizado dinamicamente -->
367: <!-- Aba Contrato -->
368: #tabDrvContract
378: <!-- Renderizado dinamicamente -->
382: <!-- Aba Vistoria -->
383: #tabDrvInspection
390: <!-- Aba Pagamento -->
391: #tabDrvPayment
404: <!-- Caução e multas do motorista -->
406: <!-- Valor e descrição da cobrança -->
416: <!-- Seção Pix -->
430: <!-- QR Code Renderizado aqui -->
466: <!-- Seção Upload de Comprovante -->
483: <!-- Lista de comprovantes -->
488: <!-- Recibos quando o contrato está encerrado -->
495: <!-- Folha do Pix do Asaas (aparece na tela inicial do motorista quando o Pix foi criado) -->
511: <!-- PAINEL MASTER (ADMINISTRAÇÃO) -->
512: #secMasterPanel
552: <!-- Aviso: falta criar a tabela dos termos no banco -->
555: <!-- SUB-ABA: GESTÃO DE VEÍCULOS -->
557: <!-- Lista de Veículos -->
573: <!-- Renderizado via JS -->
580: <!-- Form de Adicionar Veículo -->
627: <!-- SUB-ABA: CONTRATOS DE LOCAÇÃO E VISTORIAS -->
727: <!-- SUB-ABA: GESTÃO DE MOTORISTAS -->
733: <!-- Lista de Motoristas (sem moldura: os cartões já são a moldura) -->
738: <!-- Cartões dos motoristas: renderizados em renderMasterPanel (cartão curto + "Mais ações") -->
743: <!-- Fichas Arquivadas (após marcar caução pago) -->
752: <!-- Form de Adicionar Motorista -->
847: <!-- Barra de baixo do dono (só no design novo) -->
858: <!-- MODAL PRIMEIRO LOGIN -->
859: #modalFirstLogin
893: <!-- MODAL OBRIGATÓRIO: ATIVAR NOTIFICAÇÕES (MOTORISTA) -->
894: #modalNotif
907: <!-- MODAL VISTORIA (MASTER) -->
908: #modalInspection
921: <!-- MODAL CONFIGURAÇÕES (MASTER) -->
922: #modalSettings
1062: <!-- MODAL TEMAS -->
1063: #modalThemes
1074: <!-- MODAL DADOS DE ACESSO DO MOTORISTA NOVO -->
1075: #modalCreds
1090: <!-- JANELA DE CONFIRMAÇÃO DO APP (substitui confirm/prompt do navegador; ver uiDialogo) -->
1105: <!-- MODAL FICHA DO MOTORISTA (MASTER) -->
1106: #modalDriverFile
1148: <!-- CONTRATO DE LOCAÇÃO (rental_contracts + ações) -->
1152: <!-- ENCERRAMENTO DE CONTRATO (profiles.pix_extra.contrato_encerrado) -->
1181: <!-- CAUÇÃO do motorista (guardada em profiles.pix_extra.caucao) -->
1196: <!-- MULTAS E OUTRAS DESPESAS a pagar pelo motorista (profiles.pix_extra.multas) -->
1265: <!-- MODAL CONTROLE FINANCEIRO (MASTER) -->
1266: <!-- RECIBO DE PAGAMENTO (MASTER -> motorista pelo WhatsApp) -->
1267: #modalRecibo
1286: <!-- ÁREA DO PIX (MASTER): escolhe o motorista e envia, edita ou exclui o Pix -->
1287: #modalPixArea
1303: <!-- ÁREA IA (MASTER): mensagens de WhatsApp prontas para cada aviso enviado ao motorista -->
1304: #modalIA
1386: <!-- MEUS RECIBOS (motorista): todos os recibos pagos, cada um em PDF -->
1387: <!-- TROCAR MINHA SENHA (motorista e dono) -->
1388: #modalEditVeh
1425: #modalSenha
1448: #modalAvisoDev
1474: #modalMeusRecibos
1492: <!-- E-MAIL: a IA escreve, o dono confere e só então envia (sai pela conta Google do dono) -->
1493: #modalEmail
1513: <!-- RELATÓRIO DO FINANCEIRO (segue o período e os filtros escolhidos) -->
1514: #modalReport
1529: #modalFinCardDetail
1542: #modalFinance
1576: <!-- FILTROS -->
1626: <!-- DESPESAS DO APLICATIVO (gasolina, alimentação...) -->
1646: <!-- MODAL DESPESAS DO VEÍCULO (MASTER) -->
1647: #modalExpenses
1682: <!-- MODAL NOVO PIX -->
1683: #modalNewPix
1735: <!-- VALORES DA COBRANÇA: aluguel do carro (automático) + acréscimo − desconto -->
1793: <!-- CORRIGIR RECIBO: muda só o texto e o período; valor e comprovante não mudam -->
1794: #modalCorrigirRecibo
1808: <!-- MODAL WIZARD DE CONTRATO DE LOCAÇÃO -->
1809: #modalContractWizard
1825: <!-- Seleção Motorista & Veículo -->
1837: <!-- Locador -->
1858: <!-- Locatário -->
1879: <!-- Veículo -->
1902: <!-- Configuração Comercial -->
1978: <!-- Anexo I: Termo de Vistoria e Entrega Integrado -->
2046: <!-- Cláusulas editáveis -->
2058: <!-- Prévia -->
2072: <!-- MODAL DETALHE, ASSINATURAS E HISTÓRICO DO CONTRATO -->
2073: #modalContractDetail
2086: <!-- MODAL GERADOR DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO) -->
2087: #modalInspectionTerm
2148: <!-- Fotos da vistoria (lote + reuso + análise IA + confirmação obrigatória de avarias) -->
2171: <!-- Resumo de Avarias Confirmadas + Checklist Bilateral + Ressalvas -->
2211: <!-- MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA -->
2212: #modalInspectionTermDetail
2225: <!-- MODAL CONFIRMAÇÃO DE DANO DETECTADO PELA IA (OBRIGATÓRIO ANTES DE NOMEAR) -->
2226: #modalInspDamageConfirm
2241: <!-- MODAL VISUALIZADOR DE DOCUMENTOS/COMPROVANTES -->
2242: #modalDocViewer
2250: #modalDocBody
2251: <!-- Conteúdo pré-visualizado -->
2257: #modalTerms
2271: <!-- NOTIFICAÇÕES TOAST -->
2288: lsGet()
2289: lsSet()
2290: lsDel()
2313: demoLoginRole()
2317: demoId()
2318: demoSave()
2319: demoSaved()
2321: *datas no horário de Brasília*
2322: demoLocal()
2323: demoParts()
2324: demoDay()
2325: demoNextDue()
2330: *dados fictícios (4 meses)*
2331: demoBuild()
2577: *documentos fictícios (imagem gerada na hora)*
2578: *documentos e fotos fictícios (desenhados na hora; campos com AAAA/0000 e tarja "NÃO É REAL")*
2579: demoDocBlob()
2657: *"banco de dados" na memória, com a mesma forma de uso do Supabase*
2658: demoQuery()
2681: out()
2687: run()
2728: demoOnUpdate()
2738: demoOnInsert()
2885: demoClient()
3088: demoStart()
3096: demoStop()
3102: abrirDemo()
3110: trocarDemo()
3115: demoBanner()
3128: estadoInicial()
3136: restaurarTela()
3140: limparPixMotorista()
3148: limparPainelMotorista()
3160: limparConta()
3176: toEmail()
3180: showLogin()
3184: esc()
3189: toBRTInput()
3202: parseBRTInputToIso()
3211: dataHoraBR()
3225: uiDialogo()
3273: uiConfirm()
3282: uiPrompt()
3288: friendlyError()
3298: unwrapInvokeResult()
3318: devicePrefs()
3321: saveDevicePrefs()
3324: docRef()
3325: viewDocIdx()
3327: setBusy()
3370: **TEMAS**
3379: currentTheme()
3384: applyTheme()
3385: openThemes()
3395: pickTheme()
3401: toggleDarkMode()
3403: **DESIGN NOVO / ANTIGO (escolhido pelo dono; o dos motoristas fica no banco e vale para todos)**
3405: loadDesignCfg()
3412: applyDesign()
3429: markMasterNav()
3436: fillDesignCfg()
3441: saveDesign()
3455: showToast()
3464: **TROCAR MINHA SENHA (o motorista troca a senha padrão por uma só dele)**
3465: senhaErro()
3466: abrirSenha()
3475: salvarIaCodigo()
3485: fecharSenha()
3486: salvarSenha()
3509: loginUserInput()
3514: loginErro()
3518: verSenha()
3528: acessoEl()
3529: acessoErro()
3530: abrirAcesso()
3551: fecharAcesso()
3556: acessoUsarCodigo()
3560: acessoCancelar()
3570: chamarAcesso()
3578: salvarAcesso()
3610: verificarTrocaAcesso()
3624: handleLogin()
3681: logout()
3697: saveFirstLoginPreferences()
3720: carregarDados()
3752: aplicarDados()
3793: loadAndRender()
3841: autoRefresh()
3883: markUpdated()
3888: reload()
3893: renderApp()
3956: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3959: masterBack()
3969: viewAsDriver()
3997: exitViewAs()
4018: viewOnly()
4019: renderViewAsBanner()
4029: showSection()
4039: withBtn()
4047: toggleDriverStatus()
4056: isOnline()
4058: updateStatusToggleUI()
4071: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
4080: checkApkUpdate()
4095: updateInstallApkButton()
4118: drvMuseEl()
4119: drvMuseId()
4120: drvMuseLimparChave()
4121: drvMuseOcultarChave()
4126: drvMuseReset()
4127: drvMuseStatus()
4128: drvMuseAlterar()
4129: drvMuseCopiar()
4132: fotoDaFrota()
4144: imagemDaFrota()
4149: capaDaFrota()
4167: renderDriverPanel()
4480: switchDriverTab()
4496: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4499: parsePixKey()
4503: normalizePixKey()
4511: pixKeyLooksOk()
4519: togglePixKeyFields()
4525: updatePixKeyPlaceholder()
4536: folhaPixAsaas()
4555: fecharFolhaPix()
4556: copiarFolhaPix()
4562: copyPixKey()
4569: copyPixCode()
4581: receiptBadge()
4591: receiptMasterBox()
4618: receiptAction()
4625: confirmReceipt()
4643: rejectReceipt()
4655: recheckReceipt()
4664: uploadReceipt()
4687: switchMasterTab()
4706: maskPhone()
4715: waLink()
4720: allVeh()
4721: allDrv()
4722: chargeVehicleId()
4734: enviarPedidoParcialAsaas()
4755: pedirPixParcial()
4765: restaurarPixTotal()
4770: responderPixParcial()
4794: contrato30Info()
4824: encerrarContrato()
4841: encerrarContratoPrompt()
4854: reativarContrato()
4878: marcarCaucaoPagoArquivar()
4899: desarquivarFicha()
4917: deliveryInspectionHtml()
4956: uploadDeliveryPhotos()
4983: delDeliveryPhoto()
5001: addCauDesconto()
5026: puxarMultaCaucao()
5047: delCauDesconto()
5069: dfCauDescontosHtml()
5102: dfContratoRender()
5146: encerrarContratoConfirmFicha()
5153: renderMasterPanel()
5320: renderArchivedDrivers()
5365: handleAddVehicle()
5405: deleteVehicle()
5406: cancelDeleteVehicle()
5408: confirmDeleteVehicle()
5432: abrirEditarVeiculo()
5454: evReadStoredCrlv()
5479: evReadChosenCrlv()
5495: fecharEditarVeiculo()
5496: salvarEditarVeiculo()
5533: drvCauMostra()
5540: drvCauLer()
5548: handleAddDriver()
5626: marcarSituacao()
5636: updateDriverPaymentStatus()
5647: cobrancaAberta()
5651: proximoDiaISO()
5652: mudarDiaPagamento()
5665: tirarEncargos()
5686: aplicarDiaPagamento()
5716: deleteDriver()
5717: cancelDeleteDriver()
5719: confirmDeleteDriver()
5741: isImageFile()
5743: prepareFile()
5765: uploadFile()
5776: fileUrl()
5787: downloadName()
5791: renderFilePreview()
5811: renderPdfToCanvas()
5838: viewDoc()
5859: **DINHEIRO**
5860: parseMoney()
5869: fmtCentavos()
5873: mascaraCentavos()
5890: iniciarMascaras()
5894: fmtMoney()
5895: fmtDate()
5896: todayISO()
5898: **CONFIGURAÇÕES (Gemini e Google Drive)**
5900: loadConfigStatus()
5905: paintConfig()
5910: fillOwnerVehicleSelect()
5916: saveOwnerVehicle()
5938: locadorMerged()
5951: getLocadoresList()
5971: locadorForVehicle()
5980: fillLocadorSettings()
6000: cfgOnLocadorChange()
6001: upsertLocadorInList()
6031: deleteLocadorSetting()
6047: saveLocadorSettings()
6075: openSettings()
6092: fillWhatsLocadora()
6100: salvarWhatsLocadora()
6111: closeSettings()
6112: saveConfig()
6122: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
6123: renderAsaasDrivers()
6150: toggleDriverAsaas()
6182: getAtrasoCfg()
6186: fillAtrasoCfg()
6193: saveAtrasoCfg()
6212: atrasoDataBR()
6217: atrasoPrazoUtil()
6224: calcEncargosAtraso()
6245: ehLinhaEncargo()
6246: calcAtrasoMotorista()
6294: atualizarPixAtraso()
6307: loadAsaasInfo()
6321: saveAsaas()
6329: testarAsaas()
6336: copiarAsaas()
6340: testDrive()
6347: resyncDrive()
6355: **FICHA DO MOTORISTA**
6360: museEl()
6361: limparMuse()
6369: statusMuse()
6388: alterarMuse()
6412: copiarMuse()
6426: limparCodigoSenha()
6430: gerarCodigoSenha()
6445: copiarCodigoSenha()
6451: openDriverFile()
6490: closeDriverFile()
6492: saveDriverFile()
6559: aiFillDriver()
6598: **CONTROLE FINANCEIRO**
6599: finRange()
6616: dayBR()
6617: inRange()
6619: onFinPeriodChange()
6625: fillFinFilters()
6633: clearFinFilters()
6637: updateFinFilterCount()
6646: openFinance()
6652: switchFinTab()
6663: finCardBtn()
6671: closeFinCardDetail()
6672: closeFinance()
6674: collectRentFinData()
6728: **METAS (02/12/2026, pedido da Dara)**
6732: metaBarra()
6736: metaSituacao()
6741: metaApp()
6772: metaAluguel()
6817: metaProjApp()
6826: metaProjAlu()
6837: metaLinha()
6840: abrirMetaDetalhe()
6912: fecharMetaDetalhe()
6913: renderMetas()
6918: renderFinance()
6977: openFinCardDetail()
7184: openFinExtrato()
7279: renderFinExtratoView()
7360: openFinExtratoReport()
7377: renderFinGrafico()
7397: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
7399: okEmail()
7401: openEmailCompose()
7422: closeEmailCompose()
7423: sendEmailCompose()
7438: emailRecibo()
7443: emailIA()
7451: **RELATÓRIO DO FINANCEIRO**
7453: finFiltersText()
7458: finPeriodText()
7465: buildReportHtml()
7487: openFinReport()
7497: closeFinReport()
7498: printFinReport()
7502: shareFinReport()
7512: emailFinReport()
7518: **DESPESAS DO VEÍCULO**
7520: openExpenses()
7532: closeExpenses()
7533: fillExpenseTypes()
7538: createExpenseType()
7553: aiReadExpense()
7585: renderExpenses()
7607: saveExpense()
7634: deleteExpense()
7663: inspSlotLabel()
7666: normalizeInspDbSlot()
7669: photoDamageBadge()
7678: buildVehicleInspectionReport()
7715: copyVehicleInspectionText()
7723: photoCard()
7765: inspectionHtml()
7845: hydrateImages()
7851: openInspection()
7859: closeInspection()
7863: renderInspectionModal()
7870: uploadInspection()
7927: deleteInspectionPhoto()
7947: fmtDue()
7953: nextDueLocal()
7964: openNewPix()
7994: **CAUÇÃO DO MOTORISTA**
7995: cauOf()
7996: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7997: devOf()
7998: devCobrancas()
8000: devPrevisao()
8008: dfDevRender()
8035: dfDevIr()
8036: dfDevSalvar()
8041: dfDevAvisar()
8047: dfDevDesfazer()
8051: dfDevReceber()
8060: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
8064: cauPlano()
8072: cauParcela()
8079: cauParcelasTexto()
8083: cauNext()
8090: dfCauFill()
8100: dfCauCalc()
8128: dfCauRead()
8141: expTypeName()
8145: driverFinVehicleId()
8157: cauEntradaItem()
8171: cauPagoDespesaItem()
8186: **CAUÇÃO: quanto já foi pago**
8188: cauStatus()
8198: obsResumoHtml()
8199: cauResumoHtml()
8204: **MULTAS E OUTRAS DESPESAS**
8205: multasOf()
8207: multaPagaAuto()
8212: multasAbertas()
8213: multasPendentes()
8214: multasResumoHtml()
8222: cobOf()
8223: dfCobFill()
8229: dfCobRead()
8232: dfCobInfo()
8242: cobResumoHtml()
8246: ajustesOf()
8250: ajusteVale()
8251: isoDia()
8253: vencProxima()
8254: previsaoProxima()
8268: previsaoHtml()
8272: dfAjRender()
8278: addAjuste()
8287: delAjuste()
8292: abrirAjustes()
8293: renderProxCobrancas()
8299: savePixExtra()
8307: dfMultFill()
8315: fdPaga()
8316: dfMultRender()
8325: toggleMultas()
8332: addMulta()
8342: delMulta()
8350: multaPaga()
8359: renderDriverExtras()
8387: mondayAfter()
8395: renderDriverProfileExtras()
8461: semanaDoPix()
8467: **MEUS RECIBOS (área do motorista)**
8469: meusRecibosLista()
8473: reciboRowHtml()
8481: renderEncerradoRecibos()
8486: openMeuReciboDireto()
8490: abrirAvisoDev()
8496: fecharAvisoDev()
8497: avisoDevTexto()
8504: enviarAvisoDev()
8524: openMeusRecibos()
8532: closeMeusRecibos()
8533: reciboPdfHtml()
8544: verMeuRecibo()
8551: voltarMeusRecibos()
8552: pdfMeuRecibo()
8556: shareMeuRecibo()
8565: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
8566: editVehicleRent()
8583: nextParcel()
8589: fillNewPixValues()
8625: newPixParts()
8656: **PERÍODO E VENCIMENTO DA COBRANÇA**
8657: dataISO()
8658: dataDe()
8659: dataMais()
8660: dataBR()
8661: diasEntre()
8662: isoSP()
8663: pixPeriodo()
8670: pixDesc()
8671: pixDiasPeriodo()
8676: marcarAjustesPorVenc()
8681: pixDatasNovo()
8690: pixDatasMudou()
8701: pixAluguelProporcional()
8709: pixPeriodoInfo()
8722: pixAddLinha()
8729: pixLinhas()
8731: descSoma()
8741: calcNewPix()
8750: **RECIBO DE PAGAMENTO**
8754: receiptValue()
8755: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8756: atrasoDados()
8760: cobrarAtraso()
8777: allocatePix()
8810: seloPagamento()
8816: reciboData()
8839: fmtDateTimeBR()
8840: reciboTexto()
8891: openRecibo()
8908: closeRecibo()
8909: **CORRIGIR RECIBO**
8911: corrigirLinhaHtml()
8921: openCorrigirRecibo()
8944: closeCorrigirRecibo()
8945: corrigirLer()
8951: corrigirSoma()
8958: salvarCorrigirRecibo()
8975: copyRecibo()
8980: reciboCanvas()
8997: reciboPdfBlob()
9015: shareReciboPdf()
9031: rotularTabelas()
9049: areaAberta()
9050: markAreas()
9060: closeAreas()
9064: toggleArea()
9072: dobraSalva()
9073: setDobra()
9078: toggleDobra()
9085: dobraTopo()
9092: renderMasterResumo()
9106: renderMasterTopo()
9128: loadIA()
9150: updateIABadge()
9155: loadIASetting()
9161: paintIASwitch()
9167: toggleIA()
9174: loadRobo()
9183: iaPrepararQr()
9188: copiarCodigoRobo()
9208: paintRobo()
9237: pedirCodigoRobo()
9246: toggleRobo()
9261: iaTodosGerar()
9279: iaTodosCancelar()
9283: iaTodosConfirmar()
9297: loadIARules()
9302: iaAbrirPdf()
9308: renderIARules()
9312: saveIARules()
9317: addIARule()
9322: delIARule()
9326: openIA()
9341: closeIA()
9342: iaShow()
9343: iaPhone()
9348: renderIA()
9390: iaAprovar()
9399: iaPhone2()
9400: iaSend()
9431: iaMark()
9442: iaDelete()
9453: openPixArea()
9462: closePixArea()
9463: renderPixArea()
9504: irParaMotorista()
9515: openEditPix()
9553: deletePix()
9565: closeNewPix()
9567: saveNewPix()
9658: pushSupported()
9659: isIOS()
9660: isStandalone()
9661: b64ToBytes()
9667: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9672: notifStatus()
9680: stepsList()
9684: notifHelpHtml()
9718: renderNotifModal()
9730: checkDriverNotifications()
9763: activateFromModal()
9776: refreshNotifButton()
9795: subscribePush()
9810: enableNotifications()
9830: closeDocViewer()
9838: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9850: allFeaturesOn()
9851: feat()
9852: loadDriverFeatures()
9863: saveDriverFeatures()
9868: drawFeatureToggles()
9887: setAllFeatures()
9898: applyDriverFeatures()
9914: **PIX: conferência do código e QR code desenhado no aparelho**
9915: crc16()
9923: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9925: pixTxt()
9926: pixCampo()
9927: pixGerarCodigo()
9937: pixAutoLigado()
9938: pixAutoMudou()
9943: gerarPixAuto()
9959: pixRecebedorCarregar()
9970: pixRecebedorGuardar()
9977: pixValid()
9983: renderPixQr()
9993: previewNewPixQr()
10003: **FOTO DO MOTORISTA (recortada da CNH)**
10004: photoPath()
10005: fileToCanvas()
10024: cropPhoto()
10038: savePhoto()
10043: photoBoxFrom()
10049: fillAvatar()
10060: fillAvatars()
10073: storedFile()
10080: photoFromCnh()
10092: **FOTO DO PERFIL ACOMPANHA A CNH**
10095: cnhStamp()
10096: photoFiles()
10104: avatarPath()
10109: syncCnhPhotos()
10133: pickImage()
10136: changeDriverPhoto()
10152: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
10154: uploadTmp()
10161: clearTmp()
10166: aiReadFiles()
10172: okDateISO()
10174: noAccents()
10176: makeUsername()
10185: titleCase()
10186: syncNewDriverAccess()
10192: setNewDriverPhoto()
10197: pickNewDriverPhoto()
10201: resetNewDriverForm()
10209: newDriverDocChosen()
10243: anoCrlv()
10247: formatVehicleBrand()
10252: inferVehicleBrand()
10261: normalizeCrlvFields()
10280: applyCrlvFields()
10293: aiReadCrlv()
10307: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
10308: sendWelcomeEmail()
10314: showCredentials()
10325: demoAssistente()
10344: **PERGUNTAR À IA (ÁREA IA, só o master)**
10348: iaChatReset()
10349: iaNorm()
10350: iaAcha()
10356: iaVeicTxt()
10357: iaCamposVeic()
10358: iaDataOk()
10359: iaOpcoes()
10360: iaTodosMotoristas()
10364: iaFerramenta()
10459: renderIAChat()
10476: iaChatDica()
10477: iaChatEnviar()
10512: iaChatNota()
10513: iaCancelarCartao()
10514: iaConfirmarCartao()
10559: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
10560: syncAppFinState()
10569: renderAppEarnings()
10651: saveAppEarning()
10678: workDayISO()
10679: paintDayOff()
10688: renderDayOff()
10695: setDayOff()
10705: aiReadEarning()
10738: **DESPESAS DO APLICATIVO**
10740: appExpCustomTypes()
10741: fillAppExpTypes()
10748: onAppExpTypeChange()
10753: saveAppExpense()
10778: deleteAppExpense()
10787: deleteAppEarning()
10884: loadTermsAcceptances()
10897: termsOf()
10898: currentAcceptance()
10899: needsTermsAcceptance()
10902: fmtDateTime()
10905: termsPlainText()
10909: termsHash()
10917: openTermsGate()
10940: termsGateCheck()
10948: acceptTerms()
10968: acceptanceHtml()
10979: openTermsViewer()
10997: closeTerms()
11003: downloadTermsCopy()
11024: termsBadgeMaster()
11031: termsMasterDetail()
11072: renderTermsSetupBanner()
11085: copyTermsSql()
11095: cnhExpired()
11096: cnhWaiting()
11097: onlyDigits()
11098: normName()
11100: verifyCnh()
11112: renderCnhBanner()
11130: sendNewCnh()
11178: cnhBadgeMaster()
11186: applyPendingCnh()
11194: autoReadNewCnhs()
11212: cnhPendingHtml()
11226: recheckPendingCnh()
11236: rejectPendingCnh()
11246: showContractDoc()
11364: inspectPdfSignaturesBytes()
11383: readPdfFileAsBase64AndInspect()
11398: govBrSignersList()
11410: renderGovBrFlowBox()
11462: driverGovBrBlockHtml()
11491: govBrPublicAppBaseUrl()
11495: createGovBrInvite()
11527: submitMasterGovBrPdf()
11548: submitDriverGovBrPdf()
11567: loadGovBrInvitePage()
11638: submitGovBrInvitePdf()
11657: exitGovBrInviteToLogin()
11676: contractPeriodLabel()
11677: contractStatusBadge()
11681: pdfSafeText()
11693: contractPdfFileName()
11702: cwBuildDepositChargeText()
11744: cwBuildDepositClauseText()
11756: lcClauseStart()
11763: buildDefaultClauses()
11835: generateContractPdfBytes()
11854: drawHeader()
11859: newPage()
11866: ensureSpace()
11869: wrapLines()
11893: drawJustifiedLine()
12159: renderContractsTab()
12213: renderDriverRentalContractsBox()
12272: openContractForDriver()
12279: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
12281: closeContractWizard()
12282: cwPopulateSelects()
12290: cwPopulateLocadores()
12302: cwOnLocadorChange()
12311: defaultWitness1ForLocador()
12319: cwApplyDefaultWitness1()
12332: cwFillLocador()
12341: cwFillDepositFromDriver()
12369: cwFillDepositFromComercial()
12391: cwSyncClauseIdx()
12400: cwSyncDepositClauseOnly()
12401: cwUpdateTrialPreview()
12417: cwDepCalc()
12462: cwApplyDriverContractDefaults()
12479: cwFillDriver()
12498: cwUpdateCrlvBar()
12507: cwNeedsCrlvFill()
12511: cwRefreshMissingBoxIfVisible()
12520: cwReadVehicleCrlv()
12569: cwReadCurrentVehicleCrlv()
12575: cwFillVehicle()
12597: cwOnDriverChange()
12613: cwOnVehicleChange()
12626: cwDefaultChecklist()
12631: cwToggleVistoriaFields()
12636: cwRenderInspChecklist()
12655: cwRenderInspDamagesSummary()
12669: cwRenderInspPhotos()
12706: cwUpdateInspPhotoDamage()
12714: cwSyncVistoriaFromVehicle()
12731: cwImportSavedPhotos()
12747: cwUploadInspPhotos()
12787: cwAnalyzeInspWithAI()
12796: cwReadSnapshot()
12855: cwRenderClausesEditor()
12865: cwRebuildClauses()
12873: cwRenderPreview()
12928: cwTogglePreview()
12933: validateContractForEmission()
12950: openContractWizard()
13085: cwSyncSources()
13140: logContractHistory()
13149: persistContract()
13240: saveContractDraft()
13241: emitContract()
13243: ensureContractPdfBlob()
13254: downloadContractPdf()
13266: printContractPdf()
13279: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
13280: closeContractDetail()
13281: openContractDetail()
13354: saveContractSignatures()
13381: uploadSignedContractFile()
13403: terminateContractPrompt()
13418: clearDriverPathsIfMatching()
13428: cancelContractPrompt()
13444: deleteContractPrompt()
13498: inspectionTypeBadge()
13502: inspectionStatusBadge()
13506: inspectionPdfFileName()
13513: switchContractsSubtab()
13526: renderInspectionsTab()
13586: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
13587: runInspectionBatchAI()
13610: promptInspectionDamageConfirmation()
13688: processInspectionPhotosWithAI()
13744: analyzeSavedInspectionPhotos()
13760: renameInspectionPhoto()
13776: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13779: closeInspectionWizard()
13780: openInspectionWizard()
13844: iwCollectSavedPhotosFor()
13877: iwPopulateContractsAndBase()
13900: iwSyncHeaderAndLegal()
13912: iwOnTypeChange()
13918: iwOnVehicleChange()
13936: iwOnDriverChange()
13941: iwOnContractChange()
13948: iwImportSavedPhotos()
13959: iwUploadPhotos()
14012: iwResolveEntregaBaseline()
14033: iwRunAIOnList()
14059: iwAnalyzeWithAI()
14066: iwRenderPhotos()
14105: iwUpdatePhotoField()
14110: iwUpdatePhotoDamage()
14118: iwRemovePhoto()
14124: iwRenderDamagesSummary()
14139: iwRenderComparison()
14158: iwRenderChecklist()
14177: persistInspectionTerm()
14280: saveInspectionDraft()
14281: emitInspectionTerm()
14283: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
14284: blobToEmbeddableJpeg()
14314: embedBlobIntoPdf()
14327: generateInspectionPdfBytes()
14527: ensureInspectionPdfBlob()
14537: downloadInspectionPdf()
14549: printInspectionPdf()
14562: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
14563: closeInspectionDetail()
14564: openInspectionDetail()
14624: saveInspectionSignatures()
14650: uploadSignedInspectionFile()
14672: cancelInspectionPrompt()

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

## supabase/functions/_shared/saldo.ts (150 linhas)

4: r2()
9: carregarAtraso()
14: atrasoDataBR()
19: atrasoPrazoUtil()
26: calcEncargosAtraso()
46: ehLinhaEncargo()
48: consultarSaldo()
59: calcularSaldo()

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

## supabase/functions/motora-asaas/index.ts (776 linhas)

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
299: cobrarTodos()
328: *pagamento recebido*
329: quemPagou()
363: pagamentoRecebido()
372: registrarPagamento()
429: atualizarPixRestante()
513: usuarioAuth()
522: ehMaster()
527: pixParcialMotorista()
533: gerarParcial()
593: autorizarParcial()
602: responderParcial()
641: pixDoLink()
664: conferirQrs()
679: pixDeTeste()
689: preparar()
690: limpa()
710: processar()
726: acao "pix_parcial"
729: acao "autorizar_parcial"
734: acao "pix_restante"
739: acao "pix_link"
740: acao "conferir_qrs"
741: acao "teste_pix"
742: acao "preparar"
745: acao "regenerar_saldo"
750: acao "atualizar_atraso"
761: acao "cobrar"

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
- supabase/2026-12-30-atraso-na-emissao.sql: O vencimento e a validade do link não mudam. No Asaas, cada cobrança
- supabase/2026-12-30-pix-atraso-04h.sql: Primeiro dia de atraso às 04h de Brasília (07h UTC). Mantém o comando e as proteções existentes.
- supabase/2026-12-30-pix-atraso-06h.sql: Primeiro dia de atraso às 06h de Brasília (09h UTC). Mantém o comando e as proteções existentes.
