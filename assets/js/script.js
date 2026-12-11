"use strict";const menu=document.querySelector(".menu"),nav=document.querySelector("#nav");if(menu&&nav){menu.hidden=false;menu.closest(".header").classList.add("js-nav");const close=()=>{menu.setAttribute("aria-expanded","false");nav.classList.remove("open")};menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));nav.classList.toggle("open",open)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{close();if(matchMedia("(max-width:800px)").matches){const target=document.getElementById(a.hash.slice(1));if(target){target.tabIndex=-1;target.focus({preventScroll:true})}}}));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){close();menu.focus()}})}
/* Read-only showcase; no iframe, credentials, or backend. */
const showcase=document.querySelector("#showcase-dialog");
if(showcase&&typeof showcase.showModal==="function"){
 const records={"vertice-engenharia":{"name":"Vértice Engenharia","desktop":{"width":1280,"height":4065},"mobile":{"width":390,"height":4286}},"dr-gomes":{"name":"Dr. Gomes","desktop":{"width":1280,"height":5851},"mobile":{"width":390,"height":5985}},"brasa-burger":{"name":"BRASA BURGER","desktop":{"width":1280,"height":2010},"mobile":{"width":390,"height":1976}},"forno-da-vila":{"name":"Forno da Vila","desktop":{"width":1280,"height":4125},"mobile":{"width":390,"height":5357}}};
 const image=showcase.querySelector("#showcase-image"),region=showcase.querySelector(".large-scroll"),buttons=[...showcase.querySelectorAll("[data-device]")];
 const stageFrame=showcase.querySelector(".large-stage"),bag=showcase.querySelector(".modal-bag"),bagImage=showcase.querySelector("#showcase-bag");
 let active=null,trigger=null,device="desktop",toContact=false;
 function render(next){device=next;const dims=records[active][next];region.dataset.device=next;image.width=dims.width;image.height=dims.height;image.alt="Captura da página "+records[active].name+" em "+(next==="desktop"?"desktop":"celular")+", sem ações funcionais";image.src="images/vitrine/"+active+"-"+next+".jpg?v="+(active==="forno-da-vila"?5:3);stageFrame.dataset.device=next;bag.hidden=active!=="brasa-burger"&&active!=="forno-da-vila";if(!bag.hidden){bagImage.width=next==="mobile"?390:1265;bagImage.height=active==="forno-da-vila"?73:next==="mobile"?70:74;bagImage.src="images/vitrine/"+active+"-"+next+"-sacola.png?v=3";}else bagImage.removeAttribute("src");region.scrollTop=0;buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.device===next)));}
 document.querySelectorAll("[data-project]").forEach(a=>a.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!Object.hasOwn(records,a.dataset.project))return;e.preventDefault();active=a.dataset.project;trigger=a;toContact=false;showcase.querySelector("#showcase-title").textContent=records[active].name;render(matchMedia("(max-width:600px)").matches?"mobile":"desktop");showcase.showModal();document.body.classList.add("showcase-active");showcase.querySelector(".showcase-close").focus();}));
 buttons.forEach(b=>b.addEventListener("click",()=>render(b.dataset.device)));
 showcase.querySelector(".showcase-close").addEventListener("click",()=>showcase.close());
 showcase.querySelector(".showcase-contact").addEventListener("click",e=>{e.preventDefault();toContact=true;showcase.close();});
 showcase.addEventListener("close",()=>{document.body.classList.remove("showcase-active");if(toContact){const contact=document.getElementById("contato");contact.tabIndex=-1;contact.focus({preventScroll:true});contact.scrollIntoView({block:"start"});}else trigger?.focus();});
}
const compactShowcase=matchMedia("(max-width:600px)");
function syncShowcasePreviews(){
 const compact=compactShowcase.matches;
 document.querySelectorAll(".showcase-card .mini-scroll").forEach(preview=>{
  if(compact){preview.scrollTop=0;preview.removeAttribute("tabindex");}
  else preview.setAttribute("tabindex","0");
 });
}
compactShowcase.addEventListener("change",syncShowcasePreviews);
syncShowcasePreviews();
