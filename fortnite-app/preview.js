/* Vista previa del articulo (VIEW ITEM / VIEW BUNDLE / PREVIEW TRACK): video o foto a pantalla completa sobre fondo azul-verdoso con particulas */
(function () {
  const stage = document.getElementById('stage'); if (!stage) return;
  const st = document.createElement('style');
  st.textContent = `
  #pvw{position:absolute;left:0;top:calc(var(--ex,0px)/-2);width:2000px;height:calc(921px + var(--ex,0px));z-index:35;display:none;overflow:hidden;background:radial-gradient(ellipse 85% 70% at 82% 0%,#05647f 0,#04415d 38%,#0a2350 70%,#0d1243 100%)}
  #pvw.on{display:block;animation:pvf .3s ease both}
  @keyframes pvf{from{opacity:0}to{opacity:1}}
  #pvw .md{position:absolute;left:50%;top:50%;translate:-50% -50%;height:86%;max-width:1400px;object-fit:contain}
  #pvw video.md{opacity:0;transition:opacity .35s}#pvw video.md.ok{opacity:1}
  #pvw i.pt{position:absolute;width:6px;height:6px;border-radius:50%;background:#5fe0ff;opacity:.6;animation:pvp 6s ease-in-out infinite}
  @keyframes pvp{0%,100%{opacity:.15;translate:0 0}50%{opacity:.8;translate:6px -14px}}
  #pvw .bk{position:absolute;right:calc(50% - 1000px + 112px);bottom:calc(var(--ex,0px)/2 + 56px);width:178px;height:68px;border-radius:14px;background:rgba(214,218,228,.72);display:flex;align-items:center;justify-content:flex-end;padding-right:20px;box-sizing:border-box;cursor:pointer;font:italic 900 29px Montserrat;color:#0b1442;transition:background .15s,transform .12s}
  #pvw .bk:hover{background:rgba(236,239,247,.92)}#pvw .bk:active{transform:scale(.97)}
  #pvw .bk b{position:absolute;left:14px;top:50%;translate:0 -50%;background:#0b0b1a;color:#fff;border-radius:6px;padding:3px 6px;font:900 13px Montserrat;font-style:normal}`;
  document.head.appendChild(st);
  const pv = document.createElement('div'); pv.id = 'pvw';
  let dots = ''; for (let i = 0; i < 16; i++) dots += '<i class="pt" style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (-Math.random() * 6).toFixed(1) + 's;width:' + (3 + Math.random() * 5).toFixed(1) + 'px;height:' + (3 + Math.random() * 5).toFixed(1) + 'px"></i>'; 
  pv.innerHTML = dots + '<div class="bk"><b>ESC</b>BACK</div>';
  stage.appendChild(pv);
  let tm = 0;
  const media = () => {
    const A = window.ITEMS_ALL ? window.ITEMS_ALL() : {}, it = A[window.curItem] || {}, d = it.dyn || {}, i = d.cur || 0;
    const url = (it.iv && it.iv[i]) || it.url || '', img = (d.feat && d.feat[i]) || d.image || it.img || it.image || '';
    return { url, img };
  };
  const open = () => {
    const m = media(); pv.querySelectorAll('.md').forEach((e) => e.remove()); clearTimeout(tm);
    let im = null, vd = null;
    if (m.img) { im = document.createElement('img'); im.className = 'md'; im.alt = ''; im.draggable = false; im.src = m.img; im.onerror = () => im.remove(); pv.insertBefore(im, pv.querySelector('.bk')); }
    if (m.url && !window.__APPLE) {
      vd = document.createElement('video'); vd.className = 'md'; vd.muted = true; vd.loop = true; vd.autoplay = true; vd.playsInline = true; vd.setAttribute('playsinline', ''); vd.src = m.url;
      vd.addEventListener('playing', () => { vd.classList.add('ok'); if (im) im.style.visibility = 'hidden'; });
      vd.addEventListener('error', () => vd.remove());
      pv.insertBefore(vd, pv.querySelector('.bk')); vd.play && vd.play().catch(() => {});
      tm = setTimeout(() => { if (!vd.classList.contains('ok')) { vd.remove(); } }, 4000);
    }
    pv.classList.add('on'); window.SFX && SFX.play('open');
  };
  const close = () => { if (!pv.classList.contains('on')) return; pv.classList.remove('on'); clearTimeout(tm); pv.querySelectorAll('.md').forEach((e) => { try { e.pause && e.pause(); } catch (x) {} e.remove(); }); window.SFX && SFX.play('back'); };
  pv.querySelector('.bk').addEventListener('click', (e) => { e.stopPropagation(); close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pv.classList.contains('on')) { e.stopPropagation(); close(); } }, true);
  new MutationObserver(() => { if (document.body.dataset.screen !== 'detail') close(); }).observe(document.body, { attributes: true, attributeFilter: ['data-screen'] });
  document.addEventListener('click', (e) => {
    if (document.body.dataset.screen !== 'detail' || pv.classList.contains('on')) return;
    const b = document.querySelector('.dbtn.vo'); if (!b) return; const r = b.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) { e.stopPropagation(); e.preventDefault(); open(); }
  }, true);
})();
