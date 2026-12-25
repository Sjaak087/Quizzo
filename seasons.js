/* Feest- en seizoensdecoratie */
(function(){
// sleutel: [naam, icoon in Sitebeheer, lampjeskleuren, deeltjesvorm, deeltjeskleuren]
const S={kerst:["Kerst","🎄",["#ff4d5e","#ffd166","#4ade80","#60a5fa"],"snow",["#fff"]],sinterklaas:["Sinterklaas","🎁",["#e11d48","#fbbf24","#fff"],"dot",["#d9a15b","#fbbf24"]],nieuwjaar:["Oud & Nieuw","🎆",["#fde68a","#c4b5fd","#67e8f9"],"spark",["#fde68a","#fff"]],valentijn:["Valentijnsdag","💘",["#fb7185","#f9a8d4","#fff"],"heart",["#fb7185","#f9a8d4"]],carnaval:["Carnaval","🎭",["#ef4444","#facc15","#22c55e"],"confetti",["#ef4444","#facc15","#22c55e"]],pasen:["Pasen","🐣",["#fde68a","#a7f3d0","#f9a8d4","#bfdbfe"],"petal",["#fde68a","#fbcfe8"]],koningsdag:["Koningsdag","👑",["#ff7a00","#ffb347","#fff"],"confetti",["#ff7a00","#ffb347"]],halloween:["Halloween","🎃",["#ff7a18","#a855f7"],"spark",["#ff9f43","#c084fc"]],winter:["Winter","⛄",["#dbeafe","#93c5fd","#fff"],"snow",["#e0f2fe"]],lente:["Lente","🌸",["#f9a8d4","#bbf7d0","#fff"],"petal",["#f9a8d4","#fce7f3"]],zomer:["Zomer","☀️",["#fde047","#38bdf8","#fb923c"],"dot",["#fef08a","#bae6fd"]],herfst:["Herfst","🍂",["#f59e0b","#ea580c","#fcd34d"],"leaf",["#f59e0b","#ea580c","#b45309"]]};
window.QUIZZO_SEASONS=Object.fromEntries(Object.entries(S).map(([k,v])=>[k,{name:v[0],icon:v[1]}]));
const branch=()=>{let h='<path d="M0 8Q70 40 150 120" stroke="#5b3a22" stroke-width="4" fill="none"/>';
  for(let i=0;i<26;i++){const t=i/26,x=150*t,y=8+112*t*(.35+.65*t),l=44*(1-t*.55);
    h+=`<path d="M${x} ${y}l${l} ${l*.15}M${x} ${y}l${l*.2} ${l}M${x} ${y}l${l*.75} ${-l*.35}M${x} ${y}l${-l*.3} ${l*.7}" stroke="${i%2?"#1f7a4d":"#2f9e62"}" stroke-width="3" stroke-linecap="round"/>`}
  for(const [x,y,r,c] of [[48,52,13,"#d92d43"],[92,70,10,"#f2b632"],[36,88,9,"#e8eef7"]])h+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r/3}" cy="${y-r/3}" r="${r/4}" fill="#fff" opacity=".7"/>`;
  return `<svg viewBox="0 0 200 180">${h}</svg>`};
window.quizzoDecorate=function(cfg){
  const on=Object.keys(S).filter(k=>cfg?.[k]?.online===true),key=on.join();
  let box=document.getElementById("season-decor");
  if(box?.dataset.key===key)return;
  box?.remove();if(!on.length)return;
  box=document.createElement("div");box.id="season-decor";box.dataset.key=key;box.setAttribute("aria-hidden","true");
  const lights=on.flatMap(k=>S[k][2]);
  let h='<div class="decor-lights">'+Array.from({length:24},(_,i)=>`<i style="--c:${lights[i%lights.length]};animation-delay:-${(i%3)*.9}s"></i>`).join("")+'</div>';
  h+=Array.from({length:28},(_,i)=>{const v=S[on[i%on.length]],size=4+i*7%8;return `<i class="decor-fall ${v[3]}" style="left:${(i*37)%100}%;width:${size}px;height:${size}px;--c:${v[4][i%v[4].length]};animation-duration:${10+i*3%11}s;animation-delay:-${i*1.3}s"></i>`}).join("");
  if(on.includes("kerst"))h+=`<div class="decor-branch left">${branch()}</div><div class="decor-branch right">${branch()}</div>`;
  box.innerHTML=h;document.body.append(box);
};
})();
