/* Feest- en seizoensdecoratie */
(function(){
// sleutel: [naam, icoon in Sitebeheer, lampjeskleuren, deeltjesvorm, deeltjeskleuren]
const S={kerst:["Kerst","🎄",["#ff4d5e","#ffd166","#4ade80","#60a5fa"],"snow",["#fff"]],sinterklaas:["Sinterklaas","🎁",["#e11d48","#fbbf24","#fff"],"dot",["#d9a15b","#fbbf24"]],nieuwjaar:["Oud & Nieuw","🎆",["#fde68a","#c4b5fd","#67e8f9"],"spark",["#fde68a","#fff"]],valentijn:["Valentijnsdag","💘",["#fb7185","#f9a8d4","#fff"],"heart",["#fb7185","#f9a8d4"]],carnaval:["Carnaval","🎭",["#ef4444","#facc15","#22c55e"],"confetti",["#ef4444","#facc15","#22c55e"]],pasen:["Pasen","🐣",["#fde68a","#a7f3d0","#f9a8d4","#bfdbfe"],"petal",["#fde68a","#fbcfe8"]],koningsdag:["Koningsdag","👑",["#ff7a00","#ffb347","#fff"],"confetti",["#ff7a00","#ffb347"]],halloween:["Halloween","🎃",["#ff7a18","#a855f7"],"spark",["#ff9f43","#c084fc"]],winter:["Winter","⛄",["#dbeafe","#93c5fd","#fff"],"snow",["#e0f2fe"]],lente:["Lente","🌸",["#f9a8d4","#bbf7d0","#fff"],"petal",["#f9a8d4","#fce7f3"]],zomer:["Zomer","☀️",["#fde047","#38bdf8","#fb923c"],"dot",["#fef08a","#bae6fd"]],herfst:["Herfst","🍂",["#f59e0b","#ea580c","#fcd34d"],"leaf",["#f59e0b","#ea580c","#b45309"]]};
window.QUIZZO_SEASONS=Object.fromEntries(Object.entries(S).map(([k,v])=>[k,{name:v[0],icon:v[1]}]));
const LOOK={kerst:["#b3122e","#dbeafe","#fff","tree"],sinterklaas:["#8f1d2c","#c2571f","#e07b2a","gift"],nieuwjaar:["#14123d","#2a2670","#3d3899","burst"],valentijn:["#c2185b","#e8487f","#f77aa6","heart"],carnaval:["#6a1b9a","#f9a825","#2e9e4f","balloon"],pasen:["#2e9fd6","#9ccc65","#7cb342","egg"],koningsdag:["#e65c00","#ff8a1f","#ffa53d","balloon"],halloween:["#2b1246","#4a1f6b","#160a26","pumpkin"],winter:["#1565a8","#bfe0f7","#f4faff","tree"],lente:["#3fa9d9","#8bc34a","#66a832","flower"],zomer:["#0ea5c6","#ffd35c","#ffbe3d","sun"],herfst:["#a4471b","#c96a20","#7c3f14","leaftree"]};
const PROP={
tree:'<path d="M40 4L66 40H54L72 66H56L78 96H2L24 66H8L26 40H14Z" fill="#1b8a4a"/><path d="M40 4L66 40H54L72 66H56L78 96H40Z" fill="#14703b"/><rect x="33" y="96" width="14" height="16" fill="#7a4a24"/><g fill="#ffd23f"><circle cx="30" cy="52" r="4"/><circle cx="50" cy="74" r="4"/><circle cx="24" cy="84" r="4"/></g>',
gift:'<rect x="10" y="52" width="60" height="60" fill="#2563eb"/><rect x="6" y="40" width="68" height="16" fill="#1d4ed8"/><path d="M33 40H47V112H33Z" fill="#ffd23f"/><path d="M40 40C10 10 20 2 40 40C60 2 70 10 40 40" fill="#ffd23f"/>',
burst:'<g stroke="#ffd23f" stroke-width="6" stroke-linecap="round"><path d="M40 6V28M40 62V84M2 45H24M56 45H78M13 18L28 33M52 57L67 72M67 18L52 33M28 57L13 72"/></g>',
heart:'<path d="M40 112C-20 68 6 26 40 52C74 26 100 68 40 112Z" fill="#e11d48"/>',
balloon:'<path d="M40 70Q30 92 42 112" stroke="#fff" stroke-width="2" fill="none"/><ellipse cx="40" cy="38" rx="28" ry="34" fill="#ffd23f"/><path d="M34 76L40 68L46 76Z" fill="#ffd23f"/><ellipse cx="30" cy="26" rx="7" ry="11" fill="#fff" opacity=".6"/>',
egg:'<path d="M40 30C70 30 76 112 40 112S10 30 40 30Z" fill="#f48fb1"/><path d="M19 70L30 60L40 70L50 60L61 70" stroke="#fff" stroke-width="6" fill="none"/><path d="M19 90H61" stroke="#ffd23f" stroke-width="7"/>',
pumpkin:'<ellipse cx="40" cy="82" rx="38" ry="30" fill="#f57c00"/><ellipse cx="40" cy="82" rx="18" ry="30" fill="#ff9800"/><path d="M36 55L40 40L48 43L45 55Z" fill="#4e7a2f"/><path d="M20 76L28 64L34 76ZM46 76L52 64L60 76ZM18 88L30 94L40 88L50 94L62 88L52 104H28Z" fill="#2b1246"/>',
flower:'<path d="M40 112V60" stroke="#2e7d32" stroke-width="7"/><g fill="#fff"><circle cx="40" cy="30" r="16"/><circle cx="60" cy="46" r="16"/><circle cx="52" cy="68" r="16"/><circle cx="28" cy="68" r="16"/><circle cx="20" cy="46" r="16"/></g><circle cx="40" cy="50" r="13" fill="#ffd23f"/>',
sun:'<path d="M40 112Q52 80 40 48" stroke="#8d5524" stroke-width="9" fill="none"/><g fill="#2e9e4f"><path d="M40 48Q10 30 0 58Q20 46 40 48Q70 30 80 58Q60 46 40 48Q20 8 8 22Q30 26 40 48Q60 8 72 22Q50 26 40 48"/></g>',
leaftree:'<rect x="34" y="60" width="12" height="52" fill="#5d3413"/><circle cx="40" cy="40" r="32" fill="#f59e0b"/><circle cx="24" cy="56" r="20" fill="#ea580c"/><circle cx="56" cy="56" r="20" fill="#d9480f"/>'};
const landscape=k=>{const [,back,front,prop]=LOOK[k];
  const at=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${PROP[prop]}</g>`;
  return `<svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice"><path d="M0 150Q200 70 430 140T850 130T1200 110V260H0Z" fill="${back}"/>${at(150,45,1)}${at(255,85,.7)}${at(905,55,.8)}${at(1010,30,1.15)}<path d="M0 210Q250 150 520 215T1200 190V260H0Z" fill="${front}"/>${at(30,95,1.3)}${at(330,155,.75)}${at(800,140,.8)}${at(1110,105,1.2)}</svg>`};
window.quizzoDecorate=function(cfg){
  const on=Object.keys(S).filter(k=>cfg?.[k]?.online===true),key=on.join();
  let box=document.getElementById("season-decor");
  if(box?.dataset.key===key)return;
  box?.remove();document.body.classList.toggle("has-season",!!on.length);if(!on.length)return;
  document.body.style.setProperty("--season-bg",LOOK[on[0]][0]);
  box=document.createElement("div");box.id="season-decor";box.dataset.key=key;box.setAttribute("aria-hidden","true");
  const lights=on.flatMap(k=>S[k][2]);
  let h='<div class="decor-lights">'+Array.from({length:24},(_,i)=>`<i style="--c:${lights[i%lights.length]};animation-delay:-${(i%3)*.9}s"></i>`).join("")+'</div>';
  h+=Array.from({length:28},(_,i)=>{const v=S[on[i%on.length]],size=4+i*7%8;return `<i class="decor-fall ${v[3]}" style="left:${(i*37)%100}%;width:${size}px;height:${size}px;--c:${v[4][i%v[4].length]};animation-duration:${10+i*3%11}s;animation-delay:-${i*1.3}s"></i>`}).join("");
  h+=`<div class="decor-scene">${landscape(on[0])}</div>`;
  box.innerHTML=h;document.body.append(box);
};
})();
