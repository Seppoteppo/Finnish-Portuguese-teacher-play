/* Tottakai – saaren musiikki ja taustaäänet (omistaja 29.11.2026: ”proceed, make the music! … use a better synthesizer for
   the sound quality”; ILHA_IDEAT luku 10).

   Kaikki ääni syntetisoidaan Web Audiolla: ei äänitiedostoja, ei lisenssejä, toimii myös file://:stä. Kuviot on kirjoitettu
   tälle kurssille tyylilajien yleisten mallien mukaan (bossa, one drop -reggae, dub, samba-reggae, samba, disco); mitään
   kappaletta ei lainata. music-trainerin rumpukirjasto on omistajan yksityistä aineistoa, eikä sitä kopioida tänne.

   Äänen laatu: jokainen soitin on oma pieni syntetisaattori (taajuus- ja äänenvoimakkuusverhokäyrät, suodattimet), FM-sähköpiano
   (taajuusmodulaatio: siniaalto moduloi toista siniaaltoa), steel pan -rumpu yläsävelsarjasta, melodika vibratolla, basso
   kahdesta oskillaattorista alipäästösuodattimen läpi. Yhteinen kaiku (konvoluutio, generoitu impulssivaste), dub-viive
   palautteella ja kompressori lopussa.

   Rajapinta (window.SaariMusiikki):
     kaynnista({ tyyli, ruutu, yo, ankkuri })  – kutsutaan käyttäjän eleestä (selain sallii äänen vasta napautuksen jälkeen);
                                                ankkuri = saaren elementti: kun se poistuu sivulta, musiikki pysähtyy.
     vaihda(tyyli)      – tyyli vaihtuu seuraavan tahdin alussa
     ymparisto(ruutu, yo) – taustaäänet ruudun mukaan (praia, lagoa, porto); yöllä sirkat
     seis()             – hiljennys ja pysäytys
     kaynnissa()        – true, jos soi
     TYYLIT             – { id: { nimi, … } } */
(function () {
  'use strict';

  let c = null, loppu, musa, amb, kaiku, viive, kohina = null;
  let ajastin = 0, seuraava = 0, askel = 0, tyyli = null, tulossa = null, ankkuri = null, irti = 0, ambAjastin = 0, ambNyt = null;
  const panoroi = (solmu, p) => {
    if (!c.createStereoPanner || !p) return solmu;
    const s = c.createStereoPanner(); s.pan.value = p; solmu.connect(s); return s;
  };

  function impulssi(kesto, vaimennus) {
    const n = Math.floor(c.sampleRate * kesto), b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      let ed = 0;
      for (let i = 0; i < n; i++) {
        const x = (Math.random() * 2 - 1) * Math.pow(1 - i / n, vaimennus);
        ed = ed * 0.55 + x * 0.45;               // kevyt alipäästö: pehmeämpi, lämpimämpi kaiku
        d[i] = ed;
      }
    }
    return b;
  }

  function alusta() {
    if (c) { if (c.state === 'suspended') c.resume(); return c; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    c = new AC();
    const komp = c.createDynamicsCompressor();
    komp.threshold.value = -16; komp.knee.value = 10; komp.ratio.value = 3.5; komp.attack.value = 0.004; komp.release.value = 0.25;
    loppu = c.createGain(); loppu.gain.value = 0;
    komp.connect(loppu); loppu.connect(c.destination);
    musa = c.createGain(); musa.gain.value = 0.5; musa.connect(komp);
    amb = c.createGain(); amb.gain.value = 0.3; amb.connect(komp);
    kaiku = c.createConvolver(); kaiku.buffer = impulssi(2.6, 3); kaiku.connect(komp);
    // Dub-viive: kolmasosatahdin kaiku, joka tummuu joka toistolla.
    viive = c.createDelay(2);
    const pal = c.createGain(), suod = c.createBiquadFilter();
    pal.gain.value = 0.42; suod.type = 'lowpass'; suod.frequency.value = 1800;
    viive.connect(suod); suod.connect(pal); pal.connect(viive); suod.connect(komp);
    const n = c.sampleRate * 2;
    kohina = c.createBuffer(1, n, c.sampleRate);
    const d = kohina.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    document.addEventListener('visibilitychange', () => {
      if (!c) return;
      if (document.hidden) c.suspend(); else if (ajastin) c.resume();
    });
    return c;
  }

  // Äänen ulostulo: kuiva signaali musiikkiväylälle, osa kaikuun ja dub-viiveeseen.
  function ulos(solmu, kaikua, viivetta, vayla, pan) {
    const s = panoroi(solmu, pan);
    s.connect(vayla || musa);
    if (kaikua) { const g = c.createGain(); g.gain.value = kaikua; s.connect(g); g.connect(kaiku); }
    if (viivetta) { const g = c.createGain(); g.gain.value = viivetta; s.connect(g); g.connect(viive); }
  }
  function verho(g, t, v, isku, kesto) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + isku);
    g.gain.exponentialRampToValueAtTime(0.0001, t + isku + kesto);
  }
  function kohinaa(t, kesto, tyyppi, taaj, q, v, isku, kaikua, viivetta, pan, vayla) {
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = kohina; f.type = tyyppi; f.frequency.value = taaj; f.Q.value = q || 0.7;
    verho(g, t, v, isku || 0.001, kesto);
    s.connect(f); f.connect(g); ulos(g, kaikua, viivetta, vayla, pan);
    s.start(t, Math.random() * 1.5); s.stop(t + kesto + 0.05);
    return f;
  }
  function savel(t, tyyppi, f0, f1, liuku, kesto, v, isku, kaikua, viivetta, pan, vayla) {
    const o = c.createOscillator(), g = c.createGain();
    o.type = tyyppi;
    o.frequency.setValueAtTime(f0, t);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + liuku);
    verho(g, t, v, isku || 0.002, kesto);
    o.connect(g); ulos(g, kaikua, viivetta, vayla, pan);
    o.start(t); o.stop(t + kesto + 0.05);
    return o;
  }
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  /* ---------- rummut ja lyömäsoittimet ---------- */
  const R = {
    kick(t, v) {
      savel(t, 'sine', 150, 46, 0.11, 0.42, 0.95 * v, 0.002);
      kohinaa(t, 0.012, 'highpass', 1800, 0.7, 0.25 * v);
    },
    rim(t, v, kaikua, viivetta) {
      savel(t, 'triangle', 1750, 1500, 0.02, 0.035, 0.35 * v, 0.001, kaikua || 0.12, viivetta);
      kohinaa(t, 0.03, 'bandpass', 2600, 2, 0.35 * v, 0.001, kaikua || 0.12, viivetta);
    },
    snare(t, v) {
      kohinaa(t, 0.2, 'bandpass', 1900, 0.8, 0.55 * v, 0.001, 0.25);
      savel(t, 'triangle', 200, 165, 0.05, 0.1, 0.35 * v, 0.001, 0.1);
    },
    clap(t, v) {
      [0, 0.011, 0.022].forEach((d, i) => kohinaa(t + d, i === 2 ? 0.16 : 0.012, 'bandpass', 1300, 1.2, 0.5 * v, 0.001, 0.3));
    },
    hat(t, v) { kohinaa(t, 0.045, 'highpass', 7200, 0.7, 0.22 * v, 0.001, 0.05, 0, 0.25); },
    auki(t, v) { kohinaa(t, 0.24, 'highpass', 6800, 0.7, 0.18 * v, 0.002, 0.1, 0, 0.25); },
    shaker(t, v) { kohinaa(t, 0.07, 'bandpass', 5600, 1, 0.2 * v, 0.012, 0.05, 0, -0.3); },
    surdo(t, v) {   // auki soiva surdo
      savel(t, 'sine', 98, 60, 0.12, 0.7, 0.85 * v, 0.003, 0.2);
      kohinaa(t, 0.05, 'lowpass', 400, 0.7, 0.3 * v);
    },
    surdoP(t, v) {  // vaimennettu (käsi kalvolla)
      savel(t, 'sine', 110, 75, 0.06, 0.16, 0.6 * v, 0.003, 0.1);
    },
    surdo2(t, v) {  // korkeampi surdo
      savel(t, 'sine', 140, 95, 0.1, 0.45, 0.6 * v, 0.003, 0.2, 0, 0.2);
    },
    tamborim(t, v) {
      savel(t, 'triangle', 1250, 900, 0.04, 0.06, 0.32 * v, 0.001, 0.15, 0, -0.35);
      kohinaa(t, 0.04, 'bandpass', 4200, 2, 0.3 * v, 0.001, 0.1, 0, -0.35);
    },
    caixa(t, v) { kohinaa(t, 0.09, 'bandpass', 3000, 0.9, 0.28 * v, 0.001, 0.12, 0, 0.15); },
    agogo(t, v) {   // isku = korkea kello, aksentti X = matala kello
      const f = v > 0.9 ? 620 : 930;
      const o = savel(t, 'square', f, f, 0, 0.2, 0.09 * v, 0.001, 0.25, 0, 0.4);
      savel(t, 'sine', f * 2.76, f * 2.76, 0, 0.08, 0.05 * v, 0.001, 0.2, 0, 0.4);
      return o;
    },
    lehma(t, v) {   // lehmänkello (disco)
      savel(t, 'square', 540, 540, 0, 0.12, 0.06 * v, 0.001, 0.15, 0, -0.2);
      savel(t, 'square', 800, 800, 0, 0.12, 0.06 * v, 0.001, 0.15, 0, -0.2);
    }
  };

  /* ---------- sävelsoittimet ---------- */
  function basso(t, m, kesto, v, savy) {
    const f = hz(m), g = c.createGain(), lp = c.createBiquadFilter();
    lp.type = 'lowpass'; lp.Q.value = savy.q || 3;
    lp.frequency.setValueAtTime(f * (savy.auki || 6), t);
    lp.frequency.exponentialRampToValueAtTime(f * (savy.kiinni || 2), t + 0.12);
    const ali = c.createOscillator(), saha = c.createOscillator(), sg = c.createGain(), ag = c.createGain();
    ali.type = 'sine'; ali.frequency.value = f;
    saha.type = 'sawtooth'; saha.frequency.value = f; saha.detune.value = 4;
    ag.gain.value = 1; sg.gain.value = savy.saha == null ? 0.35 : savy.saha;
    ali.connect(ag); saha.connect(sg); ag.connect(lp); sg.connect(lp); lp.connect(g);
    const vv = 0.55 * v;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vv, t + 0.006);
    g.gain.exponentialRampToValueAtTime(vv * 0.6, t + Math.max(0.05, kesto * 0.7));
    g.gain.exponentialRampToValueAtTime(0.0001, t + kesto + 0.08);
    ulos(g, 0.04, savy.viive || 0);
    for (const o of [ali, saha]) { o.start(t); o.stop(t + kesto + 0.12); }
  }
  // FM-sähköpiano: kantoaalto + modulaattori 1:1 (lämmin runko) ja 14:1 (lyhyt kilahdus iskussa).
  function ep(t, savelet, kesto, v) {
    for (const m of savelet) {
      const f = hz(m), kanto = c.createOscillator(), mod = c.createOscillator(), mg = c.createGain();
      const kil = c.createOscillator(), kg = c.createGain(), g = c.createGain();
      kanto.frequency.value = f; mod.frequency.value = f; kil.frequency.value = f * 14;
      mg.gain.setValueAtTime(f * 2.2, t); mg.gain.exponentialRampToValueAtTime(f * 0.25, t + 0.35);
      kg.gain.setValueAtTime(f * 1.5, t); kg.gain.exponentialRampToValueAtTime(1, t + 0.05);
      mod.connect(mg); mg.connect(kanto.frequency); kil.connect(kg); kg.connect(kanto.frequency);
      kanto.connect(g);
      const vv = 0.11 * v;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vv, t + 0.004);
      g.gain.exponentialRampToValueAtTime(vv * 0.35, t + kesto);
      g.gain.exponentialRampToValueAtTime(0.0001, t + kesto + 0.5);
      ulos(g, 0.3, 0, null, (m % 5 - 2) * 0.12);
      for (const o of [kanto, mod, kil]) { o.start(t); o.stop(t + kesto + 0.55); }
    }
  }
  // Reggaen urkuskanki ("bubble"): kaksi hieman eri vireistä kanttiaaltoa, lyhyt.
  function urut(t, savelet, v, viivetta) {
    for (const m of savelet) {
      const f = hz(m), g = c.createGain(), hp = c.createBiquadFilter(), lp = c.createBiquadFilter();
      hp.type = 'highpass'; hp.frequency.value = 280; lp.type = 'lowpass'; lp.frequency.value = 2600;
      for (const d of [-5, 5]) { const o = c.createOscillator(); o.type = 'square'; o.frequency.value = f; o.detune.value = d; o.connect(hp); o.start(t); o.stop(t + 0.2); }
      hp.connect(lp); lp.connect(g);
      verho(g, t, 0.035 * v, 0.004, 0.13);
      ulos(g, 0.2, viivetta || 0, null, 0.3);
    }
  }
  // Kitaran lyhyt sointunäppäys (chop): sahalaita kaistanpäästön läpi, hyvin lyhyt.
  function chop(t, savelet, v, viivetta, kirkas) {
    for (const m of savelet) {
      const g = c.createGain(), bp = c.createBiquadFilter(), o = c.createOscillator();
      o.type = 'sawtooth'; o.frequency.value = hz(m) * (kirkas ? 2 : 1);
      bp.type = 'bandpass'; bp.frequency.value = kirkas ? 2600 : 1700; bp.Q.value = 1.1;
      o.connect(bp); bp.connect(g);
      verho(g, t, 0.05 * v, 0.002, kirkas ? 0.06 : 0.08);
      ulos(g, 0.15, viivetta || 0, null, -0.3);
      o.start(t); o.stop(t + 0.15);
    }
  }
  // Steel pan: perussävel, oktaavi, duodesimi ja kaksi oktaavia; yläsävelet vaimenevat nopeammin.
  function pan(t, m, kesto, v) {
    const f = hz(m);
    [[1, 1, 1], [2, 0.55, 0.6], [3, 0.18, 0.35], [4.02, 0.22, 0.25]].forEach(([k, a, d]) => {
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = f * k;
      verho(g, t, 0.16 * v * a, 0.004, Math.max(0.25, kesto) * d + 0.15);
      o.connect(g); ulos(g, 0.35, 0.08, null, -0.15);
      o.start(t); o.stop(t + kesto + 0.6);
    });
  }
  // Melodika: kantti- ja sahalaita-aalto, pehmeä isku, vibrato alkaa hetken päästä.
  function melodika(t, m, kesto, v, viivetta) {
    const f = hz(m), g = c.createGain(), lp = c.createBiquadFilter(), lfo = c.createOscillator(), lg = c.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 2400; lp.Q.value = 0.8;
    lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.012, t + 0.35);
    lfo.connect(lg);
    for (const [tyyppi, a] of [['square', 0.5], ['sawtooth', 0.5]]) {
      const o = c.createOscillator(), og = c.createGain();
      o.type = tyyppi; o.frequency.value = f; og.gain.value = a;
      lg.connect(o.frequency); o.connect(og); og.connect(lp);
      o.start(t); o.stop(t + kesto + 0.2);
    }
    lp.connect(g);
    const vv = 0.07 * v;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vv, t + 0.03);
    g.gain.setValueAtTime(vv, t + Math.max(0.04, kesto - 0.05));
    g.gain.exponentialRampToValueAtTime(0.0001, t + kesto + 0.12);
    ulos(g, 0.3, viivetta == null ? 0.15 : viivetta, null, 0.15);
    lfo.start(t); lfo.stop(t + kesto + 0.2);
  }

  /* ---------- soinnut ---------- */
  const SAVELLAJI = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
  const LAATU = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], m9: [0, 3, 7, 10, 14] };
  function sointu(nimi) {
    const mm = /^([A-G][#b]?)(.*)$/.exec(nimi);
    const pc = SAVELLAJI[mm[1]], v = LAATU[mm[2]] || LAATU[''];
    let juuri = 48 + pc;                     // sointuäänet noin C3–A4
    if (juuri < 52) juuri += 12;
    return { pc, v, aanet: v.slice(0, 4).map(i => juuri + i), terssi: v[1] };
  }
  // Bassoaste: '1' pohjasävel, '3' soinnun terssi, '5' kvintti, '7' septimi, '8' oktaavi; luku = suora MIDI-sävel.
  function bassoSavel(aste, s) {
    if (typeof aste === 'number') return aste;
    let juuri = 36 + s.pc;
    if (juuri > 43) juuri -= 12;
    return juuri + ({ 1: 0, 3: s.terssi, 5: 7, 7: s.v[3] || 10, 8: 12, '-5': -5 })[aste];
  }

  /* ---------- tyylit: 16 askelta tahdissa ----------
     Rumpurivit: '.' tauko, 'o' kevyt, 'x' normaali, 'X' korostettu; '|' erottaa vuorottelevat tahdit. Melodia: tahdeittain
     [askel, MIDI-sävel, kesto askelina]. Basso: joko yleinen kuvio [askel, aste, kesto] tai tahtikohtainen lista. */
  const TYYLIT = {
    bossa: {
      nimi: 'Bossa da praia', bpm: 100, swing: 0.04,
      soinnut: ['Cmaj7', 'Am7', 'Dm7', 'G7', 'Em7', 'A7', 'Dm7', 'G7'],
      rummut: { kick: 'x.....o.x.....o.', rim: 'x..x..x...x..x..|..x...x..x..x...', shaker: 'x.o.x.o.x.o.x.o.' },
      komppi: { soitin: 'ep', rytmi: [[0, 2], [3, 3], [8, 2], [11, 4]] },
      basso: { kuvio: [[0, 1, 5], [6, 5, 2], [8, 5, 5], [14, 1, 2]], savy: { saha: 0.15, kiinni: 2.2 } },
      melodia: { soitin: 'pan', tahdit: [
        [[0, 76, 4], [4, 74, 2], [6, 72, 4], [12, 71, 4]], [[0, 72, 6], [8, 69, 4], [12, 67, 4]],
        [[2, 69, 2], [4, 72, 4], [8, 77, 6], [14, 76, 2]], [[0, 74, 8], [10, 71, 2], [12, 74, 4]],
        [[0, 79, 4], [4, 76, 2], [6, 74, 4], [12, 71, 4]], [[0, 73, 6], [8, 76, 4], [12, 79, 4]],
        [[0, 77, 4], [4, 76, 2], [6, 74, 6], [14, 72, 2]], [[0, 71, 4], [4, 74, 4], [8, 72, 8]]] }
    },
    reggae: {
      nimi: 'Reggae do WC+', bpm: 74, swing: 0.12,
      soinnut: ['Am', 'D', 'Am', 'D', 'F', 'G', 'Am', 'Am'],
      rummut: { kick: '........X.......', rim: '........x.......', hat: 'x.o.x.o.x.o.x.o.', auki: '..............o.|................' },
      skanki: { askeleet: [4, 12] },
      basso: { kuvio: [[0, 1, 3], [3, 1, 1], [6, 3, 2], [10, 5, 3], [14, 1, 2]], savy: { saha: 0.12, kiinni: 1.6, q: 2 } },
      melodia: { soitin: 'melodika', tahdit: [
        [[0, 69, 3], [4, 72, 2], [6, 74, 4], [12, 76, 4]], [[0, 74, 6], [8, 72, 2], [10, 69, 6]],
        [[2, 76, 2], [4, 79, 4], [8, 76, 2], [10, 74, 2], [12, 72, 4]], [[0, 74, 12]],
        [[0, 72, 3], [4, 72, 2], [6, 74, 2], [8, 77, 4], [12, 76, 4]], [[0, 74, 4], [4, 71, 4], [8, 67, 8]],
        [[0, 69, 2], [2, 72, 2], [4, 76, 6], [12, 74, 2], [14, 72, 2]], [[0, 69, 12]]] }
    },
    dub: {
      nimi: 'Baixo do Jay (dub)', bpm: 70, swing: 0.1, dub: true,
      soinnut: ['Am', 'Am', 'Dm', 'Em'],
      rummut: { kick: 'X.......X.......', rim: '........x.......|........x.....o.', hat: 'x.o.x.o.x.o.x.o.' },
      skanki: { askeleet: [4, 12], viive: 0.45 },
      basso: { savy: { saha: 0.1, kiinni: 1.4, q: 2.5 }, tahdit: [
        [[0, 45, 2], [2, 45, 1], [4, 48, 2], [7, 52, 1], [8, 55, 3], [12, 52, 2], [14, 50, 2]],
        [[0, 45, 3], [4, 48, 2], [7, 52, 1], [8, 52, 2], [10, 48, 2], [12, 45, 4]],
        [[0, 50, 2], [2, 50, 1], [4, 53, 2], [7, 57, 1], [8, 57, 3], [12, 53, 2], [14, 52, 2]],
        [[0, 52, 3], [4, 55, 2], [7, 59, 1], [8, 59, 2], [10, 55, 2], [12, 52, 2], [14, 50, 2]]] },
      melodia: { soitin: 'melodika', viive: 0.5, tahdit: [[], [[8, 76, 2], [12, 74, 4]], [], [[4, 72, 2], [8, 69, 6]]] }
    },
    sambareggae: {
      nimi: 'Samba-reggae da Malu', bpm: 96, swing: 0.06,
      soinnut: ['Am', 'G', 'F', 'G'],
      rummut: { surdo: 'X...............|X.......X.......', surdo2: '....x.......x...', surdoP: '......o.......o.',
        caixa: 'o.xo.xo.o.xo.xo.', tamborim: 'x...x.x...x.xx..', shaker: 'x.o.x.o.x.o.x.o.' },
      skanki: { askeleet: [4, 12], chop: true },
      basso: { kuvio: [[0, 1, 2], [6, 1, 2], [8, 5, 2], [12, 1, 3]], savy: { saha: 0.2, kiinni: 2 } },
      melodia: { soitin: 'pan', tahdit: [
        [[0, 76, 2], [2, 79, 2], [4, 81, 4], [10, 79, 2], [12, 76, 4]], [[0, 74, 6], [8, 71, 4], [12, 74, 4]],
        [[0, 72, 2], [2, 74, 2], [4, 77, 4], [10, 76, 2], [12, 74, 4]], [[0, 71, 4], [4, 74, 4], [8, 67, 8]]] }
    },
    samba: {
      nimi: 'Samba do carnaval', bpm: 100, swing: 0.05,
      soinnut: ['Dm', 'A7', 'A7', 'Dm', 'Gm', 'Dm', 'A7', 'Dm'],
      rummut: { surdoP: 'o.......o.......', surdo: '....X.......X...', caixa: 'XooxoXoxXooxoXox', tamborim: 'X.XX.X.X.XX.X.X.',
        agogo: 'X.x.x..XX.x.x...', shaker: 'xoxoxoxoxoxoxoxo' },
      cavaco: { askeleet: [2, 5, 7, 10, 13, 15] },
      basso: { kuvio: [[0, 1, 2], [3, 5, 1], [4, 5, 3], [8, 1, 2], [11, 5, 1], [12, 5, 3]], savy: { saha: 0.25, kiinni: 2.2 } },
      melodia: { soitin: 'pan', tahdit: [
        [[0, 74, 2], [2, 77, 2], [4, 81, 4], [10, 79, 2], [12, 77, 4]], [[0, 76, 6], [8, 73, 4], [12, 76, 4]],
        [[0, 79, 2], [2, 77, 2], [4, 76, 4], [8, 73, 8]], [[0, 74, 12]],
        [[0, 79, 2], [2, 82, 2], [4, 79, 2], [6, 77, 4], [12, 74, 4]], [[0, 77, 6], [8, 74, 2], [10, 69, 6]],
        [[0, 73, 2], [2, 76, 2], [4, 79, 4], [10, 77, 2], [12, 76, 4]], [[0, 74, 12]]] }
    },
    disco: {
      nimi: 'Disco do Lisko', bpm: 116, swing: 0,
      soinnut: ['Am7', 'Dm7', 'Fmaj7', 'G'],
      rummut: { kick: 'X...X...X...X...', clap: '....X.......X...', hat: 'oxo.oxo.oxo.oxo.', auki: '..x...x...x...x.', lehma: '..........x.....|..x.......x.....' },
      komppi: { soitin: 'ep', rytmi: [[2, 1], [6, 1], [10, 1], [14, 1]] },
      chopRivi: '..x..x....x..x.x',
      basso: { kuvio: [[0, 1, 1], [2, 8, 1], [4, 1, 1], [6, 8, 1], [8, 1, 1], [10, 8, 1], [12, 1, 1], [14, 8, 1]], savy: { saha: 0.7, auki: 9, kiinni: 3, q: 4 } },
      melodia: { soitin: 'pan', tahdit: [[[0, 81, 2], [3, 79, 1], [4, 76, 4]], [[0, 77, 2], [3, 76, 1], [4, 74, 4]], [[0, 76, 2], [3, 77, 1], [4, 79, 4]], [[0, 79, 2], [4, 83, 2], [8, 81, 6]]] }
    }
  };
  const VOIMA = { '.': 0, o: 0.45, x: 0.8, X: 1 };
  const rivi = (s, tahti) => { const osat = s.split('|'); return osat[tahti % osat.length]; };

  function soitaAskel(n, t) {
    const T = tyyli, a = n % 16, tahti = Math.floor(n / 16), dur = 60 / T.bpm / 4;
    const s = sointu(T.soinnut[tahti % T.soinnut.length]);
    const pois = T.dub && tahti % 4 === 3 && a >= 8;   // dub: rummut putoavat pois tahdin lopussa (kaiku jää soimaan)
    for (const [soitin, kuvio] of Object.entries(T.rummut)) {
      const v = VOIMA[rivi(kuvio, tahti)[a]] || 0;
      if (!v || (pois && soitin !== 'rim')) continue;
      if (soitin === 'rim') R.rim(t, v, T.dub ? 0.25 : 0, T.dub ? 0.35 : 0);
      else R[soitin](t, v);
    }
    if (T.komppi) for (const [k, kesto] of T.komppi.rytmi) if (k === a) ep(t, s.aanet, kesto * dur, 0.9);
    if (T.skanki && T.skanki.askeleet.includes(a)) {
      if (T.skanki.chop) chop(t, s.aanet, 0.9); else { urut(t, s.aanet.map(x => x + 12), 0.9, T.skanki.viive); chop(t, s.aanet, 0.7, T.skanki.viive); }
    }
    if (T.cavaco && T.cavaco.askeleet.includes(a)) chop(t, s.aanet, a % 2 ? 0.6 : 0.85, 0, true);
    if (T.chopRivi && VOIMA[T.chopRivi[a]]) chop(t, s.aanet, 0.7, 0, true);
    const B = T.basso;
    const bKuvio = B.tahdit ? B.tahdit[tahti % B.tahdit.length] : B.kuvio;
    for (const [k, aste, kesto] of bKuvio) if (k === a) basso(t, bassoSavel(aste, s), kesto * dur, 0.9, Object.assign({ viive: T.dub ? 0.08 : 0 }, B.savy));
    const M = T.melodia;
    if (M && Math.floor(n / (16 * M.tahdit.length)) % 2 === 1) {   // melodia joka toisella kierroksella: välissä pelkkä komppi
      for (const [k, m, kesto] of M.tahdit[tahti % M.tahdit.length]) {
        if (k !== a) continue;
        if (M.soitin === 'pan') pan(t, m, kesto * dur, 0.9); else melodika(t, m, kesto * dur, 0.9, M.viive);
      }
    }
  }

  function tikitys() {
    if (!c || !tyyli) return;
    // Saari poistui sivulta (toinen näkymä): pysähdys. Uudelleenpiirron aikana ankkuri on hetken irti, joten odotetaan 1 s.
    if (ankkuri && !ankkuri.isConnected) { irti = irti || Date.now(); if (Date.now() - irti > 1000) { seis(); return; } } else irti = 0;
    if (seuraava < c.currentTime - 0.2) seuraava = c.currentTime + 0.05;   // jäätiin jälkeen (taustavälilehti): ei ryöppyä
    while (seuraava < c.currentTime + 0.15) {
      if (tulossa && askel % 16 === 0) { tyyli = tulossa; tulossa = null; askel = 0; }
      const dur = 60 / tyyli.bpm / 4;
      const swing = askel % 2 ? tyyli.swing * dur * 2 : 0;   // swing: parittomat kuudestoistaosat hieman myöhässä
      try { soitaAskel(askel, seuraava + swing); } catch (e) { /* yksi askel ei saa kaataa soittoa */ }
      seuraava += dur;
      askel++;
    }
  }

  /* ---------- taustaäänet ---------- */
  let aallot = [];
  function aaltoKerros(taaj, nopeus, voima) {
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
    s.buffer = kohina; s.loop = true; f.type = 'lowpass'; f.frequency.value = taaj;
    g.gain.value = voima * 0.5; lfo.frequency.value = nopeus; lg.gain.value = voima * 0.5;
    lfo.connect(lg); lg.connect(g.gain);
    s.connect(f); f.connect(g); g.connect(amb);
    s.start(); lfo.start();
    return { seis: () => { try { s.stop(); lfo.stop(); } catch (e) { /* jo pysähtynyt */ } }, g };
  }
  function lintu(t) {   // lyhyt viserrys: nousevia ja laskevia liukuja
    const n = 2 + Math.floor(Math.random() * 3), f = 2400 + Math.random() * 1600;
    for (let i = 0; i < n; i++) savel(t + i * 0.11, 'sine', f, f * (i % 2 ? 0.75 : 1.3), 0.08, 0.09, 0.05, 0.005, 0.3, 0, 0.5 - Math.random(), amb);
  }
  function lokki(t) {
    for (let i = 0; i < 3; i++) savel(t + i * 0.22, 'sawtooth', 1500, 900, 0.18, 0.2, 0.02, 0.02, 0.4, 0, 0.6, amb);
  }
  function sammakko(t) {
    for (let i = 0; i < 3; i++) savel(t + i * 0.09, 'square', 210, 160, 0.05, 0.06, 0.025, 0.004, 0.15, 0, -0.4, amb);
  }
  function kupla(t) {
    for (let i = 0; i < 4; i++) savel(t + i * 0.07 + Math.random() * 0.04, 'sine', 400 + Math.random() * 300, 900 + Math.random() * 400, 0.05, 0.05, 0.04, 0.003, 0.2, 0, 0.2, amb);
  }
  function kello(t) {   // kaukainen satamakello: FM-kellosointi
    const f = 660, kanto = c.createOscillator(), mod = c.createOscillator(), mg = c.createGain(), g = c.createGain();
    kanto.frequency.value = f; mod.frequency.value = f * 1.4; mg.gain.value = f * 1.2;
    mod.connect(mg); mg.connect(kanto.frequency); kanto.connect(g);
    verho(g, t, 0.05, 0.003, 2.2); ulos(g, 0.6, 0, amb, 0.5);
    for (const o of [kanto, mod]) { o.start(t); o.stop(t + 2.4); }
  }
  function narina(t) {  // köysi ja laituri narisevat
    const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(70, t); o.frequency.linearRampToValueAtTime(110, t + 0.5);
    f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 6;
    o.connect(f); f.connect(g); verho(g, t, 0.03, 0.1, 0.45); ulos(g, 0.2, 0, amb, -0.5);
    o.start(t); o.stop(t + 0.7);
  }
  function sirkat(t) {
    for (let i = 0; i < 6; i++) savel(t + i * 0.06, 'sine', 4600, 4600, 0, 0.03, 0.015, 0.003, 0.1, 0, 0.3, amb);
  }
  const TAPAHTUMAT = { praia: [lokki, lintu], lagoa: [lintu, lintu, sammakko, kupla], porto: [kello, narina, lokki] };
  function ymparisto(ruutu, yo) {
    if (!c) return;
    const avain = ruutu + (yo ? '-yo' : '');
    if (avain === ambNyt) return;
    ambNyt = avain;
    for (const a of aallot) a.seis();
    aallot = ruutu === 'lagoa'
      ? [aaltoKerros(1400, 0.05, 0.10), aaltoKerros(500, 0.03, 0.12)]   // vesiputouksen kohina ja lähteiden poreilu
      : [aaltoKerros(700, 0.09, 0.22), aaltoKerros(1600, 0.06, 0.08)];   // aallot rantaan
    clearInterval(ambAjastin);
    ambAjastin = setInterval(() => {
      if (!c || c.state !== 'running' || Math.random() < 0.45) return;
      const lista = (yo ? [sirkat, sirkat] : []).concat(TAPAHTUMAT[ruutu] || TAPAHTUMAT.praia);
      try { lista[Math.floor(Math.random() * lista.length)](c.currentTime + 0.05); } catch (e) { /* ohita */ }
    }, 2600);
  }

  /* ---------- ohjaus ---------- */
  function kaynnista(o) {
    o = o || {};
    if (!alusta()) return false;
    ankkuri = o.ankkuri || null;
    const uusi = TYYLIT[o.tyyli] || TYYLIT.bossa;
    if (ajastin) { vaihda(o.tyyli); ymparisto(o.ruutu || 'praia', o.yo); return true; }
    tyyli = uusi; tulossa = null; askel = 0;
    seuraava = c.currentTime + 0.1;
    loppu.gain.cancelScheduledValues(c.currentTime);
    loppu.gain.setValueAtTime(loppu.gain.value, c.currentTime);
    loppu.gain.linearRampToValueAtTime(0.6, c.currentTime + 1.5);   // taustamusiikki: hiljaisempi kuin puhe
    ajastin = setInterval(tikitys, 25);
    ambNyt = null;
    ymparisto(o.ruutu || 'praia', o.yo);
    return true;
  }
  function vaihda(id) {
    const uusi = TYYLIT[id];
    if (!uusi || !tyyli || uusi === tyyli) return;
    tulossa = uusi;
  }
  function seis() {
    clearInterval(ajastin); ajastin = 0;
    clearInterval(ambAjastin); ambAjastin = 0;
    if (!c) return;
    const t = c.currentTime;
    loppu.gain.cancelScheduledValues(t);
    loppu.gain.setValueAtTime(loppu.gain.value, t);
    loppu.gain.linearRampToValueAtTime(0, t + 0.6);
    setTimeout(() => { if (!ajastin) { for (const a of aallot) a.seis(); aallot = []; ambNyt = null; tyyli = null; } }, 700);
  }

  window.SaariMusiikki = {
    TYYLIT, kaynnista, vaihda, seis, ymparisto,
    kaynnissa: () => !!ajastin,
    // Testiä varten: lähtötason tehollisarvo (RMS) 0…1; 0 = hiljaista.
    taso: () => {
      if (!c) return 0;
      if (!loppu._mittari) { loppu._mittari = c.createAnalyser(); loppu._mittari.fftSize = 2048; loppu.connect(loppu._mittari); }
      const d = new Float32Array(2048); loppu._mittari.getFloatTimeDomainData(d);
      return Math.sqrt(d.reduce((a, x) => a + x * x, 0) / d.length);
    },
    nyt: () => (tulossa || tyyli) && Object.keys(TYYLIT).find(k => TYYLIT[k] === (tulossa || tyyli))
  };
})();
