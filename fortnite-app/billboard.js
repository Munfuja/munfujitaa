/* Ofertas destacadas con arte propio (Billboard) a pantalla completa en la tienda + fondo del detalle con el tema del producto. */
(function () {
  const stage = document.getElementById('stage'), shop = document.querySelector('.screen[data-screen=shop]'), det = document.querySelector('.screen[data-screen=detail]');
  if (!stage || !shop || !det) return;
  const st = document.createElement('style');
  st.textContent = `
  #bbv{position:absolute;left:0;top:calc(var(--ex,0px)/-2);width:2000px;height:calc(921px + var(--ex,0px));z-index:8;overflow:hidden;pointer-events:none}
  #bbv .bp{position:absolute;left:0;top:0;width:2000px;height:100%;overflow:hidden;background:#0a1a33;visibility:hidden}
  #bbv .ly.bgl{transform:translate(calc(var(--px,0)*-8px),calc(var(--py,0)*-6px)) scale(1.05)}
  #bbv .ly.chl{transform:translate(calc(var(--px,0)*-22px),calc(var(--py,0)*-12px)) scale(1.03);animation:bbfl 6s ease-in-out infinite}
  #bbv .ly.lg{transform:translate(calc(var(--px,0)*-14px),calc(var(--py,0)*-8px))}
  @keyframes bbfl{50%{translate:0 -8px}}
  .screen[data-screen=shop]>.gl{background:rgba(255,255,255,.24)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
  #bbv .ly{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;pointer-events:none;user-select:none}
  #bbv .ly.lg{left:270px;top:auto;bottom:47%;width:680px;height:205px;object-fit:contain;object-position:left bottom}
  #bbv .ly.chl{object-fit:contain;object-position:right bottom}
  #shoprail{z-index:12!important}
  #bbv .ly.chl.tight{left:auto;right:0;top:auto;bottom:0;width:auto;height:104%;max-width:62%;object-fit:contain;object-position:right bottom}
  #bbv .bchip{top:calc((921px + var(--ex,0px))*.53 - var(--lgh,160px) - 56px)!important;white-space:nowrap;width:auto;transform:translateY(-50%) skewX(0);background:#f6ff1c;position:absolute;left:270px;top:33%;height:34px;line-height:34px;padding:0 14px;border-radius:17px;background:#f6ff1c;color:#111;font:italic 900 19px 'Archivo Black',Montserrat;transform:translateY(-50%)}
  #bbv .bchip.w{background:#fff;color:#111;font:italic 900 20px 'Archivo Black',Montserrat}
  #bbv .cnt{position:absolute;left:270px;top:57.8%;transform:translateY(-50%);font:italic 900 40px 'Archivo Black',Montserrat;color:rgba(214,224,248,.8);white-space:nowrap}
  #bbv .th{position:absolute;left:270px;top:63%;display:flex;gap:8px}
  #bbv .th i{width:100px;height:100px;border-radius:9px;background:center/cover no-repeat,linear-gradient(var(--tc),color-mix(in srgb,var(--tc) 70%,#000));box-shadow:inset 0 0 0 3px rgba(0,0,0,.85)}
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
  .screen[data-screen=detail].themed>.full{display:none!important}
  .screen[data-screen=detail].themed::before,.screen[data-screen=detail].themed::after{display:none!important}
  .screen[data-screen=detail]>.full{-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2000' height='921' viewBox='0 0 2000 921'%3E%3Cpath fill-rule='evenodd' d='M0 0H2000V921H0ZM147 677H804Q818 677 818 691V741Q818 755 804 755H147Q133 755 133 741V691Q133 677 147 677ZM149 801H572Q586 801 586 815V855Q586 869 572 869H149Q135 869 135 855V815Q135 801 149 801ZM622 801H712Q726 801 726 815V855Q726 869 712 869H622Q608 869 608 855V815Q608 801 622 801ZM760 801H799Q813 801 813 815V855Q813 869 799 869H760Q746 869 746 855V815Q746 801 760 801ZM1726 801H1848Q1862 801 1862 815V855Q1862 869 1848 869H1726Q1712 869 1712 855V815Q1712 801 1726 801ZM1885 801H1925Q1939 801 1939 815V855Q1939 869 1925 869H1885Q1871 869 1871 855V815Q1871 801 1885 801Z'/%3E%3C/svg%3E") 0 0/2000px 921px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2000' height='921' viewBox='0 0 2000 921'%3E%3Cpath fill-rule='evenodd' d='M0 0H2000V921H0ZM147 677H804Q818 677 818 691V741Q818 755 804 755H147Q133 755 133 741V691Q133 677 147 677ZM149 801H572Q586 801 586 815V855Q586 869 572 869H149Q135 869 135 855V815Q135 801 149 801ZM622 801H712Q726 801 726 815V855Q726 869 712 869H622Q608 869 608 855V815Q608 801 622 801ZM760 801H799Q813 801 813 815V855Q813 869 799 869H760Q746 869 746 855V815Q746 801 760 801ZM1726 801H1848Q1862 801 1862 815V855Q1862 869 1848 869H1726Q1712 869 1712 855V815Q1712 801 1726 801ZM1885 801H1925Q1939 801 1939 815V855Q1939 869 1925 869H1885Q1871 869 1871 855V815Q1871 801 1885 801Z'/%3E%3C/svg%3E") 0 0/2000px 921px no-repeat}
  .screen[data-screen=detail]{--bt:#b7e4ff;--bt2:#aab9f4}
  .dbtn{position:absolute;border-radius:14px;pointer-events:none;box-shadow:0 2px 0 rgba(0,0,0,.12)}
  .dbtn.pc{left:135px;top:801px;width:451px;height:68px;background:#faff1d}
  .dbtn.gf{left:608px;top:801px;width:118px;height:68px;background:var(--bt)}
  .dbtn.tu{left:746px;top:801px;width:67px;height:68px;background:var(--bt);display:flex;align-items:center;justify-content:center}
  .dbtn.vo{left:133px;top:677px;width:685px;height:78px;background:linear-gradient(90deg,var(--bt2),var(--bt))}
  .dbtn.bk{left:1712px;top:801px;width:150px;height:68px;background:color-mix(in srgb,var(--bt) 80%,transparent)}
  .dbtn.bk::before{content:'ESC';position:absolute;left:14px;top:50%;translate:0 -50%;background:#0b0b1a;color:#fff;border-radius:6px;padding:3px 6px;font:900 13px Montserrat}
  .screen[data-screen=detail] [data-t="det.det13"]{left:1780px!important}
  #dynart,#ptbigD,#ptbigG,#gart,body.owneditem #dynart{animation:bbfade .3s ease both!important}.screen.play .pack{animation:bbfade .35s ease both!important}@keyframes bbfade{from{opacity:0}to{opacity:1}}
  .fsb2{translate:0 calc(var(--ex,0px)/2)}.fst2{translate:0 calc(var(--ex,0px)/-2)}
  `;
  document.head.appendChild(st);


  // ---- botones del detalle dibujados (no imagen) + UI pegada a los bordes ----
  (() => {
    const mk = (c, h) => { const d = document.createElement('div'); d.className = 'dbtn ' + c; d.innerHTML = h || ''; return d; };
    const after = det.querySelector('.full') || det.firstChild;
    [mk('vo'), mk('pc'), mk('gf'), mk('tu', '<svg width="34" height="32" viewBox="0 0 34 32"><path d="M2 14h6v16H2zM10 14l7-12c3 0 5 2 4 6l-1 4h10c2 0 3 2 3 4l-2 12c-1 2-2 2-4 2H10z" fill="#0b0b1a"/></svg>'), mk('bk')].forEach((b) => after.after(b));
    const skip = new Set(['itemvid', 'itemcv', 'ptbg', 'ptbigD', 'dtheme']);
    const anchor = () => [...det.children].forEach((e) => {
      if (e.classList.contains('dbtn')) { e.dataset.an = 1; e.classList.add('fsb2'); return; }
      if (e.dataset.an || skip.has(e.id) || e.classList.contains('full') || /^(VIDEO|CANVAS|IMG)$/.test(e.tagName)) return;
      const t = e.id === 'thumbs' ? 400 : parseFloat(e.style.top); if (isNaN(t)) return; e.dataset.an = 1;
      e.classList.add(t < 300 ? 'fst2' : 'fsb2');
    });
    anchor(); setTimeout(anchor, 800);
  })();

  // ---- tema del detalle ----
  const th = document.createElement('div'); th.id = 'dtheme'; det.insertBefore(th, det.firstChild);
  const hx = (c) => (c && /^[0-9a-f]{6}/i.test(c) ? '#' + c.slice(0, 6) : null);
  const theme = () => {
    const it = window.ITEMS_ALL && window.ITEMS_ALL()[window.curItem], d = it && it.dyn;
    if (document.body.dataset.screen !== 'detail' && document.body.dataset.screen !== 'gift') return;
    if (!d || (!d.bg && !hx(d.cols && d.cols[0]))) { det.classList.remove('themed'); det.style.removeProperty('--bt'); det.style.removeProperty('--bt2'); return; }
    { const c = hx(d.cols && d.cols[0]) || '#2a58c8', mixw = (h, k) => { const n = parseInt(h.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255, f = (v) => Math.round(v + (255 - v) * k); return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')'; }; det.style.setProperty('--bt', mixw(c, .78)); det.style.setProperty('--bt2', mixw(c, .66)); }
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
      const un = []; e.items.forEach((i) => { if (!un.some((x) => x.name === i.name)) un.push(i); });
      const cnt = e.kind === 'bundle' ? (un.length + (e.tracks || []).length) : 0;
      const th2 = un.map((i) => i.icon || i.featured).concat((e.tracks || []).map((t) => t.art)).filter(Boolean).slice(0, 5);
      const tc = (e.colors && e.colors.color1 && /^[0-9a-f]{6}/i.test(e.colors.color1)) ? '#' + e.colors.color1.slice(0, 6) : '#3a3f55';
      const pg = document.createElement('div'); pg.className = 'bp';
      const bn = String(e.banner || '').replace(/(\d)(\d{3})\b/, '$1,$2').toUpperCase();
      pg.innerHTML = lay.filter((u) => !/ItemStack|Figure/i.test(u)).map((u) => '<img class="ly ' + (/Logo/i.test(u) ? 'lg' : /BG/i.test(u) ? 'bgl' : 'chl') + '" alt="" src="' + u + '" onload="var r=this.naturalWidth/this.naturalHeight;if(this.classList.contains(\'chl\'))this.classList.add(r>1.55&&r<1.95?\'full\':\'tight\');if(this.classList.contains(\'lg\'))this.parentNode.style.setProperty(\'--lgh\',Math.min(205,680*this.naturalHeight/this.naturalWidth)+\'px\');this.style.opacity=1" style="opacity:0">').join('')
        + (bn ? '<div class="bchip' + (/^NEW$/.test(bn) ? '' : ' w') + '">' + bn + '</div>' : '')
        + (cnt ? '<div class="cnt">' + cnt + ' ITEM BUNDLE</div>' : '')
        + '<div class="th" style="--tc:' + tc + '">' + th2.map((u) => '<i style="background-image:url(\'' + u + '\'),linear-gradient(var(--tc),color-mix(in srgb,var(--tc) 70%,#000))"></i>').join('') + '</div>'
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
    document.addEventListener('mousemove', (e) => { if (document.body.dataset.screen !== 'shop') return; ov.style.setProperty('--px', (e.clientX / innerWidth - .5) * 2); ov.style.setProperty('--py', (e.clientY / innerHeight - .5) * 2); }, { passive: true });
    // la rueda sobre una página mueve la lista
    ov.addEventListener('wheel', (e) => { const s = sc(); if (s) s.scrollTop += e.deltaY / scale(); }, { passive: true });
  }).catch(() => {});
})();
