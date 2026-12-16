# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 16/12/2026, 09:07:07. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14164 linhas)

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
1514: <!-- FILTROS -->
1564: <!-- DESPESAS DO APLICATIVO (gasolina, alimentação...) -->
1584: <!-- MODAL DESPESAS DO VEÍCULO (MASTER) -->
1585: #modalExpenses
1620: <!-- MODAL NOVO PIX -->
1621: #modalNewPix
1673: <!-- VALORES DA COBRANÇA: aluguel do carro (automático) + acréscimo − desconto -->
1731: <!-- CORRIGIR RECIBO: muda só o texto e o período; valor e comprovante não mudam -->
1732: #modalCorrigirRecibo
1746: <!-- MODAL WIZARD DE CONTRATO DE LOCAÇÃO -->
1747: #modalContractWizard
1763: <!-- Seleção Motorista & Veículo -->
1775: <!-- Locador -->
1796: <!-- Locatário -->
1817: <!-- Veículo -->
1840: <!-- Configuração Comercial -->
1916: <!-- Anexo I: Termo de Vistoria e Entrega Integrado -->
1984: <!-- Cláusulas editáveis -->
1996: <!-- Prévia -->
2010: <!-- MODAL DETALHE, ASSINATURAS E HISTÓRICO DO CONTRATO -->
2011: #modalContractDetail
2024: <!-- MODAL GERADOR DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO) -->
2025: #modalInspectionTerm
2086: <!-- Fotos da vistoria (lote + reuso + análise IA + confirmação obrigatória de avarias) -->
2109: <!-- Resumo de Avarias Confirmadas + Checklist Bilateral + Ressalvas -->
2149: <!-- MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA -->
2150: #modalInspectionTermDetail
2163: <!-- MODAL CONFIRMAÇÃO DE DANO DETECTADO PELA IA (OBRIGATÓRIO ANTES DE NOMEAR) -->
2164: #modalInspDamageConfirm
2179: <!-- MODAL VISUALIZADOR DE DOCUMENTOS/COMPROVANTES -->
2180: #modalDocViewer
2188: #modalDocBody
2189: <!-- Conteúdo pré-visualizado -->
2195: #modalTerms
2209: <!-- NOTIFICAÇÕES TOAST -->
2226: lsGet()
2227: lsSet()
2228: lsDel()
2251: demoLoginRole()
2255: demoId()
2256: demoSave()
2257: demoSaved()
2259: *datas no horário de Brasília*
2260: demoLocal()
2261: demoParts()
2262: demoDay()
2263: demoNextDue()
2268: *dados fictícios (4 meses)*
2269: demoBuild()
2515: *documentos fictícios (imagem gerada na hora)*
2516: *documentos e fotos fictícios (desenhados na hora; campos com AAAA/0000 e tarja "NÃO É REAL")*
2517: demoDocBlob()
2595: *"banco de dados" na memória, com a mesma forma de uso do Supabase*
2596: demoQuery()
2619: out()
2625: run()
2666: demoOnUpdate()
2676: demoOnInsert()
2823: demoClient()
3026: demoStart()
3034: demoStop()
3040: abrirDemo()
3047: trocarDemo()
3052: demoBanner()
3067: toEmail()
3071: showLogin()
3075: esc()
3080: toBRTInput()
3093: parseBRTInputToIso()
3102: dataHoraBR()
3116: uiDialogo()
3164: uiConfirm()
3173: uiPrompt()
3179: friendlyError()
3189: unwrapInvokeResult()
3209: devicePrefs()
3212: saveDevicePrefs()
3215: docRef()
3216: viewDocIdx()
3218: setBusy()
3261: **TEMAS**
3270: currentTheme()
3275: applyTheme()
3276: openThemes()
3286: pickTheme()
3292: toggleDarkMode()
3294: **DESIGN NOVO / ANTIGO (escolhido pelo dono; o dos motoristas fica no banco e vale para todos)**
3296: loadDesignCfg()
3303: applyDesign()
3320: markMasterNav()
3327: fillDesignCfg()
3332: saveDesign()
3346: showToast()
3355: **TROCAR MINHA SENHA (o motorista troca a senha padrão por uma só dele)**
3356: senhaErro()
3357: abrirSenha()
3366: salvarIaCodigo()
3376: fecharSenha()
3377: salvarSenha()
3398: loginUserInput()
3403: loginErro()
3407: verSenha()
3412: handleLogin()
3461: logout()
3480: saveFirstLoginPreferences()
3503: carregarDados()
3535: aplicarDados()
3576: loadAndRender()
3603: autoRefresh()
3642: markUpdated()
3647: reload()
3652: renderApp()
3700: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3703: masterBack()
3705: viewAsDriver()
3727: exitViewAs()
3746: viewOnly()
3747: renderViewAsBanner()
3757: showSection()
3762: withBtn()
3770: toggleDriverStatus()
3779: isOnline()
3781: updateStatusToggleUI()
3794: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
3803: checkApkUpdate()
3818: updateInstallApkButton()
3838: renderDriverPanel()
4107: switchDriverTab()
4122: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4125: parsePixKey()
4129: normalizePixKey()
4137: pixKeyLooksOk()
4145: togglePixKeyFields()
4151: updatePixKeyPlaceholder()
4162: folhaPixAsaas()
4181: fecharFolhaPix()
4182: copiarFolhaPix()
4188: copyPixKey()
4195: copyPixCode()
4207: receiptBadge()
4217: receiptMasterBox()
4244: receiptAction()
4251: confirmReceipt()
4280: rejectReceipt()
4292: recheckReceipt()
4301: uploadReceipt()
4324: switchMasterTab()
4343: maskPhone()
4352: waLink()
4357: allVeh()
4358: allDrv()
4359: chargeVehicleId()
4371: enviarPedidoParcialAsaas()
4387: pedirPixParcial()
4405: restaurarPixTotal()
4411: responderPixParcial()
4435: contrato30Info()
4465: encerrarContrato()
4482: encerrarContratoPrompt()
4495: reativarContrato()
4519: marcarCaucaoPagoArquivar()
4540: desarquivarFicha()
4558: deliveryInspectionHtml()
4597: uploadDeliveryPhotos()
4624: delDeliveryPhoto()
4642: addCauDesconto()
4667: puxarMultaCaucao()
4688: delCauDesconto()
4710: dfCauDescontosHtml()
4743: dfContratoRender()
4787: encerrarContratoConfirmFicha()
4794: renderMasterPanel()
4959: renderArchivedDrivers()
5004: handleAddVehicle()
5044: deleteVehicle()
5045: cancelDeleteVehicle()
5047: confirmDeleteVehicle()
5071: abrirEditarVeiculo()
5093: evReadStoredCrlv()
5118: evReadChosenCrlv()
5134: fecharEditarVeiculo()
5135: salvarEditarVeiculo()
5172: drvCauMostra()
5179: drvCauLer()
5187: handleAddDriver()
5265: marcarSituacao()
5275: updateDriverPaymentStatus()
5286: cobrancaAberta()
5290: proximoDiaISO()
5291: mudarDiaPagamento()
5304: tirarEncargos()
5325: aplicarDiaPagamento()
5355: deleteDriver()
5356: cancelDeleteDriver()
5358: confirmDeleteDriver()
5380: isImageFile()
5382: prepareFile()
5404: uploadFile()
5415: fileUrl()
5426: downloadName()
5430: renderFilePreview()
5450: renderPdfToCanvas()
5477: viewDoc()
5498: **DINHEIRO**
5499: parseMoney()
5508: fmtCentavos()
5512: mascaraCentavos()
5530: fmtMoney()
5531: fmtDate()
5532: todayISO()
5534: **CONFIGURAÇÕES (Gemini e Google Drive)**
5536: loadConfigStatus()
5541: paintConfig()
5546: fillOwnerVehicleSelect()
5552: saveOwnerVehicle()
5574: locadorMerged()
5587: getLocadoresList()
5607: locadorForVehicle()
5616: fillLocadorSettings()
5636: cfgOnLocadorChange()
5637: upsertLocadorInList()
5667: deleteLocadorSetting()
5683: saveLocadorSettings()
5711: openSettings()
5728: fillWhatsLocadora()
5736: salvarWhatsLocadora()
5747: closeSettings()
5748: saveConfig()
5758: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5759: renderAsaasDrivers()
5786: toggleDriverAsaas()
5818: getAtrasoCfg()
5822: fillAtrasoCfg()
5829: saveAtrasoCfg()
5846: atrasoDataBR()
5851: atrasoPrazoUtil()
5858: calcEncargosAtraso()
5877: ehLinhaEncargo()
5878: calcAtrasoMotorista()
5908: atualizarPixAtraso()
5921: loadAsaasInfo()
5935: saveAsaas()
5943: testarAsaas()
5950: copiarAsaas()
5954: testDrive()
5961: resyncDrive()
5969: **FICHA DO MOTORISTA**
5972: openDriverFile()
6004: closeDriverFile()
6006: saveDriverFile()
6073: aiFillDriver()
6112: **CONTROLE FINANCEIRO**
6113: finRange()
6130: dayBR()
6131: inRange()
6133: onFinPeriodChange()
6139: fillFinFilters()
6147: clearFinFilters()
6151: updateFinFilterCount()
6160: openFinance()
6166: switchFinTab()
6177: finCardBtn()
6185: closeFinCardDetail()
6186: closeFinance()
6188: collectRentFinData()
6239: **METAS (02/12/2026, pedido da Dara)**
6243: metaBarra()
6247: metaSituacao()
6252: metaApp()
6283: metaAluguel()
6328: metaProjApp()
6337: metaProjAlu()
6348: metaLinha()
6351: abrirMetaDetalhe()
6423: fecharMetaDetalhe()
6424: renderMetas()
6429: renderFinance()
6488: openFinCardDetail()
6695: openFinExtrato()
6789: renderFinExtratoView()
6870: openFinExtratoReport()
6887: renderFinGrafico()
6907: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6909: okEmail()
6911: openEmailCompose()
6932: closeEmailCompose()
6933: sendEmailCompose()
6948: emailRecibo()
6953: emailIA()
6961: **RELATÓRIO DO FINANCEIRO**
6963: finFiltersText()
6968: finPeriodText()
6975: buildReportHtml()
6997: openFinReport()
7007: closeFinReport()
7008: printFinReport()
7012: shareFinReport()
7022: emailFinReport()
7028: **DESPESAS DO VEÍCULO**
7030: openExpenses()
7042: closeExpenses()
7043: fillExpenseTypes()
7048: createExpenseType()
7063: aiReadExpense()
7095: renderExpenses()
7117: saveExpense()
7144: deleteExpense()
7173: inspSlotLabel()
7176: normalizeInspDbSlot()
7179: photoDamageBadge()
7188: buildVehicleInspectionReport()
7225: copyVehicleInspectionText()
7233: photoCard()
7275: inspectionHtml()
7355: hydrateImages()
7361: openInspection()
7369: closeInspection()
7373: renderInspectionModal()
7380: uploadInspection()
7437: deleteInspectionPhoto()
7457: fmtDue()
7463: nextDueLocal()
7474: openNewPix()
7504: **CAUÇÃO DO MOTORISTA**
7505: cauOf()
7506: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7507: devOf()
7508: devCobrancas()
7510: devPrevisao()
7518: dfDevRender()
7545: dfDevIr()
7546: dfDevSalvar()
7551: dfDevAvisar()
7557: dfDevDesfazer()
7561: dfDevReceber()
7570: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7574: cauPlano()
7582: cauParcela()
7589: cauParcelasTexto()
7593: cauNext()
7600: dfCauFill()
7610: dfCauCalc()
7638: dfCauRead()
7651: expTypeName()
7655: driverFinVehicleId()
7667: cauEntradaItem()
7681: cauPagoDespesaItem()
7696: **CAUÇÃO: quanto já foi pago**
7698: cauStatus()
7708: obsResumoHtml()
7709: cauResumoHtml()
7714: **MULTAS E OUTRAS DESPESAS**
7715: multasOf()
7717: multaPagaAuto()
7722: multasAbertas()
7723: multasPendentes()
7724: multasResumoHtml()
7732: cobOf()
7733: dfCobFill()
7739: dfCobRead()
7742: dfCobInfo()
7752: cobResumoHtml()
7756: ajustesOf()
7760: ajusteVale()
7761: isoDia()
7763: vencProxima()
7764: previsaoProxima()
7778: previsaoHtml()
7782: dfAjRender()
7788: addAjuste()
7797: delAjuste()
7802: abrirAjustes()
7803: renderProxCobrancas()
7809: savePixExtra()
7817: dfMultFill()
7825: fdPaga()
7826: dfMultRender()
7835: toggleMultas()
7842: addMulta()
7852: delMulta()
7860: multaPaga()
7869: renderDriverExtras()
7897: mondayAfter()
7905: renderDriverProfileExtras()
7971: semanaDoPix()
7977: **MEUS RECIBOS (área do motorista)**
7979: meusRecibosLista()
7983: reciboRowHtml()
7991: renderEncerradoRecibos()
7996: openMeuReciboDireto()
8000: abrirAvisoDev()
8006: fecharAvisoDev()
8007: avisoDevTexto()
8014: enviarAvisoDev()
8034: openMeusRecibos()
8041: closeMeusRecibos()
8042: reciboPdfHtml()
8053: verMeuRecibo()
8060: voltarMeusRecibos()
8061: pdfMeuRecibo()
8065: shareMeuRecibo()
8074: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
8075: editVehicleRent()
8092: nextParcel()
8098: fillNewPixValues()
8134: newPixParts()
8165: **PERÍODO E VENCIMENTO DA COBRANÇA**
8166: dataISO()
8167: dataDe()
8168: dataMais()
8169: dataBR()
8170: diasEntre()
8171: isoSP()
8172: pixPeriodo()
8179: pixDesc()
8180: pixDiasPeriodo()
8185: marcarAjustesPorVenc()
8190: pixDatasNovo()
8199: pixDatasMudou()
8210: pixAluguelProporcional()
8218: pixPeriodoInfo()
8231: pixAddLinha()
8238: pixLinhas()
8240: descSoma()
8250: calcNewPix()
8259: **RECIBO DE PAGAMENTO**
8263: receiptValue()
8264: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8265: atrasoDados()
8269: cobrarAtraso()
8286: allocatePix()
8313: reciboData()
8336: fmtDateTimeBR()
8337: reciboTexto()
8388: openRecibo()
8405: closeRecibo()
8406: **CORRIGIR RECIBO**
8408: corrigirLinhaHtml()
8418: openCorrigirRecibo()
8441: closeCorrigirRecibo()
8442: corrigirLer()
8448: corrigirSoma()
8455: salvarCorrigirRecibo()
8472: copyRecibo()
8477: reciboCanvas()
8494: reciboPdfBlob()
8512: shareReciboPdf()
8528: rotularTabelas()
8546: areaAberta()
8547: markAreas()
8557: closeAreas()
8561: toggleArea()
8569: dobraSalva()
8570: setDobra()
8575: toggleDobra()
8582: dobraTopo()
8589: renderMasterResumo()
8603: renderMasterTopo()
8625: loadIA()
8647: updateIABadge()
8652: loadIASetting()
8658: paintIASwitch()
8664: toggleIA()
8671: loadRobo()
8680: iaPrepararQr()
8685: copiarCodigoRobo()
8705: paintRobo()
8734: pedirCodigoRobo()
8743: toggleRobo()
8758: iaTodosGerar()
8776: iaTodosCancelar()
8780: iaTodosConfirmar()
8794: loadIARules()
8799: iaAbrirPdf()
8805: renderIARules()
8809: saveIARules()
8814: addIARule()
8819: delIARule()
8823: openIA()
8838: closeIA()
8839: iaShow()
8840: iaPhone()
8845: renderIA()
8887: iaAprovar()
8896: iaPhone2()
8897: iaSend()
8928: iaMark()
8939: iaDelete()
8950: openPixArea()
8959: closePixArea()
8960: renderPixArea()
9000: irParaMotorista()
9011: openEditPix()
9040: deletePix()
9052: closeNewPix()
9054: saveNewPix()
9145: pushSupported()
9146: isIOS()
9147: isStandalone()
9148: b64ToBytes()
9154: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9159: notifStatus()
9167: stepsList()
9171: notifHelpHtml()
9205: renderNotifModal()
9217: checkDriverNotifications()
9250: activateFromModal()
9263: refreshNotifButton()
9282: subscribePush()
9297: enableNotifications()
9317: closeDocViewer()
9325: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9337: allFeaturesOn()
9338: feat()
9339: loadDriverFeatures()
9346: saveDriverFeatures()
9351: drawFeatureToggles()
9366: setAllFeatures()
9377: applyDriverFeatures()
9392: **PIX: conferência do código e QR code desenhado no aparelho**
9393: crc16()
9401: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9403: pixTxt()
9404: pixCampo()
9405: pixGerarCodigo()
9415: pixAutoLigado()
9416: pixAutoMudou()
9421: gerarPixAuto()
9437: pixRecebedorCarregar()
9448: pixRecebedorGuardar()
9455: pixValid()
9461: renderPixQr()
9471: previewNewPixQr()
9481: **FOTO DO MOTORISTA (recortada da CNH)**
9482: photoPath()
9483: fileToCanvas()
9502: cropPhoto()
9516: savePhoto()
9521: photoBoxFrom()
9527: fillAvatar()
9538: fillAvatars()
9551: storedFile()
9558: photoFromCnh()
9570: **FOTO DO PERFIL ACOMPANHA A CNH**
9573: cnhStamp()
9574: photoFiles()
9582: avatarPath()
9587: syncCnhPhotos()
9611: pickImage()
9614: changeDriverPhoto()
9630: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9632: uploadTmp()
9639: clearTmp()
9644: aiReadFiles()
9650: okDateISO()
9652: noAccents()
9654: makeUsername()
9663: titleCase()
9664: syncNewDriverAccess()
9670: setNewDriverPhoto()
9675: pickNewDriverPhoto()
9679: resetNewDriverForm()
9687: newDriverDocChosen()
9721: anoCrlv()
9725: formatVehicleBrand()
9730: inferVehicleBrand()
9739: normalizeCrlvFields()
9758: applyCrlvFields()
9771: aiReadCrlv()
9785: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9786: sendWelcomeEmail()
9792: showCredentials()
9803: demoAssistente()
9822: **PERGUNTAR À IA (ÁREA IA, só o master)**
9826: iaChatReset()
9827: iaNorm()
9828: iaAcha()
9834: iaVeicTxt()
9835: iaCamposVeic()
9836: iaDataOk()
9837: iaOpcoes()
9838: iaTodosMotoristas()
9842: iaFerramenta()
9937: renderIAChat()
9954: iaChatDica()
9955: iaChatEnviar()
9990: iaChatNota()
9991: iaCancelarCartao()
9992: iaConfirmarCartao()
10037: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
10038: syncAppFinState()
10047: renderAppEarnings()
10127: saveAppEarning()
10154: workDayISO()
10155: paintDayOff()
10164: renderDayOff()
10171: setDayOff()
10181: aiReadEarning()
10214: **DESPESAS DO APLICATIVO**
10216: appExpCustomTypes()
10217: fillAppExpTypes()
10224: onAppExpTypeChange()
10229: saveAppExpense()
10254: deleteAppExpense()
10263: deleteAppEarning()
10360: loadTermsAcceptances()
10372: termsOf()
10373: currentAcceptance()
10374: needsTermsAcceptance()
10377: fmtDateTime()
10380: termsPlainText()
10384: termsHash()
10392: openTermsGate()
10415: termsGateCheck()
10423: acceptTerms()
10443: acceptanceHtml()
10454: openTermsViewer()
10472: closeTerms()
10478: downloadTermsCopy()
10499: termsBadgeMaster()
10506: termsMasterDetail()
10547: renderTermsSetupBanner()
10560: copyTermsSql()
10570: cnhExpired()
10571: cnhWaiting()
10572: onlyDigits()
10573: normName()
10575: verifyCnh()
10587: renderCnhBanner()
10605: sendNewCnh()
10653: cnhBadgeMaster()
10661: applyPendingCnh()
10669: autoReadNewCnhs()
10687: cnhPendingHtml()
10701: recheckPendingCnh()
10711: rejectPendingCnh()
10721: showContractDoc()
10839: inspectPdfSignaturesBytes()
10858: readPdfFileAsBase64AndInspect()
10873: govBrSignersList()
10885: renderGovBrFlowBox()
10937: driverGovBrBlockHtml()
10966: govBrPublicAppBaseUrl()
10970: createGovBrInvite()
11002: submitMasterGovBrPdf()
11023: submitDriverGovBrPdf()
11042: loadGovBrInvitePage()
11113: submitGovBrInvitePdf()
11132: exitGovBrInviteToLogin()
11151: contractPeriodLabel()
11152: contractStatusBadge()
11156: pdfSafeText()
11168: contractPdfFileName()
11177: cwBuildDepositChargeText()
11219: cwBuildDepositClauseText()
11231: lcClauseStart()
11238: buildDefaultClauses()
11310: generateContractPdfBytes()
11329: drawHeader()
11334: newPage()
11341: ensureSpace()
11344: wrapLines()
11368: drawJustifiedLine()
11634: renderContractsTab()
11688: renderDriverRentalContractsBox()
11747: openContractForDriver()
11754: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11756: closeContractWizard()
11757: cwPopulateSelects()
11765: cwPopulateLocadores()
11777: cwOnLocadorChange()
11786: defaultWitness1ForLocador()
11794: cwApplyDefaultWitness1()
11807: cwFillLocador()
11816: cwFillDepositFromDriver()
11844: cwFillDepositFromComercial()
11866: cwSyncClauseIdx()
11875: cwSyncDepositClauseOnly()
11876: cwUpdateTrialPreview()
11892: cwDepCalc()
11937: cwApplyDriverContractDefaults()
11954: cwFillDriver()
11973: cwUpdateCrlvBar()
11982: cwNeedsCrlvFill()
11986: cwRefreshMissingBoxIfVisible()
11995: cwReadVehicleCrlv()
12044: cwReadCurrentVehicleCrlv()
12050: cwFillVehicle()
12072: cwOnDriverChange()
12088: cwOnVehicleChange()
12101: cwDefaultChecklist()
12106: cwToggleVistoriaFields()
12111: cwRenderInspChecklist()
12130: cwRenderInspDamagesSummary()
12144: cwRenderInspPhotos()
12181: cwUpdateInspPhotoDamage()
12189: cwSyncVistoriaFromVehicle()
12206: cwImportSavedPhotos()
12222: cwUploadInspPhotos()
12262: cwAnalyzeInspWithAI()
12271: cwReadSnapshot()
12330: cwRenderClausesEditor()
12340: cwRebuildClauses()
12348: cwRenderPreview()
12403: cwTogglePreview()
12408: validateContractForEmission()
12425: openContractWizard()
12560: cwSyncSources()
12615: logContractHistory()
12624: persistContract()
12715: saveContractDraft()
12716: emitContract()
12718: ensureContractPdfBlob()
12729: downloadContractPdf()
12741: printContractPdf()
12754: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12755: closeContractDetail()
12756: openContractDetail()
12829: saveContractSignatures()
12856: uploadSignedContractFile()
12878: terminateContractPrompt()
12893: clearDriverPathsIfMatching()
12903: cancelContractPrompt()
12919: deleteContractPrompt()
12973: inspectionTypeBadge()
12977: inspectionStatusBadge()
12981: inspectionPdfFileName()
12988: switchContractsSubtab()
13001: renderInspectionsTab()
13061: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
13062: runInspectionBatchAI()
13085: promptInspectionDamageConfirmation()
13163: processInspectionPhotosWithAI()
13219: analyzeSavedInspectionPhotos()
13235: renameInspectionPhoto()
13251: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13254: closeInspectionWizard()
13255: openInspectionWizard()
13319: iwCollectSavedPhotosFor()
13352: iwPopulateContractsAndBase()
13375: iwSyncHeaderAndLegal()
13387: iwOnTypeChange()
13393: iwOnVehicleChange()
13411: iwOnDriverChange()
13416: iwOnContractChange()
13423: iwImportSavedPhotos()
13434: iwUploadPhotos()
13487: iwResolveEntregaBaseline()
13508: iwRunAIOnList()
13534: iwAnalyzeWithAI()
13541: iwRenderPhotos()
13580: iwUpdatePhotoField()
13585: iwUpdatePhotoDamage()
13593: iwRemovePhoto()
13599: iwRenderDamagesSummary()
13614: iwRenderComparison()
13633: iwRenderChecklist()
13652: persistInspectionTerm()
13755: saveInspectionDraft()
13756: emitInspectionTerm()
13758: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13759: blobToEmbeddableJpeg()
13789: embedBlobIntoPdf()
13802: generateInspectionPdfBytes()
14002: ensureInspectionPdfBlob()
14012: downloadInspectionPdf()
14024: printInspectionPdf()
14037: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
14038: closeInspectionDetail()
14039: openInspectionDetail()
14099: saveInspectionSignatures()
14125: uploadSignedInspectionFile()
14147: cancelInspectionPrompt()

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

## supabase/functions/motora-asaas/index.ts (696 linhas)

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
291: salvarQrParcialNoPerfil()
302: atualizarQrAtrasoMotorista()
336: cobrarTodos()
367: *pagamento recebido*
368: quemPagou()
391: pagamentoRecebido()
448: atualizarPixRestante()
514: usuarioAuth()
523: ehMaster()
528: pixParcialMotorista()
587: autorizarParcial()
628: preparar()
629: limpa()
664: acao "pix_parcial"
667: acao "autorizar_parcial"
672: acao "pix_restante"
675: acao "preparar"
678: acao "atualizar_atraso"
689: acao "cobrar"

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
