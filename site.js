(function () {
  'use strict';
  var A = window.AYAR, $ = function (s, k) { return (k || document).querySelector(s); }, $$ = function (s, k) { return [].slice.call((k || document).querySelectorAll(s)); };
  var az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var IK = function (p) { return '<svg class="ik" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  $$('[data-yil]').forEach(function (e) { e.textContent = new Date().getFullYear(); });

  /* menü */
  var ust = $('#ust'), ham = $('#ham');
  var menu = function (ac) { ust.classList.toggle('acik', ac); ham.setAttribute('aria-expanded', ac); ham.setAttribute('aria-label', ac ? 'Menüyü kapat' : 'Menüyü aç'); };
  ham.onclick = function () { menu(!ust.classList.contains('acik')); };
  $('#menu').addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });

  /* teknoloji: Boost'a basınca parçalara güç gider */
  var dv = $('#devre');
  if (dv) {
    var gucB = $('button', dv), fanYukle = function () { if (az || $('.don', dv)) return; var i = new Image(); i.className = 'don'; i.alt = ''; i.src = '/img/iso-fan.webp'; dv.insertBefore(i, $('.dalga', dv)); };
    addEventListener('load', function () { setTimeout(fanYukle, 500); });
    gucB.onclick = function () { fanYukle(); var ac = dv.classList.toggle('acik'); gucB.setAttribute('aria-pressed', ac); gucB.setAttribute('aria-label', ac ? "Boost'u kapat" : "Boost'a bas, parçalara güç ver"); };
  }

  /* kaydırmaya bağlı her şey tek döngüde */
  var lev = $('.egik .lev'), cet = $('.cetvel'), fan = $('.fanli'), fdl = $('#fdl'), bekle = false;
  function kay() {
    bekle = false;
    var y = scrollY, h = innerHeight;
    ust.classList.toggle('kay', y > 20);
    if (fdl) fdl.classList.toggle('gor', y > 500);
    if (lev && !az) lev.style.setProperty('--p', Math.min(1, Math.max(0, y / (h * .62))).toFixed(4));
    if (cet) {
      var r = cet.getBoundingClientRect(), dik = innerWidth <= 900, c = az ? 1 : Math.min(1, Math.max(0, (h * .78 - r.top) / (dik ? r.height : h * .46)));
      cet.style.setProperty('--c', (c * 100).toFixed(1) + '%');
      $$('.adim', cet).forEach(function (a, i) { a.classList.toggle('on', c >= [.02, .25, .5, .75][i]); });
    }
    if (fan && !az) { var f = fan.getBoundingClientRect(); if (f.top < h && f.bottom > 0) fan.style.setProperty('--d', ((h - f.top) * .09).toFixed(1) + 'deg'); }
  }
  var iste = function () { if (!bekle) { bekle = true; requestAnimationFrame(kay); } };
  addEventListener('scroll', iste, { passive: true }); addEventListener('resize', iste); kay();

  /* görününce belirme */
  var bel = $$('.bel');
  if ('IntersectionObserver' in window && !az) {
    var g = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('gor'); g.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    bel.forEach(function (e) { g.observe(e); });
  } else bel.forEach(function (e) { e.classList.add('gor'); });

  /* monitör sekmeleri */
  var mon = $('#ekranlar');
  if (mon) {
    var ss = $$('[role=tab]', mon), im = $$('.gor-al img', mon), y = $('.mon-y', mon), an = $('.anah', mon), n = 0, z, gorunur = false, oto = !az;
    var sec = function (i) {
      n = i; ss.forEach(function (b, k) { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); im.forEach(function (x, k) { if (k === i || k === (i + 1) % im.length) x.loading = 'eager'; x.classList.toggle('ac', k === i); });
      y.innerHTML = ss[i].dataset.y; var k = ss[i].parentNode; if (k.scrollWidth > k.clientWidth) k.scrollTo({ left: ss[i].offsetLeft - k.clientWidth / 2 + ss[i].offsetWidth / 2, behavior: 'smooth' });
      kur();
    };
    var kur = function () { clearTimeout(z); mon.classList.remove('doner'); if (oto && gorunur) { void mon.offsetWidth; mon.classList.add('doner'); z = setTimeout(function () { sec((n + 1) % ss.length); }, 6000); } an.setAttribute('aria-checked', oto); };
    ss.forEach(function (b, i) {
      b.onclick = function () { oto = false; sec(i); };
      b.onkeydown = function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { oto = false; sec((i + d + ss.length) % ss.length); ss[n].focus(); } };
    });
    an.onclick = function () { oto = !oto; kur(); };
    new IntersectionObserver(function (l) { var v = l[0].isIntersecting; if (v !== gorunur) { gorunur = v; kur(); } }, { threshold: .25 }).observe($('.mon', mon));
  }

  /* fiyat kartı */
  $$('.fkart').forEach(function (k) {
    k.addEventListener('change', function (e) { if (e.target.name === 'paket') $$('[data-p]', k).forEach(function (x) { x.hidden = x.dataset.p !== e.target.value; }); });
  });

  /* indirme: bilgisayarda sonraki adımlar, telefonda bağlantıyı bilgisayara gönderme */
  var perde = $('#perde'), ici = $('#kutu-i'), once;
  function kutu(h) { once = document.activeElement; ici.innerHTML = h; perde.hidden = false; document.documentElement.style.overflow = 'hidden'; $('.kapat', perde).focus(); }
  function kapat() { perde.hidden = true; document.documentElement.style.overflow = ''; if (once) once.focus({ preventScroll: true }); }
  $('.kapat', perde).onclick = kapat;
  perde.addEventListener('click', function (e) { if (e.target === perde) kapat(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!perde.hidden) kapat(); menu(false); } });
  perde.addEventListener('keydown', function (e) { if (e.key !== 'Tab') return; var f = $$('a,button', perde), i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } });
  var telefon = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-indir]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (telefon && !a.hasAttribute('data-yine')) {
      e.preventDefault();
      kutu('<h3 id="kutu-b">Program bilgisayarda çalışır</h3><p>FPS GARAJI Windows 10 ve 11 içindir. Bağlantıyı kendine gönder, bilgisayarından aç ve oradan indir.</p><div class="dz"><button class="btn gumus" id="gonder">' + (navigator.share ? 'Bağlantıyı gönder' : 'Bağlantıyı kopyala') + '</button></div><small>Adres: <b>fpsgaraji.com</b> · <a data-indir data-yine href="' + esc(A.indir) + '">Yine de buraya indir</a></small>');
      $('#gonder').onclick = function () {
        var b = this, u = 'https://fpsgaraji.com/';
        if (navigator.share) navigator.share({ title: 'FPS GARAJI Optimizer', url: u }).catch(function () {});
        else navigator.clipboard.writeText(u).then(function () { b.textContent = 'Kopyalandı'; }, function () { b.textContent = 'fpsgaraji.com'; });
      };
      return;
    }
    if (telefon) return;
    setTimeout(function () {
      kutu('<h3 id="kutu-b">İndirme başlıyor</h3><ol><li><span>İnen ZIP\'e sağ tıkla, <b>Tümünü ayıkla</b> de.</span></li><li><span>Açılan klasörden <b>FPSGaraji.exe</b>\'yi çalıştır.</span></li><li><span>Önce <b>Analiz</b>\'i çalıştır, bilgisayarında neyin FPS kaybettirdiğini gör.</span></li></ol><div class="dz"><a class="btn gumus" href="/kurulum">Resimli anlatım</a></div><small>İndirme başlamadıysa <a href="' + esc(A.yedek) + '">yedek bağlantıdan indir</a>. Dosya aynıdır.</small>');
    }, 350);
  });

  /* öğrenci teklifi */
  var tek = $('#teklif');
  if (tek) {
    var gz = 0; try { gz = +localStorage.getItem('teklif') || 0; } catch (e) {}
    if (Date.now() - gz > 7 * 864e5) setTimeout(function () { tek.hidden = false; }, 2500);
    $('.kapat', tek).onclick = function () { tek.hidden = true; try { localStorage.setItem('teklif', Date.now()); } catch (e) {} };
  }

  /* destek kutusu */
  var db = $('#destek-b'), dk = $('#destek-k');
  var des = function (a) { dk.hidden = !a; db.setAttribute('aria-expanded', a); };
  db.onclick = function () { des(dk.hidden); };
  document.addEventListener('click', function (e) { if (!e.target.closest('#destek') || e.target.closest('#destek-k a')) des(false); });

  /* geri sayım: kampanya ve çekiliş (ayar.mjs'de açılınca) */
  function say(bitis, yaz, bit) { var t = +new Date(bitis); (function d() { var s = Math.floor((t - Date.now()) / 1000); if (!(s > 0)) return bit(); yaz(Math.floor(s / 86400) + 'g ' + Math.floor(s % 86400 / 3600) + 's ' + Math.floor(s % 3600 / 60) + 'd ' + s % 60 + 'sn'); setTimeout(d, 1000); })(); }
  if (A.kampanya) $$('[data-pill]').forEach(function (p) { var ilk = p.innerHTML, h = p.href; p.href = A.kampanya.link; p.innerHTML = '<span>' + esc(A.kampanya.metin) + '</span><b></b>'; say(A.kampanya.bitis, function (t) { $('b', p).textContent = t; }, function () { p.innerHTML = ilk; p.href = h; }); });
  var ck = $('#cekilis'); if (ck && A.cekilis) say(A.cekilis.bitis, function (t) { ck.hidden = false; $('.sy', ck).textContent = t; }, function () { ck.hidden = true; });

  /* teknoloji sayfası: okunan panel solda işaretli */
  var tm = $$('.tek-m a');
  if (tm.length && 'IntersectionObserver' in window) { var to = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) tm.forEach(function (a) { a.classList.toggle('on', a.hash === '#' + e.target.id); }); }); }, { rootMargin: '-35% 0px -60% 0px' }); $$('.tp').forEach(function (p) { to.observe(p); }); }

  /* fpsgaraji.com/#setup-acilmiyor gibi bağlantılarda soru açık gelsin; yorumlar yüklenince sayfa kaymasın */
  function soru(ilk) {
    var s = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!s) return;
    if (s.matches('.sss details')) s.open = true; else if (!ilk) return;
    var git = function () { s.scrollIntoView({ behavior: 'instant', block: 'start' }); }; git();
    if (!ilk || !('ResizeObserver' in window)) return;
    var r = new ResizeObserver(git), dur = function () { r.disconnect(); }; r.observe(document.body);
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (o) { addEventListener(o, dur, { once: true, passive: true }); }); setTimeout(dur, 6000);
  }
  soru(true); addEventListener('hashchange', function () { soru(false); });
  document.addEventListener('click', function (e) { var a = e.target.closest('a[href*="#"]'); if (a && a.pathname === location.pathname && a.hash === location.hash) soru(false); });

  /* ortak form gönderimi */
  function gonder(form, yol, veri, sonra) {
    var m = $('.msj', form), b = $('[type=submit]', form); b.disabled = true; m.className = 'msj'; m.textContent = 'Gönderiliyor…';
    return fetch(A.api + yol, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(veri) })
      .then(function (r) { return r.json(); })
      .then(function (d) { m.className = 'msj ' + (d.ok ? 'ok' : 'err'); m.textContent = d.ok ? d.message : (d.error === 'not_found' ? 'Bu bölüm henüz açılmadı, az sonra tekrar dene.' : d.error || 'Gönderilemedi.'); if (d.ok) { form.reset(); if (sonra) sonra(); } })
      .catch(function () { m.className = 'msj err'; m.textContent = 'Bağlantı kurulamadı, az sonra tekrar dene.'; })
      .then(function () { b.disabled = false; });
  }
  var hata = function (form, t) { var m = $('.msj', form); m.className = 'msj err'; m.textContent = t; };
  var al = function (form) { var o = {}; $$('input,select,textarea', form).forEach(function (x) { if (x.name) o[x.name] = x.value.trim(); }); return o; };

  /* yorumlar */
  var ys = $('#yorumlar');
  if (ys) {
    var yl = function (n) { return '★★★★★'.slice(0, n) + '<i>' + '★★★★★'.slice(0, 5 - n) + '</i>'; }, lis = $('.yser', ys);
    fetch(A.api + '/degerlendirmeler').then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok) return; ys.hidden = false;
      $('.ozet', ys).innerHTML = d.sayi > 0 ? '<b>' + yl(Math.round(d.ortalama)) + '</b> 5 üzerinden ' + esc(String(d.ortalama).replace('.', ',')) + ' · ' + esc(d.sayi) + ' değerlendirme' : 'İlk değerlendirmeyi sen yaz.';
      lis.innerHTML = (d.degerlendirmeler || []).map(function (r) { var t = ''; try { t = new Date(r.tarih).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long' }); } catch (e) {} return '<article class="yk"><div class="yl" role="img" aria-label="5 üzerinden ' + r.puan + '">' + yl(r.puan) + '</div><p>' + esc(r.yorum) + '</p><div class="alt"><b>' + esc(r.isim) + '</b><span>' + t + '</span></div><div class="alt vf">Doğrulanmış alıcı</div></article>'; }).join('');
      $('.yok-oklar', ys).hidden = lis.scrollWidth <= lis.clientWidth + 4;
      if (location.hash === '#yorumlar') ys.scrollIntoView({ behavior: 'instant' });
    }).catch(function () {});
    $$('.ok-b', ys).forEach(function (b, i) { b.onclick = function () { lis.scrollBy({ left: (i ? 1 : -1) * 356, behavior: 'smooth' }); }; });
    var yf = $('form', ys), pu = 0, pb = $$('.puan button', yf), boya = function (n) { pb.forEach(function (b, i) { b.classList.toggle('on', i < n); b.setAttribute('aria-pressed', i + 1 === pu); }); };
    pb.forEach(function (b, i) { b.onclick = function () { pu = i + 1; boya(pu); }; b.onmouseenter = function () { boya(i + 1); }; }); $('.puan', yf).onmouseleave = function () { boya(pu); };
    yf.onsubmit = function (e) { e.preventDefault(); if (!pu) return hata(yf, 'Önce yıldızla puan ver.'); var v = al(yf); v.puan = pu; gonder(yf, '/degerlendirme', v, function () { pu = 0; boya(0); }); };
  }

  /* FPS sonuçları */
  var fs = $('#sonuclar');
  if (fs) {
    var hepsi = [], ob = $('#s-oyun'), sb = $('#s-sira'), alan = $('#s-alan');
    var art = function (r) { return Math.round((r.sonra - r.once) / r.once * 100); }, yz = function (n) { return '<span class="' + (n >= 0 ? 'art' : 'ekz') + '">' + (n >= 0 ? '+' : '−') + '%' + Math.abs(n) + '</span>'; };
    var bos = function (b, p) { alan.innerHTML = '<div class="bos">' + IK('<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 21h8M9 18h6"/>') + '<h3>' + b + '</h3><p>' + p + '</p><a class="btn cizgi" href="#gonder">Sonucunu gönder</a></div>'; };
    var ciz = function () {
      var l = hepsi.filter(function (r) { return !ob.value || r.oyun === ob.value; }).sort(sb.value === 'fps' ? function (a, b) { return b.sonra - a.sonra; } : function (a, b) { return art(b) - art(a); });
      $('#s-say').textContent = l.length ? l.length + ' sonuç' : '';
      if (!l.length) return bos(hepsi.length ? 'Bu oyunda henüz sonuç yok' : 'Sıralama boş, ilk sıra senin olabilir', 'Boost öncesi ve sonrası FPS testini çalıştır, iki sonucu aşağıdaki formla gönder.');
      var bir = function (r) { return Math.round(r.once) + ' → <b>' + Math.round(r.sonra) + ' FPS</b>'; };
      alan.innerHTML = '<div class="kur">' + l.slice(0, 3).map(function (r, i) { return '<article class="kr"><span class="s">' + (i + 1) + '</span><span class="ad-s">' + esc(r.isim) + '</span><b class="f">' + (art(r) >= 0 ? '+' : '−') + '%' + Math.abs(art(r)) + '</b><span class="fp">' + bir(r) + '</span><span class="kl">' + esc(r.oyun) + '<br>' + esc(r.cpu) + ' · ' + esc(r.gpu) + '</span></article>'; }).join('') + '</div>' +
        (l.length > 3 ? '<div class="tsar"><table><thead><tr><th>Sıra</th><th>Kullanıcı</th><th>Oyun</th><th>Sistem</th><th class="sg">Ortalama FPS</th><th class="sg">%1 düşük</th><th class="sg">Fark</th></tr></thead><tbody>' + l.slice(3).map(function (r, i) { return '<tr><td>' + (i + 4) + '</td><th>' + esc(r.isim) + '</th><td>' + esc(r.oyun) + '</td><td>' + esc(r.cpu) + '<br>' + esc(r.gpu) + '</td><td class="sg">' + bir(r) + '</td><td class="sg">' + (r.once1 && r.sonra1 ? Math.round(r.once1) + ' → <b>' + Math.round(r.sonra1) + '</b>' : '') + '</td><td class="sg">' + yz(art(r)) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '');
    };
    ob.onchange = sb.onchange = ciz;
    fetch(A.api + '/sonuclar').then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok) throw 0; hepsi = d.sonuclar || [];
      hepsi.map(function (r) { return r.oyun; }).filter(function (o, i, a) { return a.indexOf(o) === i; }).sort().forEach(function (o) { var x = document.createElement('option'); x.textContent = x.value = o; ob.appendChild(x); }); ciz();
    }).catch(function () { bos('Sıralama çok yakında açılıyor', 'Boost öncesi ve sonrası FPS testini şimdiden çalıştır, iki sonucu kaydet. Gönderme formu sıralamayla birlikte burada açılacak.'); $$('a[href="#gonder"]').forEach(function (b) { b.hidden = true; }); $('#gonder').hidden = true; $$('.suz').forEach(function (b) { b.hidden = true; }); });
    var ff = $('#gonder form');
    ff.onsubmit = function (e) { e.preventDefault(); var v = al(ff); if (!(parseFloat(v.once) > 0) || !(parseFloat(v.sonra) > 0)) return hata(ff, 'Boost öncesi ve sonrası ortalama FPS değerlerini yaz.'); gonder(ff, '/sonuc', v); };
  }
})();
