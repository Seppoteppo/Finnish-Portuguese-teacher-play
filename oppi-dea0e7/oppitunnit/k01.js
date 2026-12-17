/* Kertaus 1–5: kertoja kertaa tarinan, dialogi Ensaio, viisi kertauskorttia, Maian lappu ja loppukoe. Oma materiaali.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, k01, ”Tottakain arvio k01” ja liite): 0 uutta sanaa (sanasto []),
   kaikki arvioitavat kohteet kirjoitetaan. Kertojan yhteenveto (5 riviä) ja dialogi Ensaio (19 riviä) ennallaan (XTTS).
   Tottakain yhdistellyt korvaajat: B3.3 (quanto custa), B3.4, B3.5, D.2 ja D.3; lisäkohteet há (sanelu), -er/-ir-verbit
   (beber, sair: bebem, saímos), esse ja luvut 0–20. Loppukoe on tavallinen tehtävälohko (G12: ei pisteitä, ajastinta eikä pelimekaniikkaa).
   Kuplat (sanat) ennallaan: vanhat avaimet ovat yhä käytössä muilla sivuilla (esim. vou ficar Hakuosassa).
   Oppija-lukijan kierros 14.12.2026: lisää vastausmuunnelmia (2.2, 3.4, 7.2, 10.1–10.3), bebem ja saímos (muodot, joita
   kortti ei näytä), tehtävä 5 jaettu (sanelu 6 väliin), kortit 1 ja 4 lyhennetty, aikaero Boa noite / Boa tarde selitetty.
   Tottakain toteutusarvio (16.12.): 8.2 vihje (minun), koska nossa sopii myös; 10.2 uusi lause ”O senhor pode falar mais
   devagar, por favor?” (l01:n kopion tilalle; repetir-muodot lähes-vastauksina); 8.4 uusi lause ”O avô dela tem oitenta
   anos.” (l05:n kopion tilalle, uusi kertojan repliikki); 10.3 hyväksyy myös dona Marta + tudo bem (ohje mainitsee
   dona Martan) ja ”Como está a senhora?”; 7.1, 7.2 ja 12.3 lisämuunnelmat. */
Kurssi.lisaa({
  id: 'k01',
  lyhyt: 'K1',
  jakso: 'Kertaus 1–5',
  otsikko: 'Kertaus 1–5: ser, estar, ir ja ter',
  lahde: 'Kertaa jaksot 1–5: esittäytyminen, estar ja ir, asiointi, -ar / -er / -ir-verbit, perhe ja ter',
  aiheet: ['tervehdys', 'ihmiset', 'numerot', 'toiminta'],
  uudistettu: true,
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, esittää harjoituksessa isäänsä Walkeria' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, harjoittelee jouluksi' }
  },

  /* Kertaus ei opeta uusia sanoja (G1: k01–k04 = 0). */
  sanasto: [],

  sanat: {
    // kertojan yhteenveto
    'conhece': { fi: 'tutustuu, tuntee (henkilön, paikan)', aa: 'ko-NJE-si', ipa: '[koˈɲɛsi]', sl: 'verbi', huom: 'perusmuoto {conhecer}; espanjaksi conoce' },
    'conhecer': { fi: 'tuntea (henkilö, paikka); tutustua, tavata (ensi kertaa)', aa: 'kõ-nje-SEH', ipa: '[kõɲeˈseh]', sl: 'verbi, perusmuoto' },
    'conhece a família': { fi: 'tutustuu perheeseen', aa: 'ko-NJE-si a fa-MI-lja', ipa: '[koˈɲɛsi a faˈmiʎɐ]', sl: 'ilmaus' },
    'jay bebe': { fi: 'Jay juo', aa: 'ZHEI BE-bi', ipa: '[ˈʒej ˈbebi]', sl: 'ilmaus' },
    'mostra a mãe': { fi: 'esittelee äitinsä', aa: 'MOS-tra a MÃI', ipa: '[ˈmɔstɾɐ a mɐ̃j]', sl: 'ilmaus' },
    'a mãe e o irmão': { fi: 'äiti ja veli', aa: 'a MÃI i u ih-MÃU', ipa: '[a mɐ̃j i u ihˈmɐ̃w]', sl: 'ilmaus' },
    'de metrô': { fi: 'metrolla', aa: 'di me-TRO', ipa: '[dʒi meˈtɾo]', sl: 'ilmaus' },
    'pensa na vida': { fi: 'ajattelee elämää', aa: 'PẼ-sa na VI-da', ipa: '[ˈpẽsɐ na ˈvidɐ]', sl: 'ilmaus' },

    // dialogi
    'ensaiar': { fi: 'harjoitella, treenata (esimerkiksi esitystä)', aa: 'ẽ-sa-JAH', ipa: '[ẽsaˈjah]', sl: 'verbi, perusmuoto', huom: 'ensaio = harjoitus, harjoitukset' },
    'ensaio': { fi: 'harjoitus (esityksen, tilanteen)', aa: 'ẽ-SA-ju', ipa: '[ẽˈsaju]', sl: 'substantiivi, maskuliini' },
    'a gente vai ensaiar': { fi: 'me aiomme harjoitella', aa: 'a ZHẼ-tsi VAI ẽ-sa-JAH', ipa: '[a ˈʒẽtʃi vaj ẽsaˈjah]', sl: 'lause' },
    'eu sou o seu walker': { fi: 'minä olen herra Walker', aa: 'EU SOU u SEU UAU-ter', ipa: '[ew ˈsow u ˈsew ˈwawteh]', sl: 'lause' },
    'e o senhor': { fi: 'entä te?', aa: 'i u se-NJOH', ipa: '[i u seˈɲoh]', sl: 'ilmaus' },
    'ele tem quarenta e cinco anos': { fi: 'hän on 45-vuotias', aa: 'E-li TẼI kua-RẼ-ta i SĨ-ku Ã-nus', ipa: '[ˈeli tẽj kwaˈɾẽtɐ i ˈsĩku ˈɐ̃nus]', sl: 'lause' },
    'pero': { kieli: 'es', fi: 'mutta (espanjaa!)', aa: 'PE-ro', ipa: '[ˈpeɾo]', sl: 'espanjaa', huom: 'Jayn espanjalähtöinen virhe: portugaliksi {mas}' },
    'em português é': { fi: 'portugaliksi se on', aa: 'ẽi poh-tu-GES E', ipa: '[ẽj pohtuˈɡes ɛ]', sl: 'ilmaus' },
    'gosto mais de': { fi: 'pidän enemmän (jostakin)', aa: 'GOS-tu MAIS di', ipa: '[ˈɡostu majs dʒi]', sl: 'ilmaus' },
    'eu gosto de café': { fi: 'pidän kahvista', aa: 'EU GOS-tu di ka-FE', ipa: '[ew ˈɡostu dʒi kaˈfɛ]', sl: 'lause' },
    'ao mercado': { fi: 'kauppaan, kauppahalliin', aa: 'AU meh-KA-du', ipa: '[aw mehˈkadu]', sl: 'ilmaus', huom: '{a} + {o} = {ao}; ”ir ao mercado” = mennä ruokaostoksille' },
    'a gente vai ao mercado': { fi: 'me menemme kauppaan', aa: 'a ZHẼ-tsi VAI AU meh-KA-du', ipa: '[a ˈʒẽtʃi vaj aw mehˈkadu]', sl: 'lause' },
    'comprar café': { fi: 'ostaa kahvia', aa: 'kõ-PRAH ka-FE', ipa: '[kõˈpɾah kaˈfɛ]', sl: 'ilmaus' },
    'custa quinze euros': { fi: 'se maksaa viisitoista euroa', aa: 'KUS-ta KĨ-zi EU-rus', ipa: '[ˈkustɐ ˈkĩzi ˈewɾus]', sl: 'lause' },
    'fico': { fi: '(minä) jään, pysyn; olen (jossakin)', aa: 'FI-ku', ipa: '[ˈfiku]', sl: 'verbi', huom: 'perusmuoto {ficar}; ”eu fico no sofá” = jään sohvalle' },
    'ficar': { fi: 'jäädä, pysyä; sijaita; tulla joksikin', aa: 'fi-KAH', ipa: '[fiˈkah]', sl: 'verbi, perusmuoto', huom: 'espanjassa ei yhtä vastinetta' },
    'eu fico no sofá': { fi: 'minä jään sohvalle', aa: 'EU FI-ku nu so-FA', ipa: '[ew ˈfiku nu soˈfa]', sl: 'lause' },
    'no sofá': { fi: 'sohvalla', aa: 'nu so-FA', ipa: '[nu soˈfa]', sl: 'ilmaus' },
    'mais uma vez': { fi: 'vielä kerran', aa: 'MAIS U-ma VES', ipa: '[majs ˈumɐ ves]', sl: 'ilmaus' },
    'vez': { fi: 'kerta; ({cada} vez + vertailumuoto) yhä', aa: 'VES', ipa: '[ves]', sl: 'substantiivi, feminiini', huom: 'mais uma vez = vielä kerran' },
    'ensaiar mais uma vez': { fi: 'harjoitella vielä kerran', aa: 'ẽ-sa-JAH MAIS U-ma VES', ipa: '[ẽsaˈjah majs ˈumɐ ves]', sl: 'ilmaus' },
    'no domingo': { fi: 'sunnuntaina', aa: 'nu do-MĨ-gu', ipa: '[nu doˈmĩɡu]', sl: 'ilmaus', huom: 'myös vain ”domingo”' },
    'abre uma cerveja': { fi: 'avaa oluen', aa: 'A-bri U-ma seh-VE-zha', ipa: '[ˈabɾi ˈumɐ sehˈveʒɐ]', sl: 'ilmaus' },
    'lá': { fi: 'siellä, sinne', aa: 'LA', ipa: '[la]', sl: 'adverbi', huom: 'espanjaksi allá' },

    // kertaus
    'vou falar': { fi: 'aion puhua', aa: 'VOU fa-LAH', ipa: '[vow faˈlah]', sl: 'ilmaus' },
    'vou ficar': { fi: 'aion jäädä', aa: 'VOU fi-KAH', ipa: '[vow fiˈkah]', sl: 'ilmaus' },
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat esittäytyä ja puhutella kohteliaasti: <span class="pt">ser</span>, <span class="pt">o senhor</span> ja <span class="pt">a senhora</span> (jakso 1).</li>
  <li>Osaat kertoa, miten voit, missä olet ja minne menet: <span class="pt">estar</span> ja <span class="pt">ir</span> (jakso 2).</li>
  <li>Osaat asioida kaupassa ja kahvilassa: <span class="pt">tem</span>, <span class="pt">há</span>, hinnat ja säännölliset verbit (jaksot 3 ja 4).</li>
  <li>Osaat kertoa perheestäsi: <span class="pt">ter</span>, omistussanat ja <span class="pt">este</span> / <span class="pt">esse</span> (jakso 5).</li>
</ul>
<p data-paikka="kallio-hameentie-ilta">Perjantai-ilta Sörnäisissä. Sunnuntaina Jay puhuu taas Maian perheen kanssa, ja Maia harjoittaa häntä. Tämä kertaus kokoaa jaksot 1–5.</p>

<section class="osio">
  <h2>Tarina tähän asti</h2>
  <p class="ohje">Kuuntele ja lue ensin ilman suomennosta. Napauta sanaa, jos et muista sitä.</p>
  <div class="kpl" data-nimi="Kuuntele yhteenveto">
    <p class="s" data-h="kertoja" data-fi="Jaksossa 1 Jay tutustuu Maian perheeseen videopuhelussa.">Jay conhece a família da Maia na videochamada.</p>
    <p class="s" data-h="kertoja" data-fi="Jaksossa 2 Jay ja Maia menevät metrolla Otaniemeen.">Jay e Maia vão para Otaniemi de metrô.</p>
    <figure class="tarinakuva" data-tarinakuva="t02-2" data-alt="Piirros: Maia ja Jay istuvat metrossa. Maia osoittaa ikkunan yllä olevaa linjakarttaa, jossa yksi asema on merkitty keltaisella."></figure>
    <p class="s" data-h="kertoja" data-fi="Jaksossa 3 he ostavat joululahjoja Hakaniemen kauppahallissa.">No mercado de Hakaniemi, eles compram presentes de Natal.</p>
    <p class="s" data-h="kertoja" data-fi="Jaksossa 4 Jay juo kahvia Kalliossa ja ajattelee elämää.">No Kallio, o Jay bebe café e pensa na vida.</p>
    <p class="s" data-h="kertoja" data-fi="Jaksossa 5 Jay esittelee äitinsä ja veljensä.">Na videochamada de Natal, o Jay mostra a mãe e o irmão.</p>
  </div>
</section>

<!-- Dialogi Ensaio (19 säilyvää riviä) → T1 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Dialogi: Ensaio</h2>
  <p class="ohje">Maia esittää isäänsä Walkeria. Kuuntele ensin. Löydätkö Jayn espanjasta tulevan virheen? Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-puhu="Helsinque, sexta-feira, de noite. Jay e Maia estão em casa, em Sornainen." data-fi="Helsinki, perjantai-ilta. Jay ja Maia ovat kotona Sörnäisissä.">Helsinque, sexta-feira, de noite. Jay e Maia estão em casa, em Sörnäinen.</p>
    <p class="s" data-h="maia" data-fi="Hyvää iltaa, Jay! Tänään me harjoittelemme. Minä olen herra Walker.">Boa noite, Jay! Hoje a gente vai ensaiar. Eu sou o seu Walker.</p>
    <p class="s" data-h="maia" data-fi="Hyvää päivää, Jay! Mitä sinulle kuuluu?">Boa tarde, Jay! Como você está?</p>
    <p class="s" data-h="jay" data-fi="Hyvää päivää, herra Walker! Hyvää, kiitos. Entä te?">Boa tarde, seu Walker! Estou bem, obrigado. E o senhor?</p>
    <p class="s" data-h="maia" data-fi="Hyvää! Mistä sinä olet kotoisin, Jay?">Tudo bem! Você é de onde, Jay?</p>
    <p class="s" data-h="jay" data-fi="Olen Suomesta, Helsingistä. Äitini ja veljeni ovat siellä.">Eu sou da Finlândia, de Helsinque. A minha mãe e o meu irmão estão lá.</p>
    <p class="s" data-h="maia" data-fi="Montako sisarusta sinulla on?">Quantos irmãos você tem?</p>
    <p class="s" data-h="jay" data-fi="Minulla on vain yksi veli. Mutta Maialla on myös veli, Anderson. Hän on 45-vuotias.">Eu só tenho um irmão. Mas a Maia tem um irmão também, o Anderson. Ele tem quarenta e cinco anos.</p>
    <p class="s" data-h="maia" data-fi="Hienoa! Pidätkö kahvista, Jay?">Muito bem! Você gosta de café, Jay?</p>
    <p class="s" data-h="jay" data-fi="Pidän kahvista, mutta (väärin) pidän enemmän oluesta.">Eu gosto de café, pero eu gosto mais de cerveja.</p>
    <p class="s" data-h="maia" data-fi="Jay! Portugaliksi se on mas, ei pero.">Jay! Em português é mas, não pero.</p>
    <p class="s" data-h="jay" data-fi="Anteeksi! Pidän kahvista, mutta pidän enemmän oluesta.">Desculpa! Eu gosto de café, mas eu gosto mais de cerveja.</p>
    <p class="s" data-h="maia" data-fi="Huomenna on lauantai. Me menemme kauppaan ja ostamme kahvia herra Walkerille.">Amanhã é sábado. A gente vai ao mercado e vai comprar café para o seu Walker.</p>
    <p class="s" data-h="jay" data-fi="Paljonko kahvi maksaa?">Quanto custa o café?</p>
    <p class="s" data-h="maia" data-fi="Se maksaa viisitoista euroa.">Custa quinze euros.</p>
    <p class="s" data-h="jay" data-fi="Viisitoista euroa? Kuinka kallista! Entä sunnuntai? Minä jään sohvalle!">Quinze euros? Que caro! E o domingo? Eu fico no sofá!</p>
    <p class="s" data-h="maia" data-fi="Sunnuntaina sinä puhut minun perheeni kanssa, Jay.">No domingo você vai falar com a minha família, Jay.</p>
    <p class="s" data-h="jay" data-fi="Sitten harjoittelen vielä kerran!">Então eu vou ensaiar mais uma vez!</p>
    <p class="s" data-h="kertoja" data-fi="Maia hymyilee. Jay avaa oluen.">Maia sorri. Jay abre uma cerveja.</p>
  </div>
  <p>Maia sanoo ensin omana itsenään <span class="pt">Boa noite</span> ja sitten Walkerina <span class="pt">Boa tarde</span>: Helsingissä on ilta, Belo Horizontessa iltapäivä (aikaero 5 tuntia).</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Dialogin tiivistelmä</h3>
    <p class="ohje">Täydennä tiivistelmä sanapankin sanoilla. Kolme sanaa jää yli.</p>
    <div class="aukot" data-pankki="tem, vai, sábado, domingo, é, gosta">
      <p><span class="pt">O Jay</span> <span class="aukko" data-oikea="gosta"></span> <span class="pt">muito de cerveja.</span></p>
      <p><span class="pt">No</span> <span class="aukko" data-oikea="sábado"></span><span class="pt">, a Maia e o Jay vão ao mercado.</span></p>
      <p><span class="pt">No domingo, o Jay</span> <span class="aukko" data-oikea="vai"></span> <span class="pt">falar com a família da Maia.</span></p>
    </div>
  </div>
</section>

<!-- B1 Kortti 1: ser, estar ja puhuttelu (l00–l02) -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Kortti 1: Kuka olet ja miten voit?</h2>
  <ul>
    <li><span class="pt">Ser</span>: kuka ja mistä. <span class="pt">Sou o Jay, sou da Finlândia.</span></li>
    <li><span class="pt">Estar</span>: missä ja miten nyt. <span class="pt">Tô em casa, tô cansado.</span> (<span class="pt">tô</span> = <span class="pt">estou</span>, <span class="pt">tá</span> = <span class="pt">está</span>)</li>
    <li>Vanhemmalle: <span class="pt">o senhor</span>, <span class="pt">a senhora</span>, <span class="pt">seu Walker</span>, <span class="pt">dona Marta</span>.</li>
  </ul>
  <table class="taivutus">
    <tr><td></td><td>ser</td><td>estar</td><td>ir</td><td>ter</td></tr>
    <tr><td>eu</td><td>sou</td><td>estou</td><td>vou</td><td>tenho</td></tr>
    <tr><td>você, ele, ela, a gente</td><td>é</td><td>está</td><td>vai</td><td>tem</td></tr>
    <tr><td>nós</td><td>somos</td><td>estamos</td><td>vamos</td><td>temos</td></tr>
    <tr><td>vocês, eles, elas</td><td>são</td><td>estão</td><td>vão</td><td>têm</td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Herra Walker on brasilialainen. Nyt hän on kotona Belo Horizontessa.">O seu Walker é brasileiro. Agora ele está em casa, em Belo Horizonte.</li>
  </ul>
  <p><span class="ryhma" data-hahmot="walker,marta"></span></p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Ser ja estar</h3>
    <p class="ohje">Kirjoita verbin muoto ja käännä lauseet. Teitittelyssä tarkistetaan myös tervehdys ja <span class="pt">o senhor</span>.</p>
    <div class="aukot">
      <p><span class="pt">Boa noite, dona Marta! A senhora</span> <span class="aukko" data-oikea="está|tá"></span> <span class="pt">cansada?</span> (estar)</p>
    </div>
    <div class="kaanna" data-kehys="tiukka" data-oikea="Boa noite, seu Walker! O senhor está bem?|Boa noite, seu Walker! Como o senhor está?|Boa noite, seu Walker! Como o senhor tá?|Boa noite, seu Walker! O senhor tá bem?|Boa noite, seu Walker! Tudo bem com o senhor?|Boa noite, seu Walker! Como está o senhor?"><p class="fi">Hyvää iltaa, herra Walker! Voitteko hyvin?</p><p class="s" data-fi="Hyvää iltaa, herra Walker! Voitteko hyvin?">Boa noite, seu Walker! O senhor está bem?</p></div>
    <div class="kaanna" data-oikea="Eu sou finlandês, mas a Maia é brasileira.|Sou finlandês, mas a Maia é brasileira.|Eu sou finlandesa, mas a Maia é brasileira.|Sou finlandesa, mas a Maia é brasileira."><p class="fi">Minä olen suomalainen, mutta Maia on brasilialainen.</p><p class="s" data-fi="Minä olen suomalainen, mutta Maia on brasilialainen.">Eu sou finlandês, mas a Maia é brasileira.</p></div>
  </div>
</section>

<!-- B2 Kortti 2: ir, paikat ja aika (l02–l04) -->
<section class="osio" data-paikka="sornainen-metroasema">
  <h2>Kortti 2: Minne menet ja milloin?</h2>
  <p><span class="pt">Ir</span> on mennä: <span class="pt">vou, vai, vamos, vão</span>. Minne: <span class="pt">pra casa, pro trabalho, ao mercado, à padaria</span> (puheessa usein <span class="pt">pra</span>). Missä: <span class="pt">em casa, no mercado, na farmácia</span>. <span class="pt">Ir</span> + perusmuoto kertoo, mitä aiot: <span class="pt">vou comprar, vai falar</span>. Aika: <span class="pt">hoje, amanhã, de manhã, à noite, na segunda</span>. Hyvästely: <span class="pt">até amanhã, até segunda</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Missä apteekki on? – Leipomon vieressä.">Onde fica a farmácia? – Fica ao lado da padaria.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Minne, missä ja milloin?</h3>
    <p class="ohje">Täydennä ja käännä. Sanapankista jää yli neljä sanaa; sulkeissa on perusmuoto.</p>
    <div class="aukot" data-pankki="onde, aonde, de onde, sair, voltar, comprar">
      <p>– <span class="aukko" data-oikea="De onde"></span> <span class="pt">é a família da Maia? – De Belo Horizonte.</span></p>
      <p><span class="pt">Hoje eu não vou</span> <span class="aukko" data-oikea="sair"></span> <span class="pt">de casa. Tô cansado!</span></p>
    </div>
    <div class="aukot">
      <p><span class="pt">Na segunda, vocês</span> <span class="aukko" data-oikea="vão"></span> <span class="pt">pro trabalho de manhã?</span> (ir)</p>
    </div>
    <div class="kaanna" data-oikea="Amanhã de manhã eu vou à padaria e à noite eu volto pra casa.|Amanhã de manhã eu vou à padaria e à noite eu vou voltar pra casa.|Amanhã de manhã eu vou à padaria e eu vou voltar pra casa à noite.|Amanhã de manhã eu vou à padaria e à noite eu vou voltar para casa.|Amanhã de manhã eu vou à padaria e eu vou voltar para casa à noite.|Amanhã de manhã eu vou à padaria e à noite volto pra casa.|Amanhã de manhã eu vou à padaria e volto pra casa à noite.|Amanhã de manhã eu vou à padaria e à noite volto para casa.|Amanhã de manhã eu vou à padaria e volto para casa à noite.|Amanhã de manhã eu vou à padaria e à noite vou voltar pra casa.|Amanhã de manhã eu vou à padaria e vou voltar pra casa à noite.|Amanhã de manhã eu vou à padaria e à noite vou voltar para casa.|Amanhã de manhã eu vou à padaria e vou voltar para casa à noite.|Amanhã de manhã eu vou à padaria e de noite eu vou voltar pra casa.|Amanhã de manhã eu vou à padaria e eu vou voltar pra casa de noite.|Amanhã de manhã eu vou à padaria e de noite eu vou voltar para casa.|Amanhã de manhã eu vou à padaria e eu vou voltar para casa de noite.|Amanhã de manhã eu vou à padaria e de noite volto pra casa.|Amanhã de manhã eu vou à padaria e volto pra casa de noite.|Amanhã de manhã eu vou à padaria e de noite volto para casa.|Amanhã de manhã eu vou à padaria e volto para casa de noite.|Amanhã de manhã eu vou à padaria e de noite vou voltar pra casa.|Amanhã de manhã eu vou à padaria e vou voltar pra casa de noite.|Amanhã de manhã eu vou à padaria e de noite vou voltar para casa.|Amanhã de manhã eu vou à padaria e vou voltar para casa de noite.|Amanhã de manhã eu vou na padaria e à noite eu vou voltar pra casa.|Amanhã de manhã eu vou na padaria e eu vou voltar pra casa à noite.|Amanhã de manhã eu vou na padaria e à noite eu vou voltar para casa.|Amanhã de manhã eu vou na padaria e eu vou voltar para casa à noite.|Amanhã de manhã eu vou na padaria e à noite volto pra casa.|Amanhã de manhã eu vou na padaria e volto pra casa à noite.|Amanhã de manhã eu vou na padaria e à noite volto para casa.|Amanhã de manhã eu vou na padaria e volto para casa à noite.|Amanhã de manhã eu vou na padaria e à noite vou voltar pra casa.|Amanhã de manhã eu vou na padaria e vou voltar pra casa à noite.|Amanhã de manhã eu vou na padaria e à noite vou voltar para casa.|Amanhã de manhã eu vou na padaria e vou voltar para casa à noite.|Amanhã de manhã eu vou na padaria e de noite eu vou voltar pra casa.|Amanhã de manhã eu vou na padaria e eu vou voltar pra casa de noite.|Amanhã de manhã eu vou na padaria e de noite eu vou voltar para casa.|Amanhã de manhã eu vou na padaria e eu vou voltar para casa de noite.|Amanhã de manhã eu vou na padaria e de noite volto pra casa.|Amanhã de manhã eu vou na padaria e volto pra casa de noite.|Amanhã de manhã eu vou na padaria e de noite volto para casa.|Amanhã de manhã eu vou na padaria e volto para casa de noite.|Amanhã de manhã eu vou na padaria e de noite vou voltar pra casa.|Amanhã de manhã eu vou na padaria e vou voltar pra casa de noite.|Amanhã de manhã eu vou na padaria e de noite vou voltar para casa.|Amanhã de manhã eu vou na padaria e vou voltar para casa de noite.|Amanhã de manhã eu vou pra padaria e à noite eu vou voltar pra casa.|Amanhã de manhã eu vou pra padaria e eu vou voltar pra casa à noite.|Amanhã de manhã eu vou pra padaria e à noite eu vou voltar para casa.|Amanhã de manhã eu vou pra padaria e eu vou voltar para casa à noite.|Amanhã de manhã eu vou pra padaria e à noite volto pra casa.|Amanhã de manhã eu vou pra padaria e volto pra casa à noite.|Amanhã de manhã eu vou pra padaria e à noite volto para casa.|Amanhã de manhã eu vou pra padaria e volto para casa à noite.|Amanhã de manhã eu vou pra padaria e à noite vou voltar pra casa.|Amanhã de manhã eu vou pra padaria e vou voltar pra casa à noite.|Amanhã de manhã eu vou pra padaria e à noite vou voltar para casa.|Amanhã de manhã eu vou pra padaria e vou voltar para casa à noite.|Amanhã de manhã eu vou pra padaria e de noite eu vou voltar pra casa.|Amanhã de manhã eu vou pra padaria e eu vou voltar pra casa de noite.|Amanhã de manhã eu vou pra padaria e de noite eu vou voltar para casa.|Amanhã de manhã eu vou pra padaria e eu vou voltar para casa de noite.|Amanhã de manhã eu vou pra padaria e de noite volto pra casa.|Amanhã de manhã eu vou pra padaria e volto pra casa de noite.|Amanhã de manhã eu vou pra padaria e de noite volto para casa.|Amanhã de manhã eu vou pra padaria e volto para casa de noite.|Amanhã de manhã eu vou pra padaria e de noite vou voltar pra casa.|Amanhã de manhã eu vou pra padaria e vou voltar pra casa de noite.|Amanhã de manhã eu vou pra padaria e de noite vou voltar para casa.|Amanhã de manhã eu vou pra padaria e vou voltar para casa de noite.|Amanhã de manhã eu vou para a padaria e à noite eu vou voltar pra casa.|Amanhã de manhã eu vou para a padaria e eu vou voltar pra casa à noite.|Amanhã de manhã eu vou para a padaria e à noite eu vou voltar para casa.|Amanhã de manhã eu vou para a padaria e eu vou voltar para casa à noite.|Amanhã de manhã eu vou para a padaria e à noite volto pra casa.|Amanhã de manhã eu vou para a padaria e volto pra casa à noite.|Amanhã de manhã eu vou para a padaria e à noite volto para casa.|Amanhã de manhã eu vou para a padaria e volto para casa à noite.|Amanhã de manhã eu vou para a padaria e à noite vou voltar pra casa.|Amanhã de manhã eu vou para a padaria e vou voltar pra casa à noite.|Amanhã de manhã eu vou para a padaria e à noite vou voltar para casa.|Amanhã de manhã eu vou para a padaria e vou voltar para casa à noite.|Amanhã de manhã eu vou para a padaria e de noite eu vou voltar pra casa.|Amanhã de manhã eu vou para a padaria e eu vou voltar pra casa de noite.|Amanhã de manhã eu vou para a padaria e de noite eu vou voltar para casa.|Amanhã de manhã eu vou para a padaria e eu vou voltar para casa de noite.|Amanhã de manhã eu vou para a padaria e de noite volto pra casa.|Amanhã de manhã eu vou para a padaria e volto pra casa de noite.|Amanhã de manhã eu vou para a padaria e de noite volto para casa.|Amanhã de manhã eu vou para a padaria e volto para casa de noite.|Amanhã de manhã eu vou para a padaria e de noite vou voltar pra casa.|Amanhã de manhã eu vou para a padaria e vou voltar pra casa de noite.|Amanhã de manhã eu vou para a padaria e de noite vou voltar para casa.|Amanhã de manhã eu vou para a padaria e vou voltar para casa de noite.|Amanhã de manhã vou à padaria e à noite eu volto pra casa.|Amanhã de manhã vou à padaria e eu volto pra casa à noite.|Amanhã de manhã vou à padaria e à noite eu volto para casa.|Amanhã de manhã vou à padaria e eu volto para casa à noite.|Amanhã de manhã vou à padaria e à noite eu vou voltar pra casa.|Amanhã de manhã vou à padaria e eu vou voltar pra casa à noite.|Amanhã de manhã vou à padaria e à noite eu vou voltar para casa.|Amanhã de manhã vou à padaria e eu vou voltar para casa à noite.|Amanhã de manhã vou à padaria e à noite vou voltar pra casa.|Amanhã de manhã vou à padaria e vou voltar pra casa à noite.|Amanhã de manhã vou à padaria e à noite vou voltar para casa.|Amanhã de manhã vou à padaria e vou voltar para casa à noite.|Amanhã de manhã vou à padaria e de noite eu volto pra casa.|Amanhã de manhã vou à padaria e eu volto pra casa de noite.|Amanhã de manhã vou à padaria e de noite eu volto para casa.|Amanhã de manhã vou à padaria e eu volto para casa de noite.|Amanhã de manhã vou à padaria e de noite eu vou voltar pra casa.|Amanhã de manhã vou à padaria e eu vou voltar pra casa de noite.|Amanhã de manhã vou à padaria e de noite eu vou voltar para casa.|Amanhã de manhã vou à padaria e eu vou voltar para casa de noite.|Amanhã de manhã vou à padaria e de noite vou voltar pra casa.|Amanhã de manhã vou à padaria e vou voltar pra casa de noite.|Amanhã de manhã vou à padaria e de noite vou voltar para casa.|Amanhã de manhã vou à padaria e vou voltar para casa de noite.|Amanhã de manhã vou na padaria e à noite eu volto pra casa.|Amanhã de manhã vou na padaria e eu volto pra casa à noite.|Amanhã de manhã vou na padaria e à noite eu volto para casa.|Amanhã de manhã vou na padaria e eu volto para casa à noite.|Amanhã de manhã vou na padaria e à noite eu vou voltar pra casa.|Amanhã de manhã vou na padaria e eu vou voltar pra casa à noite.|Amanhã de manhã vou na padaria e à noite eu vou voltar para casa.|Amanhã de manhã vou na padaria e eu vou voltar para casa à noite.|Amanhã de manhã vou na padaria e à noite vou voltar pra casa.|Amanhã de manhã vou na padaria e vou voltar pra casa à noite.|Amanhã de manhã vou na padaria e à noite vou voltar para casa.|Amanhã de manhã vou na padaria e vou voltar para casa à noite.|Amanhã de manhã vou na padaria e de noite eu volto pra casa.|Amanhã de manhã vou na padaria e eu volto pra casa de noite.|Amanhã de manhã vou na padaria e de noite eu volto para casa.|Amanhã de manhã vou na padaria e eu volto para casa de noite.|Amanhã de manhã vou na padaria e de noite eu vou voltar pra casa.|Amanhã de manhã vou na padaria e eu vou voltar pra casa de noite.|Amanhã de manhã vou na padaria e de noite eu vou voltar para casa.|Amanhã de manhã vou na padaria e eu vou voltar para casa de noite.|Amanhã de manhã vou na padaria e de noite vou voltar pra casa.|Amanhã de manhã vou na padaria e vou voltar pra casa de noite.|Amanhã de manhã vou na padaria e de noite vou voltar para casa.|Amanhã de manhã vou na padaria e vou voltar para casa de noite.|Amanhã de manhã vou pra padaria e à noite eu volto pra casa.|Amanhã de manhã vou pra padaria e eu volto pra casa à noite.|Amanhã de manhã vou pra padaria e à noite eu volto para casa.|Amanhã de manhã vou pra padaria e eu volto para casa à noite.|Amanhã de manhã vou pra padaria e à noite eu vou voltar pra casa.|Amanhã de manhã vou pra padaria e eu vou voltar pra casa à noite.|Amanhã de manhã vou pra padaria e à noite eu vou voltar para casa.|Amanhã de manhã vou pra padaria e eu vou voltar para casa à noite.|Amanhã de manhã vou pra padaria e à noite vou voltar pra casa.|Amanhã de manhã vou pra padaria e vou voltar pra casa à noite.|Amanhã de manhã vou pra padaria e à noite vou voltar para casa.|Amanhã de manhã vou pra padaria e vou voltar para casa à noite.|Amanhã de manhã vou pra padaria e de noite eu volto pra casa.|Amanhã de manhã vou pra padaria e eu volto pra casa de noite.|Amanhã de manhã vou pra padaria e de noite eu volto para casa.|Amanhã de manhã vou pra padaria e eu volto para casa de noite.|Amanhã de manhã vou pra padaria e de noite eu vou voltar pra casa.|Amanhã de manhã vou pra padaria e eu vou voltar pra casa de noite.|Amanhã de manhã vou pra padaria e de noite eu vou voltar para casa.|Amanhã de manhã vou pra padaria e eu vou voltar para casa de noite.|Amanhã de manhã vou pra padaria e de noite vou voltar pra casa.|Amanhã de manhã vou pra padaria e vou voltar pra casa de noite.|Amanhã de manhã vou pra padaria e de noite vou voltar para casa.|Amanhã de manhã vou pra padaria e vou voltar para casa de noite.|Amanhã de manhã vou para a padaria e à noite eu volto pra casa.|Amanhã de manhã vou para a padaria e eu volto pra casa à noite.|Amanhã de manhã vou para a padaria e à noite eu volto para casa.|Amanhã de manhã vou para a padaria e eu volto para casa à noite.|Amanhã de manhã vou para a padaria e à noite eu vou voltar pra casa.|Amanhã de manhã vou para a padaria e eu vou voltar pra casa à noite.|Amanhã de manhã vou para a padaria e à noite eu vou voltar para casa.|Amanhã de manhã vou para a padaria e eu vou voltar para casa à noite.|Amanhã de manhã vou para a padaria e à noite vou voltar pra casa.|Amanhã de manhã vou para a padaria e vou voltar pra casa à noite.|Amanhã de manhã vou para a padaria e à noite vou voltar para casa.|Amanhã de manhã vou para a padaria e vou voltar para casa à noite.|Amanhã de manhã vou para a padaria e de noite eu volto pra casa.|Amanhã de manhã vou para a padaria e eu volto pra casa de noite.|Amanhã de manhã vou para a padaria e de noite eu volto para casa.|Amanhã de manhã vou para a padaria e eu volto para casa de noite.|Amanhã de manhã vou para a padaria e de noite eu vou voltar pra casa.|Amanhã de manhã vou para a padaria e eu vou voltar pra casa de noite.|Amanhã de manhã vou para a padaria e de noite eu vou voltar para casa.|Amanhã de manhã vou para a padaria e eu vou voltar para casa de noite.|Amanhã de manhã vou para a padaria e de noite vou voltar pra casa.|Amanhã de manhã vou para a padaria e vou voltar pra casa de noite.|Amanhã de manhã vou para a padaria e de noite vou voltar para casa.|Amanhã de manhã vou para a padaria e vou voltar para casa de noite.|Amanhã de manhã eu vou à padaria e eu volto pra casa à noite.|Amanhã de manhã eu vou à padaria e à noite eu volto para casa.|Amanhã de manhã eu vou à padaria e eu volto para casa à noite.|Amanhã de manhã eu vou à padaria e de noite eu volto pra casa.|Amanhã de manhã eu vou à padaria e eu volto pra casa de noite.|Amanhã de manhã eu vou à padaria e de noite eu volto para casa.|Amanhã de manhã eu vou à padaria e eu volto para casa de noite.|Amanhã de manhã eu vou na padaria e à noite eu volto pra casa.|Amanhã de manhã eu vou na padaria e eu volto pra casa à noite.|Amanhã de manhã eu vou na padaria e à noite eu volto para casa.|Amanhã de manhã eu vou na padaria e eu volto para casa à noite.|Amanhã de manhã eu vou na padaria e de noite eu volto pra casa.|Amanhã de manhã eu vou na padaria e eu volto pra casa de noite.|Amanhã de manhã eu vou na padaria e de noite eu volto para casa.|Amanhã de manhã eu vou na padaria e eu volto para casa de noite.|Amanhã de manhã eu vou pra padaria e à noite eu volto pra casa.|Amanhã de manhã eu vou pra padaria e eu volto pra casa à noite.|Amanhã de manhã eu vou pra padaria e à noite eu volto para casa.|Amanhã de manhã eu vou pra padaria e eu volto para casa à noite.|Amanhã de manhã eu vou pra padaria e de noite eu volto pra casa.|Amanhã de manhã eu vou pra padaria e eu volto pra casa de noite.|Amanhã de manhã eu vou pra padaria e de noite eu volto para casa.|Amanhã de manhã eu vou pra padaria e eu volto para casa de noite.|Amanhã de manhã eu vou para a padaria e à noite eu volto pra casa.|Amanhã de manhã eu vou para a padaria e eu volto pra casa à noite.|Amanhã de manhã eu vou para a padaria e à noite eu volto para casa.|Amanhã de manhã eu vou para a padaria e eu volto para casa à noite.|Amanhã de manhã eu vou para a padaria e de noite eu volto pra casa.|Amanhã de manhã eu vou para a padaria e eu volto pra casa de noite.|Amanhã de manhã eu vou para a padaria e de noite eu volto para casa.|Amanhã de manhã eu vou para a padaria e eu volto para casa de noite.|Amanhã de manhã vou à padaria e à noite volto pra casa.|Amanhã de manhã vou à padaria e volto pra casa à noite.|Amanhã de manhã vou à padaria e à noite volto para casa.|Amanhã de manhã vou à padaria e volto para casa à noite.|Amanhã de manhã vou à padaria e de noite volto pra casa.|Amanhã de manhã vou à padaria e volto pra casa de noite.|Amanhã de manhã vou à padaria e de noite volto para casa.|Amanhã de manhã vou à padaria e volto para casa de noite.|Amanhã de manhã vou na padaria e à noite volto pra casa.|Amanhã de manhã vou na padaria e volto pra casa à noite.|Amanhã de manhã vou na padaria e à noite volto para casa.|Amanhã de manhã vou na padaria e volto para casa à noite.|Amanhã de manhã vou na padaria e de noite volto pra casa.|Amanhã de manhã vou na padaria e volto pra casa de noite.|Amanhã de manhã vou na padaria e de noite volto para casa.|Amanhã de manhã vou na padaria e volto para casa de noite.|Amanhã de manhã vou pra padaria e à noite volto pra casa.|Amanhã de manhã vou pra padaria e volto pra casa à noite.|Amanhã de manhã vou pra padaria e à noite volto para casa.|Amanhã de manhã vou pra padaria e volto para casa à noite.|Amanhã de manhã vou pra padaria e de noite volto pra casa.|Amanhã de manhã vou pra padaria e volto pra casa de noite.|Amanhã de manhã vou pra padaria e de noite volto para casa.|Amanhã de manhã vou pra padaria e volto para casa de noite.|Amanhã de manhã vou para a padaria e à noite volto pra casa.|Amanhã de manhã vou para a padaria e volto pra casa à noite.|Amanhã de manhã vou para a padaria e à noite volto para casa.|Amanhã de manhã vou para a padaria e volto para casa à noite.|Amanhã de manhã vou para a padaria e de noite volto pra casa.|Amanhã de manhã vou para a padaria e volto pra casa de noite.|Amanhã de manhã vou para a padaria e de noite volto para casa.|Amanhã de manhã vou para a padaria e volto para casa de noite."><p class="fi">Huomenaamulla menen leipomoon, ja illalla palaan kotiin.</p><p class="s" data-fi="Huomenaamulla menen leipomoon, ja illalla palaan kotiin.">Amanhã de manhã eu vou à padaria e à noite eu volto pra casa.</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>4. Sanelu</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Até segunda! Amanhã eu não vou pro trabalho."></div>
  </div>
</section>

<!-- B3 Kortti 3: kauppa, kahvila ja säännölliset verbit (l03, l04) -->
<section class="osio" data-paikka="kallio-kahvila">
  <h2>Kortti 3: Kaupassa ja kahvilassa</h2>
  <p><span class="pt">Tem…?</span> kysyy, onko jotakin; kylteissä ja kirjoituksessa sama on <span class="pt">há</span>: <span class="pt">Há banheiro.</span> <span class="pt">Quanto custa…?</span> kysyy hinnan. <span class="pt">Quero</span> tai <span class="pt">eu queria</span> kertoo, mitä haluat; <span class="pt">só isso</span> lopettaa ostoksen. <span class="pt">Mais um</span> / <span class="pt">mais uma</span> = yksi lisää; <span class="pt">com</span> / <span class="pt">sem</span> = kanssa / ilman. <span class="pt">Moço</span> ja <span class="pt">moça</span> kutsuvat myyjän tai tarjoilijan.</p>
  <p>Säännöllinen verbi taipuu päätteellä: <span class="pt">falo, fala, falamos, falam</span>; <span class="pt">como, come, comemos, comem</span>; <span class="pt">abro, abre, abrimos, abrem</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Neiti, onko juustopullaa? – On. Montako haluat?">Moça, tem pão de queijo? – Tem, sim. Quantos você quer?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Kaupassa ja kahvilassa</h3>
    <p class="ohje">Kirjoita verbin muoto (perusmuoto sulkeissa), sana sanapankista (viisi jää yli) ja luku sanoin.</p>
    <div class="aukot">
      <p><span class="pt">Moço, eu</span> <span class="aukko" data-oikea="quero|queria"></span> <span class="pt">um cafezinho e um pão de queijo, por favor.</span> (querer)</p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="bebem"></span> <span class="pt">café de manhã?</span> (beber)</p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="saímos"></span> <span class="pt">de casa às oito.</span> (sair)</p>
    </div>
    <div class="aukot" data-pankki="caro, barato, só, isso, aqui, banheiro">
      <p><span class="pt">Nó, que caro! Tem mais</span> <span class="aukko" data-oikea="barato"></span><span class="pt">?</span></p>
    </div>
    <div class="aukot">
      <p><span class="pt">Um pão de queijo e um suco? São</span> <span class="aukko" data-oikea="catorze|quatorze"></span> <span class="pt">reais.</span> (14)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>6. Sanelu</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lauseet. Kirjoita luku sanoin.</p>
    <div class="sanelu" data-puhu="Aqui há café e pão de queijo. São oito reais."></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Mitä sanot kaupassa?</h3>
    <p class="ohje">Kirjoita, mitä sanot, ja käännä viimeinen lause.</p>
    <div class="aukot">
      <p>Kysy myyjältä, paljonko juustopulla maksaa. <span class="aukko" data-oikea="Quanto custa o pão de queijo?|Quanto custa um pão de queijo?|Quanto é o pão de queijo?|Quanto é um pão de queijo?|Quanto custa esse pão de queijo?|Quanto é esse pão de queijo?|Quanto custa este pão de queijo?|Quanto é este pão de queijo?"></span></p>
      <p>Kassa kysyy: <span class="pt">Mais alguma coisa?</span> Vastaa: ei, siinä kaikki; maksan kortilla. <span class="aukko" data-oikea="Não, só isso. Eu pago com cartão.|Não, só isso. Eu vou pagar com cartão.|Não, só isso. Eu vou pagar no cartão.|Não, só isso. Eu vou pagar com o cartão.|Não, só isso. Vou pagar com cartão.|Não, só isso. Vou pagar no cartão.|Não, só isso. Vou pagar com o cartão.|Não, só isso, obrigado. Eu pago com cartão.|Não, só isso, obrigado. Eu pago no cartão.|Não, só isso, obrigado. Eu pago com o cartão.|Não, só isso, obrigado. Pago com cartão.|Não, só isso, obrigado. Pago no cartão.|Não, só isso, obrigado. Pago com o cartão.|Não, só isso, obrigado. Eu vou pagar com cartão.|Não, só isso, obrigado. Eu vou pagar no cartão.|Não, só isso, obrigado. Eu vou pagar com o cartão.|Não, só isso, obrigado. Vou pagar com cartão.|Não, só isso, obrigado. Vou pagar no cartão.|Não, só isso, obrigado. Vou pagar com o cartão.|Não, só isso, obrigada. Eu pago com cartão.|Não, só isso, obrigada. Eu pago no cartão.|Não, só isso, obrigada. Eu pago com o cartão.|Não, só isso, obrigada. Pago com cartão.|Não, só isso, obrigada. Pago no cartão.|Não, só isso, obrigada. Pago com o cartão.|Não, só isso, obrigada. Eu vou pagar com cartão.|Não, só isso, obrigada. Eu vou pagar no cartão.|Não, só isso, obrigada. Eu vou pagar com o cartão.|Não, só isso, obrigada. Vou pagar com cartão.|Não, só isso, obrigada. Vou pagar no cartão.|Não, só isso, obrigada. Vou pagar com o cartão.|Só isso. Eu vou pagar com cartão.|Só isso. Eu vou pagar no cartão.|Só isso. Eu vou pagar com o cartão.|Só isso. Vou pagar com cartão.|Só isso. Vou pagar no cartão.|Só isso. Vou pagar com o cartão.|Só isso, obrigado. Eu pago com cartão.|Só isso, obrigado. Eu pago no cartão.|Só isso, obrigado. Eu pago com o cartão.|Só isso, obrigado. Pago com cartão.|Só isso, obrigado. Pago no cartão.|Só isso, obrigado. Pago com o cartão.|Só isso, obrigado. Eu vou pagar com cartão.|Só isso, obrigado. Eu vou pagar no cartão.|Só isso, obrigado. Eu vou pagar com o cartão.|Só isso, obrigado. Vou pagar com cartão.|Só isso, obrigado. Vou pagar no cartão.|Só isso, obrigado. Vou pagar com o cartão.|Só isso, obrigada. Eu pago com cartão.|Só isso, obrigada. Eu pago no cartão.|Só isso, obrigada. Eu pago com o cartão.|Só isso, obrigada. Pago com cartão.|Só isso, obrigada. Pago no cartão.|Só isso, obrigada. Pago com o cartão.|Só isso, obrigada. Eu vou pagar com cartão.|Só isso, obrigada. Eu vou pagar no cartão.|Só isso, obrigada. Eu vou pagar com o cartão.|Só isso, obrigada. Vou pagar com cartão.|Só isso, obrigada. Vou pagar no cartão.|Só isso, obrigada. Vou pagar com o cartão.|Não, é só isso. Eu vou pagar com cartão.|Não, é só isso. Eu vou pagar no cartão.|Não, é só isso. Eu vou pagar com o cartão.|Não, é só isso. Vou pagar com cartão.|Não, é só isso. Vou pagar no cartão.|Não, é só isso. Vou pagar com o cartão.|Não, é só isso, obrigado. Eu pago com cartão.|Não, é só isso, obrigado. Eu pago no cartão.|Não, é só isso, obrigado. Eu pago com o cartão.|Não, é só isso, obrigado. Pago com cartão.|Não, é só isso, obrigado. Pago no cartão.|Não, é só isso, obrigado. Pago com o cartão.|Não, é só isso, obrigado. Eu vou pagar com cartão.|Não, é só isso, obrigado. Eu vou pagar no cartão.|Não, é só isso, obrigado. Eu vou pagar com o cartão.|Não, é só isso, obrigado. Vou pagar com cartão.|Não, é só isso, obrigado. Vou pagar no cartão.|Não, é só isso, obrigado. Vou pagar com o cartão.|Não, é só isso, obrigada. Eu pago com cartão.|Não, é só isso, obrigada. Eu pago no cartão.|Não, é só isso, obrigada. Eu pago com o cartão.|Não, é só isso, obrigada. Pago com cartão.|Não, é só isso, obrigada. Pago no cartão.|Não, é só isso, obrigada. Pago com o cartão.|Não, é só isso, obrigada. Eu vou pagar com cartão.|Não, é só isso, obrigada. Eu vou pagar no cartão.|Não, é só isso, obrigada. Eu vou pagar com o cartão.|Não, é só isso, obrigada. Vou pagar com cartão.|Não, é só isso, obrigada. Vou pagar no cartão.|Não, é só isso, obrigada. Vou pagar com o cartão.|É só isso. Eu vou pagar com cartão.|É só isso. Eu vou pagar no cartão.|É só isso. Eu vou pagar com o cartão.|É só isso. Vou pagar com cartão.|É só isso. Vou pagar no cartão.|É só isso. Vou pagar com o cartão.|É só isso, obrigado. Eu pago com cartão.|É só isso, obrigado. Eu pago no cartão.|É só isso, obrigado. Eu pago com o cartão.|É só isso, obrigado. Pago com cartão.|É só isso, obrigado. Pago no cartão.|É só isso, obrigado. Pago com o cartão.|É só isso, obrigado. Eu vou pagar com cartão.|É só isso, obrigado. Eu vou pagar no cartão.|É só isso, obrigado. Eu vou pagar com o cartão.|É só isso, obrigado. Vou pagar com cartão.|É só isso, obrigado. Vou pagar no cartão.|É só isso, obrigado. Vou pagar com o cartão.|É só isso, obrigada. Eu pago com cartão.|É só isso, obrigada. Eu pago no cartão.|É só isso, obrigada. Eu pago com o cartão.|É só isso, obrigada. Pago com cartão.|É só isso, obrigada. Pago no cartão.|É só isso, obrigada. Pago com o cartão.|É só isso, obrigada. Eu vou pagar com cartão.|É só isso, obrigada. Eu vou pagar no cartão.|É só isso, obrigada. Eu vou pagar com o cartão.|É só isso, obrigada. Vou pagar com cartão.|É só isso, obrigada. Vou pagar no cartão.|É só isso, obrigada. Vou pagar com o cartão.|Não, só isso. Eu pago no cartão.|Não, só isso. Eu pago com o cartão.|Não, só isso. Pago com cartão.|Não, só isso. Pago no cartão.|Não, só isso. Pago com o cartão.|Só isso. Eu pago com cartão.|Só isso. Eu pago no cartão.|Só isso. Eu pago com o cartão.|Só isso. Pago com cartão.|Só isso. Pago no cartão.|Só isso. Pago com o cartão.|Não, é só isso. Eu pago com cartão.|Não, é só isso. Eu pago no cartão.|Não, é só isso. Eu pago com o cartão.|Não, é só isso. Pago com cartão.|Não, é só isso. Pago no cartão.|Não, é só isso. Pago com o cartão.|É só isso. Eu pago com cartão.|É só isso. Eu pago no cartão.|É só isso. Eu pago com o cartão.|É só isso. Pago com cartão.|É só isso. Pago no cartão.|É só isso. Pago com o cartão.|Não, obrigado, só isso. Eu pago com cartão.|Não, obrigado, só isso. Eu pago no cartão.|Não, obrigado, só isso. Eu pago com o cartão.|Não, obrigado, só isso. Pago com cartão.|Não, obrigado, só isso. Pago no cartão.|Não, obrigado, só isso. Pago com o cartão.|Não, obrigado, só isso. Eu vou pagar com cartão.|Não, obrigado, só isso. Eu vou pagar no cartão.|Não, obrigado, só isso. Eu vou pagar com o cartão.|Não, obrigado, só isso. Vou pagar com cartão.|Não, obrigado, só isso. Vou pagar no cartão.|Não, obrigado, só isso. Vou pagar com o cartão.|Não, obrigada, só isso. Eu pago com cartão.|Não, obrigada, só isso. Eu pago no cartão.|Não, obrigada, só isso. Eu pago com o cartão.|Não, obrigada, só isso. Pago com cartão.|Não, obrigada, só isso. Pago no cartão.|Não, obrigada, só isso. Pago com o cartão.|Não, obrigada, só isso. Eu vou pagar com cartão.|Não, obrigada, só isso. Eu vou pagar no cartão.|Não, obrigada, só isso. Eu vou pagar com o cartão.|Não, obrigada, só isso. Vou pagar com cartão.|Não, obrigada, só isso. Vou pagar no cartão.|Não, obrigada, só isso. Vou pagar com o cartão.|Não, obrigado, é só isso. Eu pago com cartão.|Não, obrigado, é só isso. Eu pago no cartão.|Não, obrigado, é só isso. Eu pago com o cartão.|Não, obrigado, é só isso. Pago com cartão.|Não, obrigado, é só isso. Pago no cartão.|Não, obrigado, é só isso. Pago com o cartão.|Não, obrigado, é só isso. Eu vou pagar com cartão.|Não, obrigado, é só isso. Eu vou pagar no cartão.|Não, obrigado, é só isso. Eu vou pagar com o cartão.|Não, obrigado, é só isso. Vou pagar com cartão.|Não, obrigado, é só isso. Vou pagar no cartão.|Não, obrigado, é só isso. Vou pagar com o cartão.|Não, obrigada, é só isso. Eu pago com cartão.|Não, obrigada, é só isso. Eu pago no cartão.|Não, obrigada, é só isso. Eu pago com o cartão.|Não, obrigada, é só isso. Pago com cartão.|Não, obrigada, é só isso. Pago no cartão.|Não, obrigada, é só isso. Pago com o cartão.|Não, obrigada, é só isso. Eu vou pagar com cartão.|Não, obrigada, é só isso. Eu vou pagar no cartão.|Não, obrigada, é só isso. Eu vou pagar com o cartão.|Não, obrigada, é só isso. Vou pagar com cartão.|Não, obrigada, é só isso. Vou pagar no cartão.|Não, obrigada, é só isso. Vou pagar com o cartão."></span></p>
    </div>
    <div class="kaanna" data-oikea="Eu não tenho dinheiro, mas a Maia paga com cartão.|Eu não tenho dinheiro, mas a Maia paga no cartão.|Eu não tenho dinheiro, mas a Maia paga com o cartão.|Eu não tenho dinheiro, mas a Maia vai pagar com cartão.|Eu não tenho dinheiro, mas a Maia vai pagar no cartão.|Eu não tenho dinheiro, mas a Maia vai pagar com o cartão.|Não tenho dinheiro, mas a Maia paga com cartão.|Não tenho dinheiro, mas a Maia paga no cartão.|Não tenho dinheiro, mas a Maia paga com o cartão.|Não tenho dinheiro, mas a Maia vai pagar com cartão.|Não tenho dinheiro, mas a Maia vai pagar no cartão.|Não tenho dinheiro, mas a Maia vai pagar com o cartão."><p class="fi">Minulla ei ole käteistä, mutta Maia maksaa kortilla.</p><p class="s" data-fi="Minulla ei ole käteistä, mutta Maia maksaa kortilla.">Eu não tenho dinheiro, mas a Maia paga com cartão.</p></div>
  </div>
</section>

<!-- B4 Kortti 4: perhe, ter, omistus ja este / esse (l05, l01, l03) -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Kortti 4: Perhe ja kenen?</h2>
  <ul>
    <li>Ikä verbillä <span class="pt">ter</span>: <span class="pt">Tenho quarenta anos.</span> (<span class="pt">tenho, tem, temos, têm</span>)</li>
    <li>Omistussana omistettavan suvun mukaan: <span class="pt">a minha mãe, o meu irmão</span>. Hänen tulee sanan jälkeen: <span class="pt">o carro dele</span> (mies), <span class="pt">a casa dela</span> (nainen).</li>
    <li>Tämä: <span class="pt">este, esta</span> (puheessa myös <span class="pt">esse, essa</span>). Tuo: aina <span class="pt">esse, essa</span>.</li>
  </ul>
  <ul class="esim">
    <li class="s" data-fi="Tämä on Kouvonen, Jayn veli. Auto on hänen.">Este é o Kouvonen, o irmão do Jay. O carro é dele.</li>
  </ul>
  <p><span class="ryhma" data-hahmot="jay,purjo,kouvonen"></span></p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Perhe ja omistus</h3>
    <p class="ohje">Täydennä ja käännä. Sanapankista jää yli neljä sanaa; sulkeissa on vihje.</p>
    <div class="aukot" data-pankki="meu, minha, sua, dele, dela, nossa">
      <p><span class="pt">A dona Marta tem dois filhos. O Anderson é o filho</span> <span class="aukko" data-oikea="dela"></span>.</p>
      <p>Jay: <span class="pt">Dona Marta, esta é a</span> <span class="aukko" data-oikea="minha"></span> <span class="pt">mãe, a Purjo.</span> (minun)</p>
    </div>
    <div class="aukot">
      <p>– <span class="aukko" data-oikea="Esse"></span> <span class="pt">carro é do seu irmão? – É, sim.</span> (tuo)</p>
    </div>
    <div class="kaanna" data-oikea="O avô dela tem oitenta anos.|O avô dela tem 80 anos.|O avô dele tem oitenta anos.|O avô dele tem 80 anos.|O vô dela tem oitenta anos.|O vô dela tem 80 anos.|O vô dele tem oitenta anos.|O vô dele tem 80 anos."><p class="fi">Hänen isoisänsä on 80-vuotias.</p><p class="s" data-fi="Hänen isoisänsä on 80-vuotias.">O avô dela tem oitenta anos.</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>9. Sanelu</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Esta é a nossa família: o meu marido e os nossos filhos."></div>
  </div>
</section>

<!-- Asiakirja (G8): Maian lappu Jaylle → D -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Lue Maian lappu</h2>
  <p>Maia kirjoitti Jaylle lapun sunnuntaita varten. Lue lappu ja vastaa sitten kysymyksiin.</p>
  <div class="dokumentti ficha" lang="pt-BR">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Para o Jay</span></span><span class="ficha-otsikko"><span class="pt">domingo</span></span></div>
    <dl>
      <dt>1</dt><dd><span class="pt">Oi, dona Marta! Oi, seu Walker! Oi, Anderson!</span></dd>
      <dt>2</dt><dd><span class="pt">Eu sou o Jay. Sou finlandês, de Helsinque.</span></dd>
      <dt>3</dt><dd><span class="pt">A minha família: a minha mãe, a Purjo, e o meu irmão, o Kouvonen.</span></dd>
      <dt>4</dt><dd><span class="pt">Eu gosto de café e de pão de queijo.</span></dd>
      <dt>5</dt><dd><span class="pt">Não entendi? → Pode repetir? Mais devagar, por favor.</span></dd>
    </dl>
    <p class="ficha-huom"><span class="pt">”E tu?” NÃO! → ”E o senhor?”, ”E a senhora?”</span></p>
    <p class="ficha-huom"><span class="pt">”meu mãe” NÃO! → ”minha mãe”</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>10. Vastaa lapun perusteella</h3>
    <p class="ohje">Kirjoita koko lause. Puhuttele Walkeria ja Martaa kohteliaasti (<span class="pt">o senhor</span> tai <span class="pt">seu Walker</span>, <span class="pt">a senhora</span> tai <span class="pt">dona Marta</span>); se tarkistetaan.</p>
    <div class="aukot">
      <p>Esittele Jayn perhe: äitini on Purjo ja veljeni on Kouvonen. <span class="aukko" data-oikea="A minha mãe é a Purjo e o meu irmão é o Kouvonen.|A minha família: a minha mãe, a Purjo, e o meu irmão, o Kouvonen.|A minha família: a minha mãe, a Purjo, e meu irmão, o Kouvonen.|A minha família: minha mãe, a Purjo, e o meu irmão, o Kouvonen.|A minha família: minha mãe, a Purjo, e meu irmão, o Kouvonen.|Minha família: a minha mãe, a Purjo, e o meu irmão, o Kouvonen.|Minha família: a minha mãe, a Purjo, e meu irmão, o Kouvonen.|Minha família: minha mãe, a Purjo, e o meu irmão, o Kouvonen.|Minha família: minha mãe, a Purjo, e meu irmão, o Kouvonen.|Esta é a minha mãe, a Purjo, e este é meu irmão, o Kouvonen.|Esta é a minha mãe, a Purjo, e esse é o meu irmão, o Kouvonen.|Esta é a minha mãe, a Purjo, e esse é meu irmão, o Kouvonen.|Esta é minha mãe, a Purjo, e este é o meu irmão, o Kouvonen.|Esta é minha mãe, a Purjo, e este é meu irmão, o Kouvonen.|Esta é minha mãe, a Purjo, e esse é o meu irmão, o Kouvonen.|Esta é minha mãe, a Purjo, e esse é meu irmão, o Kouvonen.|Essa é a minha mãe, a Purjo, e este é o meu irmão, o Kouvonen.|Essa é a minha mãe, a Purjo, e este é meu irmão, o Kouvonen.|Essa é a minha mãe, a Purjo, e esse é meu irmão, o Kouvonen.|Essa é minha mãe, a Purjo, e este é o meu irmão, o Kouvonen.|Essa é minha mãe, a Purjo, e este é meu irmão, o Kouvonen.|Essa é minha mãe, a Purjo, e esse é o meu irmão, o Kouvonen.|Essa é minha mãe, a Purjo, e esse é meu irmão, o Kouvonen.|A minha mãe é a Purjo e meu irmão é o Kouvonen.|Minha mãe é a Purjo e o meu irmão é o Kouvonen.|Minha mãe é a Purjo e meu irmão é o Kouvonen.|A minha mãe se chama Purjo e o meu irmão se chama Kouvonen.|A minha mãe se chama Purjo e meu irmão se chama Kouvonen.|Minha mãe se chama Purjo e o meu irmão se chama Kouvonen.|Minha mãe se chama Purjo e meu irmão se chama Kouvonen.|Esta é a minha mãe, a Purjo, e este é o meu irmão, o Kouvonen.|Essa é a minha mãe, a Purjo, e esse é o meu irmão, o Kouvonen."></span></p>
      <p>Jay ei ymmärrä herra Walkeria. Pyydä häntä puhumaan hitaammin. <span class="aukko" data-kehys="tiukka" data-oikea="O senhor pode falar mais devagar, por favor?|Desculpa, o senhor pode falar mais devagar, por favor?|Desculpe, o senhor pode falar mais devagar, por favor?|Não entendi. O senhor pode falar mais devagar, por favor?|Desculpa, não entendi. O senhor pode falar mais devagar, por favor?|Desculpe, não entendi. O senhor pode falar mais devagar, por favor?|O senhor pode falar mais devagar?|Desculpa, o senhor pode falar mais devagar?|Desculpe, o senhor pode falar mais devagar?|Não entendi. O senhor pode falar mais devagar?|Desculpa, não entendi. O senhor pode falar mais devagar?|Desculpe, não entendi. O senhor pode falar mais devagar?|Por favor, o senhor pode falar mais devagar?|Desculpa, por favor, o senhor pode falar mais devagar?|Desculpe, por favor, o senhor pode falar mais devagar?|Não entendi. Por favor, o senhor pode falar mais devagar?|Desculpa, não entendi. Por favor, o senhor pode falar mais devagar?|Desculpe, não entendi. Por favor, o senhor pode falar mais devagar?|O senhor pode falar mais devagar, seu Walker?|Desculpa, o senhor pode falar mais devagar, seu Walker?|Desculpe, o senhor pode falar mais devagar, seu Walker?|Não entendi. O senhor pode falar mais devagar, seu Walker?|Desculpa, não entendi. O senhor pode falar mais devagar, seu Walker?|Desculpe, não entendi. O senhor pode falar mais devagar, seu Walker?|O senhor pode falar mais devagar, por favor, seu Walker?|Desculpa, o senhor pode falar mais devagar, por favor, seu Walker?|Desculpe, o senhor pode falar mais devagar, por favor, seu Walker?|Não entendi. O senhor pode falar mais devagar, por favor, seu Walker?|Desculpa, não entendi. O senhor pode falar mais devagar, por favor, seu Walker?|Desculpe, não entendi. O senhor pode falar mais devagar, por favor, seu Walker?|Seu Walker, o senhor pode falar mais devagar, por favor?|Desculpa, seu Walker, o senhor pode falar mais devagar, por favor?|Desculpe, seu Walker, o senhor pode falar mais devagar, por favor?|Não entendi. Seu Walker, o senhor pode falar mais devagar, por favor?|Desculpa, não entendi. Seu Walker, o senhor pode falar mais devagar, por favor?|Desculpe, não entendi. Seu Walker, o senhor pode falar mais devagar, por favor?|Seu Walker, o senhor pode falar mais devagar?|Desculpa, seu Walker, o senhor pode falar mais devagar?|Desculpe, seu Walker, o senhor pode falar mais devagar?|Não entendi. Seu Walker, o senhor pode falar mais devagar?|Desculpa, não entendi. Seu Walker, o senhor pode falar mais devagar?|Desculpe, não entendi. Seu Walker, o senhor pode falar mais devagar?|Seu Walker, pode falar mais devagar, por favor?|Desculpa, seu Walker, pode falar mais devagar, por favor?|Desculpe, seu Walker, pode falar mais devagar, por favor?|Não entendi. Seu Walker, pode falar mais devagar, por favor?|Desculpa, não entendi. Seu Walker, pode falar mais devagar, por favor?|Desculpe, não entendi. Seu Walker, pode falar mais devagar, por favor?|Seu Walker, pode falar mais devagar?|Desculpa, seu Walker, pode falar mais devagar?|Desculpe, seu Walker, pode falar mais devagar?|Não entendi. Seu Walker, pode falar mais devagar?|Desculpa, não entendi. Seu Walker, pode falar mais devagar?|Desculpe, não entendi. Seu Walker, pode falar mais devagar?|Pode falar mais devagar, seu Walker?|Desculpa, pode falar mais devagar, seu Walker?|Desculpe, pode falar mais devagar, seu Walker?|Não entendi. Pode falar mais devagar, seu Walker?|Desculpa, não entendi. Pode falar mais devagar, seu Walker?|Desculpe, não entendi. Pode falar mais devagar, seu Walker?|Pode falar mais devagar, por favor, seu Walker?|Desculpa, pode falar mais devagar, por favor, seu Walker?|Desculpe, pode falar mais devagar, por favor, seu Walker?|Não entendi. Pode falar mais devagar, por favor, seu Walker?|Desculpa, não entendi. Pode falar mais devagar, por favor, seu Walker?|Desculpe, não entendi. Pode falar mais devagar, por favor, seu Walker?|Seu Walker, por favor, o senhor pode falar mais devagar?|Desculpa, seu Walker, por favor, o senhor pode falar mais devagar?|Desculpe, seu Walker, por favor, o senhor pode falar mais devagar?|Não entendi. Seu Walker, por favor, o senhor pode falar mais devagar?|Desculpa, não entendi. Seu Walker, por favor, o senhor pode falar mais devagar?|Desculpe, não entendi. Seu Walker, por favor, o senhor pode falar mais devagar?|Seu Walker, por favor, pode falar mais devagar?|Desculpa, seu Walker, por favor, pode falar mais devagar?|Desculpe, seu Walker, por favor, pode falar mais devagar?|Não entendi. Seu Walker, por favor, pode falar mais devagar?|Desculpa, não entendi. Seu Walker, por favor, pode falar mais devagar?|Desculpe, não entendi. Seu Walker, por favor, pode falar mais devagar?" data-lahes="O senhor pode repetir mais devagar, por favor?|Desculpa, o senhor pode repetir mais devagar, por favor?|Desculpe, o senhor pode repetir mais devagar, por favor?|Não entendi. O senhor pode repetir mais devagar, por favor?|Desculpa, não entendi. O senhor pode repetir mais devagar, por favor?|Desculpe, não entendi. O senhor pode repetir mais devagar, por favor?|O senhor pode repetir mais devagar?|Desculpa, o senhor pode repetir mais devagar?|Desculpe, o senhor pode repetir mais devagar?|Não entendi. O senhor pode repetir mais devagar?|Desculpa, não entendi. O senhor pode repetir mais devagar?|Desculpe, não entendi. O senhor pode repetir mais devagar?|Por favor, o senhor pode repetir mais devagar?|Desculpa, por favor, o senhor pode repetir mais devagar?|Desculpe, por favor, o senhor pode repetir mais devagar?|Não entendi. Por favor, o senhor pode repetir mais devagar?|Desculpa, não entendi. Por favor, o senhor pode repetir mais devagar?|Desculpe, não entendi. Por favor, o senhor pode repetir mais devagar?|O senhor pode repetir mais devagar, seu Walker?|Desculpa, o senhor pode repetir mais devagar, seu Walker?|Desculpe, o senhor pode repetir mais devagar, seu Walker?|Não entendi. O senhor pode repetir mais devagar, seu Walker?|Desculpa, não entendi. O senhor pode repetir mais devagar, seu Walker?|Desculpe, não entendi. O senhor pode repetir mais devagar, seu Walker?|O senhor pode repetir mais devagar, por favor, seu Walker?|Desculpa, o senhor pode repetir mais devagar, por favor, seu Walker?|Desculpe, o senhor pode repetir mais devagar, por favor, seu Walker?|Não entendi. O senhor pode repetir mais devagar, por favor, seu Walker?|Desculpa, não entendi. O senhor pode repetir mais devagar, por favor, seu Walker?|Desculpe, não entendi. O senhor pode repetir mais devagar, por favor, seu Walker?|Seu Walker, o senhor pode repetir mais devagar, por favor?|Desculpa, seu Walker, o senhor pode repetir mais devagar, por favor?|Desculpe, seu Walker, o senhor pode repetir mais devagar, por favor?|Não entendi. Seu Walker, o senhor pode repetir mais devagar, por favor?|Desculpa, não entendi. Seu Walker, o senhor pode repetir mais devagar, por favor?|Desculpe, não entendi. Seu Walker, o senhor pode repetir mais devagar, por favor?|Seu Walker, o senhor pode repetir mais devagar?|Desculpa, seu Walker, o senhor pode repetir mais devagar?|Desculpe, seu Walker, o senhor pode repetir mais devagar?|Não entendi. Seu Walker, o senhor pode repetir mais devagar?|Desculpa, não entendi. Seu Walker, o senhor pode repetir mais devagar?|Desculpe, não entendi. Seu Walker, o senhor pode repetir mais devagar?|Seu Walker, pode repetir mais devagar, por favor?|Desculpa, seu Walker, pode repetir mais devagar, por favor?|Desculpe, seu Walker, pode repetir mais devagar, por favor?|Não entendi. Seu Walker, pode repetir mais devagar, por favor?|Desculpa, não entendi. Seu Walker, pode repetir mais devagar, por favor?|Desculpe, não entendi. Seu Walker, pode repetir mais devagar, por favor?|Seu Walker, pode repetir mais devagar?|Desculpa, seu Walker, pode repetir mais devagar?|Desculpe, seu Walker, pode repetir mais devagar?|Não entendi. Seu Walker, pode repetir mais devagar?|Desculpa, não entendi. Seu Walker, pode repetir mais devagar?|Desculpe, não entendi. Seu Walker, pode repetir mais devagar?|Pode repetir mais devagar, seu Walker?|Desculpa, pode repetir mais devagar, seu Walker?|Desculpe, pode repetir mais devagar, seu Walker?|Não entendi. Pode repetir mais devagar, seu Walker?|Desculpa, não entendi. Pode repetir mais devagar, seu Walker?|Desculpe, não entendi. Pode repetir mais devagar, seu Walker?|Pode repetir mais devagar, por favor, seu Walker?|Desculpa, pode repetir mais devagar, por favor, seu Walker?|Desculpe, pode repetir mais devagar, por favor, seu Walker?|Não entendi. Pode repetir mais devagar, por favor, seu Walker?|Desculpa, não entendi. Pode repetir mais devagar, por favor, seu Walker?|Desculpe, não entendi. Pode repetir mais devagar, por favor, seu Walker?|Seu Walker, por favor, o senhor pode repetir mais devagar?|Desculpa, seu Walker, por favor, o senhor pode repetir mais devagar?|Desculpe, seu Walker, por favor, o senhor pode repetir mais devagar?|Não entendi. Seu Walker, por favor, o senhor pode repetir mais devagar?|Desculpa, não entendi. Seu Walker, por favor, o senhor pode repetir mais devagar?|Desculpe, não entendi. Seu Walker, por favor, o senhor pode repetir mais devagar?|Seu Walker, por favor, pode repetir mais devagar?|Desculpa, seu Walker, por favor, pode repetir mais devagar?|Desculpe, seu Walker, por favor, pode repetir mais devagar?|Não entendi. Seu Walker, por favor, pode repetir mais devagar?|Desculpa, não entendi. Seu Walker, por favor, pode repetir mais devagar?|Desculpe, não entendi. Seu Walker, por favor, pode repetir mais devagar?|Seu Walker, pode repetir, por favor? Mais devagar.|Desculpa, seu Walker, pode repetir, por favor? Mais devagar.|Desculpe, seu Walker, pode repetir, por favor? Mais devagar.|Não entendi. Seu Walker, pode repetir, por favor? Mais devagar.|Desculpa, não entendi. Seu Walker, pode repetir, por favor? Mais devagar.|Desculpe, não entendi. Seu Walker, pode repetir, por favor? Mais devagar." data-kohde="falar mais devagar"></span></p>
      <p>Lapun mukaan Jay ei sano <span class="pt">tu</span>. Kysy rouva Martalta, voiko hän hyvin. <span class="aukko" data-kehys="tiukka" data-oikea="A senhora está bem?|Como a senhora está?|Como a senhora tá?|Dona Marta, como a senhora está?|Dona Marta, como a senhora tá?|Oi, dona Marta! Como a senhora está?|Oi, dona Marta! Como a senhora tá?|Bom dia, dona Marta! A senhora está bem?|Bom dia, dona Marta! A senhora tá bem?|Bom dia, dona Marta! Tudo bem com a senhora?|Bom dia, dona Marta! E a senhora, tudo bem?|Bom dia, dona Marta! Como a senhora está?|Bom dia, dona Marta! Como a senhora tá?|Boa tarde, dona Marta! A senhora está bem?|Boa tarde, dona Marta! A senhora tá bem?|Boa tarde, dona Marta! Tudo bem com a senhora?|Boa tarde, dona Marta! E a senhora, tudo bem?|Boa tarde, dona Marta! Como a senhora está?|Boa tarde, dona Marta! Como a senhora tá?|Boa noite, dona Marta! A senhora está bem?|Boa noite, dona Marta! A senhora tá bem?|Boa noite, dona Marta! Tudo bem com a senhora?|Boa noite, dona Marta! E a senhora, tudo bem?|Boa noite, dona Marta! Como a senhora está?|Boa noite, dona Marta! Como a senhora tá?|Como a senhora está, dona Marta?|Como a senhora tá, dona Marta?|A senhora tá bem?|Tudo bem com a senhora?|E a senhora, tudo bem?|Dona Marta, a senhora está bem?|Dona Marta, a senhora tá bem?|Dona Marta, tudo bem com a senhora?|Dona Marta, e a senhora, tudo bem?|Oi, dona Marta! A senhora está bem?|Oi, dona Marta! A senhora tá bem?|Oi, dona Marta! Tudo bem com a senhora?|Oi, dona Marta! E a senhora, tudo bem?|A senhora está bem, dona Marta?|A senhora tá bem, dona Marta?|Tudo bem com a senhora, dona Marta?|Como está a senhora?|Dona Marta, como está a senhora?|Como está a senhora, dona Marta?|Oi, dona Marta! Como está a senhora?|Bom dia, dona Marta! Como está a senhora?|Boa tarde, dona Marta! Como está a senhora?|Boa noite, dona Marta! Como está a senhora?|Dona Marta, tudo bem?|Tudo bem, dona Marta?|Oi, dona Marta! Tudo bem?|Oi, tudo bem, dona Marta?|Bom dia, dona Marta! Tudo bem?|Boa tarde, dona Marta! Tudo bem?|Boa noite, dona Marta! Tudo bem?"></span></p>
    </div>
  </div>
</section>

<!-- B5 Kortti 5: Minasin puhetta (l01–l05) -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Kortti 5: Minasin puhetta</h2>
  <p>Maian perhe puhuu Minasin tapaan: <span class="pt">uai</span> (no!, häh?), <span class="pt">cê</span> (= <span class="pt">você</span>), <span class="pt">tô bão</span> ja <span class="pt">tá bão</span> (voin hyvin; selvä), <span class="pt">nó!</span> (voi että!), <span class="pt">trem</span> (juttu, kapine), <span class="pt">sô</span> (kuule; yleensä miehelle), <span class="pt">demais da conta</span> (tosi, älyttömän) ja <span class="pt">valeu</span> (kiitti). Sinun ei tarvitse puhua näin. Riittää, että tunnistat sanat ja osaat kirjoittaa ne.</p>
  <ul class="esim">
    <li class="s" data-fi="Voi että, mikä kallis kapine!">Nó, que trem caro!</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>11. Tunnista ja kirjoita</h3>
    <p class="ohje">Tunnista Minasin sana ja kirjoita se. Sanapankista jää yli kolme sanaa; viimeiseen aukkoon tulee kolme sanaa ilman pankkia.</p>
    <div class="aukot" data-pankki="uai, sô, nó, trem, bão, valeu">
      <p>– <span class="pt">Cê tá bem?</span> – <span class="pt">Tô</span> <span class="aukko" data-oikea="bão"></span>!</p>
      <p><span class="pt">Uai,</span> <span class="aukko" data-oikea="sô"></span><span class="pt">! Esse</span> <span class="aukko" data-oikea="trem"></span> <span class="pt">é seu?</span></p>
    </div>
    <div class="aukot">
      <p><span class="pt">O pão de queijo da dona Marta é bão</span> <span class="aukko" data-oikea="demais da conta"></span>!</p>
    </div>
  </div>
</section>

<!-- Loppukoe: tavallinen tehtävälohko, kaikki viisi jaksoa sekaisin (G12: ei pisteitä eikä ajastinta) -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Loppukoe</h2>
  <p>Viimeinen harjoitus ennen sunnuntaita. Tehtävät sekoittavat kaikki viisi jaksoa, ja vastaukset ovat kokonaisia lauseita.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>12. Käännä ja vastaa</h3>
    <p class="ohje">Käännä lauseet. Keskimmäisessä kohdassa Maia esittää perhettään ja kysyy: vastaa Jayn puolesta kokonaisella lauseella.</p>
    <div class="kaanna" data-oikea="Eu queria mais um café e uma água sem gás.|Eu queria mais um café e água sem gás.|Eu queria mais um cafezinho e uma água sem gás.|Eu queria mais um cafezinho e água sem gás.|Queria mais um café e uma água sem gás.|Queria mais um café e água sem gás.|Queria mais um cafezinho e uma água sem gás.|Queria mais um cafezinho e água sem gás.|Eu quero mais um café e uma água sem gás.|Eu quero mais um café e água sem gás.|Eu quero mais um cafezinho e uma água sem gás.|Eu quero mais um cafezinho e água sem gás.|Quero mais um café e uma água sem gás.|Quero mais um café e água sem gás.|Quero mais um cafezinho e uma água sem gás.|Quero mais um cafezinho e água sem gás.|Mais um café e uma água sem gás, por favor.|Mais um café e água sem gás, por favor.|Mais um cafezinho e uma água sem gás, por favor.|Mais um cafezinho e água sem gás, por favor."><p class="fi">Haluaisin vielä yhden kahvin ja vettä ilman kuplia.</p><p class="s" data-fi="Haluaisin vielä yhden kahvin ja vettä ilman kuplia.">Eu queria mais um café e uma água sem gás.</p></div>
    <div class="aukot">
      <p><span class="pt">Você tem namorada, Jay?</span> (Vastaa: kyllä, Maia on tyttöystäväni.) <span class="aukko" data-oikea="Tenho, sim. A Maia é a minha namorada.|Tenho, sim. A Maia é minha namorada.|Tenho, sim. A minha namorada é a Maia.|Tenho, sim. Minha namorada é a Maia.|Sim. A Maia é a minha namorada.|Sim. A Maia é minha namorada.|Sim. A minha namorada é a Maia.|Sim. Minha namorada é a Maia.|Tenho. A Maia é a minha namorada.|Tenho. A Maia é minha namorada.|Tenho. A minha namorada é a Maia.|Tenho. Minha namorada é a Maia.|Sim, tenho. A Maia é a minha namorada.|Sim, tenho. A Maia é minha namorada.|Sim, tenho. A minha namorada é a Maia.|Sim, tenho. Minha namorada é a Maia.|Eu tenho. A Maia é a minha namorada.|Eu tenho. A Maia é minha namorada.|Eu tenho. A minha namorada é a Maia.|Eu tenho. Minha namorada é a Maia.|Sim, eu tenho. A Maia é a minha namorada.|Sim, eu tenho. A Maia é minha namorada.|Sim, eu tenho. A minha namorada é a Maia.|Sim, eu tenho. Minha namorada é a Maia."></span></p>
    </div>
    <div class="kaanna" data-oikea="Amanhã a gente vai ao mercado comprar presentes.|Amanhã a gente vai ao mercado pra comprar presentes.|Amanhã a gente vai ao mercado para comprar presentes.|Amanhã a gente vai no mercado comprar presentes.|Amanhã a gente vai no mercado pra comprar presentes.|Amanhã a gente vai no mercado para comprar presentes.|Amanhã a gente vai pro mercado comprar presentes.|Amanhã a gente vai pro mercado pra comprar presentes.|Amanhã a gente vai pro mercado para comprar presentes.|Amanhã a gente vai para o mercado comprar presentes.|Amanhã a gente vai para o mercado pra comprar presentes.|Amanhã a gente vai para o mercado para comprar presentes.|Amanhã nós vamos ao mercado comprar presentes.|Amanhã nós vamos ao mercado pra comprar presentes.|Amanhã nós vamos ao mercado para comprar presentes.|Amanhã nós vamos no mercado comprar presentes.|Amanhã nós vamos no mercado pra comprar presentes.|Amanhã nós vamos no mercado para comprar presentes.|Amanhã nós vamos pro mercado comprar presentes.|Amanhã nós vamos pro mercado pra comprar presentes.|Amanhã nós vamos pro mercado para comprar presentes.|Amanhã nós vamos para o mercado comprar presentes.|Amanhã nós vamos para o mercado pra comprar presentes.|Amanhã nós vamos para o mercado para comprar presentes.|Amanhã vamos ao mercado comprar presentes.|Amanhã vamos ao mercado pra comprar presentes.|Amanhã vamos ao mercado para comprar presentes.|Amanhã vamos no mercado comprar presentes.|Amanhã vamos no mercado pra comprar presentes.|Amanhã vamos no mercado para comprar presentes.|Amanhã vamos pro mercado comprar presentes.|Amanhã vamos pro mercado pra comprar presentes.|Amanhã vamos pro mercado para comprar presentes.|Amanhã vamos para o mercado comprar presentes.|Amanhã vamos para o mercado pra comprar presentes.|Amanhã vamos para o mercado para comprar presentes.|Amanhã a gente vai comprar presentes no mercado.|Amanhã nós vamos comprar presentes no mercado.|Amanhã vamos comprar presentes no mercado.|A gente vai ao mercado amanhã comprar presentes.|A gente vai ao mercado amanhã pra comprar presentes.|A gente vai ao mercado amanhã para comprar presentes.|A gente vai no mercado amanhã comprar presentes.|A gente vai no mercado amanhã pra comprar presentes.|A gente vai no mercado amanhã para comprar presentes.|A gente vai pro mercado amanhã comprar presentes.|A gente vai pro mercado amanhã pra comprar presentes.|A gente vai pro mercado amanhã para comprar presentes.|A gente vai para o mercado amanhã comprar presentes.|A gente vai para o mercado amanhã pra comprar presentes.|A gente vai para o mercado amanhã para comprar presentes.|Nós vamos ao mercado amanhã comprar presentes.|Nós vamos ao mercado amanhã pra comprar presentes.|Nós vamos ao mercado amanhã para comprar presentes.|Nós vamos no mercado amanhã comprar presentes.|Nós vamos no mercado amanhã pra comprar presentes.|Nós vamos no mercado amanhã para comprar presentes.|Nós vamos pro mercado amanhã comprar presentes.|Nós vamos pro mercado amanhã pra comprar presentes.|Nós vamos pro mercado amanhã para comprar presentes.|Nós vamos para o mercado amanhã comprar presentes.|Nós vamos para o mercado amanhã pra comprar presentes.|Nós vamos para o mercado amanhã para comprar presentes.|Vamos ao mercado amanhã comprar presentes.|Vamos ao mercado amanhã pra comprar presentes.|Vamos ao mercado amanhã para comprar presentes.|Vamos no mercado amanhã comprar presentes.|Vamos no mercado amanhã pra comprar presentes.|Vamos no mercado amanhã para comprar presentes.|Vamos pro mercado amanhã comprar presentes.|Vamos pro mercado amanhã pra comprar presentes.|Vamos pro mercado amanhã para comprar presentes.|Vamos para o mercado amanhã comprar presentes.|Vamos para o mercado amanhã pra comprar presentes.|Vamos para o mercado amanhã para comprar presentes.|A gente vai comprar presentes no mercado amanhã.|Nós vamos comprar presentes no mercado amanhã.|Vamos comprar presentes no mercado amanhã."><p class="fi">Huomenna menemme kauppaan ostamaan lahjoja.</p><p class="s" data-fi="Huomenna menemme kauppaan ostamaan lahjoja.">Amanhã a gente vai ao mercado comprar presentes.</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>13. Sanelu</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lauseet.</p>
    <div class="sanelu" data-puhu="Boa tarde! Tem banheiro aqui? – Tem, sim, ao lado da farmácia."></div>
    <div class="sanelu" data-puhu="A Maia fala português com a mãe dela."></div>
  </div>
</section>

<!-- Puhu (ei arvioitu) -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen. Avaa Jayn malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Tudo bem? Como você está hoje?</span></summary>
      <p class="s" data-h="jay" data-fi="Voin hyvin, kiitos. Entä sinä?">Tô bem, obrigado. E você?</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você gosta de café?</span></summary>
      <p class="s" data-h="jay" data-fi="Pidän kyllä. Pidän kahvista paljon.">Gosto, sim. Gosto muito de café.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Aonde você vai amanhã?</span></summary>
      <p class="s" data-h="jay" data-fi="Huomenna menen kauppaan.">Amanhã eu vou ao mercado.</p>
    </details>
  </div>
</section>

<section class="osio" data-ei-sivulle data-paikka="sornainen-vaasanaukio">
  <h2>Harjoitukset</h2>

  <div class="kotitehtava" data-id="k01">
    <h3>Kotitehtävä</h3>
    <p>Kirjoita viisi lausetta Maian vanhemmille, rouva Martalle ja herra Walkerille: tervehdi heitä kohteliaasti, kerro, kuka olet ja mistä olet, kerro perheestäsi (<span class="pt">ter</span>, omistussanat) ja yksi asia, josta pidät (<span class="pt">gostar de</span>). Sano viesti ääneen.</p>
    <details class="malli"><summary>Mallivastaus (Jay)</summary>
      <p class="s" data-h="jay" data-fi="Hyvää päivää, rouva Marta ja herra Walker!">Boa tarde, dona Marta e seu Walker!</p>
      <p class="s" data-h="jay" data-fi="Minä olen Jay. Olen suomalainen, Helsingistä.">Eu sou o Jay. Sou finlandês, de Helsinque.</p>
      <p class="s" data-h="jay" data-fi="Minulla on äiti, Purjo, ja veli, Kouvonen.">Eu tenho uma mãe, a Purjo, e um irmão, o Kouvonen.</p>
    </details>
  </div>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="k01">
      <li>Jakso 1: Osaan esittäytyä, käyttää verbiä <span class="pt">ser</span> ja puhutella kohteliaasti.</li>
      <li>Jakso 2: Osaan kertoa kuulumiseni ja sanoa, missä olen ja minne menen (<span class="pt">estar</span>, <span class="pt">ir</span>); osaan viikonpäivät.</li>
      <li>Jakso 3: Osaan asioida kaupassa (<span class="pt">tem</span>, <span class="pt">há</span>, artikkelit) ja kysyä hintaa.</li>
      <li>Jakso 4: Osaan tilata, taivuttaa säännöllisiä verbejä ja kertoa, mitä aion tehdä (<span class="pt">ir</span> + perusmuoto).</li>
      <li>Jakso 5: Osaan kertoa perheestäni (<span class="pt">ter</span>, omistussanat, <span class="pt">este</span> ja <span class="pt">esse</span>).</li>
    </ul>
  </div>
</section>
`
});
