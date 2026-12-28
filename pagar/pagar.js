'use strict';
const $=id=>document.getElementById(id),fmt=c=>(c/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}),money=c=>'R$ '+fmt(c)
const amount=$('value'), buttons=[...document.querySelectorAll('[data-cents]')]
let balance=0, ativo='', busy=false, editando=false, encerrado=false, timer, copyTimer, restanteAntes=0
let link=location.hash.slice(1)
history.replaceState(null,'',location.pathname)
function cents(){
 let s=amount.value.trim().replace(/^R\$\s*/,'')
 if(/^\d{1,3}(\.\d{3})+(,\d{0,2})?$/.test(s))s=s.replaceAll('.','')
 if(!/^\d+([.,]\d{0,2})?$/.test(s))return NaN
 let [int,frac='']=s.split(/[.,]/)
 return Number(int)*100+Number(frac.padEnd(2,'0'))
}
function update(){
 let n=cents(),empty=!amount.value.trim(),msg=empty?'':!Number.isFinite(n)?'Digite um valor como 350,50.':n<100&&n!==balance?'O valor mínimo é R$ 1,00.':n>balance?'O saldo disponível é '+money(balance)+'.':''
 $('error').textContent=msg;$('error').hidden=!msg;amount.setAttribute('aria-invalid',String(!!msg))
 $('generate').disabled=!!msg||empty
 $('payNow').textContent=msg?'—':money(empty?0:n)
 $('after').textContent=msg?'—':money(balance-(empty?0:n))
 buttons.forEach(b=>{let v=Number(b.dataset.cents);b.hidden=v>=balance;b.setAttribute('aria-pressed',String(n===(v||balance)))})
}

function limparPix(){
 ativo='';$('code').value='';$('image').width=1;$('qrview').hidden=true
 clearTimeout(copyTimer);$('copied').textContent='Copiar Pix'
}
function aviso(final){
 limparPix()
 $('panel').hidden=true
 $('notice').hidden=false
 $('retry').hidden=final
 $('noticeTitle').textContent=final?'Link indisponível':'Não foi possível consultar o saldo'
 $('reason').textContent=final?'O acesso termina na quitação ou no vencimento. Para consultar uma cobrança em atraso, abra o Motora.':'Verifique sua conexão e tente novamente.'
 if(final){
   encerrado=true;link='';clearTimeout(timer)
   $('panel').replaceChildren()
 }
}
function mostrarPix(d){
 if(ativo!==d.codigo){
   limparPix()
   const qr=qrcode(0,'M')
   qr.addData(d.codigo);qr.make()
   const c=$('image'),n=qr.getModuleCount(),u=8
   c.width=c.height=(n+8)*u
   const ctx=c.getContext('2d')
   ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height)
   ctx.fillStyle='#081922'
   for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*u,(y+4)*u,u,u)
   ativo=d.codigo;$('code').value=ativo
 }
 $('qrTitle').textContent=d.centavos<balance?'Pix parcial pronto':d.saldo<d.total?'Pix do saldo restante':'Pix do saldo total'
 $('qrAmount').textContent=money(d.centavos)
 $('pending').textContent='Após pagar, restará '+money(balance-d.centavos)
 $('qrview').hidden=false
}
const endpoint='https://epswrtcwszhbapaxdpzz.supabase.co/functions/v1/motora-link'
async function mostrarPerfil(nome){
 const avatar=$('avatar')
 if(avatar.dataset.iniciado)return
 avatar.textContent=nome[0].toUpperCase()
 avatar.dataset.iniciado='1'
 try{
   const resp=await fetch(endpoint,{
     method:'POST',mode:'cors',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',
     headers:{'Content-Type':'application/json'},body:JSON.stringify({link,foto:true}),signal:AbortSignal.timeout(10000)
   })
   if(!resp.ok||resp.headers.get('Content-Type')!=='image/jpeg'||encerrado)return
   const leitor=new FileReader()
   leitor.onload=()=>{
     if(encerrado)return
     const img=new Image()
     img.alt=''
     img.onload=()=>{if(!encerrado)avatar.replaceChildren(img)}
     img.src=leitor.result
   }
   leitor.readAsDataURL(await resp.blob())
 }catch{ /* A inicial continua visível se a foto falhar. */ }
}
function render(d,gerado){
 const mudou=restanteAntes>0 && restanteAntes!==d.saldo
 balance=d.saldo;restanteAntes=balance
 if(mudou || gerado){editando=false;amount.value=''}
 const data=new Date(d.vencimento)
 const zona={timeZone:'America/Sao_Paulo'}
 const dia=data.toLocaleDateString('pt-BR',{...zona,day:'2-digit',month:'2-digit'})
 const hora=data.toLocaleTimeString('pt-BR',{...zona,hour:'2-digit',minute:'2-digit'})
 $('due').textContent='Vence em '+dia
 $('prazo').textContent='Válido até '+dia+' às '+hora+' (Brasília)'
 $('nome').textContent=d.nome||'Motorista'
 mostrarPerfil($('nome').textContent)
 $('modelo').textContent=(d.modelo||'')+(d.placa?' • Final '+d.placa:'')
 $('paid').textContent=money(d.total-balance);$('balance').textContent=money(balance);$('total').textContent=money(d.total)
 const m=(d.modelo||'').toUpperCase().replace(/[^A-Z0-9]/g,'')
 const foto=m.includes('PALIO')&&!/WEEK|FIRE|SPORTING/.test(m)?'palio.png':/HB20S(?!ENSE|PORT)/.test(m)?'hb20s.png':
   m.includes('DOLPHIN')&&!/MINI|PLUS/.test(m)?'dolphin.webp':''
 const car=$('car')
 car.hidden=!foto
 if(foto){car.className='car '+foto.split('.')[0];car.src='../frota/'+foto}
 $('second').hidden=d.saldo===d.total || d.aguardando
 $('change').hidden=d.saldo<d.total
 $('warning').hidden=!d.aguardando
 $('warning').textContent=d.aguardando?'Pagamento em análise. Aguarde a confirmação antes de pagar de novo.':''
 $('notice').hidden=true;$('panel').hidden=false
 if(d.aguardando){limparPix();$('form').hidden=true;return}
 if(d.codigo&&!editando){
   $('form').hidden=true;mostrarPix(d)
   if(gerado||mudou)$('payment').scrollIntoView({block:'start'})
 }else{
   limparPix();$('form').hidden=false
   if(d.saldo<d.total){
     amount.value=fmt(balance);amount.readOnly=true
     document.querySelector('.choices').hidden=true
     document.querySelector('label[for=value]').textContent='Saldo restante'
   }else{
     amount.readOnly=false;document.querySelector('.choices').hidden=false
     document.querySelector('label[for=value]').textContent='Quanto quer pagar agora?'
   }
   update()
 }
}
const erros={
 valor:'Confira o valor solicitado e o saldo atual.',
 autorizacao:'Para solicitar outro pagamento parcial, entre no aplicativo Motora.',
 limite:'Você já gerou o máximo de códigos por este link. Para gerar outro, entre no aplicativo Motora.',
 aguarde:'Aguarde um pouco para gerar outro Pix.',
 processando:'Há um pagamento ou outro Pix em processamento. Aguarde um minuto e atualize o saldo.',
 atualizar:'O saldo mudou. Atualize a página pelo botão Atualizar saldo.'
}
async function consultar(centavos=null,copiar=false){
 if(busy||encerrado||document.hidden)return
 if(!/^[a-f0-9]{64}$/.test(link))return aviso(true)
 busy=true
 const inicio=performance.now(), anterior=ativo
 $('generate').disabled=true;$('copy').disabled=true
 try{
   const resp=await fetch(endpoint,{
     method:'POST',mode:'cors',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',
     headers:{'Content-Type':'application/json'},body:JSON.stringify({link,centavos}),signal:AbortSignal.timeout(centavos===null?26000:80000)
   })
   if(encerrado)return
   if(resp.status===410)return aviso(true)
   const d=await resp.json()
   if(!resp.ok){
     if(erros[d.erro]){
       $('warning').hidden=false
       $('warning').textContent=d.erro==='aguarde'&&d.segundos>0?(d.segundos>90?'O banco está instável. Tente mais tarde ou use o aplicativo Motora.':'Aguarde '+Math.ceil(d.segundos)+' segundos e toque em Gerar Pix de novo.'):erros[d.erro]
       return
     }
     throw Error('indisponível')
   }
   const prazo=Date.parse(d.vencimento)-d.agora-(performance.now()-inicio)
   if(!(prazo>0)||!(d.saldo>0))return aviso(true)
   clearTimeout(timer);timer=setTimeout(()=>aviso(true),Math.min(prazo,2147483000))
   if(document.hidden)return
   render(d,centavos!==null)
   if(copiar&&ativo&&anterior===ativo){
     let ok=false
     try{await navigator.clipboard.writeText(ativo);ok=true}
     catch{if(encerrado)return;$('code').focus();$('code').select();ok=document.execCommand('copy')}
     if(encerrado)return
     $('copied').textContent=ok?'Pix copiado!':'Selecione e copie o código acima'
     clearTimeout(copyTimer);copyTimer=setTimeout(()=>$('copied').textContent='Copiar Pix',3000)
   }
 }catch{if(!encerrado)aviso(false)}
 finally{
   busy=false
   if(!encerrado){$('copy').disabled=false;update()}
 }
}
amount.oninput=update
amount.onblur=()=>{if(!$('generate').disabled)amount.value=fmt(cents())}
buttons.forEach(b=>b.onclick=()=>{amount.value=fmt(Number(b.dataset.cents)||balance);update()})
$('form').onsubmit=e=>{e.preventDefault();update();if(!$('generate').disabled)consultar(cents())}
$('copy').onclick=()=>consultar(null,true)
$('change').onclick=()=>{if(busy)return;editando=true;limparPix();$('form').hidden=false;amount.value='';update();amount.focus()}
$('refresh').onclick=$('retry').onclick=()=>consultar()
function ocultar(){
 if(encerrado)return
 $('panel').hidden=true;limparPix()
 $('notice').hidden=false;$('noticeTitle').textContent='Consultando a cobrança…';$('reason').textContent='';$('retry').hidden=true
}
window.addEventListener('pagehide',ocultar)
window.addEventListener('pageshow',e=>{if(e.persisted)consultar()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)ocultar();else consultar()})
const poll=setInterval(()=>{if(encerrado)clearInterval(poll);else consultar()},15000)
consultar()
