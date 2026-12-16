# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 16/12/2026, 09:26:16. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14247 linhas)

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
4132: switchDriverTab()
4147: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4150: parsePixKey()
4154: normalizePixKey()
4162: pixKeyLooksOk()
4170: togglePixKeyFields()
4176: updatePixKeyPlaceholder()
4187: folhaPixAsaas()
4206: fecharFolhaPix()
4207: copiarFolhaPix()
4213: copyPixKey()
4220: copyPixCode()
4232: receiptBadge()
4242: receiptMasterBox()
4269: receiptAction()
4276: confirmReceipt()
4306: rejectReceipt()
4318: recheckReceipt()
4327: uploadReceipt()
4350: switchMasterTab()
4369: maskPhone()
4378: waLink()
4383: allVeh()
4384: allDrv()
4385: chargeVehicleId()
4397: enviarPedidoParcialAsaas()
4414: pedirPixParcial()
4424: restaurarPixTotal()
4429: responderPixParcial()
4453: contrato30Info()
4483: encerrarContrato()
4500: encerrarContratoPrompt()
4513: reativarContrato()
4537: marcarCaucaoPagoArquivar()
4558: desarquivarFicha()
4576: deliveryInspectionHtml()
4615: uploadDeliveryPhotos()
4642: delDeliveryPhoto()
4660: addCauDesconto()
4685: puxarMultaCaucao()
4706: delCauDesconto()
4728: dfCauDescontosHtml()
4761: dfContratoRender()
4805: encerrarContratoConfirmFicha()
4812: renderMasterPanel()
4977: renderArchivedDrivers()
5022: handleAddVehicle()
5062: deleteVehicle()
5063: cancelDeleteVehicle()
5065: confirmDeleteVehicle()
5089: abrirEditarVeiculo()
5111: evReadStoredCrlv()
5136: evReadChosenCrlv()
5152: fecharEditarVeiculo()
5153: salvarEditarVeiculo()
5190: drvCauMostra()
5197: drvCauLer()
5205: handleAddDriver()
5283: marcarSituacao()
5293: updateDriverPaymentStatus()
5304: cobrancaAberta()
5308: proximoDiaISO()
5309: mudarDiaPagamento()
5322: tirarEncargos()
5343: aplicarDiaPagamento()
5373: deleteDriver()
5374: cancelDeleteDriver()
5376: confirmDeleteDriver()
5398: isImageFile()
5400: prepareFile()
5422: uploadFile()
5433: fileUrl()
5444: downloadName()
5448: renderFilePreview()
5468: renderPdfToCanvas()
5495: viewDoc()
5516: **DINHEIRO**
5517: parseMoney()
5526: fmtCentavos()
5530: mascaraCentavos()
5548: fmtMoney()
5549: fmtDate()
5550: todayISO()
5552: **CONFIGURAÇÕES (Gemini e Google Drive)**
5554: loadConfigStatus()
5559: paintConfig()
5564: fillOwnerVehicleSelect()
5570: saveOwnerVehicle()
5592: locadorMerged()
5605: getLocadoresList()
5625: locadorForVehicle()
5634: fillLocadorSettings()
5654: cfgOnLocadorChange()
5655: upsertLocadorInList()
5685: deleteLocadorSetting()
5701: saveLocadorSettings()
5729: openSettings()
5746: fillWhatsLocadora()
5754: salvarWhatsLocadora()
5765: closeSettings()
5766: saveConfig()
5776: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5777: renderAsaasDrivers()
5804: toggleDriverAsaas()
5836: getAtrasoCfg()
5840: fillAtrasoCfg()
5847: saveAtrasoCfg()
5864: atrasoDataBR()
5869: atrasoPrazoUtil()
5876: calcEncargosAtraso()
5895: ehLinhaEncargo()
5896: calcAtrasoMotorista()
5929: atualizarPixAtraso()
5942: loadAsaasInfo()
5956: saveAsaas()
5964: testarAsaas()
5971: copiarAsaas()
5975: testDrive()
5982: resyncDrive()
5990: **FICHA DO MOTORISTA**
5995: museEl()
5996: limparMuse()
6003: statusMuse()
6020: alterarMuse()
6043: copiarMuse()
6054: openDriverFile()
6087: closeDriverFile()
6089: saveDriverFile()
6156: aiFillDriver()
6195: **CONTROLE FINANCEIRO**
6196: finRange()
6213: dayBR()
6214: inRange()
6216: onFinPeriodChange()
6222: fillFinFilters()
6230: clearFinFilters()
6234: updateFinFilterCount()
6243: openFinance()
6249: switchFinTab()
6260: finCardBtn()
6268: closeFinCardDetail()
6269: closeFinance()
6271: collectRentFinData()
6322: **METAS (02/12/2026, pedido da Dara)**
6326: metaBarra()
6330: metaSituacao()
6335: metaApp()
6366: metaAluguel()
6411: metaProjApp()
6420: metaProjAlu()
6431: metaLinha()
6434: abrirMetaDetalhe()
6506: fecharMetaDetalhe()
6507: renderMetas()
6512: renderFinance()
6571: openFinCardDetail()
6778: openFinExtrato()
6872: renderFinExtratoView()
6953: openFinExtratoReport()
6970: renderFinGrafico()
6990: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6992: okEmail()
6994: openEmailCompose()
7015: closeEmailCompose()
7016: sendEmailCompose()
7031: emailRecibo()
7036: emailIA()
7044: **RELATÓRIO DO FINANCEIRO**
7046: finFiltersText()
7051: finPeriodText()
7058: buildReportHtml()
7080: openFinReport()
7090: closeFinReport()
7091: printFinReport()
7095: shareFinReport()
7105: emailFinReport()
7111: **DESPESAS DO VEÍCULO**
7113: openExpenses()
7125: closeExpenses()
7126: fillExpenseTypes()
7131: createExpenseType()
7146: aiReadExpense()
7178: renderExpenses()
7200: saveExpense()
7227: deleteExpense()
7256: inspSlotLabel()
7259: normalizeInspDbSlot()
7262: photoDamageBadge()
7271: buildVehicleInspectionReport()
7308: copyVehicleInspectionText()
7316: photoCard()
7358: inspectionHtml()
7438: hydrateImages()
7444: openInspection()
7452: closeInspection()
7456: renderInspectionModal()
7463: uploadInspection()
7520: deleteInspectionPhoto()
7540: fmtDue()
7546: nextDueLocal()
7557: openNewPix()
7587: **CAUÇÃO DO MOTORISTA**
7588: cauOf()
7589: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7590: devOf()
7591: devCobrancas()
7593: devPrevisao()
7601: dfDevRender()
7628: dfDevIr()
7629: dfDevSalvar()
7634: dfDevAvisar()
7640: dfDevDesfazer()
7644: dfDevReceber()
7653: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7657: cauPlano()
7665: cauParcela()
7672: cauParcelasTexto()
7676: cauNext()
7683: dfCauFill()
7693: dfCauCalc()
7721: dfCauRead()
7734: expTypeName()
7738: driverFinVehicleId()
7750: cauEntradaItem()
7764: cauPagoDespesaItem()
7779: **CAUÇÃO: quanto já foi pago**
7781: cauStatus()
7791: obsResumoHtml()
7792: cauResumoHtml()
7797: **MULTAS E OUTRAS DESPESAS**
7798: multasOf()
7800: multaPagaAuto()
7805: multasAbertas()
7806: multasPendentes()
7807: multasResumoHtml()
7815: cobOf()
7816: dfCobFill()
7822: dfCobRead()
7825: dfCobInfo()
7835: cobResumoHtml()
7839: ajustesOf()
7843: ajusteVale()
7844: isoDia()
7846: vencProxima()
7847: previsaoProxima()
7861: previsaoHtml()
7865: dfAjRender()
7871: addAjuste()
7880: delAjuste()
7885: abrirAjustes()
7886: renderProxCobrancas()
7892: savePixExtra()
7900: dfMultFill()
7908: fdPaga()
7909: dfMultRender()
7918: toggleMultas()
7925: addMulta()
7935: delMulta()
7943: multaPaga()
7952: renderDriverExtras()
7980: mondayAfter()
7988: renderDriverProfileExtras()
8054: semanaDoPix()
8060: **MEUS RECIBOS (área do motorista)**
8062: meusRecibosLista()
8066: reciboRowHtml()
8074: renderEncerradoRecibos()
8079: openMeuReciboDireto()
8083: abrirAvisoDev()
8089: fecharAvisoDev()
8090: avisoDevTexto()
8097: enviarAvisoDev()
8117: openMeusRecibos()
8124: closeMeusRecibos()
8125: reciboPdfHtml()
8136: verMeuRecibo()
8143: voltarMeusRecibos()
8144: pdfMeuRecibo()
8148: shareMeuRecibo()
8157: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
8158: editVehicleRent()
8175: nextParcel()
8181: fillNewPixValues()
8217: newPixParts()
8248: **PERÍODO E VENCIMENTO DA COBRANÇA**
8249: dataISO()
8250: dataDe()
8251: dataMais()
8252: dataBR()
8253: diasEntre()
8254: isoSP()
8255: pixPeriodo()
8262: pixDesc()
8263: pixDiasPeriodo()
8268: marcarAjustesPorVenc()
8273: pixDatasNovo()
8282: pixDatasMudou()
8293: pixAluguelProporcional()
8301: pixPeriodoInfo()
8314: pixAddLinha()
8321: pixLinhas()
8323: descSoma()
8333: calcNewPix()
8342: **RECIBO DE PAGAMENTO**
8346: receiptValue()
8347: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8348: atrasoDados()
8352: cobrarAtraso()
8369: allocatePix()
8396: reciboData()
8419: fmtDateTimeBR()
8420: reciboTexto()
8471: openRecibo()
8488: closeRecibo()
8489: **CORRIGIR RECIBO**
8491: corrigirLinhaHtml()
8501: openCorrigirRecibo()
8524: closeCorrigirRecibo()
8525: corrigirLer()
8531: corrigirSoma()
8538: salvarCorrigirRecibo()
8555: copyRecibo()
8560: reciboCanvas()
8577: reciboPdfBlob()
8595: shareReciboPdf()
8611: rotularTabelas()
8629: areaAberta()
8630: markAreas()
8640: closeAreas()
8644: toggleArea()
8652: dobraSalva()
8653: setDobra()
8658: toggleDobra()
8665: dobraTopo()
8672: renderMasterResumo()
8686: renderMasterTopo()
8708: loadIA()
8730: updateIABadge()
8735: loadIASetting()
8741: paintIASwitch()
8747: toggleIA()
8754: loadRobo()
8763: iaPrepararQr()
8768: copiarCodigoRobo()
8788: paintRobo()
8817: pedirCodigoRobo()
8826: toggleRobo()
8841: iaTodosGerar()
8859: iaTodosCancelar()
8863: iaTodosConfirmar()
8877: loadIARules()
8882: iaAbrirPdf()
8888: renderIARules()
8892: saveIARules()
8897: addIARule()
8902: delIARule()
8906: openIA()
8921: closeIA()
8922: iaShow()
8923: iaPhone()
8928: renderIA()
8970: iaAprovar()
8979: iaPhone2()
8980: iaSend()
9011: iaMark()
9022: iaDelete()
9033: openPixArea()
9042: closePixArea()
9043: renderPixArea()
9083: irParaMotorista()
9094: openEditPix()
9123: deletePix()
9135: closeNewPix()
9137: saveNewPix()
9228: pushSupported()
9229: isIOS()
9230: isStandalone()
9231: b64ToBytes()
9237: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9242: notifStatus()
9250: stepsList()
9254: notifHelpHtml()
9288: renderNotifModal()
9300: checkDriverNotifications()
9333: activateFromModal()
9346: refreshNotifButton()
9365: subscribePush()
9380: enableNotifications()
9400: closeDocViewer()
9408: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9420: allFeaturesOn()
9421: feat()
9422: loadDriverFeatures()
9429: saveDriverFeatures()
9434: drawFeatureToggles()
9449: setAllFeatures()
9460: applyDriverFeatures()
9475: **PIX: conferência do código e QR code desenhado no aparelho**
9476: crc16()
9484: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9486: pixTxt()
9487: pixCampo()
9488: pixGerarCodigo()
9498: pixAutoLigado()
9499: pixAutoMudou()
9504: gerarPixAuto()
9520: pixRecebedorCarregar()
9531: pixRecebedorGuardar()
9538: pixValid()
9544: renderPixQr()
9554: previewNewPixQr()
9564: **FOTO DO MOTORISTA (recortada da CNH)**
9565: photoPath()
9566: fileToCanvas()
9585: cropPhoto()
9599: savePhoto()
9604: photoBoxFrom()
9610: fillAvatar()
9621: fillAvatars()
9634: storedFile()
9641: photoFromCnh()
9653: **FOTO DO PERFIL ACOMPANHA A CNH**
9656: cnhStamp()
9657: photoFiles()
9665: avatarPath()
9670: syncCnhPhotos()
9694: pickImage()
9697: changeDriverPhoto()
9713: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9715: uploadTmp()
9722: clearTmp()
9727: aiReadFiles()
9733: okDateISO()
9735: noAccents()
9737: makeUsername()
9746: titleCase()
9747: syncNewDriverAccess()
9753: setNewDriverPhoto()
9758: pickNewDriverPhoto()
9762: resetNewDriverForm()
9770: newDriverDocChosen()
9804: anoCrlv()
9808: formatVehicleBrand()
9813: inferVehicleBrand()
9822: normalizeCrlvFields()
9841: applyCrlvFields()
9854: aiReadCrlv()
9868: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9869: sendWelcomeEmail()
9875: showCredentials()
9886: demoAssistente()
9905: **PERGUNTAR À IA (ÁREA IA, só o master)**
9909: iaChatReset()
9910: iaNorm()
9911: iaAcha()
9917: iaVeicTxt()
9918: iaCamposVeic()
9919: iaDataOk()
9920: iaOpcoes()
9921: iaTodosMotoristas()
9925: iaFerramenta()
10020: renderIAChat()
10037: iaChatDica()
10038: iaChatEnviar()
10073: iaChatNota()
10074: iaCancelarCartao()
10075: iaConfirmarCartao()
10120: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
10121: syncAppFinState()
10130: renderAppEarnings()
10210: saveAppEarning()
10237: workDayISO()
10238: paintDayOff()
10247: renderDayOff()
10254: setDayOff()
10264: aiReadEarning()
10297: **DESPESAS DO APLICATIVO**
10299: appExpCustomTypes()
10300: fillAppExpTypes()
10307: onAppExpTypeChange()
10312: saveAppExpense()
10337: deleteAppExpense()
10346: deleteAppEarning()
10443: loadTermsAcceptances()
10455: termsOf()
10456: currentAcceptance()
10457: needsTermsAcceptance()
10460: fmtDateTime()
10463: termsPlainText()
10467: termsHash()
10475: openTermsGate()
10498: termsGateCheck()
10506: acceptTerms()
10526: acceptanceHtml()
10537: openTermsViewer()
10555: closeTerms()
10561: downloadTermsCopy()
10582: termsBadgeMaster()
10589: termsMasterDetail()
10630: renderTermsSetupBanner()
10643: copyTermsSql()
10653: cnhExpired()
10654: cnhWaiting()
10655: onlyDigits()
10656: normName()
10658: verifyCnh()
10670: renderCnhBanner()
10688: sendNewCnh()
10736: cnhBadgeMaster()
10744: applyPendingCnh()
10752: autoReadNewCnhs()
10770: cnhPendingHtml()
10784: recheckPendingCnh()
10794: rejectPendingCnh()
10804: showContractDoc()
10922: inspectPdfSignaturesBytes()
10941: readPdfFileAsBase64AndInspect()
10956: govBrSignersList()
10968: renderGovBrFlowBox()
11020: driverGovBrBlockHtml()
11049: govBrPublicAppBaseUrl()
11053: createGovBrInvite()
11085: submitMasterGovBrPdf()
11106: submitDriverGovBrPdf()
11125: loadGovBrInvitePage()
11196: submitGovBrInvitePdf()
11215: exitGovBrInviteToLogin()
11234: contractPeriodLabel()
11235: contractStatusBadge()
11239: pdfSafeText()
11251: contractPdfFileName()
11260: cwBuildDepositChargeText()
11302: cwBuildDepositClauseText()
11314: lcClauseStart()
11321: buildDefaultClauses()
11393: generateContractPdfBytes()
11412: drawHeader()
11417: newPage()
11424: ensureSpace()
11427: wrapLines()
11451: drawJustifiedLine()
11717: renderContractsTab()
11771: renderDriverRentalContractsBox()
11830: openContractForDriver()
11837: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11839: closeContractWizard()
11840: cwPopulateSelects()
11848: cwPopulateLocadores()
11860: cwOnLocadorChange()
11869: defaultWitness1ForLocador()
11877: cwApplyDefaultWitness1()
11890: cwFillLocador()
11899: cwFillDepositFromDriver()
11927: cwFillDepositFromComercial()
11949: cwSyncClauseIdx()
11958: cwSyncDepositClauseOnly()
11959: cwUpdateTrialPreview()
11975: cwDepCalc()
12020: cwApplyDriverContractDefaults()
12037: cwFillDriver()
12056: cwUpdateCrlvBar()
12065: cwNeedsCrlvFill()
12069: cwRefreshMissingBoxIfVisible()
12078: cwReadVehicleCrlv()
12127: cwReadCurrentVehicleCrlv()
12133: cwFillVehicle()
12155: cwOnDriverChange()
12171: cwOnVehicleChange()
12184: cwDefaultChecklist()
12189: cwToggleVistoriaFields()
12194: cwRenderInspChecklist()
12213: cwRenderInspDamagesSummary()
12227: cwRenderInspPhotos()
12264: cwUpdateInspPhotoDamage()
12272: cwSyncVistoriaFromVehicle()
12289: cwImportSavedPhotos()
12305: cwUploadInspPhotos()
12345: cwAnalyzeInspWithAI()
12354: cwReadSnapshot()
12413: cwRenderClausesEditor()
12423: cwRebuildClauses()
12431: cwRenderPreview()
12486: cwTogglePreview()
12491: validateContractForEmission()
12508: openContractWizard()
12643: cwSyncSources()
12698: logContractHistory()
12707: persistContract()
12798: saveContractDraft()
12799: emitContract()
12801: ensureContractPdfBlob()
12812: downloadContractPdf()
12824: printContractPdf()
12837: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12838: closeContractDetail()
12839: openContractDetail()
12912: saveContractSignatures()
12939: uploadSignedContractFile()
12961: terminateContractPrompt()
12976: clearDriverPathsIfMatching()
12986: cancelContractPrompt()
13002: deleteContractPrompt()
13056: inspectionTypeBadge()
13060: inspectionStatusBadge()
13064: inspectionPdfFileName()
13071: switchContractsSubtab()
13084: renderInspectionsTab()
13144: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
13145: runInspectionBatchAI()
13168: promptInspectionDamageConfirmation()
13246: processInspectionPhotosWithAI()
13302: analyzeSavedInspectionPhotos()
13318: renameInspectionPhoto()
13334: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13337: closeInspectionWizard()
13338: openInspectionWizard()
13402: iwCollectSavedPhotosFor()
13435: iwPopulateContractsAndBase()
13458: iwSyncHeaderAndLegal()
13470: iwOnTypeChange()
13476: iwOnVehicleChange()
13494: iwOnDriverChange()
13499: iwOnContractChange()
13506: iwImportSavedPhotos()
13517: iwUploadPhotos()
13570: iwResolveEntregaBaseline()
13591: iwRunAIOnList()
13617: iwAnalyzeWithAI()
13624: iwRenderPhotos()
13663: iwUpdatePhotoField()
13668: iwUpdatePhotoDamage()
13676: iwRemovePhoto()
13682: iwRenderDamagesSummary()
13697: iwRenderComparison()
13716: iwRenderChecklist()
13735: persistInspectionTerm()
13838: saveInspectionDraft()
13839: emitInspectionTerm()
13841: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13842: blobToEmbeddableJpeg()
13872: embedBlobIntoPdf()
13885: generateInspectionPdfBytes()
14085: ensureInspectionPdfBlob()
14095: downloadInspectionPdf()
14107: printInspectionPdf()
14120: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
14121: closeInspectionDetail()
14122: openInspectionDetail()
14182: saveInspectionSignatures()
14208: uploadSignedInspectionFile()
14230: cancelInspectionPrompt()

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

## supabase/functions/_shared/saldo.ts (117 linhas)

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

## supabase/functions/motora-api-motorista/index.ts (158 linhas)

12: json()
15: erro()
16: negar()
17: brl()
18: reais()
24: dia()
25: data()
34: descricao()
42: codigoSeguro()
53: atender()
80: resposta()
126: aviso()

## supabase/functions/motora-asaas/index.ts (601 linhas)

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
352: atualizarPixRestante()
418: usuarioAuth()
427: ehMaster()
432: pixParcialMotorista()
492: autorizarParcial()
533: preparar()
534: limpa()
569: acao "pix_parcial"
572: acao "autorizar_parcial"
577: acao "pix_restante"
580: acao "preparar"
583: acao "atualizar_atraso"
594: acao "cobrar"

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
- supabase/2026-12-16-api-motorista.sql: Muse pessoal: a chave em texto só sai na resposta de geração.
- supabase/2026-12-16-pix-restante.sql: Webhooks RECEIVED e CONFIRMED podem chegar juntos. Encargos e recibo
