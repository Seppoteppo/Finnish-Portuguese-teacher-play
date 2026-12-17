/* Jakso 14: Jay eksyy keskustassa. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l14, ”Tottakain arvio l14” ja liite; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l14): opetuslohkot O1–O9, kunkin perässä tehtävä T1–T8 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogin 22 äänitettyä repliikkiä ennallaan; kaksi uutta repliikkiä (Jay, kertoja)
   ennen Maian loppuriviä. Käskymuoto: kohtelias (vire) ja puhe (vira); jokainen taivutusaukko kertoo, kumpaa kysytään,
   ja koko lauseen avaimet hyväksyvät molemmat. O5:n ohikulkija on pieni rooli (mies7). */
Kurssi.lisaa({
  id: 'l14',
  lyhyt: '14',
  jakso: 'Jakso 14',
  otsikko: 'Tien kysyminen: käskymuoto',
  lahde: 'Aihe: tien kysyminen ja kaupunki · Kielioppi: käskymuodot (säännölliset) · Ääntäminen: puhekielen lyhenteet',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, kotona Belo Horizontessa' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, opettelee portugalia' },
    mateus: { nimi: 'Mateus', tyyppi: 'mies', vaihto: 3, kuvaus: 'Maian lapsuudenystävä, sovelluskuljettaja ja sambarumpali; tuntee jokaisen kadun ja ajaa varovasti' },
    ohikulkija: { nimi: 'Ohikulkija', tyyppi: 'mies', vaihto: 7, kuvaus: 'mies Praça da Liberdaden kulmassa (pieni rooli)' }
  },

  aiheet: ['liike', 'paikka', 'kaupunki', 'kysymys'],
  uudistettu: true,

  /* Jäädytetyt 19 sanaa (UUDISTUS_TREMBAO_SANAT.md l14). */
  sanasto: [
    'perdido', 'direita', 'esquerda', 'em frente', 'esquina', 'quarteirão', 'sinal', 'virar', 'seguir', 'atravessar',
    'subir', 'descer', 'ponto de ônibus', 'caixa eletrônico', 'é logo ali', 'beleza', 'bora', 'avenida', 'praça'
  ],

  sanat: {
    // uudistus 14.12.2026: jakson uudet avaimet (ei aiemmin kurssissa)
    'perdido': { fi: 'eksyksissä; kadonnut', aa: 'peh-DI-du', ipa: '[pehˈdʒidu]', sl: 'adjektiivi', huom: '”Estou perdido” = olen eksyksissä; nainen sanoo {perdida}, monikko {perdidos}' },
    'perdida': { fi: 'eksyksissä (nainen)', aa: 'peh-DI-da', ipa: '[pehˈdʒidɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {perdido}' },
    'perdidos': { fi: 'eksyksissä (monikko)', aa: 'peh-DI-dus', ipa: '[pehˈdʒidus]', sl: 'adjektiivi, monikko', huom: 'perusmuoto {perdido}' },
    'esquerda': { fi: 'vasen; vasemmalla', aa: 'es-KEH-da', ipa: '[esˈkehdɐ]', sl: 'substantiivi, adjektiivi, feminiini', huom: '”à esquerda” = vasemmalle, vasemmalla; vastakohta {direita}' },
    'virar': { fi: 'kääntyä; kääntää', aa: 'vi-RAH', ipa: '[viˈɾah]', sl: 'verbi, perusmuoto', huom: 'kohtelias käsky {vire}, puheessa {vira}; espanjan doblar' },
    'seguir': { fi: 'jatkaa (eteenpäin); seurata', aa: 'se-GIH', ipa: '[seˈɡih]', sl: 'verbi, perusmuoto', huom: 'eu {sigo}, você {segue}; kohtelias käsky {siga}' },
    'subir': { fi: 'nousta, mennä ylös; nousta (bussiin)', aa: 'su-BIH', ipa: '[suˈbih]', sl: 'verbi, perusmuoto', huom: 'eu {subo}, você {sobe}; kohtelias käsky {suba}; ”subir no ônibus” = nousta bussiin' },
    'descer': { fi: 'laskeutua, mennä alas; jäädä pois (bussista)', aa: 'de-SEH', ipa: '[deˈseh]', sl: 'verbi, perusmuoto', huom: 'eu {desço}, você {desce}; kohtelias käsky {desça}; ”Vou descer aqui” = jään pois tässä' },
    'desça': { fi: 'mene alas!, jää pois! (käskymuoto)', aa: 'DE-sa', ipa: '[ˈdesɐ]', sl: 'verbi {descer}, käskymuoto', huom: 'eu desço → desça (ç pitää s-äänteen)' },
    'desce': { fi: 'menee alas, jää pois; mene alas! (puhekielen käsky)', aa: 'DE-si', ipa: '[ˈdɛsi]', sl: 'verbi {descer}' },
    'desço': { fi: 'menen alas; jään pois', aa: 'DE-su', ipa: '[ˈdesu]', sl: 'verbi {descer}' },
    'sobe': { fi: 'nousee, menee ylös; mene ylös! (puhekielen käsky)', aa: 'SO-bi', ipa: '[ˈsɔbi]', sl: 'verbi {subir}', huom: 'u vaihtuu o:ksi: eu subo, você sobe' },
    'atravessa': { fi: 'ylittää; ylitä! (puhekielen käsky)', aa: 'a-tra-VE-sa', ipa: '[atɾaˈvɛsɐ]', sl: 'verbi {atravessar}' },
    'caixa eletrônico': { fi: 'pankkiautomaatti', aa: 'KAI-sha e-le-TRÕ-ni-ku', ipa: '[ˈkajʃɐ eleˈtɾõniku]', sl: 'substantiivi, maskuliini', huom: '{caixa} = kassa; espanjan cajero automático' },
    'eletrônico': { fi: 'sähköinen, elektroninen', aa: 'e-le-TRÕ-ni-ku', ipa: '[eleˈtɾõniku]', sl: 'adjektiivi', huom: '”o caixa eletrônico” = pankkiautomaatti' },
    'ponto': { fi: 'pysäkki (lyhyesti); piste', aa: 'PÕ-tu', ipa: '[ˈpõtu]', sl: 'substantiivi, maskuliini', huom: 'lyhyesti sanasta {ponto de ônibus}' },
    'beleza': { fi: 'selvä, okei; (kysymyksenä) kaikki hyvin?; kauneus', aa: 'be-LE-za', ipa: '[beˈlezɐ]', sl: 'huudahdus; substantiivi, feminiini', huom: '”Beleza?” – ”Beleza!” = Kaikki hyvin? – Hyvin!' },
    'e aí': { fi: 'moi, mitä kuuluu?; entä sitten?', aa: 'i a-I', ipa: '[i aˈi]', sl: 'tervehdys, puhekieli', huom: '”E aí, beleza?” = moi, kaikki hyvin?' },
    'quadra': { fi: 'kortteli (muualla Brasiliassa); urheilukenttä', aa: 'KUA-dra', ipa: '[ˈkwadɾɐ]', sl: 'substantiivi, feminiini', huom: 'Minas: Minasissa kortteli on {quarteirão}' },
    'informações': { fi: 'opastus, tiedot', aa: 'ĩ-foh-ma-SÕIS', ipa: '[ĩfohmaˈsõjs]', sl: 'substantiivi, feminiini, monikko', huom: 'kylteissä ”Informações” = opastus' },
    'você está aqui': { fi: 'olet tässä (opastetaulussa)', aa: 'vo-SE es-TA a-KI', ipa: '[voˈse esˈta aˈki]', sl: 'ilmaus', huom: '{você} + {está} + {aqui}' },
    'palácio da liberdade': { fi: 'Palácio da Liberdade (palatsi Praça da Liberdaden laidalla)', aa: 'pa-LA-siu da li-beh-DA-di', ipa: '[paˈlasju da libehˈdadʒi]', sl: 'paikan nimi', huom: '{palácio} = palatsi' },
    'afonso pena': { fi: 'Afonso Pena (Belo Horizonten keskustan pääkatu)', aa: 'a-FÕ-su PE-na', ipa: '[aˈfõsu ˈpenɐ]', sl: 'paikan nimi', huom: 'kadun nimi: Avenida Afonso Pena' },
    'igreja': { fi: 'kirkko', aa: 'i-GRE-zha', ipa: '[iˈɡɾeʒɐ]', sl: 'substantiivi, feminiini' },
    'fim': { fi: 'loppu, pää', aa: 'FĨ', ipa: '[fĩ]', sl: 'substantiivi, maskuliini', huom: '”o fim da rua” = kadun pää' },
    // dialogi
    'calma': { fi: 'rauhoitu!; rauhallisuus', aa: 'KAU-ma', ipa: '[ˈkawmɐ]', sl: 'huudahdus; substantiivi, feminiini', huom: '”Calma!” = rauhoitu!, ei hätää' },
    'entrada': { fi: 'sisäänkäynti', aa: 'ẽ-TRA-da', ipa: '[ẽˈtɾadɐ]', sl: 'substantiivi, feminiini' },
    'entrar': { fi: 'mennä sisään, tulla sisään', aa: 'ẽ-TRAH', ipa: '[ẽˈtɾah]', sl: 'verbi, perusmuoto', huom: 'käsky {entre}' },
    'entre': { fi: 'tule sisään!, nouse kyytiin! (käskymuoto); välissä', aa: 'Ẽ-tri', ipa: '[ˈẽtɾi]', sl: 'verbi {entrar}, käskymuoto; prepositio', huom: 'eu entro → entre. Prepositiona ”entre” = välissä' },
    'antes': { fi: 'ennen, etukäteen, ensin', aa: 'Ã-tsis', ipa: '[ˈɐ̃tʃis]', sl: 'adverbi', huom: '”Me ligue antes!” = soita minulle ensin!' },
    'da próxima vez': { fi: 'ensi kerralla', aa: 'da PRO-si-ma VES', ipa: '[da ˈpɾɔsimɐ ˈves]', sl: 'ilmaus', huom: '{próxima} = seuraava, {vez} = kerta' },
    'sinal': { fi: 'liikennevalo; merkki', aa: 'si-NAU', ipa: '[siˈnaw]', sl: 'substantiivi, maskuliini', huom: 'monikko sinais' },
    'sozinho': { fi: 'yksin', aa: 'so-ZĨ-nju', ipa: '[soˈzĩɲu]', sl: 'adjektiivi', huom: 'feminiini ”sozinha”' },
    'queda': { fi: 'putoaminen, lasku; (espanjaa:) sijaita', aa: 'KE-da', ipa: '[ˈkɛdɐ]', sl: 'substantiivi, feminiini', huom: 'portugaliksi sijaintia kysytään sanalla {ficar}: ”onde fica?”. Espanjan ”¿dónde queda?” on ansa' },
    'praça': { fi: 'aukio, tori', aa: 'PRA-sa', ipa: '[ˈpɾasɐ]', sl: 'substantiivi, feminiini' },
    'praça da liberdade': { fi: 'Praça da Liberdade (Belo Horizonten tunnettu aukio)', aa: 'PRA-sa da li-beh-DA-di', ipa: '[ˈpɾasɐ da libehˈdadʒi]', sl: 'paikan nimi', huom: 'kirjaimellisesti ”Vapauden aukio”' },
    'liberdade': { fi: 'vapaus', aa: 'li-beh-DA-di', ipa: '[libehˈdadʒi]', sl: 'substantiivi, feminiini' },
    'todas': { fi: 'kaikki (feminiinin monikko)', aa: 'TO-das', ipa: '[ˈtodɐs]', sl: 'pronomini', huom: 'maskuliini ”todos”; ”todas as ruas” = kaikki kadut' },
    'ruas': { fi: 'kadut', aa: 'HU-as', ipa: '[ˈhuɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {rua}' },
    'desculpa': { fi: 'anteeksi (arkinen); hän pyytää anteeksi', aa: 'dis-KUU-pa', ipa: '[dʒisˈkuwpɐ]', sl: 'verbi {desculpar}', huom: 'arkikieli: ”Desculpa!” = Anteeksi!' },
    'fale': { fi: 'puhu!, sano! (käskymuoto)', aa: 'FA-li', ipa: '[ˈfali]', sl: 'verbi {falar}, käskymuoto', huom: 'eu falo → fale' },
    'farmácia': { fi: 'apteekki', aa: 'fah-MA-sja', ipa: '[fahˈmasjɐ]', sl: 'substantiivi, feminiini' },
    'siga': { fi: 'jatka! seuraa! (käskymuoto)', aa: 'SI-ga', ipa: '[ˈsiɡɐ]', sl: 'verbi {seguir}, käskymuoto', huom: 'eu sigo → siga' },
    'esquina': { fi: 'kadunkulma', aa: 'es-KĨ-na', ipa: '[esˈkĩnɐ]', sl: 'substantiivi, feminiini' },
    'vire': { fi: 'käänny! (käskymuoto)', aa: 'VI-ri', ipa: '[ˈviɾi]', sl: 'verbi {virar}, käskymuoto', huom: 'eu viro → vire' },
    'viro': { fi: 'minä käännyn', aa: 'VI-ru', ipa: '[ˈviɾu]', sl: 'verbi {virar}' },
    'vira': { fi: 'kääntyy; käänny! (puhekielen käsky)', aa: 'VI-ra', ipa: '[ˈviɾɐ]', sl: 'verbi {virar}' },
    'direita': { fi: 'oikea; oikealla', aa: 'di-REI-ta', ipa: '[dʒiˈɾejtɐ]', sl: 'substantiivi, adjektiivi, feminiini', huom: '”à direita” = oikealle; vastakohta {esquerda}. Ei ”suoraan” (se on {direto})' },
    'derecho': { kieli: 'es', fi: 'espanjan ”suoraan; oikea”', aa: 'de-RE-tso', ipa: '[deˈɾetʃo]', sl: 'espanjan sana', huom: 'portugaliksi suoraan = {direto} tai {reto}' },
    'reto': { fi: 'suora; suoraan', aa: 'HE-tu', ipa: '[ˈhɛtu]', sl: 'adjektiivi, adverbi', huom: '”siga reto” = jatka suoraan' },
    'continue': { fi: 'jatka! (käskymuoto)', aa: 'kõ-tsi-NUI', ipa: '[kõtʃiˈnuj]', sl: 'verbi {continuar}, käskymuoto', huom: 'eu continuo → continue' },
    'quarteirão': { fi: 'kortteli', aa: 'kuah-tei-RÃU', ipa: '[kwahtejˈɾɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'Minas: Minasissa kortteli on quarteirão, muualla Brasiliassa usein {quadra}' },
    'quarteirões': { fi: 'korttelit', aa: 'kuah-tei-RÕIS', ipa: '[kwahtejˈɾõjs]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {quarteirão}' },
    'atravessar': { fi: 'ylittää', aa: 'a-tra-ve-SAH', ipa: '[atɾaveˈsah]', sl: 'verbi, perusmuoto', huom: 'eu {atravesso}, você {atravessa}; kohtelias käsky {atravesse}' },
    'atravesso': { fi: 'minä ylitän', aa: 'a-tra-VE-su', ipa: '[atɾaˈvesu]', sl: 'verbi {atravessar}' },
    'atravesse': { fi: 'ylitä! (käskymuoto)', aa: 'a-tra-VE-si', ipa: '[atɾaˈvesi]', sl: 'verbi {atravessar}, käskymuoto' },
    'suba': { fi: 'nouse! kävele ylös! (käskymuoto)', aa: 'SU-ba', ipa: '[ˈsubɐ]', sl: 'verbi {subir}, käskymuoto', huom: 'eu subo → suba' },
    'subo': { fi: 'minä nousen', aa: 'SU-bu', ipa: '[ˈsubu]', sl: 'verbi {subir}' },
    'preguiça': { fi: 'laiskuus; laiskotus', aa: 'pre-GI-sa', ipa: '[pɾeˈɡisɐ]', sl: 'substantiivi, feminiini', huom: '”Que preguiça!” = voi, kun laiskottaa!' },
    'reclame': { fi: 'valita! (käskymuoto)', aa: 'he-KLÃ-mi', ipa: '[heˈklɐ̃mi]', sl: 'verbi {reclamar}, käskymuoto', huom: '”Não reclame!” = älä valita!' },
    'reclamar': { fi: 'valittaa', aa: 'he-kla-MAH', ipa: '[heklaˈmah]', sl: 'verbi, perusmuoto' },
    'subida': { fi: 'ylämäki, nousu', aa: 'su-BI-da', ipa: '[suˈbidɐ]', sl: 'substantiivi, feminiini' },
    'pequena': { fi: 'pieni (feminiinisanan edellä)', aa: 'pe-KẼ-na', ipa: '[peˈkẽnɐ]', sl: 'adjektiivi', huom: 'maskuliini {pequeno}' },
    'palmeira': { fi: 'palmu', aa: 'pau-MEI-ra', ipa: '[pawˈmejɾɐ]', sl: 'substantiivi, feminiini' },
    'palmeiras': { fi: 'palmut', aa: 'pau-MEI-ras', ipa: '[pawˈmejɾɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {palmeira}' },
    'fonte': { fi: 'suihkulähde; lähde', aa: 'FÕ-tsi', ipa: '[ˈfõtʃi]', sl: 'substantiivi, feminiini', huom: 'espanjaksi ”fuente”' },
    'pare': { fi: 'pysähdy! (käskymuoto)', aa: 'PA-ri', ipa: '[ˈpaɾi]', sl: 'verbi {parar}, käskymuoto' },
    'espere': { fi: 'odota! (käskymuoto)', aa: 'es-PE-ri', ipa: '[esˈpeɾi]', sl: 'verbi {esperar}, käskymuoto', huom: 'eu espero → espere' },
    'espero': { fi: 'minä odotan', aa: 'es-PE-ru', ipa: '[esˈpeɾu]', sl: 'verbi {esperar}' },
    'esperem': { fi: 'odottakaa! (monikko)', aa: 'es-PE-rẽi', ipa: '[esˈpeɾẽj]', sl: 'verbi {esperar}, käskymuoto' },
    'chego': { fi: 'minä saavun', aa: 'SHE-gu', ipa: '[ˈʃeɡu]', sl: 'verbi {chegar}' },
    'chega': { fi: 'saapuu', aa: 'SHE-ga', ipa: '[ˈʃeɡɐ]', sl: 'verbi {chegar}' },
    'chegue': { fi: 'saavu! (käskymuoto)', aa: 'SHE-gi', ipa: '[ˈʃeɡi]', sl: 'verbi {chegar}, käskymuoto', huom: 'eu chego → chegue (g säilyy)' },
    'minutos': { fi: 'minuutit', aa: 'mi-NU-tus', ipa: '[miˈnutus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {minuto}' },
    'fique': { fi: 'pysy! (käskymuoto)', aa: 'FI-ki', ipa: '[ˈfiki]', sl: 'verbi {ficar}, käskymuoto', huom: 'eu fico → fique (c → qu)' },
    'ande': { fi: 'kävele! (käskymuoto)', aa: 'Ã-di', ipa: '[ˈɐ̃dʒi]', sl: 'verbi {andar}, käskymuoto', huom: 'eu ando → ande. ”Não ande mais sozinho!” = älä enää kävele yksin ({não} … {mais} = ei enää)' },
    'dirijo': { fi: 'minä ajan (autoa)', aa: 'di-RI-zhu', ipa: '[dʒiˈɾiʒu]', sl: 'verbi {dirigir}' },
    'próxima': { fi: 'seuraava (feminiinisanan edellä)', aa: 'PRO-si-ma', ipa: '[ˈpɾɔsimɐ]', sl: 'adjektiivi', huom: '”da próxima vez” = ensi kerralla' },
    'ligue': { fi: 'soita! (käskymuoto)', aa: 'LI-gi', ipa: '[ˈliɡi]', sl: 'verbi {ligar}, käskymuoto', huom: '”Me ligue!” = soita minulle!' },
    'pegue': { fi: 'ota! (käskymuoto)', aa: 'PE-gi', ipa: '[ˈpeɡi]', sl: 'verbi {pegar}, käskymuoto', huom: 'eu pego → pegue (g säilyy)' },
    'primeira': { fi: 'ensimmäinen (feminiinisanan edellä)', aa: 'pri-MEI-ra', ipa: '[pɾiˈmejɾɐ]', sl: 'järjestysluku', huom: 'maskuliini {primeiro}' },
    'segunda': { fi: 'toinen (feminiinisanan edellä); maanantai', aa: 'se-GŨ-da', ipa: '[seˈɡũdɐ]', sl: 'järjestysluku', huom: 'maskuliini {segundo}' },
    'indo': { fi: 'menossa', aa: 'Ĩ-du', ipa: '[ˈĩdu]', sl: 'gerúndio, verbi {ir}', huom: '”eu tô indo” = olen menossa' },
    'bora': { fi: 'mennään!', aa: 'BO-ra', ipa: '[ˈbɔɾɐ]', sl: 'huudahdus', huom: 'puhekielen lyhenne sanoista ”vamos embora”' },
    'vamos': { fi: 'mennään; me menemme; aiomme (perusmuodon edellä)', aa: 'VÃ-mus', ipa: '[ˈvɐ̃mus]', sl: 'verbi {ir}', huom: '”Vamos!” = mennään!' },
    'vamos embora': { fi: 'lähdetään', aa: 'VÃ-muz ẽ-BO-ra', ipa: '[ˈvɐ̃muz ẽˈbɔɾɐ]', sl: 'ilmaus' },
    'embora': { fi: 'pois (lähtemisessä); vaikka', aa: 'ẽ-BO-ra', ipa: '[ẽˈbɔɾɐ]', sl: 'adverbi, konjunktio', huom: '”ir embora” = lähteä pois' },
    'avenidas': { fi: 'isot kadut', aa: 'a-ve-NI-das', ipa: '[aveˈnidɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {avenida}' },
    'daqui': { fi: 'täältä', aa: 'da-KI', ipa: '[daˈki]', sl: 'adverbi', huom: '{de} + {aqui}' },
    'palácio': { fi: 'palatsi', aa: 'pa-LA-siu', ipa: '[paˈlasju]', sl: 'substantiivi, maskuliini' },
    'circuito': { fi: 'kierros, piiri', aa: 'sih-KUI-tu', ipa: '[sihˈkujtu]', sl: 'substantiivi, maskuliini' },
    'cultural': { fi: 'kulttuuri-', aa: 'kuu-tu-RAU', ipa: '[kuwtuˈɾaw]', sl: 'adjektiivi' },
    // kielioppi (vanhan sivun sanoja; kupla säilyy muille sivuille)
    'imperativo': { fi: 'käskymuoto', aa: 'ĩ-pe-ra-TSI-vu', ipa: '[ĩpeɾaˈtʃivu]', sl: 'substantiivi, maskuliini' },
    'coma': { fi: 'syö! (käskymuoto)', aa: 'KO-ma', ipa: '[ˈkomɐ]', sl: 'verbi {comer}, käskymuoto', huom: 'eu como → coma' },
    'abro': { fi: 'minä avaan', aa: 'A-bru', ipa: '[ˈabɾu]', sl: 'verbi {abrir}' },
    'abra': { fi: 'avaa! (käskymuoto)', aa: 'A-bra', ipa: '[ˈabɾɐ]', sl: 'verbi {abrir}, käskymuoto' },
    'sigo': { fi: 'minä jatkan, seuraan', aa: 'SI-gu', ipa: '[ˈsiɡu]', sl: 'verbi {seguir}' },
    'segue': { fi: 'jatkaa; jatka! (puhekieli)', aa: 'SE-gi', ipa: '[ˈseɡi]', sl: 'verbi {seguir}' },
    'falem': { fi: 'puhukaa! (monikko)', aa: 'FA-lẽi', ipa: '[ˈfalẽj]', sl: 'verbi {falar}, käskymuoto' },
    'comam': { fi: 'syökää! (monikko)', aa: 'KO-mãu', ipa: '[ˈkomɐ̃w]', sl: 'verbi {comer}, käskymuoto' },
    'abram': { fi: 'avatkaa! (monikko)', aa: 'A-brãu', ipa: '[ˈabɾɐ̃w]', sl: 'verbi {abrir}, käskymuoto' },
    'busque': { fi: 'hae! etsi! (käskymuoto)', aa: 'BUS-ki', ipa: '[ˈbuski]', sl: 'verbi {buscar}, käskymuoto', huom: 'eu busco → busque (c → qu)' },
    'comece': { fi: 'aloita! (käskymuoto)', aa: 'ko-ME-si', ipa: '[koˈmesi]', sl: 'verbi {começar}, käskymuoto', huom: 'eu começo → comece (ç → c)' },
    'ajude': { fi: 'auta! (käskymuoto)', aa: 'a-ZHU-di', ipa: '[aˈʒudʒi]', sl: 'verbi {ajudar}, käskymuoto', huom: '”Me ajude!” = auta minua!' },
    'ajude-me': { fi: 'auta minua! (kirjakieli)', aa: 'a-ZHU-di-mi', ipa: '[aˈʒudʒimi]', sl: 'käskymuoto + objektipronomini', huom: 'puheessa ”me ajude”' },
    // tien kysyminen
    'em frente': { fi: 'suoraan eteenpäin; (em frente a) edessä, vastapäätä', aa: 'ẽi FRẼ-tsi', ipa: '[ẽj ˈfɾẽtʃi]', sl: 'ilmaus', huom: 'puheessa myös {direto} tai {reto}' },
    'direto': { fi: 'suoraan; suora', aa: 'di-RE-tu', ipa: '[dʒiˈɾɛtu]', sl: 'adverbi, adjektiivi', huom: '”siga direto” = jatka suoraan. Ei sama kuin {direita} (oikea)' },
    'perto de': { fi: 'lähellä (jotakin)', aa: 'PEH-tu di', ipa: '[ˈpɛhtu dʒi]', sl: 'ilmaus', huom: '{perto} + {de}' },
    'longe de': { fi: 'kaukana (jostakin)', aa: 'LÕ-zhi di', ipa: '[ˈlõʒi dʒi]', sl: 'ilmaus' },
    'ao lado de': { fi: 'jonkin vieressä', aa: 'au LA-du di', ipa: '[aw ˈladu dʒi]', sl: 'ilmaus', huom: 'kirjaimellisesti ”kyljessä”' },
    'calçada': { fi: 'jalkakäytävä', aa: 'kau-SA-da', ipa: '[kawˈsadɐ]', sl: 'substantiivi, feminiini' },
    'ponto de ônibus': { fi: 'bussipysäkki', aa: 'PÕ-tu di Õ-ni-bus', ipa: '[ˈpõtu dʒi ˈõnibus]', sl: 'ilmaus', huom: 'espanjan parada' },
    'onde fica': { fi: 'missä on, missä sijaitsee', aa: 'Õ-di FI-ka', ipa: '[ˈõdʒi ˈfikɐ]', sl: 'ilmaus', huom: 'Espanjassa ”dónde queda”; portugaliksi aina {ficar}' },
    'como chego': { fi: 'miten pääsen (perille)', aa: 'KO-mu SHE-gu', ipa: '[ˈkomu ˈʃeɡu]', sl: 'ilmaus' },
    'está longe': { fi: 'on kaukana', aa: 'es-TA LÕ-zhi', ipa: '[esˈta ˈlõʒi]', sl: 'ilmaus' },
    'fica perto': { fi: 'on lähellä', aa: 'FI-ka PEH-tu', ipa: '[ˈfikɐ ˈpɛhtu]', sl: 'ilmaus' },
    'pode me ajudar': { fi: 'voitko auttaa minua', aa: 'PO-di mi a-zhu-DAH', ipa: '[ˈpɔdʒi mi aʒuˈdah]', sl: 'ilmaus', huom: 'kohtelias tapa pyytää apua' },
    'estou perdido': { fi: 'olen eksyksissä', aa: 'es-TOU peh-DI-du', ipa: '[esˈtow pehˈdʒidu]', sl: 'ilmaus', huom: 'nainen sanoo ”estou perdida”' },
    'é logo ali': { fi: 'se on aivan tuossa', aa: 'E LO-gu a-LI', ipa: '[ɛ ˈlɔɡu aˈli]', sl: 'ilmaus', huom: '{logo} tarkoittaa tässä ”heti”; Minasissa myös ”É pertim!”' },
    'ali': { fi: 'tuolla, tuossa', aa: 'a-LI', ipa: '[aˈli]', sl: 'adverbi' }
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kysyä tietä: <span class="pt">Onde fica…?</span> ja <span class="pt">Como eu chego…?</span></li>
  <li>Ymmärrät ja annat ohjeita: <span class="pt">vire à direita, siga em frente</span>.</li>
  <li>Tunnistat puheen: <span class="pt">vira, cê tá, beleza, bora</span>.</li>
</ul>
<p data-paikka="belo-horizonte-panoraama">Belo Horizonte, keskusta. Jay lähtee yksin kävelylle, eksyy ja puhelimen akku on melkein tyhjä. Onneksi Maia on Mateuksen kanssa, ja Mateus tuntee jokaisen kadun.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Dialogi: Estou perdido!</h2>
  <p class="ohje">Kuuntele ensin ilman suomennoksia. Jay tekee kaksi espanjan virhettä: huomaatko ne? Puhu sitten roolileikissä Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Belo Horizonte, keskusta. Jay on yksin kadulla ja eksyksissä.">Belo Horizonte, centro. O Jay está sozinho na rua e está perdido.</p>
    <p class="s" data-h="jay" data-fi="Maia? Olen eksyksissä! Missä Praça da Liberdade on? (virhe: espanjan ”queda”)">Maia? Estou perdido! Onde queda a Praça da Liberdade?</p>
    <p class="s" data-h="maia" data-fi="Rauhoitu, Jay. Olen Mateuksen kanssa. Hän tuntee kaikki kadut.">Calma, Jay. Eu estou com o Mateus. Ele conhece todas as ruas.</p>
    <p class="s" data-h="mateus" data-fi="Hei, Jay! Täällä sanotaan ”onde fica”, ei ”onde queda”.">Oi, Jay! Aqui a gente diz “onde fica”, não “onde queda”.</p>
    <p class="s" data-h="jay" data-fi="Anteeksi! Missä aukio on?">Desculpa! Onde fica a praça?</p>
    <p class="s" data-h="mateus" data-fi="Kerro ensin, mitä näet.">Primeiro, fale o que você vê.</p>
    <p class="s" data-h="jay" data-fi="Näen punaisen liikennevalon ja apteekin.">Vejo um sinal vermelho e uma farmácia.</p>
    <p class="s" data-h="mateus" data-fi="Hienoa! Jatka suoraan kadunkulmaan. Käänny sitten oikealle.">Ótimo! Siga direto até a esquina. Depois vire à direita.</p>
    <p class="s" data-h="jay" data-fi="Direto? Direita? Espanjassa ”derecho” on suoraan! (virhe: Jay luulee, että direita on suoraan)">Direto? Direita? Em espanhol “derecho” é reto!</p>
    <p class="s" data-h="mateus" data-fi="Direto on suoraan eteenpäin. Direita on oikean käden puoli, selvä?">Direto é em frente. Direita é o lado da mão direita, tá?</p>
    <p class="s" data-h="jay" data-fi="Ymmärsin. Entä sitten?">Entendi. E depois?</p>
    <p class="s" data-h="mateus" data-fi="Jatka kaksi korttelia. Ylitä iso katu ja kävele ylämäkeen.">Continue por dois quarteirões. Atravesse a avenida e suba a rua.</p>
    <p class="s" data-h="jay" data-fi="Ylämäkeenkö? Voi, kun laiskottaa!">Subir? Ai, que preguiça!</p>
    <p class="s" data-h="mateus" data-fi="Älä valita, Jay! Se on vain pieni ylämäki.">Não reclame, Jay! É só uma subida pequena.</p>
    <p class="s" data-paikka="praca-da-liberdade" data-h="jay" data-fi="Näen palmuja! Ja suihkulähteen!">Estou vendo palmeiras! E uma fonte!</p>
    <p class="s" data-h="mateus" data-fi="Se on tuossa! Pysähdy sisäänkäynnille ja odota. Olen siellä viidessä minuutissa.">É ali! Pare na entrada e espere. Eu chego em cinco minutos.</p>
    <p class="s" data-h="maia" data-fi="Pysy siinä, Jay! Äläkä kävele enää yksin!">Fique aí, Jay! E não ande mais sozinho!</p>
    <p class="s" data-h="kertoja" data-fi="Kymmenen minuuttia myöhemmin Mateus tulee autolla.">Dez minutos depois, o Mateus chega de carro.</p>
    <p class="s" data-h="mateus" data-fi="Hyppää kyytiin, Jay! Minä ajan hitaasti.">Entre, Jay! Eu dirijo devagar.</p>
    <p class="s" data-h="jay" data-fi="Kiitos, Mateus! Sinä tunnet kaikki kadut!">Obrigado, Mateus! Você conhece todas as ruas!</p>
    <p class="s" data-h="mateus" data-fi="Tunnen kyllä. Se on työtäni!">Conheço, sim. É o meu trabalho!</p>
    <p class="s" data-h="jay" data-fi="Selvä, Mateus! Mennään kotiin!">Beleza, Mateus! Bora pra casa!</p>
    <p class="s" data-h="kertoja" data-fi="Mateus kääntyy vasemmalle ja ajaa avenidaa alamäkeen.">O Mateus vira à esquerda e desce a avenida.</p>
    <p class="s" data-h="maia" data-fi="Ensi kerralla soita minulle ensin!">Da próxima vez, me ligue antes!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="perdido, esquina, quarteirões, esquerda, sinal, bora">
      <p>Jay: <span class="pt">Maia? Estou</span> <span class="aukko" data-oikea="perdido"></span>!</p>
      <p>Mateus: <span class="pt">Ótimo! Siga direto até a</span> <span class="aukko" data-oikea="esquina"></span><span class="pt">. Depois vire à direita.</span></p>
      <p>Mateus: <span class="pt">Continue por dois</span> <span class="aukko" data-oikea="quarteirões"></span><span class="pt">. Atravesse a avenida e suba a rua.</span></p>
      <p>Kertoja: <span class="pt">O Mateus vira à</span> <span class="aukko" data-oikea="esquerda"></span> <span class="pt">e desce a avenida.</span></p>
    </div>
  </div>
</section>

<!-- O2 Kun olet eksyksissä: estou perdido, onde fica, como eu chego; praça ja avenida → T2 -->
<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Kun olet eksyksissä: onde fica, como eu chego</h2>
  <p>Pysäytä ohikulkija sanoilla <span class="pt">Com licença!</span> (jakso 2). Sano <span class="pt">Estou perdido</span> (nainen: <span class="pt">perdida</span>) ja kysy <span class="pt">Pode me ajudar?</span> (jakso 6). Paikkaa kysytään <span class="pt">Onde fica…?</span> ja reittiä <span class="pt">Como eu chego na…?</span> (<span class="pt">chegar</span>, jakso 10). <span class="pt">A praça</span> on aukio, <span class="pt">a avenida</span> leveä pääkatu. Belo Horizonten keskustaa halkovat avenidat, ja niiden risteyksissä on aukioita.</p>
  <p>Espanjan <span class="es-sana" lang="es">¿dónde queda?</span> on portugaliksi <span class="pt">onde fica?</span>, kuten Mateus dialogissa korjaa.</p>
  <ul class="esim">
    <li class="s" data-fi="Anteeksi! Olen eksyksissä. Voitteko auttaa minua?">Com licença, moço! Estou perdido. Pode me ajudar, por favor?</li>
    <li class="s" data-fi="Missä Praça da Liberdade on? Onko se lähellä täältä?">Onde fica a Praça da Liberdade? É perto daqui?</li>
    <li class="s" data-fi="Anteeksi, miten pääsen Afonso Pena -kadulle?">Desculpa, como eu chego na avenida Afonso Pena?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Mitä sanot?</h3>
    <p class="ohje">Lue tilanne ja kirjoita, mitä sanot portugaliksi.</p>
    <div class="aukot">
      <p>Olet eksyksissä keskustassa. Sano se ohikulkijalle: <span class="aukko" data-oikea="Estou perdido.|Estou perdida.|Tô perdido.|Tô perdida.|Eu estou perdido.|Eu estou perdida.|Eu tô perdido.|Eu tô perdida."></span></p>
      <p>Kysy, missä aukio on: <span class="aukko" data-oikea="Onde fica a praça?|Onde é a praça?|Onde está a praça?|Onde tá a praça?|A praça fica onde?|A praça é onde?|A praça está onde?|A praça tá onde?|Cadê a praça?"></span></p>
      <p>Kysy, miten pääset avenidalle: <span class="aukko" data-oikea="Como eu chego na avenida?|Como chego na avenida?|Como eu chego à avenida?|Como chego à avenida?|Como eu chego até a avenida?|Como chego até a avenida?|Como que eu chego na avenida?|Como faço pra chegar na avenida?|Como faço para chegar na avenida?|Como eu faço pra chegar na avenida?|Como eu faço para chegar na avenida?"></span></p>
    </div>
  </div>
</section>

<!-- O3 Suunnat: direita, esquerda, em frente, esquina, quarteirão, sinal → T3 -->
<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Suunnat: direita, esquerda, em frente</h2>
  <p>Ohjeen ydin on kolme suuntaa: <span class="pt">à direita</span> (oikealle, oikealla), <span class="pt">à esquerda</span> (vasemmalle, vasemmalla) ja <span class="pt">em frente</span> (suoraan eteenpäin); <span class="pt">à</span> on <span class="pt">a</span> + <span class="pt">a</span>. <span class="pt">Na esquina</span> on kadunkulmassa, <span class="pt">o sinal</span> liikennevalot ja <span class="pt">o quarteirão</span> kortteli: <span class="pt">a dois quarteirões</span> on kahden korttelin päässä. Minasissa kortteli on <span class="pt">quarteirão</span>, muualla Brasiliassa usein <span class="pt">quadra</span>.</p>
  <p>Espanjan <span class="es-sana" lang="es">derecho</span> on sekä oikea että suoraan, mutta portugalin <span class="pt">direita</span> on vain oikea; suoraan on <span class="pt">em frente</span>, puheessa myös <span class="pt">direto</span> tai <span class="pt">reto</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Apteekki on kadunkulmassa, liikennevalojen lähellä.">A farmácia fica na esquina, perto do sinal.</li>
    <li class="s" data-sanakuva="vasemmalle" data-fi="Kauppa on vasemmalla, apteekin vieressä.">O mercado fica à esquerda, ao lado da farmácia.</li>
    <li class="s" data-sanakuva="oikealle" data-fi="Aukio on kahden korttelin päässä, oikealla.">A praça fica a dois quarteirões, à direita.</li>
  </ul>
  <p class="s" data-h="mateus" data-fi="No, BH:ssa sanotaan quarteirão!">Uai, em BH a gente diz quarteirão!</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Suunnat</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="esquerda, em frente, esquina, sinal, direita, perto">
      <p>(vasemmalle) <span class="pt">No sinal, vire à</span> <span class="aukko" data-oikea="esquerda"></span>.</p>
      <p>(suoraan eteenpäin) <span class="pt">Siga</span> <span class="aukko" data-oikea="em frente"></span> <span class="pt">por dois quarteirões.</span></p>
      <p>(kadunkulmassa) <span class="pt">O ponto de ônibus fica na</span> <span class="aukko" data-oikea="esquina"></span>.</p>
      <p>(liikennevalot) <span class="pt">Pare no</span> <span class="aukko" data-oikea="sinal"></span> <span class="pt">vermelho!</span></p>
    </div>
  </div>
</section>

<!-- O4 Käskymuoto: vire, siga, atravesse, suba, desça; puheessa vira, segue → T4, T5 -->
<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Käskymuoto: vire, siga, atravesse; puheessa vira, segue</h2>
  <p>Käskymuodolla (<span class="pt">imperativo</span>) neuvotaan ja pyydetään. Kohtelias käsky tehdään <span class="pt">eu</span>-muodosta: poista -o ja lisää -ar-verbiin -e, -er- ja -ir-verbiin -a: <span class="pt">eu viro</span> → <span class="pt">vire</span>. Muut jakson verbit ovat taulukossa; samoin <span class="pt">parar</span> → <span class="pt">pare</span>, <span class="pt">esperar</span> → <span class="pt">espere</span> ja <span class="pt">falar</span> → <span class="pt">fale</span> (dialogi). Kielto: <span class="pt">Não vire!</span> Kirjoitus voi muuttua, ääni pysyy: <span class="pt">pegar</span> → <span class="pt">pegue</span>.</p>
  <p>Puheessa, myös BH:ssa, käsky on useimmiten sama kuin <span class="pt">você</span>-muoto: <span class="pt">Vira à direita!</span> Huomaa vokaalin vaihtuminen: <span class="pt">eu sigo</span> mutta <span class="pt">você segue</span>, <span class="pt">eu subo</span> mutta <span class="pt">você sobe</span>. Kumpikin käsky on oikein; kylteissä ja koneissa näet <span class="pt">vire</span>-muodon. Espanjan <span class="es-sana" lang="es">usted</span>-käsky tehdään samoin (<span class="es-sana" lang="es">gire, siga, suba</span>), mutta espanjan <span class="es-sana" lang="es">doblar</span> (kääntyä) on portugaliksi <span class="pt">virar</span>.</p>
  <table class="taivutus">
    <tr><th>verbi</th><th><span class="pt">eu</span>-muoto</th><th>kohtelias käsky</th><th>puhe (<span class="pt">você</span>-muoto)</th></tr>
    <tr><td><span class="pt">virar</span> (kääntyä)</td><td><span class="pt">eu viro</span></td><td><span class="pt">vire</span></td><td><span class="pt">vira</span></td></tr>
    <tr><td><span class="pt">seguir</span> (jatkaa)</td><td><span class="pt">eu sigo</span></td><td><span class="pt">siga</span></td><td><span class="pt">segue</span></td></tr>
    <tr><td><span class="pt">atravessar</span> (ylittää)</td><td><span class="pt">eu atravesso</span></td><td><span class="pt">atravesse</span></td><td><span class="pt">atravessa</span></td></tr>
    <tr><td><span class="pt">subir</span> (nousta)</td><td><span class="pt">eu subo</span></td><td><span class="pt">suba</span></td><td><span class="pt">sobe</span></td></tr>
    <tr><td><span class="pt">descer</span> (mennä alas)</td><td><span class="pt">eu desço</span></td><td><span class="pt">desça</span></td><td><span class="pt">desce</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-sanakuva="oikealle" data-fi="Käänny oikealle.">Vire à direita.</li>
    <li class="s" data-sanakuva="suoraan" data-fi="Jatka suoraan eteenpäin.">Siga em frente.</li>
    <li class="s" data-fi="Ylitä katu.">Atravesse a rua.</li>
    <li class="s" data-fi="Älä käänny vasemmalle.">Não vire à esquerda.</li>
    <li class="s" data-fi="Kulje avenidaa alamäkeen ja pysähdy punaisiin valoihin.">Desça a avenida e pare no sinal vermelho.</li>
  </ul>
  <p class="s" data-h="mateus" data-fi="Kävele katua ylös, Jay! Se on ihan lähellä!">Sobe a rua, Jay! É pertim!</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Käskymuoto</h3>
    <p class="ohje">Kirjoita käskymuoto. Suluissa on perusmuoto ja tyyli: kohtelias (<span class="pt">vire</span>) tai puhe (<span class="pt">vira</span>).</p>
    <div class="aukot">
      <p><span class="aukko" data-oikea="Vire"></span> <span class="pt">à direita no sinal.</span> (virar, kohtelias)</p>
      <p><span class="aukko" data-oikea="Siga"></span> <span class="pt">em frente até a esquina.</span> (seguir, kohtelias)</p>
      <p><span class="aukko" data-oikea="Atravesse"></span> <span class="pt">a avenida aqui.</span> (atravessar, kohtelias)</p>
      <p><span class="aukko" data-oikea="Suba"></span> <span class="pt">a rua até a praça.</span> (subir, kohtelias)</p>
      <p><span class="aukko" data-oikea="Desça"></span> <span class="pt">a avenida e vire à esquerda.</span> (descer, kohtelias)</p>
      <p><span class="pt">Jay,</span> <span class="aukko" data-oikea="segue"></span> <span class="pt">em frente!</span> (seguir, puhe)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause jakson sanoin: jatka = <span class="pt">seguir</span>, suoraan = <span class="pt">em frente</span>. Kohtelias ja puhekielen käsky käyvät kumpikin.</p>
    <div class="kaanna" data-oikea="Vire à esquerda na esquina.|Vira à esquerda na esquina.|Na esquina, vire à esquerda.|Na esquina, vira à esquerda.|Vire na esquina à esquerda.|Vira na esquina à esquerda.|Vire pra esquerda na esquina.|Vira pra esquerda na esquina.|Vire para a esquerda na esquina.|Vira para a esquerda na esquina.|Na esquina, vire pra esquerda.|Na esquina, vira pra esquerda.|Na esquina, vire para a esquerda.|Na esquina, vira para a esquerda."><p class="fi">Käänny vasemmalle kadunkulmassa.</p><p class="s" data-fi="Käänny vasemmalle kadunkulmassa.">Vire à esquerda na esquina.</p></div>
    <div class="kaanna" data-oikea="Siga em frente dois quarteirões.|Siga em frente por dois quarteirões.|Segue em frente dois quarteirões.|Segue em frente por dois quarteirões.|Siga dois quarteirões em frente.|Segue dois quarteirões em frente.|Siga por dois quarteirões em frente.|Segue por dois quarteirões em frente.|Siga em frente 2 quarteirões.|Siga em frente por 2 quarteirões.|Segue em frente 2 quarteirões.|Segue em frente por 2 quarteirões."><p class="fi">Jatka suoraan kaksi korttelia.</p><p class="s" data-fi="Jatka suoraan kaksi korttelia.">Siga em frente dois quarteirões.</p></div>
    <div class="kaanna" data-oikea="Atravesse a rua no sinal.|Atravessa a rua no sinal.|No sinal, atravesse a rua.|No sinal, atravessa a rua."><p class="fi">Ylitä katu liikennevaloissa.</p><p class="s" data-fi="Ylitä katu liikennevaloissa.">Atravesse a rua no sinal.</p></div>
  </div>
</section>

<!-- O5 Bussi, pankkiautomaatti ja é logo ali; descer → T6 -->
<section class="osio" data-paikka="praca-da-liberdade">
  <h2>Bussi, pankkiautomaatti ja ”ihan tuossa”</h2>
  <p>Bussipysäkki on <span class="pt">o ponto de ônibus</span>. Bussilla mennään (<span class="pt">pegar o ônibus</span>, jakso 10), bussiin noustaan (<span class="pt">subir no ônibus</span>) ja siitä jäädään pois: <span class="pt">descer</span>. Kun haluat pois, sano kuljettajalle <span class="pt">Vou descer aqui!</span> Rahaa saat pankkiautomaatista, <span class="pt">o caixa eletrônico</span> (<span class="pt">caixa</span> = kassa, jakso 11). Kysymykseen <span class="pt">Onde fica…?</span> vastataan usein <span class="pt">É logo ali</span> (se on ihan tuossa); Minasissa myös <span class="pt">É pertim!</span></p>
  <p>Espanjan <span class="es-sana" lang="es">parada</span> on portugaliksi <span class="pt">ponto</span> ja <span class="es-sana" lang="es">cajero automático</span> <span class="pt">caixa eletrônico</span>.</p>
  <p class="ohje">Jay odottaa Mateusta aukion kulmassa ja kysyy ohikulkijalta. Kuuntele ja toista.</p>
  <p class="s" data-h="jay" data-fi="Anteeksi. Missä bussipysäkki on?">Com licença, moço. Onde fica o ponto de ônibus?</p>
  <p class="s" data-h="ohikulkija" data-fi="Se on ihan tuossa, kadunkulmassa.">É logo ali, na esquina.</p>
  <p class="s" data-h="jay" data-fi="Entä onko lähellä pankkiautomaattia?">E tem caixa eletrônico perto?</p>
  <p class="s" data-h="ohikulkija" data-fi="On. Ylitä avenida: se on apteekin vieressä.">Tem. Atravesse a avenida: fica ao lado da farmácia.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Bussi ja pankkiautomaatti</h3>
    <p class="ohje">Kirjoita, mitä sanot, tai puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>Kysy, missä bussipysäkki on: <span class="aukko" data-oikea="Onde fica o ponto de ônibus?|Onde é o ponto de ônibus?|Onde está o ponto de ônibus?|Onde tá o ponto de ônibus?|O ponto de ônibus fica onde?|O ponto de ônibus é onde?|O ponto de ônibus está onde?|O ponto de ônibus tá onde?|Cadê o ponto de ônibus?|Onde tem um ponto de ônibus?|Onde tem ponto de ônibus?|Tem um ponto de ônibus perto?|Tem ponto de ônibus perto?|Tem um ponto de ônibus perto daqui?|Tem ponto de ônibus perto daqui?"></span></p>
      <p>Olet bussissa. Sano kuljettajalle, että jäät pois tässä: <span class="aukko" data-oikea="Vou descer aqui.|Eu vou descer aqui.|Desço aqui.|Eu desço aqui.|Quero descer aqui.|Eu quero descer aqui."></span></p>
      <p>(se on ihan tuossa; kolme sanaa) – <span class="pt">Onde fica a farmácia?</span> – <span class="aukko" data-oikea="É logo ali|Fica logo ali"></span><span class="pt">, na esquina.</span></p>
      <p>(pankkiautomaatti) <span class="pt">Eu preciso de dinheiro. Onde tem um</span> <span class="aukko" data-oikea="caixa eletrônico"></span>?</p>
    </div>
  </div>
</section>

<!-- O6 Oikea asiakirja (G8): opastetaulu aukion kulmassa → T7 -->
<section class="osio" data-paikka="praca-da-liberdade">
  <h2>Lue aukion opastetaulu</h2>
  <p>Praça da Liberdaden kulmassa on opastetaulu. Taulun ohjeet ovat kohteliaassa käskymuodossa, kuten kylteissä yleensä.</p>
  <div class="dokumentti ficha" lang="pt-BR">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Praça da Liberdade</span></span><span class="ficha-otsikko"><span class="pt">Informações</span></span></div>
    <dl>
      <dt><span class="pt">Ponto de ônibus</span></dt><dd><span class="pt">vire à esquerda na esquina.</span></dd>
      <dt><span class="pt">Caixa eletrônico 24 horas</span></dt><dd><span class="pt">atravesse a avenida. Fica ao lado da farmácia.</span></dd>
      <dt><span class="pt">Palácio da Liberdade</span></dt><dd><span class="pt">siga em frente.</span></dd>
      <dt><span class="pt">Banheiro</span></dt><dd><span class="pt">desça a rua um quarteirão, à direita.</span></dd>
    </dl>
    <p class="ficha-huom"><span class="pt">Você está aqui.</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Vastaa taulun perusteella</h3>
    <p class="ohje">Kirjoita puuttuva sana. Viimeiseen kohtaan kirjoita koko ohje.</p>
    <div class="aukot">
      <p>– <span class="pt">Onde fica o ponto de ônibus?</span> – <span class="pt">Na esquina, à</span> <span class="aukko" data-oikea="esquerda"></span>.</p>
      <p><span class="pt">Pra ir ao caixa eletrônico, você atravessa a</span> <span class="aukko" data-oikea="avenida"></span>.</p>
      <p>Turisti kysyy, miten pääsee Palácio da Liberdadeen. Neuvo häntä taulun mukaan: <span class="aukko" data-oikea="Siga em frente.|Segue em frente.|Siga em frente, é logo ali.|Segue em frente, é logo ali.|É só seguir em frente.|Siga sempre em frente.|Segue sempre em frente.|Você segue em frente.|Cê segue em frente."></span></p>
    </div>
  </div>
</section>

<!-- O7 Puhekieli ja ääntäminen: lyhenteet; beleza ja bora → T8 -->
<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Puhekieli: cê tá, tô, pra, beleza, bora</h2>
  <p>Brasilialaiset puhuvat nopeasti, ja tutut sanat lyhenevät: <span class="pt">você está</span> → <span class="pt">cê tá</span>, <span class="pt">eu estou</span> → <span class="pt">eu tô</span>, <span class="pt">para a</span> → <span class="pt">pra</span>, <span class="pt">para o</span> → <span class="pt">pro</span>, <span class="pt">não é</span> → <span class="pt">né</span>. Dialogin lopussa Jay puhuu kuin Mateus: <span class="pt">Beleza!</span> (selvä, okei) ja <span class="pt">Bora!</span> (mennään!). Kysymyksenä <span class="pt">Beleza?</span> on ”Kaikki hyvin?”, ja vastaus on <span class="pt">Beleza!</span> Puhu itse ensin täysin muodoin, mutta tunnista lyhenteet korvalla: tien neuvoja puhuu juuri näin.</p>
  <p><span class="pt">Bora</span> on lyhentynyt sanoista <span class="pt">vamos embora</span>; <span class="pt">vamos</span> on sama kuin espanjan <span class="es-sana" lang="es">vamos</span>.</p>
  <p class="s" data-h="mateus" data-fi="Moi, Jay! Kaikki hyvin?">E aí, Jay? Beleza?</p>
  <p class="s" data-h="jay" data-fi="Hyvin!">Beleza!</p>
  <ul class="esim">
    <li class="s" data-fi="Missä sinä olet? Olen aukiolla.">Cê tá onde? Tô na praça.</li>
    <li class="s" data-fi="Mennään keskustaan!">Bora pro centro!</li>
    <li class="s" data-fi="Se on lähellä, eikö?">É perto, né?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>8. Kuuntele ja kirjoita</h3>
    <p class="ohje">Kuuntele ja kirjoita lause. Kirjoita puhekielen muodot niin kuin kuulet.</p>
    <div class="sanelu" data-puhu="Beleza, Jay! Bora pro ponto de ônibus."></div>
    <div class="sanelu" data-puhu="Cê tá na esquina? Vira à direita."></div>
    <div class="sanelu" data-puhu="O caixa eletrônico? É logo ali."></div>
  </div>
</section>

<!-- O8 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Neuvo tietä ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen ja neuvo tietä. Avaa malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Com licença, onde fica a farmácia?</span></summary>
      <p class="s" data-fi="Käänny oikealle kadunkulmassa.">Vire à direita na esquina.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Fica longe daqui?</span></summary>
      <p class="s" data-fi="Ei, se on ihan tuossa.">Não, é logo ali.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Como eu chego no ponto de ônibus?</span></summary>
      <p class="s" data-fi="Jatka suoraan ja käänny vasemmalle.">Siga em frente e vire à esquerda.</p>
    </details>
  </div>
</section>

<!-- O9 Kulttuuri (kaksi virkettä; pitkä teksti Treinossa) ja loppu -->
<aside class="kulttuuri" data-paikka="praca-da-liberdade">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Praça da Liberdade</h3>
  <figure class="kuva" data-kuva="praca-da-liberdade"></figure>
  <p>Praça da Liberdade kuului jo Belo Horizonten alkuperäiseen suunnitelmaan 1890-luvulla; siinä on korkeita palmuja, suihkulähteitä ja kävelyteitä, ja sen laidalla on <span class="pt">Palácio da Liberdade</span>. Osavaltion hallinto muutti pois vuonna 2010, ja aukion ympärille on kehitetty museoiden kulttuurialue <span class="pt">Circuito Cultural Praça da Liberdade</span>.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="praca-da-liberdade">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l14">
      <li>Osaan kysyä tietä: <span class="pt">Onde fica…?</span> ja <span class="pt">Como eu chego…?</span></li>
      <li>Osaan suunnat: oikealle, vasemmalle, suoraan, kadunkulma ja kortteli.</li>
      <li>Osaan käskymuodon: kohtelias <span class="pt">vire</span> ja puhekielen <span class="pt">vira</span>.</li>
      <li>Osaan jäädä pois bussista, löydän pankkiautomaatin ja tunnistan puhekielen lyhenteet.</li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l14-treino, G7): 30 kohdetta jakson sanoista (käskymuoto 6, suunnat ja paikat 6, bussi, raha ja puhe 5,
     sanelu 1 (Tr16, tiukka: é logo ali), verbit ja eksyksissä 6, käännös 6) + kertaus 10 (l13 6, l11 3, l07 1) = 40.
     Kaikki kirjoitetaan. Tottakain arvio l14: R4 Murilo ja Atlético (Walkerin seuraa ei nimetä), R8:n vihje
     ”ottaa mukaan”, Tr16 tiukaksi saneluksi. Ei arvioitu: kartta (alussa), teemasanasto, kotitehtävä ja kulttuuri (lopussa). */
  treino: `
<p class="ohje">Alussa ohjaat Jayn kartalla aukiolle. Lopussa kerrataan jaksojen 13, 11 ja 7 sanoja, ja sivun lopussa ovat teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Kartta: ohjaa Jay aukiolle</h2>
  <p class="ohje">Nyt sinä olet Mateus. Kuuntele ensin Mateuksen reittiohje (▶). Ohjaa sitten Jay käskyillä Praça da Liberdadelle: <span class="pt">Siga reto!</span> vie yhden korttelin eteenpäin, <span class="pt">Vire à direita!</span> ja <span class="pt">Vire à esquerda!</span> kääntävät Jayta. Nuoli näyttää, mihin suuntaan Jay katsoo. Jos Jay kävelee taloa päin, aloita alusta tai käänny.</p>
  <div class="kartta" data-h="mateus" data-kartta="###..G|###.##|....##|.#####|J#####"
       data-nimet="0,0:Igreja;1,1:Banco;4,1:Palácio;1,3:Farmácia" data-maali="Praça da Liberdade"
       data-ohjeet="Siga reto até a esquina. Vire à direita e siga reto até o fim da rua. Depois vire à esquerda e suba a rua. No palácio, vire à direita: a praça fica ali!"></div>
</section>

<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Jakso 14: käskyt, suunnat ja tien kysyminen</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Käskymuoto</h3>
    <p class="ohje">Kirjoita käskymuoto. Suluissa on perusmuoto ja tyyli: kohtelias (<span class="pt">vire</span>) tai puhe (<span class="pt">vira</span>).</p>
    <div class="aukot">
      <p><span class="aukko" data-oikea="Vire"></span> <span class="pt">à esquerda no sinal.</span> (virar, kohtelias)</p>
      <p><span class="aukko" data-oikea="Siga"></span> <span class="pt">em frente dois quarteirões.</span> (seguir, kohtelias)</p>
      <p><span class="aukko" data-oikea="Atravessa"></span> <span class="pt">a rua no sinal.</span> (atravessar, puhe)</p>
      <p><span class="aukko" data-oikea="Sobe"></span> <span class="pt">a rua, sô! É pertim.</span> (subir, puhe)</p>
      <p><span class="aukko" data-oikea="Desce"></span> <span class="pt">na praça, Jay!</span> (descer, puhe)</p>
      <p><span class="pt">Não</span> <span class="aukko" data-oikea="vire"></span> <span class="pt">à direita aqui!</span> (virar, kohtelias)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Suunnat ja paikat</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="direita, esquerda, esquina, quarteirões, praça, avenida, sinal, perto">
      <p>(oikealla) <span class="pt">O caixa eletrônico fica à</span> <span class="aukko" data-oikea="direita"></span>.</p>
      <p>(vasemmalle) <span class="pt">Vira à</span> <span class="aukko" data-oikea="esquerda"></span> <span class="pt">no sinal.</span></p>
      <p>(kadunkulmassa) <span class="pt">Te espero na</span> <span class="aukko" data-oikea="esquina"></span>.</p>
      <p>(korttelia) <span class="pt">Siga três</span> <span class="aukko" data-oikea="quarteirões"></span> <span class="pt">e vire à direita.</span></p>
      <p>(aukio) <span class="pt">A</span> <span class="aukko" data-oikea="praça"></span> <span class="pt">é bonita: tem palmeiras e uma fonte.</span></p>
      <p>(leveä pääkatu) <span class="pt">A Afonso Pena é uma</span> <span class="aukko" data-oikea="avenida"></span> <span class="pt">grande.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Bussi, raha ja puhe</h3>
    <p class="ohje">Kirjoita sana tai ilmaus. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(bussipysäkki) <span class="pt">O</span> <span class="aukko" data-oikea="ponto de ônibus"></span> <span class="pt">fica na esquina.</span></p>
      <p>(pankkiautomaatti) <span class="pt">Tem um</span> <span class="aukko" data-oikea="caixa eletrônico"></span> <span class="pt">no mercado?</span></p>
      <p>(jäädä pois; minä) <span class="pt">Moço, eu</span> <span class="aukko" data-oikea="desço"></span> <span class="pt">aqui!</span> (descer)</p>
      <p>(selvä, okei; yksi puhekielen sana, jonka Jay sanoo dialogin lopussa) –<span class="pt">Te espero na praça, tá?</span> – <span class="aukko" data-oikea="Beleza"></span>!</p>
      <p>(mennään; puhekielen lyhenne) <span class="aukko" data-oikea="Bora"></span> <span class="pt">pro centro, gente!</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>4. Kuuntele ja kirjoita</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="A farmácia? É logo ali."></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Verbit ja eksyksissä</h3>
    <p class="ohje">Kirjoita oikea muoto. Tekijä on lauseessa, ja suluissa on vihje.</p>
    <div class="aukot">
      <p>(eksyksissä) <span class="pt">Uai, a Maia também tá</span> <span class="aukko" data-oikea="perdida"></span>?</p>
      <p>(eksyksissä) <span class="pt">Eles estão</span> <span class="aukko" data-oikea="perdidos"></span> <span class="pt">na avenida.</span></p>
      <p>(subir) <span class="pt">Eu</span> <span class="aukko" data-oikea="subo"></span> <span class="pt">no ônibus aqui.</span></p>
      <p>(seguir) <span class="pt">Você</span> <span class="aukko" data-oikea="segue"></span> <span class="pt">em frente e vira à esquerda.</span></p>
      <p>(virar) <span class="pt">O carro</span> <span class="aukko" data-oikea="vira"></span> <span class="pt">à direita no sinal.</span></p>
      <p>(atravessar) <span class="pt">A gente</span> <span class="aukko" data-oikea="atravessa"></span> <span class="pt">a avenida aqui.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause. Kohtelias ja puhekielen käsky käyvät kumpikin.</p>
    <div class="kaanna" data-oikea="Vire à direita no sinal.|Vira à direita no sinal.|No sinal, vire à direita.|No sinal, vira à direita.|Vire no sinal à direita.|Vira no sinal à direita.|Vire pra direita no sinal.|Vira pra direita no sinal.|Vire para a direita no sinal.|Vira para a direita no sinal.|No sinal, vire pra direita.|No sinal, vira pra direita.|No sinal, vire para a direita.|No sinal, vira para a direita."><p class="fi">Käänny oikealle liikennevaloissa.</p><p class="s" data-fi="Käänny oikealle liikennevaloissa.">Vire à direita no sinal.</p></div>
    <div class="kaanna" data-oikea="Não atravesse a avenida aqui.|Não atravessa a avenida aqui.|Aqui não atravesse a avenida.|Aqui não atravessa a avenida.|Aqui, não atravesse a avenida.|Aqui, não atravessa a avenida.|Não atravesse aqui a avenida.|Não atravessa aqui a avenida."><p class="fi">Älä ylitä avenidaa tässä.</p><p class="s" data-fi="Älä ylitä avenidaa tässä.">Não atravesse a avenida aqui.</p></div>
    <div class="kaanna" data-oikea="Onde fica o caixa eletrônico?|Onde é o caixa eletrônico?|Onde está o caixa eletrônico?|Onde tá o caixa eletrônico?|Onde tem um caixa eletrônico?|Onde tem caixa eletrônico?|O caixa eletrônico fica onde?|O caixa eletrônico é onde?|O caixa eletrônico está onde?|O caixa eletrônico tá onde?|Cadê o caixa eletrônico?"><p class="fi">Missä on pankkiautomaatti?</p><p class="s" data-fi="Missä on pankkiautomaatti?">Onde fica o caixa eletrônico?</p></div>
    <div class="kaanna" data-oikea="O ponto de ônibus é logo ali.|O ponto de ônibus fica logo ali.|O ponto de ônibus está logo ali.|O ponto de ônibus tá logo ali.|O ponto é logo ali.|O ponto fica logo ali."><p class="fi">Bussipysäkki on ihan tuossa.</p><p class="s" data-fi="Bussipysäkki on ihan tuossa.">O ponto de ônibus é logo ali.</p></div>
    <div class="kaanna" data-oikea="Vou descer na praça.|Eu vou descer na praça.|Desço na praça.|Eu desço na praça.|Na praça eu desço.|Na praça, eu vou descer.|Na praça, vou descer.|Na praça, desço."><p class="fi">Jään pois aukiolla.</p><p class="s" data-fi="Jään pois aukiolla.">Vou descer na praça.</p></div>
    <div class="kaanna" data-oikea="Cê tá onde? Tô na praça.|Onde cê tá? Tô na praça.|Você tá onde? Tô na praça.|Onde você tá? Tô na praça.|Cê tá onde? Eu tô na praça.|Onde cê tá? Eu tô na praça.|Você tá onde? Eu tô na praça.|Onde você tá? Eu tô na praça.|Onde você está? Estou na praça.|Você está onde? Estou na praça.|Onde você está? Eu estou na praça.|Você está onde? Eu estou na praça.|Ocê tá onde? Tô na praça.|Onde ocê tá? Tô na praça.|Cadê você? Tô na praça.|Cadê você? Eu tô na praça."><p class="fi">Missä sinä olet? Olen aukiolla. (puhekieltä)</p><p class="s" data-fi="Missä sinä olet? Olen aukiolla.">Cê tá onde? Tô na praça.</p></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 13, 11 ja 7</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Päivä ja jalkapallo (jakso 13)</h3>
    <p class="ohje">Kirjoita oikea muoto tai sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(levantar-se) <span class="pt">Eu me</span> <span class="aukko" data-oikea="levanto"></span> <span class="pt">às sete.</span></p>
      <p>(acordar) <span class="pt">O Jay</span> <span class="aukko" data-oikea="acorda"></span> <span class="pt">tarde todo dia.</span></p>
      <p>(jantar) <span class="pt">A gente</span> <span class="aukko" data-oikea="janta"></span> <span class="pt">às oito.</span></p>
      <p>(torcer) <span class="pt">O Murilo</span> <span class="aukko" data-oikea="torce"></span> <span class="pt">pro Atlético.</span></p>
      <p>(ei koskaan) <span class="pt">A Maia</span> <span class="aukko" data-oikea="nunca"></span> <span class="pt">chega tarde.</span></p>
      <p>(pyyhe) <span class="pt">Cadê a</span> <span class="aukko" data-oikea="toalha"></span><span class="pt">? Quero tomar banho.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>8. Torilla ja pysäkillä (jaksot 11 ja 7)</h3>
    <p class="ohje">Kirjoita oikea muoto tai sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(paras) <span class="pt">O pão de queijo da Mirela é o</span> <span class="aukko" data-oikea="melhor"></span> <span class="pt">de BH.</span></p>
      <p>(ottaa mukaan) <span class="pt">Vou</span> <span class="aukko" data-oikea="levar"></span> <span class="pt">meio quilo de queijo.</span></p>
      <p>(kassa) <span class="pt">Paga no</span> <span class="aukko" data-oikea="caixa"></span><span class="pt">, moço.</span></p>
      <p>(esperar) <span class="pt">Eu</span> <span class="aukko" data-oikea="espero"></span> <span class="pt">o ônibus no ponto.</span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: tien kysyminen</h2>
  <div class="teema" data-otsikko="Tien kysyminen" data-sanat="perdido,direita,esquerda,em frente,esquina,quarteirão,sinal,virar,seguir,atravessar,subir,descer,ponto de ônibus,caixa eletrônico,é logo ali,beleza,bora,avenida,praça"></div>
</section>

<section class="osio" data-paikka="belo-horizonte-panoraama">
  <div class="kotitehtava" data-id="l14">
    <h3>Kotitehtävä</h3>
    <p>Kirjoita viiden lauseen ohje: miten kodistasi pääsee lähimpään kauppaan tai bussipysäkille? Käytä vähintään kolmea käskymuotoa. Kentissä on malli; se tallentuu tähän selaimeen. Lue ohje lopuksi ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l14-reitti" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">Como eu chego?</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Destino</span> <input name="kohde" placeholder="o mercado"></label>
        <label><span class="pt">Primeiro</span> <input name="eka" placeholder="Saia de casa e vire à esquerda."></label>
        <label><span class="pt">Depois</span> <input name="toka" placeholder="Siga em frente dois quarteirões."></label>
        <label><span class="pt">No fim</span> <input name="loppu" placeholder="Atravesse a rua no sinal. O mercado fica ali, ao lado da farmácia."></label>
        <label><span class="pt">Está longe?</span> <input name="matka" placeholder="É perto: cinco minutos a pé."></label>
      </div>
    </div>
  </div>
</section>

<!-- Kulttuuri (pitkä teksti; oppitunnilla kaksi virkettä) -->
<aside class="kulttuuri" data-paikka="praca-da-liberdade">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Praça da Liberdade</h3>
  <figure class="kuva" data-kuva="praca-da-liberdade"></figure>
  <p>Praça da Liberdade (”Vapauden aukio”) on yksi Belo Horizonten tunnetuimmista aukioista. Se kuului jo kaupungin alkuperäiseen suunnitelmaan 1890-luvulla, ja se sijaitsee Funcionários-kaupunginosassa lähellä Savassia. Aukio on puistomainen: siinä on korkeita palmuja, suihkulähteitä, kukkapenkkejä ja kävelyteitä, ja ihmiset tulevat sinne kävelemään ja istumaan.</p>
  <p>Aukion laidalla on <span class="pt">Palácio da Liberdade</span>, jossa osavaltion hallitus toimi pitkään. Hallinto muutti uuteen hallintokeskukseen vuonna 2010, ja aukion ympärille on sen jälkeen kehitetty kulttuurialue, <span class="pt">Circuito Cultural Praça da Liberdade</span>, jossa on useita museoita ja kulttuurikeskuksia.</p>
  <p>Tarinassa aukio on Jayn tavoite, kun hän eksyy keskustassa. Belo Horizonte on mäkinen kaupunki, joten ylämäet kuuluvat asiaan, kun kävelee kadulta toiselle.</p>
</aside>
`
});
