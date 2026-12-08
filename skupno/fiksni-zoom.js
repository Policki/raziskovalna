/* =========================================================
   Fiksna postavitev ob zoomu brskalnika
   ---------------------------------------------------------
   Ko uporabnik poveča ali pomanjša stran (Ctrl +/-), se
   postavitev NE spremeni: besedilo se ne prelomi drugače in
   elementi se ne premaknejo – stran ostane prilagojena zaslonu.

   Kako:
   1. zaznamo faktor zooma brskalnika (z),
   2. na <html> nastavimo CSS zoom = 1/z, kar ga izniči,
   3. namesto @media poizvedb (te bi zoom še vedno videle)
      na <html> postavimo razrede glede na PRAVO velikost
      zaslona, npr. .do-900 = zaslon širok največ 900 px,
   4. --vw in --vh nadomestita enoti vw/vh.

   Skripta mora biti v <head> PRED CSS-om (brez defer),
   da se razredi nastavijo že pred prvim izrisom.
   ========================================================= */
(function () {
  var root = document.documentElement;

  // meje, ki jih uporablja CSS (do-XXX = širina <= XXX px)
  var DO = [1100, 900, 560, 520, 500, 380, 360];
  var OD = [1600];            // od-XXX = širina >= XXX px
  var NIZKO = 500;            // nizko = višina <= 500 px

  // tipične sistemske povečave (Windows 100 %, 125 % …, Mac Retina 200 %)
  var SISTEM = [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 3, 3.5, 4];
  var KLJUC = 'fiksni-zoom-osnova';

  function zoomBrskalnika() {
    // na telefonih in tablicah zoom s prsti ne spreminja postavitve
    if (window.matchMedia && matchMedia('(pointer: coarse)').matches &&
        !matchMedia('(any-pointer: fine)').matches) return 1;

    var dpr = window.devicePixelRatio || 1;
    var ocena = (window.outerWidth && window.innerWidth)
      ? window.outerWidth / window.innerWidth   // zunanja širina okna se ob zoomu ne spremeni
      : 1;

    // 1) če poznamo osnovni devicePixelRatio (pri 100 %), je izračun natančen
    var osnova = 0;
    try { osnova = parseFloat(localStorage.getItem(KLJUC)) || 0; } catch (e) {}
    if (osnova) {
      var z1 = dpr / osnova;
      if (Math.abs(Math.log(z1 / ocena)) < 0.15) return z1;
    }

    // 2) sicer izberemo sistemsko povečavo, ki se najbolje ujema z oceno
    var najboljsi = 1, razlika = Infinity;
    SISTEM.forEach(function (s) {
      var z = dpr / s;
      var d = Math.abs(Math.log(z / ocena));
      if (d < razlika) { razlika = d; najboljsi = z; }
    });
    if (Math.abs(najboljsi - 1) < 0.02) {
      najboljsi = 1;
      try { localStorage.setItem(KLJUC, String(dpr)); } catch (e) {}
    }
    return najboljsi;
  }

  function uporabi() {
    var z = zoomBrskalnika();
    var sirina = window.innerWidth * z;    // širina zaslona pri 100 %
    var visina = window.innerHeight * z;

    root.style.zoom = z === 1 ? '' : String(1 / z);
    root.style.setProperty('--vw', sirina / 100 + 'px');
    root.style.setProperty('--vh', visina / 100 + 'px');

    DO.forEach(function (m) { root.classList.toggle('do-' + m, sirina <= m); });
    OD.forEach(function (m) { root.classList.toggle('od-' + m, sirina >= m); });
    root.classList.toggle('nizko', visina <= NIZKO);
  }

  uporabi();
  window.addEventListener('resize', uporabi);   // zoom sproži tudi 'resize'
})();
