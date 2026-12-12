// MOTORA - ponte entre o app e o ROBÔ DO WHATSAPP que fica no computador do dono.
// O robô só DISPARA mensagens (não lê nem responde ninguém). Quem escreve as mensagens é a IA (Gemini)
// na função motora-push, com a chave já cadastrada; elas ficam na tabela whatsapp_queue.
// O robô usa só a chave "robo_token" (não tem acesso ao banco).
//   acao "vez":       diz se este robô (principal ou reserva) pode usar o WhatsApp agora
//   acao "pendentes": devolve até 5 mensagens para enviar (só se o envio automático estiver ligado)
//   acao "enviada":   marca a mensagem como enviada
//   acao "falhou":    avisa o dono que uma mensagem não foi (ela continua no botão Enviar da Área IA)
//   acao "mensagem":  texto recebido; do dono, CONFIRMAR/RECUSAR decide o comprovante
//   acao "atendimento": mensagem do dono vira pedido para a IA (motora-dono); de qualquer outro número é ignorada
//   acao "vivo":      sinal de vida do robô conectado (robo_vivo), usado pela checagem do banco
// O atendimento que passava pela Dara (saudação a desconhecidos, repasse e conversa intermediada) saiu do código
// (pedido do dono, 09/12/2026). A tabela whatsapp_atendimento ficou no banco, sem uso.
//   acao "comprovante_url" / "comprovante_salvar": foto ou PDF de motorista cadastrado vira comprovante no app
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { decidirVez, chaveFone, escolher, extensao, lerComando } from "./comandos.ts";

function serviceKey() {
  const legacy = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (legacy) return legacy;
  try { const keys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); return keys.default || Object.values(keys)[0]; } catch { return ""; }
}
const admin = createClient(Deno.env.get("SUPABASE_URL")!, serviceKey() as string, { auth: { persistSession: false } });
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });

async function secret(key: string) {
  const { data } = await admin.from("app_secrets").select("value").eq("key", key).maybeSingle();
  return data?.value ?? null;
}

async function ehDono(telefone: unknown) {
  const k = chaveFone(telefone), dono = chaveFone(await secret("dono_whatsapp"));
  return !!k && k === dono;
}
// motorista ativo dono deste telefone (se dois tiverem o mesmo número, não adivinha)
async function motoristaDoFone(telefone: unknown) {
  const k = chaveFone(telefone);
  if (!k) return null;
  const { data } = await admin.from("profiles").select("id, name, phone, phone2, pix_extra").eq("role", "driver");
  const achados = (data ?? []).filter((p) => chaveFone(p.phone) === k || chaveFone(p.phone2) === k || chaveFone(p.pix_extra?.motorista2?.whatsapp) === k);
  return achados.length === 1 ? achados[0] : null;
}

Deno.serve(async (req) => {
  try {
    const tok = req.headers.get("x-robo-token");
    if (!tok || tok !== (await secret("robo_token"))) return json({ error: "proibido" }, 403);
    const body = await req.json().catch(() => ({}));

    const { data: s } = await admin.from("app_settings").select("value").eq("key", "whatsapp_robo").maybeSingle();
    const cfg = (s?.value || {}) as { ativo?: boolean; ativado_em?: string; visto_em?: string };

    // pedido do dono (04/12/2026): o robô só manda mensagem para estes números (motoristas cadastrados e o dono).
    // Vai só a chave (DDD + 8 últimos dígitos), a mesma da conferência do robô (chaveTel em nucleo.js)
    if (body.acao === "permitidos") {
      const { data: motoristas } = await admin.from("profiles").select("phone, phone2, pix_extra").eq("role", "driver");
      const chaves = new Set<string>();
      for (const p of motoristas ?? []) for (const t of [p.phone, p.phone2, p.pix_extra?.motorista2?.whatsapp]) { const k = chaveFone(t); if (k) chaves.add(k); }
      const dono = chaveFone(await secret("dono_whatsapp"));
      if (dono) chaves.add(dono);
      // "dono": o robô lê só a última mensagem dele, de minuto em minuto (pedido do dono, 06/12/2026)
      return json({ chaves: [...chaves], dono: dono || null });
    }

    // principal (PC do dono) e reserva (Positivo): quem pode ficar conectado agora
    if (body.acao === "vez") {
      const papel = body.papel === "reserva" ? "reserva" : "principal";
      const { data: sinais, error } = await admin.from("app_settings").select("key, value").in("key", ["robo_vez_principal", "robo_vez_reserva"]);
      if (error) return json({ error: error.message }, 500);
      const sinal = (n: string) => sinais?.find((x) => x.key === "robo_vez_" + n)?.value ?? null;
      const agora = Date.now();
      const { vez, ativo } = decidirVez({ papel, ligado: !!body.ligado, principal: sinal("principal"), reserva: sinal("reserva"), agora });
      const grava = await admin.from("app_settings").upsert({ key: "robo_vez_" + papel, value: papel === "reserva" ? { em: agora, ativo } : { em: agora }, updated_at: new Date().toISOString() });
      if (grava.error) return json({ error: grava.error.message }, 500);
      return json({ vez });
    }

    if (body.acao === "pendentes") {
      // sinal de vida: o app mostra "Robô funcionando agora"
      await admin.from("app_settings").upsert({ key: "whatsapp_robo", value: { ...cfg, visto_em: new Date().toISOString() }, updated_at: new Date().toISOString() });
      const reiniciar_em = (cfg as { reiniciar_em?: string }).reiniciar_em || null; // pedido de reinício do robô
      if (!cfg.ativo) return json({ ativo: false, mensagens: [], reiniciar_em });
      // proteção contra bloqueio (04/11/2026): mensagem com mais de 6 h não sai sozinha (fica na Área IA para o dono decidir)
      const seisHoras = new Date(Date.now() - 6 * 3600 * 1000).toISOString();
      const desde = [cfg.ativado_em || new Date().toISOString(), seisHoras].sort().at(-1)!;
      // aquecimento: nos 2 primeiros dias depois de religar, no máximo 10 por hora e 40 por dia; depois 20 por hora e 120 por dia
      const aquecendo = !!cfg.ativado_em && Date.now() - new Date(cfg.ativado_em).getTime() < 48 * 3600 * 1000;
      const umaHora = new Date(Date.now() - 3600 * 1000).toISOString(), umDia = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
      const conta = async (t: string, de: string) => (await admin.from(t).select("id", { count: "exact", head: true }).gte("sent_at", de)).count ?? 0;
      const naHora = (await conta("whatsapp_queue", umaHora)) + (await conta("whatsapp_dono", umaHora));
      const noDia = (await conta("whatsapp_queue", umDia)) + (await conta("whatsapp_dono", umDia));
      const resta = Math.max(0, Math.min((aquecendo ? 10 : 20) - naHora, (aquecendo ? 40 : 120) - noDia));
      if (!resta) return json({ ativo: true, mensagens: [], reiniciar_em, limite: true });
      const { data: fila } = await admin.from("whatsapp_queue").select("id, driver_id, title, message, created_at, arquivo_path")
        .eq("status", "pendente").gte("created_at", desde).order("created_at").limit(5);
      const ids = [...new Set((fila ?? []).map((m) => m.driver_id))];
      const { data: pessoas } = ids.length ? await admin.from("profiles").select("id, name, phone, phone2, role, pix_extra").in("id", ids) : { data: [] };
      // avisos para o dono vão primeiro; mais velhos que 6 h não saem mais
      const numeroDono = await secret("dono_whatsapp");
      const { data: filaDono } = numeroDono ? await admin.from("whatsapp_dono").select("id, message, arquivo_path")
        .eq("status", "pendente").gte("created_at", desde).order("created_at").limit(5) : { data: [] };
      const doDono = await Promise.all((filaDono ?? []).map(async (m) => {
        const url = m.arquivo_path ? (await admin.storage.from("docs").createSignedUrl(m.arquivo_path, 3600)).data?.signedUrl : null;
        return { id: m.id, nome: "dono", telefones: [numeroDono], texto: m.message, pdf_url: url && /\.pdf$/i.test(m.arquivo_path!) ? url : null, imagem_url: url && !/\.pdf$/i.test(m.arquivo_path!) ? url : null };
      }));
      const mensagens = (await Promise.all((fila ?? []).map(async (m) => {
        const p = (pessoas ?? []).find((x) => x.id === m.driver_id);
        const pdf = m.arquivo_path ? (await admin.storage.from("docs").createSignedUrl(m.arquivo_path, 3600)).data?.signedUrl : null;
        return { id: m.id, nome: p?.name || "", telefones: [p?.phone, p?.phone2].filter(Boolean), texto: m.message, excluido: p?.role === "excluido", pdf_url: pdf || null, copias: p?.pix_extra?.motorista2?.whatsapp ? [p.pix_extra.motorista2.whatsapp] : [] };
      }))).filter((m) => !m.excluido);
      return json({ ativo: true, mensagens: [...doDono, ...mensagens].slice(0, resta), reiniciar_em });
    }

    // freio automático: o WhatsApp encerrou a conexão ou recusou a conta (ex.: restrição por spam). Desliga o envio
    // automático e avisa o dono pelo app (não pelo WhatsApp, que pode estar bloqueado). Religar é só no app.
    if (body.acao === "freio") {
      if (!cfg.ativo) return json({ ok: true });
      await admin.from("app_settings").upsert({ key: "whatsapp_robo", value: { ...cfg, ativo: false, freio_em: new Date().toISOString(), freio_codigo: Number(body.codigo) || null }, updated_at: new Date().toISOString() });
      await fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/motora-push`, {
        method: "POST", headers: { "Content-Type": "application/json", "x-cron-token": (await secret("cron_token")) || "" },
        body: JSON.stringify({ type: "master_alert", title: "Robô do WhatsApp pausado", body: "O WhatsApp desconectou o robô (pode ser restrição). O envio automático foi desligado para proteger o número. Espere a restrição acabar, conecte de novo e religue na Área IA.", url: "/?abrir=ia" }),
      }).catch(() => {});
      return json({ ok: true, pausado: true });
    }

    if (body.acao === "enviada" && body.id) {
      const fila = await admin.from("whatsapp_queue").update({ status: "enviada", sent_at: new Date().toISOString() }).eq("id", body.id).eq("status", "pendente");
      const dono = await admin.from("whatsapp_dono").update({ status: "enviada", sent_at: new Date().toISOString() }).eq("id", body.id).eq("status", "pendente");
      if (fila.error || dono.error) return json({ error: "Não foi possível confirmar o envio" }, 503);
      return json({ ok: true });
    }

    if (body.acao === "falhou" && body.id) {
      // falha em aviso para o dono não gera outro aviso (senão vira laço)
      const { data: paraDono } = await admin.from("whatsapp_dono").update({ status: "falhou" }).eq("id", body.id).select("id");
      if (paraDono?.length) { console.error("aviso ao dono falhou", String(body.erro || "").slice(0, 120)); return json({ ok: true }); }
      const { data: m } = await admin.from("whatsapp_queue").select("title, driver_id").eq("id", body.id).maybeSingle();
      const { data: p } = m ? await admin.from("profiles").select("name").eq("id", m.driver_id).maybeSingle() : { data: null };
      await fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/motora-push`, {
        method: "POST", headers: { "Content-Type": "application/json", "x-cron-token": (await secret("cron_token")) || "" },
        body: JSON.stringify({ type: "master_alert", title: `Robô não enviou para ${p?.name || "o motorista"}`, body: `${String(body.erro || "").slice(0, 120)} Toque para enviar pela Área IA.`, url: `/?abrir=ia&msg=${body.id}` }),
      }).catch(() => {});
      return json({ ok: true });
    }
    // ---------- mensagens RECEBIDAS: só valem com o envio automático ligado ----------
    if (["audio_dono", "atendimento"].includes(body.acao) && !cfg.ativo) return json({ tratado: false });
    if (["mensagem", "comprovante_url", "comprovante_salvar", "comprovante_sem_numero"].includes(body.acao) && !cfg.ativo) return json({ resposta: null });
    // ---------- mensagem do dono: CONFIRMAR/RECUSAR de comprovante ou pedido para a IA (motora-dono) ----------
    if (body.acao === "atendimento") {
      // pedido do dono (04/12/2026): o robô só atende o dono; qualquer outro número é ignorado
      if (!(await ehDono(body.telefone))) return json({ tratado: true });
      if (!String(body.texto || "").trim() && body.audio) return json({ tratado: true, pedir_audio: true }); // só o áudio do dono é baixado
      if (!String(body.texto || "").trim() || lerComando(body.texto)) return json({ tratado: false });
      const r = await fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/motora-dono`, { method: "POST", headers: { "Content-Type": "application/json", "x-cron-token": (await secret("cron_token")) || "" }, body: JSON.stringify({ texto: body.texto }) }).then((x) => x.json()).catch(() => null);
      // pedido do dono (04/12/2026): o robô só manda mensagem para motorista cadastrado e para o dono
      const envios: { telefone?: string; texto?: string }[] = r?.envios || [];
      const pode = await Promise.all(envios.map(async (e) => !!(await motoristaDoFone(e.telefone)) || (await ehDono(e.telefone))));
      const barrados = envios.filter((_, i) => !pode[i]).length;
      const avisoBarrados = barrados ? `\n\n⚠️ ${barrados === 1 ? "1 mensagem não foi enviada" : `${barrados} mensagens não foram enviadas`}: o robô só manda mensagem para motorista cadastrado e para você.` : "";
      const baseResp = r && (r.resposta || r.audio_b64) ? (r.resposta || "") : "Tive um erro e nada foi feito. Tente de novo.";
      const resposta = (baseResp + avisoBarrados) || null;
      return json({ tratado: true, resposta, audio_b64: r?.audio_b64 || null, envios: envios.filter((_, i) => pode[i]) });
    }
    if (body.acao === "audio_dono") {
      if (!(await ehDono(body.telefone))) return json({ resposta: null });
      const r = await fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/motora-dono`, { method: "POST", headers: { "Content-Type": "application/json", "x-cron-token": (await secret("cron_token")) || "" }, body: JSON.stringify({ audio: { mime: body.mime, b64: body.b64 } }) }).then((x) => x.json()).catch(() => null);
      return json(r ?? { resposta: "Tive um erro e nada foi feito. Tente de novo." });
    }
    // sinal de vida: só é chamado com o WhatsApp conectado (de 20 em 20 s). "atendimento_fila" é o nome antigo (robô de antes de 09/12/2026)
    if (body.acao === "vivo" || body.acao === "atendimento_fila") {
      await admin.from("app_settings").upsert({ key: "robo_vivo", value: { em: new Date().toISOString() }, updated_at: new Date().toISOString() });
      return json({ ok: true, chamadas: [] });
    }
    if (body.acao === "mensagem") {
      if (!(await ehDono(body.telefone))) return json({ resposta: null }); // só o número do dono dá ordens
      const c = lerComando(body.texto);
      if (!c) return json({ resposta: null });
      // abertos: já enviados ao dono e ainda sem decisão (quem decidiu pelo app sai da lista)
      const { data: linhas } = await admin.from("whatsapp_dono").select("id, receipt_id, receipts!inner(driver_id, confirmed_at, rejected_at)").eq("status", "enviada").not("receipt_id", "is", null);
      const vivos = (linhas ?? []).filter((l) => { const r = l.receipts as unknown as { confirmed_at: string | null; rejected_at: string | null }; return !r.confirmed_at && !r.rejected_at; });
      const ids = vivos.map((l) => (l.receipts as unknown as { driver_id: string }).driver_id);
      const { data: pessoas } = ids.length ? await admin.from("profiles").select("id, name").in("id", ids) : { data: [] };
      const abertos = vivos.map((l) => ({ id: l.id as string, receipt: l.receipt_id as string, nome: (pessoas ?? []).find((p) => p.id === (l.receipts as unknown as { driver_id: string }).driver_id)?.name || "motorista" }));
      const e = escolher(abertos, c);
      if ("resposta" in e) return json({ resposta: e.resposta });
      const linha = abertos.find((a) => a.id === e.id)!;
      const { data: res, error } = await admin.rpc("robo_decidir_comprovante", { p_receipt: linha.receipt, p_confirmar: c.confirmar, p_motivo: e.motivo || null });
      if (error) { console.error(error); return json({ resposta: "Não consegui registrar agora. Tente de novo em instantes ou decida pelo app." }); }
      await admin.from("whatsapp_dono").update({ status: "decidido" }).eq("id", linha.id);
      const textos: Record<string, string> = {
        confirmado: `✅ Comprovante de ${e.nome} confirmado. O motorista será avisado.`,
        recusado: `❌ Comprovante de ${e.nome} recusado. O motorista será avisado.`,
        ja_confirmado: `Esse comprovante de ${e.nome} já estava confirmado.`,
        ja_recusado: `Esse comprovante de ${e.nome} já estava recusado. Para mudar, use o app.`,
      };
      return json({ resposta: textos[String(res)] || "Comprovante não encontrado." });
    }
    if (body.acao === "comprovante_url") {
      if (await ehDono(body.telefone)) return json({ url: null, resposta: null });
      const d = await motoristaDoFone(body.telefone);
      if (!d) return json({ url: null, resposta: null }); // quem não é motorista cadastrado é ignorado
      const ext = extensao(body.mimetype);
      const calado = !!d.pix_extra?.devolucao; // em devolução o robô não responde nada ao motorista
      if (!ext) return json({ url: null, resposta: calado ? null : "Envie o comprovante como foto ou PDF." });
      const desde24 = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
      const { count } = await admin.from("receipts").select("id", { count: "exact", head: true }).eq("driver_id", d.id).gte("created_at", desde24).like("file_path", "%/receipts/wa-%");
      if ((count ?? 0) >= 10) return json({ url: null, resposta: calado ? null : "Você já enviou muitos arquivos hoje. Se precisar, fale com a locadora." });
      const id = String(body.msg_id || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 60);
      if (!id) return json({ url: null, resposta: null });
      const path = `${d.id}/receipts/wa-${id}.${ext}`;
      const { data: ja } = await admin.from("receipts").select("id").eq("file_path", path).maybeSingle();
      if (ja) return json({ url: null, resposta: null }); // mesma mensagem entregue de novo
      const { data, error } = await admin.storage.from("docs").createSignedUploadUrl(path, { upsert: true });
      if (error) return json({ error: error.message }, 500);
      return json({ url: data.signedUrl, path });
    }
    if (body.acao === "comprovante_salvar") {
      const d = await motoristaDoFone(body.telefone);
      const path = String(body.path || "");
      if (!d || !new RegExp(`^${d.id}/receipts/wa-[A-Za-z0-9]+\\.(pdf|jpg|png|webp)$`).test(path)) return json({ error: "proibido" }, 403);
      const { data: ja } = await admin.from("receipts").select("id").eq("file_path", path).maybeSingle();
      if (ja) return json({ resposta: null });
      const { error } = await admin.from("receipts").insert({ driver_id: d.id, file_name: String(body.file_name || "Comprovante pelo WhatsApp").slice(0, 120), file_path: path });
      if (error) return json({ error: error.message }, 500);
      return json({ resposta: d.pix_extra?.devolucao ? null : "✅ Recebemos seu comprovante. Ele será conferido e você será avisado." });
    }
    if (body.acao === "comprovante_sem_numero") {
      await admin.from("whatsapp_dono").insert({ message: `⚠️ ${String(body.nome || "Alguém").slice(0, 60)} mandou um arquivo para o WhatsApp da locadora, mas o WhatsApp não mostrou o número. Ele NÃO entrou no MOTORA: abra a conversa e confira.` });
      return json({ ok: true });
    }
    // QR code para conectar o WhatsApp: o robô manda, o app mostra na Área IA (no Hostless não tem tela)
    if (body.acao === "qr") {
      const v = { ...cfg, qr: body.qr || null, conectado: !body.qr, visto_em: new Date().toISOString(), ...(body.pagina ? { pagina: String(body.pagina) } : {}),
        parear_codigo: null, parear_erro: null, ...(body.qr ? {} : { parear_numero: null, parear_pedido_em: null }) };
      await admin.from("app_settings").upsert({ key: "whatsapp_robo", value: v, updated_at: new Date().toISOString() });
      return json({ ok: true });
    }
    // Conectar pelo número: o app grava o pedido em whatsapp_robo; o robô lê aqui e devolve o código de 8 letras
    if (body.acao === "parear_ver") {
      const c = cfg as { parear_numero?: string; parear_pedido_em?: string };
      return json({ numero: c.parear_numero || null, pedido_em: c.parear_pedido_em || null });
    }
    if (body.acao === "parear_codigo") {
      const v = { ...cfg, parear_codigo: body.codigo ? String(body.codigo) : null, parear_erro: body.erro ? String(body.erro) : null, visto_em: new Date().toISOString() };
      await admin.from("app_settings").upsert({ key: "whatsapp_robo", value: v, updated_at: new Date().toISOString() });
      return json({ ok: true });
    }
    // sessão do WhatsApp guardada no Supabase (pasta privada "robo"): o robô não perde a conexão quando o Hostless reinicia
    const ARQ = "sessao-whatsapp.zip";
    if (body.acao === "sessao_existe") {
      const { data, error } = await admin.storage.from("robo").list("", { search: ARQ });
      if (error) return json({ error: "Não foi possível consultar a sessão" }, 503);
      return json({ existe: (data ?? []).some((f) => f.name === ARQ) });
    }
    if (body.acao === "sessao_enviar") {
      const { data, error } = await admin.storage.from("robo").createSignedUploadUrl(ARQ, { upsert: true });
      if (error) return json({ error: error.message }, 500);
      return json({ url: data.signedUrl });
    }
    if (body.acao === "sessao_baixar") {
      const { data, error } = await admin.storage.from("robo").createSignedUrl(ARQ, 600);
      if (error) return json({ error: error.message }, 404);
      return json({ url: data.signedUrl });
    }
    if (body.acao === "sessao_apagar") {
      const { error } = await admin.storage.from("robo").remove([ARQ]);
      if (error) return json({ error: "Não foi possível apagar a sessão" }, 503);
      return json({ ok: true });
    }
    return json({ error: "ação desconhecida" }, 400);
  } catch (e) {
    console.error(e);
    return json({ ok: false, error: String(e) }, 500);
  }
});
