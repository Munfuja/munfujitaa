/* Tienda: barra superior con textos (como la versión de PC) en lugar de iconos */
(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  var css = document.createElement('style');
  css.textContent =
    '#txnav{display:none;position:absolute;inset:0;pointer-events:none}' +
    'body[data-screen="shop"] #txnav,body[data-screen="lobby"] #txnav,body[data-screen="locker"] #txnav,body[data-screen="passes"] #txnav,body[data-screen="vbucks"] #txnav,body[data-screen="treasure"] #txnav{display:block}' +
    'body[data-screen="shop"] #nav>img.ic,body[data-screen="lobby"] #nav>img.ic,body[data-screen="locker"] #nav>img.ic,body[data-screen="passes"] #nav>img.ic,body[data-screen="vbucks"] #nav>img.ic,body[data-screen="treasure"] #nav>img.ic,body[data-screen="shop"] #nav>img.tile,body[data-screen="lobby"] #nav>img.tile,body[data-screen="locker"] #nav>img.tile,body[data-screen="passes"] #nav>img.tile,body[data-screen="vbucks"] #nav>img.tile,body[data-screen="treasure"] #nav>img.tile,body[data-screen="shop"] #nav>.hit,body[data-screen="lobby"] #nav>.hit,body[data-screen="locker"] #nav>.hit,body[data-screen="passes"] #nav>.hit,body[data-screen="vbucks"] #nav>.hit,body[data-screen="treasure"] #nav>.hit,' +
    'body[data-screen="shop"] #nav .navlabel,body[data-screen="lobby"] #nav .navlabel,body[data-screen="locker"] #nav .navlabel,body[data-screen="passes"] #nav .navlabel,body[data-screen="vbucks"] #nav .navlabel,body[data-screen="treasure"] #nav .navlabel,body[data-screen="shop"] #nav [data-t="nav.vbucks"],body[data-screen="lobby"] #nav [data-t="nav.vbucks"],body[data-screen="locker"] #nav [data-t="nav.vbucks"],body[data-screen="passes"] #nav [data-t="nav.vbucks"],body[data-screen="vbucks"] #nav [data-t="nav.vbucks"],body[data-screen="treasure"] #nav [data-t="nav.vbucks"],' +
    'body[data-screen="shop"] #shirttile,body[data-screen="lobby"] #shirttile,body[data-screen="locker"] #shirttile,body[data-screen="passes"] #shirttile,body[data-screen="vbucks"] #shirttile,body[data-screen="treasure"] #shirttile,body[data-screen="shop"] #lockl,body[data-screen="lobby"] #lockl,body[data-screen="locker"] #lockl,body[data-screen="passes"] #lockl,body[data-screen="vbucks"] #lockl,body[data-screen="treasure"] #lockl,body[data-screen="shop"] #startile,body[data-screen="lobby"] #startile,body[data-screen="locker"] #startile,body[data-screen="passes"] #startile,body[data-screen="vbucks"] #startile,body[data-screen="treasure"] #startile,' +
    'body[data-screen="shop"] #starsel,body[data-screen="lobby"] #starsel,body[data-screen="locker"] #starsel,body[data-screen="passes"] #starsel,body[data-screen="vbucks"] #starsel,body[data-screen="treasure"] #starsel,body[data-screen="shop"] #starlab{display:none!important},body[data-screen="lobby"] #starlab{display:none!important},body[data-screen="locker"] #starlab{display:none!important},body[data-screen="passes"] #starlab{display:none!important},body[data-screen="vbucks"] #starlab{display:none!important},body[data-screen="treasure"] #starlab{display:none!important}' +
    '#txrow{position:absolute;left:92px;top:69px;transform:translateY(-50%);display:flex;align-items:center;gap:30px;pointer-events:none}' +
    '#txnav .tn{font:800 23px Montserrat,sans-serif;color:#fff;' +
    'text-shadow:0 2px 3px rgba(0,20,60,.35);letter-spacing:.01em;white-space:nowrap;pointer-events:auto;cursor:pointer;' +
    'display:flex;align-items:center;gap:7px;padding:0 4px}' +
    '#txnav .tn.cur{color:#10203c;text-shadow:none;background:var(--pill,rgb(190,206,238));border-radius:12px;height:46px;padding:0 24px;transition:background .5s}' +
    '#txnav .tn img{height:27px;width:auto;display:block}' +
    '#txnav .ti{height:30px;width:auto;opacity:.95;margin-right:6px}';
  css.textContent += 'body[data-screen="passes"] #starlab,body[data-screen="passes"] #starsel{display:none!important}';
  document.head.appendChild(css);
  var box = document.createElement('div');
  box.id = 'txnav';
  var items = [
    ['PLAY', 260, 'lobby'], ['SEASON', 400, ''], ['SHOP', 543, 'shop'],
    ['LOCKER', 690, 'locker'], ['PASSES', 829, 'passes'], ['CREW', 900, ''], ['QUESTS', 964, ''],
    ['COMPETE', 1122, ''], ['CAREER', 1276, '']
  ];
  var h = '<div id="txrow"><img class="ti" src="assets/ic_search.webp" alt=""><img class="ti" src="assets/ic_heart.webp" style="height:26px" alt="">';
  items.forEach(function (it) {
    h += '<div class="tn' + (it[2] === 'shop' ? ' cur' : '') + '"' + (it[2] ? ' data-go="' + it[2] + '"' : '') + '>' +
      (it[3] ? '<img src="' + it[3] + '" alt="">' : '') + it[0] + '</div>';
  });
  h += '<div class="tn" id="txvb"><img src="assets/ic_vbucks.webp" alt=""><span></span></div></div>';
  box.innerHTML = h;
  nav.appendChild(box);
  var CUR = { lobby: 'PLAY', shop: 'SHOP', locker: 'LOCKER', passes: 'PASSES', season: 'SEASON', crew: 'CREW' };
  function cur() {
    var c = CUR[document.body.dataset.screen];
    document.querySelectorAll('#txnav .tn').forEach(function (e) { if (e.id !== 'txvb') e.classList.toggle('cur', e.firstChild && e.textContent.trim() === c); });
  }
  function vb() {
    var s = document.querySelector('#txvb span'), n = document.querySelector('[data-t="nav.vbucks"]');
    if (s && n) s.textContent = n.textContent;
    cur();
  }
  vb();
  new MutationObserver(vb).observe(document.body, { attributes: true, attributeFilter: ['data-screen'] });
  setInterval(vb, 1500);
})();
