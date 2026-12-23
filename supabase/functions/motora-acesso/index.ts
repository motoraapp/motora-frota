// Credencial provisória de motoristas. Nunca registra código, senha ou corpo do pedido.
// Sem sessão até a senha pessoal ser criada; o Auth guarda uma senha aleatória no cadastro.
import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2.45.4";
import { origensMotora, protegerOrigem } from "../_shared/origens.ts";
import { senhaNaoVazada, type EstadoSenha } from "../_shared/senha-vazada.ts";
const headers = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods":"POST, OPTIONS","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json = (d:object,status=200) => Response.json(d,{status,headers});
const invalido = () => json({ok:false,error:"Usuário, senha provisória ou código inválido. Se expirou, solicite outro ao responsável."},400);
const falha = () => json({ok:false,error:"Não foi possível concluir. Tente entrar com a nova senha; se não funcionar, solicite outro código."},503);
function senhaValida(s:unknown,c:string) {
  return typeof s==="string" && s.length>=10 && new TextEncoder().encode(s).length<=72 && /[A-Za-z]/.test(s) && /[^A-Za-z]/.test(s) && s!==c;
}
export async function atender(req:Request,admin:SupabaseClient,provarSenha:(email:string,senha:string,id:string)=>Promise<boolean>,verificarVazamento:(s:string)=>Promise<EstadoSenha>=senhaNaoVazada) {
  if(req.method==="OPTIONS") return new Response(null,{status:204,headers});
  if(req.method!=="POST") return json({ok:false,error:"Use POST."},405);
  try {
    // Limita corpo mesmo quando Content-Length não existe.
    const reader=req.body?.getReader(); if(!reader) return invalido();
    const chunks:Uint8Array[]=[]; let tamanho=0;
    for(;;){const {value,done}=await reader.read(); if(done)break;
      tamanho+=value.byteLength; if(tamanho>4096){await reader.cancel();return invalido();}chunks.push(value);}
    const bytes=new Uint8Array(tamanho); let offset=0; for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
    let b:any; try{b=JSON.parse(new TextDecoder().decode(bytes));}catch{return invalido();}
    if(!b || typeof b!=="object" || Array.isArray(b) || !["verificar","ativar","recuperar","trocar_existente","validar_nova"].includes(b.acao)
      || typeof b.email!=="string" || b.email.length>254 || typeof b.codigo!=="string") return invalido();
    const voluntaria=b.acao==="validar_nova";
    const existente=b.acao==="trocar_existente"||voluntaria;
    const primeiro=b.acao==="verificar"||b.acao==="ativar";
    const codigo=primeiro||existente?b.codigo:b.codigo.replace(/[\s-]/g,"").toUpperCase();
    if(codigo.length<6 || new TextEncoder().encode(codigo).length>72) return invalido();
    const alterar=b.acao!=="verificar";
    if(alterar && (!senhaValida(b.nova,codigo) || b.nova!==b.confirmacao))
      return json({ok:false,error:"Escolha uma senha diferente do código, de 10 a 72 bytes, com letras e números ou símbolos, e confirme igual."},400);
    const checagem=async()=>{
      const v=await verificarVazamento(b.nova);
      return v==="ok"?null:v==="vazada"?json({ok:false,error:"Essa senha já apareceu em vazamentos. Escolha outra."},400):
        json({ok:false,error:"Não foi possível verificar a segurança da senha agora. Tente novamente em instantes."},503);
    };
    let data:any,error:any;
    if(existente){
      const token=(req.headers.get("Authorization")||"").replace(/^Bearer\s+/i,"");
      if(!token)return invalido();
      const sessao=await admin.auth.getUser(token);
      const u=sessao.data?.user;
      if(sessao.error||!u?.email||!(await provarSenha(u.email,codigo,u.id)))return invalido();
      const vazamento=await checagem();if(vazamento)return vazamento;
      if(voluntaria)return json({ok:true});
      ({data,error}=await admin.rpc("motora_reivindicar_troca_existente",{p_driver:u.id}));
    }else{
      const parametros={p_email:b.email.trim().toLowerCase(),p_tipo:primeiro?"primeiro":"recuperacao",p_codigo:codigo};
      ({data,error}=await admin.rpc("motora_validar_temporario",{...parametros,p_consumir:false}));
      if(error)return falha();
      if(data?.ok!==true)return invalido();
      if(!alterar)return json({ok:true});
      // Consulta antes de consumir: erro de rede ou senha vazada mantém a credencial disponível.
      const vazamento=await checagem();if(vazamento)return vazamento;
      ({data,error}=await admin.rpc("motora_validar_temporario",{...parametros,p_consumir:true}));
    }
    if(error) return falha();
    if(!data) return invalido();
    if(!data.driver_id || !data.claim) return falha();
    // Consumida antes da chamada de Auth; uma tentativa não pode ser reutilizada.
    let ok=false;
    try { const r=await admin.auth.admin.updateUserById(data.driver_id,{password:b.nova}); ok=!r.error && r.data?.user?.id===data.driver_id; }
    catch {/* Um resultado de rede incerto também não reabre a credencial. */}
    try { const r=await admin.rpc("motora_finalizar_temporario",{p_driver:data.driver_id,p_claim:data.claim,p_sucesso:ok}); if(r.error||r.data!==true)return falha(); }
    catch {return falha();}
    return ok?json({ok:true}):falha();
  } catch {return falha();}
}
const chaves=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}");
const admin=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||chaves.default||Object.values(chaves)[0] as string,{auth:{persistSession:false,autoRefreshToken:false}});
async function provarSenha(email:string,senha:string,id:string){
  // Cliente independente com chave pública. A sessão de prova nunca é devolvida ao motorista.
  const publica=Deno.env.get("SUPABASE_ANON_KEY")||JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")||"{}").default;
  if(!publica)return false;
  const cliente=createClient(Deno.env.get("SUPABASE_URL")!,publica,{auth:{persistSession:false,autoRefreshToken:false}});
  const r=await cliente.auth.signInWithPassword({email,password:senha});
  if(r.error||r.data?.user?.id!==id)return false;
  try {await cliente.auth.signOut({scope:"local"});}catch{/* Sessão apenas em memória. */}
  return true;
}
Deno.serve(protegerOrigem(origensMotora(Deno.env.get("ACESSO_ORIGENS")||""), req=>atender(req,admin,provarSenha)));
