/* Passo: verbin taivutus sanakuplan taulukkoon (omistaja 13.12.2026: ”build with the kyllä rows”, docs/PAATOKSET.md).
   Taulukko on aina sama kaikilla oppitunneilla: preesens, perfekti ja imperfekti persoonissa eu, você, nós, vocês,
   sekä gerundi, partisiippi ja käsky (você ja vocês). Vain Passo (omistaja 13.12.2026: ei Tottakaihin).
   Tiedot: säännöllinen pääte ja epäsäännölliset verbit Hakuosasta (Kurssi.verbitaulu, assets/hakuosa.js: VERBIT ja
   saannollinen), tässä vain kirjoitusasun muutokset, vokaalivartalon painomerkit, Hakuosan ulkopuoliset poikkeukset
   (LISAT) ja epäsäännölliset partisiipit (PARTISIIPIT).
   Kurssi.taivutus(inf) → { inf, verbi, refl, pre[4], per[4], imp[4], ger, par, kask[2] tai null, saan } tai null.
   Kurssi.verbinPerusmuoto(avain, sana) → kuplan sanan perusmuoto tai null (vain verbin merkintä tai ydinsanan perusmuoto). */
(function () {
  'use strict';
  const K = window.Kurssi;

  /* Hakuosan VERBIT-listan ulkopuoliset poikkeukset: vain poikkeavat aikamuodot, loput säännöin. */
  const LISAT = {
    divertir: { pre: ['divirto', 'diverte', 'divertimos', 'divertem'], kask: ['divirta', 'divirtam'] },
    servir: { pre: ['sirvo', 'serve', 'servimos', 'servem'], kask: ['sirva', 'sirvam'] },
    vestir: { pre: ['visto', 'veste', 'vestimos', 'vestem'], kask: ['vista', 'vistam'] },
    sorrir: { pre: ['sorrio', 'sorri', 'sorrimos', 'sorriem'], kask: ['sorria', 'sorriam'] },
    rir: { pre: ['rio', 'ri', 'rimos', 'riem'], kask: ['ria', 'riam'] },
    odiar: { pre: ['odeio', 'odeia', 'odiamos', 'odeiam'], kask: ['odeie', 'odeiem'] },
    construir: { pre: ['construo', 'constrói', 'construímos', 'constroem'] },
    traduzir: { pre: ['traduzo', 'traduz', 'traduzimos', 'traduzem'] },
    doer: { pre: ['doo', 'dói', 'doemos', 'doem'] },
    // Ydinsanalistan verbit (assets/ydinsanat.js), joilla ei ole oppitunnin merkintää.
    crer: { pre: ['creio', 'crê', 'cremos', 'creem'], per: ['cri', 'creu', 'cremos', 'creram'], kask: ['creia', 'creiam'] },
    manter: { pre: ['mantenho', 'mantém', 'mantemos', 'mantêm'], per: ['mantive', 'manteve', 'mantivemos', 'mantiveram'],
      imp: ['mantinha', 'mantinha', 'mantínhamos', 'mantinham'], kask: ['mantenha', 'mantenham'] },
    obter: { pre: ['obtenho', 'obtém', 'obtemos', 'obtêm'], per: ['obtive', 'obteve', 'obtivemos', 'obtiveram'],
      imp: ['obtinha', 'obtinha', 'obtínhamos', 'obtinham'], kask: ['obtenha', 'obtenham'] },
    valer: { pre: ['valho', 'vale', 'valemos', 'valem'], kask: ['valha', 'valham'] },
    trair: { pre: ['traio', 'trai', 'traímos', 'traem'], kask: ['traia', 'traiam'] },
    sumir: { pre: ['sumo', 'some', 'sumimos', 'somem'] },
    cobrir: { pre: ['cubro', 'cobre', 'cobrimos', 'cobrem'], kask: ['cubra', 'cubram'] },
    descobrir: { pre: ['descubro', 'descobre', 'descobrimos', 'descobrem'], kask: ['descubra', 'descubram'] },
    sugerir: { pre: ['sugiro', 'sugere', 'sugerimos', 'sugerem'], kask: ['sugira', 'sugiram'] },
    repetir: { pre: ['repito', 'repete', 'repetimos', 'repetem'], kask: ['repita', 'repitam'] },
    mentir: { pre: ['minto', 'mente', 'mentimos', 'mentem'], kask: ['minta', 'mintam'] },
    impedir: { pre: ['impeço', 'impede', 'impedimos', 'impedem'], kask: ['impeça', 'impeçam'] }
  };
  /* Ydinsanalistan -ar/-er/-ir-sanat, jotka eivät ole verbejä (ei taulukkoa). Tarkistus tools/tarkista_taivutus.js
     vaatii, että jokainen ydinsanalistan -ar/-er/-ir-sana on joko taulukollinen verbi tai tässä listassa. */
  const EI_VERBEJA = new Set(['qualquer', 'ar', 'dólar', 'líder', 'sequer', 'apesar', 'militar',
    'par', 'particular', 'milhar']);
  /* Epäsäännölliset partisiipit (muut: -ar → -ado, -er/-ir → -ido). Brasilian arkikäytön muoto ter-apuverbin kanssa:
     entregue (tinha entregue), morrer säännöllinen morrido (tinha morrido; morto on adjektiivi, está morto). */
  const PARTISIIPIT = {
    fazer: 'feito', dizer: 'dito', ver: 'visto', 'pôr': 'posto', escrever: 'escrito', descrever: 'descrito',
    abrir: 'aberto', cobrir: 'coberto', descobrir: 'descoberto', vir: 'vindo', pagar: 'pago', ganhar: 'ganho',
    gastar: 'gasto', aceitar: 'aceito', entregar: 'entregue'
  };
  /* Verbit, joilla käsky ei ole käytössä (sataa, sattua, olla olemassa, voida, olla nimeltään): käskyä ei näytetä. */
  const EI_KASKYA = new Set(['chover', 'doer', 'haver', 'poder', 'chamar-se',
    'dever', 'bastar', 'costumar', 'pertencer', 'depender', 'significar', 'interessar', 'acontecer', 'nascer', 'durar', 'valer']);
  const AJAT = ['pre', 'per', 'imp'];

  const vt = () => K.verbitaulu || { VERBIT: [], saannollinen: null, saannolliset: {} };
  const kopio = m => ({ pre: m.pre.slice(), per: m.per.slice(), imp: m.imp.slice(), kask: m.kask.slice(), ger: m.ger });

  /* Säännöllinen taivutus kirjoitusasun muutoksineen. */
  function saannollinen(verbi) {
    const m = kopio(vt().saannollinen(verbi));
    const luokka = verbi.slice(-2), v = verbi.slice(0, -2);
    // Konsonantti päätteen e:n edellä (perfektin eu ja käsky, -ar) tai a:n ja o:n edellä (preesensin eu ja käsky, -er/-ir).
    const ennenE = { car: 'qu', gar: 'gu', 'çar': 'c' }[verbi.slice(-3)];
    if (ennenE) {
      const uusi = v.slice(0, -1) + ennenE;
      m.per[0] = uusi + 'ei';
      m.kask = [uusi + 'e', uusi + 'em'];
    }
    let ennenAO = null, poista = 1;
    if (/cer$|cir$/.test(verbi)) ennenAO = 'ç';
    else if (/ger$|gir$/.test(verbi)) ennenAO = 'j';
    else if (/guer$|guir$/.test(verbi)) { ennenAO = 'g'; poista = 2; }
    if (ennenAO && luokka !== 'ar') {
      const uusi = v.slice(0, -poista) + ennenAO;
      m.pre[0] = uusi + 'o';
      m.kask = [uusi + 'a', uusi + 'am'];
    }
    // Vokaaliin päättyvä vartalo (sair, construir, doer): i saa painomerkin, kun se on oma tavunsa.
    const vokaali = /[aeiou]$/.test(v) && !/[gq]u$/.test(v);
    let par = v + (luokka === 'ar' ? 'ado' : 'ido');
    if (vokaali && luokka !== 'ar') {
      // saia → saía, saiam → saíam (saíamos on jo valmiiksi merkitty)
      m.imp = m.imp.map(s => v + s.slice(v.length).replace(/^i/, 'í'));
      m.per[0] = v + 'í';
      if (luokka === 'ir') { m.per[2] = v + 'ímos'; m.per[3] = v + 'íram'; m.pre[2] = v + 'ímos'; }
      par = v + 'ído';
    }
    m.par = par;
    return m;
  }

  const muisti = new Map();
  function taivutus(inf) {
    if (!inf) return null;
    inf = String(inf).toLowerCase().trim();
    if (muisti.has(inf)) return muisti.get(inf);
    const refl = /-se$/.test(inf);
    const verbi = refl ? inf.slice(0, -3) : inf;
    let tulos = null;
    if (/^[a-zà-ú]*(ar|er|ir|ôr)$/.test(verbi) && vt().saannollinen) {
      const saan = saannollinen(verbi);
      const m = kopio(saan);
      m.par = PARTISIIPIT[verbi] || saan.par;
      const epa = vt().VERBIT.find(x => x.inf === verbi && x.ryhma) || LISAT[verbi] || {};
      for (const k of ['pre', 'per', 'imp', 'kask']) if (epa[k]) m[k] = epa[k].slice();
      if (epa.ger) m.ger = epa.ger;
      if (EI_KASKYA.has(inf) || EI_KASKYA.has(verbi)) m.kask = null;
      tulos = Object.assign({ inf, verbi, refl, saan }, m);
    }
    muisti.set(inf, tulos);
    return tulos;
  }

  /* Tunnetut perusmuodot: oppituntien verbimerkinnät, Hakuosan verbit ja LISAT. */
  let tunnetut = null, muodot = null;
  const VERBIMERKKI = /(^|[\s,(])(refleksiivi)?verbi\b/;
  const onVerbi = sl => VERBIMERKKI.test(sl || '') && !/espanja/.test(sl || '');
  function merkinnanPerusmuoto(avain, s) {
    const sl = s.sl || '', huom = s.huom || '';
    const a = sl.match(/verbi[^{]*\{([^}]+)\}/) || huom.match(/perusmuoto \{([^}]+)\}/) || huom.match(/perusmuoto ([a-zà-ú-]+)/);
    if (a) return a[1].trim().toLowerCase();
    if (/perusmuoto/.test(sl)) return avain;
    return null;
  }
  function kokoa() {
    tunnetut = new Set();
    const v = vt();
    v.VERBIT.forEach(x => tunnetut.add(x.inf));
    Object.values(v.saannolliset || {}).forEach(l => l.forEach(([inf]) => tunnetut.add(inf.split(' ')[0])));
    Object.keys(LISAT).forEach(x => tunnetut.add(x));
    for (const [avain, s] of Object.entries(K.sanasto || {})) {
      if (!onVerbi(s.sl)) continue;
      const p = merkinnanPerusmuoto(avain, s);
      if (p && taivutus(p)) tunnetut.add(p);
    }
    muodot = new Map();
    for (const inf of tunnetut) {
      const t = taivutus(inf);
      if (!t) continue;
      const lisaa = f => { const k = String(f).toLowerCase(); if (!muodot.has(k)) muodot.set(k, new Set()); muodot.get(k).add(inf); };
      AJAT.forEach(a => t[a].forEach(lisaa));
      (t.kask || []).forEach(lisaa); lisaa(t.ger); lisaa(t.par);
    }
  }

  function verbinPerusmuoto(avain, s) {
    if (!s || !avain) return null;
    avain = String(avain).toLowerCase();
    if (!tunnetut) kokoa();
    if (onVerbi(s.sl)) {
      const p = merkinnanPerusmuoto(avain, s);
      if (p) return taivutus(p) ? p : null;
      const ehdokkaat = muodot.get(avain);
      return ehdokkaat && ehdokkaat.size === 1 ? [...ehdokkaat][0] : null;
    }
    // Ydinsana ilman oppitunnin merkintää (ydinsanalistan sanat ovat perusmuotoja): -ar/-er/-ir-sana on verbi,
    // ellei se ole EI_VERBEJA-listassa (lugar, qualquer …).
    if (s.ydin && (tunnetut.has(avain) || (!EI_VERBEJA.has(avain) && /(ar|er|ir)(-se)?$/.test(avain)))) return taivutus(avain) ? avain : null;
    return null;
  }

  K.taivutus = taivutus;
  K.verbinPerusmuoto = verbinPerusmuoto;
  K.taivutusEiVerbeja = EI_VERBEJA;   // tools/tarkista_taivutus.js
})();
