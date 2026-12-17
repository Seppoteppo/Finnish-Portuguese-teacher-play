/* Jakso 6: Muistelma, kenttätyö Kuusamossa. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet (aa = suomalaisin kirjaimin, ipa = kansainvälinen) noudattavat Belo Horizonten ääntämystä.
   Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l06 ja ”Tottakain arvio l06”; sanat docs/UUDISTUS_TREMBAO_SANAT.md,
   l06): opetuslohkot O1–O10, kunkin perässä tehtävä T1–T9 (kaikki kirjoitettavia), Treino-sivu kentässä treino. Dialogin
   22 äänitettyä repliikkiä ennallaan; kaksi uutta repliikkiä (Jay, Maia; XTTS) Maian ”Colega e namorada, né?” -repliikin
   jälkeen. */
Kurssi.lisaa({
  id: 'l06',
  lyhyt: '6',
  jakso: 'Jakso 6',
  otsikko: 'Itsestä kertominen: ser vai estar',
  lahde: 'Aihe: itsestä kertominen, kielet, nälkä ja jano, kun sana puuttuu · Kielioppi: ser vs estar, adjektiivin suku ja luku, por ja para · Ääntäminen: g ja j',
  aiheet: ['ihmiset', 'ominaisuus', 'tunteet', 'viestinta'],
  uudistettu: true,
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, Jayn tyttöystävä' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, opettelee portugalia' }
  },

  /* Jäädytetyt 21 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l06; mas on vapaa funktiosana). Avain = rivin pääsana;
     nossa! = avain nossa (l05), como se diz…? = como se diz, o que significa…? = o que significa. */
  sanasto: [
    'inglês', 'espanhol', 'entender', 'como se diz', 'o que significa', 'estudar', 'fome', 'sede', 'frio', 'feliz',
    'bonito', 'pequeno', 'gostoso', 'esquisito', 'ruim', 'por', 'nossa', 'ajudar', 'grande', 'conhecer', 'também'
  ],

  sanat: {
  // <SANAT>
    // jakson uudet sanat (uudistus 14.12.2026)
    'entender': { fi: 'ymmärtää', aa: 'ẽ-tẽ-DEH', ipa: '[ẽtẽˈdeh]', sl: 'verbi, perusmuoto', huom: 'säännöllinen -er-verbi: eu {entendo}, você {entende}; {não entendi} = en ymmärtänyt (juuri kuulemaani)' },
    'como se diz': { fi: 'miten … sanotaan?', aa: 'KO-mu si DIS', ipa: '[ˈkomu si ˈdʒis]', sl: 'kysymys', huom: 'Como se diz ”avain” em português? = Miten ”avain” sanotaan portugaliksi? Osoittaessa: Como se diz isso?' },
    'o que significa': { fi: 'mitä … tarkoittaa?', aa: 'u ki si-gi-ni-FI-ka', ipa: '[u ki siɡiniˈfikɐ]', sl: 'kysymys', huom: 'valmis ilmaus: opettele se kokonaisena. Kysymyssanan {que} (mikä?) opit myöhemmin. Vastaus: Significa… = Se tarkoittaa…' },
    'significa': { fi: 'tarkoittaa', aa: 'si-gi-ni-FI-ka', ipa: '[siɡiniˈfikɐ]', sl: 'verbi', huom: 'ilmauksesta {o que significa}; g:n ja n:n väliin kuuluu puheessa lyhyt i' },
    'estudar': { fi: 'opiskella', aa: 'es-tu-DAH', ipa: '[estuˈdah]', sl: 'verbi, perusmuoto', huom: 'säännöllinen -ar-verbi: eu {estudo}, você {estuda}' },
    'fome': { fi: 'nälkä', aa: 'FÕ-mi', ipa: '[ˈfõmi]', sl: 'substantiivi, feminiini', huom: '{tô} com fome = minulla on nälkä (ei ”estou fome”)' },
    'sede': { fi: 'jano', aa: 'SE-di', ipa: '[ˈsedʒi]', sl: 'substantiivi, feminiini', huom: '{tô} com sede = minulla on jano (ei ”estou sede”)' },
    'frio': { fi: 'kylmä; kylmyys', aa: 'FRI-u', ipa: '[ˈfɾiu]', sl: 'adjektiivi; substantiivi, maskuliini', huom: '{tô} com frio = minulla on kylmä (ei ”estou frio”); a Finlândia é {fria} = Suomi on kylmä maa' },
    'feliz': { fi: 'onnellinen, iloinen', aa: 'fe-LIS', ipa: '[feˈlis]', sl: 'adjektiivi', huom: 'sama muoto miehelle ja naiselle; monikko {felizes}' },
    'felizes': { fi: 'onnelliset', aa: 'fe-LI-zis', ipa: '[feˈlizis]', sl: 'adjektiivi, monikko', huom: 'yksikkö {feliz}; -z-loppuinen sana saa monikossa -es' },
    'bonito': { fi: 'kaunis, nätti', aa: 'bo-NI-tu', ipa: '[boˈnitu]', sl: 'adjektiivi', huom: 'feminiini {bonita}; Que bonito! = Onpa kaunis!' },
    'bonitos': { fi: 'kauniit', aa: 'bo-NI-tus', ipa: '[boˈnitus]', sl: 'adjektiivi, monikko', huom: 'yksikkö {bonito}' },
    'bonitas': { fi: 'kauniit (feminiini)', aa: 'bo-NI-tas', ipa: '[boˈnitɐs]', sl: 'adjektiivi, monikko', huom: 'yksikkö {bonita}; perusmuoto {bonito}' },
    'pequeno': { fi: 'pieni', aa: 'pe-KẼ-nu', ipa: '[peˈkẽnu]', sl: 'adjektiivi', huom: 'feminiini {pequena}; um café pequeno = pieni kahvi' },
    'pequenos': { fi: 'pienet', aa: 'pe-KẼ-nus', ipa: '[peˈkẽnus]', sl: 'adjektiivi, monikko', huom: 'yksikkö {pequeno}' },
    'ruim': { fi: 'huono; paha (maku)', aa: 'hu-Ĩ', ipa: '[huˈĩ]', sl: 'adjektiivi', huom: 'sama muoto miehelle ja naiselle: o café tá ruim, a cerveja tá ruim' },
    'por': { fi: 'kautta; takia; (kiitos) jostakin', aa: 'POH', ipa: '[poh]', sl: 'prepositio', huom: 'Obrigado por tudo! = Kiitos kaikesta!; {por aqui} = tätä kautta; por + o = {pelo}, por + a = {pela}' },
    'ajudar': { fi: 'auttaa', aa: 'a-zhu-DAH', ipa: '[aʒuˈdah]', sl: 'verbi, perusmuoto', huom: 'säännöllinen -ar-verbi: eu {ajudo}, você {ajuda}; {pode me ajudar} = voitko auttaa minua?' },
    'quente': { fi: 'kuuma, lämmin', aa: 'KẼ-tsi', ipa: '[ˈkẽtʃi]', sl: 'adjektiivi', huom: 'sama muoto miehelle ja naiselle: a sauna está quente' },
    'foto': { fi: 'kuva, valokuva', aa: 'FO-tu', ipa: '[ˈfɔtu]', sl: 'substantiivi, feminiini', huom: 'feminiini, vaikka loppu on -o: a foto, uma foto bonita; monikko {fotos}' },
    'fotos': { fi: 'kuvat, valokuvat', aa: 'FO-tus', ipa: '[ˈfɔtus]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {foto}' },
    'colega': { fi: 'kollega, työtoveri', aa: 'ko-LE-ga', ipa: '[koˈlɛɡɐ]', sl: 'substantiivi, maskuliini tai feminiini', huom: 'o colega (mies), a colega (nainen)' },
    'na sala': { fi: 'olohuoneessa', aa: 'na SA-la', ipa: '[na ˈsalɐ]', sl: 'ilmaus', huom: '{na} = em + a; {sala} = olohuone' },
    'quitanda': { fi: 'kotileivonnaiset kahvin kanssa (Minas); pieni kauppa', aa: 'ki-TÃ-da', ipa: '[kiˈtɐ̃dɐ]', sl: 'substantiivi, feminiini', huom: 'Minas: quitanda on pão de queijo, broa ja muut leivonnaiset, joita syödään kahvin kanssa. Muualla Brasiliassa pieni hedelmä- ja vihanneskauppa.' },
    'alemão': { fi: 'saksalainen (mies); saksan kieli', aa: 'a-le-MÃU', ipa: '[aleˈmɐ̃w]', sl: 'adjektiivi, substantiivi, maskuliini', huom: 'nainen {alemã}' },
    'bh': { fi: 'Belo Horizonte (lyhenne)', aa: 'be-a-GA', ipa: '[beaˈɡa]', sl: 'paikan nimi, lyhenne', huom: 'puheessa Belo Horizonte on usein BH, sanotaan ”beagá”' },
    // dialogi ja kielioppi
    'tem': { fi: 'hänellä on; sinulla on', aa: 'TẼI', ipa: '[tẽj]', sl: 'verbi {ter}', huom: 'perusmuoto {ter}' },
    'uma': { fi: 'yksi; eräs (feminiinisanan edellä)', aa: 'Ũ-ma', ipa: '[ˈũmɐ]', sl: 'artikkeli, feminiini', huom: 'maskuliini {um}' },
    'olha': { fi: 'katso!', aa: 'O-lja', ipa: '[ˈoʎɐ]', sl: 'verbi {olhar}', huom: 'perusmuoto {olhar}; huudahduksena ”katso!”, ”kuule!”' },
    'estou': { fi: '(minä) olen (tila, sijainti)', aa: 'es-TOU', ipa: '[esˈtow]', sl: 'verbi {estar}', huom: 'puhekielessä {tô}' },
    'está': { fi: 'on; olet (tila, sijainti)', aa: 'es-TA', ipa: '[esˈta]', sl: 'verbi {estar}', huom: 'puhekielessä {tá}' },
    'estamos': { fi: '(me) olemme (tila, sijainti)', aa: 'es-TÃ-mus', ipa: '[esˈtɐ̃mus]', sl: 'verbi {estar}' },
    'somos': { fi: '(me) olemme', aa: 'SO-mus', ipa: '[ˈsomus]', sl: 'verbi {ser}' },
    'são': { fi: '(he) ovat', aa: 'SÃU', ipa: '[sɐ̃w]', sl: 'verbi {ser}', huom: 'kirjoitetaan {são}, ääntyy kuin ”sãu”' },
    'cansado': { fi: 'väsynyt (mies)', aa: 'kã-SA-du', ipa: '[kɐ̃ˈsadu]', sl: 'adjektiivi', huom: 'nainen {cansada}; perusmuoto {cansar} = väsyttää' },
    'cansada': { fi: 'väsynyt (nainen)', aa: 'kã-SA-da', ipa: '[kɐ̃ˈsadɐ]', sl: 'adjektiivi', huom: 'mies {cansado}' },
    'brasileiro': { fi: 'brasilialainen (mies)', aa: 'bra-zi-LEI-ru', ipa: '[bɾaziˈlejɾu]', sl: 'adjektiivi, substantiivi', huom: 'nainen {brasileira}' },
    'brasileira': { fi: 'brasilialainen (nainen)', aa: 'bra-zi-LEI-ra', ipa: '[bɾaziˈlejɾɐ]', sl: 'adjektiivi, substantiivi', huom: 'mies {brasileiro}' },
    'fria': { fi: 'kylmä (feminiini: a Finlândia é fria)', aa: 'FRI-a', ipa: '[ˈfɾiɐ]', sl: 'adjektiivi', huom: 'perusmuoto {frio}' },
    'sauna': { fi: 'sauna', aa: 'SAU-na', ipa: '[ˈsawnɐ]', sl: 'substantiivi, feminiini', huom: 'suomalainen sana' },
    'esquisito': { fi: 'outo, kummallinen', aa: 'es-ki-ZI-tu', ipa: '[eskiˈzitu]', sl: 'adjektiivi', huom: 'ANSA! Espanjan exquisito = herkullinen. Portugaliksi herkullinen = {gostoso}' },
    'esquisita': { fi: 'outo (feminiini)', aa: 'es-ki-ZI-ta', ipa: '[eskiˈzitɐ]', sl: 'adjektiivi', huom: 'perusmuoto {esquisito}. Älä käytä ruoasta tai saunasta kehuna!' },
    'estranho': { fi: 'outo, vieras', aa: 'es-TRÃ-nju', ipa: '[esˈtɾɐ̃ɲu]', sl: 'adjektiivi', huom: 'sama merkitys kuin {esquisito}' },
    'gostoso': { fi: 'herkullinen, hyvä (ruoka); nautinnollinen', aa: 'gos-TO-zu', ipa: '[ɡosˈtozu]', sl: 'adjektiivi', huom: 'nainen {gostosa}. Käy ruoasta, juomasta ja saunasta: tá gostoso = on hyvää. Ihmisestä sanottuna ”seksikäs”: kehu ruokaa, älä ihmistä.' },
    'gostosa': { fi: 'herkullinen, nautinnollinen (feminiini)', aa: 'gos-TO-za', ipa: '[ɡosˈtɔzɐ]', sl: 'adjektiivi', huom: 'perusmuoto {gostoso}' },
    'fala': { fi: 'puhuu; puhu!', aa: 'FA-la', ipa: '[ˈfalɐ]', sl: 'verbi {falar}', huom: 'perusmuoto {falar}' },
    'falo': { fi: '(minä) puhun', aa: 'FA-lu', ipa: '[ˈfalu]', sl: 'verbi {falar}' },
    'un': { fi: '(espanjaa) yksi', aa: 'UN', ipa: '[un]', sl: 'espanjan artikkeli', huom: 'portugaliksi {um}' },
    'poco': { kieli: 'es', fi: '(espanjaa) vähän', aa: 'PO-ko', ipa: '[ˈpoko]', sl: 'espanjan sana', huom: 'portugaliksi {pouco}' },
    'un poco': { kieli: 'es', fi: '(espanjaa) vähän', aa: 'un PO-ko', ipa: '[un ˈpoko]', sl: 'espanjan ilmaus', huom: 'VÄÄRIN portugaliksi! Oikein on {um pouco}' },
    'pouco': { fi: 'vähän', aa: 'POU-ku', ipa: '[ˈpowku]', sl: 'adverbi, pronomini', huom: 'ei {poco}!' },
    'um pouco': { fi: 'vähän', aa: 'Ũ POU-ku', ipa: '[ũ ˈpowku]', sl: 'ilmaus', huom: '{falo} {um pouco} = puhun vähän' },
    'estudo': { fi: '(minä) opiskelen', aa: 'es-TU-du', ipa: '[esˈtudu]', sl: 'verbi {estudar}' },
    'estuda': { fi: 'opiskelee; opiskelet', aa: 'es-TU-da', ipa: '[esˈtudɐ]', sl: 'verbi {estudar}' },
    'sua': { fi: 'sinun; hänen (feminiinisanan edellä)', aa: 'SU-a', ipa: '[ˈsuɐ]', sl: 'omistuspronomini', huom: 'maskuliini {seu}' },
    'no': { fi: '-ssa, -ssä (maskuliinisanan edellä)', aa: 'nu', ipa: '[nu]', sl: 'prepositio + artikkeli', huom: '{em} + {o}' },
    'simpático': { fi: 'sympaattinen, mukava (mies)', aa: 'sĩ-PA-tsi-ku', ipa: '[sĩˈpatʃiku]', sl: 'adjektiivi', huom: 'nainen {simpática}' },
    'simpática': { fi: 'sympaattinen, mukava (nainen)', aa: 'sĩ-PA-tsi-ka', ipa: '[sĩˈpatʃikɐ]', sl: 'adjektiivi', huom: 'mies {simpático}' },
    'geólogo': { fi: 'geologi (mies)', aa: 'zhe-O-lo-gu', ipa: '[ʒeˈɔloɡu]', sl: 'substantiivi, maskuliini', huom: 'nainen {geóloga}' },
    'geóloga': { fi: 'geologi (nainen)', aa: 'zhe-O-lo-ga', ipa: '[ʒeˈɔloɡɐ]', sl: 'substantiivi, feminiini', huom: 'mies {geólogo}' },
    'namorada': { fi: 'tyttöystävä', aa: 'na-mo-RA-da', ipa: '[namoˈɾadɐ]', sl: 'substantiivi, feminiini', huom: 'poikaystävä {namorado}' },
    'ela': { fi: 'hän (nainen)', aa: 'E-la', ipa: '[ˈɛlɐ]', sl: 'persoonapronomini', huom: 'mies {ele}' },
    'horizonte': { fi: 'horisontti', aa: 'o-ri-ZÕ-tsi', ipa: '[oɾiˈzõtʃi]', sl: 'substantiivi, maskuliini' },
    'bonita': { fi: 'kaunis (feminiini)', aa: 'bo-NI-ta', ipa: '[boˈnitɐ]', sl: 'adjektiivi', huom: 'perusmuoto {bonito}' },
    'vou': { fi: '(minä) menen; (minä) aion (perusmuodon edellä)', aa: 'VOU', ipa: '[vow]', sl: 'verbi {ir}' },
    'pela': { fi: 'kautta, läpi; -sta (feminiinisanan edellä)', aa: 'PE-la', ipa: '[ˈpelɐ]', sl: 'prepositio + artikkeli', huom: '{por} + {a}' },
    'pelo': { fi: 'kautta; -sta (maskuliinisanan edellä)', aa: 'PE-lu', ipa: '[ˈpelu]', sl: 'prepositio + artikkeli', huom: '{por} + {o}' },
    'ajuda': { fi: 'auttaa, autat; apu', aa: 'a-ZHU-da', ipa: '[aˈʒudɐ]', sl: 'verbi {ajudar}; substantiivi, feminiini', huom: 'A Maia ajuda o Jay = Maia auttaa Jayta; Obrigada pela ajuda! = Kiitos avusta!' },
    'guitarra': { fi: 'sähkökitara', aa: 'gi-TA-ha', ipa: '[ɡiˈtahɐ]', sl: 'substantiivi, feminiini', huom: 'akustinen kitara on violão' },
    'professora': { fi: 'opettaja, professori (nainen)', aa: 'pro-fe-SO-ra', ipa: '[pɾofeˈsoɾɐ]', sl: 'substantiivi, feminiini', huom: 'mies {professor}' },
    'esta': { fi: 'tämä (feminiinisanan edellä)', aa: 'ES-ta', ipa: '[ˈɛstɐ]', sl: 'osoitepronomini', huom: 'maskuliini {este}' },
    'língua': { fi: 'kieli', aa: 'LĨ-gua', ipa: '[ˈlĩɡwɐ]', sl: 'substantiivi, feminiini' },
    // maat ja kansalaisuudet
    'portugal': { fi: 'Portugali', aa: 'poh-tu-GAU', ipa: '[pohtuˈɡaw]', sl: 'maan nimi, maskuliini' },
    'espanha': { fi: 'Espanja', aa: 'es-PÃ-nja', ipa: '[esˈpɐ̃ɲɐ]', sl: 'maan nimi, feminiini' },
    'suécia': { fi: 'Ruotsi', aa: 'su-E-sia', ipa: '[suˈɛsjɐ]', sl: 'maan nimi, feminiini' },
    'alemanha': { fi: 'Saksa', aa: 'a-le-MÃ-nja', ipa: '[aleˈmɐ̃ɲɐ]', sl: 'maan nimi, feminiini' },
    'frança': { fi: 'Ranska', aa: 'FRÃ-sa', ipa: '[ˈfɾɐ̃sɐ]', sl: 'maan nimi, feminiini' },
    'rússia': { fi: 'Venäjä', aa: 'HU-sia', ipa: '[ˈhusjɐ]', sl: 'maan nimi, feminiini' },
    'argentina': { fi: 'Argentiina', aa: 'ah-zhẽ-TSI-na', ipa: '[ahʒẽˈtʃinɐ]', sl: 'maan nimi, feminiini' },
    'finlandês': { fi: 'suomen kieli; suomalainen (mies)', aa: 'fĩ-lã-DES', ipa: '[fĩlɐ̃ˈdes]', sl: 'adjektiivi, substantiivi, maskuliini', huom: 'nainen {finlandesa}' },
    'finlandesa': { fi: 'suomalainen (nainen)', aa: 'fĩ-lã-DE-za', ipa: '[fĩlɐ̃ˈdezɐ]', sl: 'adjektiivi', huom: 'mies {finlandês}' },
    'espanhol': { fi: 'espanjan kieli; espanjalainen (mies)', aa: 'es-pã-NJOU', ipa: '[espɐ̃ˈɲɔw]', sl: 'adjektiivi, substantiivi, maskuliini', huom: 'nainen {espanhola}: kansalaisuuden sana saa -a:n, vaikka muut -l-loppuiset adjektiivit eivät muutu (legal)' },
    'espanhola': { fi: 'espanjalainen (nainen)', aa: 'es-pã-NJO-la', ipa: '[espɐ̃ˈɲɔlɐ]', sl: 'adjektiivi', huom: 'mies {espanhol}' },
    'francesa': { fi: 'ranskalainen (nainen)', aa: 'frã-SE-za', ipa: '[fɾɐ̃ˈsezɐ]', sl: 'adjektiivi', huom: 'mies {francês}' },
    'alemã': { fi: 'saksalainen (nainen)', aa: 'a-le-MÃ', ipa: '[aleˈmɐ̃]', sl: 'adjektiivi', huom: 'mies {alemão}' },
    'sueco': { fi: 'ruotsalainen (mies); ruotsin kieli', aa: 'su-E-ku', ipa: '[suˈɛku]', sl: 'adjektiivi, substantiivi, maskuliini', huom: 'nainen sueca' },
    // ilmaukset
    'de noite': { fi: 'illalla, yöllä', aa: 'di NOI-tsi', ipa: '[dʒi ˈnojtʃi]', sl: 'ilmaus' },
    'com frio': { fi: 'kylmissään', aa: 'kõ FRIU', ipa: '[kõ fɾiw]', sl: 'ilmaus', huom: '{estar} {com frio} = palella, olla kylmä' },
    'estou com frio': { fi: 'minulla on kylmä', aa: 'es-TOU kõ FRIU', ipa: '[esˈtow kõ fɾiw]', sl: 'ilmaus' },
    'é verdade': { fi: 'se on totta', aa: 'E veh-DA-di', ipa: '[ɛ vehˈdadʒi]', sl: 'ilmaus' },
    'de nada': { fi: 'ei kestä', aa: 'di NA-da', ipa: '[dʒi ˈnadɐ]', sl: 'kohteliaisuus', huom: 'kirjaimellisesti ”tyhjästä”' },
    'obrigado por tudo': { fi: 'kiitos kaikesta', aa: 'o-bri-GA-du poh TU-du', ipa: '[obɾiˈɡadu poh ˈtudu]', sl: 'kohteliaisuus', huom: 'nainen sanoo {obrigada} por tudo' },
    'por tudo': { fi: 'kaikesta', aa: 'poh TU-du', ipa: '[poh ˈtudu]', sl: 'ilmaus' },
    'por aqui': { fi: 'tätä kautta', aa: 'po-ra-KI', ipa: '[poɾaˈki]', sl: 'ilmaus' },
    'para que': { fi: 'mitä varten', aa: 'PA-ra ki', ipa: '[ˈpaɾɐ ki]', sl: 'kysymys' },
    'de lá': { fi: 'sieltä; siellä oleva', aa: 'di LA', ipa: '[dʒi la]', sl: 'ilmaus' },
    'sueca': { fi: 'ruotsalainen (nainen)', aa: 'su-E-ka', ipa: '[suˈɛkɐ]', sl: 'adjektiivi', huom: 'mies {sueco}' },
    'kuusamo': { kieli: 'fi', fi: 'Kuusamo (kaupunki Pohjois-Suomessa)', aa: 'KUU-sa-mo', ipa: '[ˈkuːsɑmo]', sl: 'paikan nimi', huom: 'suomalainen nimi, ei portugalin ääntämissääntöjä' }
  // </SANAT>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kertoa, mitä kieliä puhut ja ymmärrät.</li>
  <li>Osaat valita verbien <span class="pt">ser</span> ja <span class="pt">estar</span> välillä ja taivuttaa adjektiivin.</li>
  <li>Osaat sanoa, että sinulla on nälkä, jano tai kylmä, ja kehua ruokaa.</li>
  <li>Osaat kysyä sanaa ja pyytää apua.</li>
</ul>
<p data-paikka="kallio-hameentie-ilta">Helsinki, Sörnäinen, ilta. Maia löytää kuvan Kuusamon kenttätyöstä. Siellä, kivien ja saunan keskellä, Jay ja Maia rakastuivat. Jay kertoo itsestään portugaliksi.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio">
  <h2>Dialogi: A foto de Kuusamo</h2>
  <p class="ohje">Kuuntele dialogi ensin ilman suomennoksia. Jay tekee kaksi espanjan virhettä. Löydätkö ne? Puhu sitten roolileikissä Jayn repliikit ääneen.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Helsinki, illalla. Jay ja Maia ovat olohuoneessa.">Helsinque, de noite. Jay e Maia estão na sala.</p>
    <p class="s" data-h="kertoja" data-fi="Maialla on kuva Kuusamosta.">Maia tem uma foto de Kuusamo.</p>
    <p class="s" data-h="maia" data-fi="Katso, Jay! Kuva on Kuusamosta.">Olha, Jay! A foto é de Kuusamo.</p>
    <figure class="tarinakuva" data-tarinakuva="t06-1" data-alt="Piirros: ikkunan takana on pimeää. Maia ja Jay istuvat sohvalla, ja Maia näyttää Jaylle kuvaa puhelimestaan. Jay näyttää hämmästyneeltä. Vieressä palaa lamppu, ja hyllyllä on punainen kivi."></figure>
    <p class="s" data-h="jay" data-fi="Voi että! Olen kuvassa todella väsynyt.">Nossa! Eu estou muito cansado na foto.</p>
    <p class="s" data-h="maia" data-fi="Mutta olet onnellinen! Ja minulla on kylmä.">Mas você está feliz! E eu estou com frio.</p>
    <p class="s" data-h="jay" data-fi="Sinä olet brasilialainen. Sinulle Suomi on todella kylmä.">Você é brasileira. Para você, a Finlândia é muito fria.</p>
    <p class="s" data-h="maia" data-fi="On totta! Mutta sauna siellä on todella hyvä.">É verdade! Mas a sauna de lá é muito boa.</p>
    <p class="s" data-h="jay" data-fi="Kyllä! Sauna on ”esquisita”! (Jay tarkoittaa: herkullinen.)">Sim! A sauna é esquisita!</p>
    <p class="s" data-h="maia" data-fi="Esquisita? Ei, Jay! Portugaliksi ”esquisito” on ”outo”. Hyvä sauna on ”gostosa”.">Esquisita? Não, Jay! Em português, “esquisito” é “estranho”. Sauna boa é “gostosa”.</p>
    <p class="s" data-h="jay" data-fi="Ahaa, selvä. Sauna on gostosa.">Ah, tá. A sauna é gostosa.</p>
    <p class="s" data-h="maia" data-fi="Hyvä! Nyt puhu itsestäsi, Jay. Mistä sinä olet kotoisin?">Muito bem! Agora fala de você, Jay. Você é de onde?</p>
    <p class="s" data-h="jay" data-fi="Olen suomalainen. Puhun suomea, englantia ja espanjaa.">Eu sou finlandês. Eu falo finlandês, inglês e espanhol.</p>
    <p class="s" data-h="maia" data-fi="Entä portugalia?">E português?</p>
    <p class="s" data-h="jay" data-fi="Puhun portugalia ”un poco”.">Eu falo português un poco.</p>
    <p class="s" data-h="maia" data-fi="Um pouco! Portugaliksi se on ”um pouco”, ei ”un poco”.">Um pouco! Em português é “um pouco”, não “un poco”.</p>
    <p class="s" data-h="jay" data-fi="Um pouco. Opiskelen portugalia, jotta voin puhua perheesi kanssa jouluna.">Um pouco. Eu estudo português para falar com a sua família no Natal.</p>
    <p class="s" data-h="maia" data-fi="Kiva! Äitini on hyvin sympaattinen.">Que legal! Minha mãe é muito simpática.</p>
    <p class="s" data-h="jay" data-fi="Minä olen geologi ja sinä olet geologi. Me olemme kollegoita.">Eu sou geólogo e você é geóloga. A gente é colega.</p>
    <p class="s" data-h="maia" data-fi="Kollega ja tyttöystävä, vai mitä?">Colega e namorada, né?</p>
    <p class="s" data-h="jay" data-fi="Né? Mitä ”né” tarkoittaa?">Né? O que significa “né”?</p>
    <p class="s" data-h="maia" data-fi="Se tarkoittaa ”não é” eli ”eikö niin”. Ymmärrätkö nyt?">Significa “não é”. Cê entende agora?</p>
    <p class="s" data-h="jay" data-fi="Kyllä! Kiitos kaikesta, Maia.">Sim! Obrigado por tudo, Maia.</p>
    <p class="s" data-h="maia" data-fi="Ei kestä. Kuva on sinulle.">De nada. A foto é para você.</p>
    <p class="s" data-h="kertoja" data-fi="Jay hymyilee. Hän on väsynyt, mutta onnellinen.">Jay sorri. Ele está cansado, mas está feliz.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Mitä dialogissa tapahtui? Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="nossa, frio, gostosa, inglês, cansada, bem">
      <p>Jay: <span class="aukko" data-oikea="Nossa"></span><span class="pt">! Eu estou muito cansado na foto.</span></p>
      <p><span class="pt">A Maia está com</span> <span class="aukko" data-oikea="frio"></span><span class="pt">. A Finlândia é muito fria para ela.</span></p>
      <p><span class="pt">Para o Jay, a sauna de Kuusamo é</span> <span class="aukko" data-oikea="gostosa"></span>.</p>
      <p><span class="pt">O Jay fala finlandês,</span> <span class="aukko" data-oikea="inglês"></span> <span class="pt">e espanhol.</span></p>
    </div>
  </div>
</section>

<!-- O2 Ser vai estar → T2 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Ser vai estar</h2>
  <p>Suomen ”olla” on portugaliksi kaksi verbiä. <span class="pt">Ser</span> kertoo, kuka tai millainen joku on: kansalaisuus, kotipaikka, luonne. <span class="pt">Estar</span> kertoo, missä joku on ja miltä hänestä tuntuu juuri nyt. Sama sana voi siksi muuttaa merkitystä. <span class="pt">A Maia é bonita</span> tarkoittaa, että Maia on kaunis ihminen. <span class="pt">A Maia está bonita</span> tarkoittaa, että Maia näyttää tänään kauniilta.</p>
  <ul class="esim">
    <li class="s" data-fi="Jay on suomalainen.">O Jay é finlandês.</li>
    <li class="s" data-fi="Jay on Helsingissä.">O Jay está em Helsinque.</li>
    <li class="s" data-fi="Maia on kaunis.">A Maia é bonita.</li>
    <li class="s" data-fi="Maia on kaunis tänään (näyttää nyt kauniilta).">A Maia está bonita.</li>
    <li class="s" data-fi="Jay on onnellinen ihminen (luonne).">O Jay é feliz.</li>
    <li class="s" data-fi="Jay on nyt onnellinen (tunne juuri nyt).">O Jay está feliz.</li>
  </ul>
  <p>Pikkusana <span class="pt">mas</span> on ”mutta”:</p>
  <ul class="esim">
    <li class="s" data-fi="Maia on väsynyt mutta onnellinen.">A Maia está cansada, mas está feliz.</li>
  </ul>
  <div class="muista">
    <p><b>Muista:</b> muodot ovat tuttuja jaksoista 1 ja 2: <span class="pt">sou</span>, <span class="pt">é</span>; <span class="pt">estou</span> (<span class="pt">tô</span>), <span class="pt">está</span> (<span class="pt">tá</span>). Kansalaisuus, kotipaikka ja luonne = <span class="pt">ser</span>. Sijainti ja tunne juuri nyt = <span class="pt">estar</span>.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Ser vai estar?</h3>
    <p class="ohje">Kirjoita verbin <span class="pt">ser</span> tai <span class="pt">estar</span> oikea muoto. Kuka tai millainen (<span class="pt">ser</span>) vai missä tai miltä nyt (<span class="pt">estar</span>)?</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="sou"></span> <span class="pt">finlandês.</span></p>
      <p><span class="pt">Hoje o Jay</span> <span class="aukko" data-oikea="está|tá"></span> <span class="pt">cansado.</span></p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="é"></span> <span class="pt">de Belo Horizonte.</span></p>
      <p><span class="pt">Nossa, eu</span> <span class="aukko" data-oikea="estou|tô"></span> <span class="pt">muito feliz hoje!</span></p>
    </div>
  </div>
</section>

<!-- O3 Miltä nyt tuntuu ja maistuu → T3 -->
<section class="osio">
  <h2>Miltä nyt tuntuu ja maistuu</h2>
  <p>Nälkä, jano ja kylmä sanotaan <span class="pt">estar com</span> + sana: <span class="pt">tô com fome</span> (minulla on nälkä), <span class="pt">tô com sede</span> (minulla on jano), <span class="pt">tô com frio</span> (minulla on kylmä). Hämmästyessä sanotaan <span class="pt">Nossa!</span> (voi että!, vau!; Minasissa myös <span class="pt">nó!</span>).</p>
  <ul class="esim">
    <li class="s" data-sanakuva="syoda" data-fi="Minulla on nälkä. Entä sinulla?">Tô com fome. E você?</li>
    <li class="s" data-sanakuva="vesi" data-fi="Minulla on jano! Onko vettä?">Tô com sede! Tem água?</li>
  </ul>
  <p>Maku: <span class="pt">tá gostoso</span> = maistuu nyt hyvältä; <span class="pt">é gostoso</span> = on aina hyvää. Feminiinisanasta sanotaan <span class="pt">gostosa</span>: <span class="pt">a sauna é gostosa</span>. <span class="pt">Ruim</span> (paha, huono) ei muutu. <span class="pt">Esquisito</span> on ”outo”, ei herkullinen: se oli Jayn espanjavirhe. Ihmisestä <span class="pt">gostoso</span> tarkoittaa ”seksikäs”.</p>
  <ul class="esim">
    <li class="s" data-fi="No, juustopulla on herkullista! (Minas)">Uai, o pão de queijo tá gostoso!</li>
    <li class="s" data-sanakuva="kahvi" data-fi="Voi että, kahvi on pahaa!">Nossa, o café tá ruim!</li>
    <li class="s" data-sanakuva="juusto" data-fi="Tuo juusto on outoa.">Esse queijo é esquisito.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Nälkä, jano ja maku</h3>
    <p class="ohje">Lue tilanne ja kirjoita sana sanapankista. Taivuta se, jos sana kuvaa feminiinisanaa. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="fome, sede, gostoso, ruim, esquisito, cansado, feliz">
      <p>(Haluat syödä.) <span class="pt">Maia, tô com</span> <span class="aukko" data-oikea="fome"></span>!</p>
      <p>(Haluat juoda.) <span class="pt">Moço, tô com</span> <span class="aukko" data-oikea="sede"></span>!</p>
      <p>(Olut maistuu hyvältä.) <span class="pt">Nossa, a cerveja tá</span> <span class="aukko" data-oikea="gostosa"></span>!</p>
      <p>(Vesi maistuu pahalta.) <span class="pt">A água aqui tá</span> <span class="aukko" data-oikea="ruim"></span>.</p>
      <p>(Mehu maistuu oudolta.) <span class="pt">Uai, o suco tá</span> <span class="aukko" data-oikea="esquisito"></span>.</p>
    </div>
  </div>
</section>

<!-- O4 Adjektiivi: suku ja luku → T4 -->
<section class="osio">
  <h2>Adjektiivi: suku ja luku</h2>
  <p>Adjektiivi taipuu sen sanan mukaan, jota se kuvaa: <span class="pt">o carro pequeno</span>, <span class="pt">a casa pequena</span>. Loppu -o muuttuu -a:ksi (<span class="pt">bonito</span>, <span class="pt">bonita</span>); -e ja -z eivät muutu (<span class="pt">grande</span>, <span class="pt">feliz</span>). Monikossa lisätään -s. Miehistä ja naisista yhdessä käytetään maskuliinin monikkoa: <span class="pt">cansados</span>. Muodon valitsee kuvattava, ei puhuja (toisin kuin <span class="pt">obrigado</span> / <span class="pt">obrigada</span>). Adjektiivi tulee yleensä sanan jälkeen: <span class="pt">uma foto bonita</span>. Huomaa: <span class="pt">a foto</span> on feminiini, vaikka loppu on -o.</p>
  <ul class="esim">
    <li class="s" data-fi="Kouvosen auto on pieni.">O carro do Kouvonen é pequeno.</li>
    <li class="s" data-fi="Kuusamon sauna on pieni.">A sauna de Kuusamo é pequena.</li>
    <li class="s" data-fi="Maian perhe on iso.">A família da Maia é grande.</li>
    <li class="s" data-fi="Kuusamon kuvat ovat kauniita.">As fotos de Kuusamo são bonitas.</li>
    <li class="s" data-fi="Jay ja Maia ovat väsyneitä.">O Jay e a Maia estão cansados.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t06-2" data-alt="Piirros: Maia näyttää puhelimestaan maisemakuvaa, jossa on joki. Jay hymyilee ja osoittaa hyllyä, jolla on punainen kivi. Hyllyllä on myös kirjoja ja harmaa kivi."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Adjektiivin oikea muoto</h3>
    <p class="ohje">Kirjoita adjektiivi oikeassa muodossa. Sulkeissa on perusmuoto tai suomenkielinen vihje.</p>
    <div class="aukot">
      <p><span class="pt">A foto é</span> <span class="aukko" data-oikea="bonita"></span>. (<span class="pt">bonito</span>)</p>
      <p><span class="pt">A casa do Jay é</span> <span class="aukko" data-oikea="pequena"></span>. (<span class="pt">pequeno</span>)</p>
      <p><span class="pt">Os presentes são</span> <span class="aukko" data-oikea="grandes"></span>. (iso)</p>
      <p><span class="pt">A Maia está muito</span> <span class="aukko" data-oikea="feliz"></span> <span class="pt">hoje.</span> (onnellinen)</p>
    </div>
  </div>
</section>

<!-- O5 Kielet ja kielitaito → T5 -->
<section class="osio">
  <h2>Kielet ja kielitaito</h2>
  <p>Kielet kirjoitetaan pienellä: <span class="pt">português</span>, <span class="pt">inglês</span>, <span class="pt">espanhol</span>. Kieli tulee ilman artikkelia: <span class="pt">falo inglês</span>. <span class="pt">Estudar</span> (opiskella) ja <span class="pt">entender</span> (ymmärtää) ovat säännöllisiä: <span class="pt">estudo, estuda; entendo, entende</span>. <span class="pt">Não entendi</span> on ”en ymmärtänyt” juuri kuulemaasi.</p>
  <ul class="esim">
    <li class="s" data-fi="Puhutko englantia? – Puhun.">Você fala inglês? – Falo, sim.</li>
    <li class="s" data-fi="Puhun espanjaa ja vähän portugalia.">Eu falo espanhol e um pouco de português.</li>
    <li class="s" data-fi="Ymmärrätkö espanjaa? – Vähän.">Você entende espanhol? – Entendo um pouco.</li>
  </ul>
  <p><span class="pt">Também</span> on ”myös”: <span class="pt">eu também</span> = minäkin. <span class="pt">Conhecer</span> on tuntea ihminen tai paikka: <span class="pt">Você conhece BH?</span> Minä-muoto on <span class="pt">conheço</span> (ç ääntyy s).</p>
  <ul class="esim">
    <li class="s" data-fi="Maia opiskelee suomea. – Minäkin!">A Maia estuda finlandês. – Eu também!</li>
    <li class="s" data-fi="Tunnetko Maian perheen? – En, mutta haluan tutustua!">Você conhece a família da Maia? – Não, mas eu quero conhecer!</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Você fala inglês?|Cê fala inglês?|Ocê fala inglês?|Fala inglês?"><p class="fi">Puhutko englantia?</p><p class="s" data-fi="Puhutko englantia?">Você fala inglês?</p></div>
    <div class="kaanna" data-oikea="Eu também estudo português.|Também estudo português.|Eu estudo português também.|Estudo português também."><p class="fi">Minäkin opiskelen portugalia.</p><p class="s" data-fi="Minäkin opiskelen portugalia.">Eu também estudo português.</p></div>
    <div class="kaanna" data-oikea="Eu entendo um pouco de espanhol.|Entendo um pouco de espanhol.|Eu entendo espanhol um pouco.|Entendo espanhol um pouco."><p class="fi">Ymmärrän vähän espanjaa.</p><p class="s" data-fi="Ymmärrän vähän espanjaa.">Eu entendo um pouco de espanhol.</p></div>
    <div class="kaanna" data-oikea="Você conhece a Marta?|Cê conhece a Marta?|Ocê conhece a Marta?|Conhece a Marta?|Você conhece a dona Marta?|Cê conhece a dona Marta?|Ocê conhece a dona Marta?|Conhece a dona Marta?|Você conhece dona Marta?|Cê conhece dona Marta?|Ocê conhece dona Marta?|Conhece dona Marta?"><p class="fi">Tunnetko Martan?</p><p class="s" data-fi="Tunnetko Martan?">Você conhece a Marta?</p></div>
  </div>
</section>

<!-- O6 Kun sana puuttuu: kysy ja pyydä apua → T6 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Kun sana puuttuu: kysy ja pyydä apua</h2>
  <p>Kun et tiedä sanaa, kysy <span class="pt">Como se diz … em português?</span> (Miten … sanotaan portugaliksi?) tai osoita ja kysy <span class="pt">Como se diz isso?</span> Kun et tunne sanaa, kysy <span class="pt">O que significa …?</span> (Mitä … tarkoittaa?), kuten Jay dialogissa. Apua pyydetään <span class="pt">Pode me ajudar?</span> (Voitko auttaa minua?). <span class="pt">Ajudar</span> on ”auttaa” (<span class="pt">ajudo, ajuda</span>). <span class="pt">Me</span> on ”minua”: opettele koko ilmaus kerralla.</p>
  <p class="ohje">Kotona Sörnäisissä Maia esittää Belo Horizonten leipomon myyjää, ja Jay harjoittelee.</p>
  <p class="s" data-h="jay" data-fi="Anteeksi, voitteko auttaa minua?">Com licença, pode me ajudar?</p>
  <p class="s" data-h="maia" data-fi="Kyllä! Anna kuulua.">Sim! Pode falar.</p>
  <p class="s" data-h="jay" data-fi="Miten tämä sanotaan portugaliksi? (Jay osoittaa juustopullaa.)">Como se diz isso em português?</p>
  <p class="s" data-h="maia" data-fi="Juustopulla tietysti! (Minas)">Pão de queijo, uai!</p>
  <ul class="esim">
    <li class="s" data-fi="Mitä esquisito tarkoittaa? – Se tarkoittaa outoa.">O que significa “esquisito”? – Significa “estranho”.</li>
    <li class="s" data-fi="Maia auttaa Jayta.">A Maia ajuda o Jay.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Mitä sanot?</h3>
    <p class="ohje">Lue tilanne ja kirjoita koko lause portugaliksi.</p>
    <div class="aukot">
      <p>Osoitat esinettä, jonka nimeä et tiedä. Kysy, miten se sanotaan portugaliksi: <span class="aukko" data-oikea="Como se diz isso em português?|Como se diz isso?"></span></p>
      <p>Kyltissä on sana, jota et tunne. Osoita sitä ja kysy, mitä se tarkoittaa: <span class="aukko" data-oikea="O que significa isso?|O que isso significa?|O que significa?"></span></p>
      <p>Olet eksyksissä. Pyydä tuntematonta naista kohteliaasti auttamaan: <span class="aukko" data-oikea="A senhora pode me ajudar?|Pode me ajudar?|Você pode me ajudar?"></span></p>
    </div>
  </div>
</section>

<!-- O7 Por ja para → T7 -->
<section class="osio">
  <h2>Por ja para</h2>
  <p>Kun annat jotain, sano <span class="pt">para</span> (jollekulle): <span class="pt">A foto é para você.</span> (Kuva on sinulle.) Kun kiität jostakin, sano <span class="pt">por</span>: <span class="pt">Obrigado por tudo!</span> (Kiitos kaikesta!) Muut käytöt ovat Treino-sivulla.</p>
  <ul class="esim">
    <li class="s" data-fi="Tämä kahvi on sinulle.">Este café é para você.</li>
    <li class="s" data-fi="Kiitos kaikesta!">Obrigado por tudo!</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Por vai para?</h3>
    <p class="ohje">Kirjoita <span class="pt">por</span> tai <span class="pt">para</span>.</p>
    <div class="aukot">
      <p><span class="pt">Este presente é</span> <span class="aukko" data-oikea="para|pra"></span> <span class="pt">você.</span></p>
      <p><span class="pt">Obrigado</span> <span class="aukko" data-oikea="por"></span> <span class="pt">tudo, Maia!</span></p>
      <p><span class="pt">Dona Marta, este pão de queijo é</span> <span class="aukko" data-oikea="para|pra"></span> <span class="pt">a senhora.</span></p>
    </div>
  </div>
</section>

<!-- O8 Ääntäminen: g ja j → T8 -->
<section class="osio">
  <h2>Ääntäminen: g ja j</h2>
  <p>Kirjain <b>g</b> ennen a:ta, o:ta, u:ta tai konsonanttia on kova g. Ennen e:tä ja i:tä g on zh (soinnillinen sh). Kun kova g tulee e:n tai i:n eteen, kirjoitetaan gu, eikä u kuulu. Kirjain <b>j</b> on aina zh. Espanjasta poiketen <span class="pt">hoje</span> on ”O-zhi”, ei ”ho-he”.</p>
  <ul class="esim">
    <li class="s">gostoso</li>
    <li class="s">grande</li>
    <li class="s">obrigado</li>
    <li class="s">gente</li>
    <li class="s">geólogo</li>
    <li class="s">guitarra</li>
    <li class="s">hoje</li>
    <li class="s">já</li>
    <li class="s">ajudar</li>
  </ul>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>8. Sanelu: g ja j</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Hoje a gente tá feliz."></div>
    <div class="sanelu" data-puhu="A gente tá com fome hoje."></div>
  </div>
</section>

<!-- O9 Oikea asiakirja: vanha viestiketju Kuusamosta → T9 -->
<section class="osio" data-paikka="kuusamo">
  <h2>Vanha viestiketju: Kuusamo</h2>
  <p class="ohje">Kuvan nähtyään Maia avaa puhelimestaan vanhan viestiketjun Kuusamon kenttätyön ajalta. Silloin he olivat vasta kollegoita. Napauta viestiä: kuulet sen ja näet suomennoksen.</p>
  <div class="chat" data-otsikko="Jay (RRC)" data-paiva="Kuusamo, setembro" data-mina="maia">
    <p data-h="jay" data-aika="07:12" data-fi="Huomenta, Maia! Voitko hyvin?">Bom dia, Maia! Você está bem?</p>
    <p data-h="maia" data-aika="07:15" data-fi="Huomenta! Minulla on kylmä. Suomi on todella kylmä!">Bom dia! Estou com frio. A Finlândia é muito fria!</p>
    <p data-h="jay" data-aika="12:30" data-fi="Minulla on nälkä! Entä sinulla?">Tô com fome! E você?</p>
    <p data-h="maia" data-aika="12:31" data-fi="Minullakin. Ja minulla on jano!">Eu também. E tô com sede!</p>
    <p data-h="maia" data-aika="18:40" data-fi="Olen tosi väsynyt. Entä sinä?">Estou muito cansada. E você?</p>
    <p data-h="jay" data-aika="18:42" data-fi="Minäkin olen väsynyt. Mutta sauna on kuuma!">Estou cansado também. Mas a sauna está quente!</p>
    <p data-h="maia" data-aika="21:05" data-fi="Sinä olet tosi mukava, Jay.">Você é muito simpático, Jay.</p>
    <p data-h="jay" data-aika="21:06" data-fi="Ja sinä olet tosi kaunis.">E você é muito bonita.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>9. Vastaa viestiketjun perusteella</h3>
    <p class="ohje">Kirjoita yksi sana. Tieto löytyy viesteistä.</p>
    <div class="aukot">
      <p><span class="pt">De manhã, a Maia está com</span> <span class="aukko" data-oikea="frio"></span>.</p>
      <p>(12.30) <span class="pt">O Jay está com</span> <span class="aukko" data-oikea="fome"></span>.</p>
      <p><span class="pt">De noite, o Jay e a Maia estão</span> <span class="aukko" data-oikea="cansados"></span>.</p>
    </div>
  </div>
</section>

<!-- O10 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen. Mallit ovat Jayn vastauksia.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você fala inglês?</span></summary>
      <p class="s" data-fi="Puhun kyllä. Ja puhun vähän portugalia.">Falo, sim. E falo um pouco de português.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você está com fome?</span></summary>
      <p class="s" data-fi="On kyllä! Minulla on nälkä ja jano.">Tô, sim! Tô com fome e com sede.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você conhece Belo Horizonte?</span></summary>
      <p class="s" data-fi="En, mutta haluan tutustua!">Não, mas eu quero conhecer!</p>
    </details>
  </div>
</section>

<section class="osio" data-ei-sivulle data-paikka="sornainen-vaasanaukio">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l06">
      <li>Osaan kertoa, mitä kieliä puhun ja ymmärrän.</li>
      <li>Osaan valita ser- ja estar-verbin.</li>
      <li>Osaan sanoa, että minulla on nälkä, jano tai kylmä.</li>
      <li>Osaan kysyä sanaa ja pyytää apua.</li>
    </ul>
  </div>

  <div class="kotitehtava" data-id="l06">
    <h3>Kotitehtävä</h3>
    <div class="dokumentti kalenteri oma" data-tallenna="l06-viesti" lang="pt-BR">
      <div class="kal-yla"><b>Mensagem para a Maia</b><small>kirjoita viesti: kuka olet, miten voit tänään</small></div>
      <div class="kal-rivit">
        <label>Eu sou… <input name="sou" placeholder="Eu sou finlandês / finlandesa."></label>
        <label>Eu estou… <input name="estou" placeholder="Hoje eu estou cansado / feliz."></label>
        <label>Eu falo… <input name="falo" placeholder="Eu falo finlandês e um pouco de português."></label>
        <label>Eu estudo… <input name="lopuksi" placeholder="Eu estudo português para falar com a família."></label>
      </div>
    </div>
    <p>Kirjoita 5–6 lausetta itsestäsi portugaliksi: mistä olet, mitä kieliä puhut, miten voit tänään ja miksi opiskelet portugalia. Käytä sekä verbiä <span class="pt">ser</span> että verbiä <span class="pt">estar</span> ja ainakin kerran sanaa <span class="pt">para</span>. Sano teksti sitten ääneen.</p>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Minä olen suomalainen.">Eu sou finlandês.</p>
      <p class="s" data-fi="Olen Helsingistä.">Eu sou de Helsinque.</p>
      <p class="s" data-fi="Puhun suomea, englantia ja vähän portugalia.">Eu falo finlandês, inglês e um pouco de português.</p>
      <p class="s" data-fi="Tänään olen väsynyt, mutta olen onnellinen.">Hoje estou cansado, mas estou feliz.</p>
      <p class="s" data-fi="Minulla on nälkä. Entä sinulla?">Tô com fome. E você?</p>
      <p class="s" data-fi="Opiskelen portugalia, jotta voin puhua Maian perheen kanssa.">Eu estudo português para falar com a família da Maia.</p>
    </details>
  </div>
</section>
`,

  /* Treino (#l06-treino, G7): 28 kohdetta jakson sanoista (ser ja estar 4, nälkä, jano ja maku 7, adjektiivit 5,
     kielet 5, kysy ja pyydä apua 3, por ja para 4), kertaus l05 6 ja l03 4 = 38. Kaikki kirjoitetaan.
     Ylivuoto (G6, suunnitelman askel 0 ja 1): teemasanasto ”Maat ja muut kielet”, espanjavertailu ja kulttuuri.
     Oppija-lukija 14.12.: por/para-opetuksen loput (para + perusmuoto, por aqui, pelo, pela) sivulta tänne. */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 5 ja 3 sanoja, ja sivun lopussa ovat maat ja muut kielet sekä kulttuuriosio.</p>

<section class="osio">
  <h2>Jakso 6: ser ja estar, tunteet ja maku</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Ser vai estar?</h3>
    <p class="ohje">Kirjoita verbin <span class="pt">ser</span> tai <span class="pt">estar</span> oikea muoto.</p>
    <div class="aukot">
      <p><span class="pt">A Marta</span> <span class="aukko" data-oikea="é"></span> <span class="pt">brasileira.</span></p>
      <p><span class="pt">Hoje eu</span> <span class="aukko" data-oikea="estou|tô"></span> <span class="pt">com frio.</span></p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="está|tá"></span> <span class="pt">cansada hoje.</span></p>
      <p><span class="pt">A gente</span> <span class="aukko" data-oikea="está|tá"></span> <span class="pt">em Helsinque.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Nälkä, jano ja maku</h3>
    <p class="ohje">Lue tilanne ja kirjoita sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="fome, sede, frio, gostoso, esquisito, nossa, feliz, bonita">
      <p>(Haluat syödä.) <span class="pt">Tô com</span> <span class="aukko" data-oikea="fome"></span><span class="pt">. Vamos comer?</span></p>
      <p>(Haluat vettä.) <span class="pt">Uai, tô com</span> <span class="aukko" data-oikea="sede"></span>!</p>
      <p>(Helsingissä on kymmenen astetta pakkasta.) <span class="pt">Nossa, tô com</span> <span class="aukko" data-oikea="frio"></span>!</p>
      <p>(Kahvi maistuu nyt hyvältä.) <span class="pt">O café hoje tá</span> <span class="aukko" data-oikea="gostoso"></span>!</p>
      <p>(Jay oppii sanan.) <span class="pt">Em português,</span> <span class="aukko" data-oikea="esquisito"></span> <span class="pt">é “estranho”.</span></p>
      <p>(Hämmästyt samalla sanalla kuin Jay dialogissa.) <span class="aukko" data-oikea="Nossa"></span><span class="pt">! Que bonito!</span></p>
      <p>(Jay hymyilee.) <span class="pt">O Jay tá</span> <span class="aukko" data-oikea="feliz"></span> <span class="pt">hoje.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Adjektiivin muoto</h3>
    <p class="ohje">Kirjoita adjektiivi oikeassa muodossa. Sulkeissa on perusmuoto tai suomenkielinen vihje.</p>
    <div class="aukot">
      <p><span class="pt">O presente da Maia é</span> <span class="aukko" data-oikea="pequeno"></span>. (pieni)</p>
      <p><span class="pt">O mercado de Hakaniemi é</span> <span class="aukko" data-oikea="grande"></span>. (iso)</p>
      <p><span class="pt">A Maia e o Anderson são</span> <span class="aukko" data-oikea="bonitos"></span>. (<span class="pt">bonito</span>)</p>
      <p><span class="pt">Os queijos aqui são</span> <span class="aukko" data-oikea="pequenos"></span>. (<span class="pt">pequeno</span>)</p>
      <p><span class="pt">O pão aqui é</span> <span class="aukko" data-oikea="ruim"></span>. (huono)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Kielet: käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Eu falo inglês e espanhol.|Falo inglês e espanhol.|Eu falo espanhol e inglês.|Falo espanhol e inglês."><p class="fi">Puhun englantia ja espanjaa.</p><p class="s" data-fi="Puhun englantia ja espanjaa.">Eu falo inglês e espanhol.</p></div>
    <div class="kaanna" data-oikea="A Maia estuda finlandês.|Ela estuda finlandês."><p class="fi">Maia opiskelee suomea.</p><p class="s" data-fi="Maia opiskelee suomea.">A Maia estuda finlandês.</p></div>
    <div class="kaanna" data-oikea="Eu não entendo inglês.|Não entendo inglês."><p class="fi">En ymmärrä englantia.</p><p class="s" data-fi="En ymmärrä englantia.">Eu não entendo inglês.</p></div>
    <div class="kaanna" data-oikea="Eu também!"><p class="fi">Minäkin!</p><p class="s" data-fi="Minäkin!">Eu também!</p></div>
    <div class="kaanna" data-oikea="Eu conheço Belo Horizonte.|Conheço Belo Horizonte.|Eu conheço BH.|Conheço BH."><p class="fi">Tunnen Belo Horizonten.</p><p class="s" data-fi="Tunnen Belo Horizonten.">Eu conheço Belo Horizonte.</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Mitä sanot?</h3>
    <p class="ohje">Lue tilanne ja kirjoita koko lause portugaliksi.</p>
    <div class="aukot">
      <p>Kuulet Belo Horizontessa sanan <span class="pt">quitanda</span>. Kysy, mitä se tarkoittaa: <span class="aukko" data-oikea="O que significa quitanda?|O que quitanda significa?|Quitanda? O que significa?"></span></p>
      <p>Kysy, miten ”avain” sanotaan portugaliksi: <span class="aukko" data-oikea="Como se diz avain em português?|Como se diz avain?"></span></p>
      <p>Pyydä Maialta apua: <span class="aukko" data-oikea="Pode me ajudar?|Você pode me ajudar?|Cê pode me ajudar?|Ocê pode me ajudar?|Me ajuda?"></span></p>
    </div>
  </div>

  <h3>Por ja para: lisää</h3>
  <p>Perusmuodon edellä <span class="pt">para</span> on ”jotta”: <span class="pt">Estudo português para falar com a família.</span> <span class="pt">Por</span> on myös ”kautta”: <span class="pt">por aqui</span> (tätä kautta). <span class="pt">Por</span> yhtyy artikkeliin: <span class="pt">por + o = pelo</span>, <span class="pt">por + a = pela</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Opiskelen, jotta voin puhua portugalia.">Eu estudo para falar português.</li>
    <li class="s" data-fi="Kiitos avusta!">Obrigada pela ajuda!</li>
    <li class="s" data-fi="Kiitos kahvista!">Obrigado pelo café!</li>
    <li class="s" data-fi="Mennään tätä kautta.">A gente vai por aqui.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Por vai para?</h3>
    <p class="ohje">Kirjoita <span class="pt">por</span>, <span class="pt">para</span>, <span class="pt">pelo</span> tai <span class="pt">pela</span>.</p>
    <div class="aukot">
      <p><span class="pt">Obrigado</span> <span class="aukko" data-oikea="pelo"></span> <span class="pt">pão de queijo, dona Marta!</span></p>
      <p><span class="pt">Obrigado</span> <span class="aukko" data-oikea="pela"></span> <span class="pt">foto, Maia!</span></p>
      <p><span class="pt">A Maia estuda finlandês</span> <span class="aukko" data-oikea="para|pra"></span> <span class="pt">falar com a Purjo.</span></p>
      <p><span class="pt">Moço, o mercado é</span> <span class="aukko" data-oikea="por"></span> <span class="pt">aqui?</span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 5 ja 3</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Perhe</h3>
    <p class="ohje">Kirjoita puuttuva sana. Sulkeissa on perusmuoto tai vihje.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="tenho"></span> <span class="pt">dois irmãos.</span> (<span class="pt">ter</span>)</p>
      <p><span class="pt">A</span> <span class="aukko" data-oikea="minha"></span> <span class="pt">mãe é finlandesa.</span> (minun)</p>
      <p><span class="pt">O irmão</span> <span class="aukko" data-oikea="dela"></span> <span class="pt">é o Anderson.</span> (hänen = Maian)</p>
      <p><span class="pt">Quantos anos você</span> <span class="aukko" data-oikea="tem"></span>? (<span class="pt">ter</span>)</p>
      <p><span class="pt">O Jay é o</span> <span class="aukko" data-oikea="namorado"></span> <span class="pt">da Maia.</span> (poikaystävä)</p>
      <p>Kaveri auttoi sinua. Kiitä rennosti (ei <span class="pt">obrigado</span>): <span class="aukko" data-oikea="Valeu!|Valeu, sô!"></span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>8. Kaupassa</h3>
    <p class="ohje">Kirjoita puuttuva sana. Sulkeissa on vihje.</p>
    <div class="aukot">
      <p><span class="aukko" data-oikea="Quanto"></span> <span class="pt">custa o queijo?</span> (paljonko)</p>
      <p><span class="pt">Com licença, tem</span> <span class="aukko" data-oikea="banheiro"></span> <span class="pt">aqui?</span> (vessa)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="quero|queria"></span> <span class="pt">um pão, por favor.</span> (haluta)</p>
      <p>– <span class="pt">Obrigado!</span> – <span class="pt">De</span> <span class="aukko" data-oikea="nada"></span>!</p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Maat ja muut kielet</h2>
  <div class="teema" data-otsikko="Maat" data-sanat="brasil,portugal,espanha,suécia,alemanha,frança"></div>
  <div class="teema" data-otsikko="Muut kielet (sama sana on miehen kansalaisuus)" data-sanat="francês,alemão,sueco"></div>
  <div class="muista">
    <p><b>Espanjasta apua:</b> adjektiivit taipuvat kuten espanjassa (<span class="pt">cansado</span>, <span class="pt">cansada</span>), ja <span class="pt">ser</span> ja <span class="pt">estar</span> ovat sama pari. <span class="pt">Por</span> ja <span class="pt">para</span> toimivat lähes samoin. Ansa: <span class="pt">esquisito</span> on ”outo”, mutta espanjan <span class="es-sana" lang="es">exquisito</span> (= herkullinen) on portugaliksi <span class="pt">gostoso</span>. Ääntämisessä ero on suuri: g ennen e:tä ja i:tä sekä j ovat portugaliksi zh, eivät karhea h.</p>
  </div>
</section>

<!-- O11 Kulttuuri (suunnitelma: oppitunnilta Treinon loppuun luettavaksi) -->
<aside class="kulttuuri" data-paikka="kuusamo">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Kuusamo ja sauna</h3>
  <figure class="kuva" data-kuva="kuusamo"></figure>
  <p>Kuusamo on kaupunki Koillismaalla Pohjois-Suomessa, lähellä Venäjän rajaa. Geologille se on kiinnostava, koska kallioperä on miljardeja vuosia vanhaa, ja alueelta on etsitty kultaa ja kobolttia. Jayn ja Maian kenttätyössä kuljettiin kallioilla, otettiin kivinäytteitä ja kirjattiin ylös, mitä kivet kertovat.</p>
  <p>Illalla lämmitettiin sauna. Sana <span class="pt">sauna</span> on suomalainen, ja se on levinnyt lähes sellaisenaan moniin kieliin, myös portugaliin. Suomalainen saunakulttuuri otettiin UNESCOn aineettoman kulttuuriperinnön luetteloon vuonna 2020.</p>
</aside>
`
});
