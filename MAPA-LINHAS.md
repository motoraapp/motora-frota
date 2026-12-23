# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 23/12/2026, 09:25:55. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14281 linhas)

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
1222: <!-- MODAL CONTROLE FINANCEIRO (MASTER) -->
1223: <!-- RECIBO DE PAGAMENTO (MASTER -> motorista pelo WhatsApp) -->
1224: #modalRecibo
1243: <!-- ÁREA DO PIX (MASTER): escolhe o motorista e envia, edita ou exclui o Pix -->
1244: #modalPixArea
1260: <!-- ÁREA IA (MASTER): mensagens de WhatsApp prontas para cada aviso enviado ao motorista -->
1261: #modalIA
1343: <!-- MEUS RECIBOS (motorista): todos os recibos pagos, cada um em PDF -->
1344: <!-- TROCAR MINHA SENHA (motorista e dono) -->
1345: #modalEditVeh
1382: #modalSenha
1405: #modalAvisoDev
1431: #modalMeusRecibos
1449: <!-- E-MAIL: a IA escreve, o dono confere e só então envia (sai pela conta Google do dono) -->
1450: #modalEmail
1470: <!-- RELATÓRIO DO FINANCEIRO (segue o período e os filtros escolhidos) -->
1471: #modalReport
1486: #modalFinCardDetail
1499: #modalFinance
1533: <!-- FILTROS -->
1583: <!-- DESPESAS DO APLICATIVO (gasolina, alimentação...) -->
1603: <!-- MODAL DESPESAS DO VEÍCULO (MASTER) -->
1604: #modalExpenses
1639: <!-- MODAL NOVO PIX -->
1640: #modalNewPix
1692: <!-- VALORES DA COBRANÇA: aluguel do carro (automático) + acréscimo − desconto -->
1750: <!-- CORRIGIR RECIBO: muda só o texto e o período; valor e comprovante não mudam -->
1751: #modalCorrigirRecibo
1765: <!-- MODAL WIZARD DE CONTRATO DE LOCAÇÃO -->
1766: #modalContractWizard
1782: <!-- Seleção Motorista & Veículo -->
1794: <!-- Locador -->
1815: <!-- Locatário -->
1836: <!-- Veículo -->
1859: <!-- Configuração Comercial -->
1935: <!-- Anexo I: Termo de Vistoria e Entrega Integrado -->
2003: <!-- Cláusulas editáveis -->
2015: <!-- Prévia -->
2029: <!-- MODAL DETALHE, ASSINATURAS E HISTÓRICO DO CONTRATO -->
2030: #modalContractDetail
2043: <!-- MODAL GERADOR DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO) -->
2044: #modalInspectionTerm
2105: <!-- Fotos da vistoria (lote + reuso + análise IA + confirmação obrigatória de avarias) -->
2128: <!-- Resumo de Avarias Confirmadas + Checklist Bilateral + Ressalvas -->
2168: <!-- MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA -->
2169: #modalInspectionTermDetail
2182: <!-- MODAL CONFIRMAÇÃO DE DANO DETECTADO PELA IA (OBRIGATÓRIO ANTES DE NOMEAR) -->
2183: #modalInspDamageConfirm
2198: <!-- MODAL VISUALIZADOR DE DOCUMENTOS/COMPROVANTES -->
2199: #modalDocViewer
2207: #modalDocBody
2208: <!-- Conteúdo pré-visualizado -->
2214: #modalTerms
2228: <!-- NOTIFICAÇÕES TOAST -->
2245: lsGet()
2246: lsSet()
2247: lsDel()
2270: demoLoginRole()
2274: demoId()
2275: demoSave()
2276: demoSaved()
2278: *datas no horário de Brasília*
2279: demoLocal()
2280: demoParts()
2281: demoDay()
2282: demoNextDue()
2287: *dados fictícios (4 meses)*
2288: demoBuild()
2534: *documentos fictícios (imagem gerada na hora)*
2535: *documentos e fotos fictícios (desenhados na hora; campos com AAAA/0000 e tarja "NÃO É REAL")*
2536: demoDocBlob()
2614: *"banco de dados" na memória, com a mesma forma de uso do Supabase*
2615: demoQuery()
2638: out()
2644: run()
2685: demoOnUpdate()
2695: demoOnInsert()
2842: demoClient()
3045: demoStart()
3053: demoStop()
3059: abrirDemo()
3066: trocarDemo()
3071: demoBanner()
3086: toEmail()
3090: showLogin()
3094: esc()
3099: toBRTInput()
3112: parseBRTInputToIso()
3121: dataHoraBR()
3135: uiDialogo()
3183: uiConfirm()
3192: uiPrompt()
3198: friendlyError()
3208: unwrapInvokeResult()
3228: devicePrefs()
3231: saveDevicePrefs()
3234: docRef()
3235: viewDocIdx()
3237: setBusy()
3280: **TEMAS**
3289: currentTheme()
3294: applyTheme()
3295: openThemes()
3305: pickTheme()
3311: toggleDarkMode()
3313: **DESIGN NOVO / ANTIGO (escolhido pelo dono; o dos motoristas fica no banco e vale para todos)**
3315: loadDesignCfg()
3322: applyDesign()
3339: markMasterNav()
3346: fillDesignCfg()
3351: saveDesign()
3365: showToast()
3374: **TROCAR MINHA SENHA (o motorista troca a senha padrão por uma só dele)**
3375: senhaErro()
3376: abrirSenha()
3385: salvarIaCodigo()
3395: fecharSenha()
3396: salvarSenha()
3417: loginUserInput()
3422: loginErro()
3426: verSenha()
3431: handleLogin()
3480: logout()
3499: saveFirstLoginPreferences()
3522: carregarDados()
3554: aplicarDados()
3595: loadAndRender()
3622: autoRefresh()
3661: markUpdated()
3666: reload()
3671: renderApp()
3719: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3722: masterBack()
3724: viewAsDriver()
3746: exitViewAs()
3765: viewOnly()
3766: renderViewAsBanner()
3776: showSection()
3781: withBtn()
3789: toggleDriverStatus()
3798: isOnline()
3800: updateStatusToggleUI()
3813: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
3822: checkApkUpdate()
3837: updateInstallApkButton()
3857: renderDriverPanel()
4134: switchDriverTab()
4149: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4152: parsePixKey()
4156: normalizePixKey()
4164: pixKeyLooksOk()
4172: togglePixKeyFields()
4178: updatePixKeyPlaceholder()
4189: folhaPixAsaas()
4208: fecharFolhaPix()
4209: copiarFolhaPix()
4215: copyPixKey()
4222: copyPixCode()
4234: receiptBadge()
4244: receiptMasterBox()
4271: receiptAction()
4278: confirmReceipt()
4296: rejectReceipt()
4308: recheckReceipt()
4317: uploadReceipt()
4340: switchMasterTab()
4359: maskPhone()
4368: waLink()
4373: allVeh()
4374: allDrv()
4375: chargeVehicleId()
4387: enviarPedidoParcialAsaas()
4404: pedirPixParcial()
4414: restaurarPixTotal()
4419: responderPixParcial()
4443: contrato30Info()
4473: encerrarContrato()
4490: encerrarContratoPrompt()
4503: reativarContrato()
4527: marcarCaucaoPagoArquivar()
4548: desarquivarFicha()
4566: deliveryInspectionHtml()
4605: uploadDeliveryPhotos()
4632: delDeliveryPhoto()
4650: addCauDesconto()
4675: puxarMultaCaucao()
4696: delCauDesconto()
4718: dfCauDescontosHtml()
4751: dfContratoRender()
4795: encerrarContratoConfirmFicha()
4802: renderMasterPanel()
4967: renderArchivedDrivers()
5012: handleAddVehicle()
5052: deleteVehicle()
5053: cancelDeleteVehicle()
5055: confirmDeleteVehicle()
5079: abrirEditarVeiculo()
5101: evReadStoredCrlv()
5126: evReadChosenCrlv()
5142: fecharEditarVeiculo()
5143: salvarEditarVeiculo()
5180: drvCauMostra()
5187: drvCauLer()
5195: handleAddDriver()
5273: marcarSituacao()
5283: updateDriverPaymentStatus()
5294: cobrancaAberta()
5298: proximoDiaISO()
5299: mudarDiaPagamento()
5312: tirarEncargos()
5333: aplicarDiaPagamento()
5363: deleteDriver()
5364: cancelDeleteDriver()
5366: confirmDeleteDriver()
5388: isImageFile()
5390: prepareFile()
5412: uploadFile()
5423: fileUrl()
5434: downloadName()
5438: renderFilePreview()
5458: renderPdfToCanvas()
5485: viewDoc()
5506: **DINHEIRO**
5507: parseMoney()
5516: fmtCentavos()
5520: mascaraCentavos()
5538: fmtMoney()
5539: fmtDate()
5540: todayISO()
5542: **CONFIGURAÇÕES (Gemini e Google Drive)**
5544: loadConfigStatus()
5549: paintConfig()
5554: fillOwnerVehicleSelect()
5560: saveOwnerVehicle()
5582: locadorMerged()
5595: getLocadoresList()
5615: locadorForVehicle()
5624: fillLocadorSettings()
5644: cfgOnLocadorChange()
5645: upsertLocadorInList()
5675: deleteLocadorSetting()
5691: saveLocadorSettings()
5719: openSettings()
5736: fillWhatsLocadora()
5744: salvarWhatsLocadora()
5755: closeSettings()
5756: saveConfig()
5766: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5767: renderAsaasDrivers()
5794: toggleDriverAsaas()
5826: getAtrasoCfg()
5830: fillAtrasoCfg()
5837: saveAtrasoCfg()
5854: atrasoDataBR()
5859: atrasoPrazoUtil()
5866: calcEncargosAtraso()
5885: ehLinhaEncargo()
5886: calcAtrasoMotorista()
5934: atualizarPixAtraso()
5947: loadAsaasInfo()
5961: saveAsaas()
5969: testarAsaas()
5976: copiarAsaas()
5980: testDrive()
5987: resyncDrive()
5995: **FICHA DO MOTORISTA**
6000: museEl()
6001: limparMuse()
6009: statusMuse()
6028: alterarMuse()
6052: copiarMuse()
6065: openDriverFile()
6102: closeDriverFile()
6104: saveDriverFile()
6171: aiFillDriver()
6210: **CONTROLE FINANCEIRO**
6211: finRange()
6228: dayBR()
6229: inRange()
6231: onFinPeriodChange()
6237: fillFinFilters()
6245: clearFinFilters()
6249: updateFinFilterCount()
6258: openFinance()
6264: switchFinTab()
6275: finCardBtn()
6283: closeFinCardDetail()
6284: closeFinance()
6286: collectRentFinData()
6340: **METAS (02/12/2026, pedido da Dara)**
6344: metaBarra()
6348: metaSituacao()
6353: metaApp()
6384: metaAluguel()
6429: metaProjApp()
6438: metaProjAlu()
6449: metaLinha()
6452: abrirMetaDetalhe()
6524: fecharMetaDetalhe()
6525: renderMetas()
6530: renderFinance()
6589: openFinCardDetail()
6796: openFinExtrato()
6891: renderFinExtratoView()
6972: openFinExtratoReport()
6989: renderFinGrafico()
7009: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
7011: okEmail()
7013: openEmailCompose()
7034: closeEmailCompose()
7035: sendEmailCompose()
7050: emailRecibo()
7055: emailIA()
7063: **RELATÓRIO DO FINANCEIRO**
7065: finFiltersText()
7070: finPeriodText()
7077: buildReportHtml()
7099: openFinReport()
7109: closeFinReport()
7110: printFinReport()
7114: shareFinReport()
7124: emailFinReport()
7130: **DESPESAS DO VEÍCULO**
7132: openExpenses()
7144: closeExpenses()
7145: fillExpenseTypes()
7150: createExpenseType()
7165: aiReadExpense()
7197: renderExpenses()
7219: saveExpense()
7246: deleteExpense()
7275: inspSlotLabel()
7278: normalizeInspDbSlot()
7281: photoDamageBadge()
7290: buildVehicleInspectionReport()
7327: copyVehicleInspectionText()
7335: photoCard()
7377: inspectionHtml()
7457: hydrateImages()
7463: openInspection()
7471: closeInspection()
7475: renderInspectionModal()
7482: uploadInspection()
7539: deleteInspectionPhoto()
7559: fmtDue()
7565: nextDueLocal()
7576: openNewPix()
7606: **CAUÇÃO DO MOTORISTA**
7607: cauOf()
7608: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7609: devOf()
7610: devCobrancas()
7612: devPrevisao()
7620: dfDevRender()
7647: dfDevIr()
7648: dfDevSalvar()
7653: dfDevAvisar()
7659: dfDevDesfazer()
7663: dfDevReceber()
7672: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7676: cauPlano()
7684: cauParcela()
7691: cauParcelasTexto()
7695: cauNext()
7702: dfCauFill()
7712: dfCauCalc()
7740: dfCauRead()
7753: expTypeName()
7757: driverFinVehicleId()
7769: cauEntradaItem()
7783: cauPagoDespesaItem()
7798: **CAUÇÃO: quanto já foi pago**
7800: cauStatus()
7810: obsResumoHtml()
7811: cauResumoHtml()
7816: **MULTAS E OUTRAS DESPESAS**
7817: multasOf()
7819: multaPagaAuto()
7824: multasAbertas()
7825: multasPendentes()
7826: multasResumoHtml()
7834: cobOf()
7835: dfCobFill()
7841: dfCobRead()
7844: dfCobInfo()
7854: cobResumoHtml()
7858: ajustesOf()
7862: ajusteVale()
7863: isoDia()
7865: vencProxima()
7866: previsaoProxima()
7880: previsaoHtml()
7884: dfAjRender()
7890: addAjuste()
7899: delAjuste()
7904: abrirAjustes()
7905: renderProxCobrancas()
7911: savePixExtra()
7919: dfMultFill()
7927: fdPaga()
7928: dfMultRender()
7937: toggleMultas()
7944: addMulta()
7954: delMulta()
7962: multaPaga()
7971: renderDriverExtras()
7999: mondayAfter()
8007: renderDriverProfileExtras()
8073: semanaDoPix()
8079: **MEUS RECIBOS (área do motorista)**
8081: meusRecibosLista()
8085: reciboRowHtml()
8093: renderEncerradoRecibos()
8098: openMeuReciboDireto()
8102: abrirAvisoDev()
8108: fecharAvisoDev()
8109: avisoDevTexto()
8116: enviarAvisoDev()
8136: openMeusRecibos()
8143: closeMeusRecibos()
8144: reciboPdfHtml()
8155: verMeuRecibo()
8162: voltarMeusRecibos()
8163: pdfMeuRecibo()
8167: shareMeuRecibo()
8176: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
8177: editVehicleRent()
8194: nextParcel()
8200: fillNewPixValues()
8236: newPixParts()
8267: **PERÍODO E VENCIMENTO DA COBRANÇA**
8268: dataISO()
8269: dataDe()
8270: dataMais()
8271: dataBR()
8272: diasEntre()
8273: isoSP()
8274: pixPeriodo()
8281: pixDesc()
8282: pixDiasPeriodo()
8287: marcarAjustesPorVenc()
8292: pixDatasNovo()
8301: pixDatasMudou()
8312: pixAluguelProporcional()
8320: pixPeriodoInfo()
8333: pixAddLinha()
8340: pixLinhas()
8342: descSoma()
8352: calcNewPix()
8361: **RECIBO DE PAGAMENTO**
8365: receiptValue()
8366: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8367: atrasoDados()
8371: cobrarAtraso()
8388: allocatePix()
8419: reciboData()
8442: fmtDateTimeBR()
8443: reciboTexto()
8494: openRecibo()
8511: closeRecibo()
8512: **CORRIGIR RECIBO**
8514: corrigirLinhaHtml()
8524: openCorrigirRecibo()
8547: closeCorrigirRecibo()
8548: corrigirLer()
8554: corrigirSoma()
8561: salvarCorrigirRecibo()
8578: copyRecibo()
8583: reciboCanvas()
8600: reciboPdfBlob()
8618: shareReciboPdf()
8634: rotularTabelas()
8652: areaAberta()
8653: markAreas()
8663: closeAreas()
8667: toggleArea()
8675: dobraSalva()
8676: setDobra()
8681: toggleDobra()
8688: dobraTopo()
8695: renderMasterResumo()
8709: renderMasterTopo()
8731: loadIA()
8753: updateIABadge()
8758: loadIASetting()
8764: paintIASwitch()
8770: toggleIA()
8777: loadRobo()
8786: iaPrepararQr()
8791: copiarCodigoRobo()
8811: paintRobo()
8840: pedirCodigoRobo()
8849: toggleRobo()
8864: iaTodosGerar()
8882: iaTodosCancelar()
8886: iaTodosConfirmar()
8900: loadIARules()
8905: iaAbrirPdf()
8911: renderIARules()
8915: saveIARules()
8920: addIARule()
8925: delIARule()
8929: openIA()
8944: closeIA()
8945: iaShow()
8946: iaPhone()
8951: renderIA()
8993: iaAprovar()
9002: iaPhone2()
9003: iaSend()
9034: iaMark()
9045: iaDelete()
9056: openPixArea()
9065: closePixArea()
9066: renderPixArea()
9106: irParaMotorista()
9117: openEditPix()
9155: deletePix()
9167: closeNewPix()
9169: saveNewPix()
9260: pushSupported()
9261: isIOS()
9262: isStandalone()
9263: b64ToBytes()
9269: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9274: notifStatus()
9282: stepsList()
9286: notifHelpHtml()
9320: renderNotifModal()
9332: checkDriverNotifications()
9365: activateFromModal()
9378: refreshNotifButton()
9397: subscribePush()
9412: enableNotifications()
9432: closeDocViewer()
9440: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9452: allFeaturesOn()
9453: feat()
9454: loadDriverFeatures()
9461: saveDriverFeatures()
9466: drawFeatureToggles()
9481: setAllFeatures()
9492: applyDriverFeatures()
9507: **PIX: conferência do código e QR code desenhado no aparelho**
9508: crc16()
9516: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9518: pixTxt()
9519: pixCampo()
9520: pixGerarCodigo()
9530: pixAutoLigado()
9531: pixAutoMudou()
9536: gerarPixAuto()
9552: pixRecebedorCarregar()
9563: pixRecebedorGuardar()
9570: pixValid()
9576: renderPixQr()
9586: previewNewPixQr()
9596: **FOTO DO MOTORISTA (recortada da CNH)**
9597: photoPath()
9598: fileToCanvas()
9617: cropPhoto()
9631: savePhoto()
9636: photoBoxFrom()
9642: fillAvatar()
9653: fillAvatars()
9666: storedFile()
9673: photoFromCnh()
9685: **FOTO DO PERFIL ACOMPANHA A CNH**
9688: cnhStamp()
9689: photoFiles()
9697: avatarPath()
9702: syncCnhPhotos()
9726: pickImage()
9729: changeDriverPhoto()
9745: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9747: uploadTmp()
9754: clearTmp()
9759: aiReadFiles()
9765: okDateISO()
9767: noAccents()
9769: makeUsername()
9778: titleCase()
9779: syncNewDriverAccess()
9785: setNewDriverPhoto()
9790: pickNewDriverPhoto()
9794: resetNewDriverForm()
9802: newDriverDocChosen()
9836: anoCrlv()
9840: formatVehicleBrand()
9845: inferVehicleBrand()
9854: normalizeCrlvFields()
9873: applyCrlvFields()
9886: aiReadCrlv()
9900: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9901: sendWelcomeEmail()
9907: showCredentials()
9918: demoAssistente()
9937: **PERGUNTAR À IA (ÁREA IA, só o master)**
9941: iaChatReset()
9942: iaNorm()
9943: iaAcha()
9949: iaVeicTxt()
9950: iaCamposVeic()
9951: iaDataOk()
9952: iaOpcoes()
9953: iaTodosMotoristas()
9957: iaFerramenta()
10052: renderIAChat()
10069: iaChatDica()
10070: iaChatEnviar()
10105: iaChatNota()
10106: iaCancelarCartao()
10107: iaConfirmarCartao()
10152: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
10153: syncAppFinState()
10162: renderAppEarnings()
10244: saveAppEarning()
10271: workDayISO()
10272: paintDayOff()
10281: renderDayOff()
10288: setDayOff()
10298: aiReadEarning()
10331: **DESPESAS DO APLICATIVO**
10333: appExpCustomTypes()
10334: fillAppExpTypes()
10341: onAppExpTypeChange()
10346: saveAppExpense()
10371: deleteAppExpense()
10380: deleteAppEarning()
10477: loadTermsAcceptances()
10489: termsOf()
10490: currentAcceptance()
10491: needsTermsAcceptance()
10494: fmtDateTime()
10497: termsPlainText()
10501: termsHash()
10509: openTermsGate()
10532: termsGateCheck()
10540: acceptTerms()
10560: acceptanceHtml()
10571: openTermsViewer()
10589: closeTerms()
10595: downloadTermsCopy()
10616: termsBadgeMaster()
10623: termsMasterDetail()
10664: renderTermsSetupBanner()
10677: copyTermsSql()
10687: cnhExpired()
10688: cnhWaiting()
10689: onlyDigits()
10690: normName()
10692: verifyCnh()
10704: renderCnhBanner()
10722: sendNewCnh()
10770: cnhBadgeMaster()
10778: applyPendingCnh()
10786: autoReadNewCnhs()
10804: cnhPendingHtml()
10818: recheckPendingCnh()
10828: rejectPendingCnh()
10838: showContractDoc()
10956: inspectPdfSignaturesBytes()
10975: readPdfFileAsBase64AndInspect()
10990: govBrSignersList()
11002: renderGovBrFlowBox()
11054: driverGovBrBlockHtml()
11083: govBrPublicAppBaseUrl()
11087: createGovBrInvite()
11119: submitMasterGovBrPdf()
11140: submitDriverGovBrPdf()
11159: loadGovBrInvitePage()
11230: submitGovBrInvitePdf()
11249: exitGovBrInviteToLogin()
11268: contractPeriodLabel()
11269: contractStatusBadge()
11273: pdfSafeText()
11285: contractPdfFileName()
11294: cwBuildDepositChargeText()
11336: cwBuildDepositClauseText()
11348: lcClauseStart()
11355: buildDefaultClauses()
11427: generateContractPdfBytes()
11446: drawHeader()
11451: newPage()
11458: ensureSpace()
11461: wrapLines()
11485: drawJustifiedLine()
11751: renderContractsTab()
11805: renderDriverRentalContractsBox()
11864: openContractForDriver()
11871: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11873: closeContractWizard()
11874: cwPopulateSelects()
11882: cwPopulateLocadores()
11894: cwOnLocadorChange()
11903: defaultWitness1ForLocador()
11911: cwApplyDefaultWitness1()
11924: cwFillLocador()
11933: cwFillDepositFromDriver()
11961: cwFillDepositFromComercial()
11983: cwSyncClauseIdx()
11992: cwSyncDepositClauseOnly()
11993: cwUpdateTrialPreview()
12009: cwDepCalc()
12054: cwApplyDriverContractDefaults()
12071: cwFillDriver()
12090: cwUpdateCrlvBar()
12099: cwNeedsCrlvFill()
12103: cwRefreshMissingBoxIfVisible()
12112: cwReadVehicleCrlv()
12161: cwReadCurrentVehicleCrlv()
12167: cwFillVehicle()
12189: cwOnDriverChange()
12205: cwOnVehicleChange()
12218: cwDefaultChecklist()
12223: cwToggleVistoriaFields()
12228: cwRenderInspChecklist()
12247: cwRenderInspDamagesSummary()
12261: cwRenderInspPhotos()
12298: cwUpdateInspPhotoDamage()
12306: cwSyncVistoriaFromVehicle()
12323: cwImportSavedPhotos()
12339: cwUploadInspPhotos()
12379: cwAnalyzeInspWithAI()
12388: cwReadSnapshot()
12447: cwRenderClausesEditor()
12457: cwRebuildClauses()
12465: cwRenderPreview()
12520: cwTogglePreview()
12525: validateContractForEmission()
12542: openContractWizard()
12677: cwSyncSources()
12732: logContractHistory()
12741: persistContract()
12832: saveContractDraft()
12833: emitContract()
12835: ensureContractPdfBlob()
12846: downloadContractPdf()
12858: printContractPdf()
12871: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12872: closeContractDetail()
12873: openContractDetail()
12946: saveContractSignatures()
12973: uploadSignedContractFile()
12995: terminateContractPrompt()
13010: clearDriverPathsIfMatching()
13020: cancelContractPrompt()
13036: deleteContractPrompt()
13090: inspectionTypeBadge()
13094: inspectionStatusBadge()
13098: inspectionPdfFileName()
13105: switchContractsSubtab()
13118: renderInspectionsTab()
13178: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
13179: runInspectionBatchAI()
13202: promptInspectionDamageConfirmation()
13280: processInspectionPhotosWithAI()
13336: analyzeSavedInspectionPhotos()
13352: renameInspectionPhoto()
13368: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13371: closeInspectionWizard()
13372: openInspectionWizard()
13436: iwCollectSavedPhotosFor()
13469: iwPopulateContractsAndBase()
13492: iwSyncHeaderAndLegal()
13504: iwOnTypeChange()
13510: iwOnVehicleChange()
13528: iwOnDriverChange()
13533: iwOnContractChange()
13540: iwImportSavedPhotos()
13551: iwUploadPhotos()
13604: iwResolveEntregaBaseline()
13625: iwRunAIOnList()
13651: iwAnalyzeWithAI()
13658: iwRenderPhotos()
13697: iwUpdatePhotoField()
13702: iwUpdatePhotoDamage()
13710: iwRemovePhoto()
13716: iwRenderDamagesSummary()
13731: iwRenderComparison()
13750: iwRenderChecklist()
13769: persistInspectionTerm()
13872: saveInspectionDraft()
13873: emitInspectionTerm()
13875: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13876: blobToEmbeddableJpeg()
13906: embedBlobIntoPdf()
13919: generateInspectionPdfBytes()
14119: ensureInspectionPdfBlob()
14129: downloadInspectionPdf()
14141: printInspectionPdf()
14154: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
14155: closeInspectionDetail()
14156: openInspectionDetail()
14216: saveInspectionSignatures()
14242: uploadSignedInspectionFile()
14264: cancelInspectionPrompt()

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
