# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 02/12/2026, 20:09:47. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (13923 linhas)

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
431: <!-- Seção Upload de Comprovante -->
448: <!-- Lista de comprovantes -->
453: <!-- Recibos quando o contrato está encerrado -->
460: <!-- Folha do Pix do Asaas (aparece na tela inicial do motorista quando o Pix foi criado) -->
476: <!-- PAINEL MASTER (ADMINISTRAÇÃO) -->
477: #secMasterPanel
517: <!-- Aviso: falta criar a tabela dos termos no banco -->
520: <!-- SUB-ABA: GESTÃO DE VEÍCULOS -->
522: <!-- Lista de Veículos -->
538: <!-- Renderizado via JS -->
545: <!-- Form de Adicionar Veículo -->
592: <!-- SUB-ABA: CONTRATOS DE LOCAÇÃO E VISTORIAS -->
692: <!-- SUB-ABA: GESTÃO DE MOTORISTAS -->
698: <!-- Lista de Motoristas (sem moldura: os cartões já são a moldura) -->
703: <!-- Cartões dos motoristas: renderizados em renderMasterPanel (cartão curto + "Mais ações") -->
708: <!-- Fichas Arquivadas (após marcar caução pago) -->
717: <!-- Form de Adicionar Motorista -->
812: <!-- Barra de baixo do dono (só no design novo) -->
823: <!-- MODAL PRIMEIRO LOGIN -->
824: #modalFirstLogin
858: <!-- MODAL OBRIGATÓRIO: ATIVAR NOTIFICAÇÕES (MOTORISTA) -->
859: #modalNotif
872: <!-- MODAL VISTORIA (MASTER) -->
873: #modalInspection
886: <!-- MODAL CONFIGURAÇÕES (MASTER) -->
887: #modalSettings
1027: <!-- MODAL TEMAS -->
1028: #modalThemes
1039: <!-- MODAL DADOS DE ACESSO DO MOTORISTA NOVO -->
1040: #modalCreds
1055: <!-- JANELA DE CONFIRMAÇÃO DO APP (substitui confirm/prompt do navegador; ver uiDialogo) -->
1070: <!-- MODAL FICHA DO MOTORISTA (MASTER) -->
1071: #modalDriverFile
1113: <!-- CONTRATO DE LOCAÇÃO (rental_contracts + ações) -->
1117: <!-- ENCERRAMENTO DE CONTRATO (profiles.pix_extra.contrato_encerrado) -->
1146: <!-- CAUÇÃO do motorista (guardada em profiles.pix_extra.caucao) -->
1161: <!-- MULTAS E OUTRAS DESPESAS a pagar pelo motorista (profiles.pix_extra.multas) -->
1203: <!-- MODAL CONTROLE FINANCEIRO (MASTER) -->
1204: <!-- RECIBO DE PAGAMENTO (MASTER -> motorista pelo WhatsApp) -->
1205: #modalRecibo
1224: <!-- ÁREA DO PIX (MASTER): escolhe o motorista e envia, edita ou exclui o Pix -->
1225: #modalPixArea
1241: <!-- ÁREA IA (MASTER): mensagens de WhatsApp prontas para cada aviso enviado ao motorista -->
1242: #modalIA
1324: <!-- MEUS RECIBOS (motorista): todos os recibos pagos, cada um em PDF -->
1325: <!-- TROCAR MINHA SENHA (motorista e dono) -->
1326: #modalEditVeh
1363: #modalSenha
1386: #modalAvisoDev
1412: #modalMeusRecibos
1430: <!-- E-MAIL: a IA escreve, o dono confere e só então envia (sai pela conta Google do dono) -->
1431: #modalEmail
1451: <!-- RELATÓRIO DO FINANCEIRO (segue o período e os filtros escolhidos) -->
1452: #modalReport
1467: #modalFinCardDetail
1480: #modalFinance
1513: <!-- FILTROS -->
1563: <!-- DESPESAS DO APLICATIVO (gasolina, alimentação...) -->
1583: <!-- MODAL DESPESAS DO VEÍCULO (MASTER) -->
1584: #modalExpenses
1619: <!-- MODAL NOVO PIX -->
1620: #modalNewPix
1672: <!-- VALORES DA COBRANÇA: aluguel do carro (automático) + acréscimo − desconto -->
1730: <!-- CORRIGIR RECIBO: muda só o texto e o período; valor e comprovante não mudam -->
1731: #modalCorrigirRecibo
1745: <!-- MODAL WIZARD DE CONTRATO DE LOCAÇÃO -->
1746: #modalContractWizard
1762: <!-- Seleção Motorista & Veículo -->
1774: <!-- Locador -->
1795: <!-- Locatário -->
1816: <!-- Veículo -->
1839: <!-- Configuração Comercial -->
1915: <!-- Anexo I: Termo de Vistoria e Entrega Integrado -->
1983: <!-- Cláusulas editáveis -->
1995: <!-- Prévia -->
2009: <!-- MODAL DETALHE, ASSINATURAS E HISTÓRICO DO CONTRATO -->
2010: #modalContractDetail
2023: <!-- MODAL GERADOR DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO) -->
2024: #modalInspectionTerm
2085: <!-- Fotos da vistoria (lote + reuso + análise IA + confirmação obrigatória de avarias) -->
2108: <!-- Resumo de Avarias Confirmadas + Checklist Bilateral + Ressalvas -->
2148: <!-- MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA -->
2149: #modalInspectionTermDetail
2162: <!-- MODAL CONFIRMAÇÃO DE DANO DETECTADO PELA IA (OBRIGATÓRIO ANTES DE NOMEAR) -->
2163: #modalInspDamageConfirm
2178: <!-- MODAL VISUALIZADOR DE DOCUMENTOS/COMPROVANTES -->
2179: #modalDocViewer
2187: #modalDocBody
2188: <!-- Conteúdo pré-visualizado -->
2194: #modalTerms
2208: <!-- NOTIFICAÇÕES TOAST -->
2225: lsGet()
2226: lsSet()
2227: lsDel()
2250: demoLoginRole()
2254: demoId()
2255: demoSave()
2256: demoSaved()
2258: *datas no horário de Brasília*
2259: demoLocal()
2260: demoParts()
2261: demoDay()
2262: demoNextDue()
2267: *dados fictícios (4 meses)*
2268: demoBuild()
2501: *documentos fictícios (imagem gerada na hora)*
2502: *documentos e fotos fictícios (desenhados na hora; campos com AAAA/0000 e tarja "NÃO É REAL")*
2503: demoDocBlob()
2581: *"banco de dados" na memória, com a mesma forma de uso do Supabase*
2582: demoQuery()
2605: out()
2611: run()
2652: demoOnUpdate()
2662: demoOnInsert()
2809: demoClient()
3012: demoStart()
3020: demoStop()
3026: abrirDemo()
3033: trocarDemo()
3038: demoBanner()
3053: toEmail()
3057: showLogin()
3061: esc()
3066: toBRTInput()
3079: parseBRTInputToIso()
3088: dataHoraBR()
3102: uiDialogo()
3150: uiConfirm()
3159: uiPrompt()
3165: friendlyError()
3175: unwrapInvokeResult()
3195: devicePrefs()
3198: saveDevicePrefs()
3201: docRef()
3202: viewDocIdx()
3204: setBusy()
3247: **TEMAS**
3256: currentTheme()
3261: applyTheme()
3262: openThemes()
3272: pickTheme()
3278: toggleDarkMode()
3280: **DESIGN NOVO / ANTIGO (escolhido pelo dono; o dos motoristas fica no banco e vale para todos)**
3282: loadDesignCfg()
3289: applyDesign()
3306: markMasterNav()
3313: fillDesignCfg()
3318: saveDesign()
3332: showToast()
3341: **TROCAR MINHA SENHA (o motorista troca a senha padrão por uma só dele)**
3342: senhaErro()
3343: abrirSenha()
3352: salvarIaCodigo()
3362: fecharSenha()
3363: salvarSenha()
3384: loginUserInput()
3389: loginErro()
3393: verSenha()
3398: handleLogin()
3447: logout()
3466: saveFirstLoginPreferences()
3489: carregarDados()
3521: aplicarDados()
3562: loadAndRender()
3589: autoRefresh()
3628: markUpdated()
3633: reload()
3638: renderApp()
3686: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3689: masterBack()
3691: viewAsDriver()
3713: exitViewAs()
3732: viewOnly()
3733: renderViewAsBanner()
3743: showSection()
3748: withBtn()
3756: toggleDriverStatus()
3765: isOnline()
3767: updateStatusToggleUI()
3780: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
3789: checkApkUpdate()
3804: updateInstallApkButton()
3824: renderDriverPanel()
4085: switchDriverTab()
4100: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4103: parsePixKey()
4107: normalizePixKey()
4115: pixKeyLooksOk()
4123: togglePixKeyFields()
4129: updatePixKeyPlaceholder()
4140: folhaPixAsaas()
4159: fecharFolhaPix()
4160: copiarFolhaPix()
4166: copyPixKey()
4173: copyPixCode()
4185: receiptBadge()
4195: receiptMasterBox()
4222: receiptAction()
4229: confirmReceipt()
4258: rejectReceipt()
4270: recheckReceipt()
4279: uploadReceipt()
4302: switchMasterTab()
4321: maskPhone()
4330: waLink()
4335: allVeh()
4336: allDrv()
4337: chargeVehicleId()
4349: enviarPedidoParcialAsaas()
4365: pedirPixParcial()
4383: restaurarPixTotal()
4389: responderPixParcial()
4413: contrato30Info()
4443: encerrarContrato()
4460: encerrarContratoPrompt()
4473: reativarContrato()
4497: marcarCaucaoPagoArquivar()
4518: desarquivarFicha()
4536: deliveryInspectionHtml()
4575: uploadDeliveryPhotos()
4602: delDeliveryPhoto()
4620: addCauDesconto()
4645: puxarMultaCaucao()
4666: delCauDesconto()
4688: dfCauDescontosHtml()
4721: dfContratoRender()
4765: encerrarContratoConfirmFicha()
4772: renderMasterPanel()
4937: renderArchivedDrivers()
4982: handleAddVehicle()
5022: deleteVehicle()
5023: cancelDeleteVehicle()
5025: confirmDeleteVehicle()
5049: abrirEditarVeiculo()
5071: evReadStoredCrlv()
5096: evReadChosenCrlv()
5112: fecharEditarVeiculo()
5113: salvarEditarVeiculo()
5150: drvCauMostra()
5157: drvCauLer()
5165: handleAddDriver()
5243: marcarSituacao()
5253: updateDriverPaymentStatus()
5264: cobrancaAberta()
5268: proximoDiaISO()
5269: mudarDiaPagamento()
5282: tirarEncargos()
5303: aplicarDiaPagamento()
5333: deleteDriver()
5334: cancelDeleteDriver()
5336: confirmDeleteDriver()
5358: isImageFile()
5360: prepareFile()
5382: uploadFile()
5393: fileUrl()
5404: downloadName()
5408: renderFilePreview()
5428: renderPdfToCanvas()
5455: viewDoc()
5476: **DINHEIRO**
5477: parseMoney()
5486: fmtCentavos()
5490: mascaraCentavos()
5508: fmtMoney()
5509: fmtDate()
5510: todayISO()
5512: **CONFIGURAÇÕES (Gemini e Google Drive)**
5514: loadConfigStatus()
5519: paintConfig()
5524: fillOwnerVehicleSelect()
5530: saveOwnerVehicle()
5552: locadorMerged()
5565: getLocadoresList()
5585: locadorForVehicle()
5594: fillLocadorSettings()
5614: cfgOnLocadorChange()
5615: upsertLocadorInList()
5645: deleteLocadorSetting()
5661: saveLocadorSettings()
5689: openSettings()
5706: fillWhatsLocadora()
5714: salvarWhatsLocadora()
5725: closeSettings()
5726: saveConfig()
5736: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5737: renderAsaasDrivers()
5764: toggleDriverAsaas()
5796: getAtrasoCfg()
5800: fillAtrasoCfg()
5807: saveAtrasoCfg()
5824: atrasoDataBR()
5829: atrasoPrazoUtil()
5836: calcEncargosAtraso()
5855: ehLinhaEncargo()
5856: calcAtrasoMotorista()
5886: atualizarPixAtraso()
5899: loadAsaasInfo()
5913: saveAsaas()
5921: testarAsaas()
5928: copiarAsaas()
5932: testDrive()
5939: resyncDrive()
5947: **FICHA DO MOTORISTA**
5950: openDriverFile()
5982: closeDriverFile()
5984: saveDriverFile()
6051: aiFillDriver()
6090: **CONTROLE FINANCEIRO**
6091: finRange()
6108: dayBR()
6109: inRange()
6111: onFinPeriodChange()
6117: fillFinFilters()
6125: clearFinFilters()
6129: updateFinFilterCount()
6138: openFinance()
6144: switchFinTab()
6155: finCardBtn()
6163: closeFinCardDetail()
6164: closeFinance()
6166: collectRentFinData()
6217: renderFinance()
6275: openFinCardDetail()
6482: openFinExtrato()
6576: renderFinExtratoView()
6657: openFinExtratoReport()
6674: renderFinGrafico()
6694: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6696: okEmail()
6698: openEmailCompose()
6719: closeEmailCompose()
6720: sendEmailCompose()
6735: emailRecibo()
6740: emailIA()
6748: **RELATÓRIO DO FINANCEIRO**
6750: finFiltersText()
6755: finPeriodText()
6762: buildReportHtml()
6784: openFinReport()
6794: closeFinReport()
6795: printFinReport()
6799: shareFinReport()
6809: emailFinReport()
6815: **DESPESAS DO VEÍCULO**
6817: openExpenses()
6829: closeExpenses()
6830: fillExpenseTypes()
6835: createExpenseType()
6850: aiReadExpense()
6882: renderExpenses()
6904: saveExpense()
6931: deleteExpense()
6960: inspSlotLabel()
6963: normalizeInspDbSlot()
6966: photoDamageBadge()
6975: buildVehicleInspectionReport()
7012: copyVehicleInspectionText()
7020: photoCard()
7062: inspectionHtml()
7142: hydrateImages()
7148: openInspection()
7156: closeInspection()
7160: renderInspectionModal()
7167: uploadInspection()
7224: deleteInspectionPhoto()
7244: fmtDue()
7250: nextDueLocal()
7261: openNewPix()
7291: **CAUÇÃO DO MOTORISTA**
7292: cauOf()
7293: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7294: devOf()
7295: devCobrancas()
7297: devPrevisao()
7305: dfDevRender()
7332: dfDevIr()
7333: dfDevSalvar()
7338: dfDevAvisar()
7344: dfDevDesfazer()
7348: dfDevReceber()
7357: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7361: cauPlano()
7369: cauParcela()
7376: cauParcelasTexto()
7380: cauNext()
7387: dfCauFill()
7397: dfCauCalc()
7425: dfCauRead()
7438: expTypeName()
7442: driverFinVehicleId()
7454: cauEntradaItem()
7468: cauPagoDespesaItem()
7483: **CAUÇÃO: quanto já foi pago**
7485: cauStatus()
7495: obsResumoHtml()
7496: cauResumoHtml()
7501: **MULTAS E OUTRAS DESPESAS**
7502: multasOf()
7504: multaPagaAuto()
7509: multasAbertas()
7510: multasPendentes()
7511: multasResumoHtml()
7519: cobOf()
7520: dfCobFill()
7526: dfCobRead()
7529: dfCobInfo()
7539: cobResumoHtml()
7543: ajustesOf()
7547: ajusteVale()
7548: isoDia()
7550: vencProxima()
7551: previsaoProxima()
7565: previsaoHtml()
7569: dfAjRender()
7575: addAjuste()
7584: delAjuste()
7589: abrirAjustes()
7590: renderProxCobrancas()
7596: savePixExtra()
7604: dfMultFill()
7612: fdPaga()
7613: dfMultRender()
7622: toggleMultas()
7629: addMulta()
7639: delMulta()
7647: multaPaga()
7656: renderDriverExtras()
7684: mondayAfter()
7692: renderDriverProfileExtras()
7758: semanaDoPix()
7764: **MEUS RECIBOS (área do motorista)**
7766: meusRecibosLista()
7770: reciboRowHtml()
7778: renderEncerradoRecibos()
7783: openMeuReciboDireto()
7787: abrirAvisoDev()
7793: fecharAvisoDev()
7794: avisoDevTexto()
7801: enviarAvisoDev()
7821: openMeusRecibos()
7828: closeMeusRecibos()
7829: reciboPdfHtml()
7840: verMeuRecibo()
7847: voltarMeusRecibos()
7848: pdfMeuRecibo()
7852: shareMeuRecibo()
7861: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
7862: editVehicleRent()
7879: nextParcel()
7885: fillNewPixValues()
7921: newPixParts()
7952: **PERÍODO E VENCIMENTO DA COBRANÇA**
7953: dataISO()
7954: dataDe()
7955: dataMais()
7956: dataBR()
7957: diasEntre()
7958: isoSP()
7959: pixPeriodo()
7966: pixDesc()
7967: pixDiasPeriodo()
7972: marcarAjustesPorVenc()
7977: pixDatasNovo()
7986: pixDatasMudou()
7997: pixAluguelProporcional()
8005: pixPeriodoInfo()
8018: pixAddLinha()
8025: pixLinhas()
8027: descSoma()
8037: calcNewPix()
8046: **RECIBO DE PAGAMENTO**
8050: receiptValue()
8051: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8052: atrasoDados()
8056: cobrarAtraso()
8073: allocatePix()
8092: reciboData()
8115: fmtDateTimeBR()
8116: reciboTexto()
8167: openRecibo()
8184: closeRecibo()
8185: **CORRIGIR RECIBO**
8187: corrigirLinhaHtml()
8197: openCorrigirRecibo()
8220: closeCorrigirRecibo()
8221: corrigirLer()
8227: corrigirSoma()
8234: salvarCorrigirRecibo()
8251: copyRecibo()
8256: reciboCanvas()
8273: reciboPdfBlob()
8291: shareReciboPdf()
8307: rotularTabelas()
8325: areaAberta()
8326: markAreas()
8336: closeAreas()
8340: toggleArea()
8348: dobraSalva()
8349: setDobra()
8354: toggleDobra()
8361: dobraTopo()
8368: renderMasterResumo()
8382: renderMasterTopo()
8404: loadIA()
8426: updateIABadge()
8431: loadIASetting()
8437: paintIASwitch()
8443: toggleIA()
8450: loadRobo()
8459: iaPrepararQr()
8464: paintRobo()
8493: pedirCodigoRobo()
8502: toggleRobo()
8517: iaTodosGerar()
8535: iaTodosCancelar()
8539: iaTodosConfirmar()
8553: loadIARules()
8558: iaAbrirPdf()
8564: renderIARules()
8568: saveIARules()
8573: addIARule()
8578: delIARule()
8582: openIA()
8597: closeIA()
8598: iaShow()
8599: iaPhone()
8604: renderIA()
8646: iaAprovar()
8655: iaPhone2()
8656: iaSend()
8687: iaMark()
8698: iaDelete()
8709: openPixArea()
8718: closePixArea()
8719: renderPixArea()
8759: irParaMotorista()
8770: openEditPix()
8799: deletePix()
8811: closeNewPix()
8813: saveNewPix()
8904: pushSupported()
8905: isIOS()
8906: isStandalone()
8907: b64ToBytes()
8913: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
8918: notifStatus()
8926: stepsList()
8930: notifHelpHtml()
8964: renderNotifModal()
8976: checkDriverNotifications()
9009: activateFromModal()
9022: refreshNotifButton()
9041: subscribePush()
9056: enableNotifications()
9076: closeDocViewer()
9084: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9096: allFeaturesOn()
9097: feat()
9098: loadDriverFeatures()
9105: saveDriverFeatures()
9110: drawFeatureToggles()
9125: setAllFeatures()
9136: applyDriverFeatures()
9151: **PIX: conferência do código e QR code desenhado no aparelho**
9152: crc16()
9160: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9162: pixTxt()
9163: pixCampo()
9164: pixGerarCodigo()
9174: pixAutoLigado()
9175: pixAutoMudou()
9180: gerarPixAuto()
9196: pixRecebedorCarregar()
9207: pixRecebedorGuardar()
9214: pixValid()
9220: renderPixQr()
9230: previewNewPixQr()
9240: **FOTO DO MOTORISTA (recortada da CNH)**
9241: photoPath()
9242: fileToCanvas()
9261: cropPhoto()
9275: savePhoto()
9280: photoBoxFrom()
9286: fillAvatar()
9297: fillAvatars()
9310: storedFile()
9317: photoFromCnh()
9329: **FOTO DO PERFIL ACOMPANHA A CNH**
9332: cnhStamp()
9333: photoFiles()
9341: avatarPath()
9346: syncCnhPhotos()
9370: pickImage()
9373: changeDriverPhoto()
9389: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9391: uploadTmp()
9398: clearTmp()
9403: aiReadFiles()
9409: okDateISO()
9411: noAccents()
9413: makeUsername()
9422: titleCase()
9423: syncNewDriverAccess()
9429: setNewDriverPhoto()
9434: pickNewDriverPhoto()
9438: resetNewDriverForm()
9446: newDriverDocChosen()
9480: anoCrlv()
9484: formatVehicleBrand()
9489: inferVehicleBrand()
9498: normalizeCrlvFields()
9517: applyCrlvFields()
9530: aiReadCrlv()
9544: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9545: sendWelcomeEmail()
9551: showCredentials()
9562: demoAssistente()
9581: **PERGUNTAR À IA (ÁREA IA, só o master)**
9585: iaChatReset()
9586: iaNorm()
9587: iaAcha()
9593: iaVeicTxt()
9594: iaCamposVeic()
9595: iaDataOk()
9596: iaOpcoes()
9597: iaTodosMotoristas()
9601: iaFerramenta()
9696: renderIAChat()
9713: iaChatDica()
9714: iaChatEnviar()
9749: iaChatNota()
9750: iaCancelarCartao()
9751: iaConfirmarCartao()
9796: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
9797: syncAppFinState()
9806: renderAppEarnings()
9886: saveAppEarning()
9913: workDayISO()
9914: paintDayOff()
9923: renderDayOff()
9930: setDayOff()
9940: aiReadEarning()
9973: **DESPESAS DO APLICATIVO**
9975: appExpCustomTypes()
9976: fillAppExpTypes()
9983: onAppExpTypeChange()
9988: saveAppExpense()
10013: deleteAppExpense()
10022: deleteAppEarning()
10119: loadTermsAcceptances()
10131: termsOf()
10132: currentAcceptance()
10133: needsTermsAcceptance()
10136: fmtDateTime()
10139: termsPlainText()
10143: termsHash()
10151: openTermsGate()
10174: termsGateCheck()
10182: acceptTerms()
10202: acceptanceHtml()
10213: openTermsViewer()
10231: closeTerms()
10237: downloadTermsCopy()
10258: termsBadgeMaster()
10265: termsMasterDetail()
10306: renderTermsSetupBanner()
10319: copyTermsSql()
10329: cnhExpired()
10330: cnhWaiting()
10331: onlyDigits()
10332: normName()
10334: verifyCnh()
10346: renderCnhBanner()
10364: sendNewCnh()
10412: cnhBadgeMaster()
10420: applyPendingCnh()
10428: autoReadNewCnhs()
10446: cnhPendingHtml()
10460: recheckPendingCnh()
10470: rejectPendingCnh()
10480: showContractDoc()
10598: inspectPdfSignaturesBytes()
10617: readPdfFileAsBase64AndInspect()
10632: govBrSignersList()
10644: renderGovBrFlowBox()
10696: driverGovBrBlockHtml()
10725: govBrPublicAppBaseUrl()
10729: createGovBrInvite()
10761: submitMasterGovBrPdf()
10782: submitDriverGovBrPdf()
10801: loadGovBrInvitePage()
10872: submitGovBrInvitePdf()
10891: exitGovBrInviteToLogin()
10910: contractPeriodLabel()
10911: contractStatusBadge()
10915: pdfSafeText()
10927: contractPdfFileName()
10936: cwBuildDepositChargeText()
10978: cwBuildDepositClauseText()
10990: lcClauseStart()
10997: buildDefaultClauses()
11069: generateContractPdfBytes()
11088: drawHeader()
11093: newPage()
11100: ensureSpace()
11103: wrapLines()
11127: drawJustifiedLine()
11393: renderContractsTab()
11447: renderDriverRentalContractsBox()
11506: openContractForDriver()
11513: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11515: closeContractWizard()
11516: cwPopulateSelects()
11524: cwPopulateLocadores()
11536: cwOnLocadorChange()
11545: defaultWitness1ForLocador()
11553: cwApplyDefaultWitness1()
11566: cwFillLocador()
11575: cwFillDepositFromDriver()
11603: cwFillDepositFromComercial()
11625: cwSyncClauseIdx()
11634: cwSyncDepositClauseOnly()
11635: cwUpdateTrialPreview()
11651: cwDepCalc()
11696: cwApplyDriverContractDefaults()
11713: cwFillDriver()
11732: cwUpdateCrlvBar()
11741: cwNeedsCrlvFill()
11745: cwRefreshMissingBoxIfVisible()
11754: cwReadVehicleCrlv()
11803: cwReadCurrentVehicleCrlv()
11809: cwFillVehicle()
11831: cwOnDriverChange()
11847: cwOnVehicleChange()
11860: cwDefaultChecklist()
11865: cwToggleVistoriaFields()
11870: cwRenderInspChecklist()
11889: cwRenderInspDamagesSummary()
11903: cwRenderInspPhotos()
11940: cwUpdateInspPhotoDamage()
11948: cwSyncVistoriaFromVehicle()
11965: cwImportSavedPhotos()
11981: cwUploadInspPhotos()
12021: cwAnalyzeInspWithAI()
12030: cwReadSnapshot()
12089: cwRenderClausesEditor()
12099: cwRebuildClauses()
12107: cwRenderPreview()
12162: cwTogglePreview()
12167: validateContractForEmission()
12184: openContractWizard()
12319: cwSyncSources()
12374: logContractHistory()
12383: persistContract()
12474: saveContractDraft()
12475: emitContract()
12477: ensureContractPdfBlob()
12488: downloadContractPdf()
12500: printContractPdf()
12513: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12514: closeContractDetail()
12515: openContractDetail()
12588: saveContractSignatures()
12615: uploadSignedContractFile()
12637: terminateContractPrompt()
12652: clearDriverPathsIfMatching()
12662: cancelContractPrompt()
12678: deleteContractPrompt()
12732: inspectionTypeBadge()
12736: inspectionStatusBadge()
12740: inspectionPdfFileName()
12747: switchContractsSubtab()
12760: renderInspectionsTab()
12820: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
12821: runInspectionBatchAI()
12844: promptInspectionDamageConfirmation()
12922: processInspectionPhotosWithAI()
12978: analyzeSavedInspectionPhotos()
12994: renameInspectionPhoto()
13010: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13013: closeInspectionWizard()
13014: openInspectionWizard()
13078: iwCollectSavedPhotosFor()
13111: iwPopulateContractsAndBase()
13134: iwSyncHeaderAndLegal()
13146: iwOnTypeChange()
13152: iwOnVehicleChange()
13170: iwOnDriverChange()
13175: iwOnContractChange()
13182: iwImportSavedPhotos()
13193: iwUploadPhotos()
13246: iwResolveEntregaBaseline()
13267: iwRunAIOnList()
13293: iwAnalyzeWithAI()
13300: iwRenderPhotos()
13339: iwUpdatePhotoField()
13344: iwUpdatePhotoDamage()
13352: iwRemovePhoto()
13358: iwRenderDamagesSummary()
13373: iwRenderComparison()
13392: iwRenderChecklist()
13411: persistInspectionTerm()
13514: saveInspectionDraft()
13515: emitInspectionTerm()
13517: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13518: blobToEmbeddableJpeg()
13548: embedBlobIntoPdf()
13561: generateInspectionPdfBytes()
13761: ensureInspectionPdfBlob()
13771: downloadInspectionPdf()
13783: printInspectionPdf()
13796: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
13797: closeInspectionDetail()
13798: openInspectionDetail()
13858: saveInspectionSignatures()
13884: uploadSignedInspectionFile()
13906: cancelInspectionPrompt()

## sw.js (61 linhas)

(sem itens)

## robo-whatsapp/nucleo.js (784 linhas)

26: mascarar()
29: numeroBR()
35: empacotar()
45: credsValido()
50: abrirPacote()
64: abrirConteudo()
74: textoDe()
83: contatoOculto()
86: novoIdRobo()
87: ehDoRobo()
90: numeroDoJid()
92: soBrasil()
95: organizarPix()
102: criarRobo()
105: hora()
106: log()
116: pareado()
117: limparLocal()
119: motoraBruto()
130: motora()
136: avisarErroPareamento()
138: *conexão guardada no Supabase*
139: existeGuardada()
140: restaurar()
174: guardar()
202: agendarBackup()
208: *conexão com o WhatsApp*
209: agendarAbrir()
214: backoff()
219: falhaAoAbrir()
221: soltarSocket()
228: abrir()
259: *conversa que já existia (pedido do dono, 04/11/2026)*
263: aoHistorico()
271: conversaAntiga()
283: aoMudar()
312: esquecerConexao()
318: aoCair()
334: reabrirQr()
359: *conectar pelo número*
360: verificarPareamento()
401: *fila de envio*
403: mandar()
414: conteudoDe()
421: enviar()
438: enviarCopias()
460: marcarEnviada()
467: verReinicio()
478: sinalDeVida()
491: ciclo()
526: *mensagens recebidas (comprovante de motorista e resposta do dono)*
529: aoReceber()
536: telefoneDe()
545: avisarArquivoSemNumero()
552: comRepeticao()
560: responder()
565: tratarRecebida()
622: *atendimento de número desconhecido (saudação, aviso à Dara e conversa intermediada)*
624: destino()
632: encaminhar()
637: ouvirDono()
649: entregarAtendimento()
674: pessoaRespondeu()
687: chamarDara()
710: cicloAtendimento()
715: receberArquivo()
734: *página do QR*
735: pagina()
749: *laços*
750: repetir()
757: iniciar()
768: encerrar()

## robo-whatsapp/robo.js (28 linhas)

(sem itens)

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

## supabase/functions/motora-asaas/index.ts (656 linhas)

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
107: atrasoDataBR()
112: atrasoPrazoUtil()
119: calcEncargosAtraso()
137: ehLinhaEncargo()
139: cobrarMotorista()
152: *valores (mesma regra do Novo Pix)*
180: *QR code Pix estático com o valor da semana (sem taxa até 100 Pix/mês)*
183: *atualiza o motorista (o banco cria o histórico e a data de pagamento sozinho)*
204: criarQrAsaasEUpload()
227: saldoAbertoMotorista()
287: salvarQrParcialNoPerfil()
298: atualizarQrAtrasoMotorista()
332: cobrarTodos()
363: *pagamento recebido*
364: quemPagou()
387: pagamentoRecebido()
477: usuarioAuth()
486: ehMaster()
491: pixParcialMotorista()
550: autorizarParcial()
591: preparar()
592: limpa()
627: acao "pix_parcial"
630: acao "autorizar_parcial"
635: acao "preparar"
638: acao "atualizar_atraso"
649: acao "cobrar"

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

## supabase/functions/motora-dono/index.ts (471 linhas)

9: serviceKey()
15: json()
16: secret()
22: brl()
23: hoje()
24: diaBR()
25: fmtDia()
26: norm()
27: dataOk()
28: num()
29: veicTxt()
30: dig()
39: opcoes()
46: dados()
56: distribui()
66: soma()
69: formaPagar()
98: *as ferramentas: consultar_* respondem; propor_* devolvem {pedido} e nada é gravado aqui*
99: ferramenta()
102: carroDe()
103: umMotorista()
104: umCarro()
127: s()
168: pede()
242: mudaExtra()
247: falha()
248: executar()
292: s()
293: obj()
322: instrucoes()
339: lerDecisao()
341: aparar()
346: salvar()
349: atender()
412: *áudio: a IA ouve o dono e responde falando (sempre com modelos alternativos). A palavra secreta nunca vale por áudio*
413: transcreve()
418: fala()
435: mp3()

## supabase/functions/motora-lembretes/index.ts (367 linhas)

15: serviceKey()
21: json()
22: brl()
28: cauParcela()
37: ajusteVale()
40: tirarAjustes()
46: secret()
51: hojeBR()
52: diaBR()
53: proximoDia()
60: previsao()
74: formaAuto()
76: avisoDono()
101: avisoMotorista()
124: r2()
125: atrasoDataBR()
130: atrasoPrazoUtil()
137: calcEncargosAtraso()
155: ehLinhaEncargo()
158: emAberto()
181: avisoAtraso()
204: **4) PIX AUTOMÁTICO DO MOTORA**
206: crc16()
211: campo()
212: txtPix()
213: codigoPix()
220: chaveNormal()
227: proximaParcela()
235: pixAutomatico()
242: *valores (mesma regra do Novo Pix e do Asaas)*
269: *atualiza o motorista (o banco cria o histórico e a data de pagamento sozinho)*
290: pixAutoTodos()
314: enviar()
323: lembrar()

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

## supabase/functions/motora-push/index.ts (443 linhas)

12: serviceKey()
23: json()
25: secret()
31: vapid()
45: copiaWhatsAppDono()
55: sendTo()
75: masterIds()
80: fmtDue()
84: fmtDia()
87: safeUrl()
89: **ÁREA IA (mensagens de WhatsApp)**
90: brl()
92: pixKey()
99: setting()
103: iaAtiva()
105: roboFuncionando()
111: baseMessage()
115: textoNovoPix()
122: regrasDono()
127: lerMensagem()
136: iaEscreve()
153: iaReescreveTodos()
167: motoristasDoAviso()
173: reciboDados()
198: gerarPdfRecibo()
202: limpa()
222: queueWhatsApp()
247: norm()
270: **fim da Área IA**
276: textoBoasVindas()
300: sendToDriver()
313: type "public_key"
322: type "sunday"
330: type "recibo_teste"
334: type "master_alert"
338: type "driver_alert"
350: type "test"
358: type "aprovar_msg"
369: type "todos_rascunho"
377: type "todos_enviar"
387: type "new_pix"
399: type "boas_vindas"
414: type "cobranca"

## supabase/functions/motora-qr-asaas/index.ts (28 linhas)

5: serviceKey()
11: json()

## supabase/functions/motora-robo/comandos.ts (226 linhas)

3: chaveFone()
10: chaveContato()
18: lerComando()
23: norm()
27: escolher()
32: nomeNoInicio()
41: lista()
54: extensao()
63: *atendimento de número desconhecido*
64: foneBonito()
73: primeiroNome()
76: saudacao()
82: textoDara()
86: promptDara()
98: lerMensagemIA()
107: avisoDaraValido()
112: *a IA tira dúvidas de quem quer alugar, só com os dados do app*
114: reais()
116: ofertaVeiculo()
123: promptCliente()
138: lerRespostaCliente()
148: valoresConferem()
155: textoDaraSim()
159: lerDecisao()
165: promptResumo()
170: lerResumo()
178: *urgência da mensagem do motorista: quanto mais urgente, mais rápido chama a Dara*
184: nivelPorPalavras()
191: promptNivel()
201: lerNivel()
210: textoDaraMotorista()
216: escolherConversa()

## supabase/functions/motora-robo/gemini.ts (49 linhas)

6: modelosGemini()

## supabase/functions/motora-robo/index.ts (461 linhas)

15: serviceKey()
21: json()
24: secret()
29: ehDono()
34: motoristaDoFone()
43: nivelDaMensagem()
56: resumoDe()
67: respostaCliente()
80: aceita()
86: falaCliente()
92: avisoDara()
96: aceita()
110: acao "pendentes"
121: conta()
148: acao "freio"
158: acao "enviada"
164: acao "falhou"
176: *mensagens RECEBIDAS: só valem com o envio automático ligado*
179: *número desconhecido: saúda, em 3 min sem resposta chama a Dara e intermedia a conversa*
181: rotulo()
182: acao "atendimento"
305: acao "audio_dono"
310: acao "locadora_respondeu"
316: acao "atendimento_fila"
347: acao "atendimento_ok"
356: acao "atendimento_falhou"
361: acao "mensagem"
385: acao "comprovante_url"
404: acao "comprovante_salvar"
414: acao "comprovante_sem_numero"
419: acao "qr"
426: acao "parear_ver"
430: acao "parear_codigo"
437: acao "sessao_existe"
441: acao "sessao_enviar"
446: acao "sessao_baixar"
451: acao "sessao_apagar"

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
