var WA="77088011414",S=SND;
window.ambient=function(A,out){/* deep lounge: slow pad + soft kick */
 [98,123.5,146.8,185].forEach(function(f,i){var o=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain(),lp=A.createBiquadFilter();o.type="sawtooth";o.frequency.value=f;lp.type="lowpass";lp.frequency.value=500;g.gain.value=.01;l.frequency.value=.05+i*.02;lg.gain.value=.008;l.connect(lg);lg.connect(g.gain);o.connect(lp);lp.connect(g);g.connect(out);o.start();l.start()});
 setInterval(function(){if(!S.on)return;var t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(40,t+.2);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g);g.connect(out);o.start(t);o.stop(t+.4)},545)};
/* smoke: particles that drift up; pointer clears a hole */
var cv=$("#smoke"),cx=cv.getContext("2d"),W,H,P=[],px=-999,py=-999;function rs(){W=cv.width=innerWidth/2;H=cv.height=innerHeight/2}rs();addEventListener("resize",rs);
for(var i=0;i<90;i++)P.push({x:Math.random()*innerWidth/2,y:Math.random()*innerHeight/2,r:30+Math.random()*60,vx:(Math.random()-.5)*.2,vy:-.1-Math.random()*.3,a:Math.random()*.12+.04});
addEventListener("pointermove",function(e){px=e.clientX/2;py=e.clientY/2});addEventListener("touchmove",function(e){px=e.touches[0].clientX/2;py=e.touches[0].clientY/2},{passive:true});
var hero=$(".hero");
(function d(){cx.clearRect(0,0,W,H);var inHero=hero.getBoundingClientRect().bottom>0,k=inHero?1:.35;P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;var dx=p.x-px,dy=p.y-py,dd=Math.hypot(dx,dy);if(dd<80){p.vx+=dx/dd*.25;p.vy+=dy/dd*.25;if(S.on&&Math.random()<.004)S.noise(.4,"bandpass",800,.02,.5)}p.vx*=.97;p.vy=p.vy*.97-.004;
 if(p.y<-p.r)p.y=H+p.r;if(p.x<-p.r)p.x=W+p.r;if(p.x>W+p.r)p.x=-p.r;var g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,"rgba(120,170,255,"+(p.a*k)+")");g.addColorStop(1,"rgba(40,80,200,0)");cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()});requestAnimationFrame(d)})();
$$("#why button").forEach(function(b){b.onclick=function(){$$("#why button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");S.tone(660,.08,"sine",.05)}});$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хочу забронировать в TOOMAN NEO 💙","Что: "+$("#why .on").dataset.v,"Дата: "+($("#d").value||"—")+", "+$("#t").value,"Гостей: "+$("#n").value]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
