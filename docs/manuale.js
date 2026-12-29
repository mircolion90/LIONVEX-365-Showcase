// Ricerca, lingua e menu del manuale. Nessuna richiesta verso l'esterno.
(function () {
  var menu = document.querySelector('.menu'), largo = matchMedia('(min-width: 960px)');
  function adatta() { menu.open = largo.matches; }
  adatta(); largo.addEventListener('change', adatta);

  document.getElementById('lingua').addEventListener('change', function () { location.href = this.value; });

  var campo = document.getElementById('cerca'), esiti = document.getElementById('esiti');
  function semplice(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  var testi = (window.MANUALE || []).map(function (t) { return { url: t[0], titolo: t[1], pagina: t[2], testo: t[3], a: semplice(t[1]), b: semplice(t[3]) }; });
  function chiudi() { esiti.hidden = true; }
  campo.addEventListener('input', function () {
    var parole = semplice(campo.value).split(/\s+/).filter(function (p) { return p.length > 1; });
    esiti.textContent = '';
    if (!parole.length) return chiudi();
    var trovati = testi.map(function (t) {
      var voto = 0;
      for (var i = 0; i < parole.length; i++) {
        var p = parole[i], v = t.a.indexOf(p) >= 0 ? 5 : t.b.indexOf(p) >= 0 ? 1 : 0;
        if (!v) return null;
        voto += v;
      }
      return { t: t, voto: voto };
    }).filter(Boolean).sort(function (x, y) { return y.voto - x.voto; }).slice(0, 8);
    trovati.forEach(function (x) {
      var a = document.createElement('a'), forte = document.createElement('strong'), sotto = document.createElement('span'), dove = x.t.b.indexOf(parole[0]);
      a.href = x.t.url; forte.textContent = x.t.titolo;
      var da = dove > 40 ? x.t.testo.indexOf(' ', dove - 40) + 1 : 0, fin = x.t.testo.length > da + 110 ? x.t.testo.lastIndexOf(' ', da + 110) : x.t.testo.length;
      sotto.textContent = (x.t.pagina ? x.t.pagina + ' · ' : '') + (da ? '…' : '') + x.t.testo.slice(da, fin) + (fin < x.t.testo.length ? '…' : '');
      a.append(forte, sotto); esiti.append(a);
    });
    if (!trovati.length) { var n = document.createElement('p'); n.textContent = campo.dataset.nulla; esiti.append(n); }
    esiti.hidden = false;
  });
  esiti.addEventListener('click', chiudi);
  document.addEventListener('click', function (e) { if (!e.target.closest('.cerca')) chiudi(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { chiudi(); campo.blur(); }
    if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); campo.focus(); }
  });
})();
