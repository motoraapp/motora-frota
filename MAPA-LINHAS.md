# Mapa de linhas do código (gerado por ferramentas/mapa.mjs, não edite à mão)

Gerado em 23/12/2026, 10:06:41. Procure aqui com Grep e leia só as linhas indicadas.
Formato: `linha: nome`. O guia por assunto está em GUIA-CODIGO.md.

## index.html (14489 linhas)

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
3455: loginUserInput()
3460: loginErro()
3464: verSenha()
3474: acessoEl()
3475: acessoErro()
3476: abrirAcesso()
3497: fecharAcesso()
3502: acessoUsarCodigo()
3506: acessoCancelar()
3516: chamarAcesso()
3524: salvarAcesso()
3556: verificarTrocaAcesso()
3568: handleLogin()
3625: logout()
3646: saveFirstLoginPreferences()
3669: carregarDados()
3701: aplicarDados()
3742: loadAndRender()
3771: autoRefresh()
3813: markUpdated()
3818: reload()
3823: renderApp()
3872: **MASTER ENTRA NA CONTA REAL DO MOTORISTA (sem a senha dele)**
3875: masterBack()
3877: viewAsDriver()
3900: exitViewAs()
3920: viewOnly()
3921: renderViewAsBanner()
3931: showSection()
3936: withBtn()
3944: toggleDriverStatus()
3953: isOnline()
3955: updateStatusToggleUI()
3968: **BOTÃO "INSTALAR APP" (APK) — só Android; iPhone/iPad e o próprio app não veem**
3977: checkApkUpdate()
3992: updateInstallApkButton()
4015: drvMuseEl()
4016: drvMuseId()
4017: drvMuseLimparChave()
4018: drvMuseOcultarChave()
4023: drvMuseReset()
4024: drvMuseStatus()
4025: drvMuseAlterar()
4026: drvMuseCopiar()
4028: renderDriverPanel()
4304: switchDriverTab()
4319: **CHAVE PIX (guardada no campo pix_link como "chave:tipo|valor")**
4322: parsePixKey()
4326: normalizePixKey()
4334: pixKeyLooksOk()
4342: togglePixKeyFields()
4348: updatePixKeyPlaceholder()
4359: folhaPixAsaas()
4378: fecharFolhaPix()
4379: copiarFolhaPix()
4385: copyPixKey()
4392: copyPixCode()
4404: receiptBadge()
4414: receiptMasterBox()
4441: receiptAction()
4448: confirmReceipt()
4466: rejectReceipt()
4478: recheckReceipt()
4487: uploadReceipt()
4510: switchMasterTab()
4529: maskPhone()
4538: waLink()
4543: allVeh()
4544: allDrv()
4545: chargeVehicleId()
4557: enviarPedidoParcialAsaas()
4574: pedirPixParcial()
4584: restaurarPixTotal()
4589: responderPixParcial()
4613: contrato30Info()
4643: encerrarContrato()
4660: encerrarContratoPrompt()
4673: reativarContrato()
4697: marcarCaucaoPagoArquivar()
4718: desarquivarFicha()
4736: deliveryInspectionHtml()
4775: uploadDeliveryPhotos()
4802: delDeliveryPhoto()
4820: addCauDesconto()
4845: puxarMultaCaucao()
4866: delCauDesconto()
4888: dfCauDescontosHtml()
4921: dfContratoRender()
4965: encerrarContratoConfirmFicha()
4972: renderMasterPanel()
5138: renderArchivedDrivers()
5183: handleAddVehicle()
5223: deleteVehicle()
5224: cancelDeleteVehicle()
5226: confirmDeleteVehicle()
5250: abrirEditarVeiculo()
5272: evReadStoredCrlv()
5297: evReadChosenCrlv()
5313: fecharEditarVeiculo()
5314: salvarEditarVeiculo()
5351: drvCauMostra()
5358: drvCauLer()
5366: handleAddDriver()
5444: marcarSituacao()
5454: updateDriverPaymentStatus()
5465: cobrancaAberta()
5469: proximoDiaISO()
5470: mudarDiaPagamento()
5483: tirarEncargos()
5504: aplicarDiaPagamento()
5534: deleteDriver()
5535: cancelDeleteDriver()
5537: confirmDeleteDriver()
5559: isImageFile()
5561: prepareFile()
5583: uploadFile()
5594: fileUrl()
5605: downloadName()
5609: renderFilePreview()
5629: renderPdfToCanvas()
5656: viewDoc()
5677: **DINHEIRO**
5678: parseMoney()
5687: fmtCentavos()
5691: mascaraCentavos()
5709: fmtMoney()
5710: fmtDate()
5711: todayISO()
5713: **CONFIGURAÇÕES (Gemini e Google Drive)**
5715: loadConfigStatus()
5720: paintConfig()
5725: fillOwnerVehicleSelect()
5731: saveOwnerVehicle()
5753: locadorMerged()
5766: getLocadoresList()
5786: locadorForVehicle()
5795: fillLocadorSettings()
5815: cfgOnLocadorChange()
5816: upsertLocadorInList()
5846: deleteLocadorSetting()
5862: saveLocadorSettings()
5890: openSettings()
5907: fillWhatsLocadora()
5915: salvarWhatsLocadora()
5926: closeSettings()
5927: saveConfig()
5937: **ASAAS (Financeiro: chave por motorista ativo + Config: conta API)**
5938: renderAsaasDrivers()
5965: toggleDriverAsaas()
5997: getAtrasoCfg()
6001: fillAtrasoCfg()
6008: saveAtrasoCfg()
6025: atrasoDataBR()
6030: atrasoPrazoUtil()
6037: calcEncargosAtraso()
6056: ehLinhaEncargo()
6057: calcAtrasoMotorista()
6105: atualizarPixAtraso()
6118: loadAsaasInfo()
6132: saveAsaas()
6140: testarAsaas()
6147: copiarAsaas()
6151: testDrive()
6158: resyncDrive()
6166: **FICHA DO MOTORISTA**
6171: museEl()
6172: limparMuse()
6180: statusMuse()
6199: alterarMuse()
6223: copiarMuse()
6237: limparCodigoSenha()
6241: gerarCodigoSenha()
6256: copiarCodigoSenha()
6262: openDriverFile()
6301: closeDriverFile()
6303: saveDriverFile()
6370: aiFillDriver()
6409: **CONTROLE FINANCEIRO**
6410: finRange()
6427: dayBR()
6428: inRange()
6430: onFinPeriodChange()
6436: fillFinFilters()
6444: clearFinFilters()
6448: updateFinFilterCount()
6457: openFinance()
6463: switchFinTab()
6474: finCardBtn()
6482: closeFinCardDetail()
6483: closeFinance()
6485: collectRentFinData()
6539: **METAS (02/12/2026, pedido da Dara)**
6543: metaBarra()
6547: metaSituacao()
6552: metaApp()
6583: metaAluguel()
6628: metaProjApp()
6637: metaProjAlu()
6648: metaLinha()
6651: abrirMetaDetalhe()
6723: fecharMetaDetalhe()
6724: renderMetas()
6729: renderFinance()
6788: openFinCardDetail()
6995: openFinExtrato()
7090: renderFinExtratoView()
7171: openFinExtratoReport()
7188: renderFinGrafico()
7208: **E-MAIL (a IA escreve, o dono confere e confirma; sai pela conta Google do dono)**
7210: okEmail()
7212: openEmailCompose()
7233: closeEmailCompose()
7234: sendEmailCompose()
7249: emailRecibo()
7254: emailIA()
7262: **RELATÓRIO DO FINANCEIRO**
7264: finFiltersText()
7269: finPeriodText()
7276: buildReportHtml()
7298: openFinReport()
7308: closeFinReport()
7309: printFinReport()
7313: shareFinReport()
7323: emailFinReport()
7329: **DESPESAS DO VEÍCULO**
7331: openExpenses()
7343: closeExpenses()
7344: fillExpenseTypes()
7349: createExpenseType()
7364: aiReadExpense()
7396: renderExpenses()
7418: saveExpense()
7445: deleteExpense()
7474: inspSlotLabel()
7477: normalizeInspDbSlot()
7480: photoDamageBadge()
7489: buildVehicleInspectionReport()
7526: copyVehicleInspectionText()
7534: photoCard()
7576: inspectionHtml()
7656: hydrateImages()
7662: openInspection()
7670: closeInspection()
7674: renderInspectionModal()
7681: uploadInspection()
7738: deleteInspectionPhoto()
7758: fmtDue()
7764: nextDueLocal()
7775: openNewPix()
7805: **CAUÇÃO DO MOTORISTA**
7806: cauOf()
7807: **DEVOLUÇÃO DO VEÍCULO: aviso com 15 dias, no máximo 2 aluguéis depois do aviso; caução e multas não são mais cobradas**
7808: devOf()
7809: devCobrancas()
7811: devPrevisao()
7819: dfDevRender()
7846: dfDevIr()
7847: dfDevSalvar()
7852: dfDevAvisar()
7858: dfDevDesfazer()
7862: dfDevReceber()
7871: **CAUÇÃO: parcela mínima de R$ 100; o que sobra vai para a última (12/11/2026, pedido do dono)**
7875: cauPlano()
7883: cauParcela()
7890: cauParcelasTexto()
7894: cauNext()
7901: dfCauFill()
7911: dfCauCalc()
7939: dfCauRead()
7952: expTypeName()
7956: driverFinVehicleId()
7968: cauEntradaItem()
7982: cauPagoDespesaItem()
7997: **CAUÇÃO: quanto já foi pago**
7999: cauStatus()
8009: obsResumoHtml()
8010: cauResumoHtml()
8015: **MULTAS E OUTRAS DESPESAS**
8016: multasOf()
8018: multaPagaAuto()
8023: multasAbertas()
8024: multasPendentes()
8025: multasResumoHtml()
8033: cobOf()
8034: dfCobFill()
8040: dfCobRead()
8043: dfCobInfo()
8053: cobResumoHtml()
8057: ajustesOf()
8061: ajusteVale()
8062: isoDia()
8064: vencProxima()
8065: previsaoProxima()
8079: previsaoHtml()
8083: dfAjRender()
8089: addAjuste()
8098: delAjuste()
8103: abrirAjustes()
8104: renderProxCobrancas()
8110: savePixExtra()
8118: dfMultFill()
8126: fdPaga()
8127: dfMultRender()
8136: toggleMultas()
8143: addMulta()
8153: delMulta()
8161: multaPaga()
8170: renderDriverExtras()
8198: mondayAfter()
8206: renderDriverProfileExtras()
8272: semanaDoPix()
8278: **MEUS RECIBOS (área do motorista)**
8280: meusRecibosLista()
8284: reciboRowHtml()
8292: renderEncerradoRecibos()
8297: openMeuReciboDireto()
8301: abrirAvisoDev()
8307: fecharAvisoDev()
8308: avisoDevTexto()
8315: enviarAvisoDev()
8335: openMeusRecibos()
8342: closeMeusRecibos()
8343: reciboPdfHtml()
8354: verMeuRecibo()
8361: voltarMeusRecibos()
8362: pdfMeuRecibo()
8366: shareMeuRecibo()
8375: **VALORES DA COBRANÇA: aluguel do carro + acréscimo − desconto**
8376: editVehicleRent()
8393: nextParcel()
8399: fillNewPixValues()
8435: newPixParts()
8466: **PERÍODO E VENCIMENTO DA COBRANÇA**
8467: dataISO()
8468: dataDe()
8469: dataMais()
8470: dataBR()
8471: diasEntre()
8472: isoSP()
8473: pixPeriodo()
8480: pixDesc()
8481: pixDiasPeriodo()
8486: marcarAjustesPorVenc()
8491: pixDatasNovo()
8500: pixDatasMudou()
8511: pixAluguelProporcional()
8519: pixPeriodoInfo()
8532: pixAddLinha()
8539: pixLinhas()
8541: descSoma()
8551: calcNewPix()
8560: **RECIBO DE PAGAMENTO**
8564: receiptValue()
8565: **COBRAR ATRASO: a IA escreve a mensagem de cobrança e abre na Área IA, pronta para enviar no WhatsApp**
8566: atrasoDados()
8570: cobrarAtraso()
8587: allocatePix()
8620: seloPagamento()
8626: reciboData()
8649: fmtDateTimeBR()
8650: reciboTexto()
8701: openRecibo()
8718: closeRecibo()
8719: **CORRIGIR RECIBO**
8721: corrigirLinhaHtml()
8731: openCorrigirRecibo()
8754: closeCorrigirRecibo()
8755: corrigirLer()
8761: corrigirSoma()
8768: salvarCorrigirRecibo()
8785: copyRecibo()
8790: reciboCanvas()
8807: reciboPdfBlob()
8825: shareReciboPdf()
8841: rotularTabelas()
8859: areaAberta()
8860: markAreas()
8870: closeAreas()
8874: toggleArea()
8882: dobraSalva()
8883: setDobra()
8888: toggleDobra()
8895: dobraTopo()
8902: renderMasterResumo()
8916: renderMasterTopo()
8938: loadIA()
8960: updateIABadge()
8965: loadIASetting()
8971: paintIASwitch()
8977: toggleIA()
8984: loadRobo()
8993: iaPrepararQr()
8998: copiarCodigoRobo()
9018: paintRobo()
9047: pedirCodigoRobo()
9056: toggleRobo()
9071: iaTodosGerar()
9089: iaTodosCancelar()
9093: iaTodosConfirmar()
9107: loadIARules()
9112: iaAbrirPdf()
9118: renderIARules()
9122: saveIARules()
9127: addIARule()
9132: delIARule()
9136: openIA()
9151: closeIA()
9152: iaShow()
9153: iaPhone()
9158: renderIA()
9200: iaAprovar()
9209: iaPhone2()
9210: iaSend()
9241: iaMark()
9252: iaDelete()
9263: openPixArea()
9272: closePixArea()
9273: renderPixArea()
9314: irParaMotorista()
9325: openEditPix()
9363: deletePix()
9375: closeNewPix()
9377: saveNewPix()
9468: pushSupported()
9469: isIOS()
9470: isStandalone()
9471: b64ToBytes()
9477: **NOTIFICAÇÕES OBRIGATÓRIAS PARA O MOTORISTA**
9482: notifStatus()
9490: stepsList()
9494: notifHelpHtml()
9528: renderNotifModal()
9540: checkDriverNotifications()
9573: activateFromModal()
9586: refreshNotifButton()
9605: subscribePush()
9620: enableNotifications()
9640: closeDocViewer()
9648: **FUNÇÕES DO MOTORISTA (o master liga e desliga em Configurações)**
9660: allFeaturesOn()
9661: feat()
9662: loadDriverFeatures()
9669: saveDriverFeatures()
9674: drawFeatureToggles()
9689: setAllFeatures()
9700: applyDriverFeatures()
9715: **PIX: conferência do código e QR code desenhado no aparelho**
9716: crc16()
9724: **PIX COPIA E COLA GERADO NO APARELHO (padrão BR Code do Banco Central, sem API de banco)**
9726: pixTxt()
9727: pixCampo()
9728: pixGerarCodigo()
9738: pixAutoLigado()
9739: pixAutoMudou()
9744: gerarPixAuto()
9760: pixRecebedorCarregar()
9771: pixRecebedorGuardar()
9778: pixValid()
9784: renderPixQr()
9794: previewNewPixQr()
9804: **FOTO DO MOTORISTA (recortada da CNH)**
9805: photoPath()
9806: fileToCanvas()
9825: cropPhoto()
9839: savePhoto()
9844: photoBoxFrom()
9850: fillAvatar()
9861: fillAvatars()
9874: storedFile()
9881: photoFromCnh()
9893: **FOTO DO PERFIL ACOMPANHA A CNH**
9896: cnhStamp()
9897: photoFiles()
9905: avatarPath()
9910: syncCnhPhotos()
9934: pickImage()
9937: changeDriverPhoto()
9953: **LEITURA AUTOMÁTICA DE DOCUMENTOS (IA)**
9955: uploadTmp()
9962: clearTmp()
9967: aiReadFiles()
9973: okDateISO()
9975: noAccents()
9977: makeUsername()
9986: titleCase()
9987: syncNewDriverAccess()
9993: setNewDriverPhoto()
9998: pickNewDriverPhoto()
10002: resetNewDriverForm()
10010: newDriverDocChosen()
10044: anoCrlv()
10048: formatVehicleBrand()
10053: inferVehicleBrand()
10062: normalizeCrlvFields()
10081: applyCrlvFields()
10094: aiReadCrlv()
10108: **E-MAIL E TELA COM USUÁRIO E SENHA DO MOTORISTA NOVO**
10109: sendWelcomeEmail()
10115: showCredentials()
10126: demoAssistente()
10145: **PERGUNTAR À IA (ÁREA IA, só o master)**
10149: iaChatReset()
10150: iaNorm()
10151: iaAcha()
10157: iaVeicTxt()
10158: iaCamposVeic()
10159: iaDataOk()
10160: iaOpcoes()
10161: iaTodosMotoristas()
10165: iaFerramenta()
10260: renderIAChat()
10277: iaChatDica()
10278: iaChatEnviar()
10313: iaChatNota()
10314: iaCancelarCartao()
10315: iaConfirmarCartao()
10360: **GANHOS APLICATIVO (Uber/99/inDrive) – só o master**
10361: syncAppFinState()
10370: renderAppEarnings()
10452: saveAppEarning()
10479: workDayISO()
10480: paintDayOff()
10489: renderDayOff()
10496: setDayOff()
10506: aiReadEarning()
10539: **DESPESAS DO APLICATIVO**
10541: appExpCustomTypes()
10542: fillAppExpTypes()
10549: onAppExpTypeChange()
10554: saveAppExpense()
10579: deleteAppExpense()
10588: deleteAppEarning()
10685: loadTermsAcceptances()
10697: termsOf()
10698: currentAcceptance()
10699: needsTermsAcceptance()
10702: fmtDateTime()
10705: termsPlainText()
10709: termsHash()
10717: openTermsGate()
10740: termsGateCheck()
10748: acceptTerms()
10768: acceptanceHtml()
10779: openTermsViewer()
10797: closeTerms()
10803: downloadTermsCopy()
10824: termsBadgeMaster()
10831: termsMasterDetail()
10872: renderTermsSetupBanner()
10885: copyTermsSql()
10895: cnhExpired()
10896: cnhWaiting()
10897: onlyDigits()
10898: normName()
10900: verifyCnh()
10912: renderCnhBanner()
10930: sendNewCnh()
10978: cnhBadgeMaster()
10986: applyPendingCnh()
10994: autoReadNewCnhs()
11012: cnhPendingHtml()
11026: recheckPendingCnh()
11036: rejectPendingCnh()
11046: showContractDoc()
11164: inspectPdfSignaturesBytes()
11183: readPdfFileAsBase64AndInspect()
11198: govBrSignersList()
11210: renderGovBrFlowBox()
11262: driverGovBrBlockHtml()
11291: govBrPublicAppBaseUrl()
11295: createGovBrInvite()
11327: submitMasterGovBrPdf()
11348: submitDriverGovBrPdf()
11367: loadGovBrInvitePage()
11438: submitGovBrInvitePdf()
11457: exitGovBrInviteToLogin()
11476: contractPeriodLabel()
11477: contractStatusBadge()
11481: pdfSafeText()
11493: contractPdfFileName()
11502: cwBuildDepositChargeText()
11544: cwBuildDepositClauseText()
11556: lcClauseStart()
11563: buildDefaultClauses()
11635: generateContractPdfBytes()
11654: drawHeader()
11659: newPage()
11666: ensureSpace()
11669: wrapLines()
11693: drawJustifiedLine()
11959: renderContractsTab()
12013: renderDriverRentalContractsBox()
12072: openContractForDriver()
12079: *WIZARD DE CRIAÇÃO / EDIÇÃO DE RASCUNHO / RENOVAÇÃO*
12081: closeContractWizard()
12082: cwPopulateSelects()
12090: cwPopulateLocadores()
12102: cwOnLocadorChange()
12111: defaultWitness1ForLocador()
12119: cwApplyDefaultWitness1()
12132: cwFillLocador()
12141: cwFillDepositFromDriver()
12169: cwFillDepositFromComercial()
12191: cwSyncClauseIdx()
12200: cwSyncDepositClauseOnly()
12201: cwUpdateTrialPreview()
12217: cwDepCalc()
12262: cwApplyDriverContractDefaults()
12279: cwFillDriver()
12298: cwUpdateCrlvBar()
12307: cwNeedsCrlvFill()
12311: cwRefreshMissingBoxIfVisible()
12320: cwReadVehicleCrlv()
12369: cwReadCurrentVehicleCrlv()
12375: cwFillVehicle()
12397: cwOnDriverChange()
12413: cwOnVehicleChange()
12426: cwDefaultChecklist()
12431: cwToggleVistoriaFields()
12436: cwRenderInspChecklist()
12455: cwRenderInspDamagesSummary()
12469: cwRenderInspPhotos()
12506: cwUpdateInspPhotoDamage()
12514: cwSyncVistoriaFromVehicle()
12531: cwImportSavedPhotos()
12547: cwUploadInspPhotos()
12587: cwAnalyzeInspWithAI()
12596: cwReadSnapshot()
12655: cwRenderClausesEditor()
12665: cwRebuildClauses()
12673: cwRenderPreview()
12728: cwTogglePreview()
12733: validateContractForEmission()
12750: openContractWizard()
12885: cwSyncSources()
12940: logContractHistory()
12949: persistContract()
13040: saveContractDraft()
13041: emitContract()
13043: ensureContractPdfBlob()
13054: downloadContractPdf()
13066: printContractPdf()
13079: *MODAL DETALHE, ASSINATURAS, UPLOAD ASSINADO, RENOVAR, ENCERRAR, CANCELAR*
13080: closeContractDetail()
13081: openContractDetail()
13154: saveContractSignatures()
13181: uploadSignedContractFile()
13203: terminateContractPrompt()
13218: clearDriverPathsIfMatching()
13228: cancelContractPrompt()
13244: deleteContractPrompt()
13298: inspectionTypeBadge()
13302: inspectionStatusBadge()
13306: inspectionPdfFileName()
13313: switchContractsSubtab()
13326: renderInspectionsTab()
13386: *ANALISADOR DE IA EM LOTE + CONFIRMAÇÃO PRESENCIAL DE DANOS*
13387: runInspectionBatchAI()
13410: promptInspectionDamageConfirmation()
13488: processInspectionPhotosWithAI()
13544: analyzeSavedInspectionPhotos()
13560: renameInspectionPhoto()
13576: *WIZARD DE TERMO DE VISTORIA (ENTREGA E DEVOLUÇÃO)*
13579: closeInspectionWizard()
13580: openInspectionWizard()
13644: iwCollectSavedPhotosFor()
13677: iwPopulateContractsAndBase()
13700: iwSyncHeaderAndLegal()
13712: iwOnTypeChange()
13718: iwOnVehicleChange()
13736: iwOnDriverChange()
13741: iwOnContractChange()
13748: iwImportSavedPhotos()
13759: iwUploadPhotos()
13812: iwResolveEntregaBaseline()
13833: iwRunAIOnList()
13859: iwAnalyzeWithAI()
13866: iwRenderPhotos()
13905: iwUpdatePhotoField()
13910: iwUpdatePhotoDamage()
13918: iwRemovePhoto()
13924: iwRenderDamagesSummary()
13939: iwRenderComparison()
13958: iwRenderChecklist()
13977: persistInspectionTerm()
14080: saveInspectionDraft()
14081: emitInspectionTerm()
14083: *GERADOR DE PDF A4 DE VISTORIA E DEVOLUÇÃO (com grid real de fotos)*
14084: blobToEmbeddableJpeg()
14114: embedBlobIntoPdf()
14127: generateInspectionPdfBytes()
14327: ensureInspectionPdfBlob()
14337: downloadInspectionPdf()
14349: printInspectionPdf()
14362: *MODAL DETALHE E ASSINATURAS DO TERMO DE VISTORIA*
14363: closeInspectionDetail()
14364: openInspectionDetail()
14424: saveInspectionSignatures()
14450: uploadSignedInspectionFile()
14472: cancelInspectionPrompt()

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

## supabase/functions/_shared/origens.ts (19 linhas)

2: origensMotora()
8: protegerOrigem()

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

## supabase/functions/_shared/senha-vazada.ts (18 linhas)

4: senhaNaoVazada()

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

## supabase/functions/motora-acesso/index.ts (85 linhas)

8: json()
9: invalido()
10: falha()
11: senhaValida()
14: atender()
35: checagem()
74: provarSenha()

## supabase/functions/motora-api-motorista/index.ts (244 linhas)

18: json()
21: erro()
22: negar()
23: brl()
24: reais()
30: dia()
31: data()
40: descricao()
49: imagemPix()
80: demoConfigurada()
82: moeda()
90: quando()
114: atender()
146: resposta()
205: aviso()

## supabase/functions/motora-asaas/index.ts (604 linhas)

24: serviceKey()
30: getAtrasoConfig()
31: saldoAbertoMotorista()
33: json()
35: brl()
36: r2()
38: secret()
43: asaas()
56: avisar()
66: hojeBR()
67: proximoDia()
74: proximaParcela()
85: cauParcela()
94: ajusteVale()
97: tirarAjustes()
103: cobrarMotorista()
116: *valores (mesma regra do Novo Pix)*
144: *QR code Pix estático com o valor da semana (sem taxa até 100 Pix/mês)*
147: *atualiza o motorista (o banco cria o histórico e a data de pagamento sozinho)*
168: criarQrAsaasEUpload()
191: salvarQrParcialNoPerfil()
202: atualizarQrAtrasoMotorista()
238: cobrarTodos()
269: *pagamento recebido*
270: quemPagou()
293: pagamentoRecebido()
328: atualizarPixRestante()
403: usuarioAuth()
412: ehMaster()
417: pixParcialMotorista()
478: autorizarParcial()
524: preparar()
525: limpa()
545: processar()
561: acao "pix_parcial"
564: acao "autorizar_parcial"
569: acao "pix_restante"
572: acao "preparar"
575: acao "regenerar_saldo"
578: acao "atualizar_atraso"
589: acao "cobrar"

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

## supabase/functions/motora-login-as/index.ts (34 linhas)

5: json()
6: atender()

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
