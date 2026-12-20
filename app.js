(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* curtain failsafe */
setTimeout(function(){var c=document.getElementById("curtain");if(c)c.style.display="none";},2600);
/* header + menu */
var header=document.querySelector("header"),menu=document.getElementById("menu");
function onScroll(){if(header)header.classList.toggle("scrolled",window.scrollY>40);}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
document.querySelectorAll("[data-menu]").forEach(function(b){b.addEventListener("click",function(){menu.classList.add("open");});});
var mc=document.getElementById("menuClose");
if(mc)mc.addEventListener("click",function(){menu.classList.remove("open");});
document.addEventListener("keydown",function(e){if(e.key==="Escape")menu.classList.remove("open");});
/* hero slideshow */
var slides=document.querySelectorAll(".slide"),segs=document.querySelectorAll(".segs i"),counter=document.querySelector(".counter");
if(slides.length){
  var cur=0;
  function show(i){
    slides.forEach(function(s,k){s.classList.toggle("on",k===i);});
    segs.forEach(function(s,k){s.classList.remove("run");if(k<i)s.querySelector("b").style.transform="scaleX(1)";else s.querySelector("b").style.transform="";});
    void segs[i].offsetWidth;segs[i].classList.add("run");
    if(counter)counter.textContent=("0"+(i+1))+" / 0"+slides.length;
  }
  show(0);
  if(!reduced)setInterval(function(){cur=(cur+1)%slides.length;show(cur);},4000);
}
/* cursor-chasing preview (signature) */
var preview=document.getElementById("preview"),rows=document.querySelectorAll(".row[data-pv]");
if(preview&&rows.length&&window.matchMedia("(pointer:fine)").matches){
  var tx=0,ty=0,px=0,py=0,rot=-5,active=false;
  document.addEventListener("mousemove",function(e){tx=e.clientX;ty=e.clientY;});
  (function loop(){
    px+=(tx-px)*0.11;py+=(ty-py)*0.11;
    var targetRot=-5+Math.max(-7,Math.min(7,(tx-px)*0.06));
    rot+=(targetRot-rot)*0.08;
    preview.style.left=(px+34)+"px";preview.style.top=(py-170)+"px";
    preview.style.transform="rotate("+rot+"deg) scale("+(active?1:0.92)+")";
    requestAnimationFrame(loop);
  })();
  rows.forEach(function(r){
    r.addEventListener("mouseenter",function(){
      active=true;preview.style.opacity="1";
      preview.querySelector(".script").textContent=r.dataset.pv;
      preview.querySelector(".caps").textContent=r.dataset.pv2||"";
      preview.querySelector("small").textContent=r.dataset.pv3||"";
    });
    r.addEventListener("mouseleave",function(){active=false;preview.style.opacity="0";});
  });
}
/* GSAP + Lenis */
if(window.gsap&&!reduced){
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){
    var lenis=new Lenis({lerp:0.09,smoothWheel:true});
    lenis.on("scroll",ScrollTrigger.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000);});
    gsap.ticker.lagSmoothing(0);
  }
  document.querySelectorAll(".reveal").forEach(function(el){
    gsap.to(el,{opacity:1,y:0,duration:0.95,ease:"power3.out",
      scrollTrigger:{trigger:el,start:"top 88%"}});
  });
  document.querySelectorAll(".row").forEach(function(el,i){
    gsap.fromTo(el,{opacity:0,y:36},{opacity:1,y:0,duration:0.8,delay:(i%6)*0.05,ease:"power3.out",
      scrollTrigger:{trigger:el,start:"top 92%"}});
  });
  document.querySelectorAll(".tile").forEach(function(el,i){
    gsap.fromTo(el,{opacity:0},{opacity:1,duration:0.9,delay:(i%3)*0.12,ease:"power2.out",
      scrollTrigger:{trigger:el,start:"top 94%"}});
  });
  /* pinned horizontal studio panels */
  var track=document.querySelector(".htrack");
  if(track){
    var dist=function(){return Math.max(0,track.scrollWidth-window.innerWidth);};
    gsap.to(track,{x:function(){return -dist();},ease:"none",
      scrollTrigger:{trigger:".hwrap",start:"top top",end:function(){return "+="+dist();},
        scrub:1,pin:true,anticipatePin:1,invalidateOnRefresh:true}});
  }
  /* hero arch parallax */
  var arch=document.querySelector(".hero-arch");
  if(arch)gsap.to(arch,{y:-46,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
}else{
  document.body.classList.add("no-anim");
}
})();
