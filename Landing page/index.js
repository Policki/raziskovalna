// Wiki-gradiva – zmerna interaktivnost landing strani
(() => {
  const manjGibanja = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Glava: senca ob drsenju ---------- */
  const glava = document.getElementById('glava');
  const ob_drsenju = () => glava.classList.toggle('drsi', window.scrollY > 8);
  ob_drsenju();
  window.addEventListener('scroll', ob_drsenju, { passive: true });

  /* ---------- 2. Meni na telefonu ---------- */
  const meniGumb = document.querySelector('.meni-gumb');
  const zapriMeni = () => {
    glava.classList.remove('odprt');
    meniGumb.setAttribute('aria-expanded', 'false');
    meniGumb.setAttribute('aria-label', 'Odpri meni');
  };
  meniGumb.addEventListener('click', () => {
    const odprt = glava.classList.toggle('odprt');
    meniGumb.setAttribute('aria-expanded', String(odprt));
    meniGumb.setAttribute('aria-label', odprt ? 'Zapri meni' : 'Odpri meni');
  });
  document.querySelectorAll('#meni a').forEach(a => a.addEventListener('click', zapriMeni));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') zapriMeni(); });

  /* ---------- 3. Pojavljanje ob drsenju ---------- */
  // zamik za elemente v istem zaporedju (vrstice, koraki …)
  document.querySelectorAll('[data-zaporedje]').forEach(skupina => {
    [...skupina.children].forEach((el, i) => el.style.setProperty('--zamik', `${i * 70}ms`));
  });

  const pojavni = document.querySelectorAll('[data-pojavi]');
  if (manjGibanja || !('IntersectionObserver' in window)) {
    pojavni.forEach(el => el.classList.add('viden'));
  } else {
    const opazovalec = new IntersectionObserver(vnosi => {
      vnosi.forEach(v => {
        if (v.isIntersecting) {
          v.target.classList.add('viden');
          opazovalec.unobserve(v.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    pojavni.forEach(el => opazovalec.observe(el));
  }

  /* ---------- 4. Označi aktivni odsek v meniju ---------- */
  const povezave = document.querySelectorAll('#meni > a');
  const odseki = [...povezave].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(vnosi => {
      vnosi.forEach(v => {
        if (!v.isIntersecting) return;
        povezave.forEach(a => a.classList.toggle('aktivna', a.getAttribute('href') === '#' + v.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    odseki.forEach(o => spy.observe(o));
    // na vrhu strani (hero) ni aktivne povezave
    const hero = document.querySelector('.hero');
    if (hero) spy.observe(hero);
  }

  /* ---------- 5. Filtriranje gradiv ---------- */
  const iskalnik = document.getElementById('iskalnik');
  const cipi = document.querySelectorAll('.cip');
  const izbire = document.querySelectorAll('.izbira');
  const vrstice = document.querySelectorAll('#seznam > li');
  const stevec = document.getElementById('stevec');
  const prazno = document.getElementById('prazno');
  const pocisti = document.getElementById('pocisti');
  const iskanjeOkvir = document.querySelector('.iskanje');

  let izbranTip = 'vse';

  const normaliziraj = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  const besedaGradivo = n => {
    const m = n % 100;
    if (m === 1) return 'gradivo';
    if (m === 2) return 'gradivi';
    if (m === 3 || m === 4) return 'gradiva';
    return 'gradiv';
  };

  function filtriraj(zacetno = false) {
    const iskano = normaliziraj(iskalnik.value.trim());
    const pogoji = {};
    izbire.forEach(s => { if (s.value) pogoji[s.dataset.filter] = s.value; });

    let vidnih = 0;
    vrstice.forEach(li => {
      const besedilo = normaliziraj(li.textContent);
      const ustreza =
        (!iskano || besedilo.includes(iskano)) &&
        (izbranTip === 'vse' || li.dataset.tip === izbranTip) &&
        Object.entries(pogoji).every(([k, v]) => li.dataset[k] === v);

      li.hidden = !ustreza;
      if (ustreza) {
        vidnih++;
        if (!zacetno) li.classList.add('viden');
      }
    });

    stevec.textContent = `${vidnih} ${besedaGradivo(vidnih)}`;
    prazno.hidden = vidnih !== 0;
    iskanjeOkvir.classList.toggle('napaka', vidnih === 0 && iskano !== '');

    const aktivno = iskano || izbranTip !== 'vse' || Object.keys(pogoji).length;
    pocisti.hidden = !aktivno;
    izbire.forEach(s => s.classList.toggle('izbrano', !!s.value));
  }

  cipi.forEach(c => c.addEventListener('click', () => {
    izbranTip = c.dataset.tip;
    cipi.forEach(x => {
      x.classList.toggle('aktiven', x === c);
      x.setAttribute('aria-pressed', String(x === c));
    });
    filtriraj();
  }));

  iskalnik.addEventListener('input', () => filtriraj());
  izbire.forEach(s => s.addEventListener('change', () => filtriraj()));

  pocisti.addEventListener('click', () => {
    iskalnik.value = '';
    izbire.forEach(s => (s.value = ''));
    izbranTip = 'vse';
    cipi.forEach(x => {
      x.classList.toggle('aktiven', x.dataset.tip === 'vse');
      x.setAttribute('aria-pressed', String(x.dataset.tip === 'vse'));
    });
    filtriraj();
    iskalnik.focus();
  });

  filtriraj(true);
})();