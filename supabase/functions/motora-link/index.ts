// Link de uso restrito: só a cobrança atual antes do vencimento. Sem login e sem baixa pelo cliente.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
// Esta função pública não lê a chave do Asaas: o Pix é criado por motora-asaas, com a mesma trava do aplicativo.
import { pixConfere } from "../_shared/pix.ts";
import { origensMotora, protegerOrigem } from "../_shared/origens.ts";

const chave = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}").default;
const db = createClient(Deno.env.get("SUPABASE_URL")!, chave, { auth: {persistSession:false,autoRefreshToken:false} });
const headers={"Access-Control-Allow-Headers":"content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const resposta=(dados:unknown,status=200)=>Response.json(dados,{status,headers});
const encerrado=()=>resposta({erro:"encerrado"},410);
const indisponivel=()=>resposta({erro:"indisponivel"},503);

async function operar(hash:string, centavos:number|null, extras:Record<string,unknown>={}) {
  const {data,error}=await db.rpc("motora_link_operar",{p_hash:hash,p_centavos:centavos,...extras});
  if(error) throw Error("banco");
  return data;
}
// O tamanho é contado na leitura: content-length pode faltar ou mentir.
async function lerPedido(req:Request) {
  let texto="",lido=0; const dec=new TextDecoder();
  for await(const parte of req.body??[]) {
    lido+=parte.length; if(lido>512) return null;
    texto+=dec.decode(parte,{stream:true});
  }
  try { return JSON.parse(texto); } catch { return null; }
}
async function atender(req:Request) {
  if(req.method==="OPTIONS") return new Response(null,{status:204,headers});
  if(req.method!=="POST" || !req.headers.get("content-type")?.startsWith("application/json")) return resposta({erro:"pedido"},400);
  const body=await lerPedido(req);
  if(typeof body?.link!=="string" || !/^[a-f0-9]{64}$/.test(body.link)) return encerrado();
  const valor=body.centavos??null;
  if(valor!==null && (!Number.isSafeInteger(valor)||valor<=0||valor>2147483647)) return resposta({erro:"valor"},400);
  const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(body.link));
  const hash=Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,"0")).join("");
  if(body.foto===true && valor===null) {
    const {data:path,error}=await db.rpc("motora_link_foto",{p_hash:hash});
    if(error||!path) return encerrado();
    const {data:foto}=await db.storage.from("docs").download(path);
    if(!foto||foto.size>524288||foto.type!=="image/jpeg") return encerrado();
    return new Response(foto,{headers:{...headers,"Content-Type":"image/jpeg"}});
  }
  let result=await operar(hash,valor);
  if(!result) return encerrado();
  if(result.reserva && valor!==null) {
    const {data,error}=await db.from("app_secrets").select("value").eq("key","cron_token").maybeSingle();
    if(error||!data?.value) return indisponivel();
    const api=await fetch(Deno.env.get("SUPABASE_URL")+"/functions/v1/motora-asaas",{
      method:"POST",signal:AbortSignal.timeout(75000),
      headers:{"x-cron-token":data.value,"Content-Type":"application/json"},
      body:JSON.stringify({acao:"pix_link",hash,centavos:valor,reserva:result.reserva,motorista:result.motorista,vencimento:result.vencimento})
    });
    if(!api.ok) return indisponivel();
    result=(await api.json()).resultado;
    if(result?.erro==="indisponivel") return indisponivel();
  }
  if(!result) return encerrado();
  if(result.erro) return resposta({erro:result.erro,segundos:result.segundos},["limite","aguarde"].includes(result.erro)?429:409);
  if(result.reserva||!result.vencimento||Date.parse(result.vencimento)<=Date.now()) return encerrado();
  if(result.codigo&&!pixConfere(result.codigo,result.valor/100)) return indisponivel();
  const {nome,modelo,placa,total,saldo,aguardando,vencimento,codigo,valor:centavos}=result;
  return resposta({nome,modelo,placa,total,saldo,aguardando,vencimento,codigo,centavos,agora:Date.now()});
}
Deno.serve(protegerOrigem(origensMotora(),async req=>{
  try { return await atender(req); } catch { return indisponivel(); }
}));
