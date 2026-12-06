/* Lobby: etiqueta del jugador + INFINITE LEVEL (valores editables en el panel MOD) */
(function(){
const $=s=>document.querySelector(s),L=$('.screen[data-screen="lobby"]'),P=$('#modp .card');if(!L)return;
const KEY='fn_inf',DEF={lv:'1',il:'0',el:'0'};let M;try{M=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){M=Object.assign({},DEF)}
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
#linf{position:absolute;right:46px;top:104px;width:300px;height:104px;z-index:6;pointer-events:none}
#linf .t{position:absolute;left:0;top:38px;font:800 22.5px/1 Montserrat;color:#fff;letter-spacing:.01em;text-shadow:0 0 10px rgba(110,90,255,.9);transform:scaleX(.93);transform-origin:0 0;white-space:nowrap}
#linf svg{position:absolute;right:0;top:0;width:120px;height:104px}
#linf .n{position:absolute;right:30px;top:12px;width:64px;text-align:center;font:900 58px/1 Montserrat;color:#fff;text-shadow:0 0 12px rgba(80,160,255,.9)}

body[data-screen=lobby] #bgfill{background-image:url(assets/new/lobby_bg.jpg)!important}
body[data-screen=lobby] #bg{display:none!important}
#vwrap{background:url(assets/new/lobby_bg.jpg) center/cover no-repeat!important;overflow:hidden;animation:lbpan 28s ease-in-out infinite alternate}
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
.screen[data-screen=lobby] .pedestal{left:753px!important;top:858px!important;width:495px!important;height:80px!important;background:radial-gradient(ellipse at 50% 45%,#fff 0%,#fff 38%,#f6e3ff 62%,#d58cff 88%)!important;box-shadow:0 0 40px 8px rgba(255,255,255,.85),0 0 90px 24px rgba(255,120,255,.55),inset 0 -6px 0 rgba(140,60,200,.5)!important}
#lnf{position:absolute;left:58px;top:141px;width:318px;height:182px;border:3px solid #dcc2ff;border-radius:14px;box-shadow:0 0 14px rgba(220,190,255,.8),inset 0 0 0 2px rgba(255,255,255,.35);pointer-events:none}
body[data-screen=lobby] #txnav .tn.cur{background:#cfa8dd!important;color:#2b1233!important}
#lmA,#lmB{position:absolute;left:76px;width:277px;border-radius:10px;pointer-events:none}
#lmA{top:594px;height:44px;background:#a05c92}
#lmB{top:644px;height:42px;background:linear-gradient(90deg,#d9b6ff,#ffd3ef,#cfa8ff);border:2px solid #9ad8ff;box-sizing:border-box}

.screen[data-screen=lobby] .gl[style*="72,54,34"],.screen[data-screen=lobby] [data-t^="mode."],.screen[data-screen=lobby] img[src*="mode_play"],.screen[data-screen=lobby] img[src*="mode_select"]{display:none!important}
#lpan{position:absolute;left:83px;top:308px;width:362px;height:482px;border-radius:18px;background:rgba(79,26,70,.95);transform:scale(1.036);transform-origin:0 0;z-index:4}
#lpan img{position:absolute;pointer-events:none;user-select:none;-webkit-user-drag:none}
#lpan .h{pointer-events:auto;cursor:pointer;transition:transform .12s,filter .12s}
#lpan .h:hover{transform:translateY(-2px) scale(1.02);filter:brightness(1.12)}
#lpan .h:active{transform:scale(.97);filter:brightness(.92)}
.screen[data-screen=lobby] .gl[style*="255,250,238"],.screen[data-screen=lobby] img[src*="lvl_tile_i"],.screen[data-screen=lobby] img[src*="rank_tile_i"],.screen[data-screen=lobby] img[src*="music_tile_i"],.screen[data-screen=lobby] img[src*="lobby_b_mic_i"],.screen[data-screen=lobby] [data-t="player.level"],.screen[data-screen=lobby] [data-t="player.levelLabel"],.screen[data-screen=lobby] [data-t="bar.chat"],.screen[data-screen=lobby] [data-t="bar.emote"],.screen[data-screen=lobby] [data-t="bar.back"]{display:none!important}
#lbr{position:absolute;left:1325px;top:582px;width:571px;height:320px;transform:scale(1.04);transform-origin:0 0;z-index:4;pointer-events:none}
#lbr img{position:absolute;-webkit-user-drag:none}
#lbr .h{pointer-events:auto;cursor:pointer;transition:transform .12s,filter .12s}
#lbr .h:hover{transform:translateY(-2px) scale(1.04);filter:brightness(1.15)}
#lbr .h:active{transform:scale(.96);filter:brightness(.9)}

:root{--ex:0px}
#nav{top:calc(var(--ex)/-2)!important}
.screen[data-screen=lobby] .newsbox,.screen[data-screen=lobby] #ltag,.screen[data-screen=lobby] #linf{transform:translateY(calc(var(--ex)/-2))}
.screen[data-screen=lobby] .pedestal,.screen[data-screen=lobby] img[src*="chevron"],.screen[data-screen=lobby] #lbr,.screen[data-screen=lobby] .slot{translate:0 calc(var(--ex)/2)}
body[data-screen=lobby] #itemcv,body[data-screen=lobby] #itemvid,body[data-screen=lobby] #giftart,.screen[data-screen=lobby] #character{translate:0 calc(var(--ex)/2)}
#lpan{translate:0 calc(var(--ex)/2)}
body[data-screen=lobby] #vwrap{left:0!important;top:calc(var(--ex)/-2)!important;width:2000px!important;height:calc(921px + var(--ex))!important;transform:none!important}
`;document.head.appendChild(st);
const tag=document.createElement('div');tag.id='ltag';
tag.innerHTML=`<svg class=hx viewBox="0 0 50 54"><polygon points="25,1 47,13 47,41 25,53 3,41 3,13" fill="#d8232f" stroke="#ff7a82" stroke-width="2"/><g transform="translate(25 27) rotate(40)" fill="#fff"><rect x="-1.8" y="-10" width="3.6" height="24" rx="1.4"/><path d="M-15 -8 Q0 -21 15 -8 L12.5 -4 Q0 -13 -12.5 -4Z"/></g></svg>
<div class=lv id="ltlv">1</div><div class=nm id="ltnm"></div>
<svg class=ic id="lti1" viewBox="0 0 30 26" fill="none" stroke="#fff" stroke-width="2.4" style="width:26px"><rect x="2" y="2" width="22" height="16" rx="2"/><path d="M8 24h10M13 18v6"/><rect x="18" y="8" width="10" height="14" rx="2" fill="#6c2a8e"/></svg>
<svg class=ic id="lti2" viewBox="0 0 34 26" fill="#fff" style="width:28px"><path d="M3 9h6l7-6v20l-7-6H3z"/><path d="M21 9l8 8M29 9l-8 8" stroke="#fff" stroke-width="2.4"/></svg>
<div class=st>Not Ready</div>`;
L.appendChild(tag);{const nb=L.querySelector('.newsbox');if(nb){const f=document.createElement('div');f.id='lnf';nb.appendChild(f)}}
{const I=[['lvl',347,113,104,104,''],['mus',467,113,104,104,''],['chat',58,249,160,48,'chat'],['emote',242,249,176,48,'emote'],['back',442,249,129,48,'back']];
 const d=document.createElement('div');d.id='lbr';
 d.innerHTML=I.map(([n,x,y,w,h,a])=>`<img src="assets/new/lob/${n}.png" alt="" draggable="false" class="h" ${a?'data-act="'+a+'"':''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">`).join('');
 L.appendChild(d)}

{const O=[10,10],I=[['t1',49,54,283,59,0],['t2',50,123,282,59,0],['row',27,225,328,75,1],['nox',27,316,328,75,1],['play',27,407,328,80,1]];
 const d=document.createElement('div');d.id='lpan';
 d.innerHTML=I.map(([n,x,y,w,h,hv])=>`<img src="assets/new/lob/${n}.png" alt="" draggable="false" class="${hv?'h':''}" ${n=='play'?'data-act="ready"':''} style="left:${x-O[0]}px;top:${y-O[1]}px;width:${w}px;height:${h}px">`).join('');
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
 row.innerHTML='<label>LOBBY LEVEL</label><input id="mil" inputmode="numeric" maxlength="4" autocomplete="off"><label>INFINITE LEVEL</label><input id="mii" inputmode="numeric" maxlength="9" autocomplete="off"><label>INFINITES ELIMINATED</label><input id="mie" inputmode="numeric" maxlength="9" autocomplete="off">';
 const bar=P.querySelector('.b');(bar?bar.parentNode:P).insertBefore(row,bar||null);
 const F={mil:'lv',mii:'il',mie:'el'};
 const fill=()=>{for(const k in F)$('#'+k).value=M[F[k]]};
 for(const k in F)$('#'+k).addEventListener('input',e=>{M[F[k]]=(e.target.value.replace(/\D/g,'')||'0').slice(0,9);save();draw()});
 new MutationObserver(fill).observe(document.getElementById('modp'),{attributes:true,attributeFilter:['class']});fill()}
window.fnInf=()=>M;
})();
