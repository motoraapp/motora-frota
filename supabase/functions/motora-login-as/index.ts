import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2.45.4";
import { origensMotora, protegerOrigem } from "../_shared/origens.ts";
const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type",
 "Access-Control-Allow-Methods":"POST, OPTIONS","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json=(b:object,status=200)=>Response.json(b,{status,headers});
export async function atender(req:Request,admin:SupabaseClient){
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(req.method!=="POST")return json({error:"Use POST"},405);
 try{
  const token=(req.headers.get("Authorization")||"").replace(/^Bearer\s+/i,"");
  if(!token)return json({error:"faça login"},401);
  const{data:u,error:e}=await admin.auth.getUser(token);
  if(e||!u?.user)return json({error:"faça login"},401);
  const{data:me,error:em}=await admin.from("profiles").select("role,deleted_at").eq("id",u.user.id).maybeSingle();
  if(em||me?.role!=="master"||me.deleted_at)return json({error:"apenas o master"},403);
  const body=await req.json().catch(()=>null);
  const driverId=typeof body?.driver_id==="string"?body.driver_id:"";
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(driverId))return json({error:"motorista não encontrado"},404);
  const{data:d,error:ed}=await admin.from("profiles").select("id,role,name,deleted_at").eq("id",driverId).maybeSingle();
  if(ed||!d||d.role!=="driver"||d.deleted_at)return json({error:"motorista não encontrado"},404);
  const{data:pendente,error:ep}=await admin.rpc("motora_primeiro_pendente",{p_driver:d.id});
  if(ep||typeof pendente!=="boolean")return json({error:"não foi possível conferir o primeiro acesso"},503);
  if(pendente)return json({error:"O motorista precisa criar a própria senha primeiro."},403);
  const{data:au,error:e1}=await admin.auth.admin.getUserById(d.id);
  if(e1||!au?.user?.email)return json({error:"conta do motorista sem login"},404);
  const{data:link,error:e2}=await admin.auth.admin.generateLink({type:"magiclink",email:au.user.email});
  if(e2||!link?.properties?.hashed_token)return json({error:"não foi possível entrar na conta"},500);
  return json({token_hash:link.properties.hashed_token,name:d.name});
 }catch{return json({error:"não foi possível entrar na conta"},500);}
}
const chaves=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}");
const admin=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||chaves.default||Object.values(chaves)[0] as string,{auth:{persistSession:false,autoRefreshToken:false}});
Deno.serve(protegerOrigem(origensMotora(Deno.env.get("LOGIN_AS_ORIGENS")||""), req=>atender(req,admin)));
