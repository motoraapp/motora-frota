# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 01/12/2026, 19:37:39. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (13894 linhas)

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
5485: fmtMoney()
5486: fmtDate()
5487: todayISO()
5489: **CONFIGURAÇÕES (Gemini e Google Drive)**
5491: loadConfigStatus()
5496: paintConfig()
5501: fillOwnerVehicleSelect()
5507: saveOwnerVehicle()
5529: locadorMerged()
5542: getLocadoresList()
5562: locadorForVehicle()
5571: fillLocadorSettings()
5591: cfgOnLocadorChange()
5592: upsertLocadorInList()
5622: deleteLocadorSetting()
5638: saveLocadorSettings()
5666: openSettings()
5683: fillWhatsLocadora()
5691: salvarWhatsLocadora()
5702: closeSettings()
5703: saveConfig()
5713: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5714: renderAsaasDrivers()
5741: toggleDriverAsaas()
5773: getAtrasoCfg()
5777: fillAtrasoCfg()
5784: saveAtrasoCfg()
5801: atrasoDataBR()
5806: atrasoPrazoUtil()
5813: calcEncargosAtraso()
5832: ehLinhaEncargo()
5833: calcAtrasoMotorista()
5863: atualizarPixAtraso()
5876: loadAsaasInfo()
5890: saveAsaas()
5898: testarAsaas()
5905: copiarAsaas()
5909: testDrive()
5916: resyncDrive()
5924: **FICHA DO MOTORISTA**
5927: openDriverFile()
5959: closeDriverFile()
5961: saveDriverFile()
6028: aiFillDriver()
6067: **CONTROLE FINANCEIRO**
6068: finRange()
6085: dayBR()
6086: inRange()
6088: onFinPeriodChange()
6094: fillFinFilters()
6102: clearFinFilters()
6106: updateFinFilterCount()
6115: openFinance()
6121: switchFinTab()
6132: finCardBtn()
6140: closeFinCardDetail()
6141: closeFinance()
6143: collectRentFinData()
6194: renderFinance()
6252: openFinCardDetail()
6459: openFinExtrato()
6553: renderFinExtratoView()
6634: openFinExtratoReport()
6651: renderFinGrafico()
6671: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6673: okEmail()
6675: openEmailCompose()
6696: closeEmailCompose()
6697: sendEmailCompose()
6712: emailRecibo()
6717: emailIA()
6725: **RELATÓRIO DO FINANCEIRO**
6727: finFiltersText()
6732: finPeriodText()
6739: buildReportHtml()
6761: openFinReport()
6771: closeFinReport()
6772: printFinReport()
6776: shareFinReport()
6786: emailFinReport()
6792: **DESPESAS DO VEÍCULO**
6794: openExpenses()
6806: closeExpenses()
6807: fillExpenseTypes()
6812: createExpenseType()
6827: aiReadExpense()
6859: renderExpenses()
6881: saveExpense()
6908: deleteExpense()
6937: inspSlotLabel()
6940: normalizeInspDbSlot()
6943: photoDamageBadge()
6952: buildVehicleInspectionReport()
6989: copyVehicleInspectionText()
6997: photoCard()
7039: inspectionHtml()
7119: hydrateImages()
7125: openInspection()
7133: closeInspection()
7137: renderInspectionModal()
7144: uploadInspection()
7201: deleteInspectionPhoto()
7221: fmtDue()
7227: nextDueLocal()
7238: openNewPix()
7268: **CAUÇÃO DO MOTORISTA**
7269: cauOf()
7270: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7271: devOf()
7272: devCobrancas()
7274: devPrevisao()
7282: dfDevRender()
7309: dfDevIr()
7310: dfDevSalvar()
7315: dfDevAvisar()
7321: dfDevDesfazer()
7325: dfDevReceber()
7334: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7338: cauPlano()
7346: cauParcela()
7353: cauParcelasTexto()
7357: cauNext()
7364: dfCauFill()
7374: dfCauCalc()
7402: dfCauRead()
7415: expTypeName()
7419: driverFinVehicleId()
7431: cauEntradaItem()
7445: cauPagoDespesaItem()
7460: **CAUÇÃO: quanto já foi pago**
7462: cauStatus()
7472: obsResumoHtml()
7473: cauResumoHtml()
7478: **MULTAS E OUTRAS DESPESAS**
7479: multasOf()
7481: multaPagaAuto()
7486: multasAbertas()
7487: multasPendentes()
7488: multasResumoHtml()
7496: cobOf()
7497: dfCobFill()
7503: dfCobRead()
7506: dfCobInfo()
7516: cobResumoHtml()
7520: ajustesOf()
7524: ajusteVale()
7525: isoDia()
7527: vencProxima()
7528: previsaoProxima()
7542: previsaoHtml()
7546: dfAjRender()
7552: addAjuste()
7561: delAjuste()
7566: abrirAjustes()
7567: renderProxCobrancas()
7573: savePixExtra()
7581: dfMultFill()
7589: fdPaga()
7590: dfMultRender()
7599: toggleMultas()
7606: addMulta()
7616: delMulta()
7624: multaPaga()
7633: renderDriverExtras()
7661: mondayAfter()
7669: renderDriverProfileExtras()
7735: semanaDoPix()
7741: **MEUS RECIBOS (área do motorista)**
7743: meusRecibosLista()
7747: reciboRowHtml()
7755: renderEncerradoRecibos()
7760: openMeuReciboDireto()
7764: abrirAvisoDev()
7770: fecharAvisoDev()
7771: avisoDevTexto()
7778: enviarAvisoDev()
7798: openMeusRecibos()
7805: closeMeusRecibos()
7806: reciboPdfHtml()
7817: verMeuRecibo()
7824: voltarMeusRecibos()
7825: pdfMeuRecibo()
7829: shareMeuRecibo()
7838: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
7839: editVehicleRent()
7856: nextParcel()
7862: fillNewPixValues()
7898: newPixParts()
7929: **PERÍODO E VENCIMENTO DA COBRANÇA**
7930: dataISO()
7931: dataDe()
7932: dataMais()
7933: dataBR()
7934: diasEntre()
7935: isoSP()
7936: pixPeriodo()
7943: pixDesc()
7944: pixDiasPeriodo()
7949: marcarAjustesPorVenc()
7954: pixDatasNovo()
7963: pixDatasMudou()
7974: pixAluguelProporcional()
7982: pixPeriodoInfo()
7995: pixAddLinha()
8002: pixLinhas()
8004: descSoma()
8014: calcNewPix()
8023: **RECIBO DE PAGAMENTO**
8027: receiptValue()
8028: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8029: atrasoDados()
8033: cobrarAtraso()
8050: allocatePix()
8069: reciboData()
8092: fmtDateTimeBR()
8093: reciboTexto()
8144: openRecibo()
8161: closeRecibo()
8162: **CORRIGIR RECIBO**
8164: corrigirLinhaHtml()
8174: openCorrigirRecibo()
8197: closeCorrigirRecibo()
8198: corrigirLer()
8204: corrigirSoma()
8211: salvarCorrigirRecibo()
8228: copyRecibo()
8233: reciboCanvas()
8250: reciboPdfBlob()
8268: shareReciboPdf()
8284: rotularTabelas()
8302: areaAberta()
8303: markAreas()
8313: closeAreas()
8317: toggleArea()
8325: dobraSalva()
8326: setDobra()
8331: toggleDobra()
8338: dobraTopo()
8345: renderMasterResumo()
8359: renderMasterTopo()
8381: loadIA()
8403: updateIABadge()
8408: loadIASetting()
8414: paintIASwitch()
8420: toggleIA()
8427: loadRobo()
8436: iaPrepararQr()
8441: paintRobo()
8470: pedirCodigoRobo()
8479: toggleRobo()
8494: iaTodosGerar()
8512: iaTodosCancelar()
8516: iaTodosConfirmar()
8530: loadIARules()
8535: iaAbrirPdf()
8541: renderIARules()
8545: saveIARules()
8550: addIARule()
8555: delIARule()
8559: openIA()
8574: closeIA()
8575: iaShow()
8576: iaPhone()
8581: renderIA()
8623: iaAprovar()
8632: iaPhone2()
8633: iaSend()
8664: iaMark()
8675: iaDelete()
8686: openPixArea()
8695: closePixArea()
8696: renderPixArea()
8741: openEditPix()
8770: deletePix()
8782: closeNewPix()
8784: saveNewPix()
8875: pushSupported()
8876: isIOS()
8877: isStandalone()
8878: b64ToBytes()
8884: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
8889: notifStatus()
8897: stepsList()
8901: notifHelpHtml()
8935: renderNotifModal()
8947: checkDriverNotifications()
8980: activateFromModal()
8993: refreshNotifButton()
9012: subscribePush()
9027: enableNotifications()
9047: closeDocViewer()
9055: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9067: allFeaturesOn()
9068: feat()
9069: loadDriverFeatures()
9076: saveDriverFeatures()
9081: drawFeatureToggles()
9096: setAllFeatures()
9107: applyDriverFeatures()
9122: **PIX: conferência do código e QR code desenhado no aparelho**
9123: crc16()
9131: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9133: pixTxt()
9134: pixCampo()
9135: pixGerarCodigo()
9145: pixAutoLigado()
9146: pixAutoMudou()
9151: gerarPixAuto()
9167: pixRecebedorCarregar()
9178: pixRecebedorGuardar()
9185: pixValid()
9191: renderPixQr()
9201: previewNewPixQr()
9211: **FOTO DO MOTORISTA (recortada da CNH)**
9212: photoPath()
9213: fileToCanvas()
9232: cropPhoto()
9246: savePhoto()
9251: photoBoxFrom()
9257: fillAvatar()
9268: fillAvatars()
9281: storedFile()
9288: photoFromCnh()
9300: **FOTO DO PERFIL ACOMPANHA A CNH**
9303: cnhStamp()
9304: photoFiles()
9312: avatarPath()
9317: syncCnhPhotos()
9341: pickImage()
9344: changeDriverPhoto()
9360: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9362: uploadTmp()
9369: clearTmp()
9374: aiReadFiles()
9380: okDateISO()
9382: noAccents()
9384: makeUsername()
9393: titleCase()
9394: syncNewDriverAccess()
9400: setNewDriverPhoto()
9405: pickNewDriverPhoto()
9409: resetNewDriverForm()
9417: newDriverDocChosen()
9451: anoCrlv()
9455: formatVehicleBrand()
9460: inferVehicleBrand()
9469: normalizeCrlvFields()
9488: applyCrlvFields()
9501: aiReadCrlv()
9515: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9516: sendWelcomeEmail()
9522: showCredentials()
9533: demoAssistente()
9552: **PERGUNTAR À IA (ÁREA IA, só o master)**
9556: iaChatReset()
9557: iaNorm()
9558: iaAcha()
9564: iaVeicTxt()
9565: iaCamposVeic()
9566: iaDataOk()
9567: iaOpcoes()
9568: iaTodosMotoristas()
9572: iaFerramenta()
9667: renderIAChat()
9684: iaChatDica()
9685: iaChatEnviar()
9720: iaChatNota()
9721: iaCancelarCartao()
9722: iaConfirmarCartao()
9767: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
9768: syncAppFinState()
9777: renderAppEarnings()
9857: saveAppEarning()
9884: workDayISO()
9885: paintDayOff()
9894: renderDayOff()
9901: setDayOff()
9911: aiReadEarning()
9944: **DESPESAS DO APLICATIVO**
9946: appExpCustomTypes()
9947: fillAppExpTypes()
9954: onAppExpTypeChange()
9959: saveAppExpense()
9984: deleteAppExpense()
9993: deleteAppEarning()
10090: loadTermsAcceptances()
10102: termsOf()
10103: currentAcceptance()
10104: needsTermsAcceptance()
10107: fmtDateTime()
10110: termsPlainText()
10114: termsHash()
10122: openTermsGate()
10145: termsGateCheck()
10153: acceptTerms()
10173: acceptanceHtml()
10184: openTermsViewer()
10202: closeTerms()
10208: downloadTermsCopy()
10229: termsBadgeMaster()
10236: termsMasterDetail()
10277: renderTermsSetupBanner()
10290: copyTermsSql()
10300: cnhExpired()
10301: cnhWaiting()
10302: onlyDigits()
10303: normName()
10305: verifyCnh()
10317: renderCnhBanner()
10335: sendNewCnh()
10383: cnhBadgeMaster()
10391: applyPendingCnh()
10399: autoReadNewCnhs()
10417: cnhPendingHtml()
10431: recheckPendingCnh()
10441: rejectPendingCnh()
10451: showContractDoc()
10569: inspectPdfSignaturesBytes()
10588: readPdfFileAsBase64AndInspect()
10603: govBrSignersList()
10615: renderGovBrFlowBox()
10667: driverGovBrBlockHtml()
10696: govBrPublicAppBaseUrl()
10700: createGovBrInvite()
10732: submitMasterGovBrPdf()
10753: submitDriverGovBrPdf()
10772: loadGovBrInvitePage()
10843: submitGovBrInvitePdf()
10862: exitGovBrInviteToLogin()
10881: contractPeriodLabel()
10882: contractStatusBadge()
10886: pdfSafeText()
10898: contractPdfFileName()
10907: cwBuildDepositChargeText()
10949: cwBuildDepositClauseText()
10961: lcClauseStart()
10968: buildDefaultClauses()
11040: generateContractPdfBytes()
11059: drawHeader()
11064: newPage()
11071: ensureSpace()
11074: wrapLines()
11098: drawJustifiedLine()
11364: renderContractsTab()
11418: renderDriverRentalContractsBox()
11477: openContractForDriver()
11484: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11486: closeContractWizard()
11487: cwPopulateSelects()
11495: cwPopulateLocadores()
11507: cwOnLocadorChange()
11516: defaultWitness1ForLocador()
11524: cwApplyDefaultWitness1()
11537: cwFillLocador()
11546: cwFillDepositFromDriver()
11574: cwFillDepositFromComercial()
11596: cwSyncClauseIdx()
11605: cwSyncDepositClauseOnly()
11606: cwUpdateTrialPreview()
11622: cwDepCalc()
11667: cwApplyDriverContractDefaults()
11684: cwFillDriver()
11703: cwUpdateCrlvBar()
11712: cwNeedsCrlvFill()
11716: cwRefreshMissingBoxIfVisible()
11725: cwReadVehicleCrlv()
11774: cwReadCurrentVehicleCrlv()
11780: cwFillVehicle()
11802: cwOnDriverChange()
11818: cwOnVehicleChange()
11831: cwDefaultChecklist()
11836: cwToggleVistoriaFields()
11841: cwRenderInspChecklist()
11860: cwRenderInspDamagesSummary()
11874: cwRenderInspPhotos()
11911: cwUpdateInspPhotoDamage()
11919: cwSyncVistoriaFromVehicle()
11936: cwImportSavedPhotos()
11952: cwUploadInspPhotos()
11992: cwAnalyzeInspWithAI()
12001: cwReadSnapshot()
12060: cwRenderClausesEditor()
12070: cwRebuildClauses()
12078: cwRenderPreview()
12133: cwTogglePreview()
12138: validateContractForEmission()
12155: openContractWizard()
12290: cwSyncSources()
12345: logContractHistory()
12354: persistContract()
12445: saveContractDraft()
12446: emitContract()
12448: ensureContractPdfBlob()
12459: downloadContractPdf()
12471: printContractPdf()
12484: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12485: closeContractDetail()
12486: openContractDetail()
12559: saveContractSignatures()
12586: uploadSignedContractFile()
12608: terminateContractPrompt()
12623: clearDriverPathsIfMatching()
12633: cancelContractPrompt()
12649: deleteContractPrompt()
12703: inspectionTypeBadge()
12707: inspectionStatusBadge()
12711: inspectionPdfFileName()
12718: switchContractsSubtab()
12731: renderInspectionsTab()
12791: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
12792: runInspectionBatchAI()
12815: promptInspectionDamageConfirmation()
12893: processInspectionPhotosWithAI()
12949: analyzeSavedInspectionPhotos()
12965: renameInspectionPhoto()
12981: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
12984: closeInspectionWizard()
12985: openInspectionWizard()
13049: iwCollectSavedPhotosFor()
13082: iwPopulateContractsAndBase()
13105: iwSyncHeaderAndLegal()
13117: iwOnTypeChange()
13123: iwOnVehicleChange()
13141: iwOnDriverChange()
13146: iwOnContractChange()
13153: iwImportSavedPhotos()
13164: iwUploadPhotos()
13217: iwResolveEntregaBaseline()
13238: iwRunAIOnList()
13264: iwAnalyzeWithAI()
13271: iwRenderPhotos()
13310: iwUpdatePhotoField()
13315: iwUpdatePhotoDamage()
13323: iwRemovePhoto()
13329: iwRenderDamagesSummary()
13344: iwRenderComparison()
13363: iwRenderChecklist()
13382: persistInspectionTerm()
13485: saveInspectionDraft()
13486: emitInspectionTerm()
13488: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13489: blobToEmbeddableJpeg()
13519: embedBlobIntoPdf()
13532: generateInspectionPdfBytes()
13732: ensureInspectionPdfBlob()
13742: downloadInspectionPdf()
13754: printInspectionPdf()
13767: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
13768: closeInspectionDetail()
13769: openInspectionDetail()
13829: saveInspectionSignatures()
13855: uploadSignedInspectionFile()
13877: cancelInspectionPrompt()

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

## supabase/functions/ar-musica/index.ts (75 linhas)

9: basePropria()
15: cab()
27: tentar()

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
