/* Ofertas destacadas con arte propio (Billboard) a pantalla completa en la tienda + fondo del detalle con el tema del producto. */
(function () {
  const stage = document.getElementById('stage'), shop = document.querySelector('.screen[data-screen=shop]'), det = document.querySelector('.screen[data-screen=detail]');
  if (!stage || !shop || !det) return;
  const st = document.createElement('style');
  st.textContent = `
  #bbv{position:absolute;left:0;top:calc(var(--ex,0px)/-2);width:2000px;height:calc(921px + var(--ex,0px));z-index:8;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;background:#0a1a33;transition:translate .55s cubic-bezier(.6,0,.2,1),opacity .4s}
  #bbv::-webkit-scrollbar{display:none}#bbv.off{translate:0 -105%;opacity:0;pointer-events:none}
  #bbv .bp{position:relative;width:2000px;height:calc(921px + var(--ex,0px));scroll-snap-align:start;overflow:hidden}
  #bbv .ly{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;pointer-events:none;user-select:none}
  #bbv .chip{white-space:nowrap;position:absolute;left:270px;top:33%;height:34px;line-height:34px;padding:0 14px;border-radius:17px;background:#f6ff1c;color:#111;font:italic 900 19px 'Archivo Black',Montserrat;transform:translateY(-50%)}
  #bbv .chip.w{background:#fff;color:#111;font:italic 900 20px 'Archivo Black',Montserrat}
  #bbv .cnt{position:absolute;left:270px;top:57.8%;transform:translateY(-50%);font:italic 900 40px 'Archivo Black',Montserrat;color:rgba(214,224,248,.8);white-space:nowrap}
  #bbv .th{position:absolute;left:270px;top:63%;display:flex;gap:8px}
  #bbv .th i{width:100px;height:100px;border-radius:8px;background:rgba(20,22,40,.65) center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.12)}
  #bbv .vo{position:absolute;left:270px;top:76.6%;width:236px;height:58px;border-radius:12px;background:#f6ff1c;color:#0b0b0b;font:900 26px/58px 'Archivo Black',Montserrat;text-align:center;cursor:pointer;transition:filter .12s,transform .12s}
  #bbv .vo:hover{filter:brightness(1.1);transform:scale(1.04)}
  #bbv .pr{position:absolute;left:548px;top:76.6%;height:58px;display:flex;align-items:center;gap:10px;font:italic 900 42px 'Archivo Black',Montserrat;color:#fff;white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.35)}
  #bbv .pr img{width:34px;height:34px}#bbv .pr s{opacity:.55;text-decoration:line-through}
  #bbv .chev{position:absolute;left:975px;bottom:128px;width:46px;height:30px;cursor:pointer;filter:drop-shadow(0 2px 6px rgba(0,0,0,.4))}
  #bbd{position:absolute;left:80px;top:calc(var(--ex,0px)/-2 + 270px);width:70px;padding:12px 0;border-radius:18px;background:rgba(10,20,50,.45);z-index:9;display:flex;flex-direction:column;align-items:center;gap:20px}
  #bbd.off{display:none}#bbd i{width:12px;height:12px;border-radius:50%;background:rgba(255,255,255,.55);transition:all .2s}#bbd i.on{width:20px;height:20px;background:#fff}
  .screen[data-screen=shop] .fsb{z-index:9}
  #dtheme{position:absolute;left:0;top:calc(var(--ex,0px)/-2);width:2000px;height:calc(921px + var(--ex,0px));pointer-events:none;display:none}
  .screen[data-screen=detail].themed #dtheme{display:block}
  .screen[data-screen=detail].themed>.full,.screen[data-screen=detail].themed::before,.screen[data-screen=detail].themed::after{display:none!important}
  `;
  document.head.appendChild(st);

  // ---- tema del detalle ----
  const th = document.createElement('div'); th.id = 'dtheme'; det.insertBefore(th, det.firstChild);
  const hx = (c) => (c && /^[0-9a-f]{6}/i.test(c) ? '#' + c.slice(0, 6) : null);
  const theme = () => {
    const it = window.ITEMS_ALL && window.ITEMS_ALL()[window.curItem], d = it && it.dyn;
    if (document.body.dataset.screen !== 'detail' && document.body.dataset.screen !== 'gift') return;
    if (!d || (!d.bg && !hx(d.cols && d.cols[0]))) { det.classList.remove('themed'); return; }
    const a = hx(d.cols && d.cols[0]) || '#2a58c8', b = hx(d.cols && d.cols[1]) || '#06122e';
    th.style.background = (d.bg ? 'linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,0,0,0) 55%),url("' + d.bg + '") center/cover no-repeat,' : 'radial-gradient(ellipse 70% 75% at 68% 55%,' + a + ',' + b + ' 100%),') + b;
    det.classList.add('themed');
  };
  new MutationObserver(() => setTimeout(theme, 30)).observe(document.body, { attributes: true, attributeFilter: ['data-screen'] });
  document.addEventListener('click', () => setTimeout(theme, 60), true);

  // ---- páginas destacadas ----
  fetch('data/shop.json?' + Date.now()).then((r) => r.json()).then((j) => {
    const E = (j.entries || []).filter((e) => (e.images || []).some((u) => /Billboard/i.test(u)));
    if (!E.length) return;
    const ov = document.createElement('div'); ov.id = 'bbv';
    const dots = document.createElement('div'); dots.id = 'bbd';
    const n = (v) => Number(v || 0).toLocaleString('en-US');
    E.forEach((e, k) => {
      const key = 'd_' + (e.offerId || e.order), lay = (e.images || []).filter((u) => /Billboard/i.test(u));
      const cnt = e.kind === 'bundle' ? (e.items.length + (e.tracks || []).length) : 0;
      const th2 = e.items.map((i) => i.icon || i.featured).concat((e.tracks || []).map((t) => t.art)).filter(Boolean).slice(0, 5);
      const pg = document.createElement('div'); pg.className = 'bp';
      const bn = String(e.banner || '').replace(/(\d)(\d{3})\b/, '$1,$2').toUpperCase();
      pg.innerHTML = lay.map((u) => '<img class="ly" alt="" src="' + u + '">').join('')
        + (bn ? '<div class="chip' + (/^NEW$/.test(bn) ? '' : ' w') + '">' + bn + '</div>' : '')
        + (cnt ? '<div class="cnt">' + cnt + ' ITEM BUNDLE</div>' : '')
        + '<div class="th">' + th2.map((u) => '<i style="background-image:url(\'' + u + '\')"></i>').join('') + '</div>'
        + '<div class="vo" data-go2="detail" data-item="' + key + '">VIEW OFFER</div>'
        + '<div class="pr"><img src="assets/ic_vbucks.webp" alt="">' + n(e.finalPrice) + (e.regularPrice > e.finalPrice ? ' <s>' + n(e.regularPrice) + '</s>' : '') + '</div>'
        + '<svg class="chev" viewBox="0 0 46 30"><path d="M5 6l18 18L41 6" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      pg.querySelector('.vo').addEventListener('click', () => { window.__shopItem && window.__shopItem(key); window.curItem = key; }, true);
      pg.querySelector('.chev').onclick = () => (k < E.length - 1 ? pg.nextElementSibling.scrollIntoView({ behavior: 'smooth' }) : dismiss());
      ov.appendChild(pg); dots.appendChild(document.createElement('i'));
    });
    dots.appendChild(document.createElement('i'));
    shop.appendChild(ov); shop.appendChild(dots);
    const dis = dots.children;
    const upd = () => { const h = ov.clientHeight || 1, i = Math.round(ov.scrollTop / h); [...dis].forEach((d, x) => d.classList.toggle('on', x === (ov.classList.contains('off') ? dis.length - 1 : i))); };
    const dismiss = () => { ov.classList.add('off'); dots.classList.add('off'); };
    const reset = () => { ov.classList.remove('off'); dots.classList.remove('off'); ov.scrollTop = 0; upd(); };
    ov.addEventListener('scroll', upd, { passive: true });
    ov.addEventListener('wheel', (e) => { if (e.deltaY > 0 && ov.scrollTop + ov.clientHeight >= ov.scrollHeight - 4) dismiss(); }, { passive: true });
    window.__bbShow = reset;
    let prev = document.body.dataset.screen;
    new MutationObserver(() => { const c = document.body.dataset.screen; if (c === 'shop' && prev !== 'detail' && prev !== 'gift') reset(); prev = c; }).observe(document.body, { attributes: true, attributeFilter: ['data-screen'] });
    if (document.body.dataset.screen === 'shop') reset(); else upd();
  }).catch(() => {});
})();
