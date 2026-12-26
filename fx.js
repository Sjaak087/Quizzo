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
 b.onclick=()=>{muted=!muted;b.textContent=muted?"🔇":"🔊"};document.body.append(b);
}
addEventListener("quizzo:scene",({detail:d})=>{
 app.dataset.state=d.state||"";app.classList.add("fx-in");clearTimeout(timer);timer=setTimeout(()=>app.classList.remove("fx-in"),700);
 muteButton(d.host&&d.state);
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
