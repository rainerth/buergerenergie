/* Bürgerenergie Bösingen-Herrenzimmern eG | Skript für www.buergerenergie-bhz.de
   Navigation, Mail-Links, Videos nach Klick, Webcam-Aktualisierung, Listenfilter.
   Stand und Version setzt build.sh beim Bauen in die Kopfzeile der ausgelieferten Datei. */
// Navigation: durchsichtig ueber dem Kopfbild, weiss nach dem Scrollen; Menue fuer schmale Bildschirme
(function () {
  document.documentElement.classList.add('js');
  var nav = document.getElementById('nav'), mob = document.getElementById('nav-mobile'), btn = document.getElementById('nav-toggle');
  function upd() {
    var solid = window.scrollY > 40 || mob.classList.contains('is-open');
    nav.classList.toggle('nav--solid', solid); nav.classList.toggle('nav--transparent', !solid);
  }
  window.addEventListener('scroll', upd, { passive: true });
  btn.addEventListener('click', function () {
    var open = mob.classList.toggle('is-open');
    btn.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open); upd();
  });
  upd();

  // Abschnitte beim Scrollen einblenden
  var els = document.querySelectorAll('.zeig');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ist-da'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('ist-da'); }); }

  // Mailadressen: stehen verschluesselt im HTML (tools/mailschutz.py) und werden hier zusammengesetzt
  function klar(s) { try { return decodeURIComponent(escape(atob(s))).split('').reverse().join(''); } catch (e) { return ''; } }
  document.querySelectorAll('span.ml[data-m]').forEach(function (el) { el.textContent = klar(el.getAttribute('data-m')); });
  document.querySelectorAll('a[data-m]').forEach(function (el) { el.href = 'mailto:' + klar(el.getAttribute('data-m')); });

  // Listen im Mitgliederbereich: Suchfeld filtert die Tabellenzeilen (Listen werden nachgeladen, daher am Dokument lauschen)
  document.addEventListener('input', function (ev) {
    var f = ev.target; if (!f.classList || !f.classList.contains('liste-filter')) return;
    var q = f.value.trim().toLowerCase(), box = f.closest('.einbinden') || document, n = 0;
    box.querySelectorAll('table.liste tbody tr').forEach(function (tr) {
      var an = !q || tr.textContent.toLowerCase().indexOf(q) >= 0; tr.hidden = !an; if (an) n++;
    });
    var z = box.querySelector('.liste__zahl'); if (z) z.textContent = n;
  });

  // Videos erst nach Klick von YouTube laden
  document.querySelectorAll('.video__start').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-video') + '?autoplay=1';
      f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = b.getAttribute('aria-label');
      b.replaceWith(f);
    });
  });

  // Webcam-Bilder jede Minute neu laden
  setInterval(function () {
    document.querySelectorAll('img[data-webcam]').forEach(function (img) {
      var u = img.getAttribute('data-webcam');
      img.src = u + (u.indexOf('?') < 0 ? '?' : '&') + 't=' + Date.now();
    });
  }, 60000);
})();
