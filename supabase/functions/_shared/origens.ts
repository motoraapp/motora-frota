const origemMotora = "https://motoraapp.github.io";
export function origensMotora(ambiente = "") {
  return new Set([origemMotora, ...ambiente.split(",").map(s => s.trim()).filter(s => {
    try { const u = new URL(s); return u.protocol === "https:" && u.origin === s; }
    catch { return false; }
  })]);
}
export function protegerOrigem(origens:Set<string>, atender:(req:Request)=>Response|Promise<Response>) {
  return async (req:Request) => {
    const o=req.headers.get("origin");
    if(o!==null&&!origens.has(o))return new Response(null,{status:403,headers:{"Cache-Control":"no-store","Vary":"Origin","X-Content-Type-Options":"nosniff"}});
    const res=await atender(req);
    res.headers.delete("Access-Control-Allow-Origin");res.headers.append("Vary","Origin");
    if(o!==null)res.headers.set("Access-Control-Allow-Origin",o);
    res.headers.set("Cache-Control","no-store");res.headers.set("X-Content-Type-Options","nosniff");
    return res;
  };
}
