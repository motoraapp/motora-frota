# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 02/12/2026, 21:01:51. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14013 linhas)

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
2502: *documentos fictícios (imagem gerada na hora)*
2503: *documentos e fotos fictícios (desenhados na hora; campos com AAAA/0000 e tarja "NÃO É REAL")*
2504: demoDocBlob()
2582: *"banco de dados" na memória, com a mesma forma de uso do Supabase*
2583: demoQuery()
2606: out()
2612: run()
2653: demoOnUpdate()
2663: demoOnInsert()
2810: demoClient()
3013: demoStart()
3021: demoStop()
3027: abrirDemo()
3034: trocarDemo()
3039: demoBanner()
3054: toEmail()
3058: showLogin()
3062: esc()
3067: toBRTInput()
3080: parseBRTInputToIso()
3089: dataHoraBR()
3103: uiDialogo()
3151: uiConfirm()
3160: uiPrompt()
3166: friendlyError()
3176: unwrapInvokeResult()
3196: devicePrefs()
3199: saveDevicePrefs()
3202: docRef()
3203: viewDocIdx()
3205: setBusy()
3248: **TEMAS**
3257: currentTheme()
3262: applyTheme()
3263: openThemes()
3273: pickTheme()
3279: toggleDarkMode()
3281: **DESIGN NOVO / ANTIGO (escolhido pelo dono; o dos motoristas fica no banco e vale para todos)**
3283: loadDesignCfg()
3290: applyDesign()
3307: markMasterNav()
3314: fillDesignCfg()
3319: saveDesign()
3333: showToast()
3342: **TROCAR MINHA SENHA (o motorista troca a senha padrão por uma só dele)**
3343: senhaErro()
3344: abrirSenha()
3353: salvarIaCodigo()
3363: fecharSenha()
3364: salvarSenha()
3385: loginUserInput()
3390: loginErro()
3394: verSenha()
3399: handleLogin()
3448: logout()
3467: saveFirstLoginPreferences()
3490: carregarDados()
3522: aplicarDados()
3563: loadAndRender()
3590: autoRefresh()
3629: markUpdated()
3634: reload()
3639: renderApp()
3687: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3690: masterBack()
3692: viewAsDriver()
3714: exitViewAs()
3733: viewOnly()
3734: renderViewAsBanner()
3744: showSection()
3749: withBtn()
3757: toggleDriverStatus()
3766: isOnline()
3768: updateStatusToggleUI()
3781: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
3790: checkApkUpdate()
3805: updateInstallApkButton()
3825: renderDriverPanel()
4086: switchDriverTab()
4101: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4104: parsePixKey()
4108: normalizePixKey()
4116: pixKeyLooksOk()
4124: togglePixKeyFields()
4130: updatePixKeyPlaceholder()
4141: folhaPixAsaas()
4160: fecharFolhaPix()
4161: copiarFolhaPix()
4167: copyPixKey()
4174: copyPixCode()
4186: receiptBadge()
4196: receiptMasterBox()
4223: receiptAction()
4230: confirmReceipt()
4259: rejectReceipt()
4271: recheckReceipt()
4280: uploadReceipt()
4303: switchMasterTab()
4322: maskPhone()
4331: waLink()
4336: allVeh()
4337: allDrv()
4338: chargeVehicleId()
4350: enviarPedidoParcialAsaas()
4366: pedirPixParcial()
4384: restaurarPixTotal()
4390: responderPixParcial()
4414: contrato30Info()
4444: encerrarContrato()
4461: encerrarContratoPrompt()
4474: reativarContrato()
4498: marcarCaucaoPagoArquivar()
4519: desarquivarFicha()
4537: deliveryInspectionHtml()
4576: uploadDeliveryPhotos()
4603: delDeliveryPhoto()
4621: addCauDesconto()
4646: puxarMultaCaucao()
4667: delCauDesconto()
4689: dfCauDescontosHtml()
4722: dfContratoRender()
4766: encerrarContratoConfirmFicha()
4773: renderMasterPanel()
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
6218: **METAS (02/12/2026, pedido da Dara)**
6222: metaBarra()
6226: metaSituacao()
6230: metaApp()
6259: metaAluguel()
6301: renderMetas()
6306: renderFinance()
6365: openFinCardDetail()
6572: openFinExtrato()
6666: renderFinExtratoView()
6747: openFinExtratoReport()
6764: renderFinGrafico()
6784: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6786: okEmail()
6788: openEmailCompose()
6809: closeEmailCompose()
6810: sendEmailCompose()
6825: emailRecibo()
6830: emailIA()
6838: **RELATÓRIO DO FINANCEIRO**
6840: finFiltersText()
6845: finPeriodText()
6852: buildReportHtml()
6874: openFinReport()
6884: closeFinReport()
6885: printFinReport()
6889: shareFinReport()
6899: emailFinReport()
6905: **DESPESAS DO VEÍCULO**
6907: openExpenses()
6919: closeExpenses()
6920: fillExpenseTypes()
6925: createExpenseType()
6940: aiReadExpense()
6972: renderExpenses()
6994: saveExpense()
7021: deleteExpense()
7050: inspSlotLabel()
7053: normalizeInspDbSlot()
7056: photoDamageBadge()
7065: buildVehicleInspectionReport()
7102: copyVehicleInspectionText()
7110: photoCard()
7152: inspectionHtml()
7232: hydrateImages()
7238: openInspection()
7246: closeInspection()
7250: renderInspectionModal()
7257: uploadInspection()
7314: deleteInspectionPhoto()
7334: fmtDue()
7340: nextDueLocal()
7351: openNewPix()
7381: **CAUÇÃO DO MOTORISTA**
7382: cauOf()
7383: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7384: devOf()
7385: devCobrancas()
7387: devPrevisao()
7395: dfDevRender()
7422: dfDevIr()
7423: dfDevSalvar()
7428: dfDevAvisar()
7434: dfDevDesfazer()
7438: dfDevReceber()
7447: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7451: cauPlano()
7459: cauParcela()
7466: cauParcelasTexto()
7470: cauNext()
7477: dfCauFill()
7487: dfCauCalc()
7515: dfCauRead()
7528: expTypeName()
7532: driverFinVehicleId()
7544: cauEntradaItem()
7558: cauPagoDespesaItem()
7573: **CAUÇÃO: quanto já foi pago**
7575: cauStatus()
7585: obsResumoHtml()
7586: cauResumoHtml()
7591: **MULTAS E OUTRAS DESPESAS**
7592: multasOf()
7594: multaPagaAuto()
7599: multasAbertas()
7600: multasPendentes()
7601: multasResumoHtml()
7609: cobOf()
7610: dfCobFill()
7616: dfCobRead()
7619: dfCobInfo()
7629: cobResumoHtml()
7633: ajustesOf()
7637: ajusteVale()
7638: isoDia()
7640: vencProxima()
7641: previsaoProxima()
7655: previsaoHtml()
7659: dfAjRender()
7665: addAjuste()
7674: delAjuste()
7679: abrirAjustes()
7680: renderProxCobrancas()
7686: savePixExtra()
7694: dfMultFill()
7702: fdPaga()
7703: dfMultRender()
7712: toggleMultas()
7719: addMulta()
7729: delMulta()
7737: multaPaga()
7746: renderDriverExtras()
7774: mondayAfter()
7782: renderDriverProfileExtras()
7848: semanaDoPix()
7854: **MEUS RECIBOS (área do motorista)**
7856: meusRecibosLista()
7860: reciboRowHtml()
7868: renderEncerradoRecibos()
7873: openMeuReciboDireto()
7877: abrirAvisoDev()
7883: fecharAvisoDev()
7884: avisoDevTexto()
7891: enviarAvisoDev()
7911: openMeusRecibos()
7918: closeMeusRecibos()
7919: reciboPdfHtml()
7930: verMeuRecibo()
7937: voltarMeusRecibos()
7938: pdfMeuRecibo()
7942: shareMeuRecibo()
7951: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
7952: editVehicleRent()
7969: nextParcel()
7975: fillNewPixValues()
8011: newPixParts()
8042: **PERÍODO E VENCIMENTO DA COBRANÇA**
8043: dataISO()
8044: dataDe()
8045: dataMais()
8046: dataBR()
8047: diasEntre()
8048: isoSP()
8049: pixPeriodo()
8056: pixDesc()
8057: pixDiasPeriodo()
8062: marcarAjustesPorVenc()
8067: pixDatasNovo()
8076: pixDatasMudou()
8087: pixAluguelProporcional()
8095: pixPeriodoInfo()
8108: pixAddLinha()
8115: pixLinhas()
8117: descSoma()
8127: calcNewPix()
8136: **RECIBO DE PAGAMENTO**
8140: receiptValue()
8141: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8142: atrasoDados()
8146: cobrarAtraso()
8163: allocatePix()
8182: reciboData()
8205: fmtDateTimeBR()
8206: reciboTexto()
8257: openRecibo()
8274: closeRecibo()
8275: **CORRIGIR RECIBO**
8277: corrigirLinhaHtml()
8287: openCorrigirRecibo()
8310: closeCorrigirRecibo()
8311: corrigirLer()
8317: corrigirSoma()
8324: salvarCorrigirRecibo()
8341: copyRecibo()
8346: reciboCanvas()
8363: reciboPdfBlob()
8381: shareReciboPdf()
8397: rotularTabelas()
8415: areaAberta()
8416: markAreas()
8426: closeAreas()
8430: toggleArea()
8438: dobraSalva()
8439: setDobra()
8444: toggleDobra()
8451: dobraTopo()
8458: renderMasterResumo()
8472: renderMasterTopo()
8494: loadIA()
8516: updateIABadge()
8521: loadIASetting()
8527: paintIASwitch()
8533: toggleIA()
8540: loadRobo()
8549: iaPrepararQr()
8554: paintRobo()
8583: pedirCodigoRobo()
8592: toggleRobo()
8607: iaTodosGerar()
8625: iaTodosCancelar()
8629: iaTodosConfirmar()
8643: loadIARules()
8648: iaAbrirPdf()
8654: renderIARules()
8658: saveIARules()
8663: addIARule()
8668: delIARule()
8672: openIA()
8687: closeIA()
8688: iaShow()
8689: iaPhone()
8694: renderIA()
8736: iaAprovar()
8745: iaPhone2()
8746: iaSend()
8777: iaMark()
8788: iaDelete()
8799: openPixArea()
8808: closePixArea()
8809: renderPixArea()
8849: irParaMotorista()
8860: openEditPix()
8889: deletePix()
8901: closeNewPix()
8903: saveNewPix()
8994: pushSupported()
8995: isIOS()
8996: isStandalone()
8997: b64ToBytes()
9003: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9008: notifStatus()
9016: stepsList()
9020: notifHelpHtml()
9054: renderNotifModal()
9066: checkDriverNotifications()
9099: activateFromModal()
9112: refreshNotifButton()
9131: subscribePush()
9146: enableNotifications()
9166: closeDocViewer()
9174: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9186: allFeaturesOn()
9187: feat()
9188: loadDriverFeatures()
9195: saveDriverFeatures()
9200: drawFeatureToggles()
9215: setAllFeatures()
9226: applyDriverFeatures()
9241: **PIX: conferência do código e QR code desenhado no aparelho**
9242: crc16()
9250: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9252: pixTxt()
9253: pixCampo()
9254: pixGerarCodigo()
9264: pixAutoLigado()
9265: pixAutoMudou()
9270: gerarPixAuto()
9286: pixRecebedorCarregar()
9297: pixRecebedorGuardar()
9304: pixValid()
9310: renderPixQr()
9320: previewNewPixQr()
9330: **FOTO DO MOTORISTA (recortada da CNH)**
9331: photoPath()
9332: fileToCanvas()
9351: cropPhoto()
9365: savePhoto()
9370: photoBoxFrom()
9376: fillAvatar()
9387: fillAvatars()
9400: storedFile()
9407: photoFromCnh()
9419: **FOTO DO PERFIL ACOMPANHA A CNH**
9422: cnhStamp()
9423: photoFiles()
9431: avatarPath()
9436: syncCnhPhotos()
9460: pickImage()
9463: changeDriverPhoto()
9479: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9481: uploadTmp()
9488: clearTmp()
9493: aiReadFiles()
9499: okDateISO()
9501: noAccents()
9503: makeUsername()
9512: titleCase()
9513: syncNewDriverAccess()
9519: setNewDriverPhoto()
9524: pickNewDriverPhoto()
9528: resetNewDriverForm()
9536: newDriverDocChosen()
9570: anoCrlv()
9574: formatVehicleBrand()
9579: inferVehicleBrand()
9588: normalizeCrlvFields()
9607: applyCrlvFields()
9620: aiReadCrlv()
9634: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9635: sendWelcomeEmail()
9641: showCredentials()
9652: demoAssistente()
9671: **PERGUNTAR À IA (ÁREA IA, só o master)**
9675: iaChatReset()
9676: iaNorm()
9677: iaAcha()
9683: iaVeicTxt()
9684: iaCamposVeic()
9685: iaDataOk()
9686: iaOpcoes()
9687: iaTodosMotoristas()
9691: iaFerramenta()
9786: renderIAChat()
9803: iaChatDica()
9804: iaChatEnviar()
9839: iaChatNota()
9840: iaCancelarCartao()
9841: iaConfirmarCartao()
9886: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
9887: syncAppFinState()
9896: renderAppEarnings()
9976: saveAppEarning()
10003: workDayISO()
10004: paintDayOff()
10013: renderDayOff()
10020: setDayOff()
10030: aiReadEarning()
10063: **DESPESAS DO APLICATIVO**
10065: appExpCustomTypes()
10066: fillAppExpTypes()
10073: onAppExpTypeChange()
10078: saveAppExpense()
10103: deleteAppExpense()
10112: deleteAppEarning()
10209: loadTermsAcceptances()
10221: termsOf()
10222: currentAcceptance()
10223: needsTermsAcceptance()
10226: fmtDateTime()
10229: termsPlainText()
10233: termsHash()
10241: openTermsGate()
10264: termsGateCheck()
10272: acceptTerms()
10292: acceptanceHtml()
10303: openTermsViewer()
10321: closeTerms()
10327: downloadTermsCopy()
10348: termsBadgeMaster()
10355: termsMasterDetail()
10396: renderTermsSetupBanner()
10409: copyTermsSql()
10419: cnhExpired()
10420: cnhWaiting()
10421: onlyDigits()
10422: normName()
10424: verifyCnh()
10436: renderCnhBanner()
10454: sendNewCnh()
10502: cnhBadgeMaster()
10510: applyPendingCnh()
10518: autoReadNewCnhs()
10536: cnhPendingHtml()
10550: recheckPendingCnh()
10560: rejectPendingCnh()
10570: showContractDoc()
10688: inspectPdfSignaturesBytes()
10707: readPdfFileAsBase64AndInspect()
10722: govBrSignersList()
10734: renderGovBrFlowBox()
10786: driverGovBrBlockHtml()
10815: govBrPublicAppBaseUrl()
10819: createGovBrInvite()
10851: submitMasterGovBrPdf()
10872: submitDriverGovBrPdf()
10891: loadGovBrInvitePage()
10962: submitGovBrInvitePdf()
10981: exitGovBrInviteToLogin()
11000: contractPeriodLabel()
11001: contractStatusBadge()
11005: pdfSafeText()
11017: contractPdfFileName()
11026: cwBuildDepositChargeText()
11068: cwBuildDepositClauseText()
11080: lcClauseStart()
11087: buildDefaultClauses()
11159: generateContractPdfBytes()
11178: drawHeader()
11183: newPage()
11190: ensureSpace()
11193: wrapLines()
11217: drawJustifiedLine()
11483: renderContractsTab()
11537: renderDriverRentalContractsBox()
11596: openContractForDriver()
11603: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11605: closeContractWizard()
11606: cwPopulateSelects()
11614: cwPopulateLocadores()
11626: cwOnLocadorChange()
11635: defaultWitness1ForLocador()
11643: cwApplyDefaultWitness1()
11656: cwFillLocador()
11665: cwFillDepositFromDriver()
11693: cwFillDepositFromComercial()
11715: cwSyncClauseIdx()
11724: cwSyncDepositClauseOnly()
11725: cwUpdateTrialPreview()
11741: cwDepCalc()
11786: cwApplyDriverContractDefaults()
11803: cwFillDriver()
11822: cwUpdateCrlvBar()
11831: cwNeedsCrlvFill()
11835: cwRefreshMissingBoxIfVisible()
11844: cwReadVehicleCrlv()
11893: cwReadCurrentVehicleCrlv()
11899: cwFillVehicle()
11921: cwOnDriverChange()
11937: cwOnVehicleChange()
11950: cwDefaultChecklist()
11955: cwToggleVistoriaFields()
11960: cwRenderInspChecklist()
11979: cwRenderInspDamagesSummary()
11993: cwRenderInspPhotos()
12030: cwUpdateInspPhotoDamage()
12038: cwSyncVistoriaFromVehicle()
12055: cwImportSavedPhotos()
12071: cwUploadInspPhotos()
12111: cwAnalyzeInspWithAI()
12120: cwReadSnapshot()
12179: cwRenderClausesEditor()
12189: cwRebuildClauses()
12197: cwRenderPreview()
12252: cwTogglePreview()
12257: validateContractForEmission()
12274: openContractWizard()
12409: cwSyncSources()
12464: logContractHistory()
12473: persistContract()
12564: saveContractDraft()
12565: emitContract()
12567: ensureContractPdfBlob()
12578: downloadContractPdf()
12590: printContractPdf()
12603: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12604: closeContractDetail()
12605: openContractDetail()
12678: saveContractSignatures()
12705: uploadSignedContractFile()
12727: terminateContractPrompt()
12742: clearDriverPathsIfMatching()
12752: cancelContractPrompt()
12768: deleteContractPrompt()
12822: inspectionTypeBadge()
12826: inspectionStatusBadge()
12830: inspectionPdfFileName()
12837: switchContractsSubtab()
12850: renderInspectionsTab()
12910: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
12911: runInspectionBatchAI()
12934: promptInspectionDamageConfirmation()
13012: processInspectionPhotosWithAI()
13068: analyzeSavedInspectionPhotos()
13084: renameInspectionPhoto()
13100: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13103: closeInspectionWizard()
13104: openInspectionWizard()
13168: iwCollectSavedPhotosFor()
13201: iwPopulateContractsAndBase()
13224: iwSyncHeaderAndLegal()
13236: iwOnTypeChange()
13242: iwOnVehicleChange()
13260: iwOnDriverChange()
13265: iwOnContractChange()
13272: iwImportSavedPhotos()
13283: iwUploadPhotos()
13336: iwResolveEntregaBaseline()
13357: iwRunAIOnList()
13383: iwAnalyzeWithAI()
13390: iwRenderPhotos()
13429: iwUpdatePhotoField()
13434: iwUpdatePhotoDamage()
13442: iwRemovePhoto()
13448: iwRenderDamagesSummary()
13463: iwRenderComparison()
13482: iwRenderChecklist()
13501: persistInspectionTerm()
13604: saveInspectionDraft()
13605: emitInspectionTerm()
13607: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13608: blobToEmbeddableJpeg()
13638: embedBlobIntoPdf()
13651: generateInspectionPdfBytes()
13851: ensureInspectionPdfBlob()
13861: downloadInspectionPdf()
13873: printInspectionPdf()
13886: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
13887: closeInspectionDetail()
13888: openInspectionDetail()
13948: saveInspectionSignatures()
13974: uploadSignedInspectionFile()
13996: cancelInspectionPrompt()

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
