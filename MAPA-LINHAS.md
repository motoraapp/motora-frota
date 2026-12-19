# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 16/12/2026, 10:37:13. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14271 linhas)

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
1221: <!-- MODAL CONTROLE FINANCEIRO (MASTER) -->
1222: <!-- RECIBO DE PAGAMENTO (MASTER -> motorista pelo WhatsApp) -->
1223: #modalRecibo
1242: <!-- ÁREA DO PIX (MASTER): escolhe o motorista e envia, edita ou exclui o Pix -->
1243: #modalPixArea
1259: <!-- ÁREA IA (MASTER): mensagens de WhatsApp prontas para cada aviso enviado ao motorista -->
1260: #modalIA
1342: <!-- MEUS RECIBOS (motorista): todos os recibos pagos, cada um em PDF -->
1343: <!-- TROCAR MINHA SENHA (motorista e dono) -->
1344: #modalEditVeh
1381: #modalSenha
1404: #modalAvisoDev
1430: #modalMeusRecibos
1448: <!-- E-MAIL: a IA escreve, o dono confere e só então envia (sai pela conta Google do dono) -->
1449: #modalEmail
1469: <!-- RELATÓRIO DO FINANCEIRO (segue o período e os filtros escolhidos) -->
1470: #modalReport
1485: #modalFinCardDetail
1498: #modalFinance
1532: <!-- FILTROS -->
1582: <!-- DESPESAS DO APLICATIVO (gasolina, alimentação...) -->
1602: <!-- MODAL DESPESAS DO VEÍCULO (MASTER) -->
1603: #modalExpenses
1638: <!-- MODAL NOVO PIX -->
1639: #modalNewPix
1691: <!-- VALORES DA COBRANÇA: aluguel do carro (automático) + acréscimo − desconto -->
1749: <!-- CORRIGIR RECIBO: muda só o texto e o período; valor e comprovante não mudam -->
1750: #modalCorrigirRecibo
1764: <!-- MODAL WIZARD DE CONTRATO DE LOCAÇÃO -->
1765: #modalContractWizard
1781: <!-- Seleção Motorista & Veículo -->
1793: <!-- Locador -->
1814: <!-- Locatário -->
1835: <!-- Veículo -->
1858: <!-- Configuração Comercial -->
1934: <!-- Anexo I: Termo de Vistoria e Entrega Integrado -->
2002: <!-- Cláusulas editáveis -->
2014: <!-- Prévia -->
2028: <!-- MODAL DETALHE, ASSINATURAS E HISTÓRICO DO CONTRATO -->
2029: #modalContractDetail
2042: <!-- MODAL GERADOR DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO) -->
2043: #modalInspectionTerm
2104: <!-- Fotos da vistoria (lote + reuso + análise IA + confirmação obrigatória de avarias) -->
2127: <!-- Resumo de Avarias Confirmadas + Checklist Bilateral + Ressalvas -->
2167: <!-- MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA -->
2168: #modalInspectionTermDetail
2181: <!-- MODAL CONFIRMAÇÃO DE DANO DETECTADO PELA IA (OBRIGATÓRIO ANTES DE NOMEAR) -->
2182: #modalInspDamageConfirm
2197: <!-- MODAL VISUALIZADOR DE DOCUMENTOS/COMPROVANTES -->
2198: #modalDocViewer
2206: #modalDocBody
2207: <!-- Conteúdo pré-visualizado -->
2213: #modalTerms
2227: <!-- NOTIFICAÇÕES TOAST -->
2244: lsGet()
2245: lsSet()
2246: lsDel()
2269: demoLoginRole()
2273: demoId()
2274: demoSave()
2275: demoSaved()
2277: *datas no horário de Brasília*
2278: demoLocal()
2279: demoParts()
2280: demoDay()
2281: demoNextDue()
2286: *dados fictícios (4 meses)*
2287: demoBuild()
2533: *documentos fictícios (imagem gerada na hora)*
2534: *documentos e fotos fictícios (desenhados na hora; campos com AAAA/0000 e tarja "NÃO É REAL")*
2535: demoDocBlob()
2613: *"banco de dados" na memória, com a mesma forma de uso do Supabase*
2614: demoQuery()
2637: out()
2643: run()
2684: demoOnUpdate()
2694: demoOnInsert()
2841: demoClient()
3044: demoStart()
3052: demoStop()
3058: abrirDemo()
3065: trocarDemo()
3070: demoBanner()
3085: toEmail()
3089: showLogin()
3093: esc()
3098: toBRTInput()
3111: parseBRTInputToIso()
3120: dataHoraBR()
3134: uiDialogo()
3182: uiConfirm()
3191: uiPrompt()
3197: friendlyError()
3207: unwrapInvokeResult()
3227: devicePrefs()
3230: saveDevicePrefs()
3233: docRef()
3234: viewDocIdx()
3236: setBusy()
3279: **TEMAS**
3288: currentTheme()
3293: applyTheme()
3294: openThemes()
3304: pickTheme()
3310: toggleDarkMode()
3312: **DESIGN NOVO / ANTIGO (escolhido pelo dono; o dos motoristas fica no banco e vale para todos)**
3314: loadDesignCfg()
3321: applyDesign()
3338: markMasterNav()
3345: fillDesignCfg()
3350: saveDesign()
3364: showToast()
3373: **TROCAR MINHA SENHA (o motorista troca a senha padrão por uma só dele)**
3374: senhaErro()
3375: abrirSenha()
3384: salvarIaCodigo()
3394: fecharSenha()
3395: salvarSenha()
3416: loginUserInput()
3421: loginErro()
3425: verSenha()
3430: handleLogin()
3479: logout()
3498: saveFirstLoginPreferences()
3521: carregarDados()
3553: aplicarDados()
3594: loadAndRender()
3621: autoRefresh()
3660: markUpdated()
3665: reload()
3670: renderApp()
3718: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3721: masterBack()
3723: viewAsDriver()
3745: exitViewAs()
3764: viewOnly()
3765: renderViewAsBanner()
3775: showSection()
3780: withBtn()
3788: toggleDriverStatus()
3797: isOnline()
3799: updateStatusToggleUI()
3812: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
3821: checkApkUpdate()
3836: updateInstallApkButton()
3856: renderDriverPanel()
4133: switchDriverTab()
4148: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4151: parsePixKey()
4155: normalizePixKey()
4163: pixKeyLooksOk()
4171: togglePixKeyFields()
4177: updatePixKeyPlaceholder()
4188: folhaPixAsaas()
4207: fecharFolhaPix()
4208: copiarFolhaPix()
4214: copyPixKey()
4221: copyPixCode()
4233: receiptBadge()
4243: receiptMasterBox()
4270: receiptAction()
4277: confirmReceipt()
4295: rejectReceipt()
4307: recheckReceipt()
4316: uploadReceipt()
4339: switchMasterTab()
4358: maskPhone()
4367: waLink()
4372: allVeh()
4373: allDrv()
4374: chargeVehicleId()
4386: enviarPedidoParcialAsaas()
4403: pedirPixParcial()
4413: restaurarPixTotal()
4418: responderPixParcial()
4442: contrato30Info()
4472: encerrarContrato()
4489: encerrarContratoPrompt()
4502: reativarContrato()
4526: marcarCaucaoPagoArquivar()
4547: desarquivarFicha()
4565: deliveryInspectionHtml()
4604: uploadDeliveryPhotos()
4631: delDeliveryPhoto()
4649: addCauDesconto()
4674: puxarMultaCaucao()
4695: delCauDesconto()
4717: dfCauDescontosHtml()
4750: dfContratoRender()
4794: encerrarContratoConfirmFicha()
4801: renderMasterPanel()
4966: renderArchivedDrivers()
5011: handleAddVehicle()
5051: deleteVehicle()
5052: cancelDeleteVehicle()
5054: confirmDeleteVehicle()
5078: abrirEditarVeiculo()
5100: evReadStoredCrlv()
5125: evReadChosenCrlv()
5141: fecharEditarVeiculo()
5142: salvarEditarVeiculo()
5179: drvCauMostra()
5186: drvCauLer()
5194: handleAddDriver()
5272: marcarSituacao()
5282: updateDriverPaymentStatus()
5293: cobrancaAberta()
5297: proximoDiaISO()
5298: mudarDiaPagamento()
5311: tirarEncargos()
5332: aplicarDiaPagamento()
5362: deleteDriver()
5363: cancelDeleteDriver()
5365: confirmDeleteDriver()
5387: isImageFile()
5389: prepareFile()
5411: uploadFile()
5422: fileUrl()
5433: downloadName()
5437: renderFilePreview()
5457: renderPdfToCanvas()
5484: viewDoc()
5505: **DINHEIRO**
5506: parseMoney()
5515: fmtCentavos()
5519: mascaraCentavos()
5537: fmtMoney()
5538: fmtDate()
5539: todayISO()
5541: **CONFIGURAÇÕES (Gemini e Google Drive)**
5543: loadConfigStatus()
5548: paintConfig()
5553: fillOwnerVehicleSelect()
5559: saveOwnerVehicle()
5581: locadorMerged()
5594: getLocadoresList()
5614: locadorForVehicle()
5623: fillLocadorSettings()
5643: cfgOnLocadorChange()
5644: upsertLocadorInList()
5674: deleteLocadorSetting()
5690: saveLocadorSettings()
5718: openSettings()
5735: fillWhatsLocadora()
5743: salvarWhatsLocadora()
5754: closeSettings()
5755: saveConfig()
5765: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5766: renderAsaasDrivers()
5793: toggleDriverAsaas()
5825: getAtrasoCfg()
5829: fillAtrasoCfg()
5836: saveAtrasoCfg()
5853: atrasoDataBR()
5858: atrasoPrazoUtil()
5865: calcEncargosAtraso()
5884: ehLinhaEncargo()
5885: calcAtrasoMotorista()
5933: atualizarPixAtraso()
5946: loadAsaasInfo()
5960: saveAsaas()
5968: testarAsaas()
5975: copiarAsaas()
5979: testDrive()
5986: resyncDrive()
5994: **FICHA DO MOTORISTA**
5999: museEl()
6000: limparMuse()
6007: statusMuse()
6024: alterarMuse()
6047: copiarMuse()
6059: openDriverFile()
6092: closeDriverFile()
6094: saveDriverFile()
6161: aiFillDriver()
6200: **CONTROLE FINANCEIRO**
6201: finRange()
6218: dayBR()
6219: inRange()
6221: onFinPeriodChange()
6227: fillFinFilters()
6235: clearFinFilters()
6239: updateFinFilterCount()
6248: openFinance()
6254: switchFinTab()
6265: finCardBtn()
6273: closeFinCardDetail()
6274: closeFinance()
6276: collectRentFinData()
6330: **METAS (02/12/2026, pedido da Dara)**
6334: metaBarra()
6338: metaSituacao()
6343: metaApp()
6374: metaAluguel()
6419: metaProjApp()
6428: metaProjAlu()
6439: metaLinha()
6442: abrirMetaDetalhe()
6514: fecharMetaDetalhe()
6515: renderMetas()
6520: renderFinance()
6579: openFinCardDetail()
6786: openFinExtrato()
6881: renderFinExtratoView()
6962: openFinExtratoReport()
6979: renderFinGrafico()
6999: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
7001: okEmail()
7003: openEmailCompose()
7024: closeEmailCompose()
7025: sendEmailCompose()
7040: emailRecibo()
7045: emailIA()
7053: **RELATÓRIO DO FINANCEIRO**
7055: finFiltersText()
7060: finPeriodText()
7067: buildReportHtml()
7089: openFinReport()
7099: closeFinReport()
7100: printFinReport()
7104: shareFinReport()
7114: emailFinReport()
7120: **DESPESAS DO VEÍCULO**
7122: openExpenses()
7134: closeExpenses()
7135: fillExpenseTypes()
7140: createExpenseType()
7155: aiReadExpense()
7187: renderExpenses()
7209: saveExpense()
7236: deleteExpense()
7265: inspSlotLabel()
7268: normalizeInspDbSlot()
7271: photoDamageBadge()
7280: buildVehicleInspectionReport()
7317: copyVehicleInspectionText()
7325: photoCard()
7367: inspectionHtml()
7447: hydrateImages()
7453: openInspection()
7461: closeInspection()
7465: renderInspectionModal()
7472: uploadInspection()
7529: deleteInspectionPhoto()
7549: fmtDue()
7555: nextDueLocal()
7566: openNewPix()
7596: **CAUÇÃO DO MOTORISTA**
7597: cauOf()
7598: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7599: devOf()
7600: devCobrancas()
7602: devPrevisao()
7610: dfDevRender()
7637: dfDevIr()
7638: dfDevSalvar()
7643: dfDevAvisar()
7649: dfDevDesfazer()
7653: dfDevReceber()
7662: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7666: cauPlano()
7674: cauParcela()
7681: cauParcelasTexto()
7685: cauNext()
7692: dfCauFill()
7702: dfCauCalc()
7730: dfCauRead()
7743: expTypeName()
7747: driverFinVehicleId()
7759: cauEntradaItem()
7773: cauPagoDespesaItem()
7788: **CAUÇÃO: quanto já foi pago**
7790: cauStatus()
7800: obsResumoHtml()
7801: cauResumoHtml()
7806: **MULTAS E OUTRAS DESPESAS**
7807: multasOf()
7809: multaPagaAuto()
7814: multasAbertas()
7815: multasPendentes()
7816: multasResumoHtml()
7824: cobOf()
7825: dfCobFill()
7831: dfCobRead()
7834: dfCobInfo()
7844: cobResumoHtml()
7848: ajustesOf()
7852: ajusteVale()
7853: isoDia()
7855: vencProxima()
7856: previsaoProxima()
7870: previsaoHtml()
7874: dfAjRender()
7880: addAjuste()
7889: delAjuste()
7894: abrirAjustes()
7895: renderProxCobrancas()
7901: savePixExtra()
7909: dfMultFill()
7917: fdPaga()
7918: dfMultRender()
7927: toggleMultas()
7934: addMulta()
7944: delMulta()
7952: multaPaga()
7961: renderDriverExtras()
7989: mondayAfter()
7997: renderDriverProfileExtras()
8063: semanaDoPix()
8069: **MEUS RECIBOS (área do motorista)**
8071: meusRecibosLista()
8075: reciboRowHtml()
8083: renderEncerradoRecibos()
8088: openMeuReciboDireto()
8092: abrirAvisoDev()
8098: fecharAvisoDev()
8099: avisoDevTexto()
8106: enviarAvisoDev()
8126: openMeusRecibos()
8133: closeMeusRecibos()
8134: reciboPdfHtml()
8145: verMeuRecibo()
8152: voltarMeusRecibos()
8153: pdfMeuRecibo()
8157: shareMeuRecibo()
8166: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
8167: editVehicleRent()
8184: nextParcel()
8190: fillNewPixValues()
8226: newPixParts()
8257: **PERÍODO E VENCIMENTO DA COBRANÇA**
8258: dataISO()
8259: dataDe()
8260: dataMais()
8261: dataBR()
8262: diasEntre()
8263: isoSP()
8264: pixPeriodo()
8271: pixDesc()
8272: pixDiasPeriodo()
8277: marcarAjustesPorVenc()
8282: pixDatasNovo()
8291: pixDatasMudou()
8302: pixAluguelProporcional()
8310: pixPeriodoInfo()
8323: pixAddLinha()
8330: pixLinhas()
8332: descSoma()
8342: calcNewPix()
8351: **RECIBO DE PAGAMENTO**
8355: receiptValue()
8356: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8357: atrasoDados()
8361: cobrarAtraso()
8378: allocatePix()
8409: reciboData()
8432: fmtDateTimeBR()
8433: reciboTexto()
8484: openRecibo()
8501: closeRecibo()
8502: **CORRIGIR RECIBO**
8504: corrigirLinhaHtml()
8514: openCorrigirRecibo()
8537: closeCorrigirRecibo()
8538: corrigirLer()
8544: corrigirSoma()
8551: salvarCorrigirRecibo()
8568: copyRecibo()
8573: reciboCanvas()
8590: reciboPdfBlob()
8608: shareReciboPdf()
8624: rotularTabelas()
8642: areaAberta()
8643: markAreas()
8653: closeAreas()
8657: toggleArea()
8665: dobraSalva()
8666: setDobra()
8671: toggleDobra()
8678: dobraTopo()
8685: renderMasterResumo()
8699: renderMasterTopo()
8721: loadIA()
8743: updateIABadge()
8748: loadIASetting()
8754: paintIASwitch()
8760: toggleIA()
8767: loadRobo()
8776: iaPrepararQr()
8781: copiarCodigoRobo()
8801: paintRobo()
8830: pedirCodigoRobo()
8839: toggleRobo()
8854: iaTodosGerar()
8872: iaTodosCancelar()
8876: iaTodosConfirmar()
8890: loadIARules()
8895: iaAbrirPdf()
8901: renderIARules()
8905: saveIARules()
8910: addIARule()
8915: delIARule()
8919: openIA()
8934: closeIA()
8935: iaShow()
8936: iaPhone()
8941: renderIA()
8983: iaAprovar()
8992: iaPhone2()
8993: iaSend()
9024: iaMark()
9035: iaDelete()
9046: openPixArea()
9055: closePixArea()
9056: renderPixArea()
9096: irParaMotorista()
9107: openEditPix()
9145: deletePix()
9157: closeNewPix()
9159: saveNewPix()
9250: pushSupported()
9251: isIOS()
9252: isStandalone()
9253: b64ToBytes()
9259: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9264: notifStatus()
9272: stepsList()
9276: notifHelpHtml()
9310: renderNotifModal()
9322: checkDriverNotifications()
9355: activateFromModal()
9368: refreshNotifButton()
9387: subscribePush()
9402: enableNotifications()
9422: closeDocViewer()
9430: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9442: allFeaturesOn()
9443: feat()
9444: loadDriverFeatures()
9451: saveDriverFeatures()
9456: drawFeatureToggles()
9471: setAllFeatures()
9482: applyDriverFeatures()
9497: **PIX: conferência do código e QR code desenhado no aparelho**
9498: crc16()
9506: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9508: pixTxt()
9509: pixCampo()
9510: pixGerarCodigo()
9520: pixAutoLigado()
9521: pixAutoMudou()
9526: gerarPixAuto()
9542: pixRecebedorCarregar()
9553: pixRecebedorGuardar()
9560: pixValid()
9566: renderPixQr()
9576: previewNewPixQr()
9586: **FOTO DO MOTORISTA (recortada da CNH)**
9587: photoPath()
9588: fileToCanvas()
9607: cropPhoto()
9621: savePhoto()
9626: photoBoxFrom()
9632: fillAvatar()
9643: fillAvatars()
9656: storedFile()
9663: photoFromCnh()
9675: **FOTO DO PERFIL ACOMPANHA A CNH**
9678: cnhStamp()
9679: photoFiles()
9687: avatarPath()
9692: syncCnhPhotos()
9716: pickImage()
9719: changeDriverPhoto()
9735: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9737: uploadTmp()
9744: clearTmp()
9749: aiReadFiles()
9755: okDateISO()
9757: noAccents()
9759: makeUsername()
9768: titleCase()
9769: syncNewDriverAccess()
9775: setNewDriverPhoto()
9780: pickNewDriverPhoto()
9784: resetNewDriverForm()
9792: newDriverDocChosen()
9826: anoCrlv()
9830: formatVehicleBrand()
9835: inferVehicleBrand()
9844: normalizeCrlvFields()
9863: applyCrlvFields()
9876: aiReadCrlv()
9890: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9891: sendWelcomeEmail()
9897: showCredentials()
9908: demoAssistente()
9927: **PERGUNTAR À IA (ÁREA IA, só o master)**
9931: iaChatReset()
9932: iaNorm()
9933: iaAcha()
9939: iaVeicTxt()
9940: iaCamposVeic()
9941: iaDataOk()
9942: iaOpcoes()
9943: iaTodosMotoristas()
9947: iaFerramenta()
10042: renderIAChat()
10059: iaChatDica()
10060: iaChatEnviar()
10095: iaChatNota()
10096: iaCancelarCartao()
10097: iaConfirmarCartao()
10142: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
10143: syncAppFinState()
10152: renderAppEarnings()
10234: saveAppEarning()
10261: workDayISO()
10262: paintDayOff()
10271: renderDayOff()
10278: setDayOff()
10288: aiReadEarning()
10321: **DESPESAS DO APLICATIVO**
10323: appExpCustomTypes()
10324: fillAppExpTypes()
10331: onAppExpTypeChange()
10336: saveAppExpense()
10361: deleteAppExpense()
10370: deleteAppEarning()
10467: loadTermsAcceptances()
10479: termsOf()
10480: currentAcceptance()
10481: needsTermsAcceptance()
10484: fmtDateTime()
10487: termsPlainText()
10491: termsHash()
10499: openTermsGate()
10522: termsGateCheck()
10530: acceptTerms()
10550: acceptanceHtml()
10561: openTermsViewer()
10579: closeTerms()
10585: downloadTermsCopy()
10606: termsBadgeMaster()
10613: termsMasterDetail()
10654: renderTermsSetupBanner()
10667: copyTermsSql()
10677: cnhExpired()
10678: cnhWaiting()
10679: onlyDigits()
10680: normName()
10682: verifyCnh()
10694: renderCnhBanner()
10712: sendNewCnh()
10760: cnhBadgeMaster()
10768: applyPendingCnh()
10776: autoReadNewCnhs()
10794: cnhPendingHtml()
10808: recheckPendingCnh()
10818: rejectPendingCnh()
10828: showContractDoc()
10946: inspectPdfSignaturesBytes()
10965: readPdfFileAsBase64AndInspect()
10980: govBrSignersList()
10992: renderGovBrFlowBox()
11044: driverGovBrBlockHtml()
11073: govBrPublicAppBaseUrl()
11077: createGovBrInvite()
11109: submitMasterGovBrPdf()
11130: submitDriverGovBrPdf()
11149: loadGovBrInvitePage()
11220: submitGovBrInvitePdf()
11239: exitGovBrInviteToLogin()
11258: contractPeriodLabel()
11259: contractStatusBadge()
11263: pdfSafeText()
11275: contractPdfFileName()
11284: cwBuildDepositChargeText()
11326: cwBuildDepositClauseText()
11338: lcClauseStart()
11345: buildDefaultClauses()
11417: generateContractPdfBytes()
11436: drawHeader()
11441: newPage()
11448: ensureSpace()
11451: wrapLines()
11475: drawJustifiedLine()
11741: renderContractsTab()
11795: renderDriverRentalContractsBox()
11854: openContractForDriver()
11861: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11863: closeContractWizard()
11864: cwPopulateSelects()
11872: cwPopulateLocadores()
11884: cwOnLocadorChange()
11893: defaultWitness1ForLocador()
11901: cwApplyDefaultWitness1()
11914: cwFillLocador()
11923: cwFillDepositFromDriver()
11951: cwFillDepositFromComercial()
11973: cwSyncClauseIdx()
11982: cwSyncDepositClauseOnly()
11983: cwUpdateTrialPreview()
11999: cwDepCalc()
12044: cwApplyDriverContractDefaults()
12061: cwFillDriver()
12080: cwUpdateCrlvBar()
12089: cwNeedsCrlvFill()
12093: cwRefreshMissingBoxIfVisible()
12102: cwReadVehicleCrlv()
12151: cwReadCurrentVehicleCrlv()
12157: cwFillVehicle()
12179: cwOnDriverChange()
12195: cwOnVehicleChange()
12208: cwDefaultChecklist()
12213: cwToggleVistoriaFields()
12218: cwRenderInspChecklist()
12237: cwRenderInspDamagesSummary()
12251: cwRenderInspPhotos()
12288: cwUpdateInspPhotoDamage()
12296: cwSyncVistoriaFromVehicle()
12313: cwImportSavedPhotos()
12329: cwUploadInspPhotos()
12369: cwAnalyzeInspWithAI()
12378: cwReadSnapshot()
12437: cwRenderClausesEditor()
12447: cwRebuildClauses()
12455: cwRenderPreview()
12510: cwTogglePreview()
12515: validateContractForEmission()
12532: openContractWizard()
12667: cwSyncSources()
12722: logContractHistory()
12731: persistContract()
12822: saveContractDraft()
12823: emitContract()
12825: ensureContractPdfBlob()
12836: downloadContractPdf()
12848: printContractPdf()
12861: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12862: closeContractDetail()
12863: openContractDetail()
12936: saveContractSignatures()
12963: uploadSignedContractFile()
12985: terminateContractPrompt()
13000: clearDriverPathsIfMatching()
13010: cancelContractPrompt()
13026: deleteContractPrompt()
13080: inspectionTypeBadge()
13084: inspectionStatusBadge()
13088: inspectionPdfFileName()
13095: switchContractsSubtab()
13108: renderInspectionsTab()
13168: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
13169: runInspectionBatchAI()
13192: promptInspectionDamageConfirmation()
13270: processInspectionPhotosWithAI()
13326: analyzeSavedInspectionPhotos()
13342: renameInspectionPhoto()
13358: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13361: closeInspectionWizard()
13362: openInspectionWizard()
13426: iwCollectSavedPhotosFor()
13459: iwPopulateContractsAndBase()
13482: iwSyncHeaderAndLegal()
13494: iwOnTypeChange()
13500: iwOnVehicleChange()
13518: iwOnDriverChange()
13523: iwOnContractChange()
13530: iwImportSavedPhotos()
13541: iwUploadPhotos()
13594: iwResolveEntregaBaseline()
13615: iwRunAIOnList()
13641: iwAnalyzeWithAI()
13648: iwRenderPhotos()
13687: iwUpdatePhotoField()
13692: iwUpdatePhotoDamage()
13700: iwRemovePhoto()
13706: iwRenderDamagesSummary()
13721: iwRenderComparison()
13740: iwRenderChecklist()
13759: persistInspectionTerm()
13862: saveInspectionDraft()
13863: emitInspectionTerm()
13865: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13866: blobToEmbeddableJpeg()
13896: embedBlobIntoPdf()
13909: generateInspectionPdfBytes()
14109: ensureInspectionPdfBlob()
14119: downloadInspectionPdf()
14131: printInspectionPdf()
14144: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
14145: closeInspectionDetail()
14146: openInspectionDetail()
14206: saveInspectionSignatures()
14232: uploadSignedInspectionFile()
14254: cancelInspectionPrompt()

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

## supabase/functions/motora-api-motorista/index.ts (211 linhas)

17: json()
20: erro()
21: negar()
22: brl()
23: reais()
29: dia()
30: data()
39: descricao()
48: imagemPix()
78: atender()
105: resposta()
161: aviso()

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
