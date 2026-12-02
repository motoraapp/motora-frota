# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 02/12/2026, 20:58:43. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14007 linhas)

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
6295: renderMetas()
6300: renderFinance()
6359: openFinCardDetail()
6566: openFinExtrato()
6660: renderFinExtratoView()
6741: openFinExtratoReport()
6758: renderFinGrafico()
6778: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6780: okEmail()
6782: openEmailCompose()
6803: closeEmailCompose()
6804: sendEmailCompose()
6819: emailRecibo()
6824: emailIA()
6832: **RELATÓRIO DO FINANCEIRO**
6834: finFiltersText()
6839: finPeriodText()
6846: buildReportHtml()
6868: openFinReport()
6878: closeFinReport()
6879: printFinReport()
6883: shareFinReport()
6893: emailFinReport()
6899: **DESPESAS DO VEÍCULO**
6901: openExpenses()
6913: closeExpenses()
6914: fillExpenseTypes()
6919: createExpenseType()
6934: aiReadExpense()
6966: renderExpenses()
6988: saveExpense()
7015: deleteExpense()
7044: inspSlotLabel()
7047: normalizeInspDbSlot()
7050: photoDamageBadge()
7059: buildVehicleInspectionReport()
7096: copyVehicleInspectionText()
7104: photoCard()
7146: inspectionHtml()
7226: hydrateImages()
7232: openInspection()
7240: closeInspection()
7244: renderInspectionModal()
7251: uploadInspection()
7308: deleteInspectionPhoto()
7328: fmtDue()
7334: nextDueLocal()
7345: openNewPix()
7375: **CAUÇÃO DO MOTORISTA**
7376: cauOf()
7377: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7378: devOf()
7379: devCobrancas()
7381: devPrevisao()
7389: dfDevRender()
7416: dfDevIr()
7417: dfDevSalvar()
7422: dfDevAvisar()
7428: dfDevDesfazer()
7432: dfDevReceber()
7441: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7445: cauPlano()
7453: cauParcela()
7460: cauParcelasTexto()
7464: cauNext()
7471: dfCauFill()
7481: dfCauCalc()
7509: dfCauRead()
7522: expTypeName()
7526: driverFinVehicleId()
7538: cauEntradaItem()
7552: cauPagoDespesaItem()
7567: **CAUÇÃO: quanto já foi pago**
7569: cauStatus()
7579: obsResumoHtml()
7580: cauResumoHtml()
7585: **MULTAS E OUTRAS DESPESAS**
7586: multasOf()
7588: multaPagaAuto()
7593: multasAbertas()
7594: multasPendentes()
7595: multasResumoHtml()
7603: cobOf()
7604: dfCobFill()
7610: dfCobRead()
7613: dfCobInfo()
7623: cobResumoHtml()
7627: ajustesOf()
7631: ajusteVale()
7632: isoDia()
7634: vencProxima()
7635: previsaoProxima()
7649: previsaoHtml()
7653: dfAjRender()
7659: addAjuste()
7668: delAjuste()
7673: abrirAjustes()
7674: renderProxCobrancas()
7680: savePixExtra()
7688: dfMultFill()
7696: fdPaga()
7697: dfMultRender()
7706: toggleMultas()
7713: addMulta()
7723: delMulta()
7731: multaPaga()
7740: renderDriverExtras()
7768: mondayAfter()
7776: renderDriverProfileExtras()
7842: semanaDoPix()
7848: **MEUS RECIBOS (área do motorista)**
7850: meusRecibosLista()
7854: reciboRowHtml()
7862: renderEncerradoRecibos()
7867: openMeuReciboDireto()
7871: abrirAvisoDev()
7877: fecharAvisoDev()
7878: avisoDevTexto()
7885: enviarAvisoDev()
7905: openMeusRecibos()
7912: closeMeusRecibos()
7913: reciboPdfHtml()
7924: verMeuRecibo()
7931: voltarMeusRecibos()
7932: pdfMeuRecibo()
7936: shareMeuRecibo()
7945: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
7946: editVehicleRent()
7963: nextParcel()
7969: fillNewPixValues()
8005: newPixParts()
8036: **PERÍODO E VENCIMENTO DA COBRANÇA**
8037: dataISO()
8038: dataDe()
8039: dataMais()
8040: dataBR()
8041: diasEntre()
8042: isoSP()
8043: pixPeriodo()
8050: pixDesc()
8051: pixDiasPeriodo()
8056: marcarAjustesPorVenc()
8061: pixDatasNovo()
8070: pixDatasMudou()
8081: pixAluguelProporcional()
8089: pixPeriodoInfo()
8102: pixAddLinha()
8109: pixLinhas()
8111: descSoma()
8121: calcNewPix()
8130: **RECIBO DE PAGAMENTO**
8134: receiptValue()
8135: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8136: atrasoDados()
8140: cobrarAtraso()
8157: allocatePix()
8176: reciboData()
8199: fmtDateTimeBR()
8200: reciboTexto()
8251: openRecibo()
8268: closeRecibo()
8269: **CORRIGIR RECIBO**
8271: corrigirLinhaHtml()
8281: openCorrigirRecibo()
8304: closeCorrigirRecibo()
8305: corrigirLer()
8311: corrigirSoma()
8318: salvarCorrigirRecibo()
8335: copyRecibo()
8340: reciboCanvas()
8357: reciboPdfBlob()
8375: shareReciboPdf()
8391: rotularTabelas()
8409: areaAberta()
8410: markAreas()
8420: closeAreas()
8424: toggleArea()
8432: dobraSalva()
8433: setDobra()
8438: toggleDobra()
8445: dobraTopo()
8452: renderMasterResumo()
8466: renderMasterTopo()
8488: loadIA()
8510: updateIABadge()
8515: loadIASetting()
8521: paintIASwitch()
8527: toggleIA()
8534: loadRobo()
8543: iaPrepararQr()
8548: paintRobo()
8577: pedirCodigoRobo()
8586: toggleRobo()
8601: iaTodosGerar()
8619: iaTodosCancelar()
8623: iaTodosConfirmar()
8637: loadIARules()
8642: iaAbrirPdf()
8648: renderIARules()
8652: saveIARules()
8657: addIARule()
8662: delIARule()
8666: openIA()
8681: closeIA()
8682: iaShow()
8683: iaPhone()
8688: renderIA()
8730: iaAprovar()
8739: iaPhone2()
8740: iaSend()
8771: iaMark()
8782: iaDelete()
8793: openPixArea()
8802: closePixArea()
8803: renderPixArea()
8843: irParaMotorista()
8854: openEditPix()
8883: deletePix()
8895: closeNewPix()
8897: saveNewPix()
8988: pushSupported()
8989: isIOS()
8990: isStandalone()
8991: b64ToBytes()
8997: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9002: notifStatus()
9010: stepsList()
9014: notifHelpHtml()
9048: renderNotifModal()
9060: checkDriverNotifications()
9093: activateFromModal()
9106: refreshNotifButton()
9125: subscribePush()
9140: enableNotifications()
9160: closeDocViewer()
9168: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9180: allFeaturesOn()
9181: feat()
9182: loadDriverFeatures()
9189: saveDriverFeatures()
9194: drawFeatureToggles()
9209: setAllFeatures()
9220: applyDriverFeatures()
9235: **PIX: conferência do código e QR code desenhado no aparelho**
9236: crc16()
9244: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9246: pixTxt()
9247: pixCampo()
9248: pixGerarCodigo()
9258: pixAutoLigado()
9259: pixAutoMudou()
9264: gerarPixAuto()
9280: pixRecebedorCarregar()
9291: pixRecebedorGuardar()
9298: pixValid()
9304: renderPixQr()
9314: previewNewPixQr()
9324: **FOTO DO MOTORISTA (recortada da CNH)**
9325: photoPath()
9326: fileToCanvas()
9345: cropPhoto()
9359: savePhoto()
9364: photoBoxFrom()
9370: fillAvatar()
9381: fillAvatars()
9394: storedFile()
9401: photoFromCnh()
9413: **FOTO DO PERFIL ACOMPANHA A CNH**
9416: cnhStamp()
9417: photoFiles()
9425: avatarPath()
9430: syncCnhPhotos()
9454: pickImage()
9457: changeDriverPhoto()
9473: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9475: uploadTmp()
9482: clearTmp()
9487: aiReadFiles()
9493: okDateISO()
9495: noAccents()
9497: makeUsername()
9506: titleCase()
9507: syncNewDriverAccess()
9513: setNewDriverPhoto()
9518: pickNewDriverPhoto()
9522: resetNewDriverForm()
9530: newDriverDocChosen()
9564: anoCrlv()
9568: formatVehicleBrand()
9573: inferVehicleBrand()
9582: normalizeCrlvFields()
9601: applyCrlvFields()
9614: aiReadCrlv()
9628: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9629: sendWelcomeEmail()
9635: showCredentials()
9646: demoAssistente()
9665: **PERGUNTAR À IA (ÁREA IA, só o master)**
9669: iaChatReset()
9670: iaNorm()
9671: iaAcha()
9677: iaVeicTxt()
9678: iaCamposVeic()
9679: iaDataOk()
9680: iaOpcoes()
9681: iaTodosMotoristas()
9685: iaFerramenta()
9780: renderIAChat()
9797: iaChatDica()
9798: iaChatEnviar()
9833: iaChatNota()
9834: iaCancelarCartao()
9835: iaConfirmarCartao()
9880: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
9881: syncAppFinState()
9890: renderAppEarnings()
9970: saveAppEarning()
9997: workDayISO()
9998: paintDayOff()
10007: renderDayOff()
10014: setDayOff()
10024: aiReadEarning()
10057: **DESPESAS DO APLICATIVO**
10059: appExpCustomTypes()
10060: fillAppExpTypes()
10067: onAppExpTypeChange()
10072: saveAppExpense()
10097: deleteAppExpense()
10106: deleteAppEarning()
10203: loadTermsAcceptances()
10215: termsOf()
10216: currentAcceptance()
10217: needsTermsAcceptance()
10220: fmtDateTime()
10223: termsPlainText()
10227: termsHash()
10235: openTermsGate()
10258: termsGateCheck()
10266: acceptTerms()
10286: acceptanceHtml()
10297: openTermsViewer()
10315: closeTerms()
10321: downloadTermsCopy()
10342: termsBadgeMaster()
10349: termsMasterDetail()
10390: renderTermsSetupBanner()
10403: copyTermsSql()
10413: cnhExpired()
10414: cnhWaiting()
10415: onlyDigits()
10416: normName()
10418: verifyCnh()
10430: renderCnhBanner()
10448: sendNewCnh()
10496: cnhBadgeMaster()
10504: applyPendingCnh()
10512: autoReadNewCnhs()
10530: cnhPendingHtml()
10544: recheckPendingCnh()
10554: rejectPendingCnh()
10564: showContractDoc()
10682: inspectPdfSignaturesBytes()
10701: readPdfFileAsBase64AndInspect()
10716: govBrSignersList()
10728: renderGovBrFlowBox()
10780: driverGovBrBlockHtml()
10809: govBrPublicAppBaseUrl()
10813: createGovBrInvite()
10845: submitMasterGovBrPdf()
10866: submitDriverGovBrPdf()
10885: loadGovBrInvitePage()
10956: submitGovBrInvitePdf()
10975: exitGovBrInviteToLogin()
10994: contractPeriodLabel()
10995: contractStatusBadge()
10999: pdfSafeText()
11011: contractPdfFileName()
11020: cwBuildDepositChargeText()
11062: cwBuildDepositClauseText()
11074: lcClauseStart()
11081: buildDefaultClauses()
11153: generateContractPdfBytes()
11172: drawHeader()
11177: newPage()
11184: ensureSpace()
11187: wrapLines()
11211: drawJustifiedLine()
11477: renderContractsTab()
11531: renderDriverRentalContractsBox()
11590: openContractForDriver()
11597: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11599: closeContractWizard()
11600: cwPopulateSelects()
11608: cwPopulateLocadores()
11620: cwOnLocadorChange()
11629: defaultWitness1ForLocador()
11637: cwApplyDefaultWitness1()
11650: cwFillLocador()
11659: cwFillDepositFromDriver()
11687: cwFillDepositFromComercial()
11709: cwSyncClauseIdx()
11718: cwSyncDepositClauseOnly()
11719: cwUpdateTrialPreview()
11735: cwDepCalc()
11780: cwApplyDriverContractDefaults()
11797: cwFillDriver()
11816: cwUpdateCrlvBar()
11825: cwNeedsCrlvFill()
11829: cwRefreshMissingBoxIfVisible()
11838: cwReadVehicleCrlv()
11887: cwReadCurrentVehicleCrlv()
11893: cwFillVehicle()
11915: cwOnDriverChange()
11931: cwOnVehicleChange()
11944: cwDefaultChecklist()
11949: cwToggleVistoriaFields()
11954: cwRenderInspChecklist()
11973: cwRenderInspDamagesSummary()
11987: cwRenderInspPhotos()
12024: cwUpdateInspPhotoDamage()
12032: cwSyncVistoriaFromVehicle()
12049: cwImportSavedPhotos()
12065: cwUploadInspPhotos()
12105: cwAnalyzeInspWithAI()
12114: cwReadSnapshot()
12173: cwRenderClausesEditor()
12183: cwRebuildClauses()
12191: cwRenderPreview()
12246: cwTogglePreview()
12251: validateContractForEmission()
12268: openContractWizard()
12403: cwSyncSources()
12458: logContractHistory()
12467: persistContract()
12558: saveContractDraft()
12559: emitContract()
12561: ensureContractPdfBlob()
12572: downloadContractPdf()
12584: printContractPdf()
12597: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12598: closeContractDetail()
12599: openContractDetail()
12672: saveContractSignatures()
12699: uploadSignedContractFile()
12721: terminateContractPrompt()
12736: clearDriverPathsIfMatching()
12746: cancelContractPrompt()
12762: deleteContractPrompt()
12816: inspectionTypeBadge()
12820: inspectionStatusBadge()
12824: inspectionPdfFileName()
12831: switchContractsSubtab()
12844: renderInspectionsTab()
12904: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
12905: runInspectionBatchAI()
12928: promptInspectionDamageConfirmation()
13006: processInspectionPhotosWithAI()
13062: analyzeSavedInspectionPhotos()
13078: renameInspectionPhoto()
13094: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13097: closeInspectionWizard()
13098: openInspectionWizard()
13162: iwCollectSavedPhotosFor()
13195: iwPopulateContractsAndBase()
13218: iwSyncHeaderAndLegal()
13230: iwOnTypeChange()
13236: iwOnVehicleChange()
13254: iwOnDriverChange()
13259: iwOnContractChange()
13266: iwImportSavedPhotos()
13277: iwUploadPhotos()
13330: iwResolveEntregaBaseline()
13351: iwRunAIOnList()
13377: iwAnalyzeWithAI()
13384: iwRenderPhotos()
13423: iwUpdatePhotoField()
13428: iwUpdatePhotoDamage()
13436: iwRemovePhoto()
13442: iwRenderDamagesSummary()
13457: iwRenderComparison()
13476: iwRenderChecklist()
13495: persistInspectionTerm()
13598: saveInspectionDraft()
13599: emitInspectionTerm()
13601: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13602: blobToEmbeddableJpeg()
13632: embedBlobIntoPdf()
13645: generateInspectionPdfBytes()
13845: ensureInspectionPdfBlob()
13855: downloadInspectionPdf()
13867: printInspectionPdf()
13880: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
13881: closeInspectionDetail()
13882: openInspectionDetail()
13942: saveInspectionSignatures()
13968: uploadSignedInspectionFile()
13990: cancelInspectionPrompt()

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
