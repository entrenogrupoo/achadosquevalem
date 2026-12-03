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
for(let k=0;k<2;k++) for(const slide of slides){const clone=slide.cloneNode(true);clone.setAttribute('aria-hidden','true');track.append(clone);}
let x=0, cycle=0, last=0, dragging=false, pointer=null, startX=0, startOffset=0, resumeAt=0;
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wrap=n=>((n%cycle)+cycle)%cycle;
function paint(){if(!cycle)return;x=wrap(x);track.style.transform=`translate3d(${-x}px,0,0)`;const step=cycle/slides.length;count.textContent=`${Math.floor(x/step)%slides.length+1} / ${slides.length}`;}
function measure(){const old=cycle;cycle=track.children[slides.length].offsetLeft-track.children[0].offsetLeft;if(old&&cycle)x=x/old*cycle;paint();}
new ResizeObserver(measure).observe(viewport);measure();
function frame(t){const dt=last?Math.min(t-last,50):0;last=t;if(!paused&&!dragging&&t>=resumeAt){x+=dt*0.0275;paint();}requestAnimationFrame(frame);}
function syncPause(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Reproduzir carrossel':'Pausar carrossel');}
function move(dir){if(!cycle)return;x+=dir*cycle/slides.length;paint();resumeAt=performance.now()+1800;}
document.getElementById('prev-offer').onclick=()=>move(-1);document.getElementById('next-offer').onclick=()=>move(1);pause.onclick=()=>{paused=!paused;syncPause();};
viewport.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;dragging=true;pointer=e.pointerId;startX=e.clientX;startOffset=x;viewport.setPointerCapture(pointer);viewport.classList.add('dragging');});
viewport.addEventListener('pointermove',e=>{if(dragging&&e.pointerId===pointer){x=startOffset+startX-e.clientX;paint();}});
function end(e){if(e.pointerId!==pointer)return;dragging=false;pointer=null;viewport.classList.remove('dragging');resumeAt=performance.now()+1200;}
for(const event of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(event,end);
viewport.addEventListener('dragstart',e=>e.preventDefault());viewport.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}});
syncPause();requestAnimationFrame(frame);
