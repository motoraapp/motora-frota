# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 01/12/2026, 09:51:20. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (13845 linhas)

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
460: <!-- PAINEL MASTER (ADMINISTRAÇÃO) -->
461: #secMasterPanel
501: <!-- Aviso: falta criar a tabela dos termos no banco -->
504: <!-- SUB-ABA: GESTÃO DE VEÍCULOS -->
506: <!-- Lista de Veículos -->
522: <!-- Renderizado via JS -->
529: <!-- Form de Adicionar Veículo -->
576: <!-- SUB-ABA: CONTRATOS DE LOCAÇÃO E VISTORIAS -->
676: <!-- SUB-ABA: GESTÃO DE MOTORISTAS -->
682: <!-- Lista de Motoristas (sem moldura: os cartões já são a moldura) -->
687: <!-- Cartões dos motoristas: renderizados em renderMasterPanel (cartão curto + "Mais ações") -->
692: <!-- Fichas Arquivadas (após marcar caução pago) -->
701: <!-- Form de Adicionar Motorista -->
796: <!-- Barra de baixo do dono (só no design novo) -->
807: <!-- MODAL PRIMEIRO LOGIN -->
808: #modalFirstLogin
842: <!-- MODAL OBRIGATÓRIO: ATIVAR NOTIFICAÇÕES (MOTORISTA) -->
843: #modalNotif
856: <!-- MODAL VISTORIA (MASTER) -->
857: #modalInspection
870: <!-- MODAL CONFIGURAÇÕES (MASTER) -->
871: #modalSettings
1011: <!-- MODAL TEMAS -->
1012: #modalThemes
1023: <!-- MODAL DADOS DE ACESSO DO MOTORISTA NOVO -->
1024: #modalCreds
1039: <!-- JANELA DE CONFIRMAÇÃO DO APP (substitui confirm/prompt do navegador; ver uiDialogo) -->
1054: <!-- MODAL FICHA DO MOTORISTA (MASTER) -->
1055: #modalDriverFile
1097: <!-- CONTRATO DE LOCAÇÃO (rental_contracts + ações) -->
1101: <!-- ENCERRAMENTO DE CONTRATO (profiles.pix_extra.contrato_encerrado) -->
1130: <!-- CAUÇÃO do motorista (guardada em profiles.pix_extra.caucao) -->
1145: <!-- MULTAS E OUTRAS DESPESAS a pagar pelo motorista (profiles.pix_extra.multas) -->
1187: <!-- MODAL CONTROLE FINANCEIRO (MASTER) -->
1188: <!-- RECIBO DE PAGAMENTO (MASTER -> motorista pelo WhatsApp) -->
1189: #modalRecibo
1208: <!-- ÁREA DO PIX (MASTER): escolhe o motorista e envia, edita ou exclui o Pix -->
1209: #modalPixArea
1225: <!-- ÁREA IA (MASTER): mensagens de WhatsApp prontas para cada aviso enviado ao motorista -->
1226: #modalIA
1308: <!-- MEUS RECIBOS (motorista): todos os recibos pagos, cada um em PDF -->
1309: <!-- TROCAR MINHA SENHA (motorista e dono) -->
1310: #modalEditVeh
1347: #modalSenha
1370: #modalAvisoDev
1396: #modalMeusRecibos
1414: <!-- E-MAIL: a IA escreve, o dono confere e só então envia (sai pela conta Google do dono) -->
1415: #modalEmail
1435: <!-- RELATÓRIO DO FINANCEIRO (segue o período e os filtros escolhidos) -->
1436: #modalReport
1451: #modalFinCardDetail
1464: #modalFinance
1497: <!-- FILTROS -->
1547: <!-- DESPESAS DO APLICATIVO (gasolina, alimentação...) -->
1567: <!-- MODAL DESPESAS DO VEÍCULO (MASTER) -->
1568: #modalExpenses
1603: <!-- MODAL NOVO PIX -->
1604: #modalNewPix
1656: <!-- VALORES DA COBRANÇA: aluguel do carro (automático) + acréscimo − desconto -->
1714: <!-- CORRIGIR RECIBO: muda só o texto e o período; valor e comprovante não mudam -->
1715: #modalCorrigirRecibo
1729: <!-- MODAL WIZARD DE CONTRATO DE LOCAÇÃO -->
1730: #modalContractWizard
1746: <!-- Seleção Motorista & Veículo -->
1758: <!-- Locador -->
1779: <!-- Locatário -->
1800: <!-- Veículo -->
1823: <!-- Configuração Comercial -->
1899: <!-- Anexo I: Termo de Vistoria e Entrega Integrado -->
1967: <!-- Cláusulas editáveis -->
1979: <!-- Prévia -->
1993: <!-- MODAL DETALHE, ASSINATURAS E HISTÓRICO DO CONTRATO -->
1994: #modalContractDetail
2007: <!-- MODAL GERADOR DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO) -->
2008: #modalInspectionTerm
2069: <!-- Fotos da vistoria (lote + reuso + análise IA + confirmação obrigatória de avarias) -->
2092: <!-- Resumo de Avarias Confirmadas + Checklist Bilateral + Ressalvas -->
2132: <!-- MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA -->
2133: #modalInspectionTermDetail
2146: <!-- MODAL CONFIRMAÇÃO DE DANO DETECTADO PELA IA (OBRIGATÓRIO ANTES DE NOMEAR) -->
2147: #modalInspDamageConfirm
2162: <!-- MODAL VISUALIZADOR DE DOCUMENTOS/COMPROVANTES -->
2163: #modalDocViewer
2171: #modalDocBody
2172: <!-- Conteúdo pré-visualizado -->
2178: #modalTerms
2192: <!-- NOTIFICAÇÕES TOAST -->
2209: lsGet()
2210: lsSet()
2211: lsDel()
2234: demoLoginRole()
2238: demoId()
2239: demoSave()
2240: demoSaved()
2242: *datas no horário de Brasília*
2243: demoLocal()
2244: demoParts()
2245: demoDay()
2246: demoNextDue()
2251: *dados fictícios (4 meses)*
2252: demoBuild()
2485: *documentos fictícios (imagem gerada na hora)*
2486: *documentos e fotos fictícios (desenhados na hora; campos com AAAA/0000 e tarja "NÃO É REAL")*
2487: demoDocBlob()
2565: *"banco de dados" na memória, com a mesma forma de uso do Supabase*
2566: demoQuery()
2589: out()
2595: run()
2636: demoOnUpdate()
2646: demoOnInsert()
2793: demoClient()
2996: demoStart()
3004: demoStop()
3010: abrirDemo()
3017: trocarDemo()
3022: demoBanner()
3037: toEmail()
3041: showLogin()
3045: esc()
3050: toBRTInput()
3063: parseBRTInputToIso()
3072: dataHoraBR()
3086: uiDialogo()
3134: uiConfirm()
3143: uiPrompt()
3149: friendlyError()
3159: unwrapInvokeResult()
3179: devicePrefs()
3182: saveDevicePrefs()
3185: docRef()
3186: viewDocIdx()
3188: setBusy()
3231: **TEMAS**
3240: currentTheme()
3245: applyTheme()
3246: openThemes()
3256: pickTheme()
3262: toggleDarkMode()
3264: **DESIGN NOVO / ANTIGO (escolhido pelo dono; o dos motoristas fica no banco e vale para todos)**
3266: loadDesignCfg()
3273: applyDesign()
3290: markMasterNav()
3297: fillDesignCfg()
3302: saveDesign()
3316: showToast()
3325: **TROCAR MINHA SENHA (o motorista troca a senha padrão por uma só dele)**
3326: senhaErro()
3327: abrirSenha()
3336: salvarIaCodigo()
3346: fecharSenha()
3347: salvarSenha()
3368: loginUserInput()
3373: loginErro()
3377: verSenha()
3382: handleLogin()
3431: logout()
3450: saveFirstLoginPreferences()
3473: carregarDados()
3505: aplicarDados()
3546: loadAndRender()
3573: autoRefresh()
3612: markUpdated()
3617: reload()
3622: renderApp()
3670: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3673: masterBack()
3675: viewAsDriver()
3697: exitViewAs()
3716: viewOnly()
3717: renderViewAsBanner()
3727: showSection()
3732: withBtn()
3740: toggleDriverStatus()
3749: isOnline()
3751: updateStatusToggleUI()
3764: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
3773: checkApkUpdate()
3788: updateInstallApkButton()
3808: renderDriverPanel()
4068: switchDriverTab()
4083: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4086: parsePixKey()
4090: normalizePixKey()
4098: pixKeyLooksOk()
4106: togglePixKeyFields()
4112: updatePixKeyPlaceholder()
4118: copyPixKey()
4125: copyPixCode()
4137: receiptBadge()
4147: receiptMasterBox()
4174: receiptAction()
4181: confirmReceipt()
4210: rejectReceipt()
4222: recheckReceipt()
4231: uploadReceipt()
4254: switchMasterTab()
4273: maskPhone()
4282: waLink()
4287: allVeh()
4288: allDrv()
4289: chargeVehicleId()
4301: enviarPedidoParcialAsaas()
4317: pedirPixParcial()
4335: restaurarPixTotal()
4341: responderPixParcial()
4365: contrato30Info()
4395: encerrarContrato()
4412: encerrarContratoPrompt()
4425: reativarContrato()
4449: marcarCaucaoPagoArquivar()
4470: desarquivarFicha()
4488: deliveryInspectionHtml()
4527: uploadDeliveryPhotos()
4554: delDeliveryPhoto()
4572: addCauDesconto()
4597: puxarMultaCaucao()
4618: delCauDesconto()
4640: dfCauDescontosHtml()
4673: dfContratoRender()
4717: encerrarContratoConfirmFicha()
4724: renderMasterPanel()
4890: renderArchivedDrivers()
4935: handleAddVehicle()
4975: deleteVehicle()
4976: cancelDeleteVehicle()
4978: confirmDeleteVehicle()
5002: abrirEditarVeiculo()
5024: evReadStoredCrlv()
5049: evReadChosenCrlv()
5065: fecharEditarVeiculo()
5066: salvarEditarVeiculo()
5103: drvCauMostra()
5110: drvCauLer()
5118: handleAddDriver()
5196: marcarSituacao()
5206: updateDriverPaymentStatus()
5217: cobrancaAberta()
5221: proximoDiaISO()
5222: mudarDiaPagamento()
5235: tirarEncargos()
5256: aplicarDiaPagamento()
5286: deleteDriver()
5287: cancelDeleteDriver()
5289: confirmDeleteDriver()
5311: isImageFile()
5313: prepareFile()
5335: uploadFile()
5346: fileUrl()
5357: downloadName()
5361: renderFilePreview()
5381: renderPdfToCanvas()
5408: viewDoc()
5429: **DINHEIRO**
5430: parseMoney()
5437: fmtMoney()
5438: fmtDate()
5439: todayISO()
5441: **CONFIGURAÇÕES (Gemini e Google Drive)**
5443: loadConfigStatus()
5448: paintConfig()
5453: fillOwnerVehicleSelect()
5459: saveOwnerVehicle()
5481: locadorMerged()
5494: getLocadoresList()
5514: locadorForVehicle()
5523: fillLocadorSettings()
5543: cfgOnLocadorChange()
5544: upsertLocadorInList()
5574: deleteLocadorSetting()
5590: saveLocadorSettings()
5618: openSettings()
5635: fillWhatsLocadora()
5643: salvarWhatsLocadora()
5654: closeSettings()
5655: saveConfig()
5665: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5666: renderAsaasDrivers()
5693: toggleDriverAsaas()
5725: getAtrasoCfg()
5729: fillAtrasoCfg()
5736: saveAtrasoCfg()
5753: atrasoDataBR()
5758: atrasoPrazoUtil()
5765: calcEncargosAtraso()
5784: ehLinhaEncargo()
5785: calcAtrasoMotorista()
5815: atualizarPixAtraso()
5828: loadAsaasInfo()
5842: saveAsaas()
5850: testarAsaas()
5857: copiarAsaas()
5861: testDrive()
5868: resyncDrive()
5876: **FICHA DO MOTORISTA**
5879: openDriverFile()
5911: closeDriverFile()
5913: saveDriverFile()
5980: aiFillDriver()
6019: **CONTROLE FINANCEIRO**
6020: finRange()
6037: dayBR()
6038: inRange()
6040: onFinPeriodChange()
6046: fillFinFilters()
6054: clearFinFilters()
6058: updateFinFilterCount()
6067: openFinance()
6073: switchFinTab()
6084: finCardBtn()
6092: closeFinCardDetail()
6093: closeFinance()
6095: collectRentFinData()
6146: renderFinance()
6204: openFinCardDetail()
6411: openFinExtrato()
6505: renderFinExtratoView()
6586: openFinExtratoReport()
6603: renderFinGrafico()
6623: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6625: okEmail()
6627: openEmailCompose()
6648: closeEmailCompose()
6649: sendEmailCompose()
6664: emailRecibo()
6669: emailIA()
6677: **RELATÓRIO DO FINANCEIRO**
6679: finFiltersText()
6684: finPeriodText()
6691: buildReportHtml()
6713: openFinReport()
6723: closeFinReport()
6724: printFinReport()
6728: shareFinReport()
6738: emailFinReport()
6744: **DESPESAS DO VEÍCULO**
6746: openExpenses()
6758: closeExpenses()
6759: fillExpenseTypes()
6764: createExpenseType()
6779: aiReadExpense()
6811: renderExpenses()
6833: saveExpense()
6860: deleteExpense()
6889: inspSlotLabel()
6892: normalizeInspDbSlot()
6895: photoDamageBadge()
6904: buildVehicleInspectionReport()
6941: copyVehicleInspectionText()
6949: photoCard()
6991: inspectionHtml()
7071: hydrateImages()
7077: openInspection()
7085: closeInspection()
7089: renderInspectionModal()
7096: uploadInspection()
7153: deleteInspectionPhoto()
7173: fmtDue()
7179: nextDueLocal()
7190: openNewPix()
7220: **CAUÇÃO DO MOTORISTA**
7221: cauOf()
7222: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7223: devOf()
7224: devCobrancas()
7226: devPrevisao()
7234: dfDevRender()
7261: dfDevIr()
7262: dfDevSalvar()
7267: dfDevAvisar()
7273: dfDevDesfazer()
7277: dfDevReceber()
7286: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7290: cauPlano()
7298: cauParcela()
7305: cauParcelasTexto()
7309: cauNext()
7316: dfCauFill()
7326: dfCauCalc()
7354: dfCauRead()
7367: expTypeName()
7371: driverFinVehicleId()
7383: cauEntradaItem()
7397: cauPagoDespesaItem()
7412: **CAUÇÃO: quanto já foi pago**
7414: cauStatus()
7424: obsResumoHtml()
7425: cauResumoHtml()
7430: **MULTAS E OUTRAS DESPESAS**
7431: multasOf()
7433: multaPagaAuto()
7438: multasAbertas()
7439: multasPendentes()
7440: multasResumoHtml()
7448: cobOf()
7449: dfCobFill()
7455: dfCobRead()
7458: dfCobInfo()
7468: cobResumoHtml()
7472: ajustesOf()
7476: ajusteVale()
7477: isoDia()
7479: vencProxima()
7480: previsaoProxima()
7494: previsaoHtml()
7498: dfAjRender()
7504: addAjuste()
7513: delAjuste()
7518: abrirAjustes()
7519: renderProxCobrancas()
7525: savePixExtra()
7533: dfMultFill()
7541: fdPaga()
7542: dfMultRender()
7551: toggleMultas()
7558: addMulta()
7568: delMulta()
7576: multaPaga()
7585: renderDriverExtras()
7613: mondayAfter()
7621: renderDriverProfileExtras()
7687: semanaDoPix()
7693: **MEUS RECIBOS (área do motorista)**
7695: meusRecibosLista()
7699: reciboRowHtml()
7707: renderEncerradoRecibos()
7712: openMeuReciboDireto()
7716: abrirAvisoDev()
7722: fecharAvisoDev()
7723: avisoDevTexto()
7730: enviarAvisoDev()
7750: openMeusRecibos()
7757: closeMeusRecibos()
7758: reciboPdfHtml()
7769: verMeuRecibo()
7776: voltarMeusRecibos()
7777: pdfMeuRecibo()
7781: shareMeuRecibo()
7790: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
7791: editVehicleRent()
7808: nextParcel()
7814: fillNewPixValues()
7850: newPixParts()
7881: **PERÍODO E VENCIMENTO DA COBRANÇA**
7882: dataISO()
7883: dataDe()
7884: dataMais()
7885: dataBR()
7886: diasEntre()
7887: isoSP()
7888: pixPeriodo()
7895: pixDesc()
7896: pixDiasPeriodo()
7901: marcarAjustesPorVenc()
7906: pixDatasNovo()
7915: pixDatasMudou()
7926: pixAluguelProporcional()
7934: pixPeriodoInfo()
7947: pixAddLinha()
7954: pixLinhas()
7956: descSoma()
7966: calcNewPix()
7975: **RECIBO DE PAGAMENTO**
7979: receiptValue()
7980: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
7981: atrasoDados()
7985: cobrarAtraso()
8002: allocatePix()
8021: reciboData()
8044: fmtDateTimeBR()
8045: reciboTexto()
8096: openRecibo()
8113: closeRecibo()
8114: **CORRIGIR RECIBO**
8116: corrigirLinhaHtml()
8126: openCorrigirRecibo()
8149: closeCorrigirRecibo()
8150: corrigirLer()
8156: corrigirSoma()
8163: salvarCorrigirRecibo()
8180: copyRecibo()
8185: reciboCanvas()
8202: reciboPdfBlob()
8220: shareReciboPdf()
8236: rotularTabelas()
8254: areaAberta()
8255: markAreas()
8265: closeAreas()
8269: toggleArea()
8277: dobraSalva()
8278: setDobra()
8283: toggleDobra()
8290: dobraTopo()
8297: renderMasterResumo()
8311: renderMasterTopo()
8333: loadIA()
8355: updateIABadge()
8360: loadIASetting()
8366: paintIASwitch()
8372: toggleIA()
8379: loadRobo()
8388: iaPrepararQr()
8393: paintRobo()
8422: pedirCodigoRobo()
8431: toggleRobo()
8446: iaTodosGerar()
8464: iaTodosCancelar()
8468: iaTodosConfirmar()
8482: loadIARules()
8487: iaAbrirPdf()
8493: renderIARules()
8497: saveIARules()
8502: addIARule()
8507: delIARule()
8511: openIA()
8526: closeIA()
8527: iaShow()
8528: iaPhone()
8533: renderIA()
8575: iaAprovar()
8584: iaPhone2()
8585: iaSend()
8616: iaMark()
8627: iaDelete()
8638: openPixArea()
8647: closePixArea()
8648: renderPixArea()
8693: openEditPix()
8722: deletePix()
8734: closeNewPix()
8736: saveNewPix()
8827: pushSupported()
8828: isIOS()
8829: isStandalone()
8830: b64ToBytes()
8836: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
8841: notifStatus()
8849: stepsList()
8853: notifHelpHtml()
8887: renderNotifModal()
8899: checkDriverNotifications()
8932: activateFromModal()
8945: refreshNotifButton()
8964: subscribePush()
8979: enableNotifications()
8999: closeDocViewer()
9007: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9019: allFeaturesOn()
9020: feat()
9021: loadDriverFeatures()
9028: saveDriverFeatures()
9033: drawFeatureToggles()
9048: setAllFeatures()
9059: applyDriverFeatures()
9074: **PIX: conferência do código e QR code desenhado no aparelho**
9075: crc16()
9083: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9085: pixTxt()
9086: pixCampo()
9087: pixGerarCodigo()
9097: pixAutoLigado()
9098: pixAutoMudou()
9103: gerarPixAuto()
9119: pixRecebedorCarregar()
9130: pixRecebedorGuardar()
9137: pixValid()
9143: renderPixQr()
9153: previewNewPixQr()
9163: **FOTO DO MOTORISTA (recortada da CNH)**
9164: photoPath()
9165: fileToCanvas()
9184: cropPhoto()
9198: savePhoto()
9203: photoBoxFrom()
9209: fillAvatar()
9220: fillAvatars()
9233: storedFile()
9240: photoFromCnh()
9252: **FOTO DO PERFIL ACOMPANHA A CNH**
9255: cnhStamp()
9256: photoFiles()
9264: avatarPath()
9269: syncCnhPhotos()
9293: pickImage()
9296: changeDriverPhoto()
9312: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9314: uploadTmp()
9321: clearTmp()
9326: aiReadFiles()
9332: okDateISO()
9334: noAccents()
9336: makeUsername()
9345: titleCase()
9346: syncNewDriverAccess()
9352: setNewDriverPhoto()
9357: pickNewDriverPhoto()
9361: resetNewDriverForm()
9369: newDriverDocChosen()
9403: anoCrlv()
9407: formatVehicleBrand()
9412: inferVehicleBrand()
9421: normalizeCrlvFields()
9440: applyCrlvFields()
9453: aiReadCrlv()
9467: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9468: sendWelcomeEmail()
9474: showCredentials()
9485: demoAssistente()
9504: **PERGUNTAR À IA (ÁREA IA, só o master)**
9508: iaChatReset()
9509: iaNorm()
9510: iaAcha()
9516: iaVeicTxt()
9517: iaCamposVeic()
9518: iaDataOk()
9519: iaOpcoes()
9520: iaTodosMotoristas()
9524: iaFerramenta()
9619: renderIAChat()
9636: iaChatDica()
9637: iaChatEnviar()
9672: iaChatNota()
9673: iaCancelarCartao()
9674: iaConfirmarCartao()
9719: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
9720: syncAppFinState()
9729: renderAppEarnings()
9809: saveAppEarning()
9836: workDayISO()
9837: paintDayOff()
9846: renderDayOff()
9853: setDayOff()
9863: aiReadEarning()
9896: **DESPESAS DO APLICATIVO**
9898: appExpCustomTypes()
9899: fillAppExpTypes()
9906: onAppExpTypeChange()
9911: saveAppExpense()
9936: deleteAppExpense()
9945: deleteAppEarning()
10042: loadTermsAcceptances()
10054: termsOf()
10055: currentAcceptance()
10056: needsTermsAcceptance()
10059: fmtDateTime()
10062: termsPlainText()
10066: termsHash()
10074: openTermsGate()
10097: termsGateCheck()
10105: acceptTerms()
10125: acceptanceHtml()
10136: openTermsViewer()
10154: closeTerms()
10160: downloadTermsCopy()
10181: termsBadgeMaster()
10188: termsMasterDetail()
10229: renderTermsSetupBanner()
10242: copyTermsSql()
10252: cnhExpired()
10253: cnhWaiting()
10254: onlyDigits()
10255: normName()
10257: verifyCnh()
10269: renderCnhBanner()
10287: sendNewCnh()
10335: cnhBadgeMaster()
10343: applyPendingCnh()
10351: autoReadNewCnhs()
10369: cnhPendingHtml()
10383: recheckPendingCnh()
10393: rejectPendingCnh()
10403: showContractDoc()
10521: inspectPdfSignaturesBytes()
10540: readPdfFileAsBase64AndInspect()
10555: govBrSignersList()
10567: renderGovBrFlowBox()
10619: driverGovBrBlockHtml()
10648: govBrPublicAppBaseUrl()
10652: createGovBrInvite()
10684: submitMasterGovBrPdf()
10705: submitDriverGovBrPdf()
10724: loadGovBrInvitePage()
10795: submitGovBrInvitePdf()
10814: exitGovBrInviteToLogin()
10833: contractPeriodLabel()
10834: contractStatusBadge()
10838: pdfSafeText()
10850: contractPdfFileName()
10859: cwBuildDepositChargeText()
10901: cwBuildDepositClauseText()
10913: lcClauseStart()
10920: buildDefaultClauses()
10991: generateContractPdfBytes()
11010: drawHeader()
11015: newPage()
11022: ensureSpace()
11025: wrapLines()
11049: drawJustifiedLine()
11315: renderContractsTab()
11369: renderDriverRentalContractsBox()
11428: openContractForDriver()
11435: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11437: closeContractWizard()
11438: cwPopulateSelects()
11446: cwPopulateLocadores()
11458: cwOnLocadorChange()
11467: defaultWitness1ForLocador()
11475: cwApplyDefaultWitness1()
11488: cwFillLocador()
11497: cwFillDepositFromDriver()
11525: cwFillDepositFromComercial()
11547: cwSyncClauseIdx()
11556: cwSyncDepositClauseOnly()
11557: cwUpdateTrialPreview()
11573: cwDepCalc()
11618: cwApplyDriverContractDefaults()
11635: cwFillDriver()
11654: cwUpdateCrlvBar()
11663: cwNeedsCrlvFill()
11667: cwRefreshMissingBoxIfVisible()
11676: cwReadVehicleCrlv()
11725: cwReadCurrentVehicleCrlv()
11731: cwFillVehicle()
11753: cwOnDriverChange()
11769: cwOnVehicleChange()
11782: cwDefaultChecklist()
11787: cwToggleVistoriaFields()
11792: cwRenderInspChecklist()
11811: cwRenderInspDamagesSummary()
11825: cwRenderInspPhotos()
11862: cwUpdateInspPhotoDamage()
11870: cwSyncVistoriaFromVehicle()
11887: cwImportSavedPhotos()
11903: cwUploadInspPhotos()
11943: cwAnalyzeInspWithAI()
11952: cwReadSnapshot()
12011: cwRenderClausesEditor()
12021: cwRebuildClauses()
12029: cwRenderPreview()
12084: cwTogglePreview()
12089: validateContractForEmission()
12106: openContractWizard()
12241: cwSyncSources()
12296: logContractHistory()
12305: persistContract()
12396: saveContractDraft()
12397: emitContract()
12399: ensureContractPdfBlob()
12410: downloadContractPdf()
12422: printContractPdf()
12435: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12436: closeContractDetail()
12437: openContractDetail()
12510: saveContractSignatures()
12537: uploadSignedContractFile()
12559: terminateContractPrompt()
12574: clearDriverPathsIfMatching()
12584: cancelContractPrompt()
12600: deleteContractPrompt()
12654: inspectionTypeBadge()
12658: inspectionStatusBadge()
12662: inspectionPdfFileName()
12669: switchContractsSubtab()
12682: renderInspectionsTab()
12742: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
12743: runInspectionBatchAI()
12766: promptInspectionDamageConfirmation()
12844: processInspectionPhotosWithAI()
12900: analyzeSavedInspectionPhotos()
12916: renameInspectionPhoto()
12932: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
12935: closeInspectionWizard()
12936: openInspectionWizard()
13000: iwCollectSavedPhotosFor()
13033: iwPopulateContractsAndBase()
13056: iwSyncHeaderAndLegal()
13068: iwOnTypeChange()
13074: iwOnVehicleChange()
13092: iwOnDriverChange()
13097: iwOnContractChange()
13104: iwImportSavedPhotos()
13115: iwUploadPhotos()
13168: iwResolveEntregaBaseline()
13189: iwRunAIOnList()
13215: iwAnalyzeWithAI()
13222: iwRenderPhotos()
13261: iwUpdatePhotoField()
13266: iwUpdatePhotoDamage()
13274: iwRemovePhoto()
13280: iwRenderDamagesSummary()
13295: iwRenderComparison()
13314: iwRenderChecklist()
13333: persistInspectionTerm()
13436: saveInspectionDraft()
13437: emitInspectionTerm()
13439: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13440: blobToEmbeddableJpeg()
13470: embedBlobIntoPdf()
13483: generateInspectionPdfBytes()
13683: ensureInspectionPdfBlob()
13693: downloadInspectionPdf()
13705: printInspectionPdf()
13718: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
13719: closeInspectionDetail()
13720: openInspectionDetail()
13780: saveInspectionSignatures()
13806: uploadSignedInspectionFile()
13828: cancelInspectionPrompt()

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
