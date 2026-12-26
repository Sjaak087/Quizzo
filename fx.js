// Geluidjes (alleen op het hostscherm) en confetti. Staat los van de spellogica.
(()=>{
const app=document.getElementById("app");let ctx,muted=false,timer;
const unlock=()=>{try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume()}catch{}};
addEventListener("pointerdown",unlock,true);
function tone(freq,at=0,len=.18){
 if(muted||!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+at;
 o.type="triangle";o.frequency.value=freq;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
 o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+len);
}
// Eigen achtergrondmuziek, live gemaakt met WebAudio (geen audiobestanden nodig).
const TRACKS={
 lobby:{bpm:118,bass:[48,48,55,48,45,45,52,45,41,41,48,41,43,43,50,47],lead:[72,0,76,79,0,76,74,0,69,0,72,76,0,72,71,0,65,69,0,72,77,0,76,72,67,0,71,74,79,0,74,0]},
 question:{bpm:136,bass:[45,45,57,45,45,45,57,45,43,43,55,43,44,44,56,44],lead:[69,0,0,72,0,0,71,0,67,0,0,71,0,0,68,0]}
};
let track=null,bus=null,player=null,step=0,next=0;
const hz=n=>440*2**((n-69)/12);
function note(type,freq,t,len,vol){
 const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(bus);o.start(t);o.stop(t+len);
}
function schedule(){
 if(!ctx||ctx.state!=="running"||!track)return;
 const s=TRACKS[track],eighth=30/s.bpm;
 if(!bus){bus=ctx.createGain();bus.gain.value=muted?0:1;bus.connect(ctx.destination);next=ctx.currentTime+.05;step=0}
 // Ruim vooruit plannen, zodat het ook op een achtergrondtabblad niet hapert.
 while(next<ctx.currentTime+1.2){
  const b=s.bass[step%s.bass.length],l=s.lead[step%s.lead.length];
  note("triangle",hz(b),next,eighth*.9,.11);
  if(l)note("square",hz(l),next,eighth*.8,.03);
  if(step%2===0)note("sine",step%4?190:110,next,.09,step%4?.05:.12); // drum
  note("square",6000,next+eighth/2,.02,.008); // tikje
  step++;next+=eighth;
 }
}
function music(name){
 if(name===track)return;
 bus?.disconnect();bus=null;track=name;clearInterval(player);
 if(name){player=setInterval(schedule,100);schedule()}
}
function confetti(amount){
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 document.getElementById("fx-canvas")?.remove();
 const c=document.createElement("canvas");c.id="fx-canvas";c.width=innerWidth;c.height=innerHeight;document.body.append(c);
 const x=c.getContext("2d"),colors=["#e21b3c","#1368ce","#ffcc00","#26890c","#fff"];
 const bits=Array.from({length:amount},()=>({x:Math.random()*c.width,y:-Math.random()*c.height*.6,v:150+Math.random()*250,s:6+Math.random()*7,a:Math.random()*6,c:colors[Math.random()*5|0]}));
 const start=performance.now();let last=start;
 (function frame(now){
  const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;x.clearRect(0,0,c.width,c.height);
  for(const b of bits){b.y+=b.v*dt;b.a+=6*dt;x.fillStyle=b.c;x.fillRect(b.x+Math.sin(b.a)*18,b.y,b.s,b.s*Math.abs(Math.cos(b.a))+2)}
  if(now-start<3500&&c.isConnected)requestAnimationFrame(frame);else c.remove();
 })(start);
}
function muteButton(show){
 let b=document.getElementById("fx-mute");
 if(!show){b?.remove();return}
 if(b)return;b=document.createElement("button");b.id="fx-mute";b.title="Geluidseffecten aan/uit";b.textContent=muted?"🔇":"🔊";
 b.title="Geluid en muziek aan/uit";b.onclick=()=>{muted=!muted;if(bus)bus.gain.value=muted?0:1;b.textContent=muted?"🔇":"🔊"};document.body.append(b);
}
addEventListener("quizzo:scene",({detail:d})=>{
 app.dataset.state=d.state||"";app.classList.add("fx-in");clearTimeout(timer);timer=setTimeout(()=>app.classList.remove("fx-in"),700);
 muteButton(d.host&&d.state);
 // Geen muziek als de vraag zelf audio heeft.
 music(!d.host?null:d.state==="lobby"?"lobby":d.state==="question"&&!app.querySelector("audio")?"question":null);
 if(d.state!=="end")document.getElementById("fx-canvas")?.remove();
 if(d.host){
  if(d.state==="countdown")tone(440);
  if(d.state==="reveal"){tone(523);tone(784,.12,.35)}
  if(d.state==="board")tone(659);
  if(d.state==="end")[523,659,784,1047].forEach((f,i)=>tone(f,i*.16,.5));
 }
 if(d.state==="end")confetti(220);
 else if(d.state==="reveal"&&d.won)confetti(90);
});
})();
