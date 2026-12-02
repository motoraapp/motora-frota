# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 02/12/2026, 20:26:26. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14003 linhas)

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
6255: metaAluguel()
6291: renderMetas()
6296: renderFinance()
6355: openFinCardDetail()
6562: openFinExtrato()
6656: renderFinExtratoView()
6737: openFinExtratoReport()
6754: renderFinGrafico()
6774: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6776: okEmail()
6778: openEmailCompose()
6799: closeEmailCompose()
6800: sendEmailCompose()
6815: emailRecibo()
6820: emailIA()
6828: **RELATÓRIO DO FINANCEIRO**
6830: finFiltersText()
6835: finPeriodText()
6842: buildReportHtml()
6864: openFinReport()
6874: closeFinReport()
6875: printFinReport()
6879: shareFinReport()
6889: emailFinReport()
6895: **DESPESAS DO VEÍCULO**
6897: openExpenses()
6909: closeExpenses()
6910: fillExpenseTypes()
6915: createExpenseType()
6930: aiReadExpense()
6962: renderExpenses()
6984: saveExpense()
7011: deleteExpense()
7040: inspSlotLabel()
7043: normalizeInspDbSlot()
7046: photoDamageBadge()
7055: buildVehicleInspectionReport()
7092: copyVehicleInspectionText()
7100: photoCard()
7142: inspectionHtml()
7222: hydrateImages()
7228: openInspection()
7236: closeInspection()
7240: renderInspectionModal()
7247: uploadInspection()
7304: deleteInspectionPhoto()
7324: fmtDue()
7330: nextDueLocal()
7341: openNewPix()
7371: **CAUÇÃO DO MOTORISTA**
7372: cauOf()
7373: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7374: devOf()
7375: devCobrancas()
7377: devPrevisao()
7385: dfDevRender()
7412: dfDevIr()
7413: dfDevSalvar()
7418: dfDevAvisar()
7424: dfDevDesfazer()
7428: dfDevReceber()
7437: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7441: cauPlano()
7449: cauParcela()
7456: cauParcelasTexto()
7460: cauNext()
7467: dfCauFill()
7477: dfCauCalc()
7505: dfCauRead()
7518: expTypeName()
7522: driverFinVehicleId()
7534: cauEntradaItem()
7548: cauPagoDespesaItem()
7563: **CAUÇÃO: quanto já foi pago**
7565: cauStatus()
7575: obsResumoHtml()
7576: cauResumoHtml()
7581: **MULTAS E OUTRAS DESPESAS**
7582: multasOf()
7584: multaPagaAuto()
7589: multasAbertas()
7590: multasPendentes()
7591: multasResumoHtml()
7599: cobOf()
7600: dfCobFill()
7606: dfCobRead()
7609: dfCobInfo()
7619: cobResumoHtml()
7623: ajustesOf()
7627: ajusteVale()
7628: isoDia()
7630: vencProxima()
7631: previsaoProxima()
7645: previsaoHtml()
7649: dfAjRender()
7655: addAjuste()
7664: delAjuste()
7669: abrirAjustes()
7670: renderProxCobrancas()
7676: savePixExtra()
7684: dfMultFill()
7692: fdPaga()
7693: dfMultRender()
7702: toggleMultas()
7709: addMulta()
7719: delMulta()
7727: multaPaga()
7736: renderDriverExtras()
7764: mondayAfter()
7772: renderDriverProfileExtras()
7838: semanaDoPix()
7844: **MEUS RECIBOS (área do motorista)**
7846: meusRecibosLista()
7850: reciboRowHtml()
7858: renderEncerradoRecibos()
7863: openMeuReciboDireto()
7867: abrirAvisoDev()
7873: fecharAvisoDev()
7874: avisoDevTexto()
7881: enviarAvisoDev()
7901: openMeusRecibos()
7908: closeMeusRecibos()
7909: reciboPdfHtml()
7920: verMeuRecibo()
7927: voltarMeusRecibos()
7928: pdfMeuRecibo()
7932: shareMeuRecibo()
7941: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
7942: editVehicleRent()
7959: nextParcel()
7965: fillNewPixValues()
8001: newPixParts()
8032: **PERÍODO E VENCIMENTO DA COBRANÇA**
8033: dataISO()
8034: dataDe()
8035: dataMais()
8036: dataBR()
8037: diasEntre()
8038: isoSP()
8039: pixPeriodo()
8046: pixDesc()
8047: pixDiasPeriodo()
8052: marcarAjustesPorVenc()
8057: pixDatasNovo()
8066: pixDatasMudou()
8077: pixAluguelProporcional()
8085: pixPeriodoInfo()
8098: pixAddLinha()
8105: pixLinhas()
8107: descSoma()
8117: calcNewPix()
8126: **RECIBO DE PAGAMENTO**
8130: receiptValue()
8131: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8132: atrasoDados()
8136: cobrarAtraso()
8153: allocatePix()
8172: reciboData()
8195: fmtDateTimeBR()
8196: reciboTexto()
8247: openRecibo()
8264: closeRecibo()
8265: **CORRIGIR RECIBO**
8267: corrigirLinhaHtml()
8277: openCorrigirRecibo()
8300: closeCorrigirRecibo()
8301: corrigirLer()
8307: corrigirSoma()
8314: salvarCorrigirRecibo()
8331: copyRecibo()
8336: reciboCanvas()
8353: reciboPdfBlob()
8371: shareReciboPdf()
8387: rotularTabelas()
8405: areaAberta()
8406: markAreas()
8416: closeAreas()
8420: toggleArea()
8428: dobraSalva()
8429: setDobra()
8434: toggleDobra()
8441: dobraTopo()
8448: renderMasterResumo()
8462: renderMasterTopo()
8484: loadIA()
8506: updateIABadge()
8511: loadIASetting()
8517: paintIASwitch()
8523: toggleIA()
8530: loadRobo()
8539: iaPrepararQr()
8544: paintRobo()
8573: pedirCodigoRobo()
8582: toggleRobo()
8597: iaTodosGerar()
8615: iaTodosCancelar()
8619: iaTodosConfirmar()
8633: loadIARules()
8638: iaAbrirPdf()
8644: renderIARules()
8648: saveIARules()
8653: addIARule()
8658: delIARule()
8662: openIA()
8677: closeIA()
8678: iaShow()
8679: iaPhone()
8684: renderIA()
8726: iaAprovar()
8735: iaPhone2()
8736: iaSend()
8767: iaMark()
8778: iaDelete()
8789: openPixArea()
8798: closePixArea()
8799: renderPixArea()
8839: irParaMotorista()
8850: openEditPix()
8879: deletePix()
8891: closeNewPix()
8893: saveNewPix()
8984: pushSupported()
8985: isIOS()
8986: isStandalone()
8987: b64ToBytes()
8993: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
8998: notifStatus()
9006: stepsList()
9010: notifHelpHtml()
9044: renderNotifModal()
9056: checkDriverNotifications()
9089: activateFromModal()
9102: refreshNotifButton()
9121: subscribePush()
9136: enableNotifications()
9156: closeDocViewer()
9164: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9176: allFeaturesOn()
9177: feat()
9178: loadDriverFeatures()
9185: saveDriverFeatures()
9190: drawFeatureToggles()
9205: setAllFeatures()
9216: applyDriverFeatures()
9231: **PIX: conferência do código e QR code desenhado no aparelho**
9232: crc16()
9240: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9242: pixTxt()
9243: pixCampo()
9244: pixGerarCodigo()
9254: pixAutoLigado()
9255: pixAutoMudou()
9260: gerarPixAuto()
9276: pixRecebedorCarregar()
9287: pixRecebedorGuardar()
9294: pixValid()
9300: renderPixQr()
9310: previewNewPixQr()
9320: **FOTO DO MOTORISTA (recortada da CNH)**
9321: photoPath()
9322: fileToCanvas()
9341: cropPhoto()
9355: savePhoto()
9360: photoBoxFrom()
9366: fillAvatar()
9377: fillAvatars()
9390: storedFile()
9397: photoFromCnh()
9409: **FOTO DO PERFIL ACOMPANHA A CNH**
9412: cnhStamp()
9413: photoFiles()
9421: avatarPath()
9426: syncCnhPhotos()
9450: pickImage()
9453: changeDriverPhoto()
9469: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9471: uploadTmp()
9478: clearTmp()
9483: aiReadFiles()
9489: okDateISO()
9491: noAccents()
9493: makeUsername()
9502: titleCase()
9503: syncNewDriverAccess()
9509: setNewDriverPhoto()
9514: pickNewDriverPhoto()
9518: resetNewDriverForm()
9526: newDriverDocChosen()
9560: anoCrlv()
9564: formatVehicleBrand()
9569: inferVehicleBrand()
9578: normalizeCrlvFields()
9597: applyCrlvFields()
9610: aiReadCrlv()
9624: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9625: sendWelcomeEmail()
9631: showCredentials()
9642: demoAssistente()
9661: **PERGUNTAR À IA (ÁREA IA, só o master)**
9665: iaChatReset()
9666: iaNorm()
9667: iaAcha()
9673: iaVeicTxt()
9674: iaCamposVeic()
9675: iaDataOk()
9676: iaOpcoes()
9677: iaTodosMotoristas()
9681: iaFerramenta()
9776: renderIAChat()
9793: iaChatDica()
9794: iaChatEnviar()
9829: iaChatNota()
9830: iaCancelarCartao()
9831: iaConfirmarCartao()
9876: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
9877: syncAppFinState()
9886: renderAppEarnings()
9966: saveAppEarning()
9993: workDayISO()
9994: paintDayOff()
10003: renderDayOff()
10010: setDayOff()
10020: aiReadEarning()
10053: **DESPESAS DO APLICATIVO**
10055: appExpCustomTypes()
10056: fillAppExpTypes()
10063: onAppExpTypeChange()
10068: saveAppExpense()
10093: deleteAppExpense()
10102: deleteAppEarning()
10199: loadTermsAcceptances()
10211: termsOf()
10212: currentAcceptance()
10213: needsTermsAcceptance()
10216: fmtDateTime()
10219: termsPlainText()
10223: termsHash()
10231: openTermsGate()
10254: termsGateCheck()
10262: acceptTerms()
10282: acceptanceHtml()
10293: openTermsViewer()
10311: closeTerms()
10317: downloadTermsCopy()
10338: termsBadgeMaster()
10345: termsMasterDetail()
10386: renderTermsSetupBanner()
10399: copyTermsSql()
10409: cnhExpired()
10410: cnhWaiting()
10411: onlyDigits()
10412: normName()
10414: verifyCnh()
10426: renderCnhBanner()
10444: sendNewCnh()
10492: cnhBadgeMaster()
10500: applyPendingCnh()
10508: autoReadNewCnhs()
10526: cnhPendingHtml()
10540: recheckPendingCnh()
10550: rejectPendingCnh()
10560: showContractDoc()
10678: inspectPdfSignaturesBytes()
10697: readPdfFileAsBase64AndInspect()
10712: govBrSignersList()
10724: renderGovBrFlowBox()
10776: driverGovBrBlockHtml()
10805: govBrPublicAppBaseUrl()
10809: createGovBrInvite()
10841: submitMasterGovBrPdf()
10862: submitDriverGovBrPdf()
10881: loadGovBrInvitePage()
10952: submitGovBrInvitePdf()
10971: exitGovBrInviteToLogin()
10990: contractPeriodLabel()
10991: contractStatusBadge()
10995: pdfSafeText()
11007: contractPdfFileName()
11016: cwBuildDepositChargeText()
11058: cwBuildDepositClauseText()
11070: lcClauseStart()
11077: buildDefaultClauses()
11149: generateContractPdfBytes()
11168: drawHeader()
11173: newPage()
11180: ensureSpace()
11183: wrapLines()
11207: drawJustifiedLine()
11473: renderContractsTab()
11527: renderDriverRentalContractsBox()
11586: openContractForDriver()
11593: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11595: closeContractWizard()
11596: cwPopulateSelects()
11604: cwPopulateLocadores()
11616: cwOnLocadorChange()
11625: defaultWitness1ForLocador()
11633: cwApplyDefaultWitness1()
11646: cwFillLocador()
11655: cwFillDepositFromDriver()
11683: cwFillDepositFromComercial()
11705: cwSyncClauseIdx()
11714: cwSyncDepositClauseOnly()
11715: cwUpdateTrialPreview()
11731: cwDepCalc()
11776: cwApplyDriverContractDefaults()
11793: cwFillDriver()
11812: cwUpdateCrlvBar()
11821: cwNeedsCrlvFill()
11825: cwRefreshMissingBoxIfVisible()
11834: cwReadVehicleCrlv()
11883: cwReadCurrentVehicleCrlv()
11889: cwFillVehicle()
11911: cwOnDriverChange()
11927: cwOnVehicleChange()
11940: cwDefaultChecklist()
11945: cwToggleVistoriaFields()
11950: cwRenderInspChecklist()
11969: cwRenderInspDamagesSummary()
11983: cwRenderInspPhotos()
12020: cwUpdateInspPhotoDamage()
12028: cwSyncVistoriaFromVehicle()
12045: cwImportSavedPhotos()
12061: cwUploadInspPhotos()
12101: cwAnalyzeInspWithAI()
12110: cwReadSnapshot()
12169: cwRenderClausesEditor()
12179: cwRebuildClauses()
12187: cwRenderPreview()
12242: cwTogglePreview()
12247: validateContractForEmission()
12264: openContractWizard()
12399: cwSyncSources()
12454: logContractHistory()
12463: persistContract()
12554: saveContractDraft()
12555: emitContract()
12557: ensureContractPdfBlob()
12568: downloadContractPdf()
12580: printContractPdf()
12593: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12594: closeContractDetail()
12595: openContractDetail()
12668: saveContractSignatures()
12695: uploadSignedContractFile()
12717: terminateContractPrompt()
12732: clearDriverPathsIfMatching()
12742: cancelContractPrompt()
12758: deleteContractPrompt()
12812: inspectionTypeBadge()
12816: inspectionStatusBadge()
12820: inspectionPdfFileName()
12827: switchContractsSubtab()
12840: renderInspectionsTab()
12900: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
12901: runInspectionBatchAI()
12924: promptInspectionDamageConfirmation()
13002: processInspectionPhotosWithAI()
13058: analyzeSavedInspectionPhotos()
13074: renameInspectionPhoto()
13090: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13093: closeInspectionWizard()
13094: openInspectionWizard()
13158: iwCollectSavedPhotosFor()
13191: iwPopulateContractsAndBase()
13214: iwSyncHeaderAndLegal()
13226: iwOnTypeChange()
13232: iwOnVehicleChange()
13250: iwOnDriverChange()
13255: iwOnContractChange()
13262: iwImportSavedPhotos()
13273: iwUploadPhotos()
13326: iwResolveEntregaBaseline()
13347: iwRunAIOnList()
13373: iwAnalyzeWithAI()
13380: iwRenderPhotos()
13419: iwUpdatePhotoField()
13424: iwUpdatePhotoDamage()
13432: iwRemovePhoto()
13438: iwRenderDamagesSummary()
13453: iwRenderComparison()
13472: iwRenderChecklist()
13491: persistInspectionTerm()
13594: saveInspectionDraft()
13595: emitInspectionTerm()
13597: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13598: blobToEmbeddableJpeg()
13628: embedBlobIntoPdf()
13641: generateInspectionPdfBytes()
13841: ensureInspectionPdfBlob()
13851: downloadInspectionPdf()
13863: printInspectionPdf()
13876: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
13877: closeInspectionDetail()
13878: openInspectionDetail()
13938: saveInspectionSignatures()
13964: uploadSignedInspectionFile()
13986: cancelInspectionPrompt()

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
