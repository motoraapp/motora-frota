# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 02/12/2026, 20:04:29. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (13918 linhas)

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
4938: renderArchivedDrivers()
4983: handleAddVehicle()
5023: deleteVehicle()
5024: cancelDeleteVehicle()
5026: confirmDeleteVehicle()
5050: abrirEditarVeiculo()
5072: evReadStoredCrlv()
5097: evReadChosenCrlv()
5113: fecharEditarVeiculo()
5114: salvarEditarVeiculo()
5151: drvCauMostra()
5158: drvCauLer()
5166: handleAddDriver()
5244: marcarSituacao()
5254: updateDriverPaymentStatus()
5265: cobrancaAberta()
5269: proximoDiaISO()
5270: mudarDiaPagamento()
5283: tirarEncargos()
5304: aplicarDiaPagamento()
5334: deleteDriver()
5335: cancelDeleteDriver()
5337: confirmDeleteDriver()
5359: isImageFile()
5361: prepareFile()
5383: uploadFile()
5394: fileUrl()
5405: downloadName()
5409: renderFilePreview()
5429: renderPdfToCanvas()
5456: viewDoc()
5477: **DINHEIRO**
5478: parseMoney()
5487: fmtCentavos()
5491: mascaraCentavos()
5509: fmtMoney()
5510: fmtDate()
5511: todayISO()
5513: **CONFIGURAÇÕES (Gemini e Google Drive)**
5515: loadConfigStatus()
5520: paintConfig()
5525: fillOwnerVehicleSelect()
5531: saveOwnerVehicle()
5553: locadorMerged()
5566: getLocadoresList()
5586: locadorForVehicle()
5595: fillLocadorSettings()
5615: cfgOnLocadorChange()
5616: upsertLocadorInList()
5646: deleteLocadorSetting()
5662: saveLocadorSettings()
5690: openSettings()
5707: fillWhatsLocadora()
5715: salvarWhatsLocadora()
5726: closeSettings()
5727: saveConfig()
5737: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5738: renderAsaasDrivers()
5765: toggleDriverAsaas()
5797: getAtrasoCfg()
5801: fillAtrasoCfg()
5808: saveAtrasoCfg()
5825: atrasoDataBR()
5830: atrasoPrazoUtil()
5837: calcEncargosAtraso()
5856: ehLinhaEncargo()
5857: calcAtrasoMotorista()
5887: atualizarPixAtraso()
5900: loadAsaasInfo()
5914: saveAsaas()
5922: testarAsaas()
5929: copiarAsaas()
5933: testDrive()
5940: resyncDrive()
5948: **FICHA DO MOTORISTA**
5951: openDriverFile()
5983: closeDriverFile()
5985: saveDriverFile()
6052: aiFillDriver()
6091: **CONTROLE FINANCEIRO**
6092: finRange()
6109: dayBR()
6110: inRange()
6112: onFinPeriodChange()
6118: fillFinFilters()
6126: clearFinFilters()
6130: updateFinFilterCount()
6139: openFinance()
6145: switchFinTab()
6156: finCardBtn()
6164: closeFinCardDetail()
6165: closeFinance()
6167: collectRentFinData()
6218: renderFinance()
6276: openFinCardDetail()
6483: openFinExtrato()
6577: renderFinExtratoView()
6658: openFinExtratoReport()
6675: renderFinGrafico()
6695: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6697: okEmail()
6699: openEmailCompose()
6720: closeEmailCompose()
6721: sendEmailCompose()
6736: emailRecibo()
6741: emailIA()
6749: **RELATÓRIO DO FINANCEIRO**
6751: finFiltersText()
6756: finPeriodText()
6763: buildReportHtml()
6785: openFinReport()
6795: closeFinReport()
6796: printFinReport()
6800: shareFinReport()
6810: emailFinReport()
6816: **DESPESAS DO VEÍCULO**
6818: openExpenses()
6830: closeExpenses()
6831: fillExpenseTypes()
6836: createExpenseType()
6851: aiReadExpense()
6883: renderExpenses()
6905: saveExpense()
6932: deleteExpense()
6961: inspSlotLabel()
6964: normalizeInspDbSlot()
6967: photoDamageBadge()
6976: buildVehicleInspectionReport()
7013: copyVehicleInspectionText()
7021: photoCard()
7063: inspectionHtml()
7143: hydrateImages()
7149: openInspection()
7157: closeInspection()
7161: renderInspectionModal()
7168: uploadInspection()
7225: deleteInspectionPhoto()
7245: fmtDue()
7251: nextDueLocal()
7262: openNewPix()
7292: **CAUÇÃO DO MOTORISTA**
7293: cauOf()
7294: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7295: devOf()
7296: devCobrancas()
7298: devPrevisao()
7306: dfDevRender()
7333: dfDevIr()
7334: dfDevSalvar()
7339: dfDevAvisar()
7345: dfDevDesfazer()
7349: dfDevReceber()
7358: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7362: cauPlano()
7370: cauParcela()
7377: cauParcelasTexto()
7381: cauNext()
7388: dfCauFill()
7398: dfCauCalc()
7426: dfCauRead()
7439: expTypeName()
7443: driverFinVehicleId()
7455: cauEntradaItem()
7469: cauPagoDespesaItem()
7484: **CAUÇÃO: quanto já foi pago**
7486: cauStatus()
7496: obsResumoHtml()
7497: cauResumoHtml()
7502: **MULTAS E OUTRAS DESPESAS**
7503: multasOf()
7505: multaPagaAuto()
7510: multasAbertas()
7511: multasPendentes()
7512: multasResumoHtml()
7520: cobOf()
7521: dfCobFill()
7527: dfCobRead()
7530: dfCobInfo()
7540: cobResumoHtml()
7544: ajustesOf()
7548: ajusteVale()
7549: isoDia()
7551: vencProxima()
7552: previsaoProxima()
7566: previsaoHtml()
7570: dfAjRender()
7576: addAjuste()
7585: delAjuste()
7590: abrirAjustes()
7591: renderProxCobrancas()
7597: savePixExtra()
7605: dfMultFill()
7613: fdPaga()
7614: dfMultRender()
7623: toggleMultas()
7630: addMulta()
7640: delMulta()
7648: multaPaga()
7657: renderDriverExtras()
7685: mondayAfter()
7693: renderDriverProfileExtras()
7759: semanaDoPix()
7765: **MEUS RECIBOS (área do motorista)**
7767: meusRecibosLista()
7771: reciboRowHtml()
7779: renderEncerradoRecibos()
7784: openMeuReciboDireto()
7788: abrirAvisoDev()
7794: fecharAvisoDev()
7795: avisoDevTexto()
7802: enviarAvisoDev()
7822: openMeusRecibos()
7829: closeMeusRecibos()
7830: reciboPdfHtml()
7841: verMeuRecibo()
7848: voltarMeusRecibos()
7849: pdfMeuRecibo()
7853: shareMeuRecibo()
7862: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
7863: editVehicleRent()
7880: nextParcel()
7886: fillNewPixValues()
7922: newPixParts()
7953: **PERÍODO E VENCIMENTO DA COBRANÇA**
7954: dataISO()
7955: dataDe()
7956: dataMais()
7957: dataBR()
7958: diasEntre()
7959: isoSP()
7960: pixPeriodo()
7967: pixDesc()
7968: pixDiasPeriodo()
7973: marcarAjustesPorVenc()
7978: pixDatasNovo()
7987: pixDatasMudou()
7998: pixAluguelProporcional()
8006: pixPeriodoInfo()
8019: pixAddLinha()
8026: pixLinhas()
8028: descSoma()
8038: calcNewPix()
8047: **RECIBO DE PAGAMENTO**
8051: receiptValue()
8052: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8053: atrasoDados()
8057: cobrarAtraso()
8074: allocatePix()
8093: reciboData()
8116: fmtDateTimeBR()
8117: reciboTexto()
8168: openRecibo()
8185: closeRecibo()
8186: **CORRIGIR RECIBO**
8188: corrigirLinhaHtml()
8198: openCorrigirRecibo()
8221: closeCorrigirRecibo()
8222: corrigirLer()
8228: corrigirSoma()
8235: salvarCorrigirRecibo()
8252: copyRecibo()
8257: reciboCanvas()
8274: reciboPdfBlob()
8292: shareReciboPdf()
8308: rotularTabelas()
8326: areaAberta()
8327: markAreas()
8337: closeAreas()
8341: toggleArea()
8349: dobraSalva()
8350: setDobra()
8355: toggleDobra()
8362: dobraTopo()
8369: renderMasterResumo()
8383: renderMasterTopo()
8405: loadIA()
8427: updateIABadge()
8432: loadIASetting()
8438: paintIASwitch()
8444: toggleIA()
8451: loadRobo()
8460: iaPrepararQr()
8465: paintRobo()
8494: pedirCodigoRobo()
8503: toggleRobo()
8518: iaTodosGerar()
8536: iaTodosCancelar()
8540: iaTodosConfirmar()
8554: loadIARules()
8559: iaAbrirPdf()
8565: renderIARules()
8569: saveIARules()
8574: addIARule()
8579: delIARule()
8583: openIA()
8598: closeIA()
8599: iaShow()
8600: iaPhone()
8605: renderIA()
8647: iaAprovar()
8656: iaPhone2()
8657: iaSend()
8688: iaMark()
8699: iaDelete()
8710: openPixArea()
8719: closePixArea()
8720: renderPixArea()
8765: openEditPix()
8794: deletePix()
8806: closeNewPix()
8808: saveNewPix()
8899: pushSupported()
8900: isIOS()
8901: isStandalone()
8902: b64ToBytes()
8908: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
8913: notifStatus()
8921: stepsList()
8925: notifHelpHtml()
8959: renderNotifModal()
8971: checkDriverNotifications()
9004: activateFromModal()
9017: refreshNotifButton()
9036: subscribePush()
9051: enableNotifications()
9071: closeDocViewer()
9079: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9091: allFeaturesOn()
9092: feat()
9093: loadDriverFeatures()
9100: saveDriverFeatures()
9105: drawFeatureToggles()
9120: setAllFeatures()
9131: applyDriverFeatures()
9146: **PIX: conferência do código e QR code desenhado no aparelho**
9147: crc16()
9155: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9157: pixTxt()
9158: pixCampo()
9159: pixGerarCodigo()
9169: pixAutoLigado()
9170: pixAutoMudou()
9175: gerarPixAuto()
9191: pixRecebedorCarregar()
9202: pixRecebedorGuardar()
9209: pixValid()
9215: renderPixQr()
9225: previewNewPixQr()
9235: **FOTO DO MOTORISTA (recortada da CNH)**
9236: photoPath()
9237: fileToCanvas()
9256: cropPhoto()
9270: savePhoto()
9275: photoBoxFrom()
9281: fillAvatar()
9292: fillAvatars()
9305: storedFile()
9312: photoFromCnh()
9324: **FOTO DO PERFIL ACOMPANHA A CNH**
9327: cnhStamp()
9328: photoFiles()
9336: avatarPath()
9341: syncCnhPhotos()
9365: pickImage()
9368: changeDriverPhoto()
9384: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9386: uploadTmp()
9393: clearTmp()
9398: aiReadFiles()
9404: okDateISO()
9406: noAccents()
9408: makeUsername()
9417: titleCase()
9418: syncNewDriverAccess()
9424: setNewDriverPhoto()
9429: pickNewDriverPhoto()
9433: resetNewDriverForm()
9441: newDriverDocChosen()
9475: anoCrlv()
9479: formatVehicleBrand()
9484: inferVehicleBrand()
9493: normalizeCrlvFields()
9512: applyCrlvFields()
9525: aiReadCrlv()
9539: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9540: sendWelcomeEmail()
9546: showCredentials()
9557: demoAssistente()
9576: **PERGUNTAR À IA (ÁREA IA, só o master)**
9580: iaChatReset()
9581: iaNorm()
9582: iaAcha()
9588: iaVeicTxt()
9589: iaCamposVeic()
9590: iaDataOk()
9591: iaOpcoes()
9592: iaTodosMotoristas()
9596: iaFerramenta()
9691: renderIAChat()
9708: iaChatDica()
9709: iaChatEnviar()
9744: iaChatNota()
9745: iaCancelarCartao()
9746: iaConfirmarCartao()
9791: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
9792: syncAppFinState()
9801: renderAppEarnings()
9881: saveAppEarning()
9908: workDayISO()
9909: paintDayOff()
9918: renderDayOff()
9925: setDayOff()
9935: aiReadEarning()
9968: **DESPESAS DO APLICATIVO**
9970: appExpCustomTypes()
9971: fillAppExpTypes()
9978: onAppExpTypeChange()
9983: saveAppExpense()
10008: deleteAppExpense()
10017: deleteAppEarning()
10114: loadTermsAcceptances()
10126: termsOf()
10127: currentAcceptance()
10128: needsTermsAcceptance()
10131: fmtDateTime()
10134: termsPlainText()
10138: termsHash()
10146: openTermsGate()
10169: termsGateCheck()
10177: acceptTerms()
10197: acceptanceHtml()
10208: openTermsViewer()
10226: closeTerms()
10232: downloadTermsCopy()
10253: termsBadgeMaster()
10260: termsMasterDetail()
10301: renderTermsSetupBanner()
10314: copyTermsSql()
10324: cnhExpired()
10325: cnhWaiting()
10326: onlyDigits()
10327: normName()
10329: verifyCnh()
10341: renderCnhBanner()
10359: sendNewCnh()
10407: cnhBadgeMaster()
10415: applyPendingCnh()
10423: autoReadNewCnhs()
10441: cnhPendingHtml()
10455: recheckPendingCnh()
10465: rejectPendingCnh()
10475: showContractDoc()
10593: inspectPdfSignaturesBytes()
10612: readPdfFileAsBase64AndInspect()
10627: govBrSignersList()
10639: renderGovBrFlowBox()
10691: driverGovBrBlockHtml()
10720: govBrPublicAppBaseUrl()
10724: createGovBrInvite()
10756: submitMasterGovBrPdf()
10777: submitDriverGovBrPdf()
10796: loadGovBrInvitePage()
10867: submitGovBrInvitePdf()
10886: exitGovBrInviteToLogin()
10905: contractPeriodLabel()
10906: contractStatusBadge()
10910: pdfSafeText()
10922: contractPdfFileName()
10931: cwBuildDepositChargeText()
10973: cwBuildDepositClauseText()
10985: lcClauseStart()
10992: buildDefaultClauses()
11064: generateContractPdfBytes()
11083: drawHeader()
11088: newPage()
11095: ensureSpace()
11098: wrapLines()
11122: drawJustifiedLine()
11388: renderContractsTab()
11442: renderDriverRentalContractsBox()
11501: openContractForDriver()
11508: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11510: closeContractWizard()
11511: cwPopulateSelects()
11519: cwPopulateLocadores()
11531: cwOnLocadorChange()
11540: defaultWitness1ForLocador()
11548: cwApplyDefaultWitness1()
11561: cwFillLocador()
11570: cwFillDepositFromDriver()
11598: cwFillDepositFromComercial()
11620: cwSyncClauseIdx()
11629: cwSyncDepositClauseOnly()
11630: cwUpdateTrialPreview()
11646: cwDepCalc()
11691: cwApplyDriverContractDefaults()
11708: cwFillDriver()
11727: cwUpdateCrlvBar()
11736: cwNeedsCrlvFill()
11740: cwRefreshMissingBoxIfVisible()
11749: cwReadVehicleCrlv()
11798: cwReadCurrentVehicleCrlv()
11804: cwFillVehicle()
11826: cwOnDriverChange()
11842: cwOnVehicleChange()
11855: cwDefaultChecklist()
11860: cwToggleVistoriaFields()
11865: cwRenderInspChecklist()
11884: cwRenderInspDamagesSummary()
11898: cwRenderInspPhotos()
11935: cwUpdateInspPhotoDamage()
11943: cwSyncVistoriaFromVehicle()
11960: cwImportSavedPhotos()
11976: cwUploadInspPhotos()
12016: cwAnalyzeInspWithAI()
12025: cwReadSnapshot()
12084: cwRenderClausesEditor()
12094: cwRebuildClauses()
12102: cwRenderPreview()
12157: cwTogglePreview()
12162: validateContractForEmission()
12179: openContractWizard()
12314: cwSyncSources()
12369: logContractHistory()
12378: persistContract()
12469: saveContractDraft()
12470: emitContract()
12472: ensureContractPdfBlob()
12483: downloadContractPdf()
12495: printContractPdf()
12508: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12509: closeContractDetail()
12510: openContractDetail()
12583: saveContractSignatures()
12610: uploadSignedContractFile()
12632: terminateContractPrompt()
12647: clearDriverPathsIfMatching()
12657: cancelContractPrompt()
12673: deleteContractPrompt()
12727: inspectionTypeBadge()
12731: inspectionStatusBadge()
12735: inspectionPdfFileName()
12742: switchContractsSubtab()
12755: renderInspectionsTab()
12815: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
12816: runInspectionBatchAI()
12839: promptInspectionDamageConfirmation()
12917: processInspectionPhotosWithAI()
12973: analyzeSavedInspectionPhotos()
12989: renameInspectionPhoto()
13005: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13008: closeInspectionWizard()
13009: openInspectionWizard()
13073: iwCollectSavedPhotosFor()
13106: iwPopulateContractsAndBase()
13129: iwSyncHeaderAndLegal()
13141: iwOnTypeChange()
13147: iwOnVehicleChange()
13165: iwOnDriverChange()
13170: iwOnContractChange()
13177: iwImportSavedPhotos()
13188: iwUploadPhotos()
13241: iwResolveEntregaBaseline()
13262: iwRunAIOnList()
13288: iwAnalyzeWithAI()
13295: iwRenderPhotos()
13334: iwUpdatePhotoField()
13339: iwUpdatePhotoDamage()
13347: iwRemovePhoto()
13353: iwRenderDamagesSummary()
13368: iwRenderComparison()
13387: iwRenderChecklist()
13406: persistInspectionTerm()
13509: saveInspectionDraft()
13510: emitInspectionTerm()
13512: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13513: blobToEmbeddableJpeg()
13543: embedBlobIntoPdf()
13556: generateInspectionPdfBytes()
13756: ensureInspectionPdfBlob()
13766: downloadInspectionPdf()
13778: printInspectionPdf()
13791: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
13792: closeInspectionDetail()
13793: openInspectionDetail()
13853: saveInspectionSignatures()
13879: uploadSignedInspectionFile()
13901: cancelInspectionPrompt()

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
