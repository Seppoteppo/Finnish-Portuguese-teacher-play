/* Trem Bão: käyttö ilman verkkoa (service worker; omistaja 17.12.2026: ”Yes, build the offline mode”, docs/PAATOKSET.md).
   Rekisteröidään vain, kun oppija painaa asetussivun napin ”Tallenna kurssi tälle laitteelle” (assets/offline.js);
   muille kävijöille ei muutosta. Julkaisussa tämä tiedosto on sivuston juuressa (tools/sivut/offline.sh, sivut.yml),
   koska service worker hallitsee vain omaa kansiotaan ja sen alikansioita.
   - Verkko ensin: verkossa sivu toimii kuten ennen (uusin versio palvelimelta). Tallennettu kopio (välimuisti VARASTO,
     avaimena polku ilman ?v=-leimaa) annetaan vain, kun verkkopyyntö epäonnistuu tai laite on ilman verkkoa.
   - Vain Trem Bãon tiedostot: Tottakain (tottakai/) pyynnöt menevät verkkoon kuten ennen.
   - Fontit (Google Fonts) tallentuvat samaan välimuistiin, kun ne haetaan verkosta (assets/offline.js hakee ne tallennuksessa).
   Välimuistin täyttää ja päivittää assets/offline.js (julkaisun tiedostolista offline-lista.json, tarkistussummat). */
'use strict';
const VARASTO = 'trembao-offline-v1';
const JUURI = new URL('./', self.registration.scope).pathname;   // esim. /Finnish-Portuguese-teacher-play/oppi-dea0e7/
const FONTIT = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

function polkuAvain(url) {
  let p = url.pathname.slice(JUURI.length);
  if (p === '' || p.endsWith('/')) p += 'index.html';
  return new URL(JUURI + p, url.origin).href;
}

async function varastosta(avain) {
  const c = await caches.open(VARASTO);
  return c.match(avain, { ignoreSearch: true, ignoreVary: true });
}

async function verkkoEnsin(pyynto, avain, tallenna) {
  if (self.navigator && self.navigator.onLine === false) {
    const r = await varastosta(avain);
    if (r) return r;
  }
  try {
    const r = await fetch(pyynto);
    if (tallenna && r && r.ok) {
      const kopio = r.clone();
      caches.open(VARASTO).then(c => c.put(avain, kopio)).catch(() => {});
    }
    return r;
  } catch (virhe) {
    const r = await varastosta(avain);
    if (r) return r;
    throw virhe;
  }
}

self.addEventListener('fetch', e => {
  const pyynto = e.request;
  if (pyynto.method !== 'GET') return;
  const url = new URL(pyynto.url);
  if (FONTIT.test(url.href)) { e.respondWith(verkkoEnsin(pyynto, url.href, true)); return; }
  if (url.origin !== self.location.origin || !url.pathname.startsWith(JUURI)) return;
  const sisalla = url.pathname.slice(JUURI.length);
  if (sisalla.startsWith('tottakai/') || sisalla === 'sw.js' || sisalla === 'offline-lista.json') return;
  // Tallennuksen omat lataukset (?o=<summa>, assets/offline.js) aina verkosta: välimuistin vanha kopio ei saa kelvata.
  if (url.searchParams.has('o')) return;
  e.respondWith(verkkoEnsin(pyynto, polkuAvain(url), false));
});
