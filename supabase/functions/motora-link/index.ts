// Link de uso restrito: só a cobrança atual antes do vencimento. Sem login e sem baixa pelo cliente.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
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
async function atender(req:Request) {
  if(req.method==="OPTIONS") return new Response(null,{status:204,headers});
  if(req.method!=="POST" || !req.headers.get("content-type")?.startsWith("application/json")) return resposta({erro:"pedido"},400);
  if(Number(req.headers.get("content-length"))>512) return resposta({erro:"pedido"},400);
  const body=await req.json().catch(()=>null);
  if(typeof body?.link!=="string" || !/^[a-f0-9]{64}$/.test(body.link)) return encerrado();
  const valor=body.centavos??null;
  if(valor!==null && (!Number.isSafeInteger(valor)||valor<=0||valor>2147483647)) return resposta({erro:"valor"},400);
  const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(body.link));
  const hash=Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,"0")).join("");
  let result=await operar(hash,valor);
  if(!result) return encerrado();
  if(result.reserva && valor!==null) {
    const {data:rows,error}=await db.from("app_secrets").select("key,value").in("key",["asaas_key","asaas_ambiente","asaas_chave_pix"]);
    if(error||!rows) return indisponivel();
    const cfg=Object.fromEntries(rows.map(r=>[r.key,r.value]));
    if(!cfg.asaas_key||!cfg.asaas_chave_pix) return indisponivel();
    const base=cfg.asaas_ambiente==="sandbox"?"https://api-sandbox.asaas.com/v3":"https://api.asaas.com/v3";
    const expirationSeconds=Math.floor((Date.parse(result.vencimento)-Date.now())/1000)-2;
    if(!(expirationSeconds>0)) return encerrado();
    const api=await fetch(base+"/pix/qrCodes/static",{
      method:"POST",signal:AbortSignal.timeout(15000),
      headers:{"access_token":cfg.asaas_key,"Content-Type":"application/json","User-Agent":"MOTORA"},
      body:JSON.stringify({addressKey:cfg.asaas_chave_pix,value:valor/100,format:"ALL",expirationSeconds,allowsMultiplePayments:false,description:"MOTORA aluguel semanal"})
    });
    if(!api.ok) return indisponivel();
    const qr=await api.json();
    if(!qr.id||!pixConfere(qr.payload,valor/100)) return indisponivel();
    let path=null;
    if(qr.encodedImage) {
      const img=Uint8Array.from(atob(qr.encodedImage),c=>c.charCodeAt(0));
      const arquivo=result.motorista+"/pix-qr-asaas-"+Date.now()+".png";
      const upload=await db.storage.from("docs").upload(arquivo,img,{contentType:"image/png"});
      if(!upload.error) path=arquivo;
    }
    result=await operar(hash,valor,{p_reserva:result.reserva,p_qr:qr.id,p_codigo:qr.payload,p_path:path});
  }
  if(!result) return encerrado();
  if(result.erro) return resposta({erro:result.erro},result.erro==="limite"?429:409);
  if(result.reserva||!result.vencimento||Date.parse(result.vencimento)<=Date.now()) return encerrado();
  if(result.codigo&&!pixConfere(result.codigo,result.valor/100)) return indisponivel();
  const {nome,modelo,placa,total,saldo,aguardando,vencimento,codigo,valor:centavos}=result;
  return resposta({nome,modelo,placa,total,saldo,aguardando,vencimento,codigo,centavos,agora:Date.now()});
}
Deno.serve(protegerOrigem(origensMotora(),async req=>{
  try { return await atender(req); } catch { return indisponivel(); }
}));
