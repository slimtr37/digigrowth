(()=>{"use strict";
const root=document.documentElement;
const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduce&&"IntersectionObserver"in window){
 root.classList.add("dgx-motion-ready");
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("is-in");revealObserver.unobserve(entry.target);}
 }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
 document.querySelectorAll(".dgx-reveal").forEach(el=>revealObserver.observe(el));
}
const tabs=[...document.querySelectorAll(".dgx-tab[role=tab]")];
function activateTab(index,focus=false){
 tabs.forEach((tab,i)=>{
  const selected=i===index;
  tab.setAttribute("aria-selected",String(selected));
  tab.tabIndex=selected?0:-1;
  const panel=document.getElementById(tab.getAttribute("aria-controls"));
  if(panel)panel.hidden=!selected;
 });
 if(focus&&tabs[index])tabs[index].focus();
}
tabs.forEach((tab,index)=>{
 tab.addEventListener("click",()=>activateTab(index));
 tab.addEventListener("keydown",event=>{
  let next=index;const rtl=document.documentElement.dir==="rtl";
  if(event.key==="ArrowDown"||event.key==="ArrowRight")next=(index+(rtl&&event.key==="ArrowRight"?-1:1)+tabs.length)%tabs.length;
  else if(event.key==="ArrowUp"||event.key==="ArrowLeft")next=(index+(rtl&&event.key==="ArrowLeft"?1:-1)+tabs.length)%tabs.length;
  else if(event.key==="Home")next=0;
  else if(event.key==="End")next=tabs.length-1;
  else return;
  event.preventDefault();activateTab(next,true);
 });
});
const menu=document.querySelector(".dgx-menu"),nav=document.querySelector(".dgx-nav-links");
if(menu&&nav){
 menu.addEventListener("click",()=>{
  const open=menu.getAttribute("aria-expanded")!=="true";
  menu.setAttribute("aria-expanded",String(open));
  nav.classList.toggle("is-open",open);
 });
 nav.addEventListener("click",event=>{
  if(event.target.closest("a")){menu.setAttribute("aria-expanded","false");nav.classList.remove("is-open");}
 });
}
})();