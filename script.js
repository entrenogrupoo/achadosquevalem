'use strict';
const cfg=window.OLHAI_CONFIG||{};
const pixelId=String(cfg.metaPixelId||'').trim();
if(/^\d+$/.test(pixelId)){
 (function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=true;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)})(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
 fbq('init',pixelId);fbq('track','PageView');
}
let groupUrl=null;
try{const u=new URL(cfg.groupUrl);if(u.protocol==='https:'&&u.hostname==='chat.whatsapp.com')groupUrl=u.href}catch{}
document.querySelectorAll('[data-group]').forEach(a=>{
 if(groupUrl)a.href=groupUrl;
 a.addEventListener('click',e=>{
  if(!groupUrl){e.preventDefault();alert('O link do grupo está indisponível no momento.');return;}
  if(typeof fbq==='function'){
   fbq('track','Lead',{content_name:'Achados Que Valem',source:'botao_grupo'});
   fbq('trackCustom','CliqueGrupoWhatsApp',{source:'botao',destination:'WhatsApp',content_name:'Achados Que Valem'});
  }
 });
});
const policies={terms:['Termos de uso','O Achados Que Valem compartilha ofertas e links de lojas terceirizadas. Preços, descontos, frete, estoque e cupons podem mudar. Confira os valores e condições no aplicativo da loja antes de comprar. A participação no grupo é gratuita e alguns links podem gerar comissão de afiliado.'],privacy:['Privacidade','Esta página não solicita cadastro. O Meta Pixel é usado para medir visualizações e cliques no botão do WhatsApp. Um clique não confirma entrada no grupo. Ao abrir o WhatsApp, aplicam-se também as políticas desse serviço.']};
const policyDialog=document.getElementById('policy-dialog');
document.querySelectorAll('[data-policy]').forEach(b=>b.addEventListener('click',()=>{const [title,body]=policies[b.dataset.policy];document.getElementById('policy-title').textContent=title;document.getElementById('policy-text').textContent=body;policyDialog.showModal()}));
document.getElementById('close-policy').addEventListener('click',()=>policyDialog.close());

const pct=95+Math.floor(Math.random()*3);document.getElementById('capacity-percent').textContent=pct+'%';document.getElementById('capacity-left').textContent=100-pct;document.getElementById('capacity-fill').style.width=pct+'%';document.querySelector('.capacity-track').setAttribute('aria-valuenow',pct);
const names=['Letícia','Ana','Maria','Juliana','Andressa','Mariana','Patrícia','Clarice','Josefa','Mirian','Madalena','Ulli'];const toast=document.getElementById('toast');let i=0,stop=false;function notify(){if(stop||i>=names.length)return;document.getElementById('person').textContent=names[i++];toast.hidden=false;setTimeout(()=>{toast.hidden=true;setTimeout(notify,10000)},4500)}document.getElementById('dismiss').onclick=()=>{stop=true;toast.hidden=true};if(new Date() < new Date('2026-12-07T00:00:00-03:00'))setTimeout(notify,6500);
