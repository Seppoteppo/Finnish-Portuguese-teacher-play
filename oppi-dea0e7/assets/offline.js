/* Trem Bão: käyttö ilman verkkoa, asetussivun osio (omistaja 17.12.2026: ”Yes, build the offline mode”, docs/PAATOKSET.md).
   Oppija painaa ”Tallenna kurssi tälle laitteelle”: sivu rekisteröi service workerin (sw.js sivuston juuressa) ja tallentaa
   jokaisen julkaistun Trem Bãon tiedoston selaimen välimuistiin (Cache API). Tiedostolista offline-lista.json tehdään
   julkaisussa (tools/sivut/offline.sh, sivut.yml): polku, koko ja tarkistussumma (sha256, 16 merkkiä). Päivitys hakee vain
   tiedostot, joiden summa on muuttunut, ja poistaa julkaisusta poistuneet. Keskeytynyt lataus jatkuu seuraavalla
   painalluksella. Tila (tallennetut tiedostot ja niiden summat) on samassa välimuistissa avaimella offline-tila.json.
   Verkossa sivu toimii kuten ennen; sw.js antaa tallennetun kopion vain ilman verkkoa. Levyltä (file:) ei tarvita. */
(function () {
  'use strict';
  const VARASTO = 'trembao-offline-v1';   // sama nimi kuin sw.js:ssä
  const TILA = 'offline-tila.json';
  const LISTA = 'offline-lista.json';
  const RINNAKKAIN = 4;
  const YRITYKSET = 3;   // latausyrityksiä tiedostoa kohden
  // Sivun kansio lasketaan vasta käytettäessä: tarkistussarjan hiekkalaatikossa (tools/tarkistus/lataa.js) ei ole URL:ia.
  const juuri = () => new URL('./', location.href);
  const abs = p => new URL(p, juuri()).href;
  const tuettu = location.protocol !== 'file:' && window.isSecureContext && 'serviceWorker' in navigator &&
    'caches' in window && !!(window.crypto && crypto.subtle);
  let yhteenveto = location.protocol === 'file:' ? 'avattu levyltä (ei tarvita)' : (tuettu ? 'ei tarkistettu' : 'selain ei tue');

  const mt = n => {
    const m = (n || 0) / 1048576;
    return (m < 10 ? m.toFixed(1) : Math.round(m).toString()).replace('.', ',') + ' Mt';   // sitova välilyönti: ”227 Mt” ei katkea
  };
  const pvm = iso => {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    const p = n => String(n).padStart(2, '0');
    return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
  };
  async function summa(puskuri) {
    const d = await crypto.subtle.digest('SHA-256', puskuri);
    return Array.from(new Uint8Array(d).slice(0, 8), b => b.toString(16).padStart(2, '0')).join('');
  }

  async function lueTila() {
    if (!(await caches.has(VARASTO))) return null;
    const r = await (await caches.open(VARASTO)).match(abs(TILA));
    if (!r) return null;
    try { return await r.json(); } catch (e) { return null; }
  }
  const kirjoitaTila = (c, t) => c.put(abs(TILA), new Response(JSON.stringify(t), { headers: { 'content-type': 'application/json' } }));

  // Julkaistu lista aina palvelimelta (ei välimuistista); 404 = julkaisussa ei ole vielä offline-tilaa.
  async function haeLista() {
    const r = await fetch(abs(LISTA) + '?t=' + Date.now(), { cache: 'no-store' });
    if (r.status === 404) return { puuttuu: true };
    if (!r.ok) throw new Error('tiedostolista: HTTP ' + r.status);
    const l = await r.json();
    if (!l || !Array.isArray(l.tiedostot)) throw new Error('tiedostolista on viallinen');
    return l;
  }

  function erotus(lista, tila) {
    const vanhat = (tila && tila.tiedostot) || {};
    const haettavat = lista.tiedostot.filter(([p, , h]) => vanhat[p] !== h);
    const nyt = new Set(lista.tiedostot.map(t => t[0]));
    const poistettavat = Object.keys(vanhat).filter(p => !nyt.has(p));
    return { haettavat, poistettavat, tavut: haettavat.reduce((a, t) => a + (t[1] || 0), 0) };
  }
  const kokonaiskoko = lista => lista.tiedostot.reduce((a, t) => a + (t[1] || 0), 0);

  // Fontit (Google Fonts): tyylitiedosto ja sen fonttitiedostot samaan välimuistiin; epäonnistuminen ei haittaa.
  async function tallennaFontit(c) {
    const linkki = document.querySelector('link[rel="stylesheet"][href^="https://fonts.googleapis.com/"]');
    if (!linkki) return;
    try {
      const r = await fetch(linkki.href, { mode: 'cors', cache: 'no-store' });
      if (!r.ok) return;
      const css = await r.clone().text();
      await c.put(linkki.href, r);
      const osoitteet = [...new Set((css.match(/https:\/\/fonts\.gstatic\.com\/[^)'"\s]+/g) || []))];
      for (const u of osoitteet) {
        try { const f = await fetch(u, { mode: 'cors' }); if (f.ok) await c.put(u, f); } catch (e) { /* ohita */ }
      }
    } catch (e) { /* ilman fontteja sivu käyttää laitteen fonttia */ }
  }

  async function rekisteroi() {
    return navigator.serviceWorker.register(abs('sw.js'), { scope: juuri().pathname });
  }

  // Tallennus ja päivitys. edistys(valmiit, kaikki, tavuja, tavutYht) näyttää etenemisen.
  async function tallenna(edistys) {
    const lista = await haeLista();
    if (lista.puuttuu) throw new Error('Tässä julkaisussa ei ole vielä tiedostolistaa (offline-lista.json).');
    await rekisteroi();
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) { /* ohita */ }
    const c = await caches.open(VARASTO);
    const tila = (await lueTila()) || { tiedostot: {} };
    tila.tiedostot = tila.tiedostot || {};
    const { haettavat, poistettavat, tavut } = erotus(lista, tila);
    if (navigator.storage && navigator.storage.estimate) {
      try {
        const a = await navigator.storage.estimate();
        if (a.quota && a.quota - (a.usage || 0) < tavut * 1.05) {
          throw new Error(`Selaimella ei ole tarpeeksi tilaa: tarvitaan ${mt(tavut)}, käytettävissä ${mt(a.quota - (a.usage || 0))}.`);
        }
      } catch (e) { if (/tilaa/.test(e.message)) throw e; }
    }
    const jono = haettavat.slice();
    let valmiit = 0, tavuja = 0, virheita = 0, muuttui = 0, kirjattu = Date.now();
    edistys(0, haettavat.length, 0, tavut);
    async function tyolainen() {
      while (jono.length) {
        const [p, koko, h] = jono.shift();
        // Kolme yritystä tauoin (1,5 s, 3 s): GitHub Pages antoi 17.12.2026 julkaisun jälkeen hetken HTTP 503:n yhdelle
        // kuvakkeelle, ja puhelimen verkko katkeilee. Uusi yritys eri osoitteella (&y=), ettei välimuistin virhe toistu.
        let onnistui = false;
        for (let yritys = 1; yritys <= YRITYKSET && !onnistui; yritys++) {
          try {
            const r = await fetch(abs(p) + '?o=' + h + (yritys > 1 ? '&y=' + yritys : ''), { cache: 'no-store' });
            if (!r.ok) throw new Error('HTTP ' + r.status);
            const puskuri = await r.arrayBuffer();
            const s = await summa(puskuri);
            if (s !== h) muuttui++;   // julkaisu vaihtui kesken: seuraava päivitys hakee tiedoston uudelleen
            const otsakkeet = {};
            const tyyppi = r.headers.get('content-type');
            if (tyyppi) otsakkeet['content-type'] = tyyppi;
            await c.put(abs(p), new Response(puskuri, { headers: otsakkeet }));
            tila.tiedostot[p] = s;
            onnistui = true;
          } catch (e) {
            if (yritys < YRITYKSET) await new Promise(v => setTimeout(v, 1500 * yritys));
          }
        }
        if (!onnistui) virheita++;
        valmiit++; tavuja += koko || 0;
        edistys(valmiit, haettavat.length, tavuja, tavut);
        if (Date.now() - kirjattu > 3000) { kirjattu = Date.now(); await kirjoitaTila(c, tila); }
      }
    }
    await Promise.all(Array.from({ length: RINNAKKAIN }, tyolainen));
    for (const p of poistettavat) { await c.delete(abs(p)); delete tila.tiedostot[p]; }
    tila.versio = lista.versio || '';
    tila.julkaistu = lista.aika || '';
    tila.tallennettu = new Date().toISOString();
    await kirjoitaTila(c, tila);
    await tallennaFontit(c);
    return { haettu: haettavat.length - virheita, virheita, muuttui };
  }

  async function poista() {
    try { const reg = await navigator.serviceWorker.getRegistration(juuri().href); if (reg) await reg.unregister(); } catch (e) { /* ohita */ }
    await caches.delete(VARASTO);
  }

  // Tilanne asetussivulle: { laji, teksti, nappi?, koko? }.
  async function tilanne() {
    if (location.protocol === 'file:') return { laji: 'levy', teksti: 'Sivu on avattu tiedostona levyltä: se toimii jo ilman verkkoa. Tallennus koskee julkaistua sivua.' };
    if (!tuettu) return { laji: 'ei', teksti: 'Tämä selain ei osaa tallentaa sivustoa käytettäväksi ilman verkkoa.' };
    const tila = await lueTila();
    let lista = null;
    try { lista = await haeLista(); } catch (e) { lista = null; }
    const tallennettuja = tila ? Object.keys(tila.tiedostot || {}).length : 0;
    const versio = tila && tila.versio ? `versio ${tila.versio}, ` : '';
    if (!lista) {
      return tila
        ? { laji: 'ilman-verkkoa', teksti: `Ei verkkoyhteyttä. Käytössä on tälle laitteelle tallennettu kurssi (${tallennettuja} tiedostoa, ${versio}tallennettu ${pvm(tila.tallennettu)}).` }
        : { laji: 'ei-verkkoa', teksti: 'Ei verkkoyhteyttä, eikä kurssia ole tallennettu tälle laitteelle.' };
    }
    if (lista.puuttuu) {
      return tila
        ? { laji: 'tallennettu', teksti: `Tallennettu tälle laitteelle: ${tallennettuja} tiedostoa (${versio}tallennettu ${pvm(tila.tallennettu)}).` }
        : { laji: 'ei-kaytossa', teksti: 'Tallennus ei ole vielä käytössä tässä julkaisussa.' };
    }
    // Rekisteröinti voi kadota (selain siivosi): palautetaan, jos kurssi on tallennettu.
    if (tila) { try { if (!(await navigator.serviceWorker.getRegistration(juuri().href))) await rekisteroi(); } catch (e) { /* ohita */ } }
    const koko = kokonaiskoko(lista);
    const e = erotus(lista, tila);
    if (!tila) {
      return { laji: 'tallentamatta', nappi: `Tallenna kurssi tälle laitteelle (${mt(koko)})`, koko,
        teksti: `Kurssia ei ole tallennettu tälle laitteelle. Koko kurssi: ${lista.tiedostot.length} tiedostoa, ${mt(koko)}.` };
    }
    if (!e.haettavat.length && !e.poistettavat.length) {
      return { laji: 'valmis', teksti: `Tallennettu tälle laitteelle: kaikki ${lista.tiedostot.length} tiedostoa (${mt(koko)}), ` +
        `${versio}tallennettu ${pvm(tila.tallennettu)}. Kurssi toimii myös ilman verkkoa.` };
    }
    return { laji: 'paivitettava', nappi: `Päivitä tallennettu kurssi (${mt(e.tavut)})`, koko: e.tavut,
      teksti: `Tallennettu kopio ei ole ajan tasalla: ${e.haettavat.length} tiedostoa puuttuu tai on muuttunut (${mt(e.tavut)}). ` +
        'Ilman verkkoa käytössä on tallennettu kopio; verkossa sivu näyttää aina uusimman version.' };
  }

  // Asetussivun osio (assets/asetukset.js kutsuu; el = app.js:n elementtiapuri).
  function osio(el) {
    const teksti = el('p', {}, 'Tarkistetaan…');
    const palkki = el('progress', { max: '1', value: '0', hidden: true, 'aria-label': 'Tallennuksen eteneminen' });
    const eteneminen = el('p', { class: 'ohje', hidden: true });
    const tallennusNappi = el('button', { type: 'button', class: 'visa-aloita', hidden: true });
    const poistoNappi = el('button', { type: 'button', class: 'pieni-nappi toissijainen', hidden: true }, 'Poista tallennettu kurssi tältä laitteelta');
    const varmista = el('button', { type: 'button', class: 'visa-aloita asetukset-vaara', hidden: true }, 'Kyllä, poista tallennettu kurssi');
    const s = el('section', { class: 'osio', id: 'ilman-verkkoa' }, el('h2', {}, 'Käyttö ilman verkkoa'),
      el('p', { class: 'ohje' }, 'Tallenna koko kurssi (oppitunnit, kuvat ja äänitteet) tämän selaimen muistiin, niin se toimii myös ilman ' +
        'verkkoa, esimerkiksi lentokoneessa. Lataus on suuri: käytä mieluiten Wi-Fiä. Verkossa sivu hakee aina uusimman version; ' +
        'tallennettua kopiota käytetään vain, kun verkkoa ei ole. Edistymisesi pysyy samana.'),
      teksti, el('p', { class: 'asetus-rivi' }, tallennusNappi), palkki, eteneminen,
      el('p', { class: 'asetus-rivi' }, poistoNappi, varmista));

    async function paivita() {
      let t;
      try { t = await tilanne(); } catch (e) { t = { laji: 'virhe', teksti: 'Tilaa ei voitu tarkistaa: ' + (e.message || e.name) }; }
      teksti.textContent = t.teksti;
      yhteenveto = t.laji + ': ' + t.teksti;
      tallennusNappi.hidden = !t.nappi;
      if (t.nappi) tallennusNappi.textContent = t.nappi;
      poistoNappi.hidden = !['valmis', 'paivitettava', 'tallennettu', 'ilman-verkkoa'].includes(t.laji);
      varmista.hidden = true;
    }

    tallennusNappi.addEventListener('click', async () => {
      tallennusNappi.disabled = true; poistoNappi.hidden = true;
      palkki.hidden = false; eteneminen.hidden = false;
      eteneminen.textContent = 'Valmistellaan…';
      try {
        const tulos = await tallenna((n, kaikki, tavuja, tavut) => {
          palkki.max = String(Math.max(tavut, 1)); palkki.value = String(tavuja);
          eteneminen.textContent = `Ladattu ${n}/${kaikki} tiedostoa · ${mt(tavuja)} / ${mt(tavut)}. Pidä tämä sivu auki.`;
        });
        await paivita();
        eteneminen.textContent = tulos.virheita
          ? `${tulos.virheita} tiedostoa jäi hakematta (verkko katkesi?). Paina nappia uudelleen: lataus jatkuu siitä, mihin jäi.`
          : `Valmis: ${tulos.haettu} tiedostoa tallennettu.` + (tulos.muuttui ? ` Kurssi päivittyi kesken latauksen: paina Päivitä vielä kerran.` : '');
      } catch (e) {
        eteneminen.textContent = 'Tallennus keskeytyi: ' + (e.message || e.name) + ' Voit yrittää uudelleen; jo ladatut tiedostot säilyvät.';
        await paivita();
      }
      palkki.hidden = true;
      tallennusNappi.disabled = false;
    });
    poistoNappi.addEventListener('click', () => { varmista.hidden = false; varmista.focus(); });
    varmista.addEventListener('click', async () => {
      varmista.disabled = true;
      try { await poista(); eteneminen.hidden = false; eteneminen.textContent = 'Tallennettu kurssi poistettu tältä laitteelta.'; }
      catch (e) { eteneminen.hidden = false; eteneminen.textContent = 'Poisto epäonnistui: ' + (e.message || e.name); }
      varmista.disabled = false;
      await paivita();
    });
    if (location.protocol === 'file:' || !tuettu) {
      tilanne().then(t => { teksti.textContent = t.teksti; });
    } else {
      paivita();
      // Verkko palasi tai katkesi, kun asetussivu on auki: tila uudelleen (vain kun osio on yhä sivulla eikä lataus ole kesken).
      const muutos = () => { if (!s.isConnected) { removeEventListener('online', muutos); removeEventListener('offline', muutos); return; }
        if (!tallennusNappi.disabled) paivita(); };
      addEventListener('online', muutos);
      addEventListener('offline', muutos);
    }
    return s;
  }

  window.Offline = { osio, tilanne, tallenna, poista, yhteenveto: () => yhteenveto };
})();
