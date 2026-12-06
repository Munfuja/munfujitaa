/* Lobby: etiqueta del jugador + INFINITE LEVEL (valores editables en el panel MOD) */
(function(){
const $=s=>document.querySelector(s),L=$('.screen[data-screen="lobby"]'),P=$('#modp .card');if(!L)return;
const KEY='fn_inf',DEF={lv:'1',il:'0',el:'0',cx:'0',cy:'0',cs:'100'};let M;try{M=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){M=Object.assign({},DEF)}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(M))}catch(e){}};
const fmt=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const st=document.createElement('style');st.textContent=`
.screen[data-screen=lobby] img[src*="hex.webp"],.screen[data-screen=lobby] [data-t="player.partyIndex"],.screen[data-screen=lobby] [data-t="player.name"],.screen[data-screen=lobby] i.phone{display:none!important}
#ltag{position:absolute;left:880px;top:132px;z-index:6;pointer-events:none;color:#fff;font-family:'Montserrat',sans-serif}
#ltag svg.hx{position:absolute;left:0;top:0;width:50px;height:54px}
#ltag .lv{position:absolute;left:-3px;top:34px;font:900 italic 19px Montserrat;color:#fff;text-shadow:0 1px 2px #000,0 0 5px #000}
#ltag .nm{position:absolute;left:64px;top:9px;font:700 29px/1 Montserrat;white-space:nowrap;text-shadow:0 1px 3px rgba(40,0,60,.55)}
#ltag .ic{position:absolute;top:13px;height:22px}
#ltag .st{position:absolute;left:64px;top:46px;font:500 19px/1 Montserrat;white-space:nowrap;opacity:.96;text-shadow:0 1px 3px rgba(40,0,60,.55)}
#linf{position:absolute;right:46px;top:112px;width:300px;height:104px;z-index:6;pointer-events:none}
#linf .t{position:absolute;left:0;top:38px;font:800 22.5px/1 Montserrat;color:#fff;letter-spacing:.01em;text-shadow:0 0 10px rgba(110,90,255,.9);transform:scaleX(.93);transform-origin:0 0;white-space:nowrap}
#linf svg{position:absolute;right:0;top:0;width:120px;height:104px}
#linf .n{position:absolute;right:30px;top:12px;width:64px;text-align:center;font:900 58px/1 Montserrat;color:#fff;text-shadow:0 0 12px rgba(80,160,255,.9)}

body[data-screen=lobby] #bgfill{background-image:url(assets/new/lobby_poster2.jpg)!important}
body[data-screen=lobby] #bg{display:none!important}
#vwrap{background:url(assets/new/lobby_poster2.jpg) center/cover no-repeat!important;overflow:hidden}
@keyframes lbpan{0%{background-position:48% 50%;background-size:104% auto}100%{background-position:52% 50%;background-size:112% auto}}
#vwrap:before,#vwrap:after{content:"";position:absolute;inset:0;pointer-events:none}
#vwrap:before{background:radial-gradient(60% 55% at 50% 38%,rgba(255,200,90,.38),transparent 70%);mix-blend-mode:screen;animation:lbglow 5s ease-in-out infinite alternate}
#vwrap:after{background:linear-gradient(100deg,transparent 30%,rgba(255,170,255,.22) 48%,rgba(255,210,120,.2) 52%,transparent 70%);background-size:220% 100%;mix-blend-mode:screen;animation:lbsweep 9s linear infinite}
@keyframes lbglow{from{opacity:.25}to{opacity:1}}
@keyframes lbsweep{from{background-position:130% 0}to{background-position:-30% 0}}
.screen[data-screen=lobby] .gl[style*="72,54,34"]{background:rgba(79,26,70,.93)!important}
.screen[data-screen=lobby] .gl[style*="255,250,238"]{background:rgba(160,70,140,.62)!important}
.screen[data-screen=lobby] .gl[style*="70,66,60"]{background:rgba(79,26,70,.55)!important}
.screen[data-screen=lobby] img[src*="mode_select"]{display:none!important}
#screens .screen[data-screen=lobby] .t.sel{display:none!important}
.screen[data-screen=lobby] .gl.btn,.screen[data-screen=lobby] .gl.btn *{color:#fff!important}
.screen[data-screen=lobby] .gl.btn+.t,.screen[data-screen=lobby] .t.lt.cb{color:#fff!important}
#lmA,#lmB{font:700 25px/44px Montserrat;color:#2b0f2a;padding-left:16px;white-space:nowrap;overflow:hidden}
#lmB b{font:900 italic 14px/1 Montserrat;background:#e8a21c;color:#5a2a00;padding:3px 7px;margin-left:8px;vertical-align:middle}
#lmB{line-height:38px}
.screen[data-screen=lobby] [data-t*="back" i],.screen[data-screen=lobby] [data-t*="emote" i]{color:#fff!important}
.screen[data-screen=lobby] .gl[style*="70,66,60"],.screen[data-screen=lobby] img[src*="esrb"],.screen[data-screen=lobby] [data-t^="esrb"]{display:none!important}
.screen[data-screen=lobby] .pedestal{display:none!important;left:753px!important;top:858px!important;width:495px!important;height:80px!important;background:radial-gradient(ellipse at 50% 45%,#fff 0%,#fff 38%,#f6e3ff 62%,#d58cff 88%)!important;box-shadow:0 0 40px 8px rgba(255,255,255,.85),0 0 90px 24px rgba(255,120,255,.55),inset 0 -6px 0 rgba(140,60,200,.5)!important}
#lnf{position:absolute;left:58px;top:141px;width:318px;height:182px;border:3px solid #dcc2ff;border-radius:14px;box-shadow:0 0 14px rgba(220,190,255,.8),inset 0 0 0 2px rgba(255,255,255,.35);pointer-events:none}
body[data-screen=lobby] #txnav .tn.cur{background:#cfa8dd!important;color:#2b1233!important}

body[data-screen=lobby] #txnav .tn{text-shadow:0 1px 8px rgba(70,0,90,.75),0 0 2px rgba(70,0,90,.6)}
body[data-screen=lobby] #txnav .tn.cur{text-shadow:none}
body[data-screen=lobby] #txvb,body[data-screen=lobby] #txvb span{opacity:1!important;color:#fff!important;text-shadow:0 1px 8px rgba(70,0,90,.8)!important}
.lpl{display:none!important;position:absolute;border-radius:50%;pointer-events:none;translate:0 calc(var(--ex)/2);background:radial-gradient(ellipse at 50% 40%,#4a1a55 0%,#2b0f36 70%,#1c0824 100%);box-shadow:0 0 0 2px rgba(255,130,220,.85),0 0 14px 3px rgba(255,90,210,.55),0 8px 12px rgba(20,0,30,.6)}
#vwrap:before{background:radial-gradient(60% 55% at 50% 38%,rgba(255,200,90,.38),transparent 70%),radial-gradient(40% 18% at 50% 96%,rgba(255,110,230,.6),transparent 70%)!important}

.screen[data-screen=lobby] .slot{width:58px!important;height:58px!important;pointer-events:auto!important;cursor:pointer;transition:box-shadow .12s}
.screen[data-screen=lobby] .slot:before{width:28px!important;height:7px!important}.screen[data-screen=lobby] .slot:after{width:7px!important;height:28px!important}
.screen[data-screen=lobby] .slot[style*="left:768"]{left:628px!important;top:calc(var(--ex)*-.5 + .449*(921px + var(--ex)) - 29px)!important}
.screen[data-screen=lobby] .slot[style*="left:1161"]{left:1297px!important;top:calc(var(--ex)*-.5 + .451*(921px + var(--ex)) - 29px)!important}
.screen[data-screen=lobby] .slot[style*="left:1342"]{left:1636px!important;top:calc(var(--ex)*-.5 + .462*(921px + var(--ex)) - 29px)!important}
.screen[data-screen=lobby] .slot:hover{box-shadow:0 0 0 3px #fff}
.screen[data-screen=lobby] .slot:hover:after{}
.screen[data-screen=lobby] .slot .tp{display:none}
#txnav .tn{position:relative}
#txnav .tn:not(.cur):hover::after{content:"";position:absolute;left:-24px;right:-24px;top:50%;height:46px;transform:translateY(-50%);border:3px solid #fff;border-radius:12px;pointer-events:none;box-sizing:border-box;background:rgba(70,15,90,.5);box-shadow:0 0 0 2px rgba(255,255,255,.35),0 0 12px rgba(255,255,255,.4);z-index:-1}
#lnf{pointer-events:auto;transition:box-shadow .12s,border-color .12s}#lnf:hover{border-color:#fff;box-shadow:0 0 22px #fff,inset 0 0 0 2px #fff}
#lpan .h,#lbr .h{position:absolute;border-radius:14px;pointer-events:auto;cursor:pointer;transition:box-shadow .15s,transform .12s;overflow:visible}
#lpan .h img,#lbr .h img{display:block;width:100%;height:100%;pointer-events:none;transition:filter .15s;-webkit-user-drag:none}
#lpan .h:hover,#lbr .h:hover{box-shadow:0 0 0 3px #fff,0 0 0 5px rgba(255,255,255,.35),0 0 14px 4px rgba(255,255,255,.4)}
#lpan .h:hover img,#lbr .h:hover img{filter:brightness(1.12) saturate(1.3)}
#lpan .h:active,#lbr .h:active{transform:scale(.97)}
#lpan .h:after,#lbr .h:after{content:"";position:absolute;inset:0;border-radius:inherit;opacity:0;pointer-events:none;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.4) 50%,transparent 70%);background-size:250% 100%;background-position:150% 0}
#lpan .h:hover:after,#lbr .h:hover:after{opacity:1;animation:lsh .6s ease-out}
@keyframes lsh{from{background-position:150% 0}to{background-position:-50% 0}}
#lbr .h.lvl:hover+.tip{display:block}
#lbr .tip{position:absolute;left:330px;top:30px;width:138px;height:62px;border-radius:14px;background:rgba(150,80,140,.92);border:2px solid #f2d6ee;color:#fff;font:800 17px/1.15 Montserrat;text-align:center;padding-top:10px;display:none;pointer-events:none;box-sizing:border-box}
#lbr .tip small{display:block;font:600 14px Montserrat;opacity:.85}
#lmA,#lmB{position:absolute;left:76px;width:277px;border-radius:10px;pointer-events:none}
#lmA{top:594px;height:44px;background:#a05c92}
#lmB{top:644px;height:42px;background:linear-gradient(90deg,#d9b6ff,#ffd3ef,#cfa8ff);border:2px solid #9ad8ff;box-sizing:border-box}

.screen[data-screen=lobby] .gl[style*="72,54,34"],.screen[data-screen=lobby] [data-t^="mode."],.screen[data-screen=lobby] img[src*="mode_play"],.screen[data-screen=lobby] img[src*="mode_select"]{display:none!important}
#lpan{position:absolute;left:83px;top:308px;width:362px;height:482px;border-radius:18px;background:rgba(79,26,70,.95);transform:scale(1.036);transform-origin:0 0;z-index:4}
.screen[data-screen=lobby] .gl[style*="255,250,238"],.screen[data-screen=lobby] img[src*="lvl_tile_i"],.screen[data-screen=lobby] img[src*="rank_tile_i"],.screen[data-screen=lobby] img[src*="music_tile_i"],.screen[data-screen=lobby] img[src*="lobby_b_mic_i"],.screen[data-screen=lobby] [data-t="player.level"],.screen[data-screen=lobby] [data-t="player.levelLabel"],.screen[data-screen=lobby] [data-t="bar.chat"],.screen[data-screen=lobby] [data-t="bar.emote"],.screen[data-screen=lobby] [data-t="bar.back"]{display:none!important}
#lbr{position:absolute;left:1325px;top:582px;width:571px;height:320px;transform:scale(1.04);transform-origin:0 0;z-index:4;pointer-events:none}

:root{--ex:0px}
#nav{top:calc(var(--ex)/-2)!important}
.screen[data-screen=lobby] .newsbox,.screen[data-screen=lobby] #ltag,.screen[data-screen=lobby] #linf{transform:translateY(calc(var(--ex)/-2))}
.screen[data-screen=lobby] .pedestal,.screen[data-screen=lobby] img[src*="chevron"],.screen[data-screen=lobby] #lbr{translate:0 calc(var(--ex)/2)}

#lpan{translate:0 calc(var(--ex)/2)}
body[data-screen=lobby] #vwrap{left:0!important;top:calc(var(--ex)/-2)!important;width:2000px!important;height:calc(921px + var(--ex))!important;transform:none!important}
`;document.head.appendChild(st);
const tag=document.createElement('div');tag.id='ltag';
tag.innerHTML=`<svg class=hx viewBox="0 0 50 54"><polygon points="25,1 47,13 47,41 25,53 3,41 3,13" fill="#d8232f" stroke="#ff7a82" stroke-width="2"/><g transform="translate(25 27) rotate(40)" fill="#fff"><rect x="-1.8" y="-10" width="3.6" height="24" rx="1.4"/><path d="M-15 -8 Q0 -21 15 -8 L12.5 -4 Q0 -13 -12.5 -4Z"/></g></svg>
<div class=lv id="ltlv">1</div><div class=nm id="ltnm"></div>
<svg class=ic id="lti1" viewBox="0 0 30 26" fill="none" stroke="#fff" stroke-width="2.4" style="width:26px"><rect x="2" y="2" width="22" height="16" rx="2"/><path d="M8 24h10M13 18v6"/><rect x="18" y="8" width="10" height="14" rx="2" fill="#6c2a8e"/></svg>
<svg class=ic id="lti2" viewBox="0 0 34 26" fill="#fff" style="width:28px"><path d="M3 9h6l7-6v20l-7-6H3z"/><path d="M21 9l8 8M29 9l-8 8" stroke="#fff" stroke-width="2.4"/></svg>
<div class=st>Not Ready</div>`;
L.appendChild(tag);
{const pd=L.querySelector('.pedestal');[[438,822,433,42],[1137,815,406,42],[1465,792,412,30]].forEach(([x,y,w,h])=>{const d=document.createElement('div');d.className='lpl';d.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;pd?pd.before(d):L.prepend(d)})}
// personaje: tamano real (~80% del alto), pies sobre el disco
{let key='';const cvs=document.createElement('canvas');cvs.width=cvs.height=160;const cx=cvs.getContext('2d');
 setInterval(()=>{const cs=['itemcv','itemvid'].map(i=>document.getElementById(i)).filter(Boolean);const c=cs.find(e=>L.contains(e)&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'&&parseFloat(getComputedStyle(e).opacity)>.05&&e.getBoundingClientRect().width>8)||cs[0];if(!c)return;
  cs.forEach(e=>{if(e!==c&&e.style.scale){e.style.scale='';e.style.translate=''}});
  if(document.body.dataset.screen!=='lobby'||!L.contains(c)){if(c.style.scale){c.style.scale='';c.style.translate='';key=''}return}
  const stg=document.getElementById('stage').getBoundingClientRect(),sc=stg.width/2000,ex=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ex'))||0;
  const k0=[c.id,c.width||c.videoWidth,c.height||c.videoHeight,c.style.left,c.style.top,c.style.width,ex,Math.round(sc*1000),M.cx,M.cy,M.cs].join('|');if(k0===key)return;
  c.style.scale='none';c.style.translate='none';c.style.transformOrigin='';
  const r=c.getBoundingClientRect();if(!r.width)return;
  let bx0=0,bx1=1,by0=0,by1=1;try{cx.clearRect(0,0,160,160);cx.drawImage(c,0,0,160,160);const d=cx.getImageData(0,0,160,160).data;let x0=160,x1=0,y0=160,y1=0;for(let y=0;y<160;y++)for(let x=0;x<160;x++)if(d[(y*160+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1>x0&&y1>y0){bx0=x0/160;bx1=(x1+1)/160;by0=y0/160;by1=(y1+1)/160}else{return}}catch(e){by0=.05;by1=.95;bx0=.25;bx1=.75}
  const H=921+ex,targetH=.755*H,targetFeet=-ex/2+.948*H+(+M.cy||0),targetCx=1001+(+M.cx||0);
  const curH=(by1-by0)*r.height/sc,k=Math.min(2.2,Math.max(.6,targetH/curH))*((+M.cs||100)/100);
  const fx=(r.left-stg.left)/sc+((bx0+bx1)/2)*r.width/sc,fy=(r.top-stg.top)/sc+by1*r.height/sc;
  c.style.transformOrigin=((bx0+bx1)/2*100)+'% '+(by1*100)+'%';c.style.scale=String(k);c.style.translate=(targetCx-fx)+'px '+(targetFeet-ex/2*0-(fy-ex/2*0)-0)+'px';
  key=k0},700)}
{const nb=L.querySelector('.newsbox');if(nb){const f=document.createElement('div');f.id='lnf';nb.appendChild(f)}}
{const I=[['lvl',347,113,104,104,''],['mus',467,113,104,104,''],['chat',58,249,160,48,''],['emote',242,249,176,48,'emote'],['back',442,249,129,48,'back']];
 const d=document.createElement('div');d.id='lbr';
 d.innerHTML=I.map(([n,x,y,w,h,a])=>`<div class="h ${n}" ${a?'data-act="'+a+'"':''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><img src="assets/new/lob/${n}.png?v=2" alt="" draggable="false"></div>`).join('');
 {const lv=d.querySelector('.h.lvl');if(lv){const t=document.createElement('div');t.className='tip';t.innerHTML='80,000 XP<small>to next LVL</small>';lv.after(t)}}L.appendChild(d)}

{const O=[10,10],I=[['t1',49,54,283,59,0],['t2',50,123,282,59,0],['row',27,225,328,75,1],['nox',27,316,328,75,1],['play',27,407,328,80,1]];
 const d=document.createElement('div');d.id='lpan';
 d.innerHTML=I.map(([n,x,y,w,h,hv])=>hv?`<div class="h"  style="left:${x-O[0]}px;top:${y-O[1]}px;width:${w}px;height:${h}px"><img src="assets/new/lob/${n}.png?v=2" alt="" draggable="false"></div>`:`<img src="assets/new/lob/${n}.png" alt="" draggable="false" style="position:absolute;left:${x-O[0]}px;top:${y-O[1]}px;width:${w}px;height:${h}px;pointer-events:none">`).join('');
 L.appendChild(d)}

const inf=document.createElement('div');inf.id='linf';
inf.innerHTML=`<div class=t>INFINITE LEVEL</div><svg viewBox="0 0 120 104"><defs><linearGradient id="lig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a6cf0"/><stop offset="1" stop-color="#1b3fcf"/></linearGradient></defs><polygon points="30,2 118,0 100,60 6,98" fill="url(#lig)"/><polygon points="100,0 118,0 100,60 92,62" fill="#59b8ff"/><polygon points="6,98 100,60 92,62 6,92" fill="#8fd2ff" opacity=".8"/></svg><div class=n id="lin">0</div>`;
L.appendChild(inf);
const nameEl=()=>document.querySelector('[data-t="player.name"]');
function draw(){const n=nameEl(),nm=$('#ltnm');const t=n?n.textContent.trim():'';nm.textContent=t;
 const w=nm.offsetWidth||t.length*15;$('#lti1').style.left=(64+w+12)+'px';$('#lti2').style.left=(64+w+12+34)+'px';
 $('#ltlv').textContent=M.lv;$('#lin').textContent=fmt(M.il);const l=String(fmt(M.il)).length;$('#lin').style.fontSize=l>5?'30px':l>3?'38px':l>2?'46px':'58px'}
setInterval(draw,600);draw();
// campos en el panel MOD
if(P){const row=document.createElement('div');row.id='infrow';
 row.innerHTML='<label>LOBBY LEVEL</label><input id="mil" inputmode="numeric" maxlength="4" autocomplete="off"><label>INFINITE LEVEL</label><input id="mii" inputmode="numeric" maxlength="9" autocomplete="off"><label>INFINITES ELIMINATED</label><input id="mie" inputmode="numeric" maxlength="9" autocomplete="off"><label>CHARACTER X (px, + derecha)</label><input id="mcx" inputmode="numeric" maxlength="5" autocomplete="off"><label>CHARACTER Y (px, + abajo)</label><input id="mcy" inputmode="numeric" maxlength="5" autocomplete="off"><label>CHARACTER SIZE (%)</label><input id="mcs" inputmode="numeric" maxlength="4" autocomplete="off">';
 const bar=P.querySelector('.b');(bar?bar.parentNode:P).insertBefore(row,bar||null);
 const F={mil:'lv',mii:'il',mie:'el',mcx:'cx',mcy:'cy',mcs:'cs'},NEG={mcx:1,mcy:1};
 const fill=()=>{for(const k in F)$('#'+k).value=M[F[k]]};
 for(const k in F)$('#'+k).addEventListener('input',e=>{{const v=e.target.value,ng=NEG[e.target.id]&&/^-/.test(v)?'-':'';M[F[k]]=ng+(v.replace(/\D/g,'')||(e.target.id==='mcs'?'100':'0')).slice(0,9)}save();draw()});
 new MutationObserver(fill).observe(document.getElementById('modp'),{attributes:true,attributeFilter:['class']});fill()}
window.fnInf=()=>M;
})();

/* vigilante: si al volver al lobby (p. ej. desde la tienda) el personaje no quedo visible, se vuelve a pedir */
{const L=document.querySelector('.screen[data-screen="lobby"]');let since=0,tries=0;setInterval(()=>{const on=document.body.dataset.screen==='lobby';if(!on){since=0;tries=0;return}
 if(!since)since=Date.now();const ch=window.fnChar;if(!ch||ch==='none'||!window.itemVid)return;
 const vis=['itemcv','itemvid'].map(i=>document.getElementById(i)).some(e=>e&&L.contains(e)&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'&&parseFloat(getComputedStyle(e).opacity)>.05&&e.getBoundingClientRect().width>8);
 if(vis){tries=0;return}if(Date.now()-since>1800&&tries<6){tries++;since=Date.now()-900;try{window.itemVid(true)}catch(e){}}},900)}
/* fondo animado del lobby (video) + plataformas dibujadas encima */
{const vw=document.getElementById('vwrap');if(vw&&!document.getElementById('lbvid')){
 const v=document.createElement('video');v.id='lbvid';v.src='assets/new/lobby_bg.mp4';v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.poster='assets/new/lobby_poster2.jpg';
 v.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;pointer-events:none';
 const pl=document.createElement('img');pl.id='lplat';pl.src='assets/new/lobby_plat.webp?v=2';pl.alt='';pl.draggable=false;
 const st=document.createElement('style');st.textContent='#lplat{position:absolute;left:17.5%;width:70%;top:calc(94.8% - 118px);pointer-events:none;user-select:none}';
 document.head.appendChild(st);vw.prepend(pl);vw.prepend(v);
 const go=()=>{const on=document.body.dataset.screen==='lobby';if(on){v.play&&v.play().catch(()=>{})}else v.pause&&v.pause()};
 new MutationObserver(go).observe(document.body,{attributes:true,attributeFilter:['data-screen']});go();
}}
