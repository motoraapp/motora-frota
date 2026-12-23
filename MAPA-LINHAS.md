# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 23/12/2026, 09:50:37. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14478 linhas)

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
293: <!-- Renderizado via JS: Status "Em dia" ou "Em atraso" -->
311: <!-- Botão "Instalar app" (só aparece em celular Android, fora do próprio app) -->
316: <!-- Aviso: nova versão do app Android -->
319: <!-- Aviso vermelho: notificações desligadas -->
322: <!-- Aviso vermelho: CNH vencida (com botão para enviar a nova) -->
326: <!-- Aviso de Pix / pagamento pendente -->
329: <!-- Navegação de Abas -->
347: <!-- Conteúdo das Abas Motorista -->
350: <!-- Aba CRLV-e -->
351: #tabDrvCrlv
356: <!-- Renderizado dinamicamente -->
360: <!-- Aba Contrato -->
361: #tabDrvContract
371: <!-- Renderizado dinamicamente -->
375: <!-- Aba Vistoria -->
376: #tabDrvInspection
383: <!-- Aba Pagamento -->
384: #tabDrvPayment
397: <!-- Caução e multas do motorista -->
399: <!-- Valor e descrição da cobrança -->
409: <!-- Seção Pix -->
423: <!-- QR Code Renderizado aqui -->
459: <!-- Seção Upload de Comprovante -->
476: <!-- Lista de comprovantes -->
481: <!-- Recibos quando o contrato está encerrado -->
488: <!-- Folha do Pix do Asaas (aparece na tela inicial do motorista quando o Pix foi criado) -->
504: <!-- PAINEL MASTER (ADMINISTRAÇÃO) -->
505: #secMasterPanel
545: <!-- Aviso: falta criar a tabela dos termos no banco -->
548: <!-- SUB-ABA: GESTÃO DE VEÍCULOS -->
550: <!-- Lista de Veículos -->
566: <!-- Renderizado via JS -->
573: <!-- Form de Adicionar Veículo -->
620: <!-- SUB-ABA: CONTRATOS DE LOCAÇÃO E VISTORIAS -->
720: <!-- SUB-ABA: GESTÃO DE MOTORISTAS -->
726: <!-- Lista de Motoristas (sem moldura: os cartões já são a moldura) -->
731: <!-- Cartões dos motoristas: renderizados em renderMasterPanel (cartão curto + "Mais ações") -->
736: <!-- Fichas Arquivadas (após marcar caução pago) -->
745: <!-- Form de Adicionar Motorista -->
840: <!-- Barra de baixo do dono (só no design novo) -->
851: <!-- MODAL PRIMEIRO LOGIN -->
852: #modalFirstLogin
886: <!-- MODAL OBRIGATÓRIO: ATIVAR NOTIFICAÇÕES (MOTORISTA) -->
887: #modalNotif
900: <!-- MODAL VISTORIA (MASTER) -->
901: #modalInspection
914: <!-- MODAL CONFIGURAÇÕES (MASTER) -->
915: #modalSettings
1055: <!-- MODAL TEMAS -->
1056: #modalThemes
1067: <!-- MODAL DADOS DE ACESSO DO MOTORISTA NOVO -->
1068: #modalCreds
1083: <!-- JANELA DE CONFIRMAÇÃO DO APP (substitui confirm/prompt do navegador; ver uiDialogo) -->
1098: <!-- MODAL FICHA DO MOTORISTA (MASTER) -->
1099: #modalDriverFile
1141: <!-- CONTRATO DE LOCAÇÃO (rental_contracts + ações) -->
1145: <!-- ENCERRAMENTO DE CONTRATO (profiles.pix_extra.contrato_encerrado) -->
1174: <!-- CAUÇÃO do motorista (guardada em profiles.pix_extra.caucao) -->
1189: <!-- MULTAS E OUTRAS DESPESAS a pagar pelo motorista (profiles.pix_extra.multas) -->
1258: <!-- MODAL CONTROLE FINANCEIRO (MASTER) -->
1259: <!-- RECIBO DE PAGAMENTO (MASTER -> motorista pelo WhatsApp) -->
1260: #modalRecibo
1279: <!-- ÁREA DO PIX (MASTER): escolhe o motorista e envia, edita ou exclui o Pix -->
1280: #modalPixArea
1296: <!-- ÁREA IA (MASTER): mensagens de WhatsApp prontas para cada aviso enviado ao motorista -->
1297: #modalIA
1379: <!-- MEUS RECIBOS (motorista): todos os recibos pagos, cada um em PDF -->
1380: <!-- TROCAR MINHA SENHA (motorista e dono) -->
1381: #modalEditVeh
1418: #modalSenha
1441: #modalAvisoDev
1467: #modalMeusRecibos
1485: <!-- E-MAIL: a IA escreve, o dono confere e só então envia (sai pela conta Google do dono) -->
1486: #modalEmail
1506: <!-- RELATÓRIO DO FINANCEIRO (segue o período e os filtros escolhidos) -->
1507: #modalReport
1522: #modalFinCardDetail
1535: #modalFinance
1569: <!-- FILTROS -->
1619: <!-- DESPESAS DO APLICATIVO (gasolina, alimentação...) -->
1639: <!-- MODAL DESPESAS DO VEÍCULO (MASTER) -->
1640: #modalExpenses
1675: <!-- MODAL NOVO PIX -->
1676: #modalNewPix
1728: <!-- VALORES DA COBRANÇA: aluguel do carro (automático) + acréscimo − desconto -->
1786: <!-- CORRIGIR RECIBO: muda só o texto e o período; valor e comprovante não mudam -->
1787: #modalCorrigirRecibo
1801: <!-- MODAL WIZARD DE CONTRATO DE LOCAÇÃO -->
1802: #modalContractWizard
1818: <!-- Seleção Motorista & Veículo -->
1830: <!-- Locador -->
1851: <!-- Locatário -->
1872: <!-- Veículo -->
1895: <!-- Configuração Comercial -->
1971: <!-- Anexo I: Termo de Vistoria e Entrega Integrado -->
2039: <!-- Cláusulas editáveis -->
2051: <!-- Prévia -->
2065: <!-- MODAL DETALHE, ASSINATURAS E HISTÓRICO DO CONTRATO -->
2066: #modalContractDetail
2079: <!-- MODAL GERADOR DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO) -->
2080: #modalInspectionTerm
2141: <!-- Fotos da vistoria (lote + reuso + análise IA + confirmação obrigatória de avarias) -->
2164: <!-- Resumo de Avarias Confirmadas + Checklist Bilateral + Ressalvas -->
2204: <!-- MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA -->
2205: #modalInspectionTermDetail
2218: <!-- MODAL CONFIRMAÇÃO DE DANO DETECTADO PELA IA (OBRIGATÓRIO ANTES DE NOMEAR) -->
2219: #modalInspDamageConfirm
2234: <!-- MODAL VISUALIZADOR DE DOCUMENTOS/COMPROVANTES -->
2235: #modalDocViewer
2243: #modalDocBody
2244: <!-- Conteúdo pré-visualizado -->
2250: #modalTerms
2264: <!-- NOTIFICAÇÕES TOAST -->
2281: lsGet()
2282: lsSet()
2283: lsDel()
2306: demoLoginRole()
2310: demoId()
2311: demoSave()
2312: demoSaved()
2314: *datas no horário de Brasília*
2315: demoLocal()
2316: demoParts()
2317: demoDay()
2318: demoNextDue()
2323: *dados fictícios (4 meses)*
2324: demoBuild()
2570: *documentos fictícios (imagem gerada na hora)*
2571: *documentos e fotos fictícios (desenhados na hora; campos com AAAA/0000 e tarja "NÃO É REAL")*
2572: demoDocBlob()
2650: *"banco de dados" na memória, com a mesma forma de uso do Supabase*
2651: demoQuery()
2674: out()
2680: run()
2721: demoOnUpdate()
2731: demoOnInsert()
2878: demoClient()
3081: demoStart()
3089: demoStop()
3095: abrirDemo()
3102: trocarDemo()
3107: demoBanner()
3122: toEmail()
3126: showLogin()
3130: esc()
3135: toBRTInput()
3148: parseBRTInputToIso()
3157: dataHoraBR()
3171: uiDialogo()
3219: uiConfirm()
3228: uiPrompt()
3234: friendlyError()
3244: unwrapInvokeResult()
3264: devicePrefs()
3267: saveDevicePrefs()
3270: docRef()
3271: viewDocIdx()
3273: setBusy()
3316: **TEMAS**
3325: currentTheme()
3330: applyTheme()
3331: openThemes()
3341: pickTheme()
3347: toggleDarkMode()
3349: **DESIGN NOVO / ANTIGO (escolhido pelo dono; o dos motoristas fica no banco e vale para todos)**
3351: loadDesignCfg()
3358: applyDesign()
3375: markMasterNav()
3382: fillDesignCfg()
3387: saveDesign()
3401: showToast()
3410: **TROCAR MINHA SENHA (o motorista troca a senha padrão por uma só dele)**
3411: senhaErro()
3412: abrirSenha()
3421: salvarIaCodigo()
3431: fecharSenha()
3432: salvarSenha()
3453: loginUserInput()
3458: loginErro()
3462: verSenha()
3472: acessoEl()
3473: acessoErro()
3474: abrirAcesso()
3495: fecharAcesso()
3500: acessoUsarCodigo()
3504: acessoCancelar()
3514: chamarAcesso()
3522: salvarAcesso()
3554: verificarTrocaAcesso()
3566: handleLogin()
3623: logout()
3644: saveFirstLoginPreferences()
3667: carregarDados()
3699: aplicarDados()
3740: loadAndRender()
3769: autoRefresh()
3811: markUpdated()
3816: reload()
3821: renderApp()
3870: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3873: masterBack()
3875: viewAsDriver()
3898: exitViewAs()
3918: viewOnly()
3919: renderViewAsBanner()
3929: showSection()
3934: withBtn()
3942: toggleDriverStatus()
3951: isOnline()
3953: updateStatusToggleUI()
3966: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
3975: checkApkUpdate()
3990: updateInstallApkButton()
4013: drvMuseEl()
4014: drvMuseId()
4015: drvMuseLimparChave()
4016: drvMuseOcultarChave()
4021: drvMuseReset()
4022: drvMuseStatus()
4023: drvMuseAlterar()
4024: drvMuseCopiar()
4026: renderDriverPanel()
4303: switchDriverTab()
4318: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4321: parsePixKey()
4325: normalizePixKey()
4333: pixKeyLooksOk()
4341: togglePixKeyFields()
4347: updatePixKeyPlaceholder()
4358: folhaPixAsaas()
4377: fecharFolhaPix()
4378: copiarFolhaPix()
4384: copyPixKey()
4391: copyPixCode()
4403: receiptBadge()
4413: receiptMasterBox()
4440: receiptAction()
4447: confirmReceipt()
4465: rejectReceipt()
4477: recheckReceipt()
4486: uploadReceipt()
4509: switchMasterTab()
4528: maskPhone()
4537: waLink()
4542: allVeh()
4543: allDrv()
4544: chargeVehicleId()
4556: enviarPedidoParcialAsaas()
4573: pedirPixParcial()
4583: restaurarPixTotal()
4588: responderPixParcial()
4612: contrato30Info()
4642: encerrarContrato()
4659: encerrarContratoPrompt()
4672: reativarContrato()
4696: marcarCaucaoPagoArquivar()
4717: desarquivarFicha()
4735: deliveryInspectionHtml()
4774: uploadDeliveryPhotos()
4801: delDeliveryPhoto()
4819: addCauDesconto()
4844: puxarMultaCaucao()
4865: delCauDesconto()
4887: dfCauDescontosHtml()
4920: dfContratoRender()
4964: encerrarContratoConfirmFicha()
4971: renderMasterPanel()
5136: renderArchivedDrivers()
5181: handleAddVehicle()
5221: deleteVehicle()
5222: cancelDeleteVehicle()
5224: confirmDeleteVehicle()
5248: abrirEditarVeiculo()
5270: evReadStoredCrlv()
5295: evReadChosenCrlv()
5311: fecharEditarVeiculo()
5312: salvarEditarVeiculo()
5349: drvCauMostra()
5356: drvCauLer()
5364: handleAddDriver()
5442: marcarSituacao()
5452: updateDriverPaymentStatus()
5463: cobrancaAberta()
5467: proximoDiaISO()
5468: mudarDiaPagamento()
5481: tirarEncargos()
5502: aplicarDiaPagamento()
5532: deleteDriver()
5533: cancelDeleteDriver()
5535: confirmDeleteDriver()
5557: isImageFile()
5559: prepareFile()
5581: uploadFile()
5592: fileUrl()
5603: downloadName()
5607: renderFilePreview()
5627: renderPdfToCanvas()
5654: viewDoc()
5675: **DINHEIRO**
5676: parseMoney()
5685: fmtCentavos()
5689: mascaraCentavos()
5707: fmtMoney()
5708: fmtDate()
5709: todayISO()
5711: **CONFIGURAÇÕES (Gemini e Google Drive)**
5713: loadConfigStatus()
5718: paintConfig()
5723: fillOwnerVehicleSelect()
5729: saveOwnerVehicle()
5751: locadorMerged()
5764: getLocadoresList()
5784: locadorForVehicle()
5793: fillLocadorSettings()
5813: cfgOnLocadorChange()
5814: upsertLocadorInList()
5844: deleteLocadorSetting()
5860: saveLocadorSettings()
5888: openSettings()
5905: fillWhatsLocadora()
5913: salvarWhatsLocadora()
5924: closeSettings()
5925: saveConfig()
5935: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5936: renderAsaasDrivers()
5963: toggleDriverAsaas()
5995: getAtrasoCfg()
5999: fillAtrasoCfg()
6006: saveAtrasoCfg()
6023: atrasoDataBR()
6028: atrasoPrazoUtil()
6035: calcEncargosAtraso()
6054: ehLinhaEncargo()
6055: calcAtrasoMotorista()
6103: atualizarPixAtraso()
6116: loadAsaasInfo()
6130: saveAsaas()
6138: testarAsaas()
6145: copiarAsaas()
6149: testDrive()
6156: resyncDrive()
6164: **FICHA DO MOTORISTA**
6169: museEl()
6170: limparMuse()
6178: statusMuse()
6197: alterarMuse()
6221: copiarMuse()
6235: limparCodigoSenha()
6239: gerarCodigoSenha()
6254: copiarCodigoSenha()
6260: openDriverFile()
6299: closeDriverFile()
6301: saveDriverFile()
6368: aiFillDriver()
6407: **CONTROLE FINANCEIRO**
6408: finRange()
6425: dayBR()
6426: inRange()
6428: onFinPeriodChange()
6434: fillFinFilters()
6442: clearFinFilters()
6446: updateFinFilterCount()
6455: openFinance()
6461: switchFinTab()
6472: finCardBtn()
6480: closeFinCardDetail()
6481: closeFinance()
6483: collectRentFinData()
6537: **METAS (02/12/2026, pedido da Dara)**
6541: metaBarra()
6545: metaSituacao()
6550: metaApp()
6581: metaAluguel()
6626: metaProjApp()
6635: metaProjAlu()
6646: metaLinha()
6649: abrirMetaDetalhe()
6721: fecharMetaDetalhe()
6722: renderMetas()
6727: renderFinance()
6786: openFinCardDetail()
6993: openFinExtrato()
7088: renderFinExtratoView()
7169: openFinExtratoReport()
7186: renderFinGrafico()
7206: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
7208: okEmail()
7210: openEmailCompose()
7231: closeEmailCompose()
7232: sendEmailCompose()
7247: emailRecibo()
7252: emailIA()
7260: **RELATÓRIO DO FINANCEIRO**
7262: finFiltersText()
7267: finPeriodText()
7274: buildReportHtml()
7296: openFinReport()
7306: closeFinReport()
7307: printFinReport()
7311: shareFinReport()
7321: emailFinReport()
7327: **DESPESAS DO VEÍCULO**
7329: openExpenses()
7341: closeExpenses()
7342: fillExpenseTypes()
7347: createExpenseType()
7362: aiReadExpense()
7394: renderExpenses()
7416: saveExpense()
7443: deleteExpense()
7472: inspSlotLabel()
7475: normalizeInspDbSlot()
7478: photoDamageBadge()
7487: buildVehicleInspectionReport()
7524: copyVehicleInspectionText()
7532: photoCard()
7574: inspectionHtml()
7654: hydrateImages()
7660: openInspection()
7668: closeInspection()
7672: renderInspectionModal()
7679: uploadInspection()
7736: deleteInspectionPhoto()
7756: fmtDue()
7762: nextDueLocal()
7773: openNewPix()
7803: **CAUÇÃO DO MOTORISTA**
7804: cauOf()
7805: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7806: devOf()
7807: devCobrancas()
7809: devPrevisao()
7817: dfDevRender()
7844: dfDevIr()
7845: dfDevSalvar()
7850: dfDevAvisar()
7856: dfDevDesfazer()
7860: dfDevReceber()
7869: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7873: cauPlano()
7881: cauParcela()
7888: cauParcelasTexto()
7892: cauNext()
7899: dfCauFill()
7909: dfCauCalc()
7937: dfCauRead()
7950: expTypeName()
7954: driverFinVehicleId()
7966: cauEntradaItem()
7980: cauPagoDespesaItem()
7995: **CAUÇÃO: quanto já foi pago**
7997: cauStatus()
8007: obsResumoHtml()
8008: cauResumoHtml()
8013: **MULTAS E OUTRAS DESPESAS**
8014: multasOf()
8016: multaPagaAuto()
8021: multasAbertas()
8022: multasPendentes()
8023: multasResumoHtml()
8031: cobOf()
8032: dfCobFill()
8038: dfCobRead()
8041: dfCobInfo()
8051: cobResumoHtml()
8055: ajustesOf()
8059: ajusteVale()
8060: isoDia()
8062: vencProxima()
8063: previsaoProxima()
8077: previsaoHtml()
8081: dfAjRender()
8087: addAjuste()
8096: delAjuste()
8101: abrirAjustes()
8102: renderProxCobrancas()
8108: savePixExtra()
8116: dfMultFill()
8124: fdPaga()
8125: dfMultRender()
8134: toggleMultas()
8141: addMulta()
8151: delMulta()
8159: multaPaga()
8168: renderDriverExtras()
8196: mondayAfter()
8204: renderDriverProfileExtras()
8270: semanaDoPix()
8276: **MEUS RECIBOS (área do motorista)**
8278: meusRecibosLista()
8282: reciboRowHtml()
8290: renderEncerradoRecibos()
8295: openMeuReciboDireto()
8299: abrirAvisoDev()
8305: fecharAvisoDev()
8306: avisoDevTexto()
8313: enviarAvisoDev()
8333: openMeusRecibos()
8340: closeMeusRecibos()
8341: reciboPdfHtml()
8352: verMeuRecibo()
8359: voltarMeusRecibos()
8360: pdfMeuRecibo()
8364: shareMeuRecibo()
8373: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
8374: editVehicleRent()
8391: nextParcel()
8397: fillNewPixValues()
8433: newPixParts()
8464: **PERÍODO E VENCIMENTO DA COBRANÇA**
8465: dataISO()
8466: dataDe()
8467: dataMais()
8468: dataBR()
8469: diasEntre()
8470: isoSP()
8471: pixPeriodo()
8478: pixDesc()
8479: pixDiasPeriodo()
8484: marcarAjustesPorVenc()
8489: pixDatasNovo()
8498: pixDatasMudou()
8509: pixAluguelProporcional()
8517: pixPeriodoInfo()
8530: pixAddLinha()
8537: pixLinhas()
8539: descSoma()
8549: calcNewPix()
8558: **RECIBO DE PAGAMENTO**
8562: receiptValue()
8563: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8564: atrasoDados()
8568: cobrarAtraso()
8585: allocatePix()
8616: reciboData()
8639: fmtDateTimeBR()
8640: reciboTexto()
8691: openRecibo()
8708: closeRecibo()
8709: **CORRIGIR RECIBO**
8711: corrigirLinhaHtml()
8721: openCorrigirRecibo()
8744: closeCorrigirRecibo()
8745: corrigirLer()
8751: corrigirSoma()
8758: salvarCorrigirRecibo()
8775: copyRecibo()
8780: reciboCanvas()
8797: reciboPdfBlob()
8815: shareReciboPdf()
8831: rotularTabelas()
8849: areaAberta()
8850: markAreas()
8860: closeAreas()
8864: toggleArea()
8872: dobraSalva()
8873: setDobra()
8878: toggleDobra()
8885: dobraTopo()
8892: renderMasterResumo()
8906: renderMasterTopo()
8928: loadIA()
8950: updateIABadge()
8955: loadIASetting()
8961: paintIASwitch()
8967: toggleIA()
8974: loadRobo()
8983: iaPrepararQr()
8988: copiarCodigoRobo()
9008: paintRobo()
9037: pedirCodigoRobo()
9046: toggleRobo()
9061: iaTodosGerar()
9079: iaTodosCancelar()
9083: iaTodosConfirmar()
9097: loadIARules()
9102: iaAbrirPdf()
9108: renderIARules()
9112: saveIARules()
9117: addIARule()
9122: delIARule()
9126: openIA()
9141: closeIA()
9142: iaShow()
9143: iaPhone()
9148: renderIA()
9190: iaAprovar()
9199: iaPhone2()
9200: iaSend()
9231: iaMark()
9242: iaDelete()
9253: openPixArea()
9262: closePixArea()
9263: renderPixArea()
9303: irParaMotorista()
9314: openEditPix()
9352: deletePix()
9364: closeNewPix()
9366: saveNewPix()
9457: pushSupported()
9458: isIOS()
9459: isStandalone()
9460: b64ToBytes()
9466: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9471: notifStatus()
9479: stepsList()
9483: notifHelpHtml()
9517: renderNotifModal()
9529: checkDriverNotifications()
9562: activateFromModal()
9575: refreshNotifButton()
9594: subscribePush()
9609: enableNotifications()
9629: closeDocViewer()
9637: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9649: allFeaturesOn()
9650: feat()
9651: loadDriverFeatures()
9658: saveDriverFeatures()
9663: drawFeatureToggles()
9678: setAllFeatures()
9689: applyDriverFeatures()
9704: **PIX: conferência do código e QR code desenhado no aparelho**
9705: crc16()
9713: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9715: pixTxt()
9716: pixCampo()
9717: pixGerarCodigo()
9727: pixAutoLigado()
9728: pixAutoMudou()
9733: gerarPixAuto()
9749: pixRecebedorCarregar()
9760: pixRecebedorGuardar()
9767: pixValid()
9773: renderPixQr()
9783: previewNewPixQr()
9793: **FOTO DO MOTORISTA (recortada da CNH)**
9794: photoPath()
9795: fileToCanvas()
9814: cropPhoto()
9828: savePhoto()
9833: photoBoxFrom()
9839: fillAvatar()
9850: fillAvatars()
9863: storedFile()
9870: photoFromCnh()
9882: **FOTO DO PERFIL ACOMPANHA A CNH**
9885: cnhStamp()
9886: photoFiles()
9894: avatarPath()
9899: syncCnhPhotos()
9923: pickImage()
9926: changeDriverPhoto()
9942: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9944: uploadTmp()
9951: clearTmp()
9956: aiReadFiles()
9962: okDateISO()
9964: noAccents()
9966: makeUsername()
9975: titleCase()
9976: syncNewDriverAccess()
9982: setNewDriverPhoto()
9987: pickNewDriverPhoto()
9991: resetNewDriverForm()
9999: newDriverDocChosen()
10033: anoCrlv()
10037: formatVehicleBrand()
10042: inferVehicleBrand()
10051: normalizeCrlvFields()
10070: applyCrlvFields()
10083: aiReadCrlv()
10097: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
10098: sendWelcomeEmail()
10104: showCredentials()
10115: demoAssistente()
10134: **PERGUNTAR À IA (ÁREA IA, só o master)**
10138: iaChatReset()
10139: iaNorm()
10140: iaAcha()
10146: iaVeicTxt()
10147: iaCamposVeic()
10148: iaDataOk()
10149: iaOpcoes()
10150: iaTodosMotoristas()
10154: iaFerramenta()
10249: renderIAChat()
10266: iaChatDica()
10267: iaChatEnviar()
10302: iaChatNota()
10303: iaCancelarCartao()
10304: iaConfirmarCartao()
10349: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
10350: syncAppFinState()
10359: renderAppEarnings()
10441: saveAppEarning()
10468: workDayISO()
10469: paintDayOff()
10478: renderDayOff()
10485: setDayOff()
10495: aiReadEarning()
10528: **DESPESAS DO APLICATIVO**
10530: appExpCustomTypes()
10531: fillAppExpTypes()
10538: onAppExpTypeChange()
10543: saveAppExpense()
10568: deleteAppExpense()
10577: deleteAppEarning()
10674: loadTermsAcceptances()
10686: termsOf()
10687: currentAcceptance()
10688: needsTermsAcceptance()
10691: fmtDateTime()
10694: termsPlainText()
10698: termsHash()
10706: openTermsGate()
10729: termsGateCheck()
10737: acceptTerms()
10757: acceptanceHtml()
10768: openTermsViewer()
10786: closeTerms()
10792: downloadTermsCopy()
10813: termsBadgeMaster()
10820: termsMasterDetail()
10861: renderTermsSetupBanner()
10874: copyTermsSql()
10884: cnhExpired()
10885: cnhWaiting()
10886: onlyDigits()
10887: normName()
10889: verifyCnh()
10901: renderCnhBanner()
10919: sendNewCnh()
10967: cnhBadgeMaster()
10975: applyPendingCnh()
10983: autoReadNewCnhs()
11001: cnhPendingHtml()
11015: recheckPendingCnh()
11025: rejectPendingCnh()
11035: showContractDoc()
11153: inspectPdfSignaturesBytes()
11172: readPdfFileAsBase64AndInspect()
11187: govBrSignersList()
11199: renderGovBrFlowBox()
11251: driverGovBrBlockHtml()
11280: govBrPublicAppBaseUrl()
11284: createGovBrInvite()
11316: submitMasterGovBrPdf()
11337: submitDriverGovBrPdf()
11356: loadGovBrInvitePage()
11427: submitGovBrInvitePdf()
11446: exitGovBrInviteToLogin()
11465: contractPeriodLabel()
11466: contractStatusBadge()
11470: pdfSafeText()
11482: contractPdfFileName()
11491: cwBuildDepositChargeText()
11533: cwBuildDepositClauseText()
11545: lcClauseStart()
11552: buildDefaultClauses()
11624: generateContractPdfBytes()
11643: drawHeader()
11648: newPage()
11655: ensureSpace()
11658: wrapLines()
11682: drawJustifiedLine()
11948: renderContractsTab()
12002: renderDriverRentalContractsBox()
12061: openContractForDriver()
12068: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
12070: closeContractWizard()
12071: cwPopulateSelects()
12079: cwPopulateLocadores()
12091: cwOnLocadorChange()
12100: defaultWitness1ForLocador()
12108: cwApplyDefaultWitness1()
12121: cwFillLocador()
12130: cwFillDepositFromDriver()
12158: cwFillDepositFromComercial()
12180: cwSyncClauseIdx()
12189: cwSyncDepositClauseOnly()
12190: cwUpdateTrialPreview()
12206: cwDepCalc()
12251: cwApplyDriverContractDefaults()
12268: cwFillDriver()
12287: cwUpdateCrlvBar()
12296: cwNeedsCrlvFill()
12300: cwRefreshMissingBoxIfVisible()
12309: cwReadVehicleCrlv()
12358: cwReadCurrentVehicleCrlv()
12364: cwFillVehicle()
12386: cwOnDriverChange()
12402: cwOnVehicleChange()
12415: cwDefaultChecklist()
12420: cwToggleVistoriaFields()
12425: cwRenderInspChecklist()
12444: cwRenderInspDamagesSummary()
12458: cwRenderInspPhotos()
12495: cwUpdateInspPhotoDamage()
12503: cwSyncVistoriaFromVehicle()
12520: cwImportSavedPhotos()
12536: cwUploadInspPhotos()
12576: cwAnalyzeInspWithAI()
12585: cwReadSnapshot()
12644: cwRenderClausesEditor()
12654: cwRebuildClauses()
12662: cwRenderPreview()
12717: cwTogglePreview()
12722: validateContractForEmission()
12739: openContractWizard()
12874: cwSyncSources()
12929: logContractHistory()
12938: persistContract()
13029: saveContractDraft()
13030: emitContract()
13032: ensureContractPdfBlob()
13043: downloadContractPdf()
13055: printContractPdf()
13068: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
13069: closeContractDetail()
13070: openContractDetail()
13143: saveContractSignatures()
13170: uploadSignedContractFile()
13192: terminateContractPrompt()
13207: clearDriverPathsIfMatching()
13217: cancelContractPrompt()
13233: deleteContractPrompt()
13287: inspectionTypeBadge()
13291: inspectionStatusBadge()
13295: inspectionPdfFileName()
13302: switchContractsSubtab()
13315: renderInspectionsTab()
13375: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
13376: runInspectionBatchAI()
13399: promptInspectionDamageConfirmation()
13477: processInspectionPhotosWithAI()
13533: analyzeSavedInspectionPhotos()
13549: renameInspectionPhoto()
13565: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13568: closeInspectionWizard()
13569: openInspectionWizard()
13633: iwCollectSavedPhotosFor()
13666: iwPopulateContractsAndBase()
13689: iwSyncHeaderAndLegal()
13701: iwOnTypeChange()
13707: iwOnVehicleChange()
13725: iwOnDriverChange()
13730: iwOnContractChange()
13737: iwImportSavedPhotos()
13748: iwUploadPhotos()
13801: iwResolveEntregaBaseline()
13822: iwRunAIOnList()
13848: iwAnalyzeWithAI()
13855: iwRenderPhotos()
13894: iwUpdatePhotoField()
13899: iwUpdatePhotoDamage()
13907: iwRemovePhoto()
13913: iwRenderDamagesSummary()
13928: iwRenderComparison()
13947: iwRenderChecklist()
13966: persistInspectionTerm()
14069: saveInspectionDraft()
14070: emitInspectionTerm()
14072: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
14073: blobToEmbeddableJpeg()
14103: embedBlobIntoPdf()
14116: generateInspectionPdfBytes()
14316: ensureInspectionPdfBlob()
14326: downloadInspectionPdf()
14338: printInspectionPdf()
14351: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
14352: closeInspectionDetail()
14353: openInspectionDetail()
14413: saveInspectionSignatures()
14439: uploadSignedInspectionFile()
14461: cancelInspectionPrompt()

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

## supabase/functions/_shared/pix.ts (33 linhas)

3: camposPix()
16: pixConfere()

## supabase/functions/_shared/saldo.ts (138 linhas)

4: r2()
9: carregarAtraso()
14: atrasoDataBR()
19: atrasoPrazoUtil()
26: calcEncargosAtraso()
44: ehLinhaEncargo()
46: consultarSaldo()
57: calcularSaldo()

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

## supabase/functions/motora-acesso/index.ts (69 linhas)

6: json()
7: invalido()
8: falha()
9: senhaValida()
12: atender()
58: provarSenha()

## supabase/functions/motora-api-motorista/index.ts (254 linhas)

17: json()
20: erro()
21: negar()
22: brl()
23: reais()
29: dia()
30: data()
39: descricao()
48: imagemPix()
79: demoConfigurada()
81: moeda()
89: quando()
113: atender()
145: resposta()
204: aviso()

## supabase/functions/motora-asaas/index.ts (614 linhas)

23: serviceKey()
29: getAtrasoConfig()
30: saldoAbertoMotorista()
32: json()
34: brl()
35: r2()
37: secret()
42: asaas()
55: avisar()
65: hojeBR()
66: proximoDia()
73: proximaParcela()
84: cauParcela()
93: ajusteVale()
96: tirarAjustes()
102: cobrarMotorista()
115: *valores (mesma regra do Novo Pix)*
143: *QR code Pix estático com o valor da semana (sem taxa até 100 Pix/mês)*
146: *atualiza o motorista (o banco cria o histórico e a data de pagamento sozinho)*
167: criarQrAsaasEUpload()
190: salvarQrParcialNoPerfil()
201: atualizarQrAtrasoMotorista()
237: cobrarTodos()
268: *pagamento recebido*
269: quemPagou()
292: pagamentoRecebido()
327: atualizarPixRestante()
402: usuarioAuth()
411: ehMaster()
416: pixParcialMotorista()
477: autorizarParcial()
523: preparar()
524: limpa()
544: processar()
560: acao "pix_parcial"
563: acao "autorizar_parcial"
568: acao "pix_restante"
571: acao "preparar"
574: acao "regenerar_saldo"
577: acao "atualizar_atraso"
588: acao "cobrar"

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

## supabase/functions/motora-login-as/index.ts (33 linhas)

4: json()
5: atender()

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
