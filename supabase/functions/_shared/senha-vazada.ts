// Pwned Passwords: consulta k-anonimato. Envia ao serviço somente 5 caracteres do SHA-1,
// com padding; senha, hash completo, sufixo e resultado nunca são registrados.
export type EstadoSenha = "ok"|"vazada"|"indisponivel";
export async function senhaNaoVazada(senha:string, buscar:typeof fetch=fetch):Promise<EstadoSenha> {
  try {
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-1",new TextEncoder().encode(senha))),x=>x.toString(16).padStart(2,"0")).join("").toUpperCase();
    const res=await buscar("https://api.pwnedpasswords.com/range/"+hash.slice(0,5),{headers:{"Add-Padding":"true"},signal:AbortSignal.timeout(5000),redirect:"error",cache:"no-store"});
    if(!res.ok||!res.body)return "indisponivel";
    const reader=res.body.getReader();const partes:Uint8Array[]=[];let tamanho=0;
    for(;;){const {value,done}=await reader.read();if(done)break;tamanho+=value.byteLength;
      if(tamanho>512000){await reader.cancel();return "indisponivel";}partes.push(value);}
    const bytes=new Uint8Array(tamanho);let offset=0;for(const p of partes){bytes.set(p,offset);offset+=p.byteLength;}
    const linhas=new TextDecoder().decode(bytes).trim().split(/\r?\n/);
    if(!linhas.length||linhas.some(l=>! /^[0-9A-F]{35}:[0-9]+$/.test(l)))return "indisponivel";
    return linhas.some(l=>l.slice(0,35)===hash.slice(5)&&Number(l.slice(36))>0)?"vazada":"ok";
  }catch{return "indisponivel";}
}
