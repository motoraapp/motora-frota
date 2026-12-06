# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 06/12/2026, 17:57:40. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14115 linhas)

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
6231: metaApp()
6262: metaAluguel()
6307: metaProjApp()
6316: metaProjAlu()
6327: metaLinha()
6330: abrirMetaDetalhe()
6402: fecharMetaDetalhe()
6403: renderMetas()
6408: renderFinance()
6467: openFinCardDetail()
6674: openFinExtrato()
6768: renderFinExtratoView()
6849: openFinExtratoReport()
6866: renderFinGrafico()
6886: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
6888: okEmail()
6890: openEmailCompose()
6911: closeEmailCompose()
6912: sendEmailCompose()
6927: emailRecibo()
6932: emailIA()
6940: **RELATÓRIO DO FINANCEIRO**
6942: finFiltersText()
6947: finPeriodText()
6954: buildReportHtml()
6976: openFinReport()
6986: closeFinReport()
6987: printFinReport()
6991: shareFinReport()
7001: emailFinReport()
7007: **DESPESAS DO VEÍCULO**
7009: openExpenses()
7021: closeExpenses()
7022: fillExpenseTypes()
7027: createExpenseType()
7042: aiReadExpense()
7074: renderExpenses()
7096: saveExpense()
7123: deleteExpense()
7152: inspSlotLabel()
7155: normalizeInspDbSlot()
7158: photoDamageBadge()
7167: buildVehicleInspectionReport()
7204: copyVehicleInspectionText()
7212: photoCard()
7254: inspectionHtml()
7334: hydrateImages()
7340: openInspection()
7348: closeInspection()
7352: renderInspectionModal()
7359: uploadInspection()
7416: deleteInspectionPhoto()
7436: fmtDue()
7442: nextDueLocal()
7453: openNewPix()
7483: **CAUÇÃO DO MOTORISTA**
7484: cauOf()
7485: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7486: devOf()
7487: devCobrancas()
7489: devPrevisao()
7497: dfDevRender()
7524: dfDevIr()
7525: dfDevSalvar()
7530: dfDevAvisar()
7536: dfDevDesfazer()
7540: dfDevReceber()
7549: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7553: cauPlano()
7561: cauParcela()
7568: cauParcelasTexto()
7572: cauNext()
7579: dfCauFill()
7589: dfCauCalc()
7617: dfCauRead()
7630: expTypeName()
7634: driverFinVehicleId()
7646: cauEntradaItem()
7660: cauPagoDespesaItem()
7675: **CAUÇÃO: quanto já foi pago**
7677: cauStatus()
7687: obsResumoHtml()
7688: cauResumoHtml()
7693: **MULTAS E OUTRAS DESPESAS**
7694: multasOf()
7696: multaPagaAuto()
7701: multasAbertas()
7702: multasPendentes()
7703: multasResumoHtml()
7711: cobOf()
7712: dfCobFill()
7718: dfCobRead()
7721: dfCobInfo()
7731: cobResumoHtml()
7735: ajustesOf()
7739: ajusteVale()
7740: isoDia()
7742: vencProxima()
7743: previsaoProxima()
7757: previsaoHtml()
7761: dfAjRender()
7767: addAjuste()
7776: delAjuste()
7781: abrirAjustes()
7782: renderProxCobrancas()
7788: savePixExtra()
7796: dfMultFill()
7804: fdPaga()
7805: dfMultRender()
7814: toggleMultas()
7821: addMulta()
7831: delMulta()
7839: multaPaga()
7848: renderDriverExtras()
7876: mondayAfter()
7884: renderDriverProfileExtras()
7950: semanaDoPix()
7956: **MEUS RECIBOS (área do motorista)**
7958: meusRecibosLista()
7962: reciboRowHtml()
7970: renderEncerradoRecibos()
7975: openMeuReciboDireto()
7979: abrirAvisoDev()
7985: fecharAvisoDev()
7986: avisoDevTexto()
7993: enviarAvisoDev()
8013: openMeusRecibos()
8020: closeMeusRecibos()
8021: reciboPdfHtml()
8032: verMeuRecibo()
8039: voltarMeusRecibos()
8040: pdfMeuRecibo()
8044: shareMeuRecibo()
8053: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
8054: editVehicleRent()
8071: nextParcel()
8077: fillNewPixValues()
8113: newPixParts()
8144: **PERÍODO E VENCIMENTO DA COBRANÇA**
8145: dataISO()
8146: dataDe()
8147: dataMais()
8148: dataBR()
8149: diasEntre()
8150: isoSP()
8151: pixPeriodo()
8158: pixDesc()
8159: pixDiasPeriodo()
8164: marcarAjustesPorVenc()
8169: pixDatasNovo()
8178: pixDatasMudou()
8189: pixAluguelProporcional()
8197: pixPeriodoInfo()
8210: pixAddLinha()
8217: pixLinhas()
8219: descSoma()
8229: calcNewPix()
8238: **RECIBO DE PAGAMENTO**
8242: receiptValue()
8243: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8244: atrasoDados()
8248: cobrarAtraso()
8265: allocatePix()
8284: reciboData()
8307: fmtDateTimeBR()
8308: reciboTexto()
8359: openRecibo()
8376: closeRecibo()
8377: **CORRIGIR RECIBO**
8379: corrigirLinhaHtml()
8389: openCorrigirRecibo()
8412: closeCorrigirRecibo()
8413: corrigirLer()
8419: corrigirSoma()
8426: salvarCorrigirRecibo()
8443: copyRecibo()
8448: reciboCanvas()
8465: reciboPdfBlob()
8483: shareReciboPdf()
8499: rotularTabelas()
8517: areaAberta()
8518: markAreas()
8528: closeAreas()
8532: toggleArea()
8540: dobraSalva()
8541: setDobra()
8546: toggleDobra()
8553: dobraTopo()
8560: renderMasterResumo()
8574: renderMasterTopo()
8596: loadIA()
8618: updateIABadge()
8623: loadIASetting()
8629: paintIASwitch()
8635: toggleIA()
8642: loadRobo()
8651: iaPrepararQr()
8656: paintRobo()
8685: pedirCodigoRobo()
8694: toggleRobo()
8709: iaTodosGerar()
8727: iaTodosCancelar()
8731: iaTodosConfirmar()
8745: loadIARules()
8750: iaAbrirPdf()
8756: renderIARules()
8760: saveIARules()
8765: addIARule()
8770: delIARule()
8774: openIA()
8789: closeIA()
8790: iaShow()
8791: iaPhone()
8796: renderIA()
8838: iaAprovar()
8847: iaPhone2()
8848: iaSend()
8879: iaMark()
8890: iaDelete()
8901: openPixArea()
8910: closePixArea()
8911: renderPixArea()
8951: irParaMotorista()
8962: openEditPix()
8991: deletePix()
9003: closeNewPix()
9005: saveNewPix()
9096: pushSupported()
9097: isIOS()
9098: isStandalone()
9099: b64ToBytes()
9105: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9110: notifStatus()
9118: stepsList()
9122: notifHelpHtml()
9156: renderNotifModal()
9168: checkDriverNotifications()
9201: activateFromModal()
9214: refreshNotifButton()
9233: subscribePush()
9248: enableNotifications()
9268: closeDocViewer()
9276: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9288: allFeaturesOn()
9289: feat()
9290: loadDriverFeatures()
9297: saveDriverFeatures()
9302: drawFeatureToggles()
9317: setAllFeatures()
9328: applyDriverFeatures()
9343: **PIX: conferência do código e QR code desenhado no aparelho**
9344: crc16()
9352: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9354: pixTxt()
9355: pixCampo()
9356: pixGerarCodigo()
9366: pixAutoLigado()
9367: pixAutoMudou()
9372: gerarPixAuto()
9388: pixRecebedorCarregar()
9399: pixRecebedorGuardar()
9406: pixValid()
9412: renderPixQr()
9422: previewNewPixQr()
9432: **FOTO DO MOTORISTA (recortada da CNH)**
9433: photoPath()
9434: fileToCanvas()
9453: cropPhoto()
9467: savePhoto()
9472: photoBoxFrom()
9478: fillAvatar()
9489: fillAvatars()
9502: storedFile()
9509: photoFromCnh()
9521: **FOTO DO PERFIL ACOMPANHA A CNH**
9524: cnhStamp()
9525: photoFiles()
9533: avatarPath()
9538: syncCnhPhotos()
9562: pickImage()
9565: changeDriverPhoto()
9581: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9583: uploadTmp()
9590: clearTmp()
9595: aiReadFiles()
9601: okDateISO()
9603: noAccents()
9605: makeUsername()
9614: titleCase()
9615: syncNewDriverAccess()
9621: setNewDriverPhoto()
9626: pickNewDriverPhoto()
9630: resetNewDriverForm()
9638: newDriverDocChosen()
9672: anoCrlv()
9676: formatVehicleBrand()
9681: inferVehicleBrand()
9690: normalizeCrlvFields()
9709: applyCrlvFields()
9722: aiReadCrlv()
9736: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
9737: sendWelcomeEmail()
9743: showCredentials()
9754: demoAssistente()
9773: **PERGUNTAR À IA (ÁREA IA, só o master)**
9777: iaChatReset()
9778: iaNorm()
9779: iaAcha()
9785: iaVeicTxt()
9786: iaCamposVeic()
9787: iaDataOk()
9788: iaOpcoes()
9789: iaTodosMotoristas()
9793: iaFerramenta()
9888: renderIAChat()
9905: iaChatDica()
9906: iaChatEnviar()
9941: iaChatNota()
9942: iaCancelarCartao()
9943: iaConfirmarCartao()
9988: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
9989: syncAppFinState()
9998: renderAppEarnings()
10078: saveAppEarning()
10105: workDayISO()
10106: paintDayOff()
10115: renderDayOff()
10122: setDayOff()
10132: aiReadEarning()
10165: **DESPESAS DO APLICATIVO**
10167: appExpCustomTypes()
10168: fillAppExpTypes()
10175: onAppExpTypeChange()
10180: saveAppExpense()
10205: deleteAppExpense()
10214: deleteAppEarning()
10311: loadTermsAcceptances()
10323: termsOf()
10324: currentAcceptance()
10325: needsTermsAcceptance()
10328: fmtDateTime()
10331: termsPlainText()
10335: termsHash()
10343: openTermsGate()
10366: termsGateCheck()
10374: acceptTerms()
10394: acceptanceHtml()
10405: openTermsViewer()
10423: closeTerms()
10429: downloadTermsCopy()
10450: termsBadgeMaster()
10457: termsMasterDetail()
10498: renderTermsSetupBanner()
10511: copyTermsSql()
10521: cnhExpired()
10522: cnhWaiting()
10523: onlyDigits()
10524: normName()
10526: verifyCnh()
10538: renderCnhBanner()
10556: sendNewCnh()
10604: cnhBadgeMaster()
10612: applyPendingCnh()
10620: autoReadNewCnhs()
10638: cnhPendingHtml()
10652: recheckPendingCnh()
10662: rejectPendingCnh()
10672: showContractDoc()
10790: inspectPdfSignaturesBytes()
10809: readPdfFileAsBase64AndInspect()
10824: govBrSignersList()
10836: renderGovBrFlowBox()
10888: driverGovBrBlockHtml()
10917: govBrPublicAppBaseUrl()
10921: createGovBrInvite()
10953: submitMasterGovBrPdf()
10974: submitDriverGovBrPdf()
10993: loadGovBrInvitePage()
11064: submitGovBrInvitePdf()
11083: exitGovBrInviteToLogin()
11102: contractPeriodLabel()
11103: contractStatusBadge()
11107: pdfSafeText()
11119: contractPdfFileName()
11128: cwBuildDepositChargeText()
11170: cwBuildDepositClauseText()
11182: lcClauseStart()
11189: buildDefaultClauses()
11261: generateContractPdfBytes()
11280: drawHeader()
11285: newPage()
11292: ensureSpace()
11295: wrapLines()
11319: drawJustifiedLine()
11585: renderContractsTab()
11639: renderDriverRentalContractsBox()
11698: openContractForDriver()
11705: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
11707: closeContractWizard()
11708: cwPopulateSelects()
11716: cwPopulateLocadores()
11728: cwOnLocadorChange()
11737: defaultWitness1ForLocador()
11745: cwApplyDefaultWitness1()
11758: cwFillLocador()
11767: cwFillDepositFromDriver()
11795: cwFillDepositFromComercial()
11817: cwSyncClauseIdx()
11826: cwSyncDepositClauseOnly()
11827: cwUpdateTrialPreview()
11843: cwDepCalc()
11888: cwApplyDriverContractDefaults()
11905: cwFillDriver()
11924: cwUpdateCrlvBar()
11933: cwNeedsCrlvFill()
11937: cwRefreshMissingBoxIfVisible()
11946: cwReadVehicleCrlv()
11995: cwReadCurrentVehicleCrlv()
12001: cwFillVehicle()
12023: cwOnDriverChange()
12039: cwOnVehicleChange()
12052: cwDefaultChecklist()
12057: cwToggleVistoriaFields()
12062: cwRenderInspChecklist()
12081: cwRenderInspDamagesSummary()
12095: cwRenderInspPhotos()
12132: cwUpdateInspPhotoDamage()
12140: cwSyncVistoriaFromVehicle()
12157: cwImportSavedPhotos()
12173: cwUploadInspPhotos()
12213: cwAnalyzeInspWithAI()
12222: cwReadSnapshot()
12281: cwRenderClausesEditor()
12291: cwRebuildClauses()
12299: cwRenderPreview()
12354: cwTogglePreview()
12359: validateContractForEmission()
12376: openContractWizard()
12511: cwSyncSources()
12566: logContractHistory()
12575: persistContract()
12666: saveContractDraft()
12667: emitContract()
12669: ensureContractPdfBlob()
12680: downloadContractPdf()
12692: printContractPdf()
12705: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
12706: closeContractDetail()
12707: openContractDetail()
12780: saveContractSignatures()
12807: uploadSignedContractFile()
12829: terminateContractPrompt()
12844: clearDriverPathsIfMatching()
12854: cancelContractPrompt()
12870: deleteContractPrompt()
12924: inspectionTypeBadge()
12928: inspectionStatusBadge()
12932: inspectionPdfFileName()
12939: switchContractsSubtab()
12952: renderInspectionsTab()
13012: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
13013: runInspectionBatchAI()
13036: promptInspectionDamageConfirmation()
13114: processInspectionPhotosWithAI()
13170: analyzeSavedInspectionPhotos()
13186: renameInspectionPhoto()
13202: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13205: closeInspectionWizard()
13206: openInspectionWizard()
13270: iwCollectSavedPhotosFor()
13303: iwPopulateContractsAndBase()
13326: iwSyncHeaderAndLegal()
13338: iwOnTypeChange()
13344: iwOnVehicleChange()
13362: iwOnDriverChange()
13367: iwOnContractChange()
13374: iwImportSavedPhotos()
13385: iwUploadPhotos()
13438: iwResolveEntregaBaseline()
13459: iwRunAIOnList()
13485: iwAnalyzeWithAI()
13492: iwRenderPhotos()
13531: iwUpdatePhotoField()
13536: iwUpdatePhotoDamage()
13544: iwRemovePhoto()
13550: iwRenderDamagesSummary()
13565: iwRenderComparison()
13584: iwRenderChecklist()
13603: persistInspectionTerm()
13706: saveInspectionDraft()
13707: emitInspectionTerm()
13709: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
13710: blobToEmbeddableJpeg()
13740: embedBlobIntoPdf()
13753: generateInspectionPdfBytes()
13953: ensureInspectionPdfBlob()
13963: downloadInspectionPdf()
13975: printInspectionPdf()
13988: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
13989: closeInspectionDetail()
13990: openInspectionDetail()
14050: saveInspectionSignatures()
14076: uploadSignedInspectionFile()
14098: cancelInspectionPrompt()

## sw.js (61 linhas)

(sem itens)

## robo-whatsapp/nucleo.js (894 linhas)

27: mascarar()
30: numeroBR()
36: chaveTel()
43: empacotar()
53: credsValido()
58: abrirPacote()
72: abrirConteudo()
82: textoDe()
91: contatoOculto()
94: novoIdRobo()
95: ehDoRobo()
98: numeroDoJid()
100: soBrasil()
104: separarPix()
111: criarRobo()
114: hora()
115: log()
126: temVez()
129: pareado()
130: limparLocal()
132: motoraBruto()
143: motora()
149: avisarErroPareamento()
151: *conexão guardada no Supabase*
152: existeGuardada()
153: restaurar()
187: guardar()
215: agendarBackup()
221: *conexão com o WhatsApp*
222: agendarAbrir()
227: backoff()
232: falhaAoAbrir()
234: soltarSocket()
241: abrir()
272: *conversa que já existia (pedido do dono, 04/11/2026)*
276: aoHistorico()
284: conversaAntiga()
296: aoMudar()
325: esquecerConexao()
331: aoCair()
347: reabrirQr()
372: *conectar pelo número*
373: verificarPareamento()
414: *quem pode receber (pedido do dono, 04/12/2026)*
418: listaPermitidos()
426: pode()
431: *fila de envio*
436: mandar()
449: conteudoDe()
457: mandarCodigoPix()
465: enviar()
484: enviarCopias()
508: marcarEnviada()
515: verReinicio()
526: sinalDeVida()
539: ciclo()
574: *mensagens recebidas (comprovante de motorista e resposta do dono)*
580: aoReceber()
588: telefoneDe()
597: avisarArquivoSemNumero()
604: comRepeticao()
612: responder()
617: tratarRecebida()
682: *atendimento de número desconhecido (saudação, aviso à Dara e conversa intermediada)*
684: destino()
692: encaminhar()
697: ouvirDono()
709: entregarAtendimento()
734: pessoaRespondeu()
747: chamarDara()
772: cicloAtendimento()
777: receberArquivo()
796: *página do QR*
797: pagina()
811: *principal e reserva*
812: assumir()
820: soltar()
829: pedirVez()
834: verVez()
859: *laços*
860: repetir()
867: iniciar()
878: encerrar()

## robo-whatsapp/robo.js (32 linhas)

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

## supabase/functions/motora-robo/comandos.ts (235 linhas)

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
230: decidirVez()

## supabase/functions/motora-robo/gemini.ts (49 linhas)

6: modelosGemini()

## supabase/functions/motora-robo/index.ts (478 linhas)

16: serviceKey()
22: json()
25: secret()
30: ehDono()
35: motoristaDoFone()
44: nivelDaMensagem()
57: resumoDe()
68: respostaCliente()
81: aceita()
87: falaCliente()
93: avisoDara()
97: aceita()
113: acao "permitidos"
123: acao "vez"
127: sinal()
135: acao "pendentes"
146: conta()
173: acao "freio"
183: acao "enviada"
189: acao "falhou"
201: *mensagens RECEBIDAS: só valem com o envio automático ligado*
204: *número desconhecido: saúda, em 3 min sem resposta chama a Dara e intermedia a conversa*
206: rotulo()
207: acao "atendimento"
337: acao "audio_dono"
342: acao "locadora_respondeu"
348: acao "atendimento_fila"
364: acao "atendimento_ok"
373: acao "atendimento_falhou"
378: acao "mensagem"
402: acao "comprovante_url"
421: acao "comprovante_salvar"
431: acao "comprovante_sem_numero"
436: acao "qr"
443: acao "parear_ver"
447: acao "parear_codigo"
454: acao "sessao_existe"
458: acao "sessao_enviar"
463: acao "sessao_baixar"
468: acao "sessao_apagar"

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
