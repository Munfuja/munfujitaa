(() => {
  if (window.__fnvx) return; window.__fnvx = 1;
  const KNOWN_URL = 'https://moneyscripts.shop/fortnite-app/data/videos.json';
  const store = { get: () => new Promise((r) => chrome.storage.local.get('fnv', (o) => r(o.fnv || {}))), set: (v) => new Promise((r) => chrome.storage.local.set({ fnv: v }, r)) };
  let D = {}, U = [], seen = {}, known = new Set(), typed = false, n = 0, stop = false, running = false;
  const id = (u) => (String(u).match(/\/item\/([^/]+)\//) || [])[1] || u;

  const p = document.createElement('div'); p.id = 'fnvx-panel';
  p.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:2147483647;width:300px;background:#0d1530;color:#fff;font:13px/1.4 system-ui,sans-serif;padding:10px;border-radius:12px;box-shadow:0 6px 24px #000a;border:1px solid #3a5bd0';
  p.innerHTML = '<a id="fx_h" style="float:right;color:#9bb;cursor:pointer">ocultar</a><b>Video Grabber</b>'
    + '<div id="fx_s" style="margin:6px 0;min-height:36px;color:#cfe3ff">Abre un artículo, espera a que cargue su video y toca el botón.</div>'
    + '<input id="fx_n" placeholder="Nombre del artículo (se llena solo)" style="width:100%;box-sizing:border-box;padding:6px;border-radius:6px;border:0;margin-bottom:6px">'
    + '<button id="fx_a" style="width:100%;background:#7CFF9B;border:0;border-radius:6px;padding:11px;font-weight:800;font-size:14px;color:#052b12;margin-bottom:6px">▶ Capturar TODA la tienda (auto)</button>'
    + '<button id="fx_d" style="width:100%;background:#33d9fe;border:0;border-radius:6px;padding:9px;font-weight:700;margin-bottom:6px">⬇ Descargar videos-nuevos.json</button>'
    + '<button id="fx_v" style="width:100%;background:#ffd23a;border:0;border-radius:6px;padding:11px;font-weight:800;font-size:14px;color:#241a00">Copiar link del video</button>'
    + '<div style="display:flex;gap:6px;margin-top:6px"><button id="fx_c" style="flex:1;background:#33d9fe;border:0;border-radius:6px;padding:7px;font-weight:700">Copiar todos los vistos</button><button id="fx_x" style="background:#ff6b6b;border:0;border-radius:6px;padding:7px;font-weight:700">Borrar</button></div>';
  document.documentElement.appendChild(p);
  const $ = (s) => p.querySelector(s), st = $('#fx_s'), inp = $('#fx_n');
  inp.addEventListener('input', (e) => { if (e.isTrusted) typed = true; });
  $('#fx_h').onclick = () => { p.style.display = 'none'; };

  const badge = (x) => { x = (x || '').trim(); return !x || /^[¡!]|!$|DESCUENTO|V-?BUCKS|MONEDAS|DESAPAREC|DISAPPEAR|LEAVING|\bHOY\b|TODAY|ANIMAD|REACTIV|PERSONALIZ|CUSTOMI|ESTILO|STYLE|NUEV[OA]|^NEW|DESTACAD|OFERTA|^(LOTE|BUNDLE|PACK)$/i.test(x); };
  const ok = (u) => u && u.indexOf('blob:') !== 0 && u.indexOf('/cdn-cgi/image/') < 0 && !/\/png(\?|$)|\.(png|jpe?g|webp)(\?|$)/i.test(u) && /\/(mp4|webm)|\.webm|\.mp4/i.test(u);
  const norm = (u) => u.replace(/\/webm-/, '/mp4-'); // se guarda siempre la versión mp4 (la app usa webm en PC por su cuenta)
  const guess = () => { const e = document.querySelector('[role=dialog] h1,[role=dialog] h2,[aria-modal=true] h1,[aria-modal=true] h2') || document.querySelector('h1'); const t = e && (e.innerText || '').trim(); return t && t.length < 60 && !badge(t) ? t : ''; };
  const counts = () => { let nw = 0, all = 0; Object.values(D).forEach((a) => a.forEach((u) => { all++; if (!known.has(id(u))) nw++; })); U.forEach((u) => { all++; if (!known.has(id(u))) nw++; }); return { nw, all }; };
  const show = (extra) => { const c = counts(); st.innerHTML = '<b>' + c.nw + ' nuevos</b> · ' + c.all + ' capturados' + (known.size ? ' · ' + known.size + ' ya conocidos' : '') + (extra ? '<br>' + extra : ''); };
  const save = () => store.set({ D, U });
  const add = (u0) => { const u = norm(u0), k = id(u); if (seen[k]) return; seen[k] = 1; if (!typed) { const g = guess(); if (g) inp.value = g; } const name = inp.value.trim(); if (name) { (D[name] = D[name] || []); if (!D[name].includes(u)) D[name].push(u); } else U.push(u); n++; show('Último: ' + (name || 'sin nombre')); save(); };
  const scan = () => { document.querySelectorAll('video').forEach((v) => { const s = [v.currentSrc, v.src]; v.querySelectorAll('source').forEach((x) => s.push(x.src)); s.forEach((u) => { if (ok(u)) add(u); }); }); performance.getEntriesByType('resource').forEach((r) => { if (ok(r.name)) add(r.name); }); };

  // video que se está viendo ahora: el que se reproduce; si no, el último que cargó
  const cur = () => { const vs = [].slice.call(document.querySelectorAll('video')), u = (v) => v.currentSrc || v.src; const b = vs.filter((v) => !v.paused && !v.ended && ok(u(v)))[0] || vs.filter((v) => { const r = v.getBoundingClientRect(); return r.width > 40 && ok(u(v)); })[0]; if (b) return u(b); const e = performance.getEntriesByType('resource').filter((r) => ok(r.name)); return e.length ? e[e.length - 1].name : ''; };
  $('#fx_v').onclick = async () => {
    const l = cur(); if (!l) { show('No encuentro ningún video. Abre el artículo y deja que cargue.'); return; }
    const u = norm(l), name = (inp.value || '').trim() || 'SIN NOMBRE';
    (D[name] = D[name] || []); if (!D[name].includes(u)) D[name].push(u); seen[id(u)] = 1; save();
    const t = '"' + name.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '": ["' + u + '"],';
    try { await navigator.clipboard.writeText(t); } catch (e) { prompt('Copia esto:', t); }
    show((known.has(id(u)) ? 'Ya estaba en la app, pero se copió. ' : 'NUEVO copiado: ') + name);
  };

  // salida: solo lo nuevo, listo para pegar
  const lines = (onlyNew) => { const out = []; Object.keys(D).forEach((name) => { const us = D[name].filter((u) => !onlyNew || !known.has(id(u))); if (us.length) out.push('"' + name.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '": [' + us.map((u) => '"' + u + '"').join(', ') + '],'); }); const un = U.filter((u) => !onlyNew || !known.has(id(u))); if (un.length) out.push('// sin nombre: ' + un.join(' ')); return out.join('\n'); };
  $('#fx_c').onclick = async () => { const t = lines(true) || lines(false); if (!t) { show('No hay nada capturado todavía.'); return; } try { await navigator.clipboard.writeText(t); show('Copiado (' + t.split('\n').length + ' líneas). Pégalo en el chat.'); } catch (e) { prompt('Copia esto:', t); } };
  const _unused = () => { const obj = {}; Object.keys(D).forEach((k) => { obj[k] = D[k]; }); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 1)], { type: 'application/json' })); a.download = 'videos-nuevos.json'; a.click(); };
  $('#fx_x').onclick = async () => { D = {}; U = []; seen = {}; n = 0; await store.set({ D, U }); show('Borrado.'); };

  // ---------- modo automático: abre uno por uno los artículos de la tienda, captura su video y al final descarga el JSON con los nuevos ----------
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 70 && r.height > 70; };
  const total = () => Object.values(D).reduce((a, v) => a + v.length, 0) + U.length;
  const cardName = (c) => { const ls = (c.innerText || '').split('\n').map((x) => x.trim()).filter((x) => x && x.length < 50 && !badge(x) && !/^\d[\d.,]*$/.test(x)); return ls[0] || ''; };
  const findCards = () => {
    const set = new Set();
    document.querySelectorAll('img').forEach((im) => {
      if (p.contains(im) || !visible(im)) return;
      if (im.closest('[role=dialog],[aria-modal=true]')) return;
      const c = im.closest('a[href],button,[role=button],[tabindex]:not([tabindex="-1"])') || im.parentElement;
      if (c && !p.contains(c) && visible(c) && c.getBoundingClientRect().width < 900) set.add(c);
    });
    return [...set];
  };
  const keyOf = (c) => { const r = c.getBoundingClientRect(), t = (c.innerText || '').trim().slice(0, 40), im = c.querySelector('img'); return t + '|' + (im ? im.currentSrc || im.src : '') + '|' + (c.getAttribute('href') || ''); };
  const closeIt = async () => {
    const x = document.querySelector('[role=dialog] [aria-label*="close" i],[role=dialog] [aria-label*="cerrar" i],[aria-modal=true] [aria-label*="close" i],[aria-modal=true] [aria-label*="cerrar" i],[aria-label="Close"],[aria-label="Cerrar"]');
    if (x) x.click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
    await sleep(350);
  };
  const download = (onlyNew) => {
    const obj = {};
    Object.keys(D).forEach((k) => { const us = D[k].filter((u) => !onlyNew || !known.has(id(u))); if (us.length && k !== 'SIN NOMBRE') obj[k] = us; });
    const cnt = Object.keys(obj).length;
    if (!cnt) { show('No hay videos nuevos para descargar.'); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 1)], { type: 'application/json' })); a.download = 'videos-nuevos.json'; document.body.appendChild(a); a.click(); a.remove();
    show('Descargado <b>videos-nuevos.json</b> con ' + cnt + ' artículos nuevos.');
  };
  $('#fx_d').onclick = () => download(true);
  $('#fx_a').onclick = async () => {
    if (running) { stop = true; show('Deteniendo…'); return; }
    running = true; stop = false; typed = false; const btn = $('#fx_a'); btn.textContent = '■ Detener';
    const done = new Set(); const startUrl = location.href; let opened = 0, got = 0, noVid = 0, fails = 0;
    try {
      // 1) baja la página para que carguen todos los artículos
      for (let i = 0; i < 40 && !stop; i++) { const h = document.documentElement.scrollHeight; window.scrollTo(0, h); show('Cargando la tienda… (' + findCards().length + ' artículos)'); await sleep(900); if (document.documentElement.scrollHeight === h && i > 4) break; }
      window.scrollTo(0, 0); await sleep(500);
      // 2) abre cada artículo
      for (let round = 0; round < 6 && !stop; round++) {
        const cards = findCards().filter((c) => !done.has(keyOf(c)));
        if (!cards.length) break;
        for (const c of cards) {
          if (stop) break;
          done.add(keyOf(c)); opened++;
          const before = total(); const nm = cardName(c); typed = !!nm; inp.value = nm;
          c.scrollIntoView({ block: 'center' }); await sleep(250);
          try { c.click(); } catch (e) { fails++; continue; }
          let ok2 = false;
          for (let t = 0; t < 14 && !stop; t++) { await sleep(500); scan(); if (total() > before) { ok2 = true; break; } }
          if (ok2) got++; else noVid++;
          show('Artículo ' + opened + ' · con video: <b>' + got + '</b> · sin video: ' + noVid);
          if (location.href !== startUrl && !/item-shop/.test(location.pathname)) { history.back(); await sleep(1500); } else await closeIt();
        }
      }
    } catch (e) { show('Error: ' + (e && e.message || e)); }
    running = false; btn.textContent = '▶ Capturar TODA la tienda (auto)';
    show('Listo. Artículos abiertos: ' + opened + ' · con video: ' + got + ' · sin video: ' + noVid + (opened === 0 ? '<br>No encontré artículos para abrir: dime y lo ajusto.' : '<br>Toca “Descargar videos-nuevos.json”.'));
    if (got) download(true);
  };

  (async () => {
    const o = await store.get(); D = o.D || {}; U = o.U || []; Object.values(D).forEach((a) => a.forEach((u) => { seen[id(u)] = 1; })); U.forEach((u) => { seen[id(u)] = 1; });
    try { const kn = await (await fetch(KNOWN_URL + '?' + Date.now())).json(); Object.values(kn).forEach((a) => [].concat(a).forEach((u) => known.add(id(u)))); } catch (e) { /* sin lista conocida: se copia todo */ }
    performance.getEntriesByType('resource').forEach((r) => { if (ok(r.name)) seen[id(r.name)] = 1; });
    show(); setInterval(scan, 600);
  })();
})();
