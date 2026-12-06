/* Gifting: igual que el cliente nuevo (referencia: video Drake). Logica existente intacta (openC, fnGifts...). */
(function(){
const $=s=>document.querySelector(s),g=$('.screen[data-screen="gift"]');if(!g)return;
const K=.808; // captura 1918x1140 -> escenario 921 de alto
const st=document.createElement('style');st.textContent=`
.screen[data-screen=gift]>.full{content:url(assets/new/bg_blue.jpg);object-fit:cover;object-position:center}
.screen[data-screen=gift]>.full{position:absolute!important;left:0!important;top:calc(var(--ex,0px)/-2)!important;width:2000px!important;height:calc(921px + var(--ex,0px))!important}.screen[data-screen=gift]::before,.screen[data-screen=gift]::after{display:none!important}
.gbg{position:absolute;pointer-events:none;z-index:0}
.gbg.v{inset:auto;left:0;top:calc(var(--ex,0px)/-2);width:2000px;height:calc(921px + var(--ex,0px));background:radial-gradient(ellipse 70% 60% at 100% 0%,rgba(0,22,80,.62),rgba(0,22,80,0) 70%),radial-gradient(ellipse 55% 30% at 78% 100%,rgba(150,215,255,.38),rgba(150,215,255,0) 70%)}
.gbg.p{left:0;top:calc(var(--ex,0px)/-2);width:622px;height:calc(921px + var(--ex,0px));clip-path:polygon(0 0,100% 0,94.5% 100%,0 100%);background:linear-gradient(100deg,#0a4fc2 0%,#1465d4 55%,#1a6fdc 100%);box-shadow:inset -40px 0 60px -30px rgba(0,30,110,.35)}
.screen[data-screen=gift]>.t,.screen[data-screen=gift]>i.gc,.screen[data-screen=gift]>i.gr,.screen[data-screen=gift]>i.gb2,.screen[data-screen=gift]>.gn,.screen[data-screen=gift]>.go,.screen[data-screen=gift]>.gp,.screen[data-screen=gift]>.chip,.screen[data-screen=gift]>.hz{display:none!important}
.screen[data-screen=gift]>.grow{pointer-events:none!important}
body[data-screen=gift] #bgfill{background:url(assets/new/bg_blue.jpg) center/cover no-repeat}
.screen[data-screen=gift]>div[style*=scr_gift_v4]{display:none!important}

#srch>img{display:none!important}
.screen[data-screen=gift]:has(#srch[style*=block]) #gnlst,.screen[data-screen=gift]:has(#srch[style*=block]) .sbar{display:none}
#srch{z-index:5!important}
#srch .sr{left:50px!important;width:488px!important;height:69.5px!important;background:#1275d8;overflow:hidden;transition:left .12s,background .12s}
#srch .sr:hover{left:44px!important;background:#f9f9f9}
#srch .sr>*{position:absolute}
#srch .sr .av{left:0!important;top:0!important;width:69.5px!important;height:69.5px!important;object-fit:cover}
#srch .sr .a{display:none!important}
#srch .sr .b{left:69.5px!important;top:auto!important;bottom:0;width:auto!important;right:0;height:35px!important;background:#0c4a96!important}
#srch .sr .n{left:78px!important;top:7px!important;transform:scaleX(.88)!important;transform-origin:0 0;font:900 22.5px Montserrat,sans-serif!important;color:#fff!important}
#srch .sr:hover .n{color:#10233d!important}
#srch .sr:hover .b{background:#1b78dc!important}
#srch .sr .o{left:78px!important;top:auto!important;bottom:8px;font:italic 900 19px Montserrat,sans-serif!important;color:#c9ecff!important;transform:scaleX(.88)!important;transform-origin:0 50%}
#srch .sr .p{right:52px!important;top:auto!important;bottom:7px;font:italic 900 19px Montserrat,sans-serif!important;color:#7fb3e6!important;transform:none!important}
#srch .sr .c{display:block!important;left:auto!important;right:6px;top:auto!important;bottom:3px;width:30px!important;height:30px!important;background:url(assets/ic_vbucks.webp) center/contain no-repeat!important;opacity:.7;border:0!important}
#srch .none{left:78px!important;top:300px!important;font:900 22px Montserrat!important}
#gsx{left:400px!important;top:226px!important;width:38px!important;height:38px!important;z-index:7!important;border:0!important;background:url(assets/new/x_n2.png) center/contain no-repeat!important}
#gsx:before,#gsx:after{display:none!important}
#gsx:hover{background-image:url(assets/new/x_h2.png)!important}
#itemcv{transform:translateX(289px) translateY(62px)}
.screen[data-screen=gift] #itemcv.holo,.screen[data-screen=gift] #giftart.holo{animation:gnholo .9s ease-out}
#gnalt.holo{animation:gnholo2 .9s ease-out}
@keyframes gnholo2{0%{opacity:0;filter:brightness(3) saturate(0) drop-shadow(0 0 18px #3cf);transform:scaleY(.15)}35%{opacity:.8;filter:brightness(2.2) drop-shadow(0 0 22px #5ff)}100%{opacity:1;filter:none;transform:none}}
@keyframes gnholo{0%{opacity:0;filter:brightness(3) saturate(0) drop-shadow(0 0 18px #3cf);transform:translateX(289px) translateY(62px) scaleY(.15)}35%{opacity:.8;filter:brightness(2.2) hue-rotate(-20deg) drop-shadow(0 0 22px #5ff)}100%{opacity:1;filter:none;transform:translateX(289px) translateY(62px) scaleY(1)}}
#gnalt{transform-origin:50% 100%;position:absolute;left:1355px;top:73px;width:727px;height:727px;object-fit:contain;transition:opacity .25s;filter:drop-shadow(0 18px 24px rgba(0,30,90,.45));display:none;z-index:1;pointer-events:none}
#giftart{left:1440px!important;top:150px!important;width:480px!important;height:600px!important}
#gn{position:absolute;inset:0;pointer-events:none;z-index:3;font-family:'Montserrat','Archivo Black',sans-serif}
#gnalt.sm{left:1549px!important;top:250px!important;width:340px!important;height:340px!important}
#gn .L{position:absolute;left:0;top:0;width:1918px;height:1140px;transform:scale(${K});transform-origin:0 0}
#gn .R{position:absolute;right:0;top:0;width:1918px;height:1140px;transform:scale(${K});transform-origin:100% 0}
#gn .a{position:absolute;white-space:nowrap;color:#fff;font-weight:900;transform-origin:0 0}
#gn .h1{left:54px;top:62px;font-size:66px;letter-spacing:-1px;transform:scaleX(.9)}
#gn .h2{left:54px;top:140px;font-size:32px;transform:scaleX(.9)}
#gn .tab{position:absolute;top:189px;height:64px;width:72px;background:#1a78dc;display:flex;align-items:center;justify-content:center}
#gn .tab.on{background:#18c8ff}#gn .tab svg{width:46px;height:46px}
#gn .all{left:232px;top:196px;font-size:38px;font-style:italic;transform:scaleX(.9)}
#gn .sb{position:absolute;left:62px;top:273px;width:624px;height:64px;background:#1a78dc}
#gn .sb:before{content:"";position:absolute;left:3px;top:3px;width:520px;height:58px;background:#0c3f86;border:3px solid #2a9bf0;box-sizing:border-box}
#gn .sb img{position:absolute;left:530px;top:8px;width:96px;height:48px;object-fit:contain}
#gn .ph{left:78px;top:290px;font-size:24px;color:#2a7fd0;font-weight:800;opacity:1;transform:scaleX(.95)}
#gn .lst{position:absolute;left:0;top:357px;width:700px;height:760px;overflow:hidden}
#gn .row{position:absolute;left:62px;width:604px;height:86px;background:#0d76d6;cursor:pointer;pointer-events:auto;transition:left .12s,background .12s,opacity .3s;overflow:hidden}
#gn .row .av{position:absolute;left:0;top:0;width:86px;height:86px;object-fit:cover;background:#0b3c84}
#gn .row .nm{position:absolute;left:98px;top:6px;font-size:32px;font-weight:900;color:#fff;transform:scaleX(.82);transform-origin:0 0;white-space:nowrap}
#gn .row .bar{position:absolute;left:86px;right:0;bottom:0;height:36px;background:#144371;color:#fff;font:italic 900 24px/36px 'Montserrat';padding-left:10px;transform-origin:0 0;text-shadow:2px 2px 0 rgba(0,40,60,.45)}
#gn .row .bar b{display:inline-block;transform:scaleX(.88);transform-origin:0 50%}
#gn .row .pr{position:absolute;right:58px;top:50px;font:italic 900 24px/36px 'Montserrat';color:#78a3d7}
#gn .row .cn{position:absolute;right:4px;top:44px;width:40px;height:40px}
#gn .row.load .bar b:after{content:"GETTING INFO..."}#gn .row.load .bar b i{display:none}
#gn .row.load{background:#0d4fa5;opacity:.55}
#gn .row.load .sp{position:absolute;right:22px;top:6px;width:30px;height:30px;border:3px solid #2e73c2;border-top-color:#0b3a7c;border-radius:50%;animation:gnsp .8s linear infinite}
@keyframes gnsp{to{transform:rotate(360deg)}}
#gn .row:not(.load) .sp{display:none}
#gn .row.hv{left:54px;background:#f9f9f9}#gn .row.hv .av{filter:none}
#gn .row.hv .nm{color:#000}#gn .row.hv .bar{background:#c0fff5;color:#367b67;text-shadow:2px 2px 0 rgba(30,90,80,.35)}#gn .row.hv .pr{color:#54b3a6}#gn .row.hv .cn{opacity:.5!important}
#gn .row.dis{background:#0a3a78;opacity:.8;cursor:default}
#gn .sbar{position:absolute;left:677px;top:359px;width:14px;height:384px;background:#f4f7fb;border-radius:2px}
#gn .btn{position:absolute;top:1063px;height:47px;background:#5ec2dc;border-radius:10px;color:#0a2f4d;font:900 24px/47px 'Montserrat';text-align:center;pointer-events:auto;cursor:pointer;transition:filter .12s,transform .12s}
#gn .btn:hover{filter:brightness(1.15);transform:translateY(-2px)}
#gn .esc{display:inline-block;width:24px;height:20px;background:#0a2f4d;border-radius:4px;color:#fff;font:900 10px/20px 'Montserrat';vertical-align:middle;margin-right:8px;transform:translateY(-2px)}
#gn .vb{position:absolute;right:124px;top:14px;height:50px;white-space:nowrap;display:flex;align-items:center;justify-content:flex-end;gap:10px}
#gn .vb img{position:static;width:30px;height:30px}
#gn .vb span{font:800 38px/50px 'Montserrat';color:#fff;transform:scaleX(.9);transform-origin:100% 50%}
#gn .pav{position:absolute;right:20px;top:8px;width:90px;height:90px;border-radius:50%;box-sizing:border-box;border:4px solid #fff3;background:#1d6fe0 center top/cover no-repeat;overflow:visible}
#gn .pav i{position:absolute;right:-2px;bottom:-2px;width:28px;height:28px;border-radius:50%;box-sizing:border-box;border:4px solid #ffffffd0;background:#5cff62}
#gn .pnm{position:absolute;right:124px;top:60px;font:800 30px/38px 'Montserrat';color:#fff;white-space:nowrap;display:flex;align-items:center;gap:8px}
#gn .pnm:after{content:"";width:26px;height:22px;border:3px solid #fff;border-radius:3px;box-sizing:border-box;background:linear-gradient(#fff,#fff) center 17px/12px 3px no-repeat}
#gn .it1{left:814px;top:190px;font-size:34px;transform:scaleX(.9)}
#gn .it2{left:814px;top:230px;font-size:20px;transform:scaleX(.95)}
#gn .tag{position:absolute;left:802px;top:266px;height:40px;background:#ffff00;color:#000;font:italic 900 24px/40px 'Montserrat';padding:0 12px}
#gn .tag b{display:inline-block;transform:scaleX(.9);transform-origin:0 50%}
#gn .pc{left:1094px;top:264px;font-size:34px}
#gn .pcc{position:absolute;left:1044px;top:262px;width:42px;height:42px}
#gn .th{position:absolute;top:361px;width:106px;height:136px;background:linear-gradient(#4fd7d0,#2aa7b5);overflow:hidden}
#gn .th img{width:100%;height:100%;object-fit:cover}
#gn .cap{position:absolute;right:62px;top:850px;text-align:right;white-space:nowrap}
#gn .cap .n1{font:600 23px 'Montserrat';color:#fff}
#gn .cap .tg{display:flex;justify-content:flex-end;align-items:center;gap:14px;margin-top:6px}
#gn .cap .tg i{font:italic 900 22px 'Montserrat';color:#3be8e0;transform:scaleX(.9)}
#gn .cap .tg b{display:inline-block;height:30px;padding:0 20px;border:2px solid #3be8e0;background:#0e3a6d;font:italic 900 23px/26px 'Montserrat';color:#3be8e0;transform:skewX(-8deg)}
#gn .cap .tg b span{display:inline-block;transform:skewX(8deg) scaleX(.9)}
#gn .cap .sub2{font:italic 600 22px 'Montserrat';color:#7fc8ff;margin-top:8px;max-width:420px;white-space:normal;margin-left:auto}
#gn .cap .nm2{font:900 44px/1.05 'Montserrat';color:#fff;transform:scaleX(.84);transform-origin:100% 0;margin-top:4px}
#gn .th{cursor:pointer;pointer-events:auto;outline:0 solid #fff;transition:outline-width .1s,transform .12s}
#gn .th:hover{transform:translateY(-3px)}#gn .th.on{outline:4px solid #fff}
#gn .msg{left:1226px;top:520px;font-size:28px;transform:scaleX(.9);text-align:center}
#gn .lb{position:absolute;top:1000px;right:64px;display:none}
#gn .ld{left:1274px;top:520px;font-size:30px;transform:scaleX(.9)}
#gn .pane{transition:opacity .35s}
#gn .pane.off{opacity:0}
`;document.head.appendChild(st);
const n=document.createElement('div');n.id='gn';
const INF='<svg viewBox="0 0 48 48"><path d="M12 14c-6 0-10 4-10 10s4 10 10 10c5 0 8-4 12-10s7-10 12-10c6 0 10 4 10 10s-4 10-10 10c-5 0-8-4-12-10S17 14 12 14z" fill="none" stroke="#fff" stroke-width="5"/></svg>';
const PPL='<svg viewBox="0 0 48 48" fill="#8fc7ff"><circle cx="24" cy="12" r="7"/><path d="M10 38c0-9 6-14 14-14s14 5 14 14z"/><circle cx="9" cy="20" r="5"/><circle cx="39" cy="20" r="5"/></svg>';
n.innerHTML=`<div class=L><div class="a h1">GIFTING</div><div class="a h2" id="gnleft" style="color:#cfeeff">5 / 5 DAILY GIFTS LEFT</div>
<img src="assets/new/tabs.png" alt="" style="position:absolute;left:54px;top:189px;width:144px;height:67px"><div class="a all">ALL</div>
<div class=sb><img src="assets/new/ic_search.png" alt=""></div><div class="a ph" id="gnph">ENTER DISPLAY NAME</div>
<div class=lst id="gnlst"></div><div class=sbar></div>
<div class="pane off" id="gnpane">
<div class="a it1" id="gnt"></div><div class="a it2" id="gno"></div><div class=tag id="gntag"><b></b></div>
<img class=pcc src="assets/new/coin.png" alt=""><div class="a pc" id="gnpc"></div><div id="gnths"></div></div>
</div>
<div class=R><div class=pav id="gnav"><i></i></div><div class=pnm id="gnnm"></div><div class=vb><img src="assets/ic_vbucks.webp" alt=""><span id="gnvb">0</span></div>
<div class="cap pane off" id="gncap"><div class=n1></div><div class=tg><i></i><b><span></span></b></div><div class=nm2></div><div class=sub2></div></div>
<div class="a ld" id="gnld" style="display:none"></div><div class="a msg" id="gnmsg" style="display:none"></div>
<div class=btn style="left:1461px;width:249px" id="gnpol">GIFTING POLICY</div>
<div class=btn style="left:1735px;width:161px;pointer-events:auto" id="gnback"><span class=esc>ESC</span>BACK</div></div>`;
g.appendChild(n);{const f=g.querySelector('.full');['v','p'].reverse().forEach(c=>{const d=document.createElement('div');d.className='gbg '+c;f?f.after(d):g.prepend(d)})}
const rows=[],lst=$('#gnlst'),EX=[['RAFITAXPV','assets/pa0.webp'],['HenryRubio09','assets/pa1.webp']];
const T=()=>(window.TEXTS&&TEXTS.gif)||{};
for(let i=0;i<8;i++){const r=document.createElement('div');r.className='row load';r.style.top=(i*96)+'px';
 r.innerHTML=`<img class=av src="${i<6?'assets/gav'+i+'.webp':EX[i-6][1]}" alt=""><div class=nm></div><div class=bar><b></b></div><span class=pr></span><img class=cn src="assets/vbuck.webp" alt="" style="opacity:.42"><i class=sp></i>`;
 r.onclick=()=>{if(r.classList.contains('load')||r.classList.contains('dis'))return;if(i<6){const z=g.querySelectorAll('.grow')[i];z&&z.click()}else window.__openC&&window.__openC(EX[i-6][0],EX[i-6][1])};
 lst.appendChild(r);rows.push(r)}
rows.forEach(r=>{r.onmouseenter=()=>r.classList.add('hv');r.onmouseleave=()=>r.classList.remove('hv')});
const fmt=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,',');
let loaded=false;
function sync(){const t=T(),it=window.__itm||{},nn=it.n||1,price=+String(it.price||0).replace(/\D/g,'');
 rows.forEach((r,i)=>{r.querySelector('.nm').textContent=i<6?(t['r'+i+'n']||''):EX[i-6][0];
  r.querySelector('.bar b').innerHTML=loaded?'<i>0/'+nn+' ITEMS OWNED</i>':'';
  r.querySelector('.pr').textContent=loaded?fmt(price):''});
 const v=$('[data-t="nav.vbucks"]');$('#gnvb').textContent=v?v.textContent.trim():'0';
 {let A={};try{A=JSON.parse(localStorage.getItem('fn_avatar')||'{}')}catch(e){}const a=$('#gnav');a.style.backgroundColor=A.color||'#1d6fe0';a.style.backgroundImage='url("'+(A.icon||'assets/avatar.webp')+'")';const nm=$('[data-t="player.name"]');$('#gnnm').textContent=nm?nm.textContent.trim():''}
 $('#gnt').textContent=String(it.nameRaw||it.title||'').toUpperCase();$('#gno').textContent='0/'+nn+' ITEMS OWNED';$('#gnpc').textContent=fmt(price);
 const tg=$('#gntag'),d=it.reg?it.reg-price:0;if(d>0){tg.style.display='';tg.firstChild.textContent=fmt(d)+' V-BUCKS OFF';$('#gnpc').style.left=(814+tg.firstChild.textContent.length*14+70)+'px';$('.pcc',n).style.left=(814+tg.firstChild.textContent.length*14+20)+'px'}else{tg.style.display='none';$('#gnpc').style.left='880px';$('.pcc',n).style.left='820px'}
 const th=(it.dyn&&it.dyn.thumbs)||[];{const h=th.slice(0,8).map((u,i)=>`<div class=th style="left:${811+120*(i%4)}px;top:${361+150*Math.floor(i/4)}px"><img src="${u}" alt=""></div>`).join('');const el=$('#gnths');if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h;el.querySelectorAll('.th').forEach((t,k)=>t.classList.toggle('on',k===idx&&th.length>1))}}}
setInterval(sync,500);sync();
let SH=null;fetch('data/shop.json').then(r=>r.json()).then(j=>{SH={};(j.entries||[]).forEach(e=>{SH[e.name]=e})}).catch(()=>{});
const TY={outfit:'OUTFIT',backpack:'BACK BLING',pickaxe:'HARVESTING TOOL',glider:'GLIDER',emote:'EMOTE',wrap:'WRAP',music:'JAM TRACK',pet:'PET',contrail:'CONTRAIL',loadingscreen:'LOADING SCREEN',spray:'SPRAY',toy:'TOY'};
const RC={icon:'ICON SERIES',uncommon:'UNCOMMON',rare:'RARE',epic:'EPIC',legendary:'LEGENDARY',common:'COMMON',starwars:'STAR WARS SERIES',gaminglegends:'GAMING LEGENDS SERIES'};
let idx=0,cyc=null;
const alt=document.createElement('img');alt.id='gnalt';alt.alt='';(g.querySelector('.full')||g).after(alt);
function items(){const it=window.__itm||{},e=SH&&SH[it.nameRaw];return (e&&e.items)||((it.title||it.nameRaw)?[{type:String(it.sub||'outfit').toLowerCase(),name:it.nameRaw||it.title,rarity:'rare'}]:[])}
function show(i,fx){const L=items(),cap=$('#gncap');idx=i;const m=L[i];
 if(!m){cap.style.display='none';return}cap.style.display='';
 cap.querySelector('.n1').textContent=(i+1)+' of '+L.length;
 cap.querySelector('.tg i').textContent=TY[m.type]||String(m.type||'').toUpperCase();
 cap.querySelector('.tg b span').textContent=m.series?String(m.series).toUpperCase():(RC[m.rarity]||String(m.rarity||'').toUpperCase());
 cap.querySelector('.nm2').textContent=String(m.name||'').toUpperCase();
 {const it=window.__itm||{};const d=(i===0&&it.desc)?String(it.desc).trim():'';cap.querySelector('.sub2').textContent=d.length>0&&d.length<60?d:''}
 const cv=$('#itemcv'),ga=$('#giftart'),extra=[...g.querySelectorAll('canvas,video')],it0=window.__itm||{},E=SH&&SH[it0.nameRaw],real=!!(E&&E.items&&E.items.length),hasVid=!!it0.url&&i===0&&!(window.__vfail&&window.__vfail(it0.url));
 if(real&&!hasVid){[cv,ga,...extra].forEach(e=>{if(e)e.style.visibility='hidden'});const u=(m.type==='outfit'?(m.featured||m.icon):(m.icon||m.featured))||E.image||'';alt.className=(m.type==='outfit'&&m.featured)?'':'sm';if(alt.dataset.u!==u){alt.dataset.u=u;alt.style.opacity=0;alt.onload=()=>{alt.style.opacity=1};alt.src=u}alt.style.display='block'}
 else{alt.style.display='none';[cv,ga,...extra].forEach(e=>{if(e)e.style.visibility=''})}
 if(fx){[cv,ga,alt].forEach(el=>{if(!el)return;el.classList.remove('holo');void el.offsetWidth;el.classList.add('holo')})}
 [...n.querySelectorAll('.th')].forEach((t,k)=>t.classList.toggle('on',k===i&&L.length>1))}
function cycle(on){clearInterval(cyc);if(!on)return;cyc=setInterval(()=>{if(document.body.dataset.screen!=='gift'||!loaded)return;const L=items();if(L.length>1)show((idx+1)%L.length,true)},3200)}
n.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.th');if(t){const k=[...n.querySelectorAll('.th')].indexOf(t);show(k,true);cycle(true)}});
let tm=[];
function enter(){tm.forEach(clearTimeout);tm=[];if(window.__gflt)window.__gflt();const sx=$('#gsx');if(sx)sx.style.display='none';const sr0=$('#srch');if(sr0){sr0.style.display='none';sr0.querySelectorAll('.sr').forEach(e=>e.remove())};loaded=false;rows.forEach(r=>r.classList.add('load'));$('#gnpane').classList.add('off');$('#gncap').classList.add('off');$('#gnld').style.display='none';$('#gnld').style.display='none';cycle(false);sync();
 tm.push(setTimeout(()=>{$('#gnmsg').style.display='none';$('#gnld').style.display='none'},800));
 tm.push(setTimeout(()=>{loaded=true;$('#gnld').style.display='none';$('#gnpane').classList.remove('off');$('#gncap').classList.remove('off');show(0,false);cycle(true);rows.forEach((r,i)=>tm.push(setTimeout(()=>{r.classList.remove('load');sync()},i*110)));sync()},1900))}
new MutationObserver(()=>{if(document.body.dataset.screen==='gift')enter()}).observe(document.body,{attributes:true,attributeFilter:['data-screen']});
// buscador existente (#gsin) encima de la caja nueva
const si=$('#gsin');if(si){si.style.cssText+=`;left:${62*K+8}px!important;top:${281*K}px!important;width:${500*K}px!important;height:${48*K}px!important;color:#6fb8ff!important;font:900 ${24*K}px Montserrat,sans-serif!important;z-index:6!important`;
 let lastq='';const flt=()=>{const q=si.value.trim().toLowerCase();lastq=si.value;$('#gnph').style.display=(q||document.activeElement===si)?'none':'';let y=0;rows.forEach((r,i)=>{const m=!q||(i<6?(T()['r'+i+'n']||''):EX[i-6][0]).toLowerCase().includes(q);r.style.display=m?'':'none';r.style.top=(m?y:i*96)+'px';if(m)y+=96})};
 si.addEventListener('input',flt);setInterval(()=>{if(si.value!==lastq)flt()},150);window.__gflt=()=>{si.value='';flt()};
 si.addEventListener('focus',()=>$('#gnph').style.display='none');si.addEventListener('blur',()=>{if(!si.value)$('#gnph').style.display=''})}
new MutationObserver(()=>{const sr=$('#srch');if(!sr)return;sr.querySelectorAll('.sr').forEach((d,i)=>{const t=(289+77.6*i)+'px';if(d.style.top!==t)d.style.top=t})}).observe($('#srch')||document.body,{childList:true,subtree:true});
$('#gnback').onclick=()=>window.go&&go('detail');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.dataset.screen==='gift')go('detail')});
})();
