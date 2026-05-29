/* Four Elements — site behaviour */
(function () {
  'use strict';

  // ----- Nav scrolled state -----
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ----- Menu panel -----
  const menuPanel = document.getElementById('menuPanel');
  const menuOpen = document.getElementById('menuOpen');
  const menuClose = document.getElementById('menuClose');
  menuOpen.addEventListener('click', () => {
    menuPanel.classList.add('is-open');
    menuPanel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
  const closeMenu = () => {
    menuPanel.classList.remove('is-open');
    menuPanel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  menuClose.addEventListener('click', closeMenu);
  menuPanel.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // ----- Language toggle (in-memory only) -----
  const langToggle = document.getElementById('langToggle');
  let currentLang = 'en';

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n-en]').forEach((el) => {
      const v = el.getAttribute('data-i18n-' + lang);
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-ph-en]').forEach((el) => {
      const v = el.getAttribute('data-i18n-ph-' + lang);
      if (v != null) el.setAttribute('placeholder', v);
    });
    langToggle.textContent = lang === 'en' ? 'EN · ES' : 'ES · EN';
  }

  langToggle.addEventListener('click', () => {
    applyLang(currentLang === 'en' ? 'es' : 'en');
  });
  applyLang(currentLang);

  // ----- Theme toggle (in-memory only) -----
  const themeToggle = document.getElementById('themeToggle');
  let currentTheme = 'dark';

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☾' : '☀';
  }
  themeToggle.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
  applyTheme(currentTheme);

  // ----- Rail nav helper -----
  function attachRail(railId, prevId, nextId) {
    const rail = document.getElementById(railId);
    const prev = document.getElementById(prevId);
    const next = document.getElementById(nextId);
    if (!rail) return;
    const step = () => Math.min(rail.clientWidth * 0.7, 500);
    prev && prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
    next && next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
  }
  attachRail('advRail', 'advPrev', 'advNext');
  attachRail('picksRail', 'picksPrev', 'picksNext');

  // ----- Journey stage carousel -----
  const stage = document.getElementById('journeyStage');
  if (stage) {
    const slides = Array.from(stage.querySelectorAll('.journey-slide'));
    const panel = document.getElementById('journeyPanel');
    const pill = document.getElementById('journeyPill');
    const counter = document.getElementById('journeyCounter');
    const jPrev = document.getElementById('jPrev');
    const jNext = document.getElementById('jNext');

    const journeys = [
      {
        loc: { en: 'Patagonia · 51°S', es: 'Patagonia · 51°S' },
        num: '01',
        title: { en: 'Patagonia, the long quiet.', es: 'Patagonia, el largo silencio.' },
        body: {
          en: 'Seven days through Torres del Paine — wind, granite, and the kind of distance that makes a person small in the right way.',
          es: 'Siete días por las Torres del Paine — viento, granito y la distancia que vuelve pequeña a una persona, en el buen sentido.'
        },
        cta: { en: 'Explore Patagonia', es: 'Explorar Patagonia' }
      },
      {
        loc: { en: 'Atacama · 23°S', es: 'Atacama · 23°S' },
        num: '02',
        title: { en: 'Atacama, under the clearest sky.', es: 'Atacama, bajo el cielo más claro.' },
        body: {
          en: 'Four nights in the driest desert on earth — observatories, salt flats, and a sky so dark you can see the Magellanic Clouds with the naked eye.',
          es: 'Cuatro noches en el desierto más seco de la tierra — observatorios, salares y un cielo tan oscuro que se ven las Nubes de Magallanes a simple vista.'
        },
        cta: { en: 'Explore Atacama', es: 'Explorar Atacama' }
      },
      {
        loc: { en: 'Lake District · 39°S', es: 'Los Lagos · 39°S' },
        num: '03',
        title: { en: 'The Lakes, slow water and fire.', es: 'Los Lagos, agua lenta y fuego.' },
        body: {
          en: 'Hot springs, active volcanoes, and old-growth Araucaria forest. A five-day arc from Pucón to Petrohué for travellers who don\'t need to hurry.',
          es: 'Termas, volcanes activos y bosques antiguos de araucaria. Un arco de cinco días de Pucón a Petrohué para viajeros que no necesitan apurarse.'
        },
        cta: { en: 'Explore the Lakes', es: 'Explorar Los Lagos' }
      },
      {
        loc: { en: 'Rapa Nui · 27°S', es: 'Rapa Nui · 27°S' },
        num: '04',
        title: { en: 'The far island.', es: 'La isla lejana.' },
        body: {
          en: 'Five nights on Easter Island — moai at first light, lava tubes at noon, and the most remote inhabited place on earth at your back.',
          es: 'Cinco noches en Isla de Pascua — moais al amanecer, tubos de lava al mediodía, y el lugar habitado más remoto de la tierra a sus espaldas.'
        },
        cta: { en: 'Explore Rapa Nui', es: 'Explorar Rapa Nui' }
      }
    ];

    let idx = 0;

    function renderJourney(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === idx));
      const j = journeys[idx];
      pill.textContent = j.loc[currentLang];
      pill.setAttribute('data-i18n-en', j.loc.en);
      pill.setAttribute('data-i18n-es', j.loc.es);

      const eyebrowEl = panel.querySelector('.eyebrow');
      const titleEl = panel.querySelector('h3');
      const bodyEl = panel.querySelector('p');
      const ctaEl = panel.querySelector('.cta-inline');

      const eyebrowEn = `Journey · ${j.num}`;
      const eyebrowEs = `Viaje · ${j.num}`;
      eyebrowEl.setAttribute('data-i18n-en', eyebrowEn);
      eyebrowEl.setAttribute('data-i18n-es', eyebrowEs);
      eyebrowEl.textContent = currentLang === 'en' ? eyebrowEn : eyebrowEs;

      titleEl.setAttribute('data-i18n-en', j.title.en);
      titleEl.setAttribute('data-i18n-es', j.title.es);
      titleEl.textContent = j.title[currentLang];

      bodyEl.setAttribute('data-i18n-en', j.body.en);
      bodyEl.setAttribute('data-i18n-es', j.body.es);
      bodyEl.textContent = j.body[currentLang];

      ctaEl.setAttribute('data-i18n-en', `${j.cta.en} →`);
      ctaEl.setAttribute('data-i18n-es', `${j.cta.es} →`);
      ctaEl.innerHTML = `${j.cta[currentLang]} <span class="arr">→</span>`;

      counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }

    jPrev.addEventListener('click', () => renderJourney(idx - 1));
    jNext.addEventListener('click', () => renderJourney(idx + 1));

    // Re-render on language change
    langToggle.addEventListener('click', () => setTimeout(() => renderJourney(idx), 0));

    // Autoplay
    let auto = setInterval(() => renderJourney(idx + 1), 7500);
    stage.addEventListener('mouseenter', () => clearInterval(auto));
    stage.addEventListener('mouseleave', () => { auto = setInterval(() => renderJourney(idx + 1), 7500); });

    renderJourney(0);
  }

  // ----- Guides thumbnail switcher -----
  const guideImage = document.getElementById('guideImage');
  const guideThumbs = document.querySelectorAll('.guide-thumb');
  guideThumbs.forEach((t) => {
    t.addEventListener('click', () => {
      guideThumbs.forEach((x) => x.classList.remove('is-active'));
      t.classList.add('is-active');
      const src = t.getAttribute('data-img');
      const name = t.getAttribute('data-name');
      if (src && guideImage) {
        guideImage.style.opacity = '0';
        setTimeout(() => {
          guideImage.src = src;
          guideImage.alt = name || '';
          guideImage.style.opacity = '1';
        }, 200);
      }
    });
  });
  if (guideImage) {
    guideImage.style.transition = 'opacity 350ms ease';
  }
})();
