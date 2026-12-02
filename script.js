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
const viewport=document.querySelector('.offer-viewport');
const track=document.querySelector('.offer-track');
const slides=[...track.children];
const count=document.getElementById('offer-count');
const pause=document.getElementById('pause-offer');
let index=0, paused=matchMedia('(prefers-reduced-motion: reduce)').matches, timer;
function go(i){index=(i+slides.length)%slides.length;viewport.scrollTo({left:slides[index].offsetLeft-track.offsetLeft,behavior:paused?'auto':'smooth'});count.textContent=`${index+1} / ${slides.length}`;}
function restart(){clearInterval(timer);if(!paused)timer=setInterval(()=>go(index+1),4200);}
function syncPause(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Reproduzir carrossel':'Pausar carrossel');restart();}
document.getElementById('prev-offer').onclick=()=>{go(index-1);restart()};document.getElementById('next-offer').onclick=()=>{go(index+1);restart()};pause.onclick=()=>{paused=!paused;syncPause()};
viewport.addEventListener('touchstart',()=>clearInterval(timer),{passive:true});viewport.addEventListener('touchend',restart,{passive:true});let settle;viewport.addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(()=>{index=slides.reduce((best,s,i)=>Math.abs(s.offsetLeft-track.offsetLeft-viewport.scrollLeft)<Math.abs(slides[best].offsetLeft-track.offsetLeft-viewport.scrollLeft)?i:best,0);count.textContent=`${index+1} / ${slides.length}`},150)},{passive:true});syncPause();
