/* Passo a Passo: puhelimen yläpalkki ja minivalikko (7.12.2026; omistaja: ”Passo only needs the usability … Keep Passo
   separate from Tottakai.”, docs/PAATOKSET.md). Passon oma tiedosto, tehty Tottakain tottakai/assets/ylapalkki.js:n mallin
   mukaan; Tottakain tiedostoa ei ladata.
   Koskee vain puhelinta ja kosketusnäyttöä (PUHELIN-ehto, sama kuin tyyli.css:n lohkossa ”Puhelin: yläpalkki”);
   tietokoneen näkymä ei muutu.
   - Yläpalkki katoaa, kun oppija vierittää alas, ja liukuu esiin, kun hän vierittää ylös (luokka .piilossa).
   - Minivalikko palkin alla: välilehdet Oppitunnit, Hakuosa, Ydinsanat, Sanasto ja avoinna olevan oppitunnin rivi
     (numero ja nimi; ‹ ja › vaihtavat näkymän edelliseen tai seuraavaan oppituntiin) ja sen osat (Sanasto, Tietovisa).
     Rivi on kopio sivuvalikon (#valikko) oppitunnista, joten linkit ja ✓-merkit ovat samat.
   - Välilehti avaa sivuvalikon (nav.sivuvalikko) koko ruudun paneelina palkin alle ja näyttää vain välilehden ryhmän.
     Sama välilehti uudelleen, Esc tai sivun vaihto sulkee.
   - Leveät taulukot puhelimessa: .vierii (oikea reuna häivytetään, tyyli.css) ja .lopussa, kun on vieritetty loppuun.
   app.js kutsuu Ylapalkki.paivita(id) jokaisen reitin vaihdon lopussa (valikko ja merkit päivitetty). */
(function () {
  'use strict';
  const PUHELIN = '(max-width: 640px), (pointer: coarse)';
  const mq = window.matchMedia ? window.matchMedia(PUHELIN) : { matches: false, addEventListener() {} };
  const $ = (s, j = document) => j.querySelector(s);
  const $$ = (s, j = document) => [...j.querySelectorAll(s)];
  // [välilehden avain, nimi, sivuvalikon ryhmät (ul#v-<ryhmä>)]
  const VALILEHDET = [['oppitunnit', 'Oppitunnit', ['oppitunnit']], ['hakuosa', 'Hakuosa', ['hakuosa']],
    ['ydinsanat', 'Ydinsanat', ['ydinsanat']], ['sanasto', 'Sanasto', ['sanasto']]];
  let palkki = null, mini = null, rivi = null, valilehdet = null, alustettu = false;
  let naytetty = null;          // minivalikon oppitunnin tunniste (nuolet vaihtavat)
  let edY = 0;

  const puhelin = () => mq.matches;
  const oppitunnit = () => $$('#valikko li[data-oppitunti]');

  function el(tagi, attr, ...lapset) {
    const e = document.createElement(tagi);
    for (const [k, v] of Object.entries(attr || {})) if (v !== null && v !== undefined) e.setAttribute(k, v);
    for (const l of lapset) if (l !== null && l !== undefined) e.append(l);
    return e;
  }

  // Sivuvalikon ryhmät tunnisteella (ul#v-oppitunnit → li[data-ryhma="oppitunnit"]).
  function merkitseValikko() {
    $$('#valikko > li').forEach(li => {
      const ul = li.querySelector(':scope > ul[id^="v-"]');
      li.dataset.ryhma = ul ? ul.id.slice(2) : 'muu';
    });
  }

  // Yläpalkin alareuna CSS:lle: paneeli alkaa palkin alta. Paneeli avataan aina palkki näkyvissä, joten alareuna =
  // palkin yläreunan lepopaikka + korkeus (ei getBoundingClientRect: palkki voi olla vielä liukumassa esiin).
  function mittaa() {
    if (!palkki) return;
    const yla = parseFloat(getComputedStyle(palkki).top) || 0;
    document.documentElement.style.setProperty('--ylapalkki-ala', Math.round(yla + palkki.offsetHeight) + 'px');
  }

  function nayta(x) {
    if (!palkki) return;
    palkki.classList.toggle('piilossa', !x);
  }

  function sulje() {
    document.body.classList.remove('valikko-auki');
    delete document.body.dataset.valikko;
    if (mini) $$('.mv-valilehti', mini).forEach(b => b.setAttribute('aria-expanded', 'false'));
  }
  function avaa(avain) {
    if (document.body.dataset.valikko === avain) { sulje(); return; }
    merkitseValikko();
    nayta(true);
    document.body.classList.add('valikko-auki');
    document.body.dataset.valikko = avain;
    $$('.mv-valilehti', mini).forEach(b => b.setAttribute('aria-expanded', String(b.dataset.ryhma === avain)));
    requestAnimationFrame(() => {
      mittaa();
      const nav = $('.sivuvalikko');
      if (nav) nav.scrollTop = 0;
      // Avoinna oleva oppitunti paneelin yläreunaan.
      const li = nav && avain === 'oppitunnit' && nav.querySelector('li[data-oppitunti].aktiivinen');
      if (li) nav.scrollTop = Math.max(0, li.offsetTop - 12);
    });
  }

  // Oppitunnin rivi: kopio sivuvalikon oppitunnista.
  function piirraRivi() {
    if (!rivi) return;
    rivi.innerHTML = '';
    const kaikki = oppitunnit();
    const li = kaikki.find(x => x.dataset.oppitunti === naytetty);
    rivi.hidden = !li;
    if (!li) return;
    const i = kaikki.indexOf(li);
    const nuoli = (suunta, nimi, merkki) => {
      const kohde = kaikki[i + suunta];
      const b = el('button', { type: 'button', class: 'mv-nuoli', 'aria-label': nimi, title: nimi }, merkki);
      if (!kohde) b.disabled = true;
      b.addEventListener('click', () => { if (kohde) { naytetty = kohde.dataset.oppitunti; piirraRivi(); } });
      return b;
    };
    const paa = li.querySelector(':scope > a').cloneNode(true);
    paa.classList.add('mv-otsikko');
    const osat = el('div', { class: 'mv-osat' });
    $$(':scope > a.v-ala', li).forEach(a => {
      const k = a.cloneNode(true);
      $$('.v-nro', k).forEach(x => x.remove());
      osat.append(k);
    });
    rivi.classList.toggle('mv-avoin', li.classList.contains('aktiivinen'));
    rivi.append(nuoli(-1, 'Edellinen oppitunti', '‹'), paa, nuoli(1, 'Seuraava oppitunti', '›'), osat);
  }

  /* Sivuttain vierivät taulukot puhelimessa: laatikko, jonka sisältö on yli 12 px leveämpi, saa luokan .vierii (oikea reuna
     häivytetään, tyyli.css); kun oppija on vierittänyt loppuun, .lopussa poistaa häivytyksen. Suljetun <details>-osion
     taulukko mitataan, kun osio avataan. */
  function merkitseVierivat(juuri) {
    $$('.vieritys, .taulukko-kaari', juuri || $('#sisalto') || document).forEach(k => {
      const vierii = puhelin() && k.clientWidth > 0 && k.scrollWidth > k.clientWidth + 12;
      k.classList.toggle('vierii', vierii);
      k.classList.toggle('lopussa', vierii && k.scrollLeft + k.clientWidth >= k.scrollWidth - 4);
      if (vierii && !k.dataset.vieriiKuuntelee) {
        k.dataset.vieriiKuuntelee = '1';
        k.addEventListener('scroll', () => k.classList.toggle('lopussa', k.scrollLeft + k.clientWidth >= k.scrollWidth - 4), { passive: true });
      }
    });
  }

  function alusta() {
    if (alustettu) return;
    document.addEventListener('toggle', e => { if (e.target.open) merkitseVierivat(e.target); }, true);
    window.addEventListener('resize', () => merkitseVierivat());
    palkki = $('.ylapalkki');
    mini = $('#minivalikko');
    if (!palkki || !mini) return;
    alustettu = true;
    valilehdet = el('div', { class: 'mv-valilehdet' });
    for (const [avain, nimi] of VALILEHDET) {
      const b = el('button', { type: 'button', class: 'mv-valilehti', 'data-ryhma': avain, 'aria-expanded': 'false', 'aria-controls': 'valikko' }, nimi);
      b.addEventListener('click', () => avaa(avain));
      valilehdet.append(b);
    }
    rivi = el('div', { class: 'mv-oppitunti' });
    mini.append(valilehdet, rivi);

    /* Vain oppijan oma vieritys piilottaa tai tuo palkin (Tottakain kokemus 29.11.2026: käännösnappi piilotti palkin ja
       toistonappi veti sen esiin). Sivun itse tekemä vieritys (käännösrivien ilmestyminen, soivan rivin scrollIntoView,
       reitin vaihto) ei muuta palkkia. Oma vieritys = rulla, sormen veto, vierityspainike tai vierityspalkin veto
       viimeisen 1 s aikana (sormen vedon jälkeinen liuku mukaan). */
    let omaVieritys = 0, palkkiPainettu = false;
    const oma = () => { omaVieritys = Date.now(); };
    window.addEventListener('wheel', oma, { passive: true });
    window.addEventListener('touchmove', oma, { passive: true });
    window.addEventListener('touchend', oma, { passive: true });
    document.addEventListener('keydown', e => {
      if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key) && !e.target.closest('input, textarea, select, button, [contenteditable]')) oma();
    });
    document.addEventListener('pointerdown', e => { if (e.target === document.documentElement) { palkkiPainettu = true; oma(); } });
    document.addEventListener('pointerup', () => { if (palkkiPainettu) { palkkiPainettu = false; oma(); } });
    window.addEventListener('scroll', () => {
      const y = window.scrollY || 0;
      if (!puhelin() || document.body.classList.contains('valikko-auki')) { edY = y; return; }
      if (palkkiPainettu) oma();
      if (Date.now() - omaVieritys > 1000) { if (y <= 0) nayta(true); edY = y; return; }
      if (y < palkki.offsetHeight) nayta(true);
      else if (y > edY + 6) nayta(false);
      else if (y < edY - 6) nayta(true);
      if (Math.abs(y - edY) > 6) edY = y;
    }, { passive: true });
    // Paneelin linkki sulkee paneelin myös, kun sivu ei vaihdu (sama sivu).
    const nav = $('.sivuvalikko');
    if (nav) nav.addEventListener('click', e => {
      if (e.target.closest('a[href]') && document.body.classList.contains('valikko-auki')) setTimeout(sulje, 0);
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('valikko-auki')) sulje(); });
    window.addEventListener('resize', mittaa);
    if (mq.addEventListener) mq.addEventListener('change', () => { if (!puhelin()) { sulje(); nayta(true); } });
  }

  // Äänipaneeli takaisin yläpalkkiin ennen kuin sivun sisältö vaihdetaan (app.js reititä kutsuu ensimmäisenä):
  // muuten #sisalto tyhjennettäessä paneeli katoaisi sivun mukana.
  function palautaAanet() {
    const aanet = $('#aanipaneeli');
    if (!palkki || !aanet || aanet.parentElement === palkki) return;
    aanet.classList.remove('aanipaneeli-sivulla');
    aanet.hidden = true;
    palkki.insertBefore(aanet, $('.aalto', palkki));
  }

  window.Ylapalkki = {
    PUHELIN,
    puhelin,
    palautaAanet,
    piirraRivi() { if (alustettu) piirraRivi(); },
    paivita(id) {
      alusta();
      if (!alustettu) return;
      sulje();
      nayta(true);
      merkitseValikko();
      // Äänipaneeli puhelimessa Asetukset-sivulla (Äänet-nappi on puhelimessa piilossa); muualla takaisin palkkiin.
      const aanet = $('#aanipaneeli'), paikka = puhelin() && id === 'asetukset' && $('#sisalto [data-aanipaneeli]');
      if (aanet && paikka) {
        paikka.hidden = true;
        paikka.after(aanet);
        aanet.classList.add('aanipaneeli-sivulla');
        aanet.hidden = false;
      } else palautaAanet();
      merkitseVierivat();
      const auki = $('#valikko li[data-oppitunti].aktiivinen');
      naytetty = auki ? auki.dataset.oppitunti : null;
      piirraRivi();
      // Välilehti, jonka ryhmässä avoinna oleva sivu on, korostetaan.
      const nyt = (($('#valikko a.nyt') || auki || { closest: () => null }).closest('li[data-ryhma]') || { dataset: {} }).dataset.ryhma || '';
      $$('.mv-valilehti', mini).forEach(b => {
        const r = VALILEHDET.find(v => v[0] === b.dataset.ryhma)[2];
        if (r.includes(nyt)) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
    },
    merkitseVierivat,
    sulje
  };
})();
