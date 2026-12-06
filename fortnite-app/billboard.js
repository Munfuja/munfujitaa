/* Ofertas destacadas con arte propio (Billboard) a pantalla completa en la tienda + fondo del detalle con el tema del producto. */
(function () {
  const stage = document.getElementById('stage'), shop = document.querySelector('.screen[data-screen=shop]'), det = document.querySelector('.screen[data-screen=detail]');
  if (!stage || !shop || !det) return;
  const st = document.createElement('style');
  st.textContent = `
  #bbv{position:absolute;left:0;top:calc(var(--ex,0px)/-2);width:2000px;height:calc(921px + var(--ex,0px));z-index:8;overflow:hidden;pointer-events:none}
  #bbv .bp{position:absolute;left:0;top:0;width:2000px;height:100%;overflow:hidden;background:#0a1a33;visibility:hidden}
  #bbv .ly{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;pointer-events:none;user-select:none}
  #bbv .ly.lg{left:270px;top:auto;bottom:47%;width:680px;height:260px;object-fit:contain;object-position:left bottom}
  #bbv .ly.chl.tight{left:auto;right:0;top:auto;bottom:0;width:auto;height:104%;max-width:62%;object-fit:contain;object-position:right bottom}
  #bbv .bchip{white-space:nowrap;width:auto;transform:translateY(-50%) skewX(0);background:#f6ff1c;position:absolute;left:270px;top:33%;height:34px;line-height:34px;padding:0 14px;border-radius:17px;background:#f6ff1c;color:#111;font:italic 900 19px 'Archivo Black',Montserrat;transform:translateY(-50%)}
  #bbv .bchip.w{background:#fff;color:#111;font:italic 900 20px 'Archivo Black',Montserrat}
  #bbv .cnt{position:absolute;left:270px;top:57.8%;transform:translateY(-50%);font:italic 900 40px 'Archivo Black',Montserrat;color:rgba(214,224,248,.8);white-space:nowrap}
  #bbv .th{position:absolute;left:270px;top:63%;display:flex;gap:8px}
  #bbv .th i{width:100px;height:100px;border-radius:8px;background:rgba(20,22,40,.65) center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.12)}
  #bbv .th i{transition:transform .15s,box-shadow .15s}#bbv .th i:hover{transform:scale(1.08);box-shadow:inset 0 0 0 3px #fff}
  #bbv .vo{position:absolute;left:270px;top:76.6%;width:236px;height:58px;border-radius:12px;background:#f6ff1c;color:#0b0b0b;font:900 26px/58px 'Archivo Black',Montserrat;text-align:center;cursor:pointer;transition:filter .12s,transform .12s}
  #bbv .vo:hover{filter:brightness(1.1);transform:scale(1.04)}
  #bbv .pr{position:absolute;left:548px;top:76.6%;height:58px;display:flex;align-items:center;gap:10px;font:italic 900 42px 'Archivo Black',Montserrat;color:#fff;white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.35)}
  #bbv .pr img{width:34px;height:34px}#bbv .pr s{opacity:.55;text-decoration:line-through}
  #bbv .chev{position:absolute;left:975px;bottom:128px;width:46px;height:30px;cursor:pointer;filter:drop-shadow(0 2px 6px rgba(0,0,0,.4))}
  #bbd_unused{position:absolute;left:80px;top:calc(var(--ex,0px)/-2 + 270px);width:70px;padding:12px 0;border-radius:18px;background:rgba(10,20,50,.45);z-index:9;display:flex;flex-direction:column;align-items:center;gap:20px}
  #bbd.off{display:none}#bbd i{width:12px;height:12px;border-radius:50%;background:rgba(255,255,255,.55);transition:all .2s}#bbd i.on{width:20px;height:20px;background:#fff}
  .screen[data-screen=shop] .fsb{z-index:9}
  #dtheme{position:absolute;left:0;top:calc(var(--ex,0px)/-2);width:2000px;height:calc(921px + var(--ex,0px));pointer-events:none;display:none}
  .screen[data-screen=detail].themed #dtheme{display:block}
  .screen[data-screen=detail].themed::before,.screen[data-screen=detail].themed::after{display:none!important}
  .screen[data-screen=detail].themed>.full{-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2000' height='921' viewBox='0 0 2000 921'%3E%3Crect x='133' y='677' width='685' height='78' rx='14' fill='black'/%3E%3Crect x='135' y='801' width='451' height='68' rx='14' fill='black'/%3E%3Crect x='608' y='801' width='118' height='68' rx='14' fill='black'/%3E%3Crect x='746' y='801' width='67' height='68' rx='14' fill='black'/%3E%3Crect x='1722' y='801' width='129' height='68' rx='14' fill='black'/%3E%3Crect x='1871' y='801' width='68' height='68' rx='14' fill='black'/%3E%3C/svg%3E") 0 0/2000px 921px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2000' height='921' viewBox='0 0 2000 921'%3E%3Crect x='133' y='677' width='685' height='78' rx='14' fill='black'/%3E%3Crect x='135' y='801' width='451' height='68' rx='14' fill='black'/%3E%3Crect x='608' y='801' width='118' height='68' rx='14' fill='black'/%3E%3Crect x='746' y='801' width='67' height='68' rx='14' fill='black'/%3E%3Crect x='1722' y='801' width='129' height='68' rx='14' fill='black'/%3E%3Crect x='1871' y='801' width='68' height='68' rx='14' fill='black'/%3E%3C/svg%3E") 0 0/2000px 921px no-repeat}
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

  // ---- páginas destacadas: van en la lista, justo encima de su sección, y se mueven con el scroll ----
  fetch('data/shop.json?' + Date.now()).then((r) => r.json()).then((j) => {
    const E = (j.entries || []).filter((e) => (e.images || []).some((u) => /Billboard/i.test(u)));
    if (!E.length) return;
    const seen = new Set(), L = E.filter((e) => (seen.has(e.sectionId) ? false : (seen.add(e.sectionId), true)));
    const ov = document.createElement('div'); ov.id = 'bbv'; shop.appendChild(ov);
    const n = (v) => Number(v || 0).toLocaleString('en-US');
    const pages = [];
    L.forEach((e) => {
      const key = 'd_' + (e.offerId || e.order), lay = (e.images || []).filter((u) => /Billboard/i.test(u));
      const cnt = e.kind === 'bundle' ? (e.items.length + (e.tracks || []).length) : 0;
      const th2 = e.items.map((i) => i.icon || i.featured).concat((e.tracks || []).map((t) => t.art)).filter(Boolean).slice(0, 5);
      const pg = document.createElement('div'); pg.className = 'bp';
      const bn = String(e.banner || '').replace(/(\d)(\d{3})\b/, '$1,$2').toUpperCase();
      pg.innerHTML = lay.filter((u) => !/ItemStack|Figure/i.test(u)).map((u) => '<img class="ly ' + (/Logo/i.test(u) ? 'lg' : /BG/i.test(u) ? 'bgl' : 'chl') + '" alt="" src="' + u + '" onload="var r=this.naturalWidth/this.naturalHeight;if(this.classList.contains(\'chl\'))this.classList.add(r>1.55&&r<1.95?\'full\':\'tight\');this.style.opacity=1" style="opacity:0">').join('')
        + (bn ? '<div class="bchip' + (/^NEW$/.test(bn) ? '' : ' w') + '">' + bn + '</div>' : '')
        + (cnt ? '<div class="cnt">' + cnt + ' ITEM BUNDLE</div>' : '')
        + '<div class="th">' + th2.map((u) => '<i style="background-image:url(\'' + u + '\')"></i>').join('') + '</div>'
        + '<div class="vo" data-go2="detail" data-item="' + key + '">VIEW OFFER</div>'
        + '<div class="pr"><img src="assets/ic_vbucks.webp" alt="">' + n(e.finalPrice) + (e.regularPrice > e.finalPrice ? ' <s>' + n(e.regularPrice) + '</s>' : '') + '</div>'
        + '<svg class="chev" viewBox="0 0 46 30"><path d="M5 6l18 18L41 6" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      pg.querySelector('.vo').addEventListener('click', () => { window.__shopItem && window.__shopItem(key); window.curItem = key; }, true);
      ov.appendChild(pg);
      pages.push({ e, pg, sp: null });
    });
    const sc = () => document.getElementById('shopscroll');
    const scale = () => ov.getBoundingClientRect().width / 2000 || 1;
    // la página y su hueco en la lista (justo encima del título de su sección)
    const place = () => {
      pages.forEach((p) => {
        if (p.sp && p.sp.isConnected) return;
        const name = String(p.e.section || '').trim().toUpperCase();
        const h = [...document.querySelectorAll('#shoprow .dsec')].find((x) => x.textContent.trim().toUpperCase() === name);
        if (!h) return;
        const sp = document.createElement('div'); sp.className = 'bbsp'; sp.style.cssText = 'height:calc(921px + var(--ex,0px));margin-bottom:6px'; sp.dataset.bb = '1';
        h.parentNode.insertBefore(sp, h); p.sp = sp;
      });
    };
    pages.forEach((p) => p.pg.querySelector('.chev').addEventListener('click', () => { const s = sc(); if (!s || !p.sp) return; const r = p.sp.getBoundingClientRect(), t = s.getBoundingClientRect(); s.scrollTo({ top: s.scrollTop + (r.bottom - t.top) / scale(), behavior: 'smooth' }); }));
    let to = 0, lastSt = -1;
    const snap = () => {
      const s = sc(); if (!s) return; const k = scale(), H = ov.getBoundingClientRect().height;
      for (const p of pages) {
        if (!p.sp) continue; const dy = p.sp.getBoundingClientRect().top - ov.getBoundingClientRect().top;
        if (dy <= -H || dy >= H) continue;
        const goal = dy < 0 ? (dy < -H * .5 ? dy + H : dy) : (dy > H * .5 ? dy - H : dy);
        s.scrollTo({ top: s.scrollTop + goal / k, behavior: 'smooth' }); return;
      }
    };
    const frame = () => {
      if (document.body.dataset.screen === 'shop') {
        place(); const s = sc(), r0 = ov.getBoundingClientRect(), k = scale(), H = r0.height;
        pages.forEach((p) => {
          if (!p.sp) { p.pg.style.visibility = 'hidden'; return; }
          const dy = p.sp.getBoundingClientRect().top - r0.top, vis = dy > -H && dy < H;
          p.pg.style.visibility = vis ? 'visible' : 'hidden'; p.pg.style.pointerEvents = vis ? 'auto' : 'none';
          if (vis) p.pg.style.transform = 'translateY(' + (dy / k) + 'px)';
        });
        if (s && s.scrollTop !== lastSt) { lastSt = s.scrollTop; clearTimeout(to); to = setTimeout(snap, 160); }
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    // la rueda sobre una página mueve la lista
    ov.addEventListener('wheel', (e) => { const s = sc(); if (s) s.scrollTop += e.deltaY / scale(); }, { passive: true });
  }).catch(() => {});
})();
