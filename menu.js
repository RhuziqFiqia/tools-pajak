/* Menu samping "Tools Pajak" by Chlorabyte. Daftar tool dibaca dari tools.json di folder yang sama. */
(function () {
  var s = document.currentScript;
  var base = new URL('.', s.src).href;
  var cur = (s.dataset && s.dataset.current) || '';
  var LABEL = { dikembangkan: 'Dikembangkan', segera: 'Segera' };

  var css = '#cx-menu{position:fixed;left:0;top:0;bottom:0;width:264px;background:#fff;border-right:1px solid #e2e0d8;padding:20px 14px;display:flex;flex-direction:column;gap:12px;font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#1a1a1a;z-index:50;overflow-y:auto;transition:transform .2s}' +
    '#cx-menu .cx-brand a{font-weight:600;font-size:16px;color:#2f6b4f;text-decoration:none}' +
    '#cx-menu .cx-brand small{display:block;font-size:12px;color:#6b6a65}' +
    '#cx-menu .cx-title{font-size:12px;color:#6b6a65;margin:8px 10px 0}' +
    '#cx-menu .cx-item{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;color:#1a1a1a;text-decoration:none;font-size:13.5px}' +
    '#cx-menu a.cx-item:hover{background:#f0efe9}' +
    '#cx-menu .cx-item.on{background:#e6f0ea;color:#1f4d3a;font-weight:600}' +
    '#cx-menu .cx-item.off{color:#8a8880;cursor:default}' +
    '#cx-menu .cx-badge{font-size:11px;border-radius:999px;padding:1px 8px;background:#f1efe6;color:#6b6a65;white-space:nowrap}' +
    '#cx-menu .cx-badge.dikembangkan{background:#fbefd3;color:#8a5a00}' +
    '#cx-menu .cx-note{font-size:12.5px;color:#6b6a65;margin:6px 10px}' +
    '#cx-menu .cx-foot{margin-top:auto;font-size:12px;color:#6b6a65;border-top:1px solid #e2e0d8;padding-top:12px}' +
    '#cx-menu .cx-foot b{display:block;color:#2f6b4f;font-size:13px;margin-bottom:2px}' +
    '#cx-btn{display:none;font:inherit;font-size:13px;border:1px solid #c9c7bc;background:#fff;color:#1a1a1a;border-radius:8px;padding:8px 14px;margin:0 0 14px;cursor:pointer}' +
    '#cx-ov{display:none;position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:40}' +
    '@media(min-width:900px){body.cx{padding-left:288px!important}}' +
    '@media(max-width:899px){#cx-menu{transform:translateX(-100%)}#cx-menu.open{transform:none;box-shadow:0 0 24px rgba(0,0,0,.2)}#cx-btn{display:inline-block}#cx-ov.open{display:block}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  var aside = el('aside'); aside.id = 'cx-menu'; aside.setAttribute('aria-label', 'Menu tools pajak');
  var brand = el('div', 'cx-brand'); var bl = el('a', '', 'Tools Pajak'); bl.href = base; brand.appendChild(bl); brand.appendChild(el('small', '', 'by Chlorabyte'));
  var nav = el('nav'); nav.appendChild(el('p', 'cx-title', 'Tools lainnya')); var list = el('div'); list.appendChild(el('p', 'cx-note', 'Memuat daftar tools...')); nav.appendChild(list);
  var foot = el('div', 'cx-foot'); foot.appendChild(el('b', '', '#WargaBantuWarga')); foot.appendChild(el('span', '', 'Gratis, dibuat untuk saling bantu. File diproses di browser, tidak dikirim ke mana-mana.'));
  aside.appendChild(brand); aside.appendChild(nav); aside.appendChild(foot);

  var ov = el('div'); ov.id = 'cx-ov';
  var btn = el('button', '', '\u2630 Tools Pajak'); btn.id = 'cx-btn'; btn.type = 'button'; btn.setAttribute('aria-controls', 'cx-menu');
  function toggle(open) { aside.classList.toggle('open', open); ov.classList.toggle('open', open); }
  btn.onclick = function () { toggle(!aside.classList.contains('open')); };
  ov.onclick = function () { toggle(false); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });

  document.body.classList.add('cx');
  document.body.insertBefore(btn, document.body.firstChild);
  document.body.appendChild(ov); document.body.appendChild(aside);

  fetch(new URL('tools.json', base).href, { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    list.textContent = '';
    d.tools.forEach(function (t) {
      var ok = t.status === 'tersedia' && t.url;
      var it = ok ? el('a', 'cx-item') : el('span', 'cx-item off');
      it.appendChild(el('span', '', t.nama));
      if (ok) { it.href = t.url; if (t.id === cur) { it.classList.add('on'); it.setAttribute('aria-current', 'page'); } }
      else { it.appendChild(el('span', 'cx-badge ' + t.status, LABEL[t.status] || 'Segera')); }
      list.appendChild(it);
    });
  }).catch(function () {
    list.textContent = '';
    var p = el('p', 'cx-note', 'Daftar tools belum bisa dimuat. '); var a = el('a', '', 'Buka halaman utama'); a.href = base; p.appendChild(a); list.appendChild(p);
  });
})();
