/* Passo a Passo: Asetukset (#asetukset, 7.12.2026; omistaja: ”Passo only needs the usability … Keep Passo separate from
   Tottakai.”, docs/PAATOKSET.md). Passon oma tiedosto, tehty Tottakain tottakai/assets/ajustes.js:n mallin mukaan.
   Kaikki sivuston asetukset yhdellä sivulla: äänet ja äänitesti, suomennokset, asettelu, edistymisen siirto (QR,
   koodi tai tiedosto: assets/siirto.js), edistymisen poisto ja diagnostiikka: tekstiraportti vianetsintään (ei
   henkilökohtaista sisältöä, vain määriä). Ladataan heti profiili.js:n jälkeen, jotta JS-virheiden rengaspuskuri
   (VIRHEET_MAX viimeisintä) kerää alusta asti. */
(function () {
  'use strict';
  const VIRHEET_MAX = 20;
  const virheet = [];
  const kirjaa = t => { virheet.push(new Date().toISOString().slice(11, 19) + ' ' + t); if (virheet.length > VIRHEET_MAX) virheet.shift(); };
  // Sieppausvaihe (true): myös puuttuvat skriptit, kuvat ja äänipaketit kirjautuvat, ei vain JS-virheet.
  window.addEventListener('error', e => kirjaa(e.message ? `${e.message} (${String(e.filename || '').split('/').pop()}:${e.lineno || '?'})`
    : `lataus epäonnistui: ${String((e.target && (e.target.src || e.target.href)) || '?').split('/').slice(-2).join('/')}`), true);
  window.addEventListener('unhandledrejection', e => kirjaa('promise: ' + ((e.reason && (e.reason.message || e.reason)) || 'hylätty')));
  const ETULIITE = 'passo-a-passo-';
  // Julkaisun versioleima (17.12.2026): sivut.yml lisää jokaiseen .js-viittaukseen ?v=<commitin 8 ensimmäistä merkkiä>,
  // myös tämän tiedoston omaan; levyltä ja paikallisesti leimaa ei ole (sama tapa kuin aani.js:n OMA_LEIMA).
  const LEIMA = (() => {
    try { return (new URL(document.currentScript.src, location.href).searchParams.get('v') || '').replace(/[^0-9a-z]/gi, '').slice(0, 40); }
    catch (e) { return ''; }
  })();
  const lue =(k, o) => { try { const v = localStorage.getItem(ETULIITE + k); return v === null ? o : JSON.parse(v); } catch (e) { return o; } };
  let aaniTesti = null;
  // Kopiointi leikepöydälle: navigator.clipboard voi hylätä (esim. file://), silloin vanha execCommand.
  const kopioiTeksti = alue => {
    alue.select();
    const vara = () => { try { document.execCommand('copy'); } catch (x) { /* ohita */ } };
    try { navigator.clipboard.writeText(alue.value).catch(vara); } catch (e) { vara(); }
  };

  // Edistymisen avaimet (sama luettelo kuin siirrossa, assets/siirto.js).
  const EDISTYS = /^(visa|koti-.+|arvio-.+|puhelu-.+|lomake-.+)$/;
  const edistysAvaimet = () => {
    const k = [];
    try { for (let i = 0; i < localStorage.length; i++) { const a = localStorage.key(i); if (a && a.startsWith(ETULIITE) && EDISTYS.test(a.slice(ETULIITE.length))) k.push(a); } } catch (e) { /* ei muistia */ }
    return k;
  };

  function raportti() {
    const K = window.Kurssi || {};
    const r = ['Trem Bão, diagnostiikka: liitä tämä keskusteluun', '='.repeat(48)];
    r.push(versio() + ' · oppitunnit ' + (K.oppitunnit || []).map(o => o.id).join(' '));
    r.push('Osoite: ' + location.protocol + (location.protocol === 'file:' ? ' (tiedosto levyltä)' : ' ' + location.host) + ' · sivu #' + (location.hash || '#etusivu').slice(1).slice(0, 40));
    r.push('Selain: ' + navigator.userAgent);
    r.push(`Näyttö: ${screen.width}×${screen.height}, ikkuna ${innerWidth}×${innerHeight}, dpr ${devicePixelRatio} · kosketus: ${'ontouchstart' in window || navigator.maxTouchPoints > 0 ? 'kyllä' : 'ei'}` +
      ` · vähemmän liikettä: ${matchMedia('(prefers-reduced-motion: reduce)').matches ? 'kyllä' : 'ei'} · kieli: ${navigator.language}`);
    // Tallennus: koko avaimittain, sisällöstä vain määriä.
    let ls = 'kyllä';
    const koot = [];
    try {
      for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(ETULIITE)) koot.push([k.slice(ETULIITE.length), (localStorage.getItem(k) || '').length]); }
    } catch (e) { ls = 'EI (' + e.name + ')'; }
    r.push('localStorage: ' + ls + ` · ${koot.length} avainta, ${koot.reduce((a, b) => a + b[1], 0)} merkkiä`);
    if (koot.length) r.push('  ' + koot.sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k}=${n}`).join(', '));
    const visat = lue('visa', {}) || {};
    const avaimet = edistysAvaimet().map(a => a.slice(ETULIITE.length));
    r.push(`Edistyminen: tietovisoja tehty ${Object.keys(visat).length} · kotitehtäviä ${avaimet.filter(a => a.startsWith('koti-')).length} · itsearvioita ${avaimet.filter(a => a.startsWith('arvio-')).length}`);
    const A = window.Aani;
    try {
      const d = A && A.diagnoosi ? A.diagnoosi() : null;
      if (d) r.push(`Ääni: menetelmä ${d.menetelma || '?'}, Web Audio ${d.webAudio}, ladatut paketit [${d.paketit}], puuttuvat [${(d.puuttuvat || []).join(', ')}], viimeisin virhe ${d.virhe || '—'}`);
    } catch (e) { r.push('Ääni: diagnoosi epäonnistui ' + e.name); }
    try {
      const vv = window.speechSynthesis ? speechSynthesis.getVoices() : [];
      const pt = vv.filter(v => /^pt/i.test(v.lang));
      r.push(`Selaimen äänet: ${vv.length} yhteensä, portugali ${pt.length}` + (pt.length ? ': ' + pt.map(v => v.name).join('; ') : ''));
    } catch (e) { r.push('Selaimen äänet: virhe ' + e.name); }
    r.push('Ilman verkkoa: ' + (window.Offline ? window.Offline.yhteenveto() : 'ei käytössä') +
      (navigator.serviceWorker && navigator.serviceWorker.controller ? ' · service worker hallitsee sivua' : ''));
    if (aaniTesti) { r.push('Äänitesti:'); aaniTesti.forEach(x => r.push('  ' + x)); } else r.push('Äänitesti: ei tehty (”Äänitesti”-nappi yllä)');
    r.push(`JavaScript-virheet (viimeiset ${VIRHEET_MAX}): ` + (virheet.length ? '' : 'ei yhtään'));
    virheet.forEach(x => r.push('  ' + x));
    return r.join('\n');
  }

  function nayta(m, el) {
    m.append(el('header', { class: 'op-otsake' }, el('p', { class: 'yla' }, 'Asetukset'), el('h1', {}, 'Asetukset'),
      el('p', { class: 'lahde-rivi' }, 'Kaikki kurssin valinnat yhdessä paikassa. Ne tallentuvat tähän selaimeen.')));
    const runko = el('div', { class: 'op-runko asetukset' });
    const ruutu = (teksti, arvo, muutos) => {
      const i = el('input', { type: 'checkbox' });
      i.checked = !!arvo;
      i.addEventListener('change', () => muutos(i.checked));
      return el('label', { class: 'valintaruutu' }, i, ' ' + teksti);
    };
    // Äänet.
    const A = window.Aani;
    const tulos = el('pre', { class: 'aanitesti-tulos' });
    const testi = el('button', { type: 'button', class: 'visa-aloita' }, 'Äänitesti');
    testi.addEventListener('click', async () => {
      testi.disabled = true;
      try { aaniTesti = A && A.testi ? await A.testi() : ['Aani.testi ei käytettävissä']; } catch (e) { aaniTesti = ['virhe: ' + e.name]; }
      tulos.textContent = aaniTesti.join('\n');
      testi.disabled = false;
    });
    // Puhelimessa (assets/ylapalkki.js) Äänet-paneeli näytetään tämän napin paikalla (data-aanipaneeli).
    const paneeli = el('button', { type: 'button', class: 'pieni-nappi toissijainen', 'data-aanipaneeli': '' }, 'Valitse äänet (Äänet-paneeli)');
    paneeli.addEventListener('click', () => { const n = document.getElementById('aanet-nappi'); if (n) { n.click(); window.scrollTo(0, 0); } });
    const aanitteet = document.getElementById('aanitteet');
    runko.append(el('section', { class: 'osio' }, el('h2', {}, 'Äänet'),
      ruutu('Käytä valmiita äänitteitä (suositus: kuulostavat samalta kaikilla laitteilla)', aanitteet ? aanitteet.checked : true,
        v => { if (aanitteet) { aanitteet.checked = v; aanitteet.dispatchEvent(new Event('change')); } }),
      el('p', { class: 'asetus-rivi' }, testi, paneeli), tulos));
    // Teksti ja asettelu: samat kytkimet kuin yläpalkissa (puhelimessa Uusi asettelu -nappi on piilossa).
    const asettelu = document.getElementById('asettelu-nappi');
    const tekstiOsio = el('section', { class: 'osio' }, el('h2', {}, 'Teksti ja asettelu'),
      ruutu('Näytä suomennokset (sama kuin yläpalkin Suomennokset-nappi)', document.body.classList.contains('kaannokset-auki'),
        () => { const n = document.getElementById('kaannokset'); if (n) n.click(); }));
    if (asettelu) tekstiOsio.append(ruutu('Uusi asettelu (sanalistat taulukkoina, huomiolaatikot)', asettelu.getAttribute('aria-pressed') === 'true', () => asettelu.click()));
    runko.append(tekstiOsio);
    // Käyttö ilman verkkoa (assets/offline.js, sw.js; omistaja 17.12.2026).
    if (window.Offline) runko.append(window.Offline.osio(el));
    // Edistyminen.
    const tiedosto = el('input', { type: 'file', accept: '.txt,text/plain', class: 'asetukset-tiedosto', 'aria-label': 'Edistymistiedosto' });
    const lataa = el('button', { type: 'button', class: 'pieni-nappi toissijainen' }, 'Lataa edistymistiedosto');
    lataa.addEventListener('click', async () => {
      const v = await window.Siirto.vie();
      const a = el('a', { href: URL.createObjectURL(new Blob([v.linkit.join('\n')], { type: 'text/plain' })), download: 'trem-bao-edistyminen.txt' });
      document.body.append(a); a.click(); a.remove();
    });
    tiedosto.addEventListener('change', async () => {
      const f = tiedosto.files && tiedosto.files[0];
      if (!f) return;
      const t = await f.text();
      let ok = null;
      for (const x of t.split(/\s+/)) ok = window.Siirto.vastaanota(x) || ok;
      if (ok) location.hash = '#vastaanota';
    });
    const poista = el('button', { type: 'button', class: 'pieni-nappi toissijainen' }, 'Poista edistymiseni tältä laitteelta');
    const varmista = el('button', { type: 'button', class: 'visa-aloita asetukset-vaara', hidden: true }, 'Kyllä, poista (ei voi perua)');
    poista.addEventListener('click', () => { varmista.hidden = false; varmista.focus(); });
    varmista.addEventListener('click', () => {
      try { edistysAvaimet().forEach(k => localStorage.removeItem(k)); } catch (e) { /* ohita */ }
      location.hash = '#etusivu'; location.reload();
    });
    runko.append(el('section', { class: 'osio' }, el('h2', {}, 'Edistyminen'),
      el('p', { class: 'ohje' }, 'Edistyminen = tietovisojen tulokset, kotitehtävät, itsearviot ja täytetyt lomakkeet. Ne ovat vain tässä selaimessa.'),
      el('p', {}, el('a', { class: 'sanasto-linkki', href: '#siirto' }, 'Siirrä toiselle laitteelle (QR-koodi) →')),
      el('p', { class: 'asetus-rivi' }, lataa, el('span', { class: 'ohje' }, 'Tuo tiedostosta:'), tiedosto),
      el('p', { class: 'asetus-rivi' }, poista, varmista)));
    // Diagnostiikka.
    const teksti = el('textarea', { class: 'siirto-linkit', rows: '12', readonly: true, 'aria-label': 'Diagnostiikkaraportti' });
    teksti.hidden = true;
    const tee = el('button', { type: 'button', class: 'visa-aloita' }, 'Tee raportti');
    const kopioi = el('button', { type: 'button', class: 'pieni-nappi toissijainen', hidden: true }, 'Kopioi');
    tee.addEventListener('click', () => { teksti.value = raportti(); teksti.hidden = false; kopioi.hidden = false; kopioi.textContent = 'Kopioi'; });
    kopioi.addEventListener('click', () => { kopioiTeksti(teksti); kopioi.textContent = 'Kopioitu!'; });
    runko.append(el('section', { class: 'osio' }, el('h2', {}, 'Diagnostiikka'),
      el('p', { class: 'ohje' }, 'Jokin ei toimi? Tee raportti, kopioi se ja liitä keskusteluun. Siinä ei ole mitään henkilökohtaista: vain selain, ääni, virheet ja edistymisen määrät.'),
      el('p', { class: 'asetus-rivi' }, tee, kopioi), teksti));
    runko.append(el('p', { class: 'versio-rivi' }, versio()));
    m.append(runko);
  }

  // Versio (omistaja 17.12.2026: ”yes to both, fix the Ydinsanat lines and settings page.”). Jos julkaisu kirjoittaa
  // assets/versio.js:n (PassoVersio): ”Versio 312 · 18.10.2026 14:05”. Muuten julkaistulla sivulla commitin leima ja
  // julkaisuaika sivun Last-Modified-otsakkeesta (GitHub Pages): ”Versio 9491124a · 16.12.2026 22:11”.
  // Levyltä ja paikallisesti (ei leimaa): ”Paikallinen versio (ei julkaistu)”.
  function versio() {
    const v = window.PassoVersio || {};
    if (v.numero) return `Versio ${v.numero} · ${v.aika}`;
    if (!LEIMA) return 'Paikallinen versio (ei julkaistu)';
    const d = new Date(document.lastModified);
    const p = n => String(n).padStart(2, '0');
    const aika = isNaN(d.getTime()) ? '' : ` · ${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
    return `Versio ${LEIMA}${aika}`;
  }

  window.Asetukset = { nayta, raportti, EDISTYS, virheet: () => virheet.slice() };
})();
