/* Kerstavatars en feest-/seizoensdecoratie */
(function(){
const S={kerst:["Kerst","🎄","❄️","🎄🎅🎁🔔⭐"],sinterklaas:["Sinterklaas","🎁","🍪","🎁🍊🥕👞🍫"],nieuwjaar:["Oud & Nieuw","🎆","✨","🎆🥂🎇🎉🕛"],valentijn:["Valentijnsdag","💘","💗","💘🌹💌❤️🍫"],carnaval:["Carnaval","🎭","🎊","🎭🎺🥳🎈🎉"],pasen:["Pasen","🐣","🌼","🐣🥚🐰🌷🐥"],koningsdag:["Koningsdag","👑","🧡","👑🧡🎈🎺🍊"],halloween:["Halloween","🎃","🦇","🎃👻🕸️🦇🍬"],winter:["Winter","⛄","❄️","⛄❄️🧣🧤🌨️"],lente:["Lente","🌸","🌸","🌸🌷🐝🦋🌱"],zomer:["Zomer","☀️","🫧","☀️🏖️🍦🌴🍉"],herfst:["Herfst","🍂","🍁","🍂🍄🌰🐿️🍁"]};
window.QUIZZO_SEASONS=Object.fromEntries(Object.entries(S).map(([k,v])=>[k,{name:v[0],icon:v[1]}]));
window.quizzoDecorate=function(cfg){
  const on=Object.keys(S).filter(k=>cfg?.[k]?.online===true),key=on.join();
  let box=document.getElementById("season-decor");
  if(box?.dataset.key===key)return;
  box?.remove();if(!on.length)return;
  box=document.createElement("div");box.id="season-decor";box.dataset.key=key;box.setAttribute("aria-hidden","true");
  const icons=on.flatMap(k=>Array.from(new Intl.Segmenter().segment(S[k][3]),x=>x.segment));
  let h='<div class="decor-garland">'+Array.from({length:28},(_,i)=>`<span>${icons[i%icons.length]}</span>`).join("")+'</div>';
  h+=Array.from({length:16},(_,i)=>`<i class="decor-fall" style="left:${(i*6.3+2)%98}%;animation-duration:${9+i%6*2}s;animation-delay:-${i*1.7}s">${S[on[i%on.length]][2]}</i>`).join("");
  h+=`<b class="decor-corner left">${icons[0]}</b><b class="decor-corner right">${icons[1]}</b>`;
  box.innerHTML=h;document.body.append(box);
};
const hat='<path d="M62 78Q100 0 168 62L140 74Z" fill="#d6283c"/><rect x="55" y="68" width="92" height="18" rx="9" fill="#fff"/><circle cx="170" cy="64" r="13" fill="#fff"/>';
const eyes='<circle cx="78" cy="112" r="7" fill="#222"/><circle cx="122" cy="112" r="7" fill="#222"/>';
const smile=y=>`<path d="M82 ${y}q18 16 36 0" stroke="#222" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const list=[
 ["Kerst Rendier","#1f6b45",'<path d="M62 75L35 35M48 55L22 55M138 75L165 35M152 55L178 55" stroke="#e0b878" stroke-width="10" stroke-linecap="round"/><ellipse cx="100" cy="122" rx="58" ry="62" fill="#a96b35"/><ellipse cx="100" cy="147" rx="34" ry="28" fill="#e7c49a"/>'+eyes+'<circle cx="100" cy="135" r="13" fill="#e5283c"/>'+smile(157)],
 ["Kerst Sneeuwpop","#2f74c0",'<circle cx="100" cy="125" r="60" fill="#fff"/>'+eyes+'<path d="M100 125l42 11-42 9z" fill="#f28c28"/>'+smile(157)+'<path d="M50 172q50 24 100 0v22H50z" fill="#d6283c"/>'+hat],
 ["Kerstelf","#a51d35",'<path d="M55 112L18 90L58 140ZM145 112L182 90L142 140Z" fill="#f2c29b"/><circle cx="100" cy="125" r="52" fill="#f2c29b"/>'+eyes+smile(143)+'<path d="M48 92Q95 5 162 45L150 92Z" fill="#238a4b"/><rect x="48" y="82" width="104" height="15" rx="7" fill="#d6283c"/><circle cx="164" cy="47" r="11" fill="#ffd23f"/>'],
 ["Peperkoekmannetje","#5b3a8e",'<circle cx="100" cy="115" r="62" fill="#b97335"/>'+eyes+smile(138)+'<path d="M52 91q12 12 24 0t24 0t24 0t24 0" stroke="#fff" stroke-width="6" fill="none"/><circle cx="100" cy="163" r="8" fill="#d6283c"/>'],
 ["Kerstpinguïn","#7ec8e3",'<ellipse cx="100" cy="125" rx="60" ry="64" fill="#24304a"/><path d="M100 98C50 55 35 170 100 180C165 170 150 55 100 98Z" fill="#fff"/>'+eyes+'<path d="M84 130h32l-16 20z" fill="#f5a623"/>'+hat]
];
const c=window.QUIZZO_AVATAR_CATALOG;
if(c?.avatars)for(const [name,bg,body] of list){
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -10 260 280" width="512" height="512"><circle cx="100" cy="100" r="100" fill="${bg}"/>${body}</svg>`;
  c.avatars.push({id:c.avatars.length,name,kind:"kerst",src:"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)});
}
})();
