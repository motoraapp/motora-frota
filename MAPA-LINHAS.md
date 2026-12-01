# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 01/12/2026, 09:52:28. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (13891 linhas)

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
4138: folhaPixAsaas()
4157: fecharFolhaPix()
4158: copiarFolhaPix()
4164: copyPixKey()
4171: copyPixCode()
4183: receiptBadge()
4193: receiptMasterBox()
4220: receiptAction()
4227: confirmReceipt()
4256: rejectReceipt()
4268: recheckReceipt()
4277: uploadReceipt()
4300: switchMasterTab()
4319: maskPhone()
4328: waLink()
4333: allVeh()
4334: allDrv()
4335: chargeVehicleId()
4347: enviarPedidoParcialAsaas()
4363: pedirPixParcial()
4381: restaurarPixTotal()
4387: responderPixParcial()
4411: contrato30Info()
4441: encerrarContrato()
4458: encerrarContratoPrompt()
4471: reativarContrato()
4495: marcarCaucaoPagoArquivar()
4516: desarquivarFicha()
4534: deliveryInspectionHtml()
4573: uploadDeliveryPhotos()
4600: delDeliveryPhoto()
4618: addCauDesconto()
4643: puxarMultaCaucao()
4664: delCauDesconto()
4686: dfCauDescontosHtml()
4719: dfContratoRender()
4763: encerrarContratoConfirmFicha()
4770: renderMasterPanel()
4936: renderArchivedDrivers()
4981: handleAddVehicle()
5021: deleteVehicle()
5022: cancelDeleteVehicle()
5024: confirmDeleteVehicle()
5048: abrirEditarVeiculo()
5070: evReadStoredCrlv()
5095: evReadChosenCrlv()
5111: fecharEditarVeiculo()
5112: salvarEditarVeiculo()
5149: drvCauMostra()
5156: drvCauLer()
5164: handleAddDriver()
5242: marcarSituacao()
5252: updateDriverPaymentStatus()
5263: cobrancaAberta()
5267: proximoDiaISO()
5268: mudarDiaPagamento()
5281: tirarEncargos()
5302: aplicarDiaPagamento()
5332: deleteDriver()
5333: cancelDeleteDriver()
5335: confirmDeleteDriver()
5357: isImageFile()
5359: prepareFile()
5381: uploadFile()
5392: fileUrl()
5403: downloadName()
5407: renderFilePreview()
5427: renderPdfToCanvas()
5454: viewDoc()
5475: **DINHEIRO**
5476: parseMoney()
5483: fmtMoney()
5484: fmtDate()
5485: todayISO()
5487: **CONFIGURAÇÕES (Gemini e Google Drive)**
5489: loadConfigStatus()
5494: paintConfig()
5499: fillOwnerVehicleSelect()
5505: saveOwnerVehicle()
5527: locadorMerged()
5540: getLocadoresList()
5560: locadorForVehicle()
5569: fillLocadorSettings()
5589: cfgOnLocadorChange()
5590: upsertLocadorInList()
5620: deleteLocadorSetting()
5636: saveLocadorSettings()
5664: openSettings()
5681: fillWhatsLocadora()
5689: salvarWhatsLocadora()
5700: closeSettings()
5701: saveConfig()
5711: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5712: renderAsaasDrivers()
5739: toggleDriverAsaas()
5771: getAtrasoCfg()
5775: fillAtrasoCfg()
5782: saveAtrasoCfg()
5799: atrasoDataBR()
5804: atrasoPrazoUtil()
5811: calcEncargosAtraso()
5830: ehLinhaEncargo()
5831: calcAtrasoMotorista()
5861: atualizarPixAtraso()
5874: loadAsaasInfo()
5888: saveAsaas()
5896: testarAsaas()
5903: copiarAsaas()
5907: testDrive()
5914: resyncDrive()
5922: **FICHA DO MOTORISTA**
5925: openDriverFile()
5957: closeDriverFile()
5959: saveDriverFile()
6026: aiFillDriver()
6065: **CONTROLE FINANCEIRO**
6066: finRange()
6083: dayBR()
6084: inRange()
6086: onFinPeriodChange()
6092: fillFinFilters()
6100: clearFinFilters()
6104: updateFinFilterCount()
6113: openFinance()
6119: switchFinTab()
6130: finCardBtn()
6138: closeFinCardDetail()
6139: closeFinance()
6141: collectRentFinData()
6192: renderFinance()
6250: openFinCardDetail()
6457: openFinExtrato()
6551: renderFinExtratoView()
6632: openFinExtratoReport()
6649: renderFinGrafico()
6669: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6671: okEmail()
6673: openEmailCompose()
6694: closeEmailCompose()
6695: sendEmailCompose()
6710: emailRecibo()
6715: emailIA()
6723: **RELATÓRIO DO FINANCEIRO**
6725: finFiltersText()
6730: finPeriodText()
6737: buildReportHtml()
6759: openFinReport()
6769: closeFinReport()
6770: printFinReport()
6774: shareFinReport()
6784: emailFinReport()
6790: **DESPESAS DO VEÍCULO**
6792: openExpenses()
6804: closeExpenses()
6805: fillExpenseTypes()
6810: createExpenseType()
6825: aiReadExpense()
6857: renderExpenses()
6879: saveExpense()
6906: deleteExpense()
6935: inspSlotLabel()
6938: normalizeInspDbSlot()
6941: photoDamageBadge()
6950: buildVehicleInspectionReport()
6987: copyVehicleInspectionText()
6995: photoCard()
7037: inspectionHtml()
7117: hydrateImages()
7123: openInspection()
7131: closeInspection()
7135: renderInspectionModal()
7142: uploadInspection()
7199: deleteInspectionPhoto()
7219: fmtDue()
7225: nextDueLocal()
7236: openNewPix()
7266: **CAUÇÃO DO MOTORISTA**
7267: cauOf()
7268: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7269: devOf()
7270: devCobrancas()
7272: devPrevisao()
7280: dfDevRender()
7307: dfDevIr()
7308: dfDevSalvar()
7313: dfDevAvisar()
7319: dfDevDesfazer()
7323: dfDevReceber()
7332: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7336: cauPlano()
7344: cauParcela()
7351: cauParcelasTexto()
7355: cauNext()
7362: dfCauFill()
7372: dfCauCalc()
7400: dfCauRead()
7413: expTypeName()
7417: driverFinVehicleId()
7429: cauEntradaItem()
7443: cauPagoDespesaItem()
7458: **CAUÇÃO: quanto já foi pago**
7460: cauStatus()
7470: obsResumoHtml()
7471: cauResumoHtml()
7476: **MULTAS E OUTRAS DESPESAS**
7477: multasOf()
7479: multaPagaAuto()
7484: multasAbertas()
7485: multasPendentes()
7486: multasResumoHtml()
7494: cobOf()
7495: dfCobFill()
7501: dfCobRead()
7504: dfCobInfo()
7514: cobResumoHtml()
7518: ajustesOf()
7522: ajusteVale()
7523: isoDia()
7525: vencProxima()
7526: previsaoProxima()
7540: previsaoHtml()
7544: dfAjRender()
7550: addAjuste()
7559: delAjuste()
7564: abrirAjustes()
7565: renderProxCobrancas()
7571: savePixExtra()
7579: dfMultFill()
7587: fdPaga()
7588: dfMultRender()
7597: toggleMultas()
7604: addMulta()
7614: delMulta()
7622: multaPaga()
7631: renderDriverExtras()
7659: mondayAfter()
7667: renderDriverProfileExtras()
7733: semanaDoPix()
7739: **MEUS RECIBOS (área do motorista)**
7741: meusRecibosLista()
7745: reciboRowHtml()
7753: renderEncerradoRecibos()
7758: openMeuReciboDireto()
7762: abrirAvisoDev()
7768: fecharAvisoDev()
7769: avisoDevTexto()
7776: enviarAvisoDev()
7796: openMeusRecibos()
7803: closeMeusRecibos()
7804: reciboPdfHtml()
7815: verMeuRecibo()
7822: voltarMeusRecibos()
7823: pdfMeuRecibo()
7827: shareMeuRecibo()
7836: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
7837: editVehicleRent()
7854: nextParcel()
7860: fillNewPixValues()
7896: newPixParts()
7927: **PERÍODO E VENCIMENTO DA COBRANÇA**
7928: dataISO()
7929: dataDe()
7930: dataMais()
7931: dataBR()
7932: diasEntre()
7933: isoSP()
7934: pixPeriodo()
7941: pixDesc()
7942: pixDiasPeriodo()
7947: marcarAjustesPorVenc()
7952: pixDatasNovo()
7961: pixDatasMudou()
7972: pixAluguelProporcional()
7980: pixPeriodoInfo()
7993: pixAddLinha()
8000: pixLinhas()
8002: descSoma()
8012: calcNewPix()
8021: **RECIBO DE PAGAMENTO**
8025: receiptValue()
8026: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8027: atrasoDados()
8031: cobrarAtraso()
8048: allocatePix()
8067: reciboData()
8090: fmtDateTimeBR()
8091: reciboTexto()
8142: openRecibo()
8159: closeRecibo()
8160: **CORRIGIR RECIBO**
8162: corrigirLinhaHtml()
8172: openCorrigirRecibo()
8195: closeCorrigirRecibo()
8196: corrigirLer()
8202: corrigirSoma()
8209: salvarCorrigirRecibo()
8226: copyRecibo()
8231: reciboCanvas()
8248: reciboPdfBlob()
8266: shareReciboPdf()
8282: rotularTabelas()
8300: areaAberta()
8301: markAreas()
8311: closeAreas()
8315: toggleArea()
8323: dobraSalva()
8324: setDobra()
8329: toggleDobra()
8336: dobraTopo()
8343: renderMasterResumo()
8357: renderMasterTopo()
8379: loadIA()
8401: updateIABadge()
8406: loadIASetting()
8412: paintIASwitch()
8418: toggleIA()
8425: loadRobo()
8434: iaPrepararQr()
8439: paintRobo()
8468: pedirCodigoRobo()
8477: toggleRobo()
8492: iaTodosGerar()
8510: iaTodosCancelar()
8514: iaTodosConfirmar()
8528: loadIARules()
8533: iaAbrirPdf()
8539: renderIARules()
8543: saveIARules()
8548: addIARule()
8553: delIARule()
8557: openIA()
8572: closeIA()
8573: iaShow()
8574: iaPhone()
8579: renderIA()
8621: iaAprovar()
8630: iaPhone2()
8631: iaSend()
8662: iaMark()
8673: iaDelete()
8684: openPixArea()
8693: closePixArea()
8694: renderPixArea()
8739: openEditPix()
8768: deletePix()
8780: closeNewPix()
8782: saveNewPix()
8873: pushSupported()
8874: isIOS()
8875: isStandalone()
8876: b64ToBytes()
8882: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
8887: notifStatus()
8895: stepsList()
8899: notifHelpHtml()
8933: renderNotifModal()
8945: checkDriverNotifications()
8978: activateFromModal()
8991: refreshNotifButton()
9010: subscribePush()
9025: enableNotifications()
9045: closeDocViewer()
9053: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9065: allFeaturesOn()
9066: feat()
9067: loadDriverFeatures()
9074: saveDriverFeatures()
9079: drawFeatureToggles()
9094: setAllFeatures()
9105: applyDriverFeatures()
9120: **PIX: conferência do código e QR code desenhado no aparelho**
9121: crc16()
9129: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9131: pixTxt()
9132: pixCampo()
9133: pixGerarCodigo()
9143: pixAutoLigado()
9144: pixAutoMudou()
9149: gerarPixAuto()
9165: pixRecebedorCarregar()
9176: pixRecebedorGuardar()
9183: pixValid()
9189: renderPixQr()
9199: previewNewPixQr()
9209: **FOTO DO MOTORISTA (recortada da CNH)**
9210: photoPath()
9211: fileToCanvas()
9230: cropPhoto()
9244: savePhoto()
9249: photoBoxFrom()
9255: fillAvatar()
9266: fillAvatars()
9279: storedFile()
9286: photoFromCnh()
9298: **FOTO DO PERFIL ACOMPANHA A CNH**
9301: cnhStamp()
9302: photoFiles()
9310: avatarPath()
9315: syncCnhPhotos()
9339: pickImage()
9342: changeDriverPhoto()
9358: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9360: uploadTmp()
9367: clearTmp()
9372: aiReadFiles()
9378: okDateISO()
9380: noAccents()
9382: makeUsername()
9391: titleCase()
9392: syncNewDriverAccess()
9398: setNewDriverPhoto()
9403: pickNewDriverPhoto()
9407: resetNewDriverForm()
9415: newDriverDocChosen()
9449: anoCrlv()
9453: formatVehicleBrand()
9458: inferVehicleBrand()
9467: normalizeCrlvFields()
9486: applyCrlvFields()
9499: aiReadCrlv()
9513: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9514: sendWelcomeEmail()
9520: showCredentials()
9531: demoAssistente()
9550: **PERGUNTAR À IA (ÁREA IA, só o master)**
9554: iaChatReset()
9555: iaNorm()
9556: iaAcha()
9562: iaVeicTxt()
9563: iaCamposVeic()
9564: iaDataOk()
9565: iaOpcoes()
9566: iaTodosMotoristas()
9570: iaFerramenta()
9665: renderIAChat()
9682: iaChatDica()
9683: iaChatEnviar()
9718: iaChatNota()
9719: iaCancelarCartao()
9720: iaConfirmarCartao()
9765: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
9766: syncAppFinState()
9775: renderAppEarnings()
9855: saveAppEarning()
9882: workDayISO()
9883: paintDayOff()
9892: renderDayOff()
9899: setDayOff()
9909: aiReadEarning()
9942: **DESPESAS DO APLICATIVO**
9944: appExpCustomTypes()
9945: fillAppExpTypes()
9952: onAppExpTypeChange()
9957: saveAppExpense()
9982: deleteAppExpense()
9991: deleteAppEarning()
10088: loadTermsAcceptances()
10100: termsOf()
10101: currentAcceptance()
10102: needsTermsAcceptance()
10105: fmtDateTime()
10108: termsPlainText()
10112: termsHash()
10120: openTermsGate()
10143: termsGateCheck()
10151: acceptTerms()
10171: acceptanceHtml()
10182: openTermsViewer()
10200: closeTerms()
10206: downloadTermsCopy()
10227: termsBadgeMaster()
10234: termsMasterDetail()
10275: renderTermsSetupBanner()
10288: copyTermsSql()
10298: cnhExpired()
10299: cnhWaiting()
10300: onlyDigits()
10301: normName()
10303: verifyCnh()
10315: renderCnhBanner()
10333: sendNewCnh()
10381: cnhBadgeMaster()
10389: applyPendingCnh()
10397: autoReadNewCnhs()
10415: cnhPendingHtml()
10429: recheckPendingCnh()
10439: rejectPendingCnh()
10449: showContractDoc()
10567: inspectPdfSignaturesBytes()
10586: readPdfFileAsBase64AndInspect()
10601: govBrSignersList()
10613: renderGovBrFlowBox()
10665: driverGovBrBlockHtml()
10694: govBrPublicAppBaseUrl()
10698: createGovBrInvite()
10730: submitMasterGovBrPdf()
10751: submitDriverGovBrPdf()
10770: loadGovBrInvitePage()
10841: submitGovBrInvitePdf()
10860: exitGovBrInviteToLogin()
10879: contractPeriodLabel()
10880: contractStatusBadge()
10884: pdfSafeText()
10896: contractPdfFileName()
10905: cwBuildDepositChargeText()
10947: cwBuildDepositClauseText()
10959: lcClauseStart()
10966: buildDefaultClauses()
11037: generateContractPdfBytes()
11056: drawHeader()
11061: newPage()
11068: ensureSpace()
11071: wrapLines()
11095: drawJustifiedLine()
11361: renderContractsTab()
11415: renderDriverRentalContractsBox()
11474: openContractForDriver()
11481: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11483: closeContractWizard()
11484: cwPopulateSelects()
11492: cwPopulateLocadores()
11504: cwOnLocadorChange()
11513: defaultWitness1ForLocador()
11521: cwApplyDefaultWitness1()
11534: cwFillLocador()
11543: cwFillDepositFromDriver()
11571: cwFillDepositFromComercial()
11593: cwSyncClauseIdx()
11602: cwSyncDepositClauseOnly()
11603: cwUpdateTrialPreview()
11619: cwDepCalc()
11664: cwApplyDriverContractDefaults()
11681: cwFillDriver()
11700: cwUpdateCrlvBar()
11709: cwNeedsCrlvFill()
11713: cwRefreshMissingBoxIfVisible()
11722: cwReadVehicleCrlv()
11771: cwReadCurrentVehicleCrlv()
11777: cwFillVehicle()
11799: cwOnDriverChange()
11815: cwOnVehicleChange()
11828: cwDefaultChecklist()
11833: cwToggleVistoriaFields()
11838: cwRenderInspChecklist()
11857: cwRenderInspDamagesSummary()
11871: cwRenderInspPhotos()
11908: cwUpdateInspPhotoDamage()
11916: cwSyncVistoriaFromVehicle()
11933: cwImportSavedPhotos()
11949: cwUploadInspPhotos()
11989: cwAnalyzeInspWithAI()
11998: cwReadSnapshot()
12057: cwRenderClausesEditor()
12067: cwRebuildClauses()
12075: cwRenderPreview()
12130: cwTogglePreview()
12135: validateContractForEmission()
12152: openContractWizard()
12287: cwSyncSources()
12342: logContractHistory()
12351: persistContract()
12442: saveContractDraft()
12443: emitContract()
12445: ensureContractPdfBlob()
12456: downloadContractPdf()
12468: printContractPdf()
12481: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12482: closeContractDetail()
12483: openContractDetail()
12556: saveContractSignatures()
12583: uploadSignedContractFile()
12605: terminateContractPrompt()
12620: clearDriverPathsIfMatching()
12630: cancelContractPrompt()
12646: deleteContractPrompt()
12700: inspectionTypeBadge()
12704: inspectionStatusBadge()
12708: inspectionPdfFileName()
12715: switchContractsSubtab()
12728: renderInspectionsTab()
12788: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
12789: runInspectionBatchAI()
12812: promptInspectionDamageConfirmation()
12890: processInspectionPhotosWithAI()
12946: analyzeSavedInspectionPhotos()
12962: renameInspectionPhoto()
12978: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
12981: closeInspectionWizard()
12982: openInspectionWizard()
13046: iwCollectSavedPhotosFor()
13079: iwPopulateContractsAndBase()
13102: iwSyncHeaderAndLegal()
13114: iwOnTypeChange()
13120: iwOnVehicleChange()
13138: iwOnDriverChange()
13143: iwOnContractChange()
13150: iwImportSavedPhotos()
13161: iwUploadPhotos()
13214: iwResolveEntregaBaseline()
13235: iwRunAIOnList()
13261: iwAnalyzeWithAI()
13268: iwRenderPhotos()
13307: iwUpdatePhotoField()
13312: iwUpdatePhotoDamage()
13320: iwRemovePhoto()
13326: iwRenderDamagesSummary()
13341: iwRenderComparison()
13360: iwRenderChecklist()
13379: persistInspectionTerm()
13482: saveInspectionDraft()
13483: emitInspectionTerm()
13485: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13486: blobToEmbeddableJpeg()
13516: embedBlobIntoPdf()
13529: generateInspectionPdfBytes()
13729: ensureInspectionPdfBlob()
13739: downloadInspectionPdf()
13751: printInspectionPdf()
13764: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
13765: closeInspectionDetail()
13766: openInspectionDetail()
13826: saveInspectionSignatures()
13852: uploadSignedInspectionFile()
13874: cancelInspectionPrompt()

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
