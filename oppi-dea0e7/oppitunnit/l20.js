/* Jakso 20: Kesä Suomessa. Oma materiaali, ei kirjan tekstiä.
   Kielioppi: imperfekti (pretérito imperfeito). Ääntämisohjeet noudattavat Belo Horizonten ääntämystä.
   Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l20, ”Tottakain arvio l20” ja liite; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l20): opetuslohkot O1–O10, tehtävät T1–T9 (kaikki kirjoitettavia; T2 on O3:n jälkeen,
   koska se käyttää O3:n sanoja), Treino-sivu kentässä treino. Kohtaus pysyy Suomessa (Korppoo, Hanko, Kouvosen ylinopeus,
   poliisi, sakko, jäätelö; Jay tulkkaa). Dialogien 41 äänitettyä repliikkiä ennallaan; kaksi uutta repliikkiä: Walker
   (”Nó, que saudade daquela época!”) ja Marta (”Jay, fala pra ele que a gente tá de férias!”). O6:n tarkastus Belo
   Horizontessa on esimerkki, ei tarinaa (poliisi mies7, kuljettaja nainen5). Albumissa 4 kuvatekstiä. Teemasanasto,
   kotitehtävä ja pitkä kulttuuriteksti ovat Treinossa. escuro ja polícia ovat l17:ssä, gelado ja gelada l16:ssa.
   Vanhat avaimet säilyvät, koska haku on yhteinen.
   Tottakain toteutusarvio (16.12.): 9.3 hyväksyy viisi sanajärjestystä lisää (pääavain pitää antigamente; samat
   järjestykset Antes-alkuisina lähes-vastauksina); 4.2 ”Eu sinto saudades de você.”; Treinon 5.3 ”Eu sinto saudade(s)”. */
Kurssi.lisaa({
  id: 'l20',
  lyhyt: '20',
  jakso: 'Jakso 20',
  otsikko: 'Muistelu: imperfekti',
  lahde: 'Aihe: muistot, loma, poliisi · Kielioppi: imperfekti · Kulttuuri: Korppoo, Hanko ja suomalainen kesä',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'geologi, vie perheensä Suomeen' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, tulkkaa' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti, Suomessa ensimmäistä kertaa' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä, huuliharppu mukana' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli' },
    purjo: { nimi: 'Purjo', tyyppi: 'nainen', vaihto: 4, kuvaus: 'Jayn äiti, osaa kaksi portugalin sanaa' },
    kouvonen: { nimi: 'Kouvonen', tyyppi: 'mies', vaihto: 6, kuvaus: 'Jayn veli, ajaa liian lujaa' },
    poliisi: { nimi: 'Poliisi', tyyppi: 'mies', vaihto: 7, kuvaus: 'poliisi tarkastuksessa Belo Horizontessa (esimerkki, pieni rooli)' },
    kuljettaja: { nimi: 'Kuljettaja', tyyppi: 'nainen', vaihto: 5, kuvaus: 'kuljettaja tarkastuksessa (esimerkki, pieni rooli)' }
  },

  aiheet: ['aika', 'luonto', 'ihmiset', 'toiminta'],
  uudistettu: true,

  /* Jäädytetyt 16 sanaa (UUDISTUS_TREMBAO_SANAT.md l20). */
  sanasto: [
    'criança', 'antigamente', 'naquela época', 'brincar', 'nadar', 'praia', 'mar', 'sorvete', 'férias', 'contar',
    'policial', 'documento', 'multa', 'carteira de motorista', 'placa', 'saudade'
  ],

  sanat: {
    // <<SANAT
    // uudistus 14.12.2026: jakson uudet avaimet
    'criança': { fi: 'lapsi', aa: 'kri-Ã-sa', ipa: '[kɾiˈɐ̃sɐ]', sl: 'substantiivi, feminiini', huom: 'aina feminiini, myös pojasta; monikko {crianças}; quando eu era criança = kun olin lapsi' },
    'brincar': { fi: 'leikkiä; laskea leikkiä', aa: 'brĩ-KAH', ipa: '[bɾĩˈkah]', sl: 'verbi, perusmuoto', huom: 'Tô brincando! = Vitsailen vain!; ansa: espanjan brincar on hypätä' },
    'brincavam': { fi: 'leikkivät (tapana)', aa: 'brĩ-KA-vãu', ipa: '[bɾĩˈkavɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {brincar}' },
    'brincávamos': { fi: 'leikimme (tapana)', aa: 'brĩ-KA-va-mus', ipa: '[bɾĩˈkavɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {brincar}' },
    'praia': { fi: 'uimaranta, ranta', aa: 'PRAI-a', ipa: '[ˈpɾajɐ]', sl: 'substantiivi, feminiini', huom: 'ir à praia = mennä rannalle; na praia = rannalla' },
    'férias': { fi: 'loma', aa: 'FE-rjas', ipa: '[ˈfɛɾjɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'aina monikossa: as férias; {de férias} = lomalla; nas férias = lomalla, lomien aikana; espanjan vacaciones' },
    'de férias': { fi: 'lomalla', aa: 'di FE-rjas', ipa: '[dʒi ˈfɛɾjɐs]', sl: 'ilmaus', huom: 'Tô de férias = olen lomalla' },
    'documento': { fi: 'henkilöpaperi; asiakirja', aa: 'do-ku-MẼ-tu', ipa: '[dokuˈmẽtu]', sl: 'substantiivi, maskuliini', huom: 'Documento, por favor = Henkilöpaperi, kiitos (poliisi, hotelli); monikko {documentos}' },
    'carteira de motorista': { fi: 'ajokortti', aa: 'kah-TEI-ra di mo-to-RIS-ta', ipa: '[kahˈtejɾɐ dʒi motoˈɾistɐ]', sl: 'ilmaus', huom: '{carteira} + {motorista}; pelkkä carteira on lompakko' },
    'saudades': { fi: 'ikävä, kaipaus', aa: 'sau-DA-dis', ipa: '[sawˈdadʒis]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {saudade}; Que saudades! = Que saudade!' },
    'tomava': { fi: 'otti; joi, söi (tapana)', aa: 'to-MA-va', ipa: '[toˈmavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {tomar}; tomava sorvete = söi jäätelöä' },
    'moravam': { fi: 'asuivat', aa: 'mo-RA-vãu', ipa: '[moˈɾavɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {morar}' },
    'nadou': { fi: 'ui', aa: 'na-DOU', ipa: '[naˈdow]', sl: 'verbi, perfekti', huom: 'perusmuoto {nadar}' },
    'nadávamos': { fi: 'uimme (tapana)', aa: 'na-DA-va-mus', ipa: '[naˈdavɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {nadar}' },
    'dormia': { fi: 'nukkui; oli nukkumassa', aa: 'doh-MI-a', ipa: '[dohˈmiɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {dormir}' },
    'dormíamos': { fi: 'nukuimme (tapana)', aa: 'doh-MI-a-mus', ipa: '[dohˈmiɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {dormir}' },
    'dormiam': { fi: 'nukkuivat (tapana)', aa: 'doh-MI-ãu', ipa: '[dohˈmiɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {dormir}' },
    'gostava': { fi: 'piti (jostakin)', aa: 'gos-TA-va', ipa: '[ɡosˈtavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {gostar}; eu gostava de nadar = pidin uimisesta' },
    'daquela época': { fi: 'siitä ajasta, sitä aikaa', aa: 'da-KE-la E-po-ka', ipa: '[daˈkɛlɐ ˈɛpokɐ]', sl: 'ilmaus', huom: 'de + aquela; que saudade daquela época = voi että, kun on ikävä sitä aikaa; vrt. {naquela época}' },
    'céu': { fi: 'taivas', aa: 'SEU', ipa: '[sɛw]', sl: 'substantiivi, maskuliini', huom: 'o céu estava claro = taivas oli valoisa' },
    'caminho': { fi: 'tie, reitti', aa: 'ka-MĨ-nju', ipa: '[kaˈmĩɲu]', sl: 'substantiivi, maskuliini', huom: '{a caminho de} = matkalla jonnekin' },
    'a caminho de': { fi: 'matkalla jonnekin', aa: 'a ka-MĨ-nju di', ipa: '[a kaˈmĩɲu dʒi]', sl: 'ilmaus', huom: 'a caminho de Hanko = matkalla Hankoon' },
    'nem um pouco': { fi: 'ei yhtään, ei vähääkään', aa: 'NẼI ũ POU-ku', ipa: '[nẽj ũ ˈpowku]', sl: 'ilmaus', huom: '{pouco} = vähän' },
    'luz': { fi: 'valo', aa: 'LUS', ipa: '[lus]', sl: 'substantiivi, feminiini', huom: 'uma luz azul = sininen valo' },
    'atrás': { fi: 'takana', aa: 'a-TRAS', ipa: '[aˈtɾas]', sl: 'adverbi', huom: 'atrás de = jonkin takana: atrás do carro = auton takana' },
    'limite': { fi: 'raja; nopeusrajoitus', aa: 'li-MI-tsi', ipa: '[liˈmitʃi]', sl: 'substantiivi, maskuliini', huom: 'o limite era oitenta = rajoitus oli kahdeksankymmentä' },
    'alugado': { fi: 'vuokrattu', aa: 'a-lu-GA-du', ipa: '[aluˈɡadu]', sl: 'adjektiivi', huom: 'o carro é alugado = auto on vuokra-auto' },
    'blitz': { fi: 'poliisin liikennetarkastus', aa: 'BLITS', ipa: '[ˈblits]', sl: 'substantiivi, feminiini', huom: 'a blitz; poliisi pysäyttää autoja ja tarkastaa paperit' },
    // paikat
    'korppoo': { kieli: 'fi', fi: 'Korppoo (saaristokunta Lounais-Suomessa)', aa: 'KOR-poo', ipa: '[ˈkorpoː]', sl: 'paikannimi', huom: 'suomalainen paikannimi, ruotsiksi Korpo' },
    'hanko': { kieli: 'fi', fi: 'Hanko (kaupunki Etelä-Suomessa)', aa: 'HAN-ko', ipa: '[ˈhɑŋko]', sl: 'paikannimi', huom: 'suomalainen paikannimi, ruotsiksi Hangö' },
    'espoo': { kieli: 'fi', fi: 'Espoo', aa: 'ES-poo', ipa: '[ˈespoː]', sl: 'paikannimi', huom: 'suomalainen paikannimi' },
    // dialogi 1
    'eram': { fi: 'olivat; kello oli (monikko)', aa: 'E-rãu', ipa: '[ˈɛɾɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ser}; eram onze horas = kello oli yksitoista' },
    'era': { fi: 'oli', aa: 'E-ra', ipa: '[ˈɛɾɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ser}' },
    'éramos': { fi: 'olimme', aa: 'E-ra-mus', ipa: '[ˈɛɾɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ser}' },
    'estava': { fi: 'oli (tilassa tai paikassa)', aa: 'es-TA-va', ipa: '[esˈtavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {estar}' },
    'linda': { fi: 'kaunis (feminiini)', aa: 'LĨ-da', ipa: '[ˈlĩdɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {lindo}' },
    'pescar': { fi: 'kalastaa', aa: 'pes-KAH', ipa: '[pesˈkah]', sl: 'verbi, perusmuoto' },
    'pescava': { fi: 'kalasti', aa: 'pes-KA-va', ipa: '[pesˈkavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {pescar}' },
    'traduziu': { fi: 'tulkkasi, käänsi', aa: 'tra-du-ZIU', ipa: '[tɾaduˈziw]', sl: 'verbi, perfekti', huom: 'perusmuoto {traduzir}' },
    'ouvia': { fi: 'kuunteli, kuuli', aa: 'o-VI-a', ipa: '[oˈviɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ouvir}' },
    'muita': { fi: 'paljon, monta (feminiini)', aa: 'MŨI-ta', ipa: '[ˈmũjtɐ]', sl: 'pronomini, feminiini', huom: 'muita atenção = paljon tarkkaavaisuutta' },
    'fazia': { fi: 'teki (tapa); (säästä) oli', aa: 'fa-ZI-a', ipa: '[faˈziɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {fazer}' },
    'faziam': { fi: 'tekivät (tapa)', aa: 'fa-ZI-ãu', ipa: '[faˈziɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {fazer}' },
    'morava': { fi: 'asui', aa: 'mo-RA-va', ipa: '[moˈɾavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {morar}' },
    'brincava': { fi: 'leikki', aa: 'brĩ-KA-va', ipa: '[bɾĩˈkavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {brincar}' },
    'floresta': { fi: 'metsä', aa: 'flo-RES-ta', ipa: '[floˈɾɛstɐ]', sl: 'substantiivi, feminiini' },
    'andava': { fi: 'käveli; kulki', aa: 'ã-DA-va', ipa: '[ɐ̃ˈdavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {andar}; andar de bicicleta = ajaa polkupyörällä' },
    'bicicleta': { fi: 'polkupyörä', aa: 'bi-si-KLE-ta', ipa: '[bisiˈklɛtɐ]', sl: 'substantiivi, feminiini' },
    'parava': { fi: 'pysähtyi', aa: 'pa-RA-va', ipa: '[paˈɾavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {parar}' },
    'tinha': { fi: 'oli (jollakin); oli (ikä)', aa: 'TSĨ-nja', ipa: '[ˈtʃĩɲɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ter}' },
    'assistente': { fi: 'avustaja', aa: 'a-sis-TẼ-tsi', ipa: '[asisˈtẽtʃi]', sl: 'substantiivi' },
    'social': { fi: 'sosiaalinen', aa: 'so-si-AU', ipa: '[sosiˈaw]', sl: 'adjektiivi' },
    'assistente social': { fi: 'sosiaalityöntekijä', aa: 'a-sis-TẼ-tsi so-si-AU', ipa: '[asisˈtẽtʃi sosiˈaw]', sl: 'ilmaus' },
    'cheia': { fi: 'täynnä (feminiini)', aa: 'SHEI-a', ipa: '[ˈʃejɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini cheio; cheia de gente = täynnä ihmisiä' },
    'via': { fi: 'näki; katsoi (tapa)', aa: 'VI-a', ipa: '[ˈviɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ver}' },
    'leão': { fi: 'leijona', aa: 'le-ÃU', ipa: '[leˈɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'O Rei Leão = Leijonakuningas' },
    'iba': { fi: 'meni (espanjaa)', aa: 'I-ba', ipa: '[ˈibɐ]', sl: 'verbi, espanjaa', huom: 'espanjan imperfekti, portugaliksi {ia}' },
    'ia': { fi: 'meni (tapa); oli menossa', aa: 'I-a', ipa: '[ˈiɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ir}' },
    'nadar': { fi: 'uida', aa: 'na-DAH', ipa: '[naˈdah]', sl: 'verbi, perusmuoto', huom: 'Dá pra nadar aqui? = Voiko täällä uida?' },
    'nadava': { fi: 'ui', aa: 'na-DA-va', ipa: '[naˈdavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {nadar}' },
    'quentíssima': { fi: 'tulikuuma (feminiini)', aa: 'kẽ-TSI-si-ma', ipa: '[kẽˈtʃisimɐ]', sl: 'adjektiivi, feminiini', huom: '{quente} + -íssimo' },
    'sentia': { fi: 'tunsi', aa: 'sẽ-TSI-a', ipa: '[sẽˈtʃiɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {sentir}' },
    'escura': { fi: 'pimeä (feminiini)', aa: 'es-KU-ra', ipa: '[esˈkuɾɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {escuro}' },
    // dialogi 2
    'dirigia': { fi: 'ajoi (autoa)', aa: 'di-ri-ZHI-a', ipa: '[dʒiɾiˈʒiɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {dirigir}' },
    'dirigindo': { fi: 'ajaen', aa: 'di-ri-ZHĨ-du', ipa: '[dʒiɾiˈʒĩdu]', sl: 'verbi, gerundi', huom: 'perusmuoto {dirigir}; estava dirigindo = oli ajamassa' },
    'apareceu': { fi: 'ilmestyi', aa: 'a-pa-re-SEU', ipa: '[apaɾeˈsew]', sl: 'verbi, perfekti', huom: 'perusmuoto {aparecer}' },
    'policial': { fi: 'poliisi (henkilö)', aa: 'po-li-si-AU', ipa: '[polisiˈaw]', sl: 'substantiivi', huom: 'o policial = poliisi ihmisenä; {polícia} = poliisi laitoksena' },
    'documentos': { fi: 'paperit, asiakirjat', aa: 'do-ku-MẼ-tus', ipa: '[dokuˈmẽtus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {documento}; pedir os documentos = pyytää papereita' },
    'falava': { fi: 'puhui (tapa)', aa: 'fa-LA-va', ipa: '[faˈlavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {falar}' },
    'dizendo': { fi: 'sanoen', aa: 'di-ZẼ-du', ipa: '[dʒiˈzẽdu]', sl: 'verbi, gerundi', huom: 'perusmuoto {dizer}; está dizendo = sanoo parhaillaan' },
    'placa': { fi: 'kyltti; rekisterikilpi', aa: 'PLA-ka', ipa: '[ˈplakɐ]', sl: 'substantiivi, feminiini', huom: 'Não vi a placa = en nähnyt kylttiä; auton rekisterikilpi: kyytisovellus näyttää auton placan, jotta tunnistat auton' },
    'acredita': { fi: 'uskoo', aa: 'a-kre-DI-ta', ipa: '[akɾeˈdʒitɐ]', sl: 'verbi', huom: 'perusmuoto {acreditar}' },
    'multa': { fi: 'sakko', aa: 'MUU-ta', ipa: '[ˈmuwtɐ]', sl: 'substantiivi, feminiini', huom: 'dar uma multa = antaa sakko' },
    'frase': { fi: 'lause', aa: 'FRA-zi', ipa: '[ˈfɾazi]', sl: 'substantiivi, feminiini' },
    'minutos': { fi: 'minuuttia', aa: 'mi-NU-tus', ipa: '[miˈnutus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {minuto}' },
    'caminhou': { fi: 'käveli', aa: 'ka-mi-NJOU', ipa: '[kamiˈɲow]', sl: 'verbi, perfekti', huom: 'perusmuoto {caminhar}' },
    'tomou': { fi: 'otti; joi; söi', aa: 'to-MOU', ipa: '[toˈmow]', sl: 'verbi, perfekti', huom: 'perusmuoto {tomar}; tomar sorvete = syödä jäätelöä' },
    'sorvete': { fi: 'jäätelö', aa: 'soh-VE-tsi', ipa: '[sohˈvetʃi]', sl: 'substantiivi, maskuliini', huom: 'tomar sorvete = syödä jäätelöä; espanjan helado' },
    'cais': { fi: 'laituri', aa: 'KAIS', ipa: '[kajs]', sl: 'substantiivi, maskuliini' },
    'amou': { fi: 'rakasti', aa: 'a-MOU', ipa: '[aˈmow]', sl: 'verbi, perfekti', huom: 'perusmuoto {amar}' },
    'parou': { fi: 'pysäytti; pysähtyi', aa: 'pa-ROU', ipa: '[paˈɾow]', sl: 'verbi, perfekti', huom: 'perusmuoto {parar}' },
    // kielioppi
    'comia': { fi: 'söi (tapa)', aa: 'ko-MI-a', ipa: '[koˈmiɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {comer}' },
    'partia': { fi: 'lähti (tapa)', aa: 'pah-TSI-a', ipa: '[pahˈtʃiɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {partir}' },
    'partir': { fi: 'lähteä', aa: 'pah-TSIH', ipa: '[pahˈtʃih]', sl: 'verbi, perusmuoto' },
    'falavam': { fi: 'puhuivat (tapa)', aa: 'fa-LA-vãu', ipa: '[faˈlavɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {falar}' },
    'comiam': { fi: 'söivät (tapa)', aa: 'ko-MI-ãu', ipa: '[koˈmiɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {comer}' },
    'partiam': { fi: 'lähtivät (tapa)', aa: 'pah-TSI-ãu', ipa: '[pahˈtʃiɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {partir}' },
    'falávamos': { fi: 'puhuimme (tapa)', aa: 'fa-LA-va-mus', ipa: '[faˈlavɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {falar}' },
    'comíamos': { fi: 'söimme (tapa)', aa: 'ko-MI-a-mus', ipa: '[koˈmiɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {comer}' },
    'partíamos': { fi: 'lähdimme (tapa)', aa: 'pah-TSI-a-mus', ipa: '[pahˈtʃiɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {partir}' },
    'tínhamos': { fi: 'meillä oli', aa: 'TSĨ-nja-mus', ipa: '[ˈtʃĩɲɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ter}' },
    'tinham': { fi: 'heillä oli', aa: 'TSĨ-njãu', ipa: '[ˈtʃĩɲɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ter}' },
    'vinha': { fi: 'tuli (tapa)', aa: 'VĨ-nja', ipa: '[ˈvĩɲɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {vir}' },
    'vínhamos': { fi: 'tulimme (tapa)', aa: 'VĨ-nja-mus', ipa: '[ˈvĩɲɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {vir}' },
    'vinham': { fi: 'tulivat (tapa)', aa: 'VĨ-njãu', ipa: '[ˈvĩɲɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {vir}' },
    'punha': { fi: 'pani (tapa)', aa: 'PŨ-nja', ipa: '[ˈpũɲɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto {pôr}' },
    'púnhamos': { fi: 'panimme (tapa)', aa: 'PŨ-nja-mus', ipa: '[ˈpũɲɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {pôr}' },
    'punham': { fi: 'panivat (tapa)', aa: 'PŨ-njãu', ipa: '[ˈpũɲɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {pôr}' },
    'íamos': { fi: 'menimme (tapa)', aa: 'I-a-mus', ipa: '[ˈiɐmus]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ir}' },
    'iam': { fi: 'menivät (tapa)', aa: 'I-ãu', ipa: '[ˈiɐ̃w]', sl: 'verbi, imperfekti', huom: 'perusmuoto {ir}' },
    'antigamente': { fi: 'ennen, ennen vanhaan', aa: 'ã-tsi-ga-MẼ-tsi', ipa: '[ɐ̃tʃiɡɐˈmẽtʃi]', sl: 'adverbi', huom: 'imperfektin aikasana: Antigamente, a gente nadava todo dia' },
    'época': { fi: 'aika, kausi; aikakausi', aa: 'E-po-ka', ipa: '[ˈɛpokɐ]', sl: 'substantiivi, feminiini' },
    'naquela época': { fi: 'siihen aikaan', aa: 'na-KE-la E-po-ka', ipa: '[naˈkɛlɐ ˈɛpokɐ]', sl: 'ilmaus', huom: 'naquela = em + aquela' },
    'quando eu era criança': { fi: 'kun olin lapsi', aa: 'KUÃ-du EU E-ra kri-Ã-sa', ipa: '[ˈkwɐ̃du ew ˈɛɾɐ kɾiˈɐ̃sɐ]', sl: 'ilmaus' },
    'nadei': { fi: 'uin', aa: 'na-DEI', ipa: '[naˈdej]', sl: 'verbi, perfekti', huom: 'perusmuoto {nadar}' },
    'chalé': { fi: 'mökki, pieni talo', aa: 'sha-LE', ipa: '[ʃaˈlɛ]', sl: 'substantiivi, maskuliini' },
    'casa de campo': { fi: 'maalaistalo, kesämökki', aa: 'KA-za di KÃ-pu', ipa: '[ˈkazɐ dʒi ˈkɐ̃pu]', sl: 'ilmaus' },
    'esquiava': { fi: 'hiihti', aa: 'es-ki-A-va', ipa: '[eskiˈavɐ]', sl: 'verbi, imperfekti', huom: 'perusmuoto esquiar' },
    'quentinha': { fi: 'lämmin (feminiini, kodikas)', aa: 'kẽ-TSĨ-nja', ipa: '[kẽˈtʃĩɲɐ]', sl: 'adjektiivi, feminiini', huom: 'quente + -inha, hellittelymuoto' },
    'correndo': { fi: 'juosten', aa: 'ko-HẼ-du', ipa: '[koˈhẽdu]', sl: 'verbi, gerundi', huom: 'perusmuoto {correr}' }
    // SANAT>>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kertoa, millaista ennen oli ja mitä oli tapana tehdä: <span class="pt">Quando eu era criança, eu morava…</span></li>
  <li>Osaat puhua lomasta: <span class="pt">Tô de férias</span>, <span class="pt">praia</span>, <span class="pt">mar</span>, <span class="pt">sorvete</span>.</li>
  <li>Selviät poliisin tarkastuksesta: <span class="pt">documento</span>, <span class="pt">carteira de motorista</span>, <span class="pt">multa</span>.</li>
</ul>
<p data-paikka="korppoo">Seuraavana kesänä Maian perhe vierailee Suomessa. He viettävät aikaa mökillä Korppoossa ja käyvät Hangossa. Jay tulkkaa Purjolle ja Kouvoselle, ja Kouvonen ajaa kuten aina.</p>

<!-- O1 Dialogi 1 → T1 -->
<section class="osio" data-paikka="korppoo">
  <h2>Dialogi 1: No chalé em Korppoo</h2>
  <p class="ohje">Kuuntele ensin. Mökin laiturilla puhutaan lapsuudesta ja siitä, millaista ennen oli. Jay tekee espanjan virheen sanalla <span class="pt">iba</span>: huomaa, miten Maia korjaa sen. Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi 1">
    <p class="s" data-h="kertoja" data-fi="Heinäkuu, Korppoo. Kello oli yksitoista illalla, mutta taivas oli vielä valoisa.">Julho, em Korppoo. Eram onze da noite, mas o céu ainda estava claro.</p>
    <p class="s" data-h="marta" data-fi="Kuinka kaunista! Brasiliassa on jo pimeää yhdeltätoista illalla.">Que coisa linda! No Brasil, às onze da noite já está escuro.</p>
    <p class="s" data-h="walker" data-fi="Kun olin lapsi, kalastin isäni kanssa joka sunnuntai.">Quando eu era criança, eu pescava com o meu pai todo domingo.</p>
    <p class="s" data-h="kertoja" data-fi="Jay tulkkasi Purjolle, joka kuunteli kaiken tarkasti.">O Jay traduziu pra Purjo, que ouvia tudo com muita atenção.</p>
    <p class="s" data-h="purjo" data-fi="Mitä kuuluu? Kiitos!">Tudo bem? Obrigada!</p>
    <p class="s" data-h="marta" data-fi="Oikein hyvin, rouva Purjo! Entä sinä, Jay? Mitä sinä teit pienenä?">Muito bem, dona Purjo! E você, Jay? O que você fazia quando era pequeno?</p>
    <p class="s" data-h="jay" data-fi="Minä asuin Espoossa. Leikin metsässä veljeni kanssa.">Eu morava em Espoo. Eu brincava na floresta com o meu irmão.</p>
    <p class="s" data-h="walker" data-fi="Entä veljesi? Millainen hän oli?">E o seu irmão? Como ele era?</p>
    <p class="s" data-h="jay" data-fi="Kouvonen oli jo silloin vaarallinen. Hän ajoi polkupyörällä tosi lujaa eikä koskaan pysähtynyt!">O Kouvonen já era perigoso. Ele andava de bicicleta rapidíssimo e nunca parava!</p>
    <p class="s" data-h="marta" data-fi="Entä äitisi?">E a sua mãe?</p>
    <p class="s" data-h="jay" data-fi="Äitini oli sairaanhoitaja. Hänellä oli aina suunnitelma kaikkeen.">A minha mãe era enfermeira. Ela sempre tinha um plano pra tudo.</p>
    <p class="s" data-h="marta" data-fi="Minä olin sosiaalityöntekijä. Meidän kotimme oli aina täynnä ihmisiä.">Eu era assistente social. A nossa casa estava sempre cheia de gente.</p>
    <p class="s" data-h="walker" data-fi="Voi että, kun on ikävä sitä aikaa!">Nó, que saudade daquela época!</p>
    <p class="s" data-h="anderson" data-fi="Minä katsoin Leijonakuningasta joka viikko. Ja katson vieläkin!">Eu via O Rei Leão toda semana. E eu ainda vejo!</p>
    <p class="s" data-h="walker" data-fi="Mitä te teitte täällä Suomessa kesällä?">E aqui na Finlândia, o que vocês faziam no verão?</p>
    <p class="s" data-h="jay" data-fi="Me käytiin saunassa joka päivä. (espanjalainen muoto)">A gente iba à sauna todo dia.</p>
    <p class="s" data-h="maia" data-fi="Iba? Portugaliksi se on ”ia”: a gente ia.">Iba? Em português é “ia”: a gente ia.</p>
    <p class="s" data-h="jay" data-fi="Me käytiin saunassa joka päivä ja uitiin sen jälkeen meressä.">A gente ia à sauna todo dia e depois nadava no mar.</p>
    <p class="s" data-h="marta" data-fi="Meressä? Eikö vesi ollut jääkylmää?">No mar? A água não estava gelada?</p>
    <p class="s" data-h="jay" data-fi="Oli! Mutta sauna oli tulikuuma, emmekä tunteneet mitään.">Estava! Mas a sauna era quentíssima, e a gente não sentia nada.</p>
    <p class="s" data-h="kertoja" data-fi="Kukaan ei mennyt nukkumaan. Yö ei tullut koskaan pimeäksi.">Ninguém foi dormir. A noite nunca ficou escura.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="criança, brincava, nadava, saudade, mar, era">
      <p>Walker: <span class="pt">Quando eu era</span> <span class="aukko" data-oikea="criança"></span><span class="pt">, eu pescava com o meu pai todo domingo.</span></p>
      <p>Jay: <span class="pt">Eu morava em Espoo. Eu</span> <span class="aukko" data-oikea="brincava"></span> <span class="pt">na floresta com o meu irmão.</span></p>
      <p>Jay: (ui) <span class="pt">A gente ia à sauna todo dia e depois</span> <span class="aukko" data-oikea="nadava"></span> <span class="pt">no mar.</span></p>
      <p>Walker: <span class="pt">Nó, que</span> <span class="aukko" data-oikea="saudade|saudades"></span> <span class="pt">daquela época!</span></p>
    </div>
  </div>
</section>

<!-- O2 Imperfekti: muodot. Tehtävä T2 on O3:n jälkeen (Tottakain arvio l20: T2 käyttää O3:n sanoja). -->
<section class="osio" data-paikka="korppoo">
  <h2>Imperfekti: muodot</h2>
  <p>Portugalin <span class="pt">perfeito</span> = suomen imperfekti (tein, menin); portugalin <span class="pt">imperfeito</span> = tein ennen, tapanani oli. Usein <span class="pt">perfeito</span> vastaa myös suomen perfektiä (olen syönyt): portugali ei tarvitse apuverbiä. <span class="pt">Já comi</span> = söin jo / olen jo syönyt. Tällä kurssilla nimet ovat perfekti (jaksot 16–19) ja imperfekti (tämä jakso).</p>
  <table class="taivutus">
    <tr><td>kurssin ”perfekti” (jaksot 16–19)</td><td>söin, menin</td><td><span class="pt">perfeito</span></td></tr>
    <tr><td>kurssin ”imperfekti” (tämä jakso)</td><td>tein tapanani, oli tapana</td><td><span class="pt">imperfeito</span></td></tr>
  </table>
  <p>Suomen kieliopin imperfekti (söin) = tämän kurssin perfekti.</p>
  <p>Imperfekti on lähes säännöllinen. -ar-verbit saavat päätteen <b>-ava</b>: <span class="pt">eu falava</span>, <span class="pt">você falava</span>, <span class="pt">eles falavam</span>; <span class="pt">brincar</span> → <span class="pt">brincava</span>. -er- ja -ir-verbit saavat päätteen <b>-ia</b>: <span class="pt">comia</span>, <span class="pt">dormia</span>. Eu- ja você-muoto ovat samat, ja <span class="pt">a gente</span> taipuu kuten <span class="pt">você</span>: <span class="pt">a gente falava</span>. Epäsäännöllisiä on vain neljä: <span class="pt">ser</span> → <span class="pt">era</span>, <span class="pt">ter</span> → <span class="pt">tinha</span>, <span class="pt">vir</span> → <span class="pt">vinha</span>, <span class="pt">pôr</span> → <span class="pt">punha</span>. <span class="pt">Ir</span> ja <span class="pt">ver</span> ovat säännöllisiä: <span class="pt">ia</span>, <span class="pt">via</span>.</p>
  <p>Espanjan <span class="es-sana" lang="es">-aba</span> on portugaliksi -ava ja <span class="es-sana" lang="es">-ía</span> on -ia. Espanjassa <span class="es-sana" lang="es">ir</span> ja <span class="es-sana" lang="es">ver</span> ovat epäsäännöllisiä (<span class="es-sana" lang="es">iba, veía</span>), portugalissa säännöllisiä: <span class="pt">ia</span> (ei <span class="es-sana" lang="es">iba</span>, kuten Jay sanoi) ja <span class="pt">via</span>.</p>
  <table class="taivutus">
    <tr><th>perusmuoto</th><th>eu, você, a gente</th><th>nós</th><th>vocês, eles</th></tr>
    <tr><td><span class="pt">falar</span></td><td><span class="pt">falava</span></td><td><span class="pt">falávamos</span></td><td><span class="pt">falavam</span></td></tr>
    <tr><td><span class="pt">comer</span></td><td><span class="pt">comia</span></td><td><span class="pt">comíamos</span></td><td><span class="pt">comiam</span></td></tr>
    <tr><td><span class="pt">dormir</span></td><td><span class="pt">dormia</span></td><td><span class="pt">dormíamos</span></td><td><span class="pt">dormiam</span></td></tr>
    <tr><td><span class="pt">ser</span></td><td><span class="pt">era</span></td><td><span class="pt">éramos</span></td><td><span class="pt">eram</span></td></tr>
    <tr><td><span class="pt">ter</span></td><td><span class="pt">tinha</span></td><td><span class="pt">tínhamos</span></td><td><span class="pt">tinham</span></td></tr>
    <tr><td><span class="pt">vir</span></td><td><span class="pt">vinha</span></td><td><span class="pt">vínhamos</span></td><td><span class="pt">vinham</span></td></tr>
    <tr><td><span class="pt">pôr</span></td><td><span class="pt">punha</span></td><td><span class="pt">púnhamos</span></td><td><span class="pt">punham</span></td></tr>
    <tr><td><span class="pt">ir</span> (säännöllinen)</td><td><span class="pt">ia</span></td><td><span class="pt">íamos</span></td><td><span class="pt">iam</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-sanakuva="lapsi" data-fi="Kun olin lapsi, asuin pienessä kaupungissa.">Quando eu era criança, eu morava numa cidade pequena.</li>
    <li class="s" data-sanakuva="meri" data-fi="Leikimme kadulla ja uimme meressä joka päivä.">A gente brincava na rua e nadava no mar todo dia.</li>
    <li class="s" data-sanakuva="bussi" data-fi="Isäni oli kuljettaja ja ajoi bussia.">O meu pai era motorista e dirigia um ônibus.</li>
    <li class="s" data-sanakuva="ranta" data-fi="Kesällä menimme rannalle ja söimme jäätelöä.">No verão, a gente ia à praia e tomava sorvete.</li>
  </ul>
</section>

<!-- O3 Milloin imperfekti? antigamente, naquela época; perfekti vai imperfekti → T2, T3 -->
<section class="osio" data-paikka="korppoo">
  <h2>Milloin imperfekti? antigamente, naquela época</h2>
  <p>Imperfektillä kerrotaan, millaista oli ja mitä oli tapana tehdä. Siihen kuuluvat aikasanat <span class="pt">antigamente</span> (ennen, ennen vanhaan), <span class="pt">naquela época</span> (siihen aikaan), <span class="pt">todo dia</span> ja <span class="pt">sempre</span> (jakso 13) sekä <span class="pt">quando eu era criança</span> (kun olin lapsi). Perfekti kertoo yksittäisen tapahtuman: <span class="pt">Ontem eu nadei no mar.</span> Kysy itseltäsi: voinko lisätä lauseeseen ”joka päivä” tai ”siihen aikaan”? Jos voin, käytä imperfektiä. Usein lauseessa on molemmat: imperfekti on tausta, perfekti tapahtuma.</p>
  <p>Sama kahtiajako on espanjassa: <span class="es-sana" lang="es">antes nadaba, ayer nadé</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Ennen menimme rannalle joka kesä.">Antigamente, a gente ia à praia todo verão.</li>
    <li class="s" data-fi="Siihen aikaan minulla ei ollut kännykkää.">Naquela época, eu não tinha celular.</li>
    <li class="s" data-fi="Eilen uin meressä, mutta ennen uin joka päivä.">Ontem eu nadei no mar, mas antigamente eu nadava todo dia.</li>
    <li class="s" data-fi="Olin nukkumassa, kun veljeni tuli. (tausta + tapahtuma)">Eu dormia quando o meu irmão chegou.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Imperfekti</h3>
    <p class="ohje">Kirjoita verbi imperfektissä. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Antigamente, a gente</span> <span class="aukko" data-oikea="morava"></span> <span class="pt">no centro.</span> (morar)</p>
      <p><span class="pt">Naquela época, eles</span> <span class="aukko" data-oikea="brincavam"></span> <span class="pt">na praia todo dia.</span> (brincar)</p>
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="nadava"></span> <span class="pt">no mar quando era pequeno?</span> (nadar)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Tapa vai yksi tapahtuma?</h3>
    <p class="ohje">Kirjoita verbi imperfektissä, kun lause kertoo tavasta, ja <span class="pt">perfeito</span>-muodossa (söin, tanssin), kun se kertoo yhdestä tapahtumasta. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Quando eu era criança, eu</span> <span class="aukko" data-oikea="ia"></span> <span class="pt">à praia todo domingo.</span> (ir)</p>
      <p><span class="pt">Ontem eu</span> <span class="aukko" data-oikea="fui"></span> <span class="pt">à praia com os meus filhos.</span> (ir)</p>
      <p><span class="pt">Ontem a gente</span> <span class="aukko" data-oikea="nadou"></span> <span class="pt">no mar.</span> (nadar)</p>
    </div>
  </div>
</section>

<!-- O4 Muistelu: contar, saudade → T4 -->
<section class="osio" data-paikka="korppoo">
  <h2>Muistelu: contar, saudade</h2>
  <p>Brasilialaiset kysyvät mielellään, millaista ennen oli: <span class="pt">Me conta!</span> (kerro minulle!) ja <span class="pt">Conta como era!</span> (kerro, millaista oli!). <span class="pt">Contar</span> on kertoa ja myös laskea. <span class="pt">Saudade</span> on ikävä ja kaipaus: <span class="pt">Que saudade!</span> (voi että on ikävä!) ja <span class="pt">Tô com saudade de vocês</span> (minulla on ikävä teitä). Brasilialainen perhe sanoo sen joka hyvästelyssä ja jälleennäkemisessä, kuten Walker dialogissa.</p>
  <p>Espanjan <span class="es-sana" lang="es">contar</span> on sama; sanalle <span class="pt">saudade</span> ei ole yhtä espanjan vastinetta, ja lähin on <span class="es-sana" lang="es">echar de menos</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Kerro, millainen kaupunkisi oli siihen aikaan?">Me conta, como era a sua cidade naquela época?</li>
    <li class="s" data-fi="Voi että on ikävä! Minulla on ikävä teitä.">Que saudade! Tô com saudade de vocês.</li>
    <li class="s" data-fi="Minulla on ikävä Brasiliaa ja pão de queijoa.">Tô com saudade do Brasil e do pão de queijo.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t20-1" data-alt="Piirros: kesäpäivä, ikkunasta paistaa aurinko. Purjo seisoo avoimella ovella kädet ilmassa ja hymyilee. Hänen edessään ovat Anderson punaisessa lippiksessä, Marta ja Walker, ja heidän takanaan Maia ja Jay."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Mitä sanot?</h3>
    <p class="ohje">Kirjoita koko lause. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(<span class="pt">contar</span>) Pyydä ystävää kertomaan, millaista hänen lapsuudessaan oli. <span class="aukko" data-oikea="Me conta como era!|Conta como era!|Me conte como era!|Conte como era!|Me conta como era quando você era criança!|Conta como era quando você era criança!|Me conte como era quando você era criança!|Me conta como era quando cê era criança!|Conta como era quando cê era criança!|Me conta como era quando ocê era criança!|Me conta como era naquela época!|Conta como era naquela época!|Me conta como era antigamente!|Conta como era antigamente!|Como era? Me conta!|Como era naquela época? Me conta!|Como era quando você era criança? Me conta!|Me conta como era quando você era pequeno!|Me conta como era quando você era pequena!|Conta como era quando você era pequeno!|Conta como era quando você era pequena!|Me conte como era quando você era pequeno!|Me conte como era quando você era pequena!|Me conta como era quando cê era pequeno!|Me conta como era quando cê era pequena!|Conta como era quando cê era pequeno!|Conta como era quando cê era pequena!|Me conta como era quando ocê era pequeno!|Me conta como era quando ocê era pequena!|Como era quando você era pequeno? Me conta!|Como era quando você era pequena? Me conta!" data-lahes="Me fala como era!|Fala como era!|Me fale como era!|Fale como era!|Me diz como era!|Diz como era!|Me diga como era!|Diga como era!|Me fala como era quando você era criança!|Fala como era quando você era criança!|Me diz como era quando você era criança!|Diz como era quando você era criança!|Me fala como era quando cê era criança!|Me diz como era quando cê era criança!|Me fala como era naquela época!|Me diz como era naquela época!|Me fala como era antigamente!|Me diz como era antigamente!|Como era? Me fala!|Como era? Me diz!|Me fala como era quando você era pequeno!|Me fala como era quando você era pequena!|Me diz como era quando você era pequeno!|Me diz como era quando você era pequena!" data-kohde="contar"></span></p>
      <p>Sano ystävälle, että sinulla on ikävä häntä. <span class="aukko" data-oikea="Tô com saudade de você.|Estou com saudade de você.|Eu tô com saudade de você.|Eu estou com saudade de você.|Tô com saudades de você.|Estou com saudades de você.|Eu tô com saudades de você.|Eu estou com saudades de você.|Que saudade de você!|Que saudades de você!|Sinto saudade de você.|Sinto saudades de você.|Eu sinto saudade de você.|Eu sinto saudades de você." data-lahes="Sinto falta de você.|Eu sinto falta de você.|Sinto sua falta.|Eu sinto sua falta.|Sinto a sua falta.|Eu sinto a sua falta.|Tô sentindo falta de você.|Estou sentindo falta de você." data-kohde="saudade"></span></p>
    </div>
  </div>
</section>

<!-- O5 Dialogi 2 → T5 -->
<section class="osio" data-paikka="hanko">
  <h2>Dialogi 2: A caminho de Hanko</h2>
  <p class="ohje">Lauantaina matka jatkuu Hankoon. Kouvonen ajaa, ja Jay tulkkaa, mitä poliisi sanoo. Kertomuksessa on sekä taustaa (<span class="pt">dirigia, era, estava</span>) että tapahtumia (<span class="pt">apareceu, pediu, deu</span>). Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi 2">
    <p class="s" data-h="kertoja" data-fi="Lauantaina matkalla Hankoon. Kouvonen ajoi, ja hän ajoi tosi lujaa, kuten aina.">Sábado, a caminho de Hanko. O Kouvonen dirigia, e dirigia muito rápido, como sempre.</p>
    <p class="s" data-h="walker" data-fi="Jay, ajaako veljesi kuin Mateus?">Jay, o seu irmão dirige como o Mateus?</p>
    <p class="s" data-h="jay" data-fi="Ei yhtään! Mateus ajaa hitaasti. Kouvonen ei tiedä, mitä se on.">Nem um pouco! O Mateus dirige devagar. O Kouvonen não sabe o que é isso.</p>
    <p class="s" data-h="kertoja" data-fi="Yhtäkkiä auton takana ilmestyi sininen valo.">De repente, uma luz azul apareceu atrás do carro.</p>
    <p class="s" data-h="maia" data-fi="Jay, se on poliisi!">Jay, é a polícia!</p>
    <p class="s" data-h="kertoja" data-fi="Poliisi pyysi papereita. Kouvonen puhui ja puhui ja puhui…">O policial pediu os documentos. O Kouvonen falava, falava, falava…</p>
    <p class="s" data-h="marta" data-fi="Jay, sano hänelle, että me olemme lomalla!">Jay, fala pra ele que a gente tá de férias!</p>
    <p class="s" data-h="walker" data-fi="Mitä poliisi sanoo, Jay?">O que o policial está dizendo, Jay?</p>
    <p class="s" data-h="jay" data-fi="Hän sanoo, että rajoitus oli kahdeksankymmentä ja Kouvonen ajoi sataakymmentä!">Ele diz que o limite era oitenta, e o Kouvonen estava a cento e dez!</p>
    <p class="s" data-h="marta" data-fi="Sataakymmentä?! Voi jumala!">Cento e dez?! Meu Deus!</p>
    <p class="s" data-h="jay" data-fi="Nyt Kouvonen sanoo, ettei hän nähnyt kylttiä.">Agora o Kouvonen diz que não via a placa.</p>
    <p class="s" data-h="maia" data-fi="Uskooko poliisi?">E o policial acredita?</p>
    <p class="s" data-h="jay" data-fi="Ei. Hän sanoo, että kyltti oli valtava ja päivä oli kirkas.">Não. Ele diz que a placa era enorme e que o dia estava claro.</p>
    <p class="s" data-h="walker" data-fi="Kysy, pitääkö hän huuliharpusta! Voin soittaa kappaleen!">Pergunta se ele gosta de gaita de boca! Eu posso tocar uma música!</p>
    <p class="s" data-h="jay" data-fi="Herra Walker, nyt ei ole hyvä hetki!">Seu Walker, essa não é uma boa hora!</p>
    <p class="s" data-h="kertoja" data-fi="Poliisi antoi Kouvoselle sakon ja sanoi yhden lauseen suomeksi.">O policial deu uma multa pro Kouvonen e disse uma frase em finlandês.</p>
    <p class="s" data-h="maia" data-fi="Mitä hän sanoi?">O que ele disse?</p>
    <p class="s" data-h="jay" data-fi="Hän sanoi: ”Hyvää matkaa. Ja hitaasti, kiitos!”">Ele disse: “Boa viagem. E devagar, por favor!”</p>
    <p class="s" data-h="kouvonen" data-fi="Hitaasti! Hitaasti!">Devagar! Devagar!</p>
    <p class="s" data-h="kertoja" data-fi="Kymmenen minuuttia myöhemmin Kouvonen ajoi taas sataa.">Dez minutos depois, o Kouvonen já dirigia a cem de novo.</p>
    <p class="s" data-h="walker" data-fi="Minä menen mieluummin polkupyörällä!">Eu prefiro ir de bicicleta!</p>
    <p class="s" data-h="kertoja" data-fi="Hangossa kaikki kävelivät rannalla ja söivät jäätelöä. Walker soitti laiturilla huuliharppua, ja koko Suomi rakasti sitä.">Em Hanko, todo mundo caminhou na praia e tomou sorvete. O Walker tocou gaita de boca no cais, e a Finlândia inteira amou.</p>
  </div>
  <p>Kouvosen <span class="pt">não via a placa</span> = ei nähnyt kylttiä ajon aikana (imperfekti, tausta); yhdestä hetkestä sanotaan tavallisesti <span class="pt">Não vi a placa</span>.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="policial, férias, placa, multa, sorvete, documentos">
      <p>(poliisi) <span class="pt">O</span> <span class="aukko" data-oikea="policial"></span> <span class="pt">pediu os documentos.</span></p>
      <p>(lomalla) <span class="pt">Jay, fala pra ele que a gente tá de</span> <span class="aukko" data-oikea="férias"></span>!</p>
      <p>(kylttiä) <span class="pt">Agora o Kouvonen diz que não via a</span> <span class="aukko" data-oikea="placa"></span>.</p>
      <p>(sakon) <span class="pt">O policial deu uma</span> <span class="aukko" data-oikea="multa"></span> <span class="pt">pro Kouvonen.</span></p>
    </div>
  </div>
</section>

<!-- O6 Poliisin tarkastus Brasiliassa: esimerkki Belo Horizontesta, ei tarinaa → T6 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Poliisin tarkastus: documento, carteira de motorista, multa, placa</h2>
  <p>Brasiliassa poliisi pysäyttää autoja tarkastukseen, jota sanotaan <span class="pt">blitz</span>. <span class="pt">O policial</span> on poliisi ihmisenä; <span class="pt">a polícia</span> (jakso 17) on laitos. Poliisi pyytää: <span class="pt">Documento, por favor</span> (henkilöpaperi; <span class="pt">o documento</span> on mikä tahansa virallinen paperi) ja <span class="pt">a carteira de motorista</span> (ajokortti; <span class="pt">carteira</span>, jakso 17). Ylinopeudesta tai siitä, ettei noudata kylttiä (<span class="pt">a placa</span>), tulee sakko, <span class="pt">a multa</span>.</p>
  <p>Espanjan <span class="es-sana" lang="es">multa</span> ja <span class="es-sana" lang="es">placa</span> ovat samat; <span class="es-sana" lang="es">carné de conducir</span> on portugaliksi <span class="pt">carteira de motorista</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Tarvitaanko henkilöpaperia? (hotellin vastaanotossa)">Precisa de documento?</li>
  </ul>
  <p class="ohje">Esimerkki Belo Horizontesta (ei tarinaa):</p>
  <p class="s" data-h="poliisi" data-fi="Hyvää iltaa. Henkilöpaperi ja ajokortti, kiitos.">Boa noite. Documento e carteira de motorista, por favor.</p>
  <p class="s" data-h="kuljettaja" data-fi="Tässä. Auto on vuokrattu: olen lomalla.">Tá aqui. O carro é alugado: eu tô de férias.</p>
  <p class="s" data-h="poliisi" data-fi="Ettekö nähnyt kylttiä? Täällä rajoitus on 40.">A senhora não viu a placa? Aqui é quarenta.</p>
  <p class="s" data-h="kuljettaja" data-fi="Anteeksi, en nähnyt. Saanko sakon?">Desculpa, não vi. Vou ter multa?</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Tarkastuksessa ja hotellissa</h3>
    <p class="ohje">Kirjoita koko lause. Suluissa on vihje.</p>
    <div class="aukot">
      <p>Poliisi pyytää ajokorttia. Ojenna se ja sano: Tässä on ajokorttini. <span class="aukko" data-oikea="Tá aqui a minha carteira de motorista.|Aqui está a minha carteira de motorista.|Aqui tá a minha carteira de motorista.|Está aqui a minha carteira de motorista.|A minha carteira de motorista tá aqui.|A minha carteira de motorista está aqui.|Minha carteira de motorista tá aqui.|Minha carteira de motorista está aqui.|Tá aqui minha carteira de motorista.|Aqui está minha carteira de motorista.|Aqui tá minha carteira de motorista.|Está aqui minha carteira de motorista.|Tá aqui a carteira de motorista.|Aqui está a carteira de motorista.|Aqui tá a carteira de motorista.|Esta é a minha carteira de motorista.|Esta é minha carteira de motorista.|Essa é a minha carteira de motorista.|Essa é minha carteira de motorista." data-lahes="Tá aqui a minha carteira.|Aqui está a minha carteira.|Aqui tá a minha carteira.|Está aqui a minha carteira.|A minha carteira tá aqui.|A minha carteira está aqui.|Minha carteira tá aqui.|Minha carteira está aqui.|Tá aqui minha carteira.|Aqui está minha carteira.|Aqui tá minha carteira.|Está aqui minha carteira.|Tá aqui a carteira.|Aqui está a carteira.|Aqui tá a carteira.|Esta é a minha carteira.|Esta é minha carteira.|Essa é a minha carteira.|Essa é minha carteira." data-kohde="carteira de motorista"></span></p>
      <p>(älä käytä sanaa <span class="pt">passaporte</span>) Olet hotellin vastaanotossa. Kysy, tarvitaanko henkilöpaperia. <span class="aukko" data-oikea="Precisa de documento?|Precisa do documento?|Precisa de um documento?|Precisa de documentos?|Precisa dos documentos?|Precisa do meu documento?|Precisa de documento aqui?|Precisa de um documento aqui?|Preciso de documento?|Eu preciso de documento?|Você precisa de documento?|Cê precisa de documento?|Vocês precisam de documento?|Precisam de documento?" data-lahes="Precisa de passaporte?|Precisa do passaporte?|Precisa de um passaporte?|Precisa de passaportes?|Precisa dos passaportes?|Precisa do meu passaporte?|Precisa de passaporte aqui?|Precisa de um passaporte aqui?|Preciso de passaporte?|Eu preciso de passaporte?|Você precisa de passaporte?|Cê precisa de passaporte?|Vocês precisam de passaporte?|Precisam de passaporte?" data-kohde="documento"></span></p>
      <p>Sano poliisille, ettet nähnyt kylttiä. <span class="aukko" data-oikea="Não vi a placa.|Eu não vi a placa.|Não via a placa.|Eu não via a placa."></span></p>
    </div>
  </div>
</section>

<!-- O7 Loma, ranta ja meri → T7 -->
<section class="osio" data-paikka="hanko">
  <h2>Loma, ranta ja meri: férias, praia, mar, sorvete</h2>
  <p>Loma on aina monikossa: <span class="pt">as férias</span>. <span class="pt">Tô de férias</span> = olen lomalla; <span class="pt">nas férias</span> = lomalla. Kun brasilialainen puhuu lomasta, hän puhuu usein rannasta: <span class="pt">a praia</span> (uimaranta, ranta) ja <span class="pt">o mar</span> (meri). Minas Geraisissa ei ole merta, joten rannalle ajetaan lomalla toiseen osavaltioon. <span class="pt">Dá pra nadar aqui?</span> = Voiko täällä uida? Jäätelö on <span class="pt">o sorvete</span>, ja sitä ”otetaan”: <span class="pt">tomar sorvete</span>.</p>
  <p>Espanjan <span class="es-sana" lang="es">vacaciones</span> on portugaliksi <span class="pt">férias</span>, ja <span class="es-sana" lang="es">helado</span> on <span class="pt">sorvete</span> (<span class="pt">gelado</span> on jääkylmä, jakso 16).</p>
  <ul class="esim">
    <li class="s" data-fi="Olen lomalla! Huomenna menen rannalle.">Tô de férias! Amanhã eu vou à praia.</li>
    <li class="s" data-fi="Voiko täällä uida? – Voi, mutta meri on kylmä.">Dá pra nadar aqui? – Dá, mas o mar tá frio.</li>
    <li class="s" data-fi="On liian kuuma: otetaanko jäätelöt?">Tá calor demais: vamos tomar um sorvete?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Lomalla</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suomi on sulkeissa.</p>
    <div class="aukot">
      <p>(lomalla) <span class="pt">Não trabalho esta semana: tô de</span> <span class="aukko" data-oikea="férias"></span>.</p>
      <p>(jäätelöä) <span class="pt">Na praia, a gente tomava</span> <span class="aukko" data-oikea="sorvete"></span> <span class="pt">todo dia.</span></p>
    </div>
  </div>
</section>

<!-- O8 Martan albumi (G8) → T8, T9 -->
<section class="osio" data-paikka="korppoo">
  <h2>Martan albumi</h2>
  <p class="ohje">Kotona Belo Horizontessa Marta kirjoitti kesän kuviin kuvatekstit. Selaa albumia ja lue tekstit: ne kertovat, mitä kesällä oli tapana tehdä.</p>
  <div class="albumi" data-otsikko="Verão na Finlândia">
    <figure data-kuva="korppoo" data-hahmot="walker" data-h="marta" data-fi="Korppoossa Walker kalasti joka aamu."><figcaption>Em Korppoo, o Walker pescava todas as manhãs.</figcaption></figure>
    <figure data-kuva="korppoo" data-hahmot="jay,maia" data-h="marta" data-fi="Illalla mentiin saunaan ja sitten uitiin meressä."><figcaption>À noite, a gente ia pra sauna e depois nadava no mar.</figcaption></figure>
    <figure data-kuva="hanko" data-hahmot="anderson" data-h="marta" data-fi="Hangossa Anderson leikki rannalla ja söi jäätelöä."><figcaption>Em Hanko, o Anderson brincava na praia e tomava sorvete.</figcaption></figure>
    <figure data-kuva="korppoo" data-hahmot="jay" data-h="marta" data-fi="Entä Jay? Hän käänsi kaiken ja oli hyvin onnellinen."><figcaption>E o Jay? Ele traduzia tudo e era muito feliz.</figcaption></figure>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Albumi</h3>
    <p class="ohje">Vastaa albumin perusteella. Kirjoita puuttuva sana.</p>
    <div class="aukot">
      <p><span class="pt">Depois da sauna, a gente nadava no</span> <span class="aukko" data-oikea="mar"></span>.</p>
      <p><span class="pt">Em Hanko, o Anderson brincava na</span> <span class="aukko" data-oikea="praia"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>9. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause jakson sanoin.</p>
    <div class="kaanna" data-oikea="Quando eu era criança, eu morava na Finlândia.|Quando eu era criança, morava na Finlândia.|Quando era criança, eu morava na Finlândia.|Quando era criança, morava na Finlândia.|Eu morava na Finlândia quando eu era criança.|Eu morava na Finlândia quando era criança.|Morava na Finlândia quando eu era criança.|Morava na Finlândia quando era criança.|Quando eu era pequeno, eu morava na Finlândia.|Quando eu era pequena, eu morava na Finlândia.|Quando eu era pequeno, morava na Finlândia.|Quando eu era pequena, morava na Finlândia.|Quando era pequeno, eu morava na Finlândia.|Quando era pequena, eu morava na Finlândia.|Quando era pequeno, morava na Finlândia.|Quando era pequena, morava na Finlândia.|Eu morava na Finlândia quando eu era pequeno.|Eu morava na Finlândia quando eu era pequena.|Eu morava na Finlândia quando era pequeno.|Eu morava na Finlândia quando era pequena.|Morava na Finlândia quando eu era pequeno.|Morava na Finlândia quando eu era pequena.|Morava na Finlândia quando era pequeno.|Morava na Finlândia quando era pequena."><p class="fi">Kun olin lapsi, asuin Suomessa.</p><p class="s" data-fi="Kun olin lapsi, asuin Suomessa.">Quando eu era criança, eu morava na Finlândia.</p></div>
    <div class="kaanna" data-oikea="Naquela época, a gente não tinha carro.|Naquela época, a gente não tinha um carro.|Naquela época, nós não tínhamos carro.|Naquela época, nós não tínhamos um carro.|Naquela época, não tínhamos carro.|Naquela época, não tínhamos um carro.|A gente não tinha carro naquela época.|A gente não tinha um carro naquela época.|Nós não tínhamos carro naquela época.|Nós não tínhamos um carro naquela época.|Não tínhamos carro naquela época." data-lahes="Nessa época, a gente não tinha carro.|Nessa época, a gente não tinha um carro.|Nessa época, nós não tínhamos carro.|Nessa época, nós não tínhamos um carro.|Nessa época, não tínhamos carro.|Nessa época, não tínhamos um carro.|A gente não tinha carro nessa época.|A gente não tinha um carro nessa época.|Nós não tínhamos carro nessa época.|Nós não tínhamos um carro nessa época.|Não tínhamos carro nessa época." data-kohde="naquela época"><p class="fi">Siihen aikaan meillä ei ollut autoa.</p><p class="s" data-fi="Siihen aikaan meillä ei ollut autoa.">Naquela época, a gente não tinha carro.</p></div>
    <div class="kaanna" data-oikea="Antigamente, a gente nadava no mar todo dia.|Antigamente, a gente nadava todo dia no mar.|Antigamente, a gente nadava no mar todos os dias.|Antigamente, a gente nadava todos os dias no mar.|Antigamente, nós nadávamos no mar todo dia.|Antigamente, nós nadávamos todo dia no mar.|Antigamente, nadávamos no mar todo dia.|Antigamente, nadávamos todo dia no mar.|Antigamente, nós nadávamos no mar todos os dias.|A gente nadava no mar todo dia antigamente.|Nós nadávamos no mar todo dia antigamente.|Antigamente, nós nadávamos todos os dias no mar.|Antigamente, nadávamos no mar todos os dias.|Antigamente, nadávamos todos os dias no mar.|A gente nadava todo dia no mar antigamente.|Nós nadávamos todo dia no mar antigamente." data-lahes="Antigamente, a gente costumava nadar no mar todo dia.|Antigamente, a gente costumava nadar todo dia no mar.|Antigamente, a gente costumava nadar no mar todos os dias.|Antigamente, nós costumávamos nadar no mar todo dia.|Antigamente, nós costumávamos nadar todo dia no mar.|Antigamente, costumávamos nadar no mar todo dia.|A gente costumava nadar no mar todo dia antigamente.|Nós costumávamos nadar no mar todo dia antigamente.|Antes, a gente costumava nadar no mar todo dia.|Antes, nós costumávamos nadar no mar todo dia.|A gente costumava nadar no mar todo dia.|Nós costumávamos nadar no mar todo dia.|Antes, a gente nadava no mar todo dia.|Antes, a gente nadava todo dia no mar.|Antes, a gente nadava no mar todos os dias.|Antes, a gente nadava todos os dias no mar.|Antes, nós nadávamos no mar todo dia.|Antes, nós nadávamos todo dia no mar.|Antes, nadávamos no mar todo dia.|Antes, nadávamos todo dia no mar.|Antes, nós nadávamos no mar todos os dias.|A gente nadava no mar todo dia antes.|Nós nadávamos no mar todo dia antes.|Antes, nós nadávamos todos os dias no mar.|Antes, nadávamos no mar todos os dias.|Antes, nadávamos todos os dias no mar.|A gente nadava todo dia no mar antes.|Nós nadávamos todo dia no mar antes." data-kohde="antigamente ja imperfekti (nadava)"><p class="fi">Ennen uimme meressä joka päivä.</p><p class="s" data-fi="Ennen uimme meressä joka päivä.">Antigamente, a gente nadava no mar todo dia.</p></div>
  </div>
</section>

<!-- O9 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que você fazia quando era criança?</span></summary>
      <p class="s" data-fi="Minä leikin ulkona ja uin kesällä.">Eu brincava na rua e nadava no verão.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Onde você morava naquela época?</span></summary>
      <p class="s" data-fi="Asuin pienessä talossa lähellä merta.">Eu morava numa casa pequena, perto do mar.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que você faz nas férias?</span></summary>
      <p class="s" data-fi="Lomalla menen rannalle ja syön jäätelöä.">Nas férias, eu vou pra praia e tomo sorvete.</p>
    </details>
  </div>
</section>

<!-- O10 Kulttuuri (kaksi virkettä; pitkä teksti Treinossa) ja loppu -->
<aside class="kulttuuri" data-paikka="hanko">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Korppoo, Hanko ja suomalainen kesä</h3>
  <figure class="kuva" data-kuva="korppoo"></figure>
  <p>Korppoo on saaristokylä Saaristomerellä (nykyään osa Paraisten kaupunkia), ja Hanko on Suomen mantereen eteläisin kaupunki, jossa on pitkiä hiekkarantoja. Etelä-Suomessa kesä- ja heinäkuun yöt ovat valoisia, ja saunasta mennään uimaan järveen tai mereen.</p>
  <figure class="kuva" data-kuva="hanko"></figure>
</aside>

<section class="osio" data-ei-sivulle data-paikka="korppoo">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l20">
      <li>Osaan imperfektin muodot: <span class="pt">falava, comia, era, tinha, ia</span>.</li>
      <li>Osaan valita: imperfekti tavasta ja taustasta, perfekti yhdestä tapahtumasta.</li>
      <li>Osaan muistella ja sanoa <span class="pt">Me conta!</span> ja <span class="pt">Que saudade!</span></li>
      <li>Selviän poliisin tarkastuksesta ja osaan puhua lomasta: <span class="pt">documento, carteira de motorista, férias</span>.</li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l20-treino, G7): 30 kohdetta jakson sanoista (imperfekti 5, perfekti vai imperfekti 3, sanapankki 6,
     poliisi ja kertominen 6, käännös 4, sanelu 2, käännös 4) + kertaus 10 (l19 6, l17 3, l13 1) = 40. Kaikki kirjoitetaan.
     oppija-lukija 14.12.: käännökset kahdessa osassa sanelun molemmin puolin; pequeno/pequena kelpaa criançan rinnalla.
     Tottakain arvio l20: kaksi sanelua (Tr6 ja Tr10 tilalle), Tr7:ssä menneen ajan vihje, Tr22 hyväksyy conte,
     Tr30:sta pois ”inteiro”; passaporte, fala/diz ja ”a polícia deu” saavat vihjeen, eivät hyväksyntää.
     Ei arvioitu: teemasanasto, kotitehtävä ja kulttuuri (lopussa). */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 19, 17 ja 13 sanoja, ja sivun lopussa ovat teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio" data-paikka="korppoo">
  <h2>Jakso 20: imperfekti, muistot, loma ja poliisi</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Imperfekti</h3>
    <p class="ohje">Kirjoita verbi imperfektissä. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Quando eu era criança, eu</span> <span class="aukko" data-oikea="brincava"></span> <span class="pt">na praia.</span> (brincar)</p>
      <p><span class="pt">A gente</span> <span class="aukko" data-oikea="nadava"></span> <span class="pt">no mar todo verão.</span> (nadar)</p>
      <p><span class="pt">Naquela época, eles</span> <span class="aukko" data-oikea="moravam"></span> <span class="pt">em Minas.</span> (morar)</p>
      <p><span class="pt">O meu avô</span> <span class="aukko" data-oikea="tinha"></span> <span class="pt">uma bicicleta azul.</span> (ter)</p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="iam"></span> <span class="pt">à praia nas férias?</span> (ir)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Tapa vai yksi tapahtuma?</h3>
    <p class="ohje">Kirjoita verbi imperfektissä tai <span class="pt">perfeito</span>-muodossa (söin, tanssin). Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Antigamente, todo domingo, a gente</span> <span class="aukko" data-oikea="tomava"></span> <span class="pt">sorvete.</span> (tomar)</p>
      <p><span class="pt">Ontem a gente</span> <span class="aukko" data-oikea="tomou"></span> <span class="pt">sorvete na praia.</span> (tomar)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="dormia|estava dormindo"></span> <span class="pt">quando a polícia chegou.</span> (dormir: olin nukkumassa)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Muistot ja loma</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="antigamente, naquela época, crianças, praia, mar, saudade, férias, sorvete">
      <p>(ennen) <span class="aukko" data-oikea="Antigamente" data-lahes="Antes" data-kohde="antigamente"></span><span class="pt">, o Walker pescava todo domingo.</span></p>
      <p>(siihen aikaan) <span class="aukko" data-oikea="Naquela época" data-lahes="Nessa época" data-kohde="naquela época"></span><span class="pt">, a Marta era assistente social.</span></p>
      <p>(lapset) <span class="pt">As</span> <span class="aukko" data-oikea="crianças"></span> <span class="pt">brincavam na praia.</span></p>
      <p>(ranta) <span class="pt">Vamos pra</span> <span class="aukko" data-oikea="praia"></span> <span class="pt">amanhã?</span></p>
      <p>(meri) <span class="pt">O</span> <span class="aukko" data-oikea="mar"></span> <span class="pt">tá frio demais!</span></p>
      <p>(ikävä) <span class="pt">Que</span> <span class="aukko" data-oikea="saudade|saudades"></span> <span class="pt">de vocês!</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Poliisi ja kertominen</h3>
    <p class="ohje">Kirjoita sana tai ilmaus. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(poliisi, henkilö) <span class="pt">O</span> <span class="aukko" data-oikea="policial"></span> <span class="pt">parou o carro.</span></p>
      <p>(henkilöpaperi) <span class="pt">O policial pediu o meu</span> <span class="aukko" data-oikea="documento" data-lahes="passaporte" data-kohde="documento"></span>.</p>
      <p>(ajokortti; kolme sanaa) <span class="pt">Você tem</span> <span class="aukko" data-oikea="carteira de motorista" data-lahes="carteira|a carteira" data-kohde="carteira de motorista"></span><span class="pt">? – Tenho, sim.</span></p>
      <p>(sakko) <span class="pt">A</span> <span class="aukko" data-oikea="multa"></span> <span class="pt">foi de duzentos reais.</span></p>
      <p>(kyltti) <span class="pt">Olha a</span> <span class="aukko" data-oikea="placa"></span><span class="pt">: aqui é sessenta!</span></p>
      <p>(<span class="pt">contar</span>; käsky) <span class="pt">Me</span> <span class="aukko" data-oikea="conta|conte" data-lahes="fala|fale|diz|diga" data-kohde="contar"></span> <span class="pt">tudo, Jay!</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä: muistot ja loma</h3>
    <p class="ohje">Kirjoita koko lause jakson sanoin.</p>
    <div class="kaanna" data-oikea="Conta o que aconteceu!|Me conta o que aconteceu!|Conte o que aconteceu!|Me conte o que aconteceu!|Conta o que que aconteceu!|Me conta o que que aconteceu!" data-lahes="Fala o que aconteceu!|Me fala o que aconteceu!|Fale o que aconteceu!|Me fale o que aconteceu!|Diz o que aconteceu!|Me diz o que aconteceu!|Diga o que aconteceu!|Me diga o que aconteceu!|Fala o que que aconteceu!|Me fala o que que aconteceu!|Diz o que que aconteceu!|Me diz o que que aconteceu!" data-kohde="contar"><p class="fi">Kerro (<span class="pt">contar</span>), mitä tapahtui!</p><p class="s" data-fi="Kerro, mitä tapahtui!">Conta o que aconteceu!</p></div>
    <div class="kaanna" data-oikea="Tô de férias.|Estou de férias.|Eu tô de férias.|Eu estou de férias."><p class="fi">Olen lomalla.</p><p class="s" data-fi="Olen lomalla.">Tô de férias.</p></div>
    <div class="kaanna" data-oikea="Tô com saudade da minha mãe.|Estou com saudade da minha mãe.|Eu tô com saudade da minha mãe.|Eu estou com saudade da minha mãe.|Tô com saudades da minha mãe.|Estou com saudades da minha mãe.|Eu tô com saudades da minha mãe.|Eu estou com saudades da minha mãe.|Que saudade da minha mãe!|Que saudades da minha mãe!|Sinto saudade da minha mãe.|Sinto saudades da minha mãe.|Eu sinto saudade da minha mãe.|Eu sinto saudades da minha mãe." data-lahes="Sinto falta da minha mãe.|Eu sinto falta da minha mãe.|Tô sentindo falta da minha mãe.|Estou sentindo falta da minha mãe.|Eu tô sentindo falta da minha mãe.|Eu estou sentindo falta da minha mãe." data-kohde="saudade"><p class="fi">Minulla on ikävä äitiäni.</p><p class="s" data-fi="Minulla on ikävä äitiäni.">Tô com saudade da minha mãe.</p></div>
    <div class="kaanna" data-oikea="Naquela época, eu morava em Belo Horizonte.|Naquela época, morava em Belo Horizonte.|Eu morava em Belo Horizonte naquela época.|Morava em Belo Horizonte naquela época.|Naquela época, eu morava em BH.|Naquela época, morava em BH.|Eu morava em BH naquela época.|Morava em BH naquela época." data-lahes="Nessa época, eu morava em Belo Horizonte.|Nessa época, morava em Belo Horizonte.|Eu morava em Belo Horizonte nessa época.|Morava em Belo Horizonte nessa época.|Nessa época, eu morava em BH.|Nessa época, morava em BH.|Eu morava em BH nessa época.|Morava em BH nessa época." data-kohde="naquela época"><p class="fi">Siihen aikaan asuin Belo Horizontessa.</p><p class="s" data-fi="Siihen aikaan asuin Belo Horizontessa.">Naquela época, eu morava em Belo Horizonte.</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>6. Sanelu</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Quando eu era criança, eu morava no Brasil."></div>
    <div class="sanelu" data-puhu="O policial pediu a carteira de motorista."></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Käännä: poliisi ja lapsuus</h3>
    <p class="ohje">Kirjoita koko lause jakson sanoin. Suluissa on vihje.</p>
    <div class="kaanna" data-oikea="O policial deu uma multa.|O policial deu multa.|O policial deu a multa." data-lahes="A polícia deu uma multa.|A polícia deu multa.|A polícia deu a multa." data-kohde="policial"><p class="fi">Poliisi (henkilö) antoi sakon.</p><p class="s" data-fi="Poliisi antoi sakon.">O policial deu uma multa.</p></div>
    <div class="kaanna" data-oikea="Esqueci a carteira de motorista em casa.|Eu esqueci a carteira de motorista em casa.|Esqueci a minha carteira de motorista em casa.|Eu esqueci a minha carteira de motorista em casa.|Esqueci minha carteira de motorista em casa.|Eu esqueci minha carteira de motorista em casa." data-lahes="Esqueci a carteira em casa.|Eu esqueci a carteira em casa.|Esqueci a minha carteira em casa.|Eu esqueci a minha carteira em casa.|Esqueci minha carteira em casa.|Eu esqueci minha carteira em casa." data-kohde="carteira de motorista"><p class="fi">Unohdin ajokortin kotiin (<span class="pt">em casa</span>).</p><p class="s" data-fi="Unohdin ajokortin kotiin.">Esqueci a carteira de motorista em casa.</p></div>
    <div class="kaanna" data-oikea="Quando eu era criança, eu tomava muito sorvete.|Quando eu era criança, tomava muito sorvete.|Quando era criança, eu tomava muito sorvete.|Quando era criança, tomava muito sorvete.|Eu tomava muito sorvete quando eu era criança.|Eu tomava muito sorvete quando era criança.|Tomava muito sorvete quando eu era criança.|Tomava muito sorvete quando era criança.|Quando eu era criança, eu comia muito sorvete.|Quando eu era criança, comia muito sorvete.|Quando era criança, eu comia muito sorvete.|Eu comia muito sorvete quando eu era criança.|Eu comia muito sorvete quando era criança.|Comia muito sorvete quando era criança.|Quando eu era pequeno, eu tomava muito sorvete.|Quando eu era pequena, eu tomava muito sorvete.|Quando eu era pequeno, tomava muito sorvete.|Quando eu era pequena, tomava muito sorvete.|Quando era pequeno, eu tomava muito sorvete.|Quando era pequena, eu tomava muito sorvete.|Quando era pequeno, tomava muito sorvete.|Quando era pequena, tomava muito sorvete.|Eu tomava muito sorvete quando eu era pequeno.|Eu tomava muito sorvete quando eu era pequena.|Eu tomava muito sorvete quando era pequeno.|Eu tomava muito sorvete quando era pequena.|Tomava muito sorvete quando eu era pequeno.|Tomava muito sorvete quando eu era pequena.|Tomava muito sorvete quando era pequeno.|Tomava muito sorvete quando era pequena.|Quando eu era pequeno, eu comia muito sorvete.|Quando eu era pequena, eu comia muito sorvete.|Quando eu era pequeno, comia muito sorvete.|Quando eu era pequena, comia muito sorvete.|Quando era pequeno, eu comia muito sorvete.|Quando era pequena, eu comia muito sorvete.|Eu comia muito sorvete quando eu era pequeno.|Eu comia muito sorvete quando eu era pequena.|Eu comia muito sorvete quando era pequeno.|Eu comia muito sorvete quando era pequena.|Comia muito sorvete quando era pequeno.|Comia muito sorvete quando era pequena." data-lahes="Quando eu era criança, eu costumava tomar muito sorvete.|Quando eu era criança, costumava tomar muito sorvete.|Quando era criança, eu costumava tomar muito sorvete.|Quando era criança, costumava tomar muito sorvete.|Eu costumava tomar muito sorvete quando eu era criança.|Eu costumava tomar muito sorvete quando era criança.|Costumava tomar muito sorvete quando era criança.|Quando eu era criança, eu costumava comer muito sorvete.|Quando eu era criança, costumava comer muito sorvete.|Eu costumava comer muito sorvete quando era criança.|Quando eu era pequeno, eu costumava tomar muito sorvete.|Quando eu era pequena, eu costumava tomar muito sorvete." data-kohde="imperfekti (tomava)"><p class="fi">Lapsena söin paljon jäätelöä.</p><p class="s" data-fi="Lapsena söin paljon jäätelöä.">Quando eu era criança, eu tomava muito sorvete.</p></div>
    <div class="kaanna" data-oikea="Antigamente, a gente brincava na praia o dia todo.|Antigamente, a gente brincava o dia todo na praia.|Antigamente, a gente brincava na praia todo o dia.|Antigamente, nós brincávamos na praia o dia todo.|Antigamente, nós brincávamos o dia todo na praia.|Antigamente, brincávamos na praia o dia todo.|A gente brincava na praia o dia todo antigamente.|Nós brincávamos na praia o dia todo antigamente." data-lahes="Antigamente, a gente brincava na praia o dia inteiro.|Antigamente, a gente brincava o dia inteiro na praia.|Antigamente, nós brincávamos na praia o dia inteiro.|Antigamente, nós brincávamos o dia inteiro na praia.|Antigamente, brincávamos na praia o dia inteiro.|A gente brincava na praia o dia inteiro antigamente.|Antigamente, a gente brincava na praia todo dia.|Antigamente, a gente brincava todo dia na praia.|Antigamente, nós brincávamos na praia todo dia.|Antes, a gente brincava na praia o dia todo.|Antes, a gente brincava o dia todo na praia.|Antes, nós brincávamos na praia o dia todo.|Antes, nós brincávamos o dia todo na praia.|Antes, brincávamos na praia o dia todo.|A gente brincava na praia o dia todo antes.|Antigamente, a gente costumava brincar na praia o dia todo.|Antigamente, a gente costumava brincar o dia todo na praia.|Antigamente, nós costumávamos brincar na praia o dia todo.|A gente costumava brincar na praia o dia todo." data-kohde="antigamente, imperfekti ja o dia todo"><p class="fi">Ennen leikimme rannalla koko päivän (<span class="pt">o dia todo</span>).</p><p class="s" data-fi="Ennen leikimme rannalla koko päivän.">Antigamente, a gente brincava na praia o dia todo.</p></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 19, 17 ja 13</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>8. Matkalla (jakso 19)</h3>
    <p class="ohje">Kirjoita oikea sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(ajaa; hän) <span class="pt">O Mateus</span> <span class="aukko" data-oikea="dirige"></span> <span class="pt">devagar.</span> (dirigir)</p>
      <p>(turvavyö) <span class="pt">Põe o</span> <span class="aukko" data-oikea="cinto"></span>!</p>
      <p>(ruuhka) <span class="pt">Tem muito</span> <span class="aukko" data-oikea="trânsito"></span> <span class="pt">na estrada.</span></p>
      <p>(kiinni) <span class="pt">O museu tá</span> <span class="aukko" data-oikea="fechado"></span> <span class="pt">na segunda.</span></p>
      <p>(kestää) <span class="pt">Quanto tempo</span> <span class="aukko" data-oikea="demora"></span> <span class="pt">pra Hanko?</span> (demorar)</p>
      <p>(vaarallinen; feminiini) <span class="pt">A estrada é</span> <span class="aukko" data-oikea="perigosa"></span> <span class="pt">à noite.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>9. Ongelmat ja aamu (jaksot 17 ja 13)</h3>
    <p class="ohje">Kirjoita oikea sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(lompakko) <span class="pt">Esqueci a</span> <span class="aukko" data-oikea="carteira"></span> <span class="pt">no carro.</span></p>
      <p>(joku) <span class="aukko" data-oikea="Alguém"></span> <span class="pt">fala português aqui?</span></p>
      <p>(poliisi, laitos) <span class="pt">Chama a</span> <span class="aukko" data-oikea="polícia"></span>!</p>
      <p>(herätä; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="acordo"></span> <span class="pt">às seis e meia.</span> (acordar)</p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: muistot, loma ja poliisi</h2>
  <div class="teema" data-otsikko="Muistot, loma ja poliisi" data-sanat="criança,antigamente,naquela época,brincar,nadar,praia,mar,sorvete,férias,contar,policial,documento,multa,carteira de motorista,placa,saudade"></div>
</section>

<section class="osio" data-paikka="korppoo">
  <div class="kotitehtava" data-id="l20">
    <h3>Kotitehtävä</h3>
    <p>Kirjoita 5–6 lausetta lapsuudestasi imperfektissä: missä asuit, mitä teit usein, millainen kotisi tai ystäväsi oli. Lisää yksi lause yhdestä tapahtumasta <span class="pt">perfeito</span>-muodossa (söin, tanssin). Kentissä on malli; se tallentuu tähän selaimeen. Sano teksti lopuksi ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l20-muisto" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">Quando eu era criança…</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Eu morava…</span> <input name="asuin" placeholder="Eu morava em Tampere."></label>
        <label><span class="pt">Todo verão…</span> <input name="kesa" placeholder="Todo verão a gente ia pra praia."></label>
        <label><span class="pt">Eu gostava de…</span> <input name="pidin" placeholder="Eu gostava de nadar no mar."></label>
        <label><span class="pt">O meu amigo…</span> <input name="ystava" placeholder="O meu melhor amigo se chamava Mikko."></label>
        <label><span class="pt">Eu sempre…</span> <input name="aina" placeholder="Eu sempre tomava sorvete."></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Kun olin lapsi, asuin pienessä talossa.">Quando eu era criança, eu morava numa casa pequena.</p>
      <p class="s" data-fi="Leikin joka päivä ystävien kanssa kadulla.">Todo dia eu brincava com os amigos na rua.</p>
      <p class="s" data-fi="Kesällä menimme rannalle ja uimme meressä.">No verão, a gente ia à praia e nadava no mar.</p>
      <p class="s" data-fi="Äitini oli sairaanhoitaja.">A minha mãe era enfermeira.</p>
      <p class="s" data-fi="Siihen aikaan minulla ei ollut kännykkää.">Naquela época, eu não tinha celular.</p>
    </details>
  </div>
</section>

<!-- Kulttuuri (pitkä teksti; oppitunnilla kaksi virkettä) -->
<aside class="kulttuuri" data-paikka="hanko">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Korppoo, Hanko ja suomalainen kesä</h3>
  <figure class="kuva" data-kuva="korppoo"></figure>
  <p><b>Korppoo</b> (ruotsiksi Korpo) on saaristokylä Lounais-Suomessa Saaristomerellä. Se liitettiin vuonna 2009 Länsi-Turunmaan kaupunkiin, joka on vuodesta 2012 ollut nimeltään Parainen, ja alueella on tuhansia saaria, niemiä ja lahtia. Saaria yhdistävät sillat ja lauttayhteydet, ja alueella puhutaan paljon myös ruotsia. Monella suomalaisella perheellä on siellä kesämökki, ja portugaliksi sitä voi sanoa vaikkapa <span class="pt">chalé</span> tai <span class="pt">casa de campo</span>.</p>
  <figure class="kuva" data-kuva="hanko"></figure>
  <p><b>Hanko</b> (ruotsiksi Hangö) on Suomen mantereen eteläisin kaupunki Hankoniemen kärjessä. Kaupunki sai kaupunkioikeudet 1870-luvulla, ja 1800-luvun lopulla siitä tuli suosittu kylpyläkaupunki. Siellä on säilynyt kauniita puuvilloja, pitkiä hiekkarantoja ja iso vierasvenesatama, ja kesällä kaupunki täyttyy purjehtijoista ja lomailijoista.</p>
  <p><b>Suomalainen kesä</b> on brasilialaiselle vieras ja ihmeellinen: Etelä-Suomessa kesä- ja heinäkuussa yöt ovat valoisia, aurinko laskee myöhään ja nousee varhain. Juhannusta vietetään kesäkuun lopussa kokkojen, saunan ja mökkeilyn parissa. Sauna on lähes jokaisessa kodissa ja mökissä, ja saunasta mennään uimaan järveen tai mereen. <b>Jokamiehenoikeus</b> sallii liikkumisen luonnossa ja marjojen ja sienten poimimisen maanomistajan luvatta. Brasilialaisesta se kuulostaa uskomattomalta.</p>
  <p><b>Tarinassa:</b> Maian perhe tulee Suomeen ensimmäistä kertaa, ja Jay tulkkaa heidän ja Purjon sekä Kouvosen välillä. Purjo oppi kaksi portugalin sanaa, <span class="pt">obrigada</span> ja <span class="pt">tudo bem</span>, ja käyttää niitä kaikkeen.</p>
</aside>
`
});
