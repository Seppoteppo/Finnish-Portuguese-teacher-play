/* Jakso 10: Kouvonen ajaa lentokentälle, lento Belo Horizonteen. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet (aa = suomalaisin kirjaimin, ipa = kansainvälinen) noudattavat Belo Horizonten ääntämystä.
   Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l10, ja sen sitova ”Tottakain arvio l10”; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l10): opetuslohkot O1–O10, kunkin perässä tehtävä T1–T8 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogin 22 äänitettyä repliikkiä ennallaan (XTTS); kaksi uutta repliikkiä (Jay mies0,
   Walker mies1) kertojan ”Lá fora faz calor…” -repliikin jälkeen. Lähtötaulun komponentti ja kuulutukset ennallaan. */
Kurssi.lisaa({
  id: 'l10',
  lyhyt: '10',
  jakso: 'Jakso 10',
  otsikko: 'Matkustaminen ja kellonajat: kysymyssanat',
  lahde: 'Aihe: kellonajat, lentokenttä, kentältä keskustaan · Kielioppi: vir, trazer, pôr; quem, por que, porque, quando; de + kulkuneuvo · Ääntäminen: q, x, z',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, pelkää veljensä ajotapaa' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä' }
  },

  aiheet: ['liike', 'aika', 'paikka', 'kysymys'],
  uudistettu: true,

  /* Jäädytetyt 24 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l10). Avain = rivin pääsana: minuto = rivi ”minuto; só um
     minutinho”, embarque = rivi ”embarque / desembarque”. Rivin muut muodot ovat sanat-kentässä. */
  sanasto: [
    'vir', 'trazer', 'pôr', 'quem', 'por que', 'porque', 'quando', 'hora', 'e meia', 'meio-dia', 'minuto', 'voo',
    'passaporte', 'mala', 'aeroporto', 'atrasado', 'ônibus', 'pegar', 'a pé', 'chegar', 'parar', 'centro', 'passagem',
    'embarque'
  ],

  sanat: {
    // jakson uudet sanat (uudistus 14.12.2026; aiemmin määritellyt avaimet ovat aiemmilla oppitunneilla)
    'vir': { fi: 'tulla (tänne, puhujan luo)', aa: 'VIH', ipa: '[vih]', sl: 'verbi, perusmuoto', huom: 'epäsäännöllinen: eu {venho}, você {vem}, eles {vêm}; espanjaksi venir' },
    'trazer': { fi: 'tuoda (tänne, puhujan luo)', aa: 'tra-ZEH', ipa: '[tɾaˈzeh]', sl: 'verbi, perusmuoto', huom: 'epäsäännöllinen: eu {trago}, você {traz}, eles {trazem}; espanjaksi traer' },
    'pôr': { fi: 'panna, laittaa', aa: 'POH', ipa: '[poh]', sl: 'verbi, perusmuoto', huom: 'epäsäännöllinen: eu {ponho}, você {põe}, eles {põem}. Hattu erottaa sen sanasta {por}. Puheessa myös {colocar}' },
    'colocar': { fi: 'panna, laittaa', aa: 'ko-lo-KAH', ipa: '[koloˈkah]', sl: 'verbi, perusmuoto', huom: 'säännöllinen -ar-verbi; puheessa usein verbin {pôr} sijaan' },
    'minuto': { fi: 'minuutti', aa: 'mi-NU-tu', ipa: '[miˈnutu]', sl: 'substantiivi, maskuliini', huom: 'monikko {minutos}; hetkinen = {só um minutinho}' },
    'minutinho': { fi: 'minuutti, hetki (pienennysmuoto)', aa: 'mi-nu-TSI-nju', ipa: '[minuˈtʃiɲu]', sl: 'substantiivi, maskuliini', huom: 'pienennysmuoto, perusmuoto {minuto}; Minasin puheessa {minutim}' },
    'minutinhos': { fi: 'minuutit (pienennysmuoto)', aa: 'mi-nu-TSI-njus', ipa: '[minuˈtʃiɲus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {minutinho}, perusmuoto {minuto}' },
    'só um minutinho': { fi: 'hetkinen!', aa: 'SO ũ mi-nu-TSI-nju', ipa: '[ˈsɔ ũ minuˈtʃiɲu]', sl: 'ilmaus', huom: 'kirjaimellisesti ”vain yksi minuutti”; Minasissa puhekieltä: só um {minutim}' },
    'minutim': { fi: 'minuutti, hetki (= {minutinho})', aa: 'mi-nu-TSĨ', ipa: '[minuˈtʃĩ]', sl: 'substantiivi, maskuliini, puhekieli', huom: 'Minas: puhekieltä, = minutinho. Só um minutim! = Hetkinen! Sanan perusmuoto {minuto}' },
    'pegar': { fi: 'ottaa (kulkuneuvo), napata', aa: 'pe-GAH', ipa: '[peˈɡah]', sl: 'verbi, perusmuoto', huom: 'ANSA! Espanjan pegar = lyödä, liimata. Portugaliksi pegar o ônibus = ottaa bussi; eu {pego}' },
    'chegando': { fi: 'saapumassa, tulossa', aa: 'she-GÃ-du', ipa: '[ʃeˈɡɐ̃du]', sl: 'verbi {chegar}', huom: 'Tô chegando! = olen kohta perillä' },
    'parar': { fi: 'pysähtyä; pysäyttää', aa: 'pa-RAH', ipa: '[paˈɾah]', sl: 'verbi, perusmuoto', huom: 'säännöllinen -ar-verbi: o ônibus para, os ônibus {param}. Kuskille: Para aqui, por favor! tai Pode parar aqui?' },
    'param': { fi: '(he) pysähtyvät', aa: 'PA-rãu', ipa: '[ˈpaɾɐ̃w]', sl: 'verbi {parar}' },
    'centro': { fi: 'keskusta', aa: 'SẼ-tru', ipa: '[ˈsẽtɾu]', sl: 'substantiivi, maskuliini', huom: 'pro centro = keskustaan; no centro = keskustassa' },
    'desembarque': { fi: 'saapuvat (kyltti); koneesta poistuminen', aa: 'de-zẽ-BAH-ki', ipa: '[dezẽˈbahki]', sl: 'substantiivi, maskuliini', huom: 'vastakohta {embarque}; perhe odottaa saapuvien aulassa' },
    // kuplat: dialogi, lähtötaulu ja esimerkit (ei opeteta)
    'ai': { fi: 'voi! (huokaus)', aa: 'AI', ipa: '[aj]', sl: 'huudahdus', huom: 'Ai, ai, ai! = voi voi voi' },
    'assim': { fi: 'näin, noin; tällä tavalla', aa: 'a-SĨ', ipa: '[aˈsĩ]', sl: 'adverbi', huom: 'Por que ele dirige assim? = Miksi hän ajaa noin?' },
    'avião': { fi: 'lentokone', aa: 'a-vi-ÃU', ipa: '[aviˈɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'de avião = lentokoneella' },
    'já': { fi: 'jo; heti', aa: 'ZHA', ipa: '[ʒa]', sl: 'adverbi' },
    'menos': { fi: 'vähemmän', aa: 'ME-nus', ipa: '[ˈmenus]', sl: 'adverbi' },
    'a menos': { fi: 'vähemmän', aa: 'a ME-nus', ipa: '[a ˈmenus]', sl: 'ilmaus', huom: 'cinco horas a menos = viisi tuntia vähemmän (kello on täällä jäljessä)' },
    'lá fora': { fi: 'ulkona, tuolla ulkona', aa: 'LA FO-ra', ipa: '[ˈla ˈfɔɾɐ]', sl: 'ilmaus', huom: '{lá} = tuolla + {fora} = ulkona' },
    'horário': { fi: 'aikataulu; aukioloaika', aa: 'o-RA-riu', ipa: '[oˈɾaɾju]', sl: 'substantiivi, maskuliini' },
    'no horário': { fi: 'ajallaan, aikataulussa', aa: 'nu o-RA-riu', ipa: '[nu oˈɾaɾju]', sl: 'ilmaus', huom: '{horário} = aikataulu' },
    'uber': { fi: 'Uber (kyytisovellus)', aa: 'U-beh', ipa: '[ˈubeh]', sl: 'nimi', huom: 'BH:ssa kyyti tilataan usein sovelluksella: pegar um Uber' },
    'anúncio': { fi: 'kuulutus; ilmoitus', aa: 'a-NŨ-siu', ipa: '[aˈnũsju]', sl: 'substantiivi, maskuliini' },
    'destino': { fi: 'määränpää', aa: 'des-TSI-nu', ipa: '[desˈtʃinu]', sl: 'substantiivi, maskuliini' },
    'partidas': { fi: 'lähtevät (lennot)', aa: 'pah-TSI-das', ipa: '[pahˈtʃidɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'saapuvat = chegadas' },
    'portão': { fi: 'portti (lentokentällä)', aa: 'poh-TÃU', ipa: '[pohˈtɐ̃w]', sl: 'substantiivi, maskuliini' },
    'cancelado': { fi: 'peruttu', aa: 'kã-se-LA-du', ipa: '[kɐ̃seˈladu]', sl: 'adjektiivi' },
    'última chamada': { fi: 'viimeinen kutsu', aa: 'UU-tsi-ma sha-MA-da', ipa: '[ˈuwtʃimɐ ʃaˈmadɐ]', sl: 'ilmaus' },
    'atenção': { fi: 'huomio!', aa: 'a-tẽ-SÃU', ipa: '[atẽˈsɐ̃w]', sl: 'substantiivi, feminiini' },
  // <SANAT>
    // paikat ja nimet
    'confins': { fi: 'Confins (Belo Horizonten lentoasema ja kunta)', aa: 'kõ-FĨS', ipa: '[kõˈfĩs]', sl: 'paikan nimi', huom: 'virallisesti Aeroporto Internacional Tancredo Neves' },
    'tancredo': { fi: 'Tancredo (etunimi)', aa: 'tã-KRE-du', ipa: '[tɐ̃ˈkɾedu]', sl: 'etunimi' },
    'neves': { fi: 'Neves (sukunimi)', aa: 'NE-vis', ipa: '[ˈnɛvis]', sl: 'sukunimi' },
    'carlos': { fi: 'Carlos (etunimi)', aa: 'KAH-lus', ipa: '[ˈkahlus]', sl: 'etunimi' },
    'drummond': { fi: 'Drummond (sukunimi)', aa: 'dru-MÕ-di', ipa: '[dɾuˈmõdʒi]', sl: 'sukunimi' },
    'andrade': { fi: 'Andrade (sukunimi)', aa: 'ã-DRA-di', ipa: '[ɐ̃ˈdɾadʒi]', sl: 'sukunimi' },
    'internacional': { fi: 'kansainvälinen', aa: 'ĩ-teh-na-sio-NAU', ipa: '[ĩtehnasjoˈnaw]', sl: 'adjektiivi' },
    'lisboa': { fi: 'Lissabon', aa: 'liz-BO-a', ipa: '[lizˈboɐ]', sl: 'paikan nimi', huom: 'Portugalin pääkaupunki' },
    'londres': { fi: 'Lontoo', aa: 'LÕ-dris', ipa: '[ˈlõdɾis]', sl: 'paikan nimi' },
    'estocolmo': { fi: 'Tukholma', aa: 'es-to-KOU-mu', ipa: '[estoˈkowmu]', sl: 'paikan nimi' },
    // lentokenttä
    'aeroporto': { fi: 'lentokenttä', aa: 'a-e-ro-POH-tu', ipa: '[aeɾoˈpohtu]', sl: 'substantiivi, maskuliini' },
    'voo': { fi: 'lento', aa: 'VOU', ipa: '[vow]', sl: 'substantiivi, maskuliini' },
    'passagem': { fi: 'lippu (matka)', aa: 'pa-SA-zhẽi', ipa: '[paˈsaʒẽj]', sl: 'substantiivi, feminiini', huom: 'lentolippu ja bussilippu; espanjaksi pasaje, billete' },
    'passagens': { fi: 'liput (matka)', aa: 'pa-SA-zhẽis', ipa: '[paˈsaʒẽjs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö {passagem}' },
    'passaporte': { fi: 'passi', aa: 'pa-sa-POH-tsi', ipa: '[pasaˈpɔhtʃi]', sl: 'substantiivi, maskuliini' },
    'passaportes': { fi: 'passit', aa: 'pa-sa-POH-tsis', ipa: '[pasaˈpɔhtʃis]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {passaporte}' },
    'bagagem': { fi: 'matkatavarat', aa: 'ba-GA-zhẽi', ipa: '[baˈɡaʒẽj]', sl: 'substantiivi, feminiini' },
    'escala': { fi: 'välilasku', aa: 'es-KA-la', ipa: '[esˈkalɐ]', sl: 'substantiivi, feminiini' },
    'chegada': { fi: 'saapuminen, saapuvat', aa: 'she-GA-da', ipa: '[ʃeˈɡadɐ]', sl: 'substantiivi, feminiini', huom: 'verbi {chegar}' },
    'partida': { fi: 'lähtö, lähtevät', aa: 'pah-TSI-da', ipa: '[pahˈtʃidɐ]', sl: 'substantiivi, feminiini' },
    'atrasado': { fi: 'myöhässä', aa: 'a-tra-ZA-du', ipa: '[atɾaˈzadu]', sl: 'adjektiivi', huom: 'o voo tá atrasado = lento on myöhässä; naisesta {atrasada}' },
    'atrasada': { fi: 'myöhässä (feminiini)', aa: 'a-tra-ZA-da', ipa: '[atɾaˈzadɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {atrasado}; Maia sanoo: tô atrasada' },
    'embarque': { fi: 'koneeseen nousu; lähtevät (kyltti)', aa: 'ẽ-BAH-ki', ipa: '[ẽˈbahki]', sl: 'substantiivi, maskuliini', huom: 'vastakohta {desembarque}' },
    'malas': { fi: 'matkalaukut', aa: 'MA-las', ipa: '[ˈmalɐs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö {mala}' },
    // kulkuneuvot
    'táxi': { fi: 'taksi', aa: 'TAK-si', ipa: '[ˈtaksi]', sl: 'substantiivi, maskuliini' },
    'bicicleta': { fi: 'polkupyörä', aa: 'bi-si-KLE-ta', ipa: '[bisiˈklɛtɐ]', sl: 'substantiivi, feminiini' },
    'a pé': { fi: 'jalan, kävellen', aa: 'a PE', ipa: '[a pɛ]', sl: 'ilmaus', huom: 'kirjaimellisesti ”jalkaa”; vrt. {pé}' },
    'de carro': { fi: 'autolla', aa: 'di KA-hu', ipa: '[dʒi ˈkahu]', sl: 'ilmaus', huom: 'myös de ônibus, de avião' },
    // verbit
    'leva': { fi: 'vie; viet; ottaa (ostaessa)', aa: 'LE-va', ipa: '[ˈlɛvɐ]', sl: 'verbi {levar}' },
    'levo': { fi: '(minä) vien', aa: 'LE-vu', ipa: '[ˈlɛvu]', sl: 'verbi {levar}' },
    'levar': { fi: 'viedä, ottaa mukaan', aa: 'le-VAH', ipa: '[leˈvah]', sl: 'verbi, perusmuoto', huom: 'vastakohta {trazer}' },
    'dirige': { fi: 'ajaa; ajat', aa: 'di-RI-zhi', ipa: '[dʒiˈɾiʒi]', sl: 'verbi {dirigir}' },
    'respira': { fi: 'hengittää', aa: 'hes-PI-ra', ipa: '[hesˈpiɾɐ]', sl: 'verbi {respirar}' },
    'chega': { fi: 'saapuu; saavut', aa: 'SHE-ga', ipa: '[ˈʃeɡɐ]', sl: 'verbi {chegar}', huom: 'chegar a = saapua johonkin' },
    'chego': { fi: '(minä) saavun', aa: 'SHE-gu', ipa: '[ˈʃeɡu]', sl: 'verbi {chegar}' },
    'dorme': { fi: 'nukkuu; nukut', aa: 'DOH-mi', ipa: '[ˈdɔhmi]', sl: 'verbi {dormir}' },
    'durmo': { fi: '(minä) nukun', aa: 'DUH-mu', ipa: '[ˈduhmu]', sl: 'verbi {dormir}' },
    'acorda': { fi: 'herää; herätä!', aa: 'a-KOH-da', ipa: '[aˈkɔhdɐ]', sl: 'verbi {acordar}', huom: 'ANSA! Espanjan acordar = sopia. Portugaliksi {acordar} = herätä' },
    'espera': { fi: 'odottaa; odotat', aa: 'es-PE-ra', ipa: '[esˈpɛɾɐ]', sl: 'verbi {esperar}' },
    'saio': { fi: '(minä) lähden', aa: 'SAI-u', ipa: '[ˈsaju]', sl: 'verbi {sair}' },
    'pego': { fi: '(minä) otan, nappaan', aa: 'PE-gu', ipa: '[ˈpɛɡu]', sl: 'verbi {pegar}', huom: 'pegar o ônibus = ottaa bussi' },
    'amo': { fi: '(minä) rakastan', aa: 'Ã-mu', ipa: '[ˈɐ̃mu]', sl: 'verbi {amar}' },
    'venho': { fi: '(minä) tulen', aa: 'VẼ-nju', ipa: '[ˈvẽɲu]', sl: 'verbi {vir}', huom: 'espanjassa vengo' },
    'vem': { fi: 'tulee; tulet', aa: 'VẼI', ipa: '[vẽj]', sl: 'verbi {vir}' },
    'vimos': { fi: '(me) tulemme', aa: 'VĨ-mus', ipa: '[ˈvĩmus]', sl: 'verbi {vir}' },
    'vêm': { fi: '(he) tulevat', aa: 'VẼI', ipa: '[vẽj]', sl: 'verbi {vir}', huom: 'kirjoitus eroaa sanasta {vem}, puheessa ääntyy lähes samoin; vrt. {têm}' },
    'têm': { fi: '(he) heillä on', aa: 'TẼI', ipa: '[tẽj]', sl: 'verbi {ter}', huom: 'yksikkö {tem}' },
    'trago': { fi: '(minä) tuon', aa: 'TRA-gu', ipa: '[ˈtɾaɡu]', sl: 'verbi {trazer}', huom: 'espanjassa traigo' },
    'traz': { fi: 'tuo; tuot', aa: 'TRAS', ipa: '[tɾas]', sl: 'verbi {trazer}' },
    'trazemos': { fi: '(me) tuomme', aa: 'tra-ZẼ-mus', ipa: '[tɾaˈzẽmus]', sl: 'verbi {trazer}' },
    'trazem': { fi: '(he) tuovat', aa: 'TRA-zẽi', ipa: '[ˈtɾazẽj]', sl: 'verbi {trazer}' },
    'ponho': { fi: '(minä) panen', aa: 'PÕ-nju', ipa: '[ˈpõɲu]', sl: 'verbi {pôr}', huom: 'ei {pongo}!' },
    'pongo': { kieli: 'es', fi: '(espanjaa) panen', aa: 'PÕ-go', ipa: '[ˈpõŋɡo]', sl: 'espanjan verbi', huom: 'VÄÄRIN portugaliksi! Oikein on {ponho}' },
    'põe': { fi: 'panee; panet; pane!', aa: 'PÕI', ipa: '[põj]', sl: 'verbi {pôr}' },
    'pomos': { fi: '(me) panemme', aa: 'PÕ-mus', ipa: '[ˈpõmus]', sl: 'verbi {pôr}' },
    'põem': { fi: '(he) panevat', aa: 'PÕ-ẽi', ipa: '[ˈpõẽj]', sl: 'verbi {pôr}' },
    // kysymyssanat
    'quem': { fi: 'kuka', aa: 'KẼI', ipa: '[kẽj]', sl: 'kysymyssana', huom: 'espanjaksi quién; Quem é? = Kuka siellä? (ovella, puhelimessa)' },
    'de quem': { fi: 'kenen; sille, joka', aa: 'DI KẼI', ipa: '[dʒi kẽj]', sl: 'kysymyssana' },
    'por que': { fi: 'miksi', aa: 'poh KE', ipa: '[poh ˈke]', sl: 'kysymyssana', huom: 'vastauksessa {porque}; lauseen lopussa {por quê}' },
    'por quê': { fi: 'miksi (lauseen lopussa)', aa: 'poh KE', ipa: '[poh ˈke]', sl: 'kysymyssana' },
    'porque': { fi: 'koska', aa: 'POH-ki', ipa: '[ˈpohki]', sl: 'konjunktio', huom: 'kysymyksessä {por que}' },
    'quando': { fi: 'milloin; kun', aa: 'KUÃ-du', ipa: '[ˈkwɐ̃du]', sl: 'kysymyssana, konjunktio' },
    // kellonaika
    'horas': { fi: 'tunnit; kellonaika', aa: 'O-ras', ipa: '[ˈɔɾɐs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö {hora}' },
    'que horas são': { fi: 'paljonko kello on?', aa: 'ki O-ras SÃU', ipa: '[ki ˈɔɾɐs sɐ̃w]', sl: 'kysymys', huom: 'kirjaimellisesti ”mitkä tunnit ovat?”' },
    'a que horas': { fi: 'mihin aikaan?', aa: 'a ki O-ras', ipa: '[a ki ˈɔɾɐs]', sl: 'kysymys' },
    'meia': { fi: 'puoli', aa: 'MEI-a', ipa: '[ˈmejɐ]', sl: 'numero, feminiini', huom: 'e meia = ja puoli' },
    'e meia': { fi: 'ja puoli (kello on …puoli)', aa: 'i MEI-a', ipa: '[i ˈmeja]', sl: 'ilmaus', huom: 'quatro e meia = 4.30 = puoli viisi' },
    'meio-dia': { fi: 'keskipäivä, kello 12', aa: 'MEI-u-DI-a', ipa: '[ˈmejuˈdʒiɐ]', sl: 'substantiivi, maskuliini', huom: 'kirjoitetaan väliviivalla; ao meio-dia = kahdeltatoista' },
    'meia-noite': { fi: 'keskiyö, kello 24', aa: 'MEI-a-NOI-tsi', ipa: '[ˈmejaˈnojtʃi]', sl: 'substantiivi, feminiini' },
    'da manhã': { fi: 'aamulla', aa: 'da mã-NJÃ', ipa: '[da mɐ̃ˈɲɐ̃]', sl: 'ilmaus', huom: 'kellonajan perässä' },
    'da tarde': { fi: 'iltapäivällä', aa: 'da TAH-di', ipa: '[da ˈtahdʒi]', sl: 'ilmaus' },
    'da noite': { fi: 'illalla', aa: 'da NOI-tsi', ipa: '[da ˈnojtʃi]', sl: 'ilmaus' },
    'da madrugada': { fi: 'yöllä (pimeään aikaan)', aa: 'da ma-dru-GA-da', ipa: '[da madɾuˈɡadɐ]', sl: 'ilmaus' },
    'madrugada': { fi: 'yön pimeät tunnit', aa: 'ma-dru-GA-da', ipa: '[madɾuˈɡadɐ]', sl: 'substantiivi, feminiini' },
    'às': { fi: '-lta, -ltä (kellonaika, monikko)', aa: 'as', ipa: '[as]', sl: 'prepositio + artikkeli', huom: '{a} + {as}' },
    'à': { fi: '-lle; -lla (feminiini)', aa: 'a', ipa: '[a]', sl: 'prepositio + artikkeli', huom: '{a} + {a}; à uma hora = kello yhdeltä' },
    'nove': { fi: 'yhdeksän', aa: 'NO-vi', ipa: '[ˈnɔvi]', sl: 'lukusana' },
    'dezenove': { fi: 'yhdeksäntoista', aa: 'de-ze-NO-vi', ipa: '[dezeˈnɔvi]', sl: 'lukusana' },
    // ääntäminen ja muut
    'muitas': { fi: 'monta (feminiini monikko)', aa: 'MŨI-tas', ipa: '[ˈmũjtɐs]', sl: 'pronomini' },
    'xícara': { fi: 'kuppi', aa: 'SHI-ka-ra', ipa: '[ˈʃikaɾɐ]', sl: 'substantiivi, feminiini' },
    'exame': { fi: 'koe, tutkimus', aa: 'e-ZÃ-mi', ipa: '[eˈzɐ̃mi]', sl: 'substantiivi, maskuliini' },
    'exemplo': { fi: 'esimerkki', aa: 'e-ZẼ-plu', ipa: '[eˈzẽplu]', sl: 'substantiivi, maskuliini' },
    'fixo': { fi: 'kiinteä', aa: 'FIK-su', ipa: '[ˈfiksu]', sl: 'adjektiivi' },
    'zero': { fi: 'nolla', aa: 'ZE-ru', ipa: '[ˈzɛɾu]', sl: 'lukusana' },
    'nh': { fi: 'nh (kirjainyhdistelmä, ääntyy nj)', aa: 'E-ni a-GA', ipa: '[ˈeni aˈɡa]', sl: 'kirjainyhdistelmä' }
  // </SANAT>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kysyä ja kertoa kellonajan ja sanoa, mihin aikaan jokin lähtee tai saapuu.</li>
  <li>Osaat pärjätä lentokentällä ja päästä keskustaan: bussi, auto tai jalan.</li>
  <li>Osaat verbit <span class="pt">vir</span>, <span class="pt">trazer</span> ja <span class="pt">pôr</span> ja kysyä <span class="pt">quem</span>, <span class="pt">por que</span> ja <span class="pt">quando</span>.</li>
</ul>
<p data-paikka="helsinki-lumi">Helsinki, 20. joulukuuta, neljä aamulla, pakkasta ja pimeää. Jayn veli Kouvonen ajaa Jayn ja Maian Helsinki-Vantaan lentoasemalle omaan tyyliinsä. Matka Brasiliaan alkaa.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio">
  <h2>Dialogi: Do carro do Kouvonen ao avião</h2>
  <p class="ohje">Kuuntele ensin ilman suomennoksia. Jay tekee espanjan vaikuttaman virheen sanalla <span class="pt">pongo</span>. Löydätkö sen? Sitten roolileikki: puhu Jayn osuudet. Kouvonen ei puhu portugalia, joten kertoja puhuu hänestä.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Helsinki, 20. joulukuuta, neljältä aamulla.">Helsinque, dia vinte de dezembro, quatro da manhã.</p>
    <p class="s" data-h="kertoja" data-fi="Kouvonen, Jayn veli, vie Jayn ja Maian lentokentälle.">O Kouvonen, irmão do Jay, leva Jay e Maia para o aeroporto.</p>
    <p class="s" data-h="jay" data-fi="Maia, paljonko kello on?">Maia, que horas são?</p>
    <p class="s" data-h="maia" data-fi="Kello on puoli viisi. Meidän lentomme on kaksikymmentä yli seitsemän.">São quatro e meia. O nosso voo é às sete e vinte.</p>
    <p class="s" data-h="jay" data-fi="Kuka ajaa? Veljenikö?! Voi voi voi.">Quem dirige? O meu irmão?! Ai, ai, ai.</p>
    <p class="s" data-h="kertoja" data-fi="Kouvonen ei pysähdy liikennevaloissa.">O Kouvonen não para no sinal.</p>
    <p class="s" data-h="maia" data-fi="Miksi hän ajaa noin?">Por que ele dirige assim?</p>
    <p class="s" data-h="jay" data-fi="Koska hän on Kouvonen.">Porque ele é o Kouvonen.</p>
    <p class="s" data-paikka="helsinki-vantaa" data-h="kertoja" data-fi="Lentokentällä Kouvonen pysäyttää auton. Jay hengittää.">No aeroporto, o Kouvonen para o carro. Jay respira.</p>
    <p class="s" data-h="jay" data-fi="Minä pongo laukut tähän. (väärin: espanjan pongo)">Eu pongo as malas aqui.</p>
    <p class="s" data-h="maia" data-fi="Ponho! Portugaliksi se on ”ponho”, nh:lla.">Ponho! Em português é “ponho”, com “nh”.</p>
    <p class="s" data-h="jay" data-fi="Ponho, ponho. Minä panen laukut tähän ja sinä tuot passit.">Ponho, ponho. Eu ponho as malas aqui e você traz os passaportes.</p>
    <p class="s" data-h="maia" data-fi="Minä tuon passit ja liput.">Eu trago os passaportes e as passagens.</p>
    <p class="s" data-h="jay" data-fi="Milloin kone saapuu Belo Horizonteen?">Quando o avião chega a Belo Horizonte?</p>
    <p class="s" data-h="maia" data-fi="Samana päivänä, seitsemältä illalla. Meillä on välilasku.">No mesmo dia, às sete da noite. Tem uma escala.</p>
    <p class="s" data-h="kertoja" data-fi="Koneessa Jay nukkuu ja Maia piirtää.">No avião, Jay dorme e Maia desenha.</p>
    <p class="s" data-paikka="confins" data-h="kertoja" data-fi="Monta tuntia myöhemmin kone saapuu Confinsiin, lähelle Belo Horizontea.">Muitas horas depois, o avião chega a Confins, perto de Belo Horizonte.</p>
    <p class="s" data-h="maia" data-fi="Jay, herää! Olemme Brasiliassa!">Jay, acorda! Estamos no Brasil!</p>
    <p class="s" data-h="jay" data-fi="Jo? Paljonko kello on?">Já? Que horas são?</p>
    <p class="s" data-h="maia" data-fi="Kello on seitsemän illalla. Täällä on viisi tuntia vähemmän kuin Helsingissä.">São sete da noite. Aqui são cinco horas a menos que em Helsinque.</p>
    <p class="s" data-h="jay" data-fi="Mahtavaa. Minä tulen talvesta, ja nyt on kesä!">Ótimo. Eu venho do inverno e agora é verão!</p>
    <p class="s" data-h="kertoja" data-fi="Ulkona on kuuma. Maian perhe odottaa.">Lá fora faz calor. A família da Maia espera.</p>
    <p class="s" data-h="jay" data-fi="Onpa kuuma! Otetaanko bussi keskustaan?">Que calor! A gente pega um ônibus pro centro?</p>
    <p class="s" data-h="walker" data-fi="No mutta, kuule! Tervetuloa! Ei bussilla: me mennään autolla.">Uai, sô! Bem-vindo! Ônibus não: a gente vai de carro.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="para, ponho, aeroporto, pega, quanto, casa">
      <p>Kertoja: <span class="pt">O Kouvonen não</span> <span class="aukko" data-oikea="para"></span> <span class="pt">no sinal.</span></p>
      <p>Jay: <span class="pt">Eu</span> <span class="aukko" data-oikea="ponho"></span> <span class="pt">as malas aqui e você traz os passaportes.</span></p>
      <p>Kertoja: <span class="pt">O Kouvonen, irmão do Jay, leva Jay e Maia para o</span> <span class="aukko" data-oikea="aeroporto"></span>.</p>
      <p>Jay: <span class="pt">Que calor! A gente</span> <span class="aukko" data-oikea="pega"></span> <span class="pt">um ônibus pro centro?</span></p>
    </div>
  </div>
</section>

<!-- O2 Vir, trazer, pôr → T2 -->
<section class="osio" data-paikka="helsinki-vantaa">
  <h2>Verbit vir, trazer ja pôr</h2>
  <p>Kolme epäsäännöllistä verbiä, joiden minä-muoto on erikoinen: <span class="pt">venho</span>, <span class="pt">trago</span>, <span class="pt">ponho</span>. Hän-muoto: <span class="pt">vem</span>, <span class="pt">traz</span>, <span class="pt">põe</span>; he-muoto: <span class="pt">vêm</span>, <span class="pt">trazem</span>, <span class="pt">põem</span>. <span class="pt">Vir</span> on tulla (tänne), <span class="pt">trazer</span> tuoda (tänne, puhujan luo) ja <span class="pt">pôr</span> panna, laittaa (puheessa myös <span class="pt">colocar</span>). <span class="pt">Pôr</span> kirjoitetaan hatulla, jotta se erottuu sanasta <span class="pt">por</span> (jakso 6). <span class="pt">Vem</span> (hän tulee) ja <span class="pt">vêm</span> (he tulevat) ääntyvät lähes samoin, kuten <span class="pt">tem</span> ja <span class="pt">têm</span>.</p>
  <p>Espanjasta: <span class="es-sana" lang="es">vengo</span> → <span class="pt">venho</span>, <span class="es-sana" lang="es">traigo</span> → <span class="pt">trago</span>, <span class="es-sana" lang="es">pongo</span> → <span class="pt">ponho</span>: juuri tässä Jay erehtyi.</p>
  <table class="taivutus">
    <tr><th></th><th>vir (tulla)</th><th>trazer (tuoda)</th><th>pôr (panna)</th></tr>
    <tr><td>eu</td><td><span class="pt">venho</span></td><td><span class="pt">trago</span></td><td><span class="pt">ponho</span></td></tr>
    <tr><td>você, ele, ela, a gente</td><td><span class="pt">vem</span></td><td><span class="pt">traz</span></td><td><span class="pt">põe</span></td></tr>
    <tr><td>nós</td><td><span class="pt">vimos</span></td><td><span class="pt">trazemos</span></td><td><span class="pt">pomos</span></td></tr>
    <tr><td>vocês, eles, elas</td><td><span class="pt">vêm</span></td><td><span class="pt">trazem</span></td><td><span class="pt">põem</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="He tulevat Brasiliasta.">Eles vêm do Brasil.</li>
    <li class="s" data-fi="Maia tuo liput.">A Maia traz as passagens.</li>
    <li class="s" data-fi="Panen laukut autoon.">Eu ponho as malas no carro.</li>
    <li class="s" data-h="jay" data-fi="Maia, pane passit laukkuun, kiitos.">Maia, põe os passaportes na mala, por favor.</li>
    <li class="s" data-fi="Anteeksi, voitko tuoda laskun, kiitos?">Moço, pode trazer a conta, por favor?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Vir, trazer, pôr</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa. Huomaa hattu: <span class="pt">vem</span> = hän tulee, <span class="pt">vêm</span> = he tulevat. Ilman hattua vastaus hyväksytään, mutta saat vihjeen oikeasta muodosta.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="venho"></span> <span class="pt">da Finlândia.</span> (<span class="pt">vir</span>)</p>
      <p><span class="pt">O moço</span> <span class="aukko" data-oikea="traz"></span> <span class="pt">a conta.</span> (<span class="pt">trazer</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="ponho"></span> <span class="pt">o casaco na mala.</span> (<span class="pt">pôr</span>)</p>
      <p><span class="pt">Eles</span> <span class="aukko" data-oikea="vêm"></span> <span class="pt">de Belo Horizonte.</span> (<span class="pt">vir</span>)</p>
    </div>
  </div>
</section>

<!-- O3 Kysymyssanat quem, por que, porque, quando → T3 -->
<section class="osio" data-paikka="helsinki-vantaa">
  <h2>Kysymyssanat: quem, por que, porque, quando</h2>
  <p><span class="pt">Quem</span> on kuka (espanjan <span class="es-sana" lang="es">quién</span> ilman aksenttia); <span class="pt">Quem é?</span> kysytään ovella ja puhelimessa. <span class="pt">Quando</span> on milloin, ja lauseen keskellä se on kun. Miksi on <span class="pt">por que</span> (kaksi sanaa), ja vastaus koska on <span class="pt">porque</span> (yksi sana); ääntäminen on lähes sama. Lauseen lopussa kirjoitetaan <span class="pt">por quê</span>. Tutut kysymyssanat: <span class="pt">onde</span> (jakso 2), <span class="pt">quanto</span> (jakso 3), <span class="pt">o que</span> ja <span class="pt">qual</span> (jakso 7).</p>
  <ul class="esim">
    <li class="s" data-sanakuva="ovi" data-fi="Kuka siellä? – Minä, Maia! Olen täällä ovella.">Quem é? – Sou eu, a Maia! Tô aqui na porta.</li>
    <li class="s" data-sanakuva="bussi" data-fi="Milloin bussi tulee keskustaan? – Puoli yhdeksältä.">Quando o ônibus chega ao centro? – Às oito e meia.</li>
    <li class="s" data-fi="Miksi olet väsynyt? – Koska kello on neljä aamulla!">Por que você tá cansado? – Porque são quatro da manhã!</li>
    <li class="s" data-fi="Kuka tulee lentokentälle?">Quem vem ao aeroporto?</li>
    <li class="s" data-fi="– En mene bussilla. – Miksi?">– Eu não vou de ônibus. – Por quê?</li>
    <li class="s" data-sanakuva="mehu" data-fi="Juon mehua, kun on kuuma.">Eu tomo um suco quando faz calor.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Kysymyssanat</h3>
    <p class="ohje">Kirjoita kysymyssana tai <span class="pt">porque</span>. Vihje on suluissa.</p>
    <div class="aukot">
      <p>(kuka?) <span class="aukko" data-oikea="Quem"></span> <span class="pt">traz as passagens? – A Maia.</span></p>
      <p>(miksi?) <span class="aukko" data-oikea="Por que"></span> <span class="pt">o Kouvonen não para no sinal?</span></p>
      <p>(koska) <span class="pt">– Por que a Maia tá feliz? –</span> <span class="aukko" data-oikea="Porque"></span> <span class="pt">ela vai pro Brasil!</span></p>
    </div>
  </div>
</section>

<!-- O4 Kellonajat → T4 -->
<section class="osio" data-paikka="helsinki-vantaa">
  <h2>Kellonajat: que horas são?</h2>
  <h3>Paljonko kello on?</h3>
  <p>Kysymys on monikossa: <span class="pt">Que horas são?</span> Vastaus on <span class="pt">É uma hora</span> (kello on yksi), muuten <span class="pt">São</span>: <span class="pt">São duas horas</span>, <span class="pt">São sete e vinte</span> (minuutit e:n jälkeen). Varo: <span class="pt">e meia</span> on ”ja puoli”, joten <span class="pt">quatro e meia</span> on 4.30 eli suomeksi puoli viisi; myös <span class="pt">quatro e trinta</span> on oikein. Aamu ja ilta lisätään perään: <span class="pt">quatro da manhã</span>, <span class="pt">sete da noite</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Paljonko kello on?">Que horas são?</li>
    <li class="s" data-fi="Kello on kolme iltapäivällä.">São três da tarde.</li>
  </ul>
  <h3>Mihin aikaan?</h3>
  <p>Kysymys on <span class="pt">A que horas…?</span>, ja vastaus on <span class="pt">às</span> + luku: <span class="pt">às sete</span>, mutta <span class="pt">à uma</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Mihin aikaan leipomo aukeaa? – Kuudelta aamulla.">A que horas abre a padaria? – Às seis da manhã.</li>
  </ul>
  <h3>Keskipäivä ja hetkinen</h3>
  <p>Keskipäivä on <span class="pt">meio-dia</span> (väliviivalla): <span class="pt">ao meio-dia</span>. Minuutti on <span class="pt">o minuto</span>; <span class="pt">Só um minutinho!</span> on hetkinen (Minasissa puhekieltä: <span class="pt">minutim</span>).</p>
  <ul class="esim">
    <li class="s" data-fi="Maian kotona lounas on kahdeltatoista.">Na casa da Maia, o almoço é ao meio-dia.</li>
    <li class="s" data-fi="Uberin kuljettaja tulee viidessä minuutissa.">O motorista do Uber chega em cinco minutos.</li>
    <li class="s" data-h="maia" data-fi="Hetkinen, Jay! Etsin avainta.">Só um minutinho, Jay! Tô procurando a chave.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Kellonajat</h3>
    <p class="ohje">Kirjoita kellonaika tai sana portugaliksi.</p>
    <div class="aukot">
      <p>(4.30, puoli viisi) <span class="pt">São</span> <span class="aukko" data-oikea="quatro e meia|4 e meia|quatro e trinta|4 e trinta|4:30"></span>.</p>
      <p>(1.00) <span class="pt">É uma</span> <span class="aukko" data-oikea="hora"></span>.</p>
      <p>(12.00) <span class="pt">A farmácia abre ao</span> <span class="aukko" data-oikea="meio-dia"></span>.</p>
      <p>(viisi minuuttia) <span class="pt">O Uber chega em cinco</span> <span class="aukko" data-oikea="minutos|minutinhos"></span>.</p>
      <p>(hetkinen!) <span class="pt">Só um</span> <span class="aukko" data-oikea="minutinho|minutim"></span><span class="pt">, Jay!</span></p>
    </div>
  </div>
</section>

<!-- O5 Lentokentällä → T5 -->
<section class="osio" data-paikka="helsinki-vantaa">
  <h2>Lentokentällä</h2>
  <p>Lentokenttä on <span class="pt">o aeroporto</span>, lento <span class="pt">o voo</span> ja passi <span class="pt">o passaporte</span>. Lippu on <span class="pt">a passagem</span>: lentolippu ja myös bussilippu. Matkalaukku on <span class="pt">a mala</span> (espanjan ansa: espanjaksi <span class="es-sana" lang="es">mala</span> on ”huono”). Kyltit: <span class="pt">Embarque</span> = lähtevät ja koneeseen nousu; <span class="pt">Desembarque</span> = saapuvat, ja siellä perhe odottaa. <span class="pt">Atrasado</span> on myöhässä: <span class="pt">o voo tá atrasado</span>; Maia sanoo <span class="pt">tô atrasada</span>. <span class="pt">Chegar</span> on saapua, tulla perille: <span class="pt">o avião chega às sete</span>; <span class="pt">Tô chegando!</span> = olen kohta perillä.</p>
  <ul class="esim">
    <li class="s" data-sanakuva="lentaa" data-fi="Lento Belo Horizonteen on tunnin myöhässä.">O voo pra BH tá atrasado uma hora.</li>
    <li class="s" data-h="maia" data-fi="Anteeksi, Jay, olen myöhässä! Mennäänkö lentokentälle?">Desculpa, Jay, tô atrasada! Vamos pro aeroporto?</li>
    <li class="s" data-fi="Lentomme koneeseen nousu on puoli seitsemältä.">O embarque do nosso voo é às seis e meia.</li>
    <li class="s" data-sanakuva="odottaa" data-fi="Maian perhe odottaa Confinsissa saapuvien aulassa.">A família da Maia espera no desembarque em Confins.</li>
    <li class="s" data-sanakuva="passi" data-fi="Missä passini on? – Laukussa!">Cadê o meu passaporte? – Tá na mala!</li>
    <li class="s" data-h="jay" data-fi="Olen kohta perillä, bussi on jo keskustassa!">Tô chegando, o ônibus tá no centro!</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Lentokentällä</h3>
    <p class="ohje">Kirjoita puuttuva sana portugaliksi. Suomenkielinen vihje on suluissa.</p>
    <div class="aukot">
      <p>(passi) <span class="pt">– O seu</span> <span class="aukko" data-oikea="passaporte"></span><span class="pt">, por favor. – Tá aqui.</span></p>
      <p>(lippu) <span class="pt">– Cadê a sua</span> <span class="aukko" data-oikea="passagem"></span><span class="pt">? – Tá no celular.</span></p>
      <p>(matkalaukku) <span class="pt">A</span> <span class="aukko" data-oikea="mala"></span> <span class="pt">do Jay é muito grande.</span></p>
      <p>(koneeseen nousu) <span class="pt">– Quando é o</span> <span class="aukko" data-oikea="embarque"></span><span class="pt">? – Às seis e meia.</span></p>
      <p>(myöhässä) <span class="pt">Desculpa, o ônibus tá</span> <span class="aukko" data-oikea="atrasado"></span>.</p>
      <p>(lento) <span class="pt">O</span> <span class="aukko" data-oikea="voo"></span> <span class="pt">pra Lisboa sai às sete e vinte.</span></p>
      <p>(saapuvat) <span class="pt">A Marta e o Walker esperam no</span> <span class="aukko" data-oikea="desembarque"></span>.</p>
    </div>
  </div>
</section>

<!-- O6 Kentältä keskustaan: de carro, a pé, ônibus → T6 -->
<section class="osio" data-paikka="confins">
  <h2>Kentältä keskustaan: de carro, de ônibus, a pé</h2>
  <p>Kulkuneuvo sanotaan <span class="pt">de</span>:llä: <span class="pt">de carro</span>, <span class="pt">de ônibus</span>, <span class="pt">de metrô</span>; jalan on <span class="pt">a pé</span>. Kun olet kulkuneuvon sisällä, käytä <span class="pt">em</span>:ää: <span class="pt">no ônibus</span>. Bussi (<span class="pt">o ônibus</span>) on BH:n tärkein kulkuneuvo, ja keskusta on <span class="pt">o centro</span>. <span class="pt">Pegar</span> on ottaa, napata: <span class="pt">pegar o ônibus</span>, <span class="pt">pegar um Uber</span>. <span class="pt">Parar</span> on pysähtyä tai pysäyttää, säännöllinen -ar-verbi: <span class="pt">o ônibus para</span>, <span class="pt">os ônibus param</span>. Kuskille sanotaan <span class="pt">Para aqui, por favor!</span> tai kohteliaammin <span class="pt">Pode parar aqui?</span> <span class="pt">Dá pra ir a pé?</span> (jakso 9) kysyy, pääseekö kävellen. Lähteä on <span class="pt">sair</span>: <span class="pt">eu saio</span>, <span class="pt">você sai</span>.</p>
  <p>Espanjasta: <span class="es-sana" lang="es">pegar</span> on espanjaksi lyödä tai liimata; portugaliksi sillä otetaan kyyti.</p>
  <ul class="esim">
    <li class="s" data-fi="Minä menen kotiin kävellen.">Eu vou para casa a pé.</li>
    <li class="s" data-fi="Otan bussin keskustaan kahdeksalta.">Eu pego o ônibus pro centro às oito.</li>
    <li class="s" data-fi="Lähden kotoa seitsemältä ja otan bussin.">Eu saio de casa às sete e pego o ônibus.</li>
    <li class="s" data-fi="Anteeksi, mikä bussi menee keskustaan?">Moço, qual ônibus vai pro centro, por favor?</li>
    <li class="s" data-fi="Se on lähellä: sinne pääsee kävellen.">É perto: dá pra ir a pé.</li>
    <li class="s" data-fi="Kuski, pysähdy tähän, kiitos! Juuri tässä.">Moço, para aqui, por favor! É aqui mesmo.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Esse ônibus vai pro centro?|Esse ônibus vai para o centro?|Esse ônibus vai ao centro?|Esse ônibus vai no centro?|Este ônibus vai pro centro?|Este ônibus vai para o centro?|Este ônibus vai ao centro?|Este ônibus vai no centro?|Esse ônibus aqui vai pro centro?|Esse ônibus aqui vai para o centro?|Este ônibus aqui vai pro centro?|Este ônibus aqui vai para o centro?|O ônibus vai pro centro?|O ônibus vai para o centro?|O ônibus vai ao centro?|O ônibus vai no centro?"><p class="fi">Meneekö tämä bussi keskustaan?</p><p class="s" data-fi="Meneekö tämä bussi keskustaan?">Esse ônibus vai pro centro?</p></div>
    <div class="kaanna" data-oikea="Quanto é a passagem?|Quanto custa a passagem?|Quanto é a passagem do ônibus?|Quanto custa a passagem do ônibus?|Quanto é a passagem de ônibus?|Quanto custa a passagem de ônibus?|A passagem é quanto?|A passagem custa quanto?|A passagem do ônibus é quanto?|A passagem do ônibus custa quanto?|A passagem de ônibus é quanto?|A passagem de ônibus custa quanto?|Quanto custa uma passagem?|Quanto é uma passagem?|Quanto custa o ônibus?|Quanto é o ônibus?"><p class="fi">Paljonko bussilippu maksaa?</p><p class="s" data-fi="Paljonko bussilippu maksaa?">Quanto é a passagem?</p></div>
    <div class="kaanna" data-oikea="Dá pra ir a pé?|Dá para ir a pé?|Dá pra ir lá a pé?|Dá para ir lá a pé?|Dá pra ir a pé lá?|Dá para ir a pé lá?|Dá pra ir pra lá a pé?|Dá para ir para lá a pé?|Dá pra ir para lá a pé?|Dá pra chegar a pé?|Dá para chegar a pé?|Dá pra chegar lá a pé?|Dá para chegar lá a pé?"><p class="fi">Pääseekö sinne kävellen? (<span class="pt">dá pra</span>)</p><p class="s" data-fi="Pääseekö sinne kävellen?">Dá pra ir a pé?</p></div>
    <div class="kaanna" data-oikea="Moço, pode parar aqui, por favor?|Pode parar aqui?|Você pode parar aqui?|Cê pode parar aqui?|Ocê pode parar aqui?|Motorista, pode parar aqui?|Dá pra parar aqui?|Dá para parar aqui?"><p class="fi">Kysy kuskilta kohteliaasti: voitko pysähtyä tähän?</p><p class="s" data-fi="Anteeksi, voitko pysähtyä tähän, kiitos?">Moço, pode parar aqui, por favor?</p></div>
  </div>
</section>

<!-- O7 Ääntäminen: q, x ja z → T7 -->
<section class="osio">
  <h2>Ääntäminen: q, x ja z</h2>
  <div class="saanto">
    <h3>q: ennen e:tä ja i:tä u on äänetön</h3>
    <p>Q on aina yhdessä u:n kanssa. Ennen e:tä ja i:tä <b>qu</b> = k. Ennen a:ta ja o:ta u kuuluu: kua, kuo. Poikkeus: luvussa <span class="pt">cinquenta</span> u kuuluu myös ennen e:tä (sĩ-KUẼ-ta).</p>
    <ul class="esim">
      <li class="s">quem</li>
      <li class="s">aqui</li>
      <li class="s">quando</li>
      <li class="s">quatro</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>x on useimmiten sh</h3>
    <p>Yleisin ääntämys on sh. Joskus x on z, ks tai s; ne opitaan sanoittain.</p>
    <ul class="esim">
      <li class="s" data-fi="sh: kuppi">xícara</li>
      <li class="s" data-fi="z: esimerkki (ex + vokaali)">exemplo</li>
      <li class="s" data-fi="ks: taksi">táxi</li>
      <li class="s" data-fi="s: perjantai (sexta-feira)">sexta</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>z on z, mutta sanan lopussa s</h3>
    <p>Sanan alussa ja vokaalien välissä z on soinnillinen z. Sanan lopussa se on Belo Horizontessa s (Riossa sh).</p>
    <ul class="esim">
      <li class="s">zero</li>
      <li class="s">trazer</li>
      <li class="s">dez</li>
      <li class="s">feliz</li>
    </ul>
  </div>
  <div class="huomio">
    <p><b>Espanjasta:</b> espanjan z on monella alueella th-äänne. Portugalin z on aina z, paitsi sanan lopussa.</p>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>7. Sanelu: q ja z</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause. Kirjoita luvut sanoin.</p>
    <div class="sanelu" data-puhu="Quem traz as malas?"></div>
    <div class="sanelu" data-puhu="A gente chega às dez e meia."></div>
    <div class="sanelu" data-puhu="Quando sai o ônibus?"></div>
  </div>
</section>

<!-- O8 Oikea asiakirja (G8): Helsinki-Vantaan lähtötaulu → T8 -->
<section class="osio" data-paikka="helsinki-vantaa">
  <h2>Lähtötaulu: Partidas</h2>
  <p>Helsinki-Vantaa, kello 6.50. Jay ja Maia katsovat lähtötaulua. Napauta riviä, niin kuulet kuulutuksen portugaliksi. Vastaa sitten kysymyksiin kirjoittamalla.</p>
  <figure class="kuva" data-kuva="helsinki-vantaa"></figure>
  <div class="lahtotaulu" data-otsikko="Helsinki-Vantaa · Partidas" data-kello="06:50">
    <p data-aika="06:55" data-kohde="Estocolmo" data-lento="AY 803" data-portti="21" data-tila="Embarque" data-puhu="Atenção: voo AY oitocentos e três para Estocolmo. Embarque no portão vinte e um."></p>
    <p data-aika="07:20" data-kohde="Lisboa" data-lento="TP 1235" data-portti="32" data-tila="Última chamada" data-puhu="Última chamada para o voo para Lisboa, às sete e vinte, portão trinta e dois. Jay e Maia, por favor!"></p>
    <p data-aika="07:45" data-kohde="Londres" data-lento="AY 1331" data-portti="35" data-tila="Atrasado" data-puhu="Atenção: o voo para Londres está atrasado. A nova hora é às oito e meia."></p>
    <p data-aika="08:10" data-kohde="Paris" data-lento="AF 1171" data-portti="28" data-tila="No horário" data-puhu="O voo para Paris sai às oito e dez, do portão vinte e oito."></p>
    <p data-aika="09:00" data-kohde="Nova York" data-lento="AY 5" data-portti="—" data-tila="Cancelado" data-puhu="Atenção: o voo para Nova York está cancelado."></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Vastaa lähtötaulun perusteella</h3>
    <p class="ohje">Vastaa ensimmäiseen kysymykseen portugaliksi; kellonajan saa kirjoittaa sanoin tai numeroin (7:20). Kirjoita kahteen muuhun puuttuva sana.</p>
    <div class="aukot">
      <p><span class="pt">A que horas sai o voo para Lisboa?</span> <span class="aukko" data-oikea="Às sete e vinte.|Às 7:20.|Às 7 e 20.|Às sete e vinte da manhã.|Às 7:20 da manhã.|Às 7 e 20 da manhã.|Sai às sete e vinte.|Sai às 7:20.|Sai às 7 e 20.|Sai às sete e vinte da manhã.|Sai às 7:20 da manhã.|Sai às 7 e 20 da manhã.|O voo sai às sete e vinte.|O voo sai às 7:20.|O voo sai às 7 e 20.|O voo sai às sete e vinte da manhã.|O voo sai às 7:20 da manhã.|O voo sai às 7 e 20 da manhã.|O voo para Lisboa sai às sete e vinte.|O voo para Lisboa sai às 7:20.|O voo para Lisboa sai às 7 e 20.|O voo para Lisboa sai às sete e vinte da manhã.|O voo para Lisboa sai às 7:20 da manhã.|O voo para Lisboa sai às 7 e 20 da manhã.|O voo pra Lisboa sai às sete e vinte.|O voo pra Lisboa sai às 7:20.|O voo pra Lisboa sai às 7 e 20.|O voo pra Lisboa sai às sete e vinte da manhã.|O voo pra Lisboa sai às 7:20 da manhã.|O voo pra Lisboa sai às 7 e 20 da manhã.|É às sete e vinte.|É às 7:20.|É às 7 e 20.|É às sete e vinte da manhã.|É às 7:20 da manhã.|É às 7 e 20 da manhã.|O voo é às sete e vinte.|O voo é às 7:20.|O voo é às 7 e 20.|O voo é às sete e vinte da manhã.|O voo é às 7:20 da manhã.|O voo é às 7 e 20 da manhã.|Sete e vinte.|7:20.|7 e 20.|Sete e vinte da manhã.|7:20 da manhã.|7 e 20 da manhã."></span></p>
      <p><span class="pt">O voo para Londres está</span> <span class="aukko" data-oikea="atrasado"></span>.</p>
      <p><span class="pt">O</span> <span class="aukko" data-oikea="embarque"></span> <span class="pt">do voo para Estocolmo é no portão vinte e um.</span></p>
    </div>
  </div>
</section>

<!-- O9 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen. Mallit ovat Jayn vastauksia.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Que horas são agora?</span></summary>
      <p class="s" data-fi="Kello on kymmenen illalla.">São dez da noite.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Como você vai para o trabalho?</span></summary>
      <p class="s" data-fi="Menen bussilla.">Eu vou de ônibus.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">A que horas você sai de casa?</span></summary>
      <p class="s" data-fi="Lähden kotoa kahdeksalta.">Eu saio de casa às oito.</p>
    </details>
  </div>
</section>

<!-- O10 Kulttuuri (pitkä teksti Treinossa) -->
<aside class="kulttuuri" data-paikka="confins">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Confinsista keskustaan</h3>
  <figure class="kuva" data-kuva="confins"></figure>
  <p>Belo Horizonten kansainvälinen lentoasema on <span class="pt">Confins</span> (virallisesti <span class="pt">Tancredo Neves</span>), noin 40 kilometriä keskustasta; sieltä pääsee keskustaan autolla, Uberilla tai bussilla, yleensä noin tunnissa. Joulukuussa BH:n kello on viisi tuntia Suomea jäljessä, koska Brasiliassa ei ole kesäaikaa.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="confins">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l10">
      <li>Osaan kysyä ja kertoa kellonajan.</li>
      <li>Osaan verbit <span class="pt">vir</span>, <span class="pt">trazer</span> ja <span class="pt">pôr</span>.</li>
      <li>Osaan kysyä <span class="pt">quem</span>, <span class="pt">por que</span> ja <span class="pt">quando</span> ja vastata <span class="pt">porque</span>.</li>
      <li>Pärjään lentokentällä ja pääsen keskustaan.</li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l10-treino, G7): 30 kohdetta jakson sanoista (verbit 7, kysymyssanat 5, kellonajat 5, sanelu 1,
     lentokenttä 6 ilman sanapankkia (oppija-lukija 14.12.: vihje + pankki = pelkkä yhdistely), käännökset 6) + kertaus 10
     (l09 5, l07 3, l03 2) = 40. Kaikki kirjoitetaan. Suunnitelman Tr11 (Quem é? ovella)
     vaihdettu kohteeseen ”Os ônibus não param aqui”, koska parar tarvitsee toisen kohteen, jonka jokainen vastaus sisältää
     sanan (muoto para on sanastossa prepositio). Lopussa luettavaksi teemasanasto, kotitehtävä ja kulttuuri. */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 9, 7 ja 3 sanoja; sivun lopussa on teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio">
  <h2>Jakso 10: verbit, kysymyssanat, kellonajat ja matkustaminen</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Vir, trazer, pôr ja parar</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa. Huomaa hattu: <span class="pt">vem</span> = hän tulee, <span class="pt">vêm</span> = he tulevat; ilman hattua saat vihjeen.</p>
    <div class="aukot">
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="vem"></span> <span class="pt">ao aeroporto amanhã?</span> (<span class="pt">vir</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="trago"></span> <span class="pt">um café pra você.</span> (<span class="pt">trazer</span>)</p>
      <p><span class="pt">Eles</span> <span class="aukko" data-oikea="trazem"></span> <span class="pt">presentes do Brasil.</span> (<span class="pt">trazer</span>)</p>
      <p><span class="pt">O Jay</span> <span class="aukko" data-oikea="põe"></span> <span class="pt">as passagens na mala.</span> (<span class="pt">pôr</span>)</p>
      <p><span class="pt">Eles</span> <span class="aukko" data-oikea="põem"></span> <span class="pt">as malas no carro.</span> (<span class="pt">pôr</span>)</p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="vêm"></span> <span class="pt">de onde?</span> (<span class="pt">vir</span>)</p>
      <p><span class="pt">Os ônibus não</span> <span class="aukko" data-oikea="param"></span> <span class="pt">aqui.</span> (<span class="pt">parar</span>)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Kysymyssanat</h3>
    <p class="ohje">Kirjoita kysymyssana tai <span class="pt">porque</span>. Vihje on suluissa.</p>
    <div class="aukot">
      <p>(kuka?) <span class="aukko" data-oikea="Quem"></span> <span class="pt">dirige o carro? – O Walker.</span></p>
      <p>(milloin?) <span class="aukko" data-oikea="Quando"></span> <span class="pt">é o voo? – Amanhã, às sete.</span></p>
      <p>(miksi?) <span class="aukko" data-oikea="Por que"></span> <span class="pt">você vai a pé? – Porque é perto.</span></p>
      <p>(koska) <span class="pt">– Por que você não pega o ônibus? –</span> <span class="aukko" data-oikea="Porque"></span> <span class="pt">é perto.</span></p>
      <p>(milloin?) <span class="aukko" data-oikea="Quando"></span> <span class="pt">você volta pra casa?</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Kellonajat</h3>
    <p class="ohje">Kirjoita kellonaika tai sana.</p>
    <div class="aukot">
      <p>(5.30, puoli kuusi) <span class="pt">São</span> <span class="aukko" data-oikea="cinco e meia|5 e meia|cinco e trinta|5 e trinta|5:30"></span>.</p>
      <p>(12.00) <span class="pt">É</span> <span class="aukko" data-oikea="meio-dia"></span>.</p>
      <p>(1.00) <span class="pt">O voo é à uma</span> <span class="aukko" data-oikea="hora"></span>.</p>
      <p>(kymmenen minuuttia) <span class="pt">O ônibus chega em dez</span> <span class="aukko" data-oikea="minutos|minutinhos"></span>.</p>
      <p>(hetkinen!) <span class="pt">Só um</span> <span class="aukko" data-oikea="minutinho|minutim|minuto"></span>!</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>4. Sanelu: paljonko kello on?</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause. Kirjoita luvut sanoin.</p>
    <div class="sanelu" data-puhu="Que horas são? – São oito e meia."></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Lentokentällä</h3>
    <p class="ohje">Kirjoita puuttuva sana portugaliksi. Suomenkielinen vihje on suluissa.</p>
    <div class="aukot">
      <p>(lentokenttä) <span class="pt">A gente vai de carro pro</span> <span class="aukko" data-oikea="aeroporto"></span>.</p>
      <p>(lento) <span class="pt">O</span> <span class="aukko" data-oikea="voo"></span> <span class="pt">é às sete e vinte.</span></p>
      <p>(passi) <span class="pt">Cadê o seu</span> <span class="aukko" data-oikea="passaporte"></span>?</p>
      <p>(liput) <span class="pt">As</span> <span class="aukko" data-oikea="passagens"></span> <span class="pt">estão com a Maia.</span></p>
      <p>(matkalaukku) <span class="pt">A</span> <span class="aukko" data-oikea="mala"></span> <span class="pt">tá no carro.</span></p>
      <p>(saapuvat) <span class="pt">A família espera no</span> <span class="aukko" data-oikea="desembarque"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Tô atrasado!|Tô atrasada!|Eu tô atrasado!|Eu tô atrasada!|Estou atrasado!|Estou atrasada!|Eu estou atrasado!|Eu estou atrasada!"><p class="fi">Olen myöhässä! (puhekieltä)</p><p class="s" data-fi="Olen myöhässä!">Tô atrasado!</p></div>
    <div class="kaanna" data-oikea="Eu pego o ônibus.|Pego o ônibus.|Eu pego um ônibus.|Pego um ônibus.|Eu pego ônibus.|Pego ônibus.|Eu vou pegar o ônibus.|Vou pegar o ônibus.|Eu vou pegar um ônibus.|Vou pegar um ônibus."><p class="fi">Otan bussin.</p><p class="s" data-fi="Otan bussin.">Eu pego o ônibus.</p></div>
    <div class="kaanna" data-oikea="Eu vou pro centro a pé.|Vou pro centro a pé.|Eu vou para o centro a pé.|Vou para o centro a pé.|Eu vou a pé pro centro.|Vou a pé pro centro.|Eu vou a pé para o centro.|Vou a pé para o centro.|Eu vou ao centro a pé.|Vou ao centro a pé.|Eu vou a pé ao centro.|Vou a pé ao centro.|Eu vou no centro a pé.|Vou no centro a pé.|Eu vou a pé no centro.|Vou a pé no centro."><p class="fi">Menen keskustaan kävellen.</p><p class="s" data-fi="Menen keskustaan kävellen.">Eu vou pro centro a pé.</p></div>
    <div class="kaanna" data-oikea="Quando o voo chega?|Quando chega o voo?|O voo chega quando?|A que horas o voo chega?|A que horas chega o voo?|O voo chega a que horas?|Que horas o voo chega?|Que horas chega o voo?|O voo chega que horas?|Quando é que o voo chega?"><p class="fi">Milloin lento saapuu?</p><p class="s" data-fi="Milloin lento saapuu?">Quando o voo chega?</p></div>
    <div class="kaanna" data-oikea="A que horas sai o ônibus?|A que horas o ônibus sai?|O ônibus sai a que horas?|Que horas sai o ônibus?|Que horas o ônibus sai?|O ônibus sai que horas?|Quando sai o ônibus?|Quando o ônibus sai?|O ônibus sai quando?"><p class="fi">Mihin aikaan bussi lähtee?</p><p class="s" data-fi="Mihin aikaan bussi lähtee?">A que horas sai o ônibus?</p></div>
    <div class="kaanna" data-oikea="Moço, para aqui, por favor.|Para aqui.|Motorista, para aqui.|Pode parar aqui?|Você pode parar aqui?|Cê pode parar aqui?|Motorista, pode parar aqui?|Dá pra parar aqui?|Dá para parar aqui?"><p class="fi">Kuski, pysähdy tähän, kiitos.</p><p class="s" data-fi="Kuski, pysähdy tähän, kiitos.">Moço, para aqui, por favor.</p></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 9, 7 ja 3</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Kertaa</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p><span class="pt">Como tá o</span> <span class="aukko" data-oikea="tempo"></span> <span class="pt">hoje?</span> (sää)</p>
      <p><span class="pt">Em dezembro faz</span> <span class="aukko" data-oikea="calor"></span> <span class="pt">em BH.</span> (helle)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="posso"></span> <span class="pt">pagar com cartão?</span> (<span class="pt">poder</span>)</p>
      <p><span class="aukko" data-oikea="Dá"></span> <span class="pt">pra ir a pé?</span> (onnistuuko)</p>
      <p><span class="pt">A gente viaja no dia vinte de</span> <span class="aukko" data-oikea="dezembro"></span>. (joulukuu)</p>
      <p><span class="pt">Tô</span> <span class="aukko" data-oikea="procurando"></span> <span class="pt">o meu passaporte!</span> (<span class="pt">procurar</span>, ndo-muoto)</p>
      <p><span class="pt">Moço, você é o</span> <span class="aukko" data-oikea="motorista"></span> <span class="pt">do Uber?</span> (kuljettaja)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="preciso"></span> <span class="pt">de um café.</span> (<span class="pt">precisar</span>)</p>
      <p><span class="pt">Quanto</span> <span class="aukko" data-oikea="custa|é"></span> <span class="pt">o café?</span> (maksaa)</p>
      <p><span class="pt">Com licença, tem</span> <span class="aukko" data-oikea="banheiro"></span> <span class="pt">aqui?</span> (vessa)</p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: matkustaminen</h2>
  <div class="teema" data-otsikko="Matkustaminen" data-sanat="aeroporto,voo,passagem,passaporte,mala,embarque,desembarque,atrasado,ônibus,centro,a pé,pegar,chegar,parar,vir,trazer,pôr,hora,minuto,meio-dia,e meia,quem,por que,porque,quando"></div>
</section>

<section class="osio" data-paikka="helsinki-vantaa">
  <h2>Kotitehtävä</h2>
  <div class="kotitehtava" data-id="l10">
    <p>Keksi oma lento ja täytä lomake (se tallentuu tähän selaimeen). Kirjoita sitten 4–5 lausetta matkastasi kotoa töihin tai kouluun: millä menet (<span class="pt">de</span> + kulkuneuvo tai <span class="pt">a pé</span>), mihin aikaan lähdet ja milloin saavut. Sano teksti sitten ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l10-lento" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">O meu voo</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Destino</span> <input name="kohde" placeholder="Belo Horizonte"></label>
        <label><span class="pt">Hora</span> <input name="aika" placeholder="às dez e meia"></label>
        <label><span class="pt">Portão</span> <input name="portti" placeholder="portão doze"></label>
        <label><span class="pt">Anúncio</span> <input name="kuulutus" placeholder="Atenção: o voo para … sai às …, do portão …"></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p>Lomakkeen kuulutus (<span class="pt">Anúncio</span>):</p>
      <p class="s" data-fi="Huomio: lento Belo Horizonteen lähtee puoli yhdeltätoista portilta kaksitoista.">Atenção: o voo para Belo Horizonte sai às dez e meia, do portão doze.</p>
      <p>Matka töihin:</p>
      <p class="s" data-fi="Menen töihin bussilla.">Eu vou para o trabalho de ônibus.</p>
      <p class="s" data-fi="Lähden kotoa kahdeksalta aamulla.">Eu saio de casa às oito da manhã.</p>
      <p class="s" data-fi="Saavun RRC:lle yhdeksältä.">Eu chego ao RRC às nove.</p>
      <p class="s" data-fi="Kun sataa, otan Uberin.">Quando chove, eu pego um Uber.</p>
    </details>
  </div>
</section>

<aside class="kulttuuri" data-paikka="confins">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Kaksi lentoasemaa ja kaksi vuosilukua</h3>
  <figure class="kuva" data-kuva="confins"></figure>
  <p>Confins avattiin vuonna 1984, ja se on saanut nimensä Tancredo Nevesistä, joka valittiin Brasilian presidentiksi mutta kuoli ennen virkaanastumistaan vuonna 1985. Lähempänä keskustaa on Pampulhan pienempi lentoasema (<span class="pt">Carlos Drummond de Andrade</span>). Helsinki-Vantaa taas avattiin vuonna 1952 ennen Helsingin olympialaisia, noin 19 kilometrin päähän Helsingin keskustasta.</p>
</aside>
`
});
