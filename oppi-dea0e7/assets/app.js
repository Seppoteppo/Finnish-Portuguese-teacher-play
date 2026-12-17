/* Sivujen rakentaminen: navigointi, sisäkkäiset sanapuhekuplat, toistopainikkeet ja harjoitukset. */
(function () {
  'use strict';

  const K = window.Kurssi;
  const A = window.Aani;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const MAKS_FRAASI = 4;
  const KAANNOS_AVAIN = 'passo-a-passo-kaannokset';

  let nykyinenOppitunti = null;

  /* ---------- apurit ---------- */

  function el(tag, attrs, ...lapset) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      e.setAttribute(k, v === true ? '' : v);
    }
    for (const l of lapset) if (l !== null && l !== undefined) e.append(l);
    return e;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => s.toLowerCase().replace(/[.,!?;:"“”«»()¿¡…–—]/g, '').replace(/\s+/g, ' ').trim();

  /* ---------- ydinsanat: puhutun brasilianportugalin 1000 yleisintä sanaa (assets/ydinsanat.js) ---------- */
  const YDIN = new Map();
  (function () {
    const y = K.ydin || { sanat: [], puhekieli: [] };
    y.sanat.forEach(([s, fi, aihe, ipa, aa], i) => {
      const sija = i + 1;
      YDIN.set(s, { s, fi, aihe, ipa, aa, sija, taso: sija <= 100 ? 100 : sija <= 300 ? 300 : sija <= 500 ? 500 : 1000 });
    });
    y.puhekieli.forEach(([s, fi, aihe, ipa, aa, huom]) => {
      const vanha = YDIN.get(s);
      if (vanha) Object.assign(vanha, { fi, ipa, aa, huom, puhe: true });   // esim. né on myös Top 1000 -sana
      else YDIN.set(s, { s, fi, aihe, ipa, aa, huom, sija: 0, taso: 'puhe', puhe: true });
    });
    // Käsin tarkistettu ääntämys voittaa (CLAUDE.md): jos oppitunti määrittelee sanan, ydinsanalista käyttää sen ohjetta
    // ja IPA:ta, jotta sama sana kuulostaa ja näyttää samalta kaikilla sivuilla.
    for (const [s, v] of YDIN) {
      const k = K.sanasto[s];
      if (k && k.aa && k.ipa) Object.assign(v, { aa: k.aa, ipa: k.ipa });
    }
  })();
  const PUHEKIELI = (K.ydin ? K.ydin.puhekieli : []).map(r => r[0]);
  const AIHEET = {
    perus: 'perussana', tervehdys: 'tervehdykset ja kohteliaisuus', ihmiset: 'ihmiset ja perhe', aika: 'aika',
    paikka: 'paikka ja suunta', liike: 'liikkuminen', koti: 'koti ja arki', ruoka: 'ruoka ja juoma', tunteet: 'tunteet',
    viestinta: 'puhuminen ja viestintä', tyo: 'työ ja opiskelu', keho: 'keho ja terveys', luonto: 'luonto ja eläimet',
    numerot: 'numerot ja määrät', ominaisuus: 'ominaisuudet', toiminta: 'toiminta', ajattelu: 'ajattelu',
    vapaa: 'vapaa-aika', kaupunki: 'kaupunki ja liikenne', kysymys: 'kysymyssanat', raha: 'raha ja ostokset',
    puhekieli: 'puhekieli'
  };
  /* Espanjan vertailu (assets/espanja.js): [vastine, laji, huomautus, suomennos]. */
  const ESP = (K.espanja && K.espanja.sanat) || {};
  /* Taivutusmuoto perusmuodosta: monikko (-s, -es, -is → -l, -ns → -m, -ões/-ães → -ão) ja feminiini (-a → -o, -ora → -or,
     -esa → -ês). Käytetään vain, jos sanaa ei ole sanastossa sellaisenaan. Palauttaa [perusmuoto, selite]-pareja,
     jotta kupla kertoo, onko kyse monikosta vai feminiinistä. */
  function perusmuodot(s) {
    const t = new Map();
    const mon = [[/ões$/, 'ão'], [/ães$/, 'ão'], [/is$/, 'l'], [/ns$/, 'm'], [/es$/, ''], [/s$/, '']];
    const yks = [[s, '']];
    for (const [re, k] of mon) if (re.test(s)) yks.push([s.replace(re, k), 'monikko']);
    for (const [y, laji] of yks) {
      if (!t.has(y)) t.set(y, laji);
      const fem = laji ? 'feminiinin monikko' : 'feminiini';
      if (/ora$/.test(y) && !t.has(y.slice(0, -1))) t.set(y.slice(0, -1), fem);
      if (/esa$/.test(y) && !t.has(y.slice(0, -3) + 'ês')) t.set(y.slice(0, -3) + 'ês', fem);
      if (/a$/.test(y) && !t.has(y.slice(0, -1) + 'o')) t.set(y.slice(0, -1) + 'o', fem);
    }
    t.delete(s);
    return [...t];
  }
  /* Henkilönnimiä ei taivuteta: muuten Maia → maio (toukokuu) ja Ana → ano (vuosi). Nimet tulevat oppituntien
     hahmoista ja kurssin nimilistasta (Kurssi.nimet, assets/hahmot.js). */
  let nimiJoukko = null;
  const onNimi = avain => {
    if (!nimiJoukko) {
      nimiJoukko = new Set((K.nimet || []).map(n => n.toLowerCase()));
      for (const o of K.oppitunnit || []) for (const h of Object.values(o.hahmot || {})) if (h.nimi) nimiJoukko.add(h.nimi.toLowerCase());
    }
    return nimiJoukko.has(avain);
  };
  const haeSana = avain => {
    const s = haeSuoraan(avain);
    if (s || !avain || avain.includes(' ') || onNimi(avain)) return s;
    for (const [p, laji] of perusmuodot(avain)) {
      const b = haeSuoraan(p);
      if (b) return { fi: b.fi, sl: `${laji || 'taivutusmuoto'} sanasta {${p}}`, huom: '', johdettu: true };
    }
    return null;
  };
  K.haeSana = avain => haeSana(avain);   // tools/tarkista_sivusto.js käyttää samaa hakua
  K.ohjain = (...a) => ohjain(...a);     // assets/asettelu.js käyttää samaa toistonappia
  function haeSuoraan(avain) {
    // Avoinna olevan oppitunnin oma merkintä ensin: sama sana voi tarkoittaa eri oppitunneilla eri asiaa
    // (falta = puuttuu / jalkapallossa virhe). Muualla näkyy ensimmäinen määritelmä.
    const oma = nykyinenOppitunti && nykyinenOppitunti.sanat && nykyinenOppitunti.sanat[avain];
    if (oma && K.sanasto[avain] && K.sanasto[avain].oppitunti !== nykyinenOppitunti.id) return Object.assign({ oppitunti: nykyinenOppitunti.id }, oma, { aa: K.sanasto[avain].aa, ipa: K.sanasto[avain].ipa });
    if (K.sanasto[avain]) return K.sanasto[avain];
    const y = YDIN.get(avain);
    if (y) return { fi: y.fi, aa: y.aa, ipa: y.ipa, sl: AIHEET[y.aihe] || '', huom: y.huom || '', ydin: true };
    const e = ESP[avain];
    return e && e[3] ? { fi: e[3], sl: '', huom: '' } : null;
  }
  const ES_LAJI = { eri: 'eri sana', ansa: 'ansa: väärä ystävä' };
  function espanjaRivi(avain) {
    const e = ESP[avain];
    if (!e) return null;
    // Laji näkyviin rivin alkuun, kun espanja johtaa harhaan (omistaja 13.12.2026: espanjarivin pitää olla yksiselitteinen).
    // Alussa, jotta merkintä ei näytä koskevan oikeaa espanjan sanaa (lukija-agentti: ”ansa” necesitarin vieressä).
    const laji = ES_LAJI[e[1]] ? el('span', { class: e[1] === 'ansa' ? 'es-laji es-laji-ansa' : 'es-laji' }, ES_LAJI[e[1]]) : null;
    const rivi = el('div', { class: 'k-es' }, laji,
      el('span', { class: 'aa-nimi' }, 'espanjaksi'),
      el('span', { class: 'es-sana', lang: 'es' }, e[0]));
    if (e[2]) rivi.append(el('span', { class: 'es-huom' }, e[2]));
    return rivi;
  }

  /* Oppituntien sanasto ja visa (omistaja 14.12.2026: ”The point is to build the lesson around the words. Not just to
     drop them in cold.”): vain oppitunnin oma sanasto (o.sanasto), jonka sanat esiintyvät oppitunnin tekstissä
     (portti tools/tarkista_sanasto.js). Automaattinen ydinsanojen jako (aihe, runko, puhe, kertaus) poistettiin;
     poistetut sanat: docs/YDINSANAT_IRROTETUT_2026-12-14.md. Ydinsanat saavat yhä kuplansa ydinsanalistalta. */
    /* Oppitunnin kaikki opeteltavat sanat syineen. */
  function oppitunninSanat(o) {
    const tulos = new Map();
    for (const k of o.sanasto || []) if (haeSana(k)) tulos.set(k, 'oppitunti');
    return tulos;
  }
  /* Sanat, jotka esiintyvät oppitunnin tekstissä (Espanjasta apua -osio): vain ne, ei pelkkiä sanastomerkintöjä. */
  const tekstiNorm = h => ' ' + String(h || '').toLowerCase().replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ')
    .replace(/[.,!?;:"“”«»()¿¡…–—\/·→=+*]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const tekstissa = (o, k) => (o._teksti || (o._teksti = tekstiNorm(o.html))).includes(' ' + tekstiNorm(k).trim() + ' ');

  const IKONI_SOITA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z"/></svg>';
  const IKONI_SEIS = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" rx="1"/></svg>';

  /* Suomalainen ääntämisohje: tavut viivalla, painollinen tavu ISOIN kirjaimin. */
  function aaHtml(aa) {
    return aa.split(/(\s+|-)/).map(osa => {
      if (osa === '-') return '<span class="tavuviiva">-</span>';
      if (/^\s+$/.test(osa) || !osa) return osa;
      const paino = /\p{Lu}/u.test(osa) && osa === osa.toUpperCase();
      return paino ? `<b>${esc(osa.toLowerCase())}</b>` : esc(osa);
    }).join('');
  }

  /* IPA ilman hakasulkeita; pääpainollinen tavu (painomerkistä ˈ tavun vokaaliin asti) ja sivupainon merkki ˌ
     punaisella. IPA:ssa ei ole tavurajoja, joten korostus päättyy painollisen tavun vokaaliin. */
  const IPA_VOKAALI = 'aeiouɐɛɔæʊɪyəɨãẽĩõũ';
  const IPA_PAINO = new RegExp(`ˈ[^${IPA_VOKAALI}\\sˈˌ.]*[${IPA_VOKAALI}]\u0303?(?:[ʊɪjw]\u0303?)?`, 'u');
  function ipaHtml(ipa) {
    const t = esc(String(ipa).replace(/^\s*\[|\]\s*$/g, ''));
    return t.replace(IPA_PAINO, m => `<b>${m}</b>`).replace(/ˌ/g, '<i>ˌ</i>');
  }

  /* Ääntämisen kaksi riviä ilman otsikoita: ylempänä IPA (punainen paino), alempana suomalainen ohje (sininen paino). */
  function aantaminen(s, luokka) {
    const k = el('div', { class: luokka });
    if (s.ipa) {
      const ipa = el('span', { class: 'aa-ipa', title: 'Kansainvälinen foneettinen aakkosto (IPA)' });
      ipa.innerHTML = ipaHtml(s.ipa);
      k.append(ipa);
    }
    if (s.aa) {
      const fi = el('span', { class: 'aa-fi', title: 'Ääntämisohje suomalaisin kirjaimin' });
      fi.innerHTML = aaHtml(s.aa);
      k.append(fi);
    }
    return k;
  }

  /* Kuvat ladataan suoraan tiedostosta (toimii levyltä ja palvelimelta kaikissa selaimissa). */
  function lataaKuva(img, kuva) {
    img.src = typeof kuva === 'string' ? kuva : kuva.src;
  }

  /* Merkintäteksti, jossa {sana} viittaa sanastoon: viittauksesta tulee oma, sisäkkäin avautuva kupla. */
  function merkinta(teksti) {
    const frag = document.createDocumentFragment();
    const osat = String(teksti || '').split(/\{([^}]+)\}/);
    osat.forEach((osa, i) => {
      if (i % 2 === 0) { if (osa) frag.append(osa); return; }
      const avain = norm(osa);
      frag.append(haeSana(avain)
        ? el('span', { class: 'w', 'data-k': avain, tabindex: '0', lang: 'pt-BR' }, osa)
        : el('span', { class: 'pt', lang: 'pt-BR' }, osa));
    });
    return frag;
  }

  /* ---------- toistopainike ▶ (Belo Horizonten ääntämys) ---------- */

  // klik (valinnainen): oma painallus; saa oletustoiminnon funktiona (dialogin repliikit ja palkki, ks. Dialogin tauko).
  function ohjain(hae, { aina = false, nimi = 'Kuuntele', teksti = '', klik = null } = {}) {
    const kehys = el('span', { class: 'ohj' + (aina ? ' aina' : '') });
    const nappi = el('button', { type: 'button', class: 'soita', 'aria-label': nimi, title: nimi });
    nappi.innerHTML = IKONI_SOITA + (teksti ? `<span>${esc(teksti)}</span>` : '');
    const tila = {
      alku() { kehys.classList.add('paalla'); nappi.querySelector('svg').outerHTML = IKONI_SEIS; },
      loppu() { kehys.classList.remove('paalla'); nappi.querySelector('svg').outerHTML = IKONI_SOITA; }
    };
    const oletus = () => {
      if (kehys.classList.contains('paalla')) { A.pysayta(); return; }
      const jono = hae();
      if (jono.length) A.soita(jono, { ohjain: tila });
    };
    nappi.addEventListener('click', e => {
      e.stopPropagation();
      if (klik) klik(oletus, nappi); else oletus();
    });
    kehys.append(nappi);
    return kehys;
  }

  /* ---------- Dialogin tauko (7.12.2026, Tottakain mallin mukaan; omistaja: ”Passo only needs the usability”) ----------
     Dialogin (.kpl) soidessa palkin ja jokaisen repliikin nappi on ⏸, ja mikä tahansa niistä pysäyttää ja muistaa
     repliikin. Tauolla repliikin ▶ soittaa dialogin siitä repliikistä loppuun; palkin ▶ jatkaa repliikistä, jolla tauko
     tuli. Ilman dialogin toistoa tai taukoa repliikin ▶ soittaa vain repliikin (ennallaan). Muu ääni (toinen dialogi,
     sana, kupla, roolileikki) tai Aani.pysayta() muualta lopettaa dialogin ja tauon. */
  const IKONI_TAUKO = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10" rx=".8"/><rect x="9.5" y="3" width="3" height="10" rx=".8"/></svg>';
  const Dialogi = { k: null, tila: null, kohta: 0, alku: 0, tauotaan: false };   // tila: 'soi' | 'tauko' | null
  let toistoNaytto = () => {};   // leijuvan toistonapin tilan päivitys (toistonappi() asettaa)
  const dialoginRivit = k => $$('.s', k);
  function dialoginNaytto(k, tila) {
    const soi = tila === 'soi';
    $$('.s > .ohj > button.soita, .kpl-palkki > .ohj > button.soita', k).forEach(b => {
      const svg = b.querySelector('svg');
      if (svg) svg.outerHTML = soi ? IKONI_TAUKO : IKONI_SOITA;
      if (!b.dataset.nimi) b.dataset.nimi = b.getAttribute('aria-label') || '';
      const n = soi ? 'Pysäytä dialogi tauolle' : b.dataset.nimi;
      b.setAttribute('aria-label', n); b.title = n;
    });
    const palkki = $('.kpl-palkki > .ohj', k);
    if (palkki) palkki.classList.toggle('paalla', soi);
    k.classList.toggle('dialogi-tauolla', tila === 'tauko');
    $$('.s.tauko-kohta', k).forEach(s => s.classList.remove('tauko-kohta'));
    if (tila === 'tauko') { const s = dialoginRivit(k)[Dialogi.kohta]; if (s) s.classList.add('tauko-kohta'); }
  }
  function lopetaDialogi() {
    const k = Dialogi.k;
    Object.assign(Dialogi, { k: null, tila: null, kohta: 0, alku: 0 });
    if (k) dialoginNaytto(k, null);
    toistoNaytto();
  }
  function soitaDialogi(k, alku) {
    const jono = dialoginRivit(k).slice(alku).map(alkio);
    if (!jono.length) return;
    A.soita(jono, { dialogi: true, ohjain: {
      alku() {
        if (Dialogi.k && Dialogi.k !== k) lopetaDialogi();
        Object.assign(Dialogi, { k, tila: 'soi', alku, kohta: alku });
        dialoginNaytto(k, 'soi');
      },
      loppu() {
        if (Dialogi.k !== k) return;
        if (Dialogi.tauotaan) { Dialogi.tila = 'tauko'; dialoginNaytto(k, 'tauko'); }
        else lopetaDialogi();
      }
    } });
  }
  function tauotaDialogi(k) {
    const nyt = dialoginRivit(k).findIndex(s => s.classList.contains('soi'));   // aani.js merkitsee soivan repliikin .soi
    Dialogi.kohta = nyt >= 0 ? nyt : Dialogi.alku;
    Dialogi.tauotaan = true;
    try { pysaytaAlkup(); } finally { Dialogi.tauotaan = false; }
  }
  // Palkin ▶/⏸ ja repliikin ▶/⏸ dialogissa k.
  const dialoginPalkki = k => () => {
    if (Dialogi.k === k && Dialogi.tila === 'soi') return tauotaDialogi(k);
    soitaDialogi(k, Dialogi.k === k && Dialogi.tila === 'tauko' ? Dialogi.kohta : 0);
  };
  const dialoginRivi = s => oletus => {
    const k = s.closest('.kpl');
    if (k && Dialogi.k === k && Dialogi.tila === 'soi') return tauotaDialogi(k);
    if (k && Dialogi.k === k && Dialogi.tila === 'tauko') return soitaDialogi(k, dialoginRivit(k).indexOf(s));
    oletus();
  };
  // Kaikki muu toisto kulkee Aani.soita- ja Aani.pysayta-kutsujen kautta (myös muut moduulit: sama olio): ne lopettavat tauon.
  const soitaAlkup = A.soita, pysaytaAlkup = A.pysayta;
  A.soita = (jono, valinnat = {}) => { if (!valinnat.dialogi && Dialogi.tila === 'tauko') lopetaDialogi(); return soitaAlkup(jono, valinnat); };
  A.pysayta = () => { pysaytaAlkup(); if (Dialogi.tila === 'tauko') lopetaDialogi(); };

  /* Pieni ilmoitus äsken painetun kohdan viereen, kun mitään ei voi soittaa (aani.js: ei äänitettä eikä selaimen ääntä;
     7.12.2026 Tottakain mallin mukaan): painallus ei jää ilman vastetta. */
  const toastEl = el('div', { class: 'aani-toast', role: 'status', 'aria-live': 'polite', hidden: true });
  let toastAjastin = 0, viimeKlikkaus = { el: null, aika: 0 };
  function toast(kohde, teksti) {
    if (!toastEl.isConnected) document.body.append(toastEl);
    toastEl.textContent = teksti;
    toastEl.hidden = false;
    const r = kohde && kohde.isConnected ? kohde.getBoundingClientRect() : null;
    const vw = document.documentElement.clientWidth;
    const leveys = toastEl.offsetWidth;
    const x = r ? Math.max(8, Math.min(r.left, vw - leveys - 8)) : Math.max(8, (vw - leveys) / 2);
    const y = r ? r.bottom + 6 : 70;
    toastEl.style.left = (x + window.scrollX) + 'px';
    toastEl.style.top = (y + window.scrollY) + 'px';
    clearTimeout(toastAjastin);
    toastAjastin = setTimeout(() => { toastEl.hidden = true; }, 5000);
  }
  // Kuplasana kysymyksen <summary>-rivillä (14.12.2026): napautus avaa kuplan mutta ei vastausta.
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('summary .w')) e.preventDefault(); }, true);
  document.addEventListener('click', e => {
    const k = e.target.closest && e.target.closest('button, a, [role="button"], .w, .pt');
    viimeKlikkaus = { el: k || e.target, aika: Date.now() };
  }, true);
  document.addEventListener('aani-virhe', e => {
    if (Date.now() - viimeKlikkaus.aika < 4000) toast(viimeKlikkaus.el, e.detail + ' Katso Asetukset → Äänitesti.');
  });

  function alkio(s) {
    const h = s.dataset.h || s.closest('[data-h]')?.dataset.h;
    const hahmo = (nykyinenOppitunti && nykyinenOppitunti.hahmot || {})[h] || {};
    return { teksti: s.dataset.puhu, tyyppi: hahmo.tyyppi || 'kertoja', vaihto: hahmo.vaihto || 0, el: s };
  }
  const sana = (teksti, elementti) => [{ teksti, tyyppi: 'kertoja', el: elementti || null }];

  /* ---------- sanojen glossaus ---------- */

  function glossaa(juuri) {
    const kavelija = document.createTreeWalker(juuri, NodeFilter.SHOW_TEXT);
    const solmut = [];
    while (kavelija.nextNode()) solmut.push(kavelija.currentNode);
    for (const solmu of solmut) {
      if (solmu.parentElement.closest('.w, .puhuja, .kaannos, .ohj')) continue;
      const osat = solmu.nodeValue.split(/([\p{L}\p{M}]+(?:[-'][\p{L}\p{M}]+)*)/u);
      const sanat = [];
      for (let i = 1; i < osat.length; i += 2) sanat.push(i);
      if (!sanat.length) continue;
      const frag = document.createDocumentFragment();
      let kohta = 0;
      let si = 0;
      while (si < sanat.length) {
        let osuma = null;
        for (let n = Math.min(MAKS_FRAASI, sanat.length - si); n >= 1; n--) {
          const alku = sanat[si], loppu = sanat[si + n - 1];
          const teksti = osat.slice(alku, loppu + 1).join('');
          if (n > 1 && /[.,!?;:]/.test(teksti)) continue;
          const avain = norm(teksti);
          if (haeSana(avain)) { osuma = { n, alku, loppu, teksti, avain }; break; }
        }
        if (osuma) {
          frag.append(osat.slice(kohta, osuma.alku).join(''));
          frag.append(el('span', { class: 'w', 'data-k': osuma.avain, tabindex: '0' }, osuma.teksti));
          kohta = osuma.loppu + 1;
          si += osuma.n;
        } else {
          si += 1;
        }
      }
      frag.append(osat.slice(kohta).join(''));
      solmu.replaceWith(frag);
    }
  }

  /* ---------- sisäkkäiset puhekuplat ---------- */

  const kuplat = [];   // [{ el, sana }], indeksi = taso
  let piiloAjastin = 0, nayttoAjastin = 0;

  function kuplanTaso(elementti) {
    const k = elementti.closest('.kupla');
    return k ? Number(k.dataset.taso) + 1 : 0;
  }

  /* Verbin taivutustaulukko kuplaan (omistaja 13.12.2026: ”build with the kyllä rows”; assets/taivutus.js). Aina sama
     sisältö: preesens, perfekti ja imperfekti persoonissa eu, você, nós, vocês; alla gerundi, partisiippi ja käsky.
     Kuplan sana korostetaan jokaisessa solussa, jossa se on; säännöllisen muodon pääte on värillä. Refleksiiviverbin
     pronomini on persoonan sarakkeessa (eu me | chamo | chamei | chamava), jotta taulukko mahtuu puhelimeen; pitkä muoto
     saa rivinvaihdon vartalon ja päätteen väliin vain, kun tila loppuu (375 px: cumprimentávamos). */
  const TAIVUTUS_PERSOONAT = ['eu', 'você', 'nós', 'vocês'];
  const TAIVUTUS_REFL = ['me', 'se', 'nos', 'se'];
  const TAIVUTUS_AJAT = [['pre', 'preesens'], ['per', 'perfekti'], ['imp', 'imperfekti']];
  function taivutusTaulu(avain, s, naytetty) {
    const inf = K.verbinPerusmuoto ? K.verbinPerusmuoto(avain, s) : null;
    const t = inf ? K.taivutus(inf) : null;
    if (!t) return null;
    const tama = new Set([String(naytetty).toLowerCase().trim(), String(avain).toLowerCase()]);
    if (t.refl) for (const x of [...tama]) tama.add(x.split(' ').pop());   // ”me chamo” → chamo
    const vartalo = /(ar|er|ir)$/.test(t.verbi) ? t.verbi.slice(0, -2) : null;
    // Muoto: säännöllisen muodon pääte värillä (.k-paate), kuplan sana korostettuna (.k-tama).
    const muoto = (f, saan, jalessa) => {
      const kehys = el('span', { class: 'k-muoto', lang: 'pt-BR' });
      if (tama.has(f.toLowerCase())) kehys.classList.add('k-tama');
      if (vartalo && f === saan && f.startsWith(vartalo) && f.length > vartalo.length) {
        kehys.append(vartalo, el('wbr', {}), el('span', { class: 'k-paate' }, f.slice(vartalo.length)));
      } else kehys.append(f);
      if (jalessa) kehys.append(jalessa);
      return kehys;
    };
    const otsikot = el('tr', {}, el('th', {}), ...TAIVUTUS_AJAT.map(([, nimi]) => el('th', { scope: 'col' }, nimi)));
    const rivit = TAIVUTUS_PERSOONAT.map((p, i) => el('tr', {},
      el('th', { scope: 'row', lang: 'pt-BR' }, t.refl ? p + ' ' + TAIVUTUS_REFL[i] : p),
      ...TAIVUTUS_AJAT.map(([a]) => el('td', {}, muoto(t[a][i], t.saan[a][i])))));
    const taulu = el('table', { class: 'k-taivutus-taulu' }, el('thead', {}, otsikot), el('tbody', {}, ...rivit));
    const kasky = i => muoto(t.kask[i], t.saan.kask[i], (t.refl ? '-se' : '') + '!');
    const muut = el('p', { class: 'k-muodot' },
      el('span', { class: 'k-muodot-nimi' }, 'gerundi'), ' ', muoto(t.ger, t.saan.ger), ' · ',
      el('span', { class: 'k-muodot-nimi' }, 'partisiippi'), ' ', muoto(t.par, t.saan.par),
      ...(t.kask ? [' · ', el('span', { class: 'k-muodot-nimi' }, 'käsky'), ' ', kasky(0), ', ', kasky(1)] : []));
    return el('div', { class: 'k-taivutus' }, el('div', { class: 'k-taivutus-kehys' }, taulu), muut);
  }

  /* Perusmuoto kuplan otsakkeeseen (omistaja 13.12.2026: ”the verb basic form is buried and hard to see, pick it up in
     the bubbles … e.g. top right”). Taivutetun muodon merkinnässä ”perusmuoto {ficar}” tai monikon ”yksikkö {você}”
     (huom tai sl): sana otetaan otsakkeeseen linkkinä (avaa oman kuplansa) ja poistetaan harmaalta riviltä. */
  const PERUS_MERKINTA = /(perusmuoto|yksikkö|verbi)\s+(?:\{([^}]+)\}|(?<!verbi\s+)([\p{L}-]+))/u;
  function erotaPerusmuoto(s, avain) {
    for (const kentta of ['huom', 'sl']) {
      const t = String(s[kentta] || '');
      const m = PERUS_MERKINTA.exec(t);
      if (!m) continue;
      const sana = (m[2] || m[3]).trim();
      if (norm(sana) === avain) return null;
      // ”verbi {ser}”: sanaluokka jää harmaalle riville (”verbi”), otsakkeessa nimi ”perusmuoto”.
      const pois = m[1] === 'verbi' ? m[0].slice(m[1].length) : m[0];
      const alku = m[1] === 'verbi' ? m.index + m[1].length : m.index;
      const loput = (t.slice(0, alku) + t.slice(alku + pois.length)).replace(/^[\s;,·]+|[\s;,·]+$/g, '').replace(/([;,])\s*[;,]/g, '$1');
      return { nimi: m[1] === 'verbi' ? 'perusmuoto' : m[1], sana, kentta, loput };
    }
    return null;
  }

  function rakennaKupla(kupla, sanaEl) {
    const avain = sanaEl.dataset.k;
    const s = haeSana(avain);
    const naytetty = sanaEl.textContent;
    kupla.innerHTML = '';
    const yla = el('div', { class: 'k-yla' });
    yla.append(el('span', { class: 'k-pt', lang: 'pt-BR' }, naytetty));
    const perus = erotaPerusmuoto(s, avain);
    if (perus) yla.append(el('span', { class: 'k-perus' }, el('span', { class: 'k-perus-nimi' }, perus.nimi), merkinta('{' + perus.sana + '}')));
    yla.append(ohjain(() => sana(naytetty, sanaEl), { aina: true, nimi: 'Kuuntele sana' }));
    kupla.append(yla);
    if (s.aa || s.ipa) kupla.append(aantaminen(s, 'k-aa'));
    kupla.append(el('div', { class: 'k-fi' }, merkinta(s.fi)));
    const taivutus = taivutusTaulu(avain, s, naytetty);
    // Ydinsanan harmaa rivi on aihe (ajattelu, toiminta); verbille sanaluokka eteen, kuten oppituntien verbeillä.
    let sl = taivutus && s.ydin ? 'verbi, perusmuoto' + (s.sl ? ' · ' + s.sl : '') : s.sl;
    let huom = s.huom;
    if (perus && perus.kentta === 'huom') huom = perus.loput;
    if (perus && perus.kentta === 'sl') sl = perus.loput;
    if (sl || huom) {
      const t = el('div', { class: 'k-sl' }, merkinta(sl || ''));
      if (sl && huom) t.append(' · ');
      if (huom) t.append(merkinta(huom));
      kupla.append(t);
    }
    if (taivutus) { kupla.classList.add('k-verbi'); kupla.append(taivutus); }
    const es = espanjaRivi(avain);
    if (es) kupla.append(es);
    const osat = avain.split(' ');
    if (osat.length > 1) {
      const lista = el('div', { class: 'k-osat' });
      for (const w of osat) {
        if (!haeSana(w)) continue;
        const rivi = el('div', { class: 'k-osa' });
        rivi.append(el('span', { class: 'w k-osa-pt', 'data-k': w, tabindex: '0', lang: 'pt-BR' }, w),
          el('span', { class: 'k-osa-fi' }, haeSana(w).fi));
        lista.append(rivi);
      }
      if (lista.childElementCount) kupla.append(el('div', { class: 'k-otsake' }, 'Sana sanalta'), lista);
    }
  }

  function suljeTasot(alkaen) {
    while (kuplat.length > alkaen) kuplat.pop().el.remove();
  }

  function naytaKupla(sanaEl) {
    if (!haeSana(sanaEl.dataset.k)) return;
    clearTimeout(piiloAjastin);
    const taso = kuplanTaso(sanaEl);
    if (kuplat[taso] && kuplat[taso].sana === sanaEl) { suljeTasot(taso + 1); return; }
    suljeTasot(taso);
    const kupla = el('div', { class: 'kupla', role: 'tooltip', 'data-taso': String(taso) });
    kupla.style.zIndex = String(50 + taso);
    rakennaKupla(kupla, sanaEl);
    document.body.append(kupla);
    kuplat.push({ el: kupla, sana: sanaEl });
    const r = sanaEl.getBoundingClientRect();
    const leveys = kupla.offsetWidth, korkeus = kupla.offsetHeight;
    let x = r.left + window.scrollX + (taso ? 24 : r.width / 2 - leveys / 2);
    x = Math.max(window.scrollX + 12, Math.min(x, window.scrollX + document.documentElement.clientWidth - leveys - 12));
    let y = r.bottom + window.scrollY + 8;
    if (r.bottom + korkeus + 16 > window.innerHeight && r.top > korkeus + 16) y = r.top + window.scrollY - korkeus - 8;
    kupla.style.left = x + 'px';
    kupla.style.top = y + 'px';
  }
  function piilotaKuplat(heti) {
    clearTimeout(nayttoAjastin);
    clearTimeout(piiloAjastin);
    if (heti) suljeTasot(0);
    else piiloAjastin = setTimeout(() => suljeTasot(0), 320);
  }

  const kosketus = window.matchMedia('(hover: none)');

  /* Kupla avautuu ja sulkeutuu ilman viivettä. Sanan ja kuplan välinen rako on katettu näkymättömällä reunalla
     (.kupla::before/::after), joten osoittimen voi viedä kuplaan; kupla sulkeutuu vasta, kun osoitin menee muualle. */
  document.addEventListener('mouseover', e => {
    if (kosketus.matches) return;
    const w = e.target.closest('.w');
    if (w) { clearTimeout(piiloAjastin); clearTimeout(nayttoAjastin); naytaKupla(w); return; }
    if (e.target.closest('.kupla')) clearTimeout(piiloAjastin);
  });
  document.addEventListener('mouseout', e => {
    if (kosketus.matches) return;
    if (!e.target.closest('.w, .kupla')) return;
    const minne = e.relatedTarget;
    if (minne && minne.closest && minne.closest('.w, .kupla')) return;
    piilotaKuplat(true);
  });
  document.addEventListener('focusin', e => { const w = e.target.closest('.w'); if (w) naytaKupla(w); });
  document.addEventListener('click', e => {
    const w = e.target.closest('.w');
    if (w) {
      naytaKupla(w);
      A.soita(sana(w.textContent, w));
      return;
    }
    const p = e.target.closest('.pt');
    if (p) { A.soita(sana(p.textContent, p)); return; }
    if (!e.target.closest('.kupla')) piilotaKuplat(true);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { A.pysayta(); piilotaKuplat(true); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('w')) {
      e.preventDefault();
      A.soita(sana(e.target.textContent, e.target));
    }
  });

  /* ---------- sisällön valmistelu ---------- */

  function valmistele(juuri, o) {
    const hahmot = (o && o.hahmot) || {};
    const jarjestys = Object.keys(hahmot);

    $$('.s', juuri).forEach(s => {
      const lause = el('span', { class: 'lause', lang: 'pt-BR' });
      while (s.firstChild) lause.append(s.firstChild);
      s.dataset.puhu = s.dataset.puhu || lause.textContent.trim().replace(/\s+/g, ' ');
      glossaa(lause);
      const h = s.dataset.h;
      const puhuja = h && hahmot[h]
        ? el('span', { class: 'puhuja', 'data-p': String(jarjestys.indexOf(h)) }, hahmot[h].nimi)
        : null;
      const kaannos = s.dataset.fi ? el('span', { class: 'kaannos' }, s.dataset.fi) : null;
      s.append(ohjain(() => [alkio(s)], { nimi: 'Kuuntele lause', klik: s.closest('.kpl') ? dialoginRivi(s) : null }));
      if (puhuja) {
        const kasvo = window.Kuvitus && window.Kuvitus.avatar(h, 'puhuja-kasvo');
        if (kasvo) puhuja.prepend(kasvo);
        s.append(puhuja); s.classList.add('on-puhuja');
      }
      s.append(lause);
      if (kaannos) s.append(kaannos);
    });

    $$('.kpl', juuri).forEach(k => {
      const nimi = k.dataset.nimi || 'Kuuntele kappale';
      const palkki = el('div', { class: 'kpl-palkki' });
      palkki.append(ohjain(() => $$('.s', k).map(alkio), { aina: true, nimi, teksti: nimi, klik: dialoginPalkki(k) }));
      k.prepend(palkki);
    });

    $$('.pt', juuri).forEach(p => { p.setAttribute('lang', 'pt-BR'); glossaa(p); });

    valmisteleTehtavat(juuri, hahmot);

    // Leveät taulukot vierivät omassa laatikossaan, jottei koko sivu leviä puhelimella.
    $$('table', juuri).forEach(t => {
      if (t.closest('.taulukko-kaari, .vieritys')) return;
      const kaari = el('div', { class: 'vieritys' });
      t.replaceWith(kaari);
      kaari.append(t);
    });

    $$('.valinta', juuri).forEach(v => {
      const oikea = norm(v.dataset.oikea || '');
      const palaute = el('p', { class: 'palaute', 'aria-live': 'polite' });
      if (v.dataset.kuuntele) {
        const kohta = $('.kysymys', v) || v.firstElementChild;
        kohta.prepend(ohjain(() => sana(v.dataset.kuuntele), { aina: true, nimi: 'Kuuntele tehtävä' }));
      }
      $$('.vaihtoehdot button', v).forEach(b => {
        // Suomenkieliset vaihtoehdot (<div class="vaihtoehdot" lang="fi">) eivät ole kohdekieltä: niitä ei lueta ääneen.
        const suomeksi = !!b.closest('[lang="fi"]');
        if (!suomeksi) b.setAttribute('lang', 'pt-BR');
        b.addEventListener('click', () => {
          const ok = norm(b.textContent) === oikea;
          $$('.vaihtoehdot button', v).forEach(x => x.classList.remove('vaarin'));
          b.classList.add(ok ? 'oikein' : 'vaarin');
          palaute.textContent = ok ? 'Oikein!' : 'Ei aivan. Kuuntele uudelleen ja kokeile toista.';
          palaute.className = 'palaute ' + (ok ? 'ok' : 'ei');
          ilmoitaTulos(v, ok ? 'oikein' : 'vaarin');
          if (!suomeksi) A.soita(sana(b.textContent));
        });
      });
      v.append(palaute);
    });
  }

  /* ---------- tehtäväkomponentit ---------- */

  const TYYPIT = { keskustelu: ['🗣', 'Keskustelu'], kuuntelu: ['🎧', 'Kuuntelu'], kirjoitus: ['✍', 'Kirjoitus'], valinta: ['👆', 'Valitse'] };
  // Kirjoitustehtävä, jossa ei kirjoiteta (vain valinta, yhdistely tai napsautus), saa merkin Valitse (omistaja 13.12.2026).
  const KIRJOITUS_OSAT = '.aukot, .sanelu, .kaanna, input, textarea';
  // Vastausten vertailu: lisäksi heittomerkit pois (d'água = d’água = dágua; 'sauna' = sauna), 14.12.2026
  // wi-fi = wifi; R$ 1.000 = R$1000 = 1000 reais; 900 € = €900 = 900 euros (Tottakain l08-arvio, l07-lukija 14.12.2026)
  // Kellonaika: 07:20 = 7:20 = 7.20 = 7h20 (etunolla ja erotin vapaat; l10-lukija 14.12.2026)
  const vertaa = s => norm(String(s).replace(/(^|[^\d])0?(\d{1,2})\s*[:.h]\s*(\d\d)(?!\d)/g, '$1$2:$3')).replace(/['’‘]/g, '').replace(/\bwi-?fi\b/g, 'wifi').replace(/r\$\s*(\d+)/g, '$1 reais').replace(/(\d+)\s*€/g, '$1 euros').replace(/€\s*(\d+)/g, '$1 euros').replace(/\s+/g, ' ');
  // Samat sanat eri kirjoitusasuin: pra = para, pro = para o, pras/pros; louro = loiro (Tottakain l16–l17-toteutusarvio,
  // pääistunto 14.12.2026). Ei tiukoissa kohdissa (data-kehys="tiukka") eikä sanelussa: ne testaavat puhuttua muotoa.
  const samat = s => s.replace(/(^| )para (o|a|os|as)(?= |$)/g, '$1pr$2').replace(/(^| )para(?= |$)/g, '$1pra').replace(/(^| )lour(o|a|os|as)(?= |$)/g, '$1loir$2');
  const ilmanAksentteja = s => s.normalize('NFD').replace(/\p{M}/gu, '');
  // Henkilön nimen edessä artikkeli on vapaa: o Jay = Jay, a Maia = Maia (pääistunto 14.12.2026, Tottakain arvio).
  // Nimet ovat oppituntien hahmojen nimiä (ei Kertoja); paikkojen artikkeleihin (o Brasil) tämä ei koske.
  let NIMET = null;
  const nimet = () => NIMET || (NIMET = new Set(K.oppitunnit.flatMap(o => Object.values(o.hahmot || {}))
    .map(h => ilmanAksentteja(String(h.nimi || '').toLowerCase())).filter(n => n && n !== 'kertoja' && !n.includes(' '))));
  const ilmanNimenArtikkelia = s => s.replace(/(^| )(?:o|a) (\p{L}+)/gu, (m, alku, w) => nimet().has(ilmanAksentteja(w)) ? alku + w : m);
  // Kohteliaisuuskehys (§2b.6, pääistunto 14.12.2026): alun tai lopun oi, olá, com licença, desculpa/desculpe, por favor,
  // moço/moça, o senhor/a senhora ja pilkulla erotettu puhuttelu (hahmon nimi, dona/seu + nimi) ovat vapaita.
  // Nimi ilman pilkkua ei ole kehys (muuten ”Maia é…” kelpaisi vastaukseen ”Jay é…”). Kohde, joka testaa kehyssanaa,
  // kytkee säännön pois: data-kehys="tiukka" aukossa, aukkoryhmässä tai käännöksessä. Sanelussa sääntö ei ole käytössä.
  const KEHYS_ALKU = ['oi', 'olá', 'com licença', 'desculpa', 'desculpe', 'por favor', 'moço', 'moça', 'o senhor', 'a senhora'];
  const KEHYS_LOPPU = ['por favor'];
  const SIDOS = new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'de', 'da', 'do', 'das', 'dos', 'com', 'em', 'no', 'na', 'para', 'pra', 'pro', 'e', 'ou']);
  function ilmanKehysta(raaka) {
    const s = String(raaka).toLowerCase().replace(/[.!?;:"“”«»()¿¡…–—'’‘]/g, ' ').replace(/\s+/g, ' ').trim();
    const osat = s.split(/\s*,\s*/).filter(Boolean);
    const kehysOsa = o => KEHYS_ALKU.includes(o) || nimet().has(ilmanAksentteja(o.replace(/^(dona|seu) /, ''))) || /^(dona|seu) \p{L}+$/u.test(o);
    while (osat.length > 1 && kehysOsa(osat[0])) osat.shift();
    while (osat.length > 1 && kehysOsa(osat[osat.length - 1])) osat.pop();
    let t = osat.join(' '), ennen;
    do {
      ennen = t;
      for (const k of KEHYS_ALKU) if (t.startsWith(k + ' ')) t = t.slice(k.length + 1);
      for (const k of KEHYS_LOPPU) if (t.endsWith(' ' + k)) t = t.slice(0, -k.length - 1);
    } while (t !== ennen);
    const sanat = t.split(' ').filter(Boolean);
    // Ydin ei saa loppua artikkeliin tai prepositioon (silloin poistettu osa oli sisältöä).
    if (!sanat.length || SIDOS.has(sanat[sanat.length - 1])) return '';
    return ilmanNimenArtikkelia(vertaa(sanat.join(' ')));
  }
  // arvioi.osuma = vaihtoehto, johon vastaus osui (aksenttivihje näyttää juuri sen; Tottakain arvio 14.12.2026).
  // lahes = lähes oikeat vastaukset (data-lahes): oikeaa portugalia, mutta ei harjoiteltava sana. Tulos 'lahes' ei
  // hyväksy kohtaa (G3-pakotus säilyy), mutta palaute on ystävällinen (pääistunnon linjaus 14.12.2026).
  function arvioi(vastaus, oikeat, tiukka, lahes) {
    arvioi.osuma = null;
    const v = vertaa(vastaus);
    if (!v) return 'tyhja';
    for (const o of oikeat) {
      if (v === vertaa(o)) { arvioi.osuma = o; return 'oikein'; }
      if (ilmanAksentteja(v) === ilmanAksentteja(vertaa(o))) { arvioi.osuma = o; return 'aksentti'; }
    }
    const vn = ilmanNimenArtikkelia(v);
    for (const o of oikeat) {
      const on = ilmanNimenArtikkelia(vertaa(o));
      if (vn === on) { arvioi.osuma = o; return 'oikein'; }
      if (ilmanAksentteja(vn) === ilmanAksentteja(on)) { arvioi.osuma = o; return 'aksentti'; }
    }
    if (!tiukka) {
      const ve = samat(vn);
      for (const o of oikeat) {
        const oe = samat(ilmanNimenArtikkelia(vertaa(o)));
        if (ve === oe) { arvioi.osuma = o; return 'oikein'; }
        if (ilmanAksentteja(ve) === ilmanAksentteja(oe)) { arvioi.osuma = o; return 'aksentti'; }
      }
      const vk = samat(ilmanKehysta(vastaus));
      if (vk) for (const o of oikeat) {
        const ok = samat(ilmanKehysta(o));
        if (!ok) continue;
        if (vk === ok) { arvioi.osuma = o; return 'oikein'; }
        if (ilmanAksentteja(vk) === ilmanAksentteja(ok)) { arvioi.osuma = o; return 'aksentti'; }
      }
    }
    if (lahes && lahes.length) {
      const t = arvioi(vastaus, lahes, tiukka);
      if (t === 'oikein' || t === 'aksentti') return 'lahes';
      arvioi.osuma = null;
    }
    return 'vaarin';
  }
  // Aksentit saa jättää kirjoittamatta (käyttäjän päätös 16.10.2026: e = é, sao = são). Vastaus hyväksytään, ja
  // palaute näyttää oikean kirjoitusasun, jotta aksentit tulevat tutuiksi.
  const PALAUTE = { oikein: 'Oikein!', aksentti: 'Oikein!', vaarin: 'Ei aivan.', lahes: 'Oikein portugaliksi!', tyhja: '' };
  const lahesTeksti = kohde => `Oikein portugaliksi! Tässä harjoitellaan kuitenkin: ${String(kohde).trim().replace(/[.!?…]+$/, '')}. Kirjoita se.`;
  const lahesLista = e => (e.dataset.lahes ? e.dataset.lahes.split('|') : null);
  /* Tehtävän tulos tapahtumana (passo:tulos): tulos 'oikein' | 'vaarin' | 'osittain', lisäksi oikein/yhteensa.
     Kuuntelija: Manaattilan kelluva manaatti (assets/kuvitus.js). */
  const ilmoitaTulos = (kohde, tulos, tieto = {}) => {
    if (kohde) kohde.dispatchEvent(new CustomEvent('passo:tulos', { bubbles: true, detail: Object.assign({ tulos }, tieto) }));
  };
  const hyvaksytty = tulos => tulos === 'oikein' || tulos === 'aksentti';

  function valmisteleTehtavat(juuri, hahmot) {
    // Tehtävän otsikko ja tyyppimerkki
    $$('.tehtava', juuri).forEach(t => {
      const laji = t.dataset.tyyppi === 'kirjoitus' && !t.querySelector(KIRJOITUS_OSAT) ? 'valinta' : t.dataset.tyyppi;
      const tyyppi = TYYPIT[laji];
      if (tyyppi && !t.querySelector('.tehtava-merkki')) {
        t.prepend(el('span', { class: 'tehtava-merkki', 'data-tyyppi': laji, title: tyyppi[1] }, tyyppi[0] + ' ' + tyyppi[1]));
      }
    });

    // Aukkotehtävä: <span class="aukko" data-oikea="sou|é"></span>
    $$('.aukot', juuri).forEach(ryhma => {
      const kentat = [];
      // Sanapankki (G5): uudet sanat tarvittavassa muodossa, aiemmat perusmuodossa (taivutettava).
      if (ryhma.dataset.pankki) {
        const pankki = el('p', { class: 'sanapankki', lang: 'pt-BR' }, el('span', { class: 'sanapankki-nimi', lang: 'fi' }, 'Sanapankki:'));
        ryhma.dataset.pankki.split(',').map(x => x.trim()).filter(Boolean).forEach(w => pankki.append(el('span', { class: 'sanapankki-sana' }, w)));
        ryhma.prepend(pankki);
      }
      $$('.aukko', ryhma).forEach(a => {
        const oikeat = (a.dataset.oikea || '').split('|');
        const syote = el('input', { type: 'text', class: 'aukko-syote', size: String(Math.max(4, ...oikeat.map(o => o.length)) + 1), 'aria-label': 'Vastaus', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', lang: 'pt-BR', 'data-oikea': a.dataset.oikea || '', 'data-kehys': (a.dataset.kehys || ryhma.dataset.kehys || null), 'data-lahes': a.dataset.lahes || null, 'data-kohde': a.dataset.kohde || null });
        a.replaceWith(syote);
        kentat.push([syote, oikeat]);
      });
      const tila = el('p', { class: 'palaute', 'aria-live': 'polite' });
      const tarkista = el('button', { type: 'button', class: 'pieni-nappi' }, 'Tarkista');
      const nayta = el('button', { type: 'button', class: 'pieni-nappi toissijainen' }, 'Näytä vastaukset');
      tarkista.addEventListener('click', () => {
        let ok = 0, vaarin = 0; const lahesHuom = [];
        for (const [s, o] of kentat) {
          const tulos = arvioi(s.value, o, s.dataset.kehys === 'tiukka', lahesLista(s));
          s.dataset.tulos = tulos;
          s.title = tulos === 'aksentti' ? `Oikein! Aksentein: ${arvioi.osuma || o[0]}` : tulos === 'lahes' ? lahesTeksti(s.dataset.kohde || o[0]) : PALAUTE[tulos];
          if (hyvaksytty(tulos)) ok++; else if (tulos === 'lahes') lahesHuom.push(lahesTeksti(s.dataset.kohde || o[0])); else vaarin++;
        }
        tila.textContent = `${ok} / ${kentat.length} oikein.` + (lahesHuom.length ? ' ' + lahesHuom.join(' ') : '');
        tila.className = 'palaute ' + (ok === kentat.length ? 'ok' : !vaarin ? 'lahes' : 'ei');
        ilmoitaTulos(ryhma, ok === kentat.length ? 'oikein' : ok ? 'osittain' : 'vaarin', { oikein: ok, yhteensa: kentat.length });
      });
      nayta.addEventListener('click', () => { for (const [s, o] of kentat) { s.value = o[0]; s.dataset.tulos = 'naytetty'; } });
      ryhma.append(el('div', { class: 'tehtava-napit' }, tarkista, nayta), tila);
    });

    // Yhdistä parit: <ul class="yhdista"><li data-pari="minä">eu</li>…</ul>
    $$('.yhdista', juuri).forEach(lista => {
      const parit = $$('li', lista).map(li => [li.textContent.trim(), li.dataset.pari]);
      const vasen = el('div', { class: 'yhd-sarake' }), oikea = el('div', { class: 'yhd-sarake' });
      let valittu = null;
      const tila = el('p', { class: 'palaute', 'aria-live': 'polite' });
      let loydetty = 0;
      for (const [pt] of sekoita(parit)) {
        const b = el('button', { type: 'button', class: 'yhd-nappi', lang: 'pt-BR', 'data-pt': pt }, pt);
        b.addEventListener('click', () => {
          if (b.dataset.valmis) return;
          $$('.yhd-nappi.valittu', vasen).forEach(x => x.classList.remove('valittu'));
          b.classList.add('valittu'); valittu = b;
          A.soita(sana(pt));
        });
        vasen.append(b);
      }
      for (const [pt, fi] of sekoita(parit)) {
        const b = el('button', { type: 'button', class: 'yhd-nappi', 'data-pt': pt }, fi);
        b.addEventListener('click', () => {
          if (!valittu || b.dataset.valmis) return;
          if (valittu.dataset.pt === b.dataset.pt) {
            [valittu, b].forEach(x => { x.dataset.valmis = '1'; x.classList.remove('valittu'); x.classList.add('oikein'); });
            valittu = null;
            loydetty++;
            tila.textContent = loydetty === parit.length ? 'Kaikki parit löytyivät!' : `${loydetty} / ${parit.length}`;
            tila.className = 'palaute ok';
            if (loydetty === parit.length) ilmoitaTulos(b, 'oikein');
          } else {
            b.classList.add('vaarin'); setTimeout(() => b.classList.remove('vaarin'), 600);
            ilmoitaTulos(b, 'vaarin');
          }
        });
        oikea.append(b);
      }
      const kehys = el('div', { class: 'yhd-kehys' }, vasen, oikea);
      lista.replaceWith(kehys);
      kehys.after(tila);
    });

    // Sanelu: <div class="sanelu" data-puhu="Eu sou da Finlândia."></div>
    $$('.sanelu', juuri).forEach(s => {
      const teksti = s.dataset.puhu;
      const syote = el('input', { type: 'text', class: 'sanelu-syote', 'aria-label': 'Kirjoita kuulemasi', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', lang: 'pt-BR' });
      const tila = el('span', { class: 'palaute' });
      const tarkista = el('button', { type: 'button', class: 'pieni-nappi' }, 'Tarkista');
      tarkista.addEventListener('click', () => {
        let tulos = arvioi(syote.value, [teksti], true);
        // data-loppu="tarkka" (sanelussa tai sen tehtävässä): kysymys vai väite, eli loppumerkki ? tai . tarkistetaan (l05-lukija 14.12.2026)
        const loppuKohde = s.closest('[data-loppu]');
        const loppuVaarin = !!loppuKohde && loppuKohde.dataset.loppu === 'tarkka' && hyvaksytty(tulos) &&
          (/\?\s*$/.test(teksti) !== /\?\s*$/.test(syote.value));
        if (loppuVaarin) tulos = 'vaarin';
        syote.dataset.tulos = tulos;
        tila.textContent = loppuVaarin ? `Sanat oikein, mutta tarkista loppumerkki: ${teksti}` : tulos === 'vaarin' ? `Oikein olisi: ${teksti}` : tulos === 'aksentti' ? `Oikein! Aksentein: ${teksti}` : PALAUTE[tulos];
        tila.className = 'palaute ' + (hyvaksytty(tulos) ? 'ok' : 'ei');
        if (tulos !== 'tyhja') ilmoitaTulos(s, hyvaksytty(tulos) ? 'oikein' : 'vaarin');
      });
      s.append(ohjain(() => [{ teksti, tyyppi: 'kertoja', el: null }], { aina: true, nimi: 'Kuuntele' }), syote, tarkista, tila);
    });

    // Käännös: <div class="kaanna"><p class="fi">…</p><p class="s">malli</p></div>
    $$('.kaanna', juuri).forEach(k => {
      const malli = $('.s', k);
      if (!malli) return;
      malli.hidden = true;
      const syote = el('textarea', { class: 'kaanna-syote', rows: '2', 'aria-label': 'Käännöksesi', lang: 'pt-BR', spellcheck: 'false' });
      const nappi = el('button', { type: 'button', class: 'pieni-nappi toissijainen' }, 'Näytä malli');
      nappi.addEventListener('click', () => { malli.hidden = !malli.hidden; nappi.textContent = malli.hidden ? 'Näytä malli' : 'Piilota malli'; });
      malli.before(syote, nappi);
      // Koneellinen tarkistus (uudistus 14.12.2026): data-oikea = hyväksytyt käännökset, vaihtoehdot |.
      if (k.dataset.oikea) {
        const oikeat = k.dataset.oikea.split('|');
        const tila = el('span', { class: 'palaute' });
        const tarkista = el('button', { type: 'button', class: 'pieni-nappi' }, 'Tarkista');
        tarkista.addEventListener('click', () => {
          const tulos = arvioi(syote.value, oikeat, k.dataset.kehys === 'tiukka', lahesLista(k));
          syote.dataset.tulos = tulos;
          tila.textContent = tulos === 'aksentti' ? `Oikein! Aksentein: ${arvioi.osuma || oikeat[0]}` : tulos === 'vaarin' ? `Malli: ${oikeat[0]}` : tulos === 'lahes' ? lahesTeksti(k.dataset.kohde || oikeat[0]) : PALAUTE[tulos];
          tila.className = 'palaute ' + (hyvaksytty(tulos) ? 'ok' : tulos === 'lahes' ? 'lahes' : 'ei');
          if (tulos !== 'tyhja' && tulos !== 'lahes') ilmoitaTulos(k, hyvaksytty(tulos) ? 'oikein' : 'vaarin');
        });
        nappi.before(tarkista);
        nappi.after(tila);
      }
    });

    // Paino: <span class="paino" data-tavut="o|bri|ga|do" data-oikea="3"></span> (tavun indeksi 1:stä)
    $$('.paino', juuri).forEach(p => {
      const tavut = (p.dataset.tavut || '').split('|');
      const oikea = Number(p.dataset.oikea);
      const sanaTeksti = tavut.join('');
      const kehys = el('span', { class: 'paino-sana', lang: 'pt-BR' });
      tavut.forEach((t, i) => {
        const b = el('button', { type: 'button', class: 'tavu' }, t);
        b.addEventListener('click', () => {
          $$('.tavu', kehys).forEach(x => x.classList.remove('oikein', 'vaarin'));
          b.classList.add(i + 1 === oikea ? 'oikein' : 'vaarin');
          if (i + 1 !== oikea) $$('.tavu', kehys)[oikea - 1].classList.add('oikein');
          ilmoitaTulos(kehys, i + 1 === oikea ? 'oikein' : 'vaarin');
          A.soita(sana(sanaTeksti));
        });
        kehys.append(b);
      });
      p.replaceWith(kehys);
    });

    // Kotitehtävä: <div class="kotitehtava" data-id="l01-1"><p>…</p><details class="malli">…</details></div>
    $$('.kotitehtava', juuri).forEach(k => {
      const avain = 'passo-a-passo-koti-' + (k.dataset.id || '');
      const alue = el('textarea', { class: 'koti-syote', rows: '5', 'aria-label': 'Vastauksesi', lang: 'pt-BR', placeholder: 'Kirjoita vastauksesi tähän. Se tallentuu tähän selaimeen.' });
      try { alue.value = localStorage.getItem(avain) || ''; } catch (e) { /* ei tallennusta */ }
      alue.addEventListener('input', () => { try { localStorage.setItem(avain, alue.value); } catch (e) { /* ohita */ } paivitaMerkit(); });
      const malli = $('details.malli', k);
      if (malli) malli.before(alue); else k.append(alue);
    });

    // Teemasanasto: <div class="teema" data-otsikko="Perhe" data-sanat="mãe,pai,irmão"></div>
    $$('.teema', juuri).forEach(t => {
      const lista = el('ul', { class: 'teema-lista' });
      for (const k of (t.dataset.sanat || '').split(',').map(x => x.trim()).filter(Boolean)) {
        const s = haeSana(k);
        const suku = s && /feminiini/.test(s.sl || '') ? 'f.' : s && /maskuliini/.test(s.sl || '') ? 'm.' : '';
        lista.append(el('li', {},
          ohjain(() => sana(k), { aina: true, nimi: 'Kuuntele ' + k }),
          el('span', { class: 'w', 'data-k': k, tabindex: '0', lang: 'pt-BR' }, k),
          suku ? el('span', { class: 'suku' }, suku) : null,
          el('span', { class: 'teema-fi' }, s ? fiLyhyt(s) : '')));
      }
      t.append(el('h4', {}, t.dataset.otsikko || 'Sanasto'), lista);
    });

    // Itsearvio: <ul class="itsearvio" data-id="l01"><li>Osaan esittäytyä.</li>…</ul>
    $$('ul.itsearvio', juuri).forEach(u => {
      const avain = 'passo-a-passo-arvio-' + (u.dataset.id || '');
      let tallennettu = {};
      try { tallennettu = JSON.parse(localStorage.getItem(avain) || '{}'); } catch (e) { /* oletus */ }
      $$('li', u).forEach((li, i) => {
        const valinnat = el('span', { class: 'arvio-valinnat', role: 'group', 'aria-label': 'Arvio' });
        ['En vielä', 'Vähän', 'Hyvin', 'Erinomaisesti'].forEach((nimi, j) => {
          const b = el('button', { type: 'button', class: 'arvio', 'aria-pressed': String(tallennettu[i] === j) }, nimi);
          b.addEventListener('click', () => {
            tallennettu[i] = j;
            $$('.arvio', valinnat).forEach((x, n) => x.setAttribute('aria-pressed', String(n === j)));
            try { localStorage.setItem(avain, JSON.stringify(tallennettu)); } catch (e) { /* ohita */ }
            paivitaMerkit();
          });
          valinnat.append(b);
        });
        li.append(valinnat);
      });
    });

    // Kulttuurinurkkauksen kuva: <figure class="kuva" data-kuva="mercado-central"></figure>
    $$('figure.kuva', juuri).forEach(f => {
      const kuva = (K.kuvat || {})[f.dataset.kuva];
      if (!kuva) { f.remove(); return; }
      const lahde = kuva.lahde ? el('a', { href: kuva.lahde, target: '_blank', rel: 'noopener' }, kuva.tekija) : kuva.tekija;
      const img = el('img', { alt: kuva.alt || '' });
      lataaKuva(img, kuva);
      f.append(img, el('figcaption', {}, `${kuva.kuvateksti || ''} Kuva: `, lahde, `, ${kuva.lisenssi}.`));
    });
    $$('img[data-kuva]', juuri).forEach(img => { const k = (K.kuvat || {})[img.dataset.kuva]; if (k) lataaKuva(img, k); });
    // Tarinakuvat (G11, Tottakain malli AV-073; omistaja: "Also add graphics, like tottakai"): <figure class="tarinakuva"
    // data-tarinakuva="l02-1" data-alt="…"> → assets/tarinakuvat/<nimi>.svg (kurssin omat piirrokset, ei tekstiä).
    $$('figure.tarinakuva[data-tarinakuva]', juuri).forEach(f => {
      if (f.querySelector('img')) return;
      f.append(el('img', { src: `assets/tarinakuvat/${f.dataset.tarinakuva}.svg`, width: '300', height: '300', alt: f.dataset.alt || '' }));
    });
    // Sanakuvat (G11): data-sanakuva="nimi" → 40 px kuva assets/ikonit/<nimi>.svg sanan eteen (soittonapin jälkeen).
    // Koriste: sana on kuvan vieressä, joten alt="" (Tottakain käytäntö), ellei data-sanakuva-alt anna kuvausta.
    $$('[data-sanakuva]', juuri).forEach(e => {
      if (e.querySelector(':scope > .sana-ikoni')) return;
      const ikoni = el('img', { class: 'sana-ikoni', src: `assets/ikonit/${e.dataset.sanakuva}.svg`, width: '40', height: '40', alt: e.dataset.sanakuvaAlt || '' });
      const nappi = e.querySelector(':scope > button');
      if (nappi) nappi.after(ikoni); else e.prepend(ikoni);
    });
    $$('img[data-src]', juuri).forEach(img => lataaKuva(img, img.dataset.src));

    // Roolileikki dialogeissa: oppija puhuu valitsemansa hahmon repliikit
    $$('.kpl', juuri).forEach(k => {
      const roolit = [...new Set($$('.s', k).map(s => s.dataset.h).filter(h => h && h !== 'kertoja' && hahmot[h]))];
      if (!roolit.length) return;
      const palkki = $('.kpl-palkki', k);
      if (!palkki) return;
      for (const r of roolit) {
        const b = el('button', { type: 'button', class: 'pieni-nappi toissijainen rooli-nappi', title: `Kuuntele dialogi, mutta sano ${hahmot[r].nimi}n repliikit itse` }, `Roolileikki: ole ${hahmot[r].nimi}`);
        b.addEventListener('click', () => {
          const jono = [];
          for (const s of $$('.s', k)) {
            const a = alkio(s);
            if (s.dataset.h === r) {
              jono.push({ tauko: 1500 + 90 * a.teksti.length, el: s });
              jono.push(a);
            } else jono.push(a);
          }
          k.classList.add('roolileikki');
          A.soita(jono, { ohjain: { alku() {}, loppu() { k.classList.remove('roolileikki'); } } });
        });
        palkki.append(b);
      }
    });
  }

  /* ---------- näkymät ---------- */

  const paa = () => { if (window.Kuvitus) window.Kuvitus.purkaNayttamo(); return $('#sisalto'); };

  const AAKKOSET = {
    pt: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
    fi: 'ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ'.split('')
  };
  /* Suomenkielinen hakusana: merkitys ilman alun välimerkkejä ja sulkeita. */
  const fiHaku = s => (s.fi || '').replace(/^[^\p{L}]+/u, '').replace(/[{}]/g, '');
  const ilmanMerkkeja = t => t.normalize('NFD').replace(/\p{M}/gu, '');
  function kirjain(teksti, kieli) {
    const k = (teksti || '').trim().charAt(0).toUpperCase();
    if (kieli === 'fi') return 'ÅÄÖ'.includes(k) ? k : ilmanMerkkeja(k);
    return ilmanMerkkeja(k);
  }

  /* Sanalista kirjaimittain. suunta 'pt' = Portugali–Suomi, 'fi' = Suomi–Portugali. */
  function sanalista(rivit, suunta, { naytaOppitunti = false, syyt = null, ryhmitys = null } = {}) {
    const kieli = suunta === 'fi' ? 'fi' : 'pt';
    const avainteksti = ([k, s]) => (kieli === 'fi' ? fiHaku(s) : k);
    const jarjestetty = rivit.slice().sort((x, y) =>
      avainteksti(x).localeCompare(avainteksti(y), kieli === 'fi' ? 'fi' : 'pt', { sensitivity: 'base' }));
    const kaari = el('div', { class: 'taulukko-kaari' });
    const t = el('table', { class: 'sanasto' });
    const sarakkeet = kieli === 'fi'
      ? ['Suomi', '', 'Portugali', 'Ääntäminen']
      : ['', 'Portugali', 'Ääntäminen', 'Suomi'];
    if (naytaOppitunti) sarakkeet.push('Opittu');
    t.innerHTML = '<thead><tr>' + sarakkeet.map(x => `<th>${x}</th>`).join('') + '</tr></thead>';
    const ryhmat = ryhmitys ? new Map(ryhmitys) : new Map();
    for (const rivi of ryhmitys ? [] : jarjestetty) {
      const kir = kirjain(avainteksti(rivi), kieli);
      if (!ryhmat.has(kir)) ryhmat.set(kir, []);
      ryhmat.get(kir).push(rivi);
    }
    for (const [kir, ryhma] of ryhmat) {
      const tb = el('tbody', { 'data-kirjain': kir });
      tb.append(el('tr', { class: 'kirjainrivi' }, el('th', { colspan: String(sarakkeet.length) }, kir)));
      for (const [k, s] of ryhma) {
        const tr = el('tr');
        const pt = el('td', { class: 'pt-sana' }, el('span', { class: 'w', 'data-k': k, tabindex: '0', lang: 'pt-BR' }, k));
        const soitto = el('td', { class: 'soitto' }, ohjain(() => sana(k, pt), { aina: true, nimi: 'Kuuntele ' + k }));
        const aa = el('td', { class: 'aa' }, aantaminen(s, 'aa-pari'));
        const fi = el('td', { class: 'fi-sana' }, merkinta(s.fi));
        if (s.sl || s.huom) {
          const sl = el('span', { class: 'sl' }, merkinta(s.sl || ''));
          if (s.sl && s.huom) sl.append(' · ');
          if (s.huom) sl.append(merkinta(s.huom));
          fi.append(sl);
        }
        if (kieli === 'fi') tr.append(fi, soitto, pt, aa); else tr.append(soitto, pt, aa, fi);
        if (naytaOppitunti) {
          const o = K.oppitunnit.find(x => x.id === s.oppitunti);
          const td = el('td', { class: 'lahde' });
          if (o) td.append(el('a', { href: '#' + o.id }, o.lyhyt || o.id));
          tr.append(td);
        }
        tb.append(tr);
      }
      t.append(tb);
    }
    kaari.append(t);
    return { taulukko: kaari, kirjaimet: new Set(ryhmat.keys()), aakkoset: AAKKOSET[kieli] };
  }

  /* Sanastonäkymä: suunnan valinta, kirjainpalkki, haku ja lista. */
  function naytaSanalista({ yla, otsikko, kuvaus, rivit, suunta, reitti, naytaOppitunti, syyt = null, lisa = null }) {
    const m = paa();
    m.innerHTML = '';
    const otsake = el('header', { class: 'op-otsake' });
    otsake.innerHTML = `<p class="yla">${esc(yla)}</p><h1>${esc(otsikko)}</h1><p class="lahde-rivi">${esc(kuvaus)}</p>`;
    m.append(otsake);
    if (lisa) m.append(lisa);
    const suunnat = el('div', { class: 'segmentti suunnat', role: 'group', 'aria-label': 'Sanaston suunta' });
    for (const [s, nimi] of [['pt', 'Portugali–Suomi'], ['fi', 'Suomi–Portugali']]) {
      suunnat.append(el('a', { href: '#' + reitti(s), 'aria-current': s === suunta ? 'page' : null }, nimi));
    }
    const kirjainpalkki = el('nav', { class: 'kirjaimet', 'aria-label': 'Hyppää kirjaimeen' });
    const haku = el('input', { type: 'search', id: 'sanahaku', placeholder: 'Etsi portugaliksi tai suomeksi…', 'aria-label': 'Etsi sanastosta' });
    const paikka = el('div');
    m.append(el('div', { class: 'sanasto-ohjaimet' }, suunnat, kirjainpalkki, el('div', { class: 'haku' }, haku)), paikka);
    const piirra = () => {
      const q = haku.value.trim().toLowerCase();
      const suodatettu = q ? rivit.filter(([k, s]) => k.includes(q) || (s.fi || '').toLowerCase().includes(q)) : rivit;
      const lista = sanalista(suodatettu, suunta, { naytaOppitunti, syyt });
      paikka.innerHTML = '';
      paikka.append(suodatettu.length ? lista.taulukko : el('p', { class: 'ohje' }, 'Ei osumia.'));
      kirjainpalkki.innerHTML = '';
      for (const k of lista.aakkoset) {
        const b = el('button', { type: 'button', disabled: !lista.kirjaimet.has(k) }, k);
        b.addEventListener('click', () => {
          const kohde = paikka.querySelector(`tbody[data-kirjain="${k}"]`);
          if (kohde) kohde.scrollIntoView({ block: 'start', behavior: 'smooth' });
        });
        kirjainpalkki.append(b);
      }
    };
    haku.addEventListener('input', piirra);
    piirra();
  }

  function naytaOppitunti(o) {
    nykyinenOppitunti = o;
    A.asetaPaketti(o.id);
    const m = paa();
    m.innerHTML = '';
    const otsake = el('header', { class: 'op-otsake' });
    otsake.innerHTML = `<p class="yla">${esc(o.jakso)}</p><h1>${esc(o.otsikko)}</h1>` +
      (o.lahde ? `<p class="lahde-rivi">${esc(o.lahde)}</p>` : '');
    if (o.hahmot) {
      const hl = el('ul', { class: 'hahmot' });
      Object.entries(o.hahmot).forEach(([id, h], i) => {
        const li = el('li', { 'data-p': String(i) });
        const kasvo = window.Kuvitus && window.Kuvitus.avatar(id, 'hahmolista-kasvo');
        if (kasvo) li.append(kasvo);
        li.append(el('b', {}, h.nimi));
        if (h.kuvaus) li.append(el('span', {}, h.kuvaus));
        hl.append(li);
      });
      otsake.append(hl);
    }
    m.append(otsake);
    const runko = el('div', { class: 'op-runko' });
    runko.innerHTML = o.html;
    m.append(runko);
    const kaikki = new Set([...Object.keys(o.sanat || {}), ...oppitunninSanat(o).keys()].filter(k => tekstissa(o, k)));
    const ansat = [...kaikki].filter(k => ESP[k] && (ESP[k][1] === 'ansa' || ESP[k][1] === 'eri'));
    const samat = [...kaikki].filter(k => ESP[k] && ESP[k][1] === 'sama');
    if (ansat.length || samat.length) {
      const osio = el('section', { class: 'osio espanja-osio' });
      osio.append(el('h2', {}, 'Espanjasta apua'));
      if (samat.length) {
        const p = el('p', {}, samat.length === 1 ? 'Tämä oppitunnin sana on sama kuin espanjassa: ' : `Nämä ${samat.length} oppitunnin sanaa ovat samat kuin espanjassa: `);
        samat.forEach((k, i) => { if (i) p.append(', '); p.append(el('span', { class: 'w', 'data-k': k, tabindex: '0', lang: 'pt-BR' }, k)); });
        osio.append(p);
      }
      if (ansat.length) {
        osio.append(el('p', {}, 'Näissä espanja johtaa harhaan. Opettele portugalin sana erikseen:'));
        const t = el('table', { class: 'es-taulu' });
        t.innerHTML = '<thead><tr><th>Portugali</th><th>Espanja</th><th>Huomaa</th></tr></thead>';
        const tb = el('tbody');
        for (const k of ansat) {
          const e = ESP[k];
          tb.append(el('tr', {},
            el('td', {}, el('span', { class: 'w', 'data-k': k, tabindex: '0', lang: 'pt-BR' }, k)),
            el('td', { lang: 'es' }, e[0]),
            el('td', {}, e[2] || (haeSana(k) ? fiLyhyt(haeSana(k)) : ''))));
        }
        t.append(tb);
        osio.append(el('div', { class: 'taulukko-kaari' }, t));
      }
      runko.append(osio);
    }
    const sanat = oppitunninSanat(o);
    if (sanat.size) {
      const osio = el('section', { class: 'osio', id: 'oppitunnin-sanasto' });
      osio.append(el('h2', {}, 'Sanasto ja pikavisa'));
      osio.append(el('p', {}, `Oppitunnin sanastossa on ${sanat.size} sanaa ja ilmausta, kaikki tämän oppitunnin tekstistä.`));
      const linkit = el('div', { class: 'linkkirivi' },
        el('a', { class: 'sanasto-linkki', href: `#${o.id}-sanasto` }, 'Oppitunnin sanasto →'),
        el('a', { class: 'sanasto-linkki', href: `#${o.id}-visa` }, 'Koko tietovisa →'),
        o.treino ? el('a', { class: 'sanasto-linkki', href: `#${o.id}-treino` }, 'Treino: lisäharjoitusta →') : null);
      osio.append(linkit);
      const pika = el('div', { class: 'visa-paikka' });
      const aloitus = el('button', { type: 'button', class: 'visa-aloita' }, 'Aloita pikavisa (5 kysymystä)');
      aloitus.addEventListener('click', () => { pika.innerHTML = ''; visa(pika, o, 5); });
      pika.append(aloitus, el('p', { class: 'ohje' }, 'Ensimmäinen valinta lukittuu. Väärin mennyt sana kysytään uudelleen visan lopussa.'));
      osio.append(pika);
      runko.append(osio);
    }
    valmistele(m, o);
    if (window.Kuvitus) window.Kuvitus.oppitunti(m, o, { alkio });
    const i = K.oppitunnit.indexOf(o);
    const nav = el('nav', { class: 'op-nav' });
    if (i > 0) nav.append(el('a', { href: '#' + K.oppitunnit[i - 1].id }, '← ' + K.oppitunnit[i - 1].otsikko));
    if (i < K.oppitunnit.length - 1) nav.append(el('a', { href: '#' + K.oppitunnit[i + 1].id, class: 'seur' }, K.oppitunnit[i + 1].otsikko + ' →'));
    m.append(nav);
  }

  function naytaKokoSanasto(suunta) {
    nykyinenOppitunti = null;
    A.asetaPaketti(null);
    naytaSanalista({
      yla: 'Koko kurssin sanasto',
      otsikko: suunta === 'fi' ? 'Suomi–Portugali' : 'Portugali–Suomi',
      kuvaus: 'Kaikki tähän asti opitut sanat ja ilmaukset aakkosjärjestyksessä.',
      rivit: Object.entries(K.sanasto),
      suunta,
      reitti: s => (s === 'fi' ? 'fi-pt' : 'pt-fi'),
      naytaOppitunti: true
    });
  }

  function naytaOppitunninSanasto(o, suunta) {
    nykyinenOppitunti = o;
    A.asetaPaketti(o.id);
    naytaSanalista({
      yla: `${o.jakso} · ${o.otsikko}`,
      otsikko: 'Oppitunnin sanasto',
      kuvaus: 'Oppitunnin uudet sanat ja ilmaukset, jotka esiintyvät oppitunnin tekstissä.',
      rivit: [...oppitunninSanat(o).keys()].map(k => [k, haeSana(k)]),
      syyt: oppitunninSanat(o),
      suunta,
      reitti: s => `${o.id}-sanasto${s === 'fi' ? '-fi' : ''}`,
      naytaOppitunti: false
    });
  }

  /* ---------- tietovisa ---------- */

  const VISA_AVAIN = 'passo-a-passo-visa';
  const fiLyhyt = s => (s.fi || '').replace(/[{}]/g, '').split(';')[0].trim();
  const sekoita = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  /* Visa: n kysymystä oppitunnin sanoista. Kolme kysymystyyppiä; väärin menneet kysytään uudelleen lopussa. */
  function visa(paikka, o, n) {
    const pooli = [...oppitunninSanat(o).keys()].filter(k => haeSana(k));
    if (pooli.length < 4) { paikka.append(el('p', {}, 'Visaan tarvitaan vähintään neljä sanaa.')); return; }
    const harhat = [...YDIN.keys()].filter(k => YDIN.get(k).taso !== 'puhe').slice(0, 300);
    let kysymykset = sekoita(pooli).slice(0, n).map((k, i) => ({ k, tyyppi: ['pt-fi', 'fi-pt', 'kuuntele'][i % 3] }));
    const uusinta = new Set();
    let kohta = 0, oikein = 0, vastattu = 0;
    const vaarat = [];
    const laatikko = el('div', { class: 'visa' });
    paikka.append(laatikko);

    function vaihtoehdot(k, tyyppi) {
      const omat = sekoita(pooli.filter(x => x !== k));
      const muut = sekoita(harhat.filter(x => x !== k && !pooli.includes(x)));
      const valitut = [k, ...omat.slice(0, 3)];
      while (valitut.length < 4) valitut.push(muut.pop());
      const teksti = x => (tyyppi === 'pt-fi' ? fiLyhyt(haeSana(x)) : x);
      // ei kahta samannäköistä vaihtoehtoa
      const nahdyt = new Set();
      return sekoita(valitut).filter(x => { const t = teksti(x); if (nahdyt.has(t)) return false; nahdyt.add(t); return true; })
        .map(x => ({ x, teksti: teksti(x) }));
    }

    function nayta() {
      laatikko.innerHTML = '';
      if (kohta >= kysymykset.length) return lopetus();
      const { k, tyyppi } = kysymykset[kohta];
      const s = haeSana(k);
      laatikko.append(el('p', { class: 'visa-tila' }, `Kysymys ${kohta + 1} / ${kysymykset.length} · oikein ${oikein}`));
      const kysymys = el('div', { class: 'visa-kysymys' });
      if (tyyppi === 'pt-fi') {
        kysymys.append(el('span', { class: 'visa-ohje' }, 'Mitä tämä tarkoittaa?'),
          el('span', { class: 'visa-sana', lang: 'pt-BR' }, k), ohjain(() => sana(k), { aina: true, nimi: 'Kuuntele' }));
      } else if (tyyppi === 'fi-pt') {
        kysymys.append(el('span', { class: 'visa-ohje' }, 'Miten tämä sanotaan portugaliksi?'), el('span', { class: 'visa-sana' }, fiLyhyt(s)));
      } else {
        kysymys.append(el('span', { class: 'visa-ohje' }, 'Kuuntele ja valitse kuulemasi sana.'),
          ohjain(() => sana(k), { aina: true, nimi: 'Kuuntele', teksti: 'Kuuntele' }));
        A.soita(sana(k));
      }
      laatikko.append(kysymys);
      const valinnat = el('div', { class: 'vaihtoehdot' });
      const palaute = el('p', { class: 'palaute', 'aria-live': 'polite' });
      for (const v of vaihtoehdot(k, tyyppi)) {
        const b = el('button', { type: 'button', lang: tyyppi === 'pt-fi' ? 'fi' : 'pt-BR' }, v.teksti);
        b.addEventListener('click', () => {
          if (valinnat.dataset.vastattu) return;
          valinnat.dataset.vastattu = '1';
          const ok = v.x === k;
          vastattu++;
          if (ok) oikein++;
          else {
            vaarat.push(k);
            if (!uusinta.has(k)) { uusinta.add(k); kysymykset.push({ k, tyyppi: tyyppi === 'kuuntele' ? 'pt-fi' : 'kuuntele' }); }
          }
          b.classList.add(ok ? 'oikein' : 'vaarin');
          if (!ok) [...valinnat.children].forEach(x => { if (x.textContent === (tyyppi === 'pt-fi' ? fiLyhyt(s) : k)) x.classList.add('oikein'); });
          palaute.className = 'palaute ' + (ok ? 'ok' : 'ei');
          palaute.textContent = ok ? 'Oikein!' : `Oikea vastaus: ${k} = ${fiLyhyt(s)}. Sana kysytään vielä uudelleen.`;
          A.soita(sana(k));
          seuraava.hidden = false;
          seuraava.focus();
        });
        valinnat.append(b);
      }
      const seuraava = el('button', { type: 'button', class: 'visa-seuraava', hidden: true }, 'Seuraava →');
      seuraava.addEventListener('click', () => { kohta++; nayta(); });
      laatikko.append(valinnat, palaute, seuraava);
    }

    function lopetus() {
      const pros = Math.round(100 * oikein / Math.max(1, vastattu));
      let paras = 0;
      try {
        const kaikki = JSON.parse(localStorage.getItem(VISA_AVAIN) || '{}');
        paras = Math.max(kaikki[o.id] || 0, pros);
        kaikki[o.id] = paras;
        localStorage.setItem(VISA_AVAIN, JSON.stringify(kaikki));
      } catch (e) { paras = pros; }
      laatikko.append(el('p', { class: 'visa-tulos' }, `${oikein} / ${vastattu} oikein (${pros} %).`),
        el('p', { class: 'ohje' }, `Paras tuloksesi tästä oppitunnista: ${paras} %.`));
      paivitaMerkit();
      if (vaarat.length) {
        const lista = el('p', {}, 'Kertaa nämä: ');
        [...new Set(vaarat)].forEach((k, i) => {
          if (i) lista.append(', ');
          lista.append(el('span', { class: 'w', 'data-k': k, tabindex: '0', lang: 'pt-BR' }, k));
        });
        laatikko.append(lista);
      }
      const uudelleen = el('button', { type: 'button', class: 'visa-aloita' }, 'Uusi kierros');
      uudelleen.addEventListener('click', () => { paikka.innerHTML = ''; visa(paikka, o, n); });
      laatikko.append(uudelleen);
    }
    nayta();
  }

  /* Treino (uudistus 14.12.2026, G7): oppitunnin lisäharjoitus #lNN-treino. Data: oppitunnin kenttä treino (HTML, samat
     tehtäväkomponentit kuin oppitunnilla: .aukot data-pankki, .kaanna data-oikea, .sanelu …). Kertausosio samaan dataan. */
  function naytaTreino(o) {
    nykyinenOppitunti = o;
    A.asetaPaketti(o.id);
    const m = paa();
    m.innerHTML = '';
    const otsake = el('header', { class: 'op-otsake' });
    otsake.innerHTML = `<p class="yla">${esc(o.jakso)} · ${esc(o.otsikko)}</p><h1>Treino</h1>` +
      '<p class="lahde-rivi">Lisäharjoitusta oppitunnin sanoilla. Kirjoita vastaus kenttään ja paina Tarkista. Aksentin puuttuminen ei ole virhe, mutta saat vihjeen oikeasta kirjoitusasusta.</p>';
    m.append(otsake);
    const runko = el('div', { class: 'op-runko' });
    // G11: Treino-sivun alkuun oppitunnin näyttämökuva (ensimmäinen data-paikka, jolla on valokuva kuvat.js:ssä).
    const paikka = Array.from((o.html || '').matchAll(/data-paikka="([^"]+)"/g), x => x[1]).find(p => (K.kuvat || {})[p]);
    runko.innerHTML = (paikka ? `<figure class="kuva treino-kuva" data-kuva="${paikka}"></figure>` : '') + (o.treino || '');
    m.append(runko);
    valmistele(m, o);
    // Kuvitus (hahmoryhmät, lomakkeen kuva, kuvan puhekuplat) kuten oppitunnilla
    if (window.Kuvitus) window.Kuvitus.oppitunti(m, o, { alkio });
    m.append(el('nav', { class: 'op-nav' }, el('a', { href: '#' + o.id }, '← ' + o.otsikko)));
  }

  function naytaVisa(o) {
    nykyinenOppitunti = o;
    A.asetaPaketti(o.id);
    const m = paa();
    m.innerHTML = '';
    const otsake = el('header', { class: 'op-otsake' });
    otsake.innerHTML = `<p class="yla">${esc(o.jakso)} · ${esc(o.otsikko)}</p><h1>Tietovisa</h1>` +
      '<p class="lahde-rivi">12 kysymystä oppitunnin sanastosta. Väärin menneet sanat kysytään uudelleen kierroksen lopussa.</p>';
    m.append(otsake);
    const paikka = el('div', { class: 'visa-paikka' });
    m.append(paikka);
    visa(paikka, o, 12);
  }

  /* ---------- espanjasivu ---------- */

  function naytaEspanja() {
    nykyinenOppitunti = null;
    A.asetaPaketti('espanja');
    const m = paa();
    m.innerHTML = '';
    const otsake = el('header', { class: 'op-otsake' });
    otsake.innerHTML = '<p class="yla">Ydinsanat</p><h1>Espanjasta apua</h1><p class="lahde-rivi">Portugali ja espanja ovat sukukieliä: suuri osa sanoista on samoja tai lähes samoja. Osa tutuilta näyttävistä sanoista tarkoittaa kuitenkin aivan muuta. Nämä ansat kannattaa opetella erikseen.</p>';
    m.append(otsake);
    const kaavat = el('section', { class: 'osio' }, el('h2', {}, 'Muunnoskaavat'),
      el('p', { class: 'ohje' }, 'Näillä säännöillä espanjan sanasta pääsee usein portugalin sanaan.'));
    const kt = el('table', { class: 'es-taulu' });
    kt.innerHTML = '<thead><tr><th>Portugali ↔ espanja</th><th>Esimerkkejä</th></tr></thead>';
    const ktb = el('tbody');
    for (const [kaava, esim] of (K.espanja ? K.espanja.kaavat : [])) ktb.append(el('tr', {}, el('td', { class: 'kaava' }, kaava), el('td', {}, esim)));
    kt.append(ktb);
    kaavat.append(el('div', { class: 'taulukko-kaari' }, kt));
    m.append(kaavat);
    const ryhmat = [
      ['ansa', 'Ansat: tuttu muoto, eri merkitys', 'Nämä sanat näyttävät espanjalta, mutta merkitys tai käyttö on eri. Espanjaa osaavan yleisimmät virheet.'],
      ['eri', 'Yleiset sanat, jotka ovat espanjaksi erilaiset', 'Nämä pitää opetella uusina sanoina.'],
      ['lahes', 'Lähes samat', 'Tunnistat nämä espanjan kautta; huomaa kirjoitusasu ja ääntäminen.'],
      ['sama', 'Samat sanat', 'Kirjoitetaan samoin ja tarkoittavat samaa. Ääntäminen on silti portugalin mukainen!']
    ];
    for (const [laji, otsikko, selitys] of ryhmat) {
      const osio = el('section', { class: 'osio' }, el('h2', {}, otsikko), el('p', { class: 'ohje' }, selitys));
      const t = el('table', { class: 'es-taulu' });
      t.innerHTML = '<thead><tr><th></th><th>Portugali</th><th>Espanja</th><th>Suomi / huomaa</th></tr></thead>';
      const tb = el('tbody');
      for (const [k, e] of Object.entries(ESP).filter(([, e]) => e[1] === laji)) {
        const s = haeSana(k);
        const td = el('td', {}, s ? fiLyhyt(s) : '');
        if (e[2]) td.append(el('span', { class: 'sl' }, e[2]));
        tb.append(el('tr', {},
          el('td', { class: 'soitto' }, ohjain(() => sana(k), { aina: true, nimi: 'Kuuntele ' + k })),
          el('td', { class: 'pt-sana' }, el('span', { class: 'w', 'data-k': k, tabindex: '0', lang: 'pt-BR' }, k)),
          el('td', { lang: 'es' }, e[0]), td));
      }
      t.append(tb);
      osio.append(el('div', { class: 'taulukko-kaari' }, t));
      m.append(osio);
    }
  }

  /* ---------- ydinsanasivu ---------- */

  /* Ydinsanat ryhmitellään aiheittain (”muistipalatsi”): ensin persoonat, perusverbit ja pienet sanat, sitten arjen
     aihepiirit. Ryhmän sisällä yleisin sana ensin. Laajan perus-ryhmän sanat jaetaan tarkempiin ryhmiin. */
  const YDIN_RYHMAT = [
    ['persoonat', 'Persoonat: minä, sinä, hän'], ['osoitus', 'Omistus ja osoitus: minun, tämä, sama'],
    ['perusverbit', 'Perusverbit: olla, voida, täytyä'], ['kysymys', 'Kysymyssanat'], ['tervehdys', 'Tervehdykset ja kohteliaisuus'],
    ['pienet', 'Pienet sanat: artikkelit ja prepositiot'], ['sidesanat', 'Sidesanat: ja, mutta, koska'],
    ['maara', 'Määrä: paljon, kaikki, jokin'], ['korostus', 'Kielto ja korostus: ei, todella'],
    ['ihmiset', 'Ihmiset ja perhe'], ['keho', 'Keho ja terveys'], ['tunteet', 'Tunteet'], ['ajattelu', 'Ajattelu'],
    ['viestinta', 'Puhuminen ja viestintä'], ['toiminta', 'Tekeminen'], ['liike', 'Liikkuminen'], ['aika', 'Aika'],
    ['paikka', 'Paikka ja suunta'], ['koti', 'Koti ja arki'], ['ruoka', 'Ruoka ja juoma'], ['kaupunki', 'Kaupunki ja liikenne'],
    ['tyo', 'Työ ja opiskelu'], ['raha', 'Raha ja ostokset'], ['vapaa', 'Vapaa-aika'], ['luonto', 'Luonto ja eläimet'],
    ['numerot', 'Numerot'], ['ominaisuus', 'Ominaisuudet: millainen?'], ['asiat', 'Asiat ja tavat'], ['puhekieli', 'Puhekieli']
  ];
  const PERUS_RYHMA = {};
  for (const [r, sanat] of Object.entries({
    persoonat: 'eu você ele nós me te mim lhe comigo si tu se',
    osoitus: 'seu meu nosso esse este aquele isso isto aquilo próprio mesmo outro',
    perusverbit: 'ser estar ter haver poder dever existir faltar permitir bastar pertencer depender',
    pienet: 'o a um de em para por com sem sobre até contra além exceto apesar',
    sidesanat: 'e mas ou que porque pois nem então assim também caso ora',
    maara: 'muito mais todo tudo pouco menos tanto bastante demais cada algum alguém algo nada ninguém nenhum qualquer vários ambos maioria inteiro monte resto parte suficiente tal só apenas somente quase tão',
    korostus: 'não realmente exatamente simplesmente totalmente completamente especialmente sequer né junto',
    ominaisuus: 'necessário'
  })) sanat.split(' ').forEach(w => { PERUS_RYHMA[w] = r; });
  const ydinRyhma = y => (y.aihe === 'perus' ? PERUS_RYHMA[y.s] || 'asiat' : y.aihe) || 'asiat';

  function naytaYdinsanat(taso) {
    nykyinenOppitunti = null;
    A.asetaPaketti(null);
    const rajat = { 100: [1, 100], 300: [101, 300], 500: [301, 500], 1000: [501, 1000] };
    const [a, b] = rajat[taso] || [0, 0];
    const sanat = taso === 'puhe' ? PUHEKIELI.map(s => YDIN.get(s)) : [...YDIN.values()].filter(y => y.sija >= a && y.sija <= b);
    const ryhmat = new Map(YDIN_RYHMAT.map(([k]) => [k, []]));
    for (const y of sanat) {
      const r = taso === 'puhe' ? 'puhekieli' : ydinRyhma(y);
      (ryhmat.get(r) || ryhmat.get('asiat')).push([y.s, haeSana(y.s)]);
    }
    const nimet = Object.fromEntries(YDIN_RYHMAT);
    const ryhmitys = [...ryhmat].filter(([, r]) => r.length).map(([k, r]) => [nimet[k], r]);
    const m = paa();
    m.innerHTML = '';
    m.append(sanalista([], 'pt', { ryhmitys }).taulukko);
    valmistele(m, null);
  }

  /* Hakuosan sivu (assets/hakuosa.js): yleinen tieto, johon palataan oppituntien aikana. */
  function naytaHakusivu(h) {
    nykyinenOppitunti = null;
    A.asetaPaketti('hakuosa');
    const m = paa();
    m.innerHTML = '';
    const otsake = el('header', { class: 'op-otsake' });
    otsake.innerHTML = `<p class="yla">${h.valikko === 'ydinsanat' ? 'Ydinsanat' : 'Hakuosa'}</p><h1>${esc(h.otsikko)}</h1><p class="lahde-rivi">${esc(h.kuvaus)}</p>`;
    m.append(otsake);
    const runko = el('div', { class: 'op-runko hakusivu' });
    runko.innerHTML = h.html();
    m.append(runko);
    // Verbihakemiston linkit vierittävät kortille vaihtamatta osoitetta.
    $$('[data-hyppy]', runko).forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const kohde = document.getElementById(a.dataset.hyppy);
      if (kohde) kohde.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    valmistele(m, null);
  }

  function naytaEtusivu() {
    nykyinenOppitunti = null;
    A.asetaPaketti(null);
    const m = paa();
    m.innerHTML = $('#etusivu-pohja').innerHTML;
    const lista = $('#oppituntilista', m);
    for (const o of K.oppitunnit) {
      const li = el('li');
      const a = el('a', { href: '#' + o.id });
      a.append(el('span', { class: 'jakso' }, o.jakso), el('span', { class: 'nimi' }, o.otsikko));
      if (o.lahde) a.append(el('span', { class: 'lahde' }, o.lahde));
      li.append(a);
      lista.append(li);
    }
    valmistele(m, null);
    paivitaAaniTila();
  }

  function paivitaValikko(id) {
    $$('#valikko a').forEach(a => a.classList.toggle('nyt', a.getAttribute('href') === '#' + id));
    const oppitunti = id.replace(/-(sanasto(-fi)?|visa)$/, '');
    $$('#valikko [data-oppitunti]').forEach(li => li.classList.toggle('aktiivinen', li.dataset.oppitunti === oppitunti));
    $$('#valikko .v-ryhma li:not([data-oppitunti])').forEach(li => {
      const a = li.querySelector('a');
      li.classList.toggle('aktiivinen', !!a && a.getAttribute('href') === '#' + id);
    });
  }

  /* Valmis-merkit ✓ sivuvalikossa (7.12.2026, Tottakain mallin mukaan) olemassa olevasta tallennuksesta:
     Tietovisa ✓, kun oppitunnin visa (koko visa tai pikavisa) on tehty loppuun kerran (paras tulos tallennettu);
     oppitunti ✓, kun sen jokaiseen kotitehtävään on kirjoitettu jotain ja itsearvioon on vastattu (jos oppitunnilla on
     kotitehtävä tai itsearvio). Sanasto: ei tallennusta, ei merkkiä. */
  const oppitunninDom = new WeakMap();
  const muistista = (avain, oletus) => { try { const v = localStorage.getItem(avain); return v === null ? oletus : v; } catch (e) { return oletus; } };
  function paivitaMerkit() {
    let visat = {};
    try { visat = JSON.parse(muistista(VISA_AVAIN, '{}')) || {}; } catch (e) { visat = {}; }
    for (const o of K.oppitunnit) {
      const li = $(`#valikko [data-oppitunti="${o.id}"]`);
      if (!li) continue;
      if (!oppitunninDom.has(o)) { const t = document.createElement('template'); t.innerHTML = o.html || ''; oppitunninDom.set(o, t.content); }
      const dom = oppitunninDom.get(o);
      const kodit = $$('.kotitehtava', dom), arvio = $('ul.itsearvio', dom);
      const kotiOk = kodit.every(k => String(muistista('passo-a-passo-koti-' + (k.dataset.id || ''), '')).trim() !== '');
      let arvioOk = true;
      if (arvio) { try { arvioOk = Object.keys(JSON.parse(muistista('passo-a-passo-arvio-' + (arvio.dataset.id || ''), '{}')) || {}).length > 0; } catch (e) { arvioOk = false; } }
      const tehty = new Map([[`#${o.id}`, (kodit.length > 0 || !!arvio) && kotiOk && arvioOk], [`#${o.id}-visa`, visat[o.id] !== undefined]]);
      $$(':scope > a', li).forEach(a => {
        const t = !!tehty.get(a.getAttribute('href'));
        a.classList.toggle('tehty', t);
        if (t) a.setAttribute('title', 'Tehty'); else a.removeAttribute('title');
      });
    }
    if (window.Ylapalkki) window.Ylapalkki.piirraRivi();   // minivalikon oppitunnin rivi on kopio sivuvalikosta
  }

  function reititä() {
    A.pysayta();
    piilotaKuplat(true);
    if (window.Ylapalkki) window.Ylapalkki.palautaAanet();   // äänipaneeli pois Asetukset-sivulta ennen sisällön vaihtoa
    const id = (location.hash || '#etusivu').slice(1);
    const sanastoOsuma = id.match(/^(.+)-sanasto(-fi)?$/);
    const visaOsuma = id.match(/^(.+)-visa$/);
    const treinoOsuma = id.match(/^(.+)-treino$/);
    const ot = treinoOsuma && K.oppitunnit.find(x => x.id === treinoOsuma[1] && x.treino);
    const ov = visaOsuma && K.oppitunnit.find(x => x.id === visaOsuma[1]);
    const ydinOsuma = id.match(/^ydin-(100|300|500|1000|puhe)$/);
    const o = K.oppitunnit.find(x => x.id === id);
    const os = sanastoOsuma && K.oppitunnit.find(x => x.id === sanastoOsuma[1]);
    let valikossa = 'etusivu';
    if (o) { naytaOppitunti(o); valikossa = id; }
    else if (os) { naytaOppitunninSanasto(os, sanastoOsuma[2] ? 'fi' : 'pt'); valikossa = `${os.id}-sanasto`; }
    else if (ov) { naytaVisa(ov); valikossa = `${ov.id}-visa`; }
    else if (ot) { naytaTreino(ot); valikossa = `${ot.id}-treino`; }
    else if (id === 'espanja') { naytaEspanja(); valikossa = 'espanja'; }
    else if ((K.hakuosa || []).some(h => h.id === id)) { naytaHakusivu(K.hakuosa.find(h => h.id === id)); valikossa = id; }
    else if (ydinOsuma || id === 'ydinsanat') { const t = ydinOsuma ? ydinOsuma[1] : '100'; naytaYdinsanat(t); valikossa = `ydin-${t}`; }
    else if (id === 'pt-fi' || id === 'fi-pt' || id === 'sanasto') { naytaKokoSanasto(id === 'fi-pt' ? 'fi' : 'pt'); valikossa = id === 'fi-pt' ? 'fi-pt' : 'pt-fi'; }
    // Asetukset ja edistymisen siirto (assets/asetukset.js, assets/siirto.js; 7.12.2026): #asetukset, #siirto, #vastaanota, #tuonti=…
    else if (id === 'asetukset' && window.Asetukset) { omaSivu(m => window.Asetukset.nayta(m, el)); valikossa = id; }
    else if (id === 'siirto' && window.Siirto) { omaSivu(m => window.Siirto.naytaVienti(m, el)); valikossa = id; }
    else if ((id === 'vastaanota' || id.startsWith('tuonti=')) && window.Siirto) {
      const osa = id.startsWith('tuonti=') ? id : null;
      if (osa) { window.Siirto.vastaanota(osa); try { history.replaceState(history.state, '', '#vastaanota'); } catch (e) { /* file:// */ } }
      omaSivu(m => window.Siirto.naytaVastaanotto(m, el, null));
      valikossa = 'vastaanota';
    }
    else naytaEtusivu();
    if (window.Kuvitus) window.Kuvitus.apuhahmot($('#sisalto'));   // oppaat läksyissä ja visoissa
    if (window.Asettelu) window.Asettelu.kayta($('#sisalto'));   // vaihtoehtoinen asettelu, jos valittu
    neljannekset($('#sisalto'));
    paivitaValikko(valikossa);
    paivitaMerkit();
    // Puhelimen yläpalkki ja minivalikko (assets/ylapalkki.js); leijuvan toistonapin muisti nollautuu sivun vaihtuessa.
    Toisto.viimeisin = null; Toisto.tauko = null; Toisto.nyt = null;
    toistoNaytto();
    if (window.Ylapalkki) window.Ylapalkki.paivita(valikossa);
    window.scrollTo(0, 0);
  }
  function omaSivu(piirra) {
    nykyinenOppitunti = null;
    A.asetaPaketti(null);
    const m = paa();
    m.innerHTML = '';
    piirra(m);
  }

  /* Taulukoiden neljännesruudukko (tyyli.css): enintään 4 sarakkeen taulukossa sarakkeet alkavat 0, 25, 50 ja 75 %:n
     kohdalta, viimeinen sarake saa loput. Yli 4 saraketta, verbien taivutusruudukko ja .vapaa-taulu: vapaa mitoitus. */
  function neljannekset(juuri) {
    $$('table', juuri).forEach(t => {
      if (t.classList.contains('vapaa-taulu') || t.classList.contains('verbitaulu') || t.querySelector('colgroup')) return;
      const sarakkeita = Math.max(0, ...[...t.rows].map(r => [...r.cells].reduce((n, c) => n + (c.colSpan || 1), 0)));
      if (sarakkeita < 2 || sarakkeita > 4) return;
      const cg = el('colgroup');
      for (let i = 0; i < sarakkeita; i++) {
        const leveys = i < sarakkeita - 1 ? 25 : 100 - 25 * (sarakkeita - 1);
        cg.append(el('col', i === 0 ? { class: 'ensimmainen' } : { style: `width:${leveys}%` }));
      }
      t.prepend(cg);
      t.classList.add('neljannes');
    });
  }

  /* ---------- yläpalkki ja ääniasetukset ---------- */

  /* Sivuvalikon ryhmät avautuvat ja sulkeutuvat otsakkeesta (tila muistetaan selaimessa). Kiinni ollessaan ryhmä
     näyttää vain avoinna olevan sivun. Oppitunnin Sanasto- ja Tietovisa-linkit näkyvät vain avoinna olevalla oppitunnilla. */
  function valikkoryhma(nimi, avain, oletusAuki, kohdat) {
    const ryhma = el('li', { class: 'v-ryhma' });
    const lista = el('ul', { id: 'v-' + avain });
    const otsake = el('button', { type: 'button', class: 'v-otsake', 'aria-controls': 'v-' + avain },
      el('span', {}, nimi), el('span', { class: 'v-nuoli', 'aria-hidden': 'true' }, '▸'));
    kohdat.forEach(k => lista.append(k));
    const muisti = 'passo-a-passo-valikko-' + avain;
    let auki = oletusAuki;
    try { const t = localStorage.getItem(muisti); if (t !== null) auki = t === '1'; } catch (e) { /* oletus */ }
    const aseta = (x, tallenna) => {
      auki = x;
      ryhma.classList.toggle('kiinni', !x);
      otsake.setAttribute('aria-expanded', String(x));
      if (tallenna) { try { localStorage.setItem(muisti, x ? '1' : '0'); } catch (e) { /* ohita */ } }
    };
    otsake.addEventListener('click', () => aseta(!auki, true));
    aseta(auki, false);
    ryhma.append(otsake, lista);
    return ryhma;
  }
  const linkki = (href, nimi) => el('li', {}, el('a', { href }, nimi));

  function rakennaValikko() {
    const v = $('#valikko');
    v.innerHTML = '';
    v.append(linkki('#etusivu', 'Etusivu'));
    // Hakuosa: Ääntäminen ensin, sitten kielioppi ja sanalistat omien alaotsikoidensa alla, Espanjasta apua viimeisenä.
    const hakukohdat = [];
    let edellinen = null;
    for (const h of (K.hakuosa || []).filter(x => !x.valikko)) {
      if (h.osio && h.osio !== edellinen) hakukohdat.push(el('li', { class: 'v-alaotsikko' }, h.osio));
      edellinen = h.osio;
      hakukohdat.push(linkki('#' + h.id, h.otsikko));
    }
    hakukohdat.push(el('li', { class: 'v-alaotsikko' }, 'Muuta'), linkki('#espanja', 'Espanjasta apua'));
    // Ydinsanat: yleisyyden mukaan lasketut listat ja aihepiirien sanalistat (hakuosa.js, valikko: 'ydinsanat').
    const ydinkohdat = [el('li', { class: 'v-alaotsikko' }, 'Yleisyyden mukaan'),
      ...[['100', 'Sanat 1–100'], ['300', 'Sanat 101–300'], ['500', 'Sanat 301–500'], ['1000', 'Sanat 501–1000'], ['puhe', 'Puhekieli']]
        .map(([t, nimi]) => linkki(`#ydin-${t}`, nimi)),
      el('li', { class: 'v-alaotsikko' }, 'Aihepiireittäin'),
      ...(K.hakuosa || []).filter(x => x.valikko === 'ydinsanat').map(h => linkki('#' + h.id, h.otsikko))];
    v.append(valikkoryhma('Hakuosa', 'hakuosa', false, hakukohdat));
    v.append(valikkoryhma('Oppitunnit', 'oppitunnit', false, K.oppitunnit.map(o => {
      const a = el('a', { href: '#' + o.id });
      a.append(el('span', { class: 'v-nro' }, o.lyhyt || ''), el('span', {}, o.otsikko));
      const li = el('li', { 'data-oppitunti': o.id }, a);
      li.append(el('a', { href: `#${o.id}-sanasto`, class: 'v-ala' }, el('span', { class: 'v-nro' }), el('span', {}, 'Sanasto')));
      li.append(el('a', { href: `#${o.id}-visa`, class: 'v-ala' }, el('span', { class: 'v-nro' }), el('span', {}, 'Tietovisa')));
      if (o.treino) li.append(el('a', { href: `#${o.id}-treino`, class: 'v-ala' }, el('span', { class: 'v-nro' }), el('span', {}, 'Treino')));
      return li;
    })));
    v.append(valikkoryhma('Ydinsanat', 'ydinsanat', false, ydinkohdat));
    v.append(valikkoryhma('Sanasto', 'sanasto', false, [linkki('#pt-fi', 'Portugali–Suomi'), linkki('#fi-pt', 'Suomi–Portugali')]));
    // Sisarkurssi Tottakai (sama julkaisu, kansio tottakai/).
    v.append(el('li', {}, el('a', { href: 'tottakai/index.html' }, el('span', {}, 'Tottakai: suomea portugalinkielisille →'))));
  }

  /* ---------- Leijuva toistonappi (puhelin; 7.12.2026 Tottakain mallin mukaan) ----------
     ▶ soittaa; soidessa ⏸ pysäyttää tauolle; tauolla ▶ jatkaa siitä, mihin jäätiin, ja 1 s painallus lopettaa; lopetuksen
     jälkeen ▶ aloittaa viimeksi soineen kokonaisuuden alusta. Ilman aiempaa toistoa ▶ lukee koko sivun (entinen ”Koko
     sivu”). Dialogi käyttää dialogin omaa taukoa (Dialogi), jotta repliikkien napit näyttävät saman tilan. Tila tulee
     aani.js:n tapahtumasta 'aani-tila'. viimeisin = tämän sivun viimeksi alkanut toisto; tauko = mistä jatketaan. */
  // nyt = juuri soiva jono (myös toistonapin jatko), jotta toinen tauko osuu oikeaan kohtaan.
  const Toisto = { viimeisin: null, tauko: null, nyt: null, soi: false };
  function toistonappi() {
    const nappi = $('#toistonappi');
    if (!nappi) return;
    // Dialogi tauolla (myös repliikin ⏸-napista) = tauko: ▶ jatkaa repliikistä, pitkä painallus lopettaa (Passon lisäys
    // 7.12.2026; Tottakaissa repliikin napista tauotettu dialogi alkoi toistonapista alusta).
    const tauolla = () => !!Toisto.tauko || (Dialogi.tila === 'tauko' && !!Dialogi.k);
    const naytaTila = () => {
      const tila = Toisto.soi ? 'soi' : tauolla() ? 'tauko' : 'seis';
      nappi.dataset.tila = tila;
      const n = tila === 'soi' ? 'Tauko' : tila === 'tauko' ? 'Jatka (pidä painettuna 1 sekunti, niin toisto loppuu)' : 'Kuuntele';
      nappi.setAttribute('aria-label', n);
      nappi.title = n;
    };
    document.addEventListener('aani-tila', e => { Toisto.soi = e.detail === 'soi'; naytaTila(); });
    const soitaEd = A.soita;
    A.soita = (jono, valinnat = {}) => {
      if (!valinnat.toistonappi) {
        const eka = jono && jono[0] && jono[0].el;
        Toisto.viimeisin = { jono, valinnat, k: valinnat.dialogi && eka ? eka.closest('.kpl') : null };
      }
      Toisto.tauko = null;
      Toisto.nyt = { jono, valinnat };
      return soitaEd(jono, valinnat);
    };
    const tauota = () => {
      const v = Toisto.nyt;
      if (Dialogi.tila === 'soi' && Dialogi.k) { const k = Dialogi.k; tauotaDialogi(k); Toisto.tauko = { k }; }
      else {
        const i = A.kohta ? A.kohta() : 0;
        const tauko = v ? { jono: v.jono, valinnat: v.valinnat, kohta: Math.max(0, i) } : null;
        A.pysayta();
        Toisto.tauko = tauko;
      }
      naytaTila();
    };
    const jatka = () => {
      if (Dialogi.tila === 'tauko' && Dialogi.k) return soitaDialogi(Dialogi.k, Dialogi.kohta);
      const t = Toisto.tauko;
      Toisto.tauko = null;
      if (!t) return;
      if (t.k) return soitaDialogi(t.k, 0);
      A.soita(t.jono.slice(t.kohta), Object.assign({}, t.valinnat, { toistonappi: true }));
    };
    const lopeta = () => {
      Toisto.tauko = null;
      if (Dialogi.tila === 'tauko') lopetaDialogi();
      naytaTila();
    };
    const alusta = () => {
      const v = Toisto.viimeisin;
      if (v && v.k && document.contains(v.k)) return soitaDialogi(v.k, 0);
      if (v) return A.soita(v.jono, Object.assign({}, v.valinnat, { toistonappi: true }));
      const jono = $$('#sisalto .s').filter(s => !s.closest('.valinta, [data-ei-sivulle]')).map(alkio);
      if (jono.length) A.soita(jono, {});
    };
    let ajastin = 0, pitka = false;
    const peru = () => { clearTimeout(ajastin); ajastin = 0; nappi.classList.remove('pitka'); };
    nappi.addEventListener('pointerdown', () => {
      pitka = false;
      if (nappi.dataset.tila !== 'tauko') return;
      nappi.classList.add('pitka');
      ajastin = setTimeout(() => { pitka = true; peru(); lopeta(); }, 1000);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => nappi.addEventListener(t, peru));
    nappi.addEventListener('contextmenu', e => e.preventDefault());
    nappi.addEventListener('click', () => {
      if (pitka) { pitka = false; return; }
      if (Toisto.soi) tauota(); else if (tauolla()) jatka(); else alusta();
    });
    toistoNaytto = naytaTila;
    naytaTila();
  }

  function rakennaYlapalkki() {
    toistonappi();
    $('#sivun-toisto').append(ohjain(
      () => $$('#sisalto .s').filter(s => !s.closest('.valinta, [data-ei-sivulle]')).map(alkio),
      { aina: true, nimi: 'Kuuntele koko sivu', teksti: 'Koko sivu' }));

    $('#pysayta').addEventListener('click', () => A.pysayta());

    const kaannosNappi = $('#kaannokset');
    let auki = false;
    try { auki = localStorage.getItem(KAANNOS_AVAIN) === '1'; } catch (e) { /* oletus */ }
    const asetaKaannos = v => {
      auki = v;
      document.body.classList.toggle('kaannokset-auki', v);
      kaannosNappi.setAttribute('aria-pressed', String(v));
      try { localStorage.setItem(KAANNOS_AVAIN, v ? '1' : '0'); } catch (e) { /* ohita */ }
    };
    kaannosNappi.addEventListener('click', () => asetaKaannos(!auki));
    asetaKaannos(auki);

    const paneeli = $('#aanipaneeli');
    $('#aanet-nappi').addEventListener('click', () => {
      paneeli.hidden = !paneeli.hidden;
      $('#aanet-nappi').setAttribute('aria-expanded', String(!paneeli.hidden));
    });
    $('#aanitteet').addEventListener('change', e => A.aseta('aanitteet', e.target.checked));
    for (const rooli of ['kertoja', 'nainen', 'mies']) {
      $('#valitse-' + rooli).addEventListener('change', e => A.aseta(rooli, e.target.value));
    }
    const NAYTE = {
      kertoja: 'Olá! Boas-vindas ao curso de português.',
      nainen: 'Oi! Eu me chamo Maia. Tudo bem?',
      mies: 'Oi! Eu me chamo Jay. Muito prazer!'
    };
    $$('[data-testaa]').forEach(b => b.addEventListener('click', () => {
      const r = b.dataset.testaa;
      A.soita([{ teksti: NAYTE[r], tyyppi: r, el: null }]);
    }));
    A.kuuntele(paivitaAaniTila);
  }

  function kayttojarjestelma() {
    const u = navigator.userAgent;
    if (/Android/.test(u)) return 'android';
    if (/iPhone|iPad/.test(u)) return 'ios';
    if (/Windows/.test(u)) return 'win';
    if (/Mac OS X|Macintosh/.test(u)) return 'mac';
    if (/Linux/.test(u)) return 'linux';
    return 'win';
  }
  /* Selaimen omat äänet tulevat käyttöjärjestelmästä; niitä tarvitaan vain, jos äänitettä ei ole. */
  const ASENNUSOHJE = {
    win: 'Windows: Asetukset → Aika ja kieli → Puhe → Hallitse ääniä → Lisää ääniä → Portugali (Brasilia). Käynnistä selain sen jälkeen uudelleen.',
    mac: 'Mac: Järjestelmäasetukset → Käyttöapu → Puhuttu sisältö → Järjestelmän ääni → Hallitse ääniä → Portugali (Brasilia). Käynnistä selain sen jälkeen uudelleen.',
    linux: 'Linux: asenna paketit speech-dispatcher ja espeak-ng ja käynnistä selain uudelleen.',
    android: 'Android: Asetukset → Esteettömyys → Tekstistä puheeksi → Googlen puhepalvelut → Asenna äänidata → Portugali (Brasilia).',
    ios: 'iPhone ja iPad: Asetukset → Käyttöapu → Puhuttu sisältö → Äänet → Portugali (Brasilia).'
  };

  function aaniNimi(v) {
    const sp = { nainen: 'nainen', mies: 'mies' }[A.sukupuoli(v)] || 'tuntematon';
    return `${v.name.replace(/^Microsoft\s+/, '').replace(/\s*-\s*Portuguese.*$/, '')} (${sp}${A.luonnollinen(v) ? ', luonnollinen' : ''})`;
  }

  function paivitaAaniTila() {
    const aanet = A.aanet();
    for (const rooli of ['kertoja', 'nainen', 'mies']) {
      const s = $('#valitse-' + rooli);
      if (!s) continue;
      const nyt = A.asetus(rooli);
      s.innerHTML = '';
      s.append(el('option', { value: '' }, 'Automaattinen valinta'));
      for (const v of aanet) s.append(el('option', { value: v.voiceURI, selected: v.voiceURI === nyt }, aaniNimi(v)));
    }
    const ruutu = $('#aanitteet');
    if (ruutu) ruutu.checked = !!A.asetus('aanitteet');

    let viesti, taso;
    if (A.asetus('aanitteet') && A.leikkeita()) {
      viesti = 'Valmiit äänitteet ovat käytössä, ja ne kuulostavat samalta kaikilla laitteilla. ▶ toistaa Belo Horizonten ääntämyksellä.';
      taso = 'ok';
    } else if (A.asetus('aanitteet')) {
      viesti = 'Ladataan äänitteitä…';
      taso = 'huom';
    } else if (!A.tuettu) { viesti = 'Valmiit äänitteet on kytketty pois, eikä selain osaa lukea ääneen.'; taso = 'ei'; }
    else if (!aanet.length) { viesti = 'Valmiit äänitteet on kytketty pois, eikä koneelta löytynyt brasilianportugalin ääntä. ' + (ASENNUSOHJE[kayttojarjestelma()] || ''); taso = 'ei'; }
    else { viesti = `Selaimen äänet käytössä (${aanet.length} kpl).`; taso = 'huom'; }
    const d = A.diagnoosi ? A.diagnoosi() : null;
    if (d) {
      if (d.menetelma) viesti += ` Viimeksi soitettu: ${d.menetelma}.`;
      if (d.virhe) { viesti += ` Viimeisin äänivirhe: ${d.virhe}.`; if (taso === 'ok') taso = 'huom'; }
    }
    $$('.aanitila').forEach(e => { e.textContent = viesti; e.dataset.taso = taso; });
  }

  /* Äänen ongelmat näkyviin ruudun alareunaan, jotta syy näkyy myös puhelimella. */
  const ilmoitusRuutu = el('div', { class: 'aani-ilmoitus', role: 'status', hidden: true });
  let ilmoitusAjastin = 0;
  document.addEventListener('aani-ilmoitus', e => {
    ilmoitusRuutu.textContent = 'Ääni: ' + e.detail;
    ilmoitusRuutu.hidden = false;
    clearTimeout(ilmoitusAjastin);
    ilmoitusAjastin = setTimeout(() => { ilmoitusRuutu.hidden = true; }, 7000);
  });

  document.addEventListener('aani-virhe', e => {
    $$('.aanitila').forEach(x => { x.textContent = e.detail; x.dataset.taso = 'ei'; });
  });

  function kaynnista() {
    document.body.append(ilmoitusRuutu);
    const testiNappi = $('#aanitesti');
    if (testiNappi) testiNappi.addEventListener('click', async () => {
      const tulos = $('#aanitesti-tulos');
      tulos.textContent = 'Testataan…';
      const rivit = await A.testi();
      tulos.textContent = rivit.join('\n');
    });
    rakennaValikko();
    rakennaYlapalkki();
    window.addEventListener('hashchange', reititä);
    reititä();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kaynnista);
  else kaynnista();
})();
