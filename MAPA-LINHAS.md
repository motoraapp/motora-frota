# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 16/12/2026, 09:17:04. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14170 linhas)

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
227: <!-- ESCOLHA DA DEMONSTRAÇÃO (login teste / teste) -->
228: #secDemoEscolha
243: <!-- TELA PÚBLICA DE ASSINATURA OFICIAL VIA GOV.BR (?assinar=token) -->
244: #secGovBrInvite
258: <!-- PAINEL DO MOTORISTA -->
259: #secDriverPanel
261: <!-- Card do Veículo Vinculado -->
275: <!-- Renderizado via JS: Status "Em dia" ou "Em atraso" -->
286: <!-- Botão "Instalar app" (só aparece em celular Android, fora do próprio app) -->
291: <!-- Aviso: nova versão do app Android -->
294: <!-- Aviso vermelho: notificações desligadas -->
297: <!-- Aviso vermelho: CNH vencida (com botão para enviar a nova) -->
301: <!-- Aviso de Pix / pagamento pendente -->
304: <!-- Navegação de Abas -->
322: <!-- Conteúdo das Abas Motorista -->
325: <!-- Aba CRLV-e -->
326: #tabDrvCrlv
331: <!-- Renderizado dinamicamente -->
335: <!-- Aba Contrato -->
336: #tabDrvContract
346: <!-- Renderizado dinamicamente -->
350: <!-- Aba Vistoria -->
351: #tabDrvInspection
358: <!-- Aba Pagamento -->
359: #tabDrvPayment
372: <!-- Caução e multas do motorista -->
374: <!-- Valor e descrição da cobrança -->
384: <!-- Seção Pix -->
398: <!-- QR Code Renderizado aqui -->
434: <!-- Seção Upload de Comprovante -->
451: <!-- Lista de comprovantes -->
456: <!-- Recibos quando o contrato está encerrado -->
463: <!-- Folha do Pix do Asaas (aparece na tela inicial do motorista quando o Pix foi criado) -->
479: <!-- PAINEL MASTER (ADMINISTRAÇÃO) -->
480: #secMasterPanel
520: <!-- Aviso: falta criar a tabela dos termos no banco -->
523: <!-- SUB-ABA: GESTÃO DE VEÍCULOS -->
525: <!-- Lista de Veículos -->
541: <!-- Renderizado via JS -->
548: <!-- Form de Adicionar Veículo -->
595: <!-- SUB-ABA: CONTRATOS DE LOCAÇÃO E VISTORIAS -->
695: <!-- SUB-ABA: GESTÃO DE MOTORISTAS -->
701: <!-- Lista de Motoristas (sem moldura: os cartões já são a moldura) -->
706: <!-- Cartões dos motoristas: renderizados em renderMasterPanel (cartão curto + "Mais ações") -->
711: <!-- Fichas Arquivadas (após marcar caução pago) -->
720: <!-- Form de Adicionar Motorista -->
815: <!-- Barra de baixo do dono (só no design novo) -->
826: <!-- MODAL PRIMEIRO LOGIN -->
827: #modalFirstLogin
861: <!-- MODAL OBRIGATÓRIO: ATIVAR NOTIFICAÇÕES (MOTORISTA) -->
862: #modalNotif
875: <!-- MODAL VISTORIA (MASTER) -->
876: #modalInspection
889: <!-- MODAL CONFIGURAÇÕES (MASTER) -->
890: #modalSettings
1030: <!-- MODAL TEMAS -->
1031: #modalThemes
1042: <!-- MODAL DADOS DE ACESSO DO MOTORISTA NOVO -->
1043: #modalCreds
1058: <!-- JANELA DE CONFIRMAÇÃO DO APP (substitui confirm/prompt do navegador; ver uiDialogo) -->
1073: <!-- MODAL FICHA DO MOTORISTA (MASTER) -->
1074: #modalDriverFile
1116: <!-- CONTRATO DE LOCAÇÃO (rental_contracts + ações) -->
1120: <!-- ENCERRAMENTO DE CONTRATO (profiles.pix_extra.contrato_encerrado) -->
1149: <!-- CAUÇÃO do motorista (guardada em profiles.pix_extra.caucao) -->
1164: <!-- MULTAS E OUTRAS DESPESAS a pagar pelo motorista (profiles.pix_extra.multas) -->
1206: <!-- MODAL CONTROLE FINANCEIRO (MASTER) -->
1207: <!-- RECIBO DE PAGAMENTO (MASTER -> motorista pelo WhatsApp) -->
1208: #modalRecibo
1227: <!-- ÁREA DO PIX (MASTER): escolhe o motorista e envia, edita ou exclui o Pix -->
1228: #modalPixArea
1244: <!-- ÁREA IA (MASTER): mensagens de WhatsApp prontas para cada aviso enviado ao motorista -->
1245: #modalIA
1327: <!-- MEUS RECIBOS (motorista): todos os recibos pagos, cada um em PDF -->
1328: <!-- TROCAR MINHA SENHA (motorista e dono) -->
1329: #modalEditVeh
1366: #modalSenha
1389: #modalAvisoDev
1415: #modalMeusRecibos
1433: <!-- E-MAIL: a IA escreve, o dono confere e só então envia (sai pela conta Google do dono) -->
1434: #modalEmail
1454: <!-- RELATÓRIO DO FINANCEIRO (segue o período e os filtros escolhidos) -->
1455: #modalReport
1470: #modalFinCardDetail
1483: #modalFinance
1517: <!-- FILTROS -->
1567: <!-- DESPESAS DO APLICATIVO (gasolina, alimentação...) -->
1587: <!-- MODAL DESPESAS DO VEÍCULO (MASTER) -->
1588: #modalExpenses
1623: <!-- MODAL NOVO PIX -->
1624: #modalNewPix
1676: <!-- VALORES DA COBRANÇA: aluguel do carro (automático) + acréscimo − desconto -->
1734: <!-- CORRIGIR RECIBO: muda só o texto e o período; valor e comprovante não mudam -->
1735: #modalCorrigirRecibo
1749: <!-- MODAL WIZARD DE CONTRATO DE LOCAÇÃO -->
1750: #modalContractWizard
1766: <!-- Seleção Motorista & Veículo -->
1778: <!-- Locador -->
1799: <!-- Locatário -->
1820: <!-- Veículo -->
1843: <!-- Configuração Comercial -->
1919: <!-- Anexo I: Termo de Vistoria e Entrega Integrado -->
1987: <!-- Cláusulas editáveis -->
1999: <!-- Prévia -->
2013: <!-- MODAL DETALHE, ASSINATURAS E HISTÓRICO DO CONTRATO -->
2014: #modalContractDetail
2027: <!-- MODAL GERADOR DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO) -->
2028: #modalInspectionTerm
2089: <!-- Fotos da vistoria (lote + reuso + análise IA + confirmação obrigatória de avarias) -->
2112: <!-- Resumo de Avarias Confirmadas + Checklist Bilateral + Ressalvas -->
2152: <!-- MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA -->
2153: #modalInspectionTermDetail
2166: <!-- MODAL CONFIRMAÇÃO DE DANO DETECTADO PELA IA (OBRIGATÓRIO ANTES DE NOMEAR) -->
2167: #modalInspDamageConfirm
2182: <!-- MODAL VISUALIZADOR DE DOCUMENTOS/COMPROVANTES -->
2183: #modalDocViewer
2191: #modalDocBody
2192: <!-- Conteúdo pré-visualizado -->
2198: #modalTerms
2212: <!-- NOTIFICAÇÕES TOAST -->
2229: lsGet()
2230: lsSet()
2231: lsDel()
2254: demoLoginRole()
2258: demoId()
2259: demoSave()
2260: demoSaved()
2262: *datas no horário de Brasília*
2263: demoLocal()
2264: demoParts()
2265: demoDay()
2266: demoNextDue()
2271: *dados fictícios (4 meses)*
2272: demoBuild()
2518: *documentos fictícios (imagem gerada na hora)*
2519: *documentos e fotos fictícios (desenhados na hora; campos com AAAA/0000 e tarja "NÃO É REAL")*
2520: demoDocBlob()
2598: *"banco de dados" na memória, com a mesma forma de uso do Supabase*
2599: demoQuery()
2622: out()
2628: run()
2669: demoOnUpdate()
2679: demoOnInsert()
2826: demoClient()
3029: demoStart()
3037: demoStop()
3043: abrirDemo()
3050: trocarDemo()
3055: demoBanner()
3070: toEmail()
3074: showLogin()
3078: esc()
3083: toBRTInput()
3096: parseBRTInputToIso()
3105: dataHoraBR()
3119: uiDialogo()
3167: uiConfirm()
3176: uiPrompt()
3182: friendlyError()
3192: unwrapInvokeResult()
3212: devicePrefs()
3215: saveDevicePrefs()
3218: docRef()
3219: viewDocIdx()
3221: setBusy()
3264: **TEMAS**
3273: currentTheme()
3278: applyTheme()
3279: openThemes()
3289: pickTheme()
3295: toggleDarkMode()
3297: **DESIGN NOVO / ANTIGO (escolhido pelo dono; o dos motoristas fica no banco e vale para todos)**
3299: loadDesignCfg()
3306: applyDesign()
3323: markMasterNav()
3330: fillDesignCfg()
3335: saveDesign()
3349: showToast()
3358: **TROCAR MINHA SENHA (o motorista troca a senha padrão por uma só dele)**
3359: senhaErro()
3360: abrirSenha()
3369: salvarIaCodigo()
3379: fecharSenha()
3380: salvarSenha()
3401: loginUserInput()
3406: loginErro()
3410: verSenha()
3415: handleLogin()
3464: logout()
3483: saveFirstLoginPreferences()
3506: carregarDados()
3538: aplicarDados()
3579: loadAndRender()
3606: autoRefresh()
3645: markUpdated()
3650: reload()
3655: renderApp()
3703: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3706: masterBack()
3708: viewAsDriver()
3730: exitViewAs()
3749: viewOnly()
3750: renderViewAsBanner()
3760: showSection()
3765: withBtn()
3773: toggleDriverStatus()
3782: isOnline()
3784: updateStatusToggleUI()
3797: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
3806: checkApkUpdate()
3821: updateInstallApkButton()
3841: renderDriverPanel()
4117: switchDriverTab()
4132: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4135: parsePixKey()
4139: normalizePixKey()
4147: pixKeyLooksOk()
4155: togglePixKeyFields()
4161: updatePixKeyPlaceholder()
4172: folhaPixAsaas()
4191: fecharFolhaPix()
4192: copiarFolhaPix()
4198: copyPixKey()
4205: copyPixCode()
4217: receiptBadge()
4227: receiptMasterBox()
4254: receiptAction()
4261: confirmReceipt()
4291: rejectReceipt()
4303: recheckReceipt()
4312: uploadReceipt()
4335: switchMasterTab()
4354: maskPhone()
4363: waLink()
4368: allVeh()
4369: allDrv()
4370: chargeVehicleId()
4382: enviarPedidoParcialAsaas()
4399: pedirPixParcial()
4409: restaurarPixTotal()
4414: responderPixParcial()
4438: contrato30Info()
4468: encerrarContrato()
4485: encerrarContratoPrompt()
4498: reativarContrato()
4522: marcarCaucaoPagoArquivar()
4543: desarquivarFicha()
4561: deliveryInspectionHtml()
4600: uploadDeliveryPhotos()
4627: delDeliveryPhoto()
4645: addCauDesconto()
4670: puxarMultaCaucao()
4691: delCauDesconto()
4713: dfCauDescontosHtml()
4746: dfContratoRender()
4790: encerrarContratoConfirmFicha()
4797: renderMasterPanel()
4962: renderArchivedDrivers()
5007: handleAddVehicle()
5047: deleteVehicle()
5048: cancelDeleteVehicle()
5050: confirmDeleteVehicle()
5074: abrirEditarVeiculo()
5096: evReadStoredCrlv()
5121: evReadChosenCrlv()
5137: fecharEditarVeiculo()
5138: salvarEditarVeiculo()
5175: drvCauMostra()
5182: drvCauLer()
5190: handleAddDriver()
5268: marcarSituacao()
5278: updateDriverPaymentStatus()
5289: cobrancaAberta()
5293: proximoDiaISO()
5294: mudarDiaPagamento()
5307: tirarEncargos()
5328: aplicarDiaPagamento()
5358: deleteDriver()
5359: cancelDeleteDriver()
5361: confirmDeleteDriver()
5383: isImageFile()
5385: prepareFile()
5407: uploadFile()
5418: fileUrl()
5429: downloadName()
5433: renderFilePreview()
5453: renderPdfToCanvas()
5480: viewDoc()
5501: **DINHEIRO**
5502: parseMoney()
5511: fmtCentavos()
5515: mascaraCentavos()
5533: fmtMoney()
5534: fmtDate()
5535: todayISO()
5537: **CONFIGURAÇÕES (Gemini e Google Drive)**
5539: loadConfigStatus()
5544: paintConfig()
5549: fillOwnerVehicleSelect()
5555: saveOwnerVehicle()
5577: locadorMerged()
5590: getLocadoresList()
5610: locadorForVehicle()
5619: fillLocadorSettings()
5639: cfgOnLocadorChange()
5640: upsertLocadorInList()
5670: deleteLocadorSetting()
5686: saveLocadorSettings()
5714: openSettings()
5731: fillWhatsLocadora()
5739: salvarWhatsLocadora()
5750: closeSettings()
5751: saveConfig()
5761: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5762: renderAsaasDrivers()
5789: toggleDriverAsaas()
5821: getAtrasoCfg()
5825: fillAtrasoCfg()
5832: saveAtrasoCfg()
5849: atrasoDataBR()
5854: atrasoPrazoUtil()
5861: calcEncargosAtraso()
5880: ehLinhaEncargo()
5881: calcAtrasoMotorista()
5914: atualizarPixAtraso()
5927: loadAsaasInfo()
5941: saveAsaas()
5949: testarAsaas()
5956: copiarAsaas()
5960: testDrive()
5967: resyncDrive()
5975: **FICHA DO MOTORISTA**
5978: openDriverFile()
6010: closeDriverFile()
6012: saveDriverFile()
6079: aiFillDriver()
6118: **CONTROLE FINANCEIRO**
6119: finRange()
6136: dayBR()
6137: inRange()
6139: onFinPeriodChange()
6145: fillFinFilters()
6153: clearFinFilters()
6157: updateFinFilterCount()
6166: openFinance()
6172: switchFinTab()
6183: finCardBtn()
6191: closeFinCardDetail()
6192: closeFinance()
6194: collectRentFinData()
6245: **METAS (02/12/2026, pedido da Dara)**
6249: metaBarra()
6253: metaSituacao()
6258: metaApp()
6289: metaAluguel()
6334: metaProjApp()
6343: metaProjAlu()
6354: metaLinha()
6357: abrirMetaDetalhe()
6429: fecharMetaDetalhe()
6430: renderMetas()
6435: renderFinance()
6494: openFinCardDetail()
6701: openFinExtrato()
6795: renderFinExtratoView()
6876: openFinExtratoReport()
6893: renderFinGrafico()
6913: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6915: okEmail()
6917: openEmailCompose()
6938: closeEmailCompose()
6939: sendEmailCompose()
6954: emailRecibo()
6959: emailIA()
6967: **RELATÓRIO DO FINANCEIRO**
6969: finFiltersText()
6974: finPeriodText()
6981: buildReportHtml()
7003: openFinReport()
7013: closeFinReport()
7014: printFinReport()
7018: shareFinReport()
7028: emailFinReport()
7034: **DESPESAS DO VEÍCULO**
7036: openExpenses()
7048: closeExpenses()
7049: fillExpenseTypes()
7054: createExpenseType()
7069: aiReadExpense()
7101: renderExpenses()
7123: saveExpense()
7150: deleteExpense()
7179: inspSlotLabel()
7182: normalizeInspDbSlot()
7185: photoDamageBadge()
7194: buildVehicleInspectionReport()
7231: copyVehicleInspectionText()
7239: photoCard()
7281: inspectionHtml()
7361: hydrateImages()
7367: openInspection()
7375: closeInspection()
7379: renderInspectionModal()
7386: uploadInspection()
7443: deleteInspectionPhoto()
7463: fmtDue()
7469: nextDueLocal()
7480: openNewPix()
7510: **CAUÇÃO DO MOTORISTA**
7511: cauOf()
7512: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7513: devOf()
7514: devCobrancas()
7516: devPrevisao()
7524: dfDevRender()
7551: dfDevIr()
7552: dfDevSalvar()
7557: dfDevAvisar()
7563: dfDevDesfazer()
7567: dfDevReceber()
7576: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7580: cauPlano()
7588: cauParcela()
7595: cauParcelasTexto()
7599: cauNext()
7606: dfCauFill()
7616: dfCauCalc()
7644: dfCauRead()
7657: expTypeName()
7661: driverFinVehicleId()
7673: cauEntradaItem()
7687: cauPagoDespesaItem()
7702: **CAUÇÃO: quanto já foi pago**
7704: cauStatus()
7714: obsResumoHtml()
7715: cauResumoHtml()
7720: **MULTAS E OUTRAS DESPESAS**
7721: multasOf()
7723: multaPagaAuto()
7728: multasAbertas()
7729: multasPendentes()
7730: multasResumoHtml()
7738: cobOf()
7739: dfCobFill()
7745: dfCobRead()
7748: dfCobInfo()
7758: cobResumoHtml()
7762: ajustesOf()
7766: ajusteVale()
7767: isoDia()
7769: vencProxima()
7770: previsaoProxima()
7784: previsaoHtml()
7788: dfAjRender()
7794: addAjuste()
7803: delAjuste()
7808: abrirAjustes()
7809: renderProxCobrancas()
7815: savePixExtra()
7823: dfMultFill()
7831: fdPaga()
7832: dfMultRender()
7841: toggleMultas()
7848: addMulta()
7858: delMulta()
7866: multaPaga()
7875: renderDriverExtras()
7903: mondayAfter()
7911: renderDriverProfileExtras()
7977: semanaDoPix()
7983: **MEUS RECIBOS (área do motorista)**
7985: meusRecibosLista()
7989: reciboRowHtml()
7997: renderEncerradoRecibos()
8002: openMeuReciboDireto()
8006: abrirAvisoDev()
8012: fecharAvisoDev()
8013: avisoDevTexto()
8020: enviarAvisoDev()
8040: openMeusRecibos()
8047: closeMeusRecibos()
8048: reciboPdfHtml()
8059: verMeuRecibo()
8066: voltarMeusRecibos()
8067: pdfMeuRecibo()
8071: shareMeuRecibo()
8080: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
8081: editVehicleRent()
8098: nextParcel()
8104: fillNewPixValues()
8140: newPixParts()
8171: **PERÍODO E VENCIMENTO DA COBRANÇA**
8172: dataISO()
8173: dataDe()
8174: dataMais()
8175: dataBR()
8176: diasEntre()
8177: isoSP()
8178: pixPeriodo()
8185: pixDesc()
8186: pixDiasPeriodo()
8191: marcarAjustesPorVenc()
8196: pixDatasNovo()
8205: pixDatasMudou()
8216: pixAluguelProporcional()
8224: pixPeriodoInfo()
8237: pixAddLinha()
8244: pixLinhas()
8246: descSoma()
8256: calcNewPix()
8265: **RECIBO DE PAGAMENTO**
8269: receiptValue()
8270: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8271: atrasoDados()
8275: cobrarAtraso()
8292: allocatePix()
8319: reciboData()
8342: fmtDateTimeBR()
8343: reciboTexto()
8394: openRecibo()
8411: closeRecibo()
8412: **CORRIGIR RECIBO**
8414: corrigirLinhaHtml()
8424: openCorrigirRecibo()
8447: closeCorrigirRecibo()
8448: corrigirLer()
8454: corrigirSoma()
8461: salvarCorrigirRecibo()
8478: copyRecibo()
8483: reciboCanvas()
8500: reciboPdfBlob()
8518: shareReciboPdf()
8534: rotularTabelas()
8552: areaAberta()
8553: markAreas()
8563: closeAreas()
8567: toggleArea()
8575: dobraSalva()
8576: setDobra()
8581: toggleDobra()
8588: dobraTopo()
8595: renderMasterResumo()
8609: renderMasterTopo()
8631: loadIA()
8653: updateIABadge()
8658: loadIASetting()
8664: paintIASwitch()
8670: toggleIA()
8677: loadRobo()
8686: iaPrepararQr()
8691: copiarCodigoRobo()
8711: paintRobo()
8740: pedirCodigoRobo()
8749: toggleRobo()
8764: iaTodosGerar()
8782: iaTodosCancelar()
8786: iaTodosConfirmar()
8800: loadIARules()
8805: iaAbrirPdf()
8811: renderIARules()
8815: saveIARules()
8820: addIARule()
8825: delIARule()
8829: openIA()
8844: closeIA()
8845: iaShow()
8846: iaPhone()
8851: renderIA()
8893: iaAprovar()
8902: iaPhone2()
8903: iaSend()
8934: iaMark()
8945: iaDelete()
8956: openPixArea()
8965: closePixArea()
8966: renderPixArea()
9006: irParaMotorista()
9017: openEditPix()
9046: deletePix()
9058: closeNewPix()
9060: saveNewPix()
9151: pushSupported()
9152: isIOS()
9153: isStandalone()
9154: b64ToBytes()
9160: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9165: notifStatus()
9173: stepsList()
9177: notifHelpHtml()
9211: renderNotifModal()
9223: checkDriverNotifications()
9256: activateFromModal()
9269: refreshNotifButton()
9288: subscribePush()
9303: enableNotifications()
9323: closeDocViewer()
9331: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9343: allFeaturesOn()
9344: feat()
9345: loadDriverFeatures()
9352: saveDriverFeatures()
9357: drawFeatureToggles()
9372: setAllFeatures()
9383: applyDriverFeatures()
9398: **PIX: conferência do código e QR code desenhado no aparelho**
9399: crc16()
9407: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9409: pixTxt()
9410: pixCampo()
9411: pixGerarCodigo()
9421: pixAutoLigado()
9422: pixAutoMudou()
9427: gerarPixAuto()
9443: pixRecebedorCarregar()
9454: pixRecebedorGuardar()
9461: pixValid()
9467: renderPixQr()
9477: previewNewPixQr()
9487: **FOTO DO MOTORISTA (recortada da CNH)**
9488: photoPath()
9489: fileToCanvas()
9508: cropPhoto()
9522: savePhoto()
9527: photoBoxFrom()
9533: fillAvatar()
9544: fillAvatars()
9557: storedFile()
9564: photoFromCnh()
9576: **FOTO DO PERFIL ACOMPANHA A CNH**
9579: cnhStamp()
9580: photoFiles()
9588: avatarPath()
9593: syncCnhPhotos()
9617: pickImage()
9620: changeDriverPhoto()
9636: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9638: uploadTmp()
9645: clearTmp()
9650: aiReadFiles()
9656: okDateISO()
9658: noAccents()
9660: makeUsername()
9669: titleCase()
9670: syncNewDriverAccess()
9676: setNewDriverPhoto()
9681: pickNewDriverPhoto()
9685: resetNewDriverForm()
9693: newDriverDocChosen()
9727: anoCrlv()
9731: formatVehicleBrand()
9736: inferVehicleBrand()
9745: normalizeCrlvFields()
9764: applyCrlvFields()
9777: aiReadCrlv()
9791: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9792: sendWelcomeEmail()
9798: showCredentials()
9809: demoAssistente()
9828: **PERGUNTAR À IA (ÁREA IA, só o master)**
9832: iaChatReset()
9833: iaNorm()
9834: iaAcha()
9840: iaVeicTxt()
9841: iaCamposVeic()
9842: iaDataOk()
9843: iaOpcoes()
9844: iaTodosMotoristas()
9848: iaFerramenta()
9943: renderIAChat()
9960: iaChatDica()
9961: iaChatEnviar()
9996: iaChatNota()
9997: iaCancelarCartao()
9998: iaConfirmarCartao()
10043: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
10044: syncAppFinState()
10053: renderAppEarnings()
10133: saveAppEarning()
10160: workDayISO()
10161: paintDayOff()
10170: renderDayOff()
10177: setDayOff()
10187: aiReadEarning()
10220: **DESPESAS DO APLICATIVO**
10222: appExpCustomTypes()
10223: fillAppExpTypes()
10230: onAppExpTypeChange()
10235: saveAppExpense()
10260: deleteAppExpense()
10269: deleteAppEarning()
10366: loadTermsAcceptances()
10378: termsOf()
10379: currentAcceptance()
10380: needsTermsAcceptance()
10383: fmtDateTime()
10386: termsPlainText()
10390: termsHash()
10398: openTermsGate()
10421: termsGateCheck()
10429: acceptTerms()
10449: acceptanceHtml()
10460: openTermsViewer()
10478: closeTerms()
10484: downloadTermsCopy()
10505: termsBadgeMaster()
10512: termsMasterDetail()
10553: renderTermsSetupBanner()
10566: copyTermsSql()
10576: cnhExpired()
10577: cnhWaiting()
10578: onlyDigits()
10579: normName()
10581: verifyCnh()
10593: renderCnhBanner()
10611: sendNewCnh()
10659: cnhBadgeMaster()
10667: applyPendingCnh()
10675: autoReadNewCnhs()
10693: cnhPendingHtml()
10707: recheckPendingCnh()
10717: rejectPendingCnh()
10727: showContractDoc()
10845: inspectPdfSignaturesBytes()
10864: readPdfFileAsBase64AndInspect()
10879: govBrSignersList()
10891: renderGovBrFlowBox()
10943: driverGovBrBlockHtml()
10972: govBrPublicAppBaseUrl()
10976: createGovBrInvite()
11008: submitMasterGovBrPdf()
11029: submitDriverGovBrPdf()
11048: loadGovBrInvitePage()
11119: submitGovBrInvitePdf()
11138: exitGovBrInviteToLogin()
11157: contractPeriodLabel()
11158: contractStatusBadge()
11162: pdfSafeText()
11174: contractPdfFileName()
11183: cwBuildDepositChargeText()
11225: cwBuildDepositClauseText()
11237: lcClauseStart()
11244: buildDefaultClauses()
11316: generateContractPdfBytes()
11335: drawHeader()
11340: newPage()
11347: ensureSpace()
11350: wrapLines()
11374: drawJustifiedLine()
11640: renderContractsTab()
11694: renderDriverRentalContractsBox()
11753: openContractForDriver()
11760: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11762: closeContractWizard()
11763: cwPopulateSelects()
11771: cwPopulateLocadores()
11783: cwOnLocadorChange()
11792: defaultWitness1ForLocador()
11800: cwApplyDefaultWitness1()
11813: cwFillLocador()
11822: cwFillDepositFromDriver()
11850: cwFillDepositFromComercial()
11872: cwSyncClauseIdx()
11881: cwSyncDepositClauseOnly()
11882: cwUpdateTrialPreview()
11898: cwDepCalc()
11943: cwApplyDriverContractDefaults()
11960: cwFillDriver()
11979: cwUpdateCrlvBar()
11988: cwNeedsCrlvFill()
11992: cwRefreshMissingBoxIfVisible()
12001: cwReadVehicleCrlv()
12050: cwReadCurrentVehicleCrlv()
12056: cwFillVehicle()
12078: cwOnDriverChange()
12094: cwOnVehicleChange()
12107: cwDefaultChecklist()
12112: cwToggleVistoriaFields()
12117: cwRenderInspChecklist()
12136: cwRenderInspDamagesSummary()
12150: cwRenderInspPhotos()
12187: cwUpdateInspPhotoDamage()
12195: cwSyncVistoriaFromVehicle()
12212: cwImportSavedPhotos()
12228: cwUploadInspPhotos()
12268: cwAnalyzeInspWithAI()
12277: cwReadSnapshot()
12336: cwRenderClausesEditor()
12346: cwRebuildClauses()
12354: cwRenderPreview()
12409: cwTogglePreview()
12414: validateContractForEmission()
12431: openContractWizard()
12566: cwSyncSources()
12621: logContractHistory()
12630: persistContract()
12721: saveContractDraft()
12722: emitContract()
12724: ensureContractPdfBlob()
12735: downloadContractPdf()
12747: printContractPdf()
12760: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12761: closeContractDetail()
12762: openContractDetail()
12835: saveContractSignatures()
12862: uploadSignedContractFile()
12884: terminateContractPrompt()
12899: clearDriverPathsIfMatching()
12909: cancelContractPrompt()
12925: deleteContractPrompt()
12979: inspectionTypeBadge()
12983: inspectionStatusBadge()
12987: inspectionPdfFileName()
12994: switchContractsSubtab()
13007: renderInspectionsTab()
13067: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
13068: runInspectionBatchAI()
13091: promptInspectionDamageConfirmation()
13169: processInspectionPhotosWithAI()
13225: analyzeSavedInspectionPhotos()
13241: renameInspectionPhoto()
13257: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13260: closeInspectionWizard()
13261: openInspectionWizard()
13325: iwCollectSavedPhotosFor()
13358: iwPopulateContractsAndBase()
13381: iwSyncHeaderAndLegal()
13393: iwOnTypeChange()
13399: iwOnVehicleChange()
13417: iwOnDriverChange()
13422: iwOnContractChange()
13429: iwImportSavedPhotos()
13440: iwUploadPhotos()
13493: iwResolveEntregaBaseline()
13514: iwRunAIOnList()
13540: iwAnalyzeWithAI()
13547: iwRenderPhotos()
13586: iwUpdatePhotoField()
13591: iwUpdatePhotoDamage()
13599: iwRemovePhoto()
13605: iwRenderDamagesSummary()
13620: iwRenderComparison()
13639: iwRenderChecklist()
13658: persistInspectionTerm()
13761: saveInspectionDraft()
13762: emitInspectionTerm()
13764: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13765: blobToEmbeddableJpeg()
13795: embedBlobIntoPdf()
13808: generateInspectionPdfBytes()
14008: ensureInspectionPdfBlob()
14018: downloadInspectionPdf()
14030: printInspectionPdf()
14043: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
14044: closeInspectionDetail()
14045: openInspectionDetail()
14105: saveInspectionSignatures()
14131: uploadSignedInspectionFile()
14153: cancelInspectionPrompt()

## sw.js (61 linhas)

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

## supabase/functions/motora-asaas/index.ts (706 linhas)

22: serviceKey()
29: json()
31: brl()
32: r2()
36: secret()
41: asaas()
54: avisar()
64: hojeBR()
65: proximoDia()
72: proximaParcela()
83: cauParcela()
92: ajusteVale()
95: tirarAjustes()
103: getAtrasoConfig()
108: atrasoDataBR()
113: atrasoPrazoUtil()
120: calcEncargosAtraso()
138: ehLinhaEncargo()
140: cobrarMotorista()
153: *valores (mesma regra do Novo Pix)*
181: *QR code Pix estático com o valor da semana (sem taxa até 100 Pix/mês)*
184: *atualiza o motorista (o banco cria o histórico e a data de pagamento sozinho)*
205: criarQrAsaasEUpload()
228: saldoAbertoMotorista()
295: salvarQrParcialNoPerfil()
306: atualizarQrAtrasoMotorista()
342: cobrarTodos()
373: *pagamento recebido*
374: quemPagou()
397: pagamentoRecebido()
457: atualizarPixRestante()
523: usuarioAuth()
532: ehMaster()
537: pixParcialMotorista()
597: autorizarParcial()
638: preparar()
639: limpa()
674: acao "pix_parcial"
677: acao "autorizar_parcial"
682: acao "pix_restante"
685: acao "preparar"
688: acao "atualizar_atraso"
699: acao "cobrar"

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

## supabase/functions/motora-lembretes/index.ts (369 linhas)

17: serviceKey()
23: json()
24: brl()
30: cauParcela()
39: ajusteVale()
42: tirarAjustes()
48: secret()
53: hojeBR()
54: diaBR()
55: proximoDia()
62: previsao()
76: formaAuto()
78: avisoDono()
103: avisoMotorista()
126: r2()
127: atrasoDataBR()
132: atrasoPrazoUtil()
139: calcEncargosAtraso()
157: ehLinhaEncargo()
160: emAberto()
183: avisoAtraso()
206: **4) PIX AUTOMÁTICO DO MOTORA**
208: crc16()
213: campo()
214: txtPix()
215: codigoPix()
222: chaveNormal()
229: proximaParcela()
237: pixAutomatico()
244: *valores (mesma regra do Novo Pix e do Asaas)*
271: *atualiza o motorista (o banco cria o histórico e a data de pagamento sozinho)*
292: pixAutoTodos()
316: enviar()
325: lembrar()

## supabase/functions/motora-ler-veiculos/gemini.ts (49 linhas)

6: modelosGemini()

## supabase/functions/motora-ler-veiculos/index.ts (58 linhas)

6: serviceKey()
12: json()
13: secret()
35: aceita()
43: norm()

## supabase/functions/motora-push/gemini.ts (49 linhas)

6: modelosGemini()

## supabase/functions/motora-push/index.ts (461 linhas)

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
210: gerarPdfRecibo()
215: limpa()
235: queueWhatsApp()
264: norm()
288: **fim da Área IA**
294: textoBoasVindas()
318: sendToDriver()
331: type "public_key"
340: type "sunday"
348: type "recibo_teste"
352: type "master_alert"
356: type "driver_alert"
368: type "test"
376: type "aprovar_msg"
387: type "todos_rascunho"
395: type "todos_enviar"
405: type "new_pix"
417: type "boas_vindas"
432: type "cobranca"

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
- supabase/2026-12-16-pix-restante.sql: Webhooks RECEIVED e CONFIRMED podem chegar juntos. Encargos e recibo
