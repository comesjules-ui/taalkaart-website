// Proeftests op taalkaart.be: meteen feedback, score op het einde (Jules, 15/12/2026).
(function () {
  var vragen = [].slice.call(document.querySelectorAll('.vraag'));
  var uitslag = document.getElementById('uitslag');
  if (!vragen.length || !uitslag) return;
  var soort = uitslag.getAttribute('data-soort');
  var juist = 0, klaar = 0, totaal = vragen.length;
  function meet(naam, extra) {
    try { if (window.posthog && posthog.capture) posthog.capture(naam, Object.assign({ proef: soort, pagina: location.pathname }, extra || {})); } catch (e) {}
  }
  var speler = null;
  // Het geluidje van een juist antwoord, hetzelfde als in de app (Jules, 18/12/2026).
  var goedGeluid = null;
  try { goedGeluid = new Audio('proef/goed.mp3'); goedGeluid.preload = 'auto'; } catch (e) {}
  function speelGoed() {
    try { if (!goedGeluid) return; goedGeluid.currentTime = 0; var p = goedGeluid.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  document.querySelectorAll('.luister').forEach(function (b) {
    b.addEventListener('click', function () {
      try {
        if (speler) speler.pause();
        document.querySelectorAll('.luister.speelt').forEach(function (x) { x.classList.remove('speelt'); });
        speler = new Audio(b.getAttribute('data-audio'));
        var klaar = function () { b.classList.remove('speelt'); };
        speler.addEventListener('ended', klaar); speler.addEventListener('pause', klaar); speler.addEventListener('error', klaar);
        b.classList.add('speelt');
        var p = speler.play(); if (p && p.catch) p.catch(klaar);
      } catch (e) {}
    });
  });
  vragen.forEach(function (v) {
    var knoppen = [].slice.call(v.querySelectorAll('.keuzes button'));
    knoppen.forEach(function (b) {
      b.addEventListener('click', function () {
        if (v.getAttribute('data-klaar')) return;
        v.setAttribute('data-klaar', '1');
        var ok = b.getAttribute('data-juist') === '1';
        knoppen.forEach(function (k) { k.disabled = true; if (k.getAttribute('data-juist') === '1') k.classList.add('goed'); });
        if (!ok) b.classList.add('fout');
        var fb = v.querySelector('.feedback');
        fb.hidden = false;
        fb.classList.add(ok ? 'goed' : 'fout');
        fb.querySelector('.oordeel').textContent = ok ? 'Juist!' : 'Niet juist.';
        var u = fb.querySelector('[data-alleenfout]');
        if (u && ok) u.hidden = true;
        if (ok) { juist++; speelGoed(); }
        klaar++;
        if (klaar === 1) meet('site_proef_start');
        if (klaar === totaal) einde();
      });
    });
  });
  function einde() {
    uitslag.hidden = false;
    uitslag.querySelector('[data-juist]').textContent = juist;
    uitslag.querySelector('[data-totaal]').textContent = totaal;
    var o;
    if (soort === 'standaardtest') {
      o = juist * 2 >= totaal ? 'Goed zo! Je hebt minstens de helft juist: geslaagd voor deze proeftest.' : 'Nog niet de helft juist. Lees de teksten nog eens rustig en probeer opnieuw.';
    } else if (soort === 'woorden') {
      o = juist === totaal ? 'Super! Je kent alle woorden.' : juist >= 6 ? 'Goed bezig! Probeer nog eens voor alles juist.' : 'Luister nog eens rustig en probeer opnieuw.';
    } else {
      o = juist >= 8 ? 'Knap! Jij kent België goed.' : juist >= 5 ? 'Goed bezig! Je kent al veel over België.' : 'Probeer het nog eens. Je leert veel bij!';
    }
    uitslag.querySelector('[data-oordeel]').textContent = o;
    meet('site_proef', { juist: juist, totaal: totaal });
    uitslag.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  uitslag.querySelector('[data-opnieuw]').addEventListener('click', function () {
    window.scrollTo(0, 0);
    location.reload();
  });
})();
