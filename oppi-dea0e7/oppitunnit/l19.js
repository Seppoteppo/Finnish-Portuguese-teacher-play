/* Jakso 19: Retket Ouro Pretoon ja Inhotimiin, paluulento. Oma materiaali, ei kirjan tekstiä.
   Kielioppi: adverbit, -íssimo. Ääntäminen: lauseen ääntäminen.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l19, ”Tottakain arvio l19” ja liite; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l19): opetuslohkot O1–O11, kunkin perässä tehtävä (kaikki kirjoitettavia), Treino-sivu
   kentässä treino. Dialogien 36 äänitettyä repliikkiä ennallaan; kaksi uutta repliikkiä (Mateus dialogissa 1, Maia
   dialogissa 2, XTTS). Tottakain arvion mukaan: sanelu T9.1 ”O mercado tá fechado, infelizmente.” (museu ei ole opetettu),
   vihjeet T1:ssä ja T6.3:ssa (ingresso pakottuu kahdesti), kotitehtävän malli Andersonille, avaimet gostosíssimo,
   altíssima ja cansadíssima. Museon ja lähtöselvityksen roolit ovat pieniä neutraaleja rooleja (mies7, nainen5); museo on
   nimetön, eikä kohtauksissa ole tarinan henkilöitä. -íssimo-, feminiini- ja -mente-muotojen huom-kentässä
   ”perusmuoto {x}”, jotta portti tunnistaa ne perusmuodon muodoiksi.
   Tottakain toteutusarvio (16.12.): kupla lembranças (postikortin otsikko); 2.2 ja Treinon 4.3 hyväksyvät myös
   ”cinto de segurança”; 2.3 ja 5.1 lisämuunnelmat. */
Kurssi.lisaa({
  id: 'l19',
  lyhyt: '19',
  jakso: 'Jakso 19',
  otsikko: 'Matkakertomus: adverbit ja -íssimo',
  lahde: 'Aihe: automatka, nähtävyydet ja lentokenttä · Kielioppi: adverbit, -íssimo · Ääntäminen: lauseen ääntäminen',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'geologi, Jayn opettaja' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, väsynyt turisti' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli' },
    mateus: { nimi: 'Mateus', tyyppi: 'mies', vaihto: 3, kuvaus: 'sovelluskuljettaja, ajaa varovasti' },
    murilo: { nimi: 'Murilo', tyyppi: 'mies', vaihto: 4, kuvaus: 'historianopettaja' },
    kavija: { nimi: 'Kävijä', tyyppi: 'mies', vaihto: 7, kuvaus: 'museon kävijä (pieni rooli)' },
    virkailija: { nimi: 'Virkailija', tyyppi: 'nainen', vaihto: 5, kuvaus: 'virkailija museossa ja lentokentällä (pieni rooli)' },
    matkustaja: { nimi: 'Matkustaja', tyyppi: 'mies', vaihto: 7, kuvaus: 'matkustaja lähtöselvityksessä (pieni rooli)' }
  },

  aiheet: ['liike', 'kaupunki', 'luonto', 'aika'],
  uudistettu: true,

  /* Jäädytetyt 21 sanaa (UUDISTUS_TREMBAO_SANAT.md l19): posto = ”posto (de gasolina)”, rapidinho = ”rapidinho (Minas: rapidim)”. */
  sanasto: [
    'viagem', 'estrada', 'dirigir', 'cinto', 'posto', 'trânsito', 'demorar', 'acidente', 'perigoso', 'seguro', 'rápido',
    'demais', 'infelizmente', 'ingresso', 'fila', 'aberto', 'fechado', 'igreja', 'corredor', 'rapidinho', 'ladeira'
  ],

  sanat: {
     'músico': { fi: 'muusikko', aa: 'MU-zi-ku', ipa: '[ˈmuziku]', sl: 'substantiivi, maskuliini' },
   'cuidadosamente': { fi: 'huolellisesti, varovasti', aa: 'kui-da-do-za-MẼ-tsi', ipa: '[kujdadɔzɐˈmẽtʃi]', sl: 'adverbi', huom: 'adjektiivista {cuidadoso}' },
    'cuidadoso': { fi: 'huolellinen, varovainen', aa: 'kui-da-DO-zu', ipa: '[kujdaˈdozu]', sl: 'adjektiivi', huom: 'adverbi {cuidadosamente}' },
    // uudistus 14.12.2026: jakson uudet avaimet (ei aiemmin kurssissa)
    'estrada': { fi: 'maantie, tie', aa: 'es-TRA-da', ipa: '[esˈtɾadɐ]', sl: 'substantiivi, feminiini', huom: 'na estrada = tiellä; kaupungin katu on {rua}' },
    'dirigir': { fi: 'ajaa (autoa)', aa: 'di-ri-ZHIH', ipa: '[dʒiɾiˈʒih]', sl: 'verbi, perusmuoto', huom: 'eu {dirijo} (g → j), você {dirige}; espanjaksi conducir' },
    'dirigiu': { fi: 'ajoi (autoa)', aa: 'di-ri-ZHIU', ipa: '[dʒiɾiˈʒiw]', sl: 'verbi, perfekti', huom: 'perusmuoto {dirigir}' },
    'trânsito': { fi: 'liikenne; ruuhka', aa: 'TRÃ-zi-tu', ipa: '[ˈtɾɐ̃zitu]', sl: 'substantiivi, maskuliini', huom: 'tem muito trânsito = on paljon liikennettä, on ruuhkaa' },
    'perigoso': { fi: 'vaarallinen', aa: 'pe-ri-GO-zu', ipa: '[peɾiˈɡozu]', sl: 'adjektiivi', huom: 'feminiini {perigosa}; espanjaksi peligroso' },
    'perigosa': { fi: 'vaarallinen (feminiinisanasta)', aa: 'pe-ri-GO-za', ipa: '[peɾiˈɡɔzɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {perigoso}; a estrada é perigosa = tie on vaarallinen' },
    'perigosas': { fi: 'vaaralliset (feminiinin monikko)', aa: 'pe-ri-GO-zas', ipa: '[peɾiˈɡɔzɐs]', sl: 'adjektiivi, monikko', huom: 'perusmuoto {perigoso}' },
    'perigosíssima': { fi: 'tosi vaarallinen (feminiinisanasta)', aa: 'pe-ri-go-ZI-si-ma', ipa: '[peɾiɡoˈzisimɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {perigoso} + -íssimo' },
    'ouro preto': { fi: 'Ouro Preto (vanha kultakaupunki Minas Geraisissa)', aa: 'OU-ru PRE-tu', ipa: '[ˈowɾu ˈpɾetu]', sl: 'kaupungin nimi', huom: 'kirjaimellisesti ”musta kulta”: {ouro} + {preto}' },
    'ouro': { fi: 'kulta', aa: 'OU-ru', ipa: '[ˈowɾu]', sl: 'substantiivi, maskuliini' },
    'quer dizer': { fi: 'tarkoittaa', aa: 'KEH di-ZEH', ipa: '[kɛh dʒiˈzeh]', sl: 'ilmaus', huom: '{querer} + {dizer}; O que quer dizer…? = mitä … tarkoittaa?' },
    'em pouco tempo': { fi: 'pian, lyhyessä ajassa', aa: 'ẽi POU-ku TẼ-pu', ipa: '[ẽj ˈpowku ˈtẽpu]', sl: 'ilmaus' },
    'durante': { fi: 'aikana, ajan', aa: 'du-RÃ-tsi', ipa: '[duˈɾɐ̃tʃi]', sl: 'prepositio', huom: 'durante muito tempo = pitkään' },
    'posto de gasolina': { fi: 'huoltoasema', aa: 'POS-tu di ga-zo-LI-na', ipa: '[ˈpostu dʒi ɡazoˈlinɐ]', sl: 'ilmaus', huom: 'puheessa usein vain {posto}; espanjaksi gasolinera' },
    'demorar': { fi: 'kestää (kauan), viipyä', aa: 'de-mo-RAH', ipa: '[demoˈɾah]', sl: 'verbi, perusmuoto', huom: 'Quanto tempo demora? = kauanko kestää?; vai demorar = siinä kestää' },
    'demora': { fi: 'kestää', aa: 'de-MO-ra', ipa: '[deˈmɔɾɐ]', sl: 'verbi', huom: 'perusmuoto {demorar}; Demora muito? = kestääkö kauan?' },
    'acidente': { fi: 'onnettomuus', aa: 'a-si-DẼ-tsi', ipa: '[asiˈdẽtʃi]', sl: 'substantiivi, maskuliini', huom: 'teve um acidente = sattui onnettomuus' },
    'quanto tempo': { fi: 'kuinka kauan', aa: 'KUÃ-tu TẼ-pu', ipa: '[ˈkwɐ̃tu ˈtẽpu]', sl: 'ilmaus', huom: '{quanto} + {tempo}' },
    'rápida': { fi: 'nopea (feminiinisanasta)', aa: 'HA-pi-da', ipa: '[ˈhapidɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {rápido}' },
    'demais': { fi: 'liikaa; (puhekieli) tosi, todella', aa: 'di-MAIS', ipa: '[dʒiˈmajs]', sl: 'adverbi', huom: 'bebi demais = join liikaa; bonito demais = tosi kaunis' },
    'gostosíssimo': { fi: 'tosi herkullinen', aa: 'gos-to-ZI-si-mu', ipa: '[ɡostoˈzisimu]', sl: 'adjektiivi', huom: 'perusmuoto {gostoso} + -íssimo' },
    'altíssima': { fi: 'tosi korkea (feminiinisanasta)', aa: 'au-TSI-si-ma', ipa: '[awˈtʃisimɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {alto} + -íssimo' },
    'cansadíssima': { fi: 'aivan poikki (nainen)', aa: 'kã-sa-DI-si-ma', ipa: '[kɐ̃saˈdʒisimɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {cansado} + -íssimo' },
    'seguro': { fi: 'turvallinen; vakuutus', aa: 'se-GU-ru', ipa: '[seˈɡuɾu]', sl: 'adjektiivi; substantiivi, maskuliini', huom: 'feminiini {segura}; {seguro de viagem} = matkavakuutus; espanjaksi seguro' },
    'segura': { fi: 'turvallinen (feminiinisanasta)', aa: 'se-GU-ra', ipa: '[seˈɡuɾɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {seguro}' },
    'seguro de viagem': { fi: 'matkavakuutus', aa: 'se-GU-ru di vi-A-zhẽi', ipa: '[seˈɡuɾu dʒi viˈaʒẽj]', sl: 'ilmaus', huom: '{seguro} + {viagem}' },
    'ingresso': { fi: 'pääsylippu', aa: 'ĩ-GRE-su', ipa: '[ĩˈɡɾɛsu]', sl: 'substantiivi, maskuliini', huom: 'Quanto custa o ingresso? = paljonko pääsylippu maksaa?; espanjaksi entrada' },
    'ingressos': { fi: 'pääsyliput', aa: 'ĩ-GRE-sus', ipa: '[ĩˈɡɾɛsus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {ingresso}' },
    'fila': { fi: 'jono', aa: 'FI-la', ipa: '[ˈfilɐ]', sl: 'substantiivi, feminiini', huom: 'Essa é a fila? = onko tämä jono?' },
    'aberto': { fi: 'auki, avoinna', aa: 'a-BEH-tu', ipa: '[aˈbɛhtu]', sl: 'adjektiivi', huom: 'feminiini {aberta}; verbistä {abrir}' },
    'aberta': { fi: 'auki (feminiinisanasta)', aa: 'a-BEH-ta', ipa: '[aˈbɛhtɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {aberto}' },
    'fechado': { fi: 'kiinni, suljettu', aa: 'fe-SHA-du', ipa: '[feˈʃadu]', sl: 'adjektiivi', huom: 'feminiini {fechada}; ansa: espanjan fecha = päivämäärä' },
    'fechada': { fi: 'kiinni (feminiinisanasta)', aa: 'fe-SHA-da', ipa: '[feˈʃadɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {fechado}' },
    'rapidinho': { fi: 'nopeasti; hetkinen', aa: 'ha-pi-DĨ-nju', ipa: '[hapiˈdʒĩɲu]', sl: 'adverbi', huom: 'Espera rapidinho! = odota hetki!; Minasissa {rapidim}' },
    'rapidim': { fi: 'nopeasti; hetkinen (Minas)', aa: 'ha-pi-DĨ', ipa: '[hapiˈdʒĩ]', sl: 'adverbi', huom: 'Minas, puhekieltä: perusmuoto {rapidinho}' },
    'horários': { fi: 'aukioloajat; aikataulut', aa: 'o-RA-rius', ipa: '[oˈɾaɾjus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {horário}' },
    'grátis': { fi: 'ilmainen, ilmaiseksi', aa: 'GRA-tsis', ipa: '[ˈɡɾatʃis]', sl: 'adjektiivi, adverbi', huom: 'ei muutu' },
    'a terra': { fi: 'maapallo', aa: 'a TE-ha', ipa: '[a ˈtɛhɐ]', sl: 'ilmaus', huom: 'planeetan nimenä isolla: a Terra; {terra} = maa' },
    'terra': { fi: 'maa; multa', aa: 'TE-ha', ipa: '[ˈtɛhɐ]', sl: 'substantiivi, feminiini' },
    'incrível': { fi: 'uskomaton, mahtava', aa: 'ĩ-KRI-veu', ipa: '[ĩˈkɾivew]', sl: 'adjektiivi', huom: 'sama muoto miehelle ja naiselle' },
    'amar': { fi: 'rakastaa', aa: 'a-MAH', ipa: '[aˈmah]', sl: 'verbi, perusmuoto' },
    'parede': { fi: 'seinä', aa: 'pa-RE-di', ipa: '[paˈɾedʒi]', sl: 'substantiivi, feminiini' },
    'sobre o mar': { fi: 'meren yli', aa: 'SO-bri u MAH', ipa: '[ˈsobɾi u ˈmah]', sl: 'ilmaus', huom: '{sobre} + {mar}' },
    'cada vez menor': { fi: 'yhä pienempi', aa: 'KA-da VES me-NOH', ipa: '[ˈkadɐ ves meˈnɔh]', sl: 'ilmaus', huom: '{cada} {vez} + vertailumuoto {menor}' },
    'boa viagem': { fi: 'hyvää matkaa', aa: 'BO-a vi-A-zhẽi', ipa: '[ˈboɐ viˈaʒẽj]', sl: 'ilmaus', huom: 'hyvästellessä; {boa} + {viagem}' },
    'janela ou corredor': { fi: 'ikkuna- vai käytäväpaikka?', aa: 'zha-NE-la ou ko-he-DOH', ipa: '[ʒaˈnɛlɐ ow koheˈdoh]', sl: 'ilmaus', huom: 'lähtöselvityksen kysymys; {corredor} = käytäväpaikka, käytävä' },
    'cartão-postal': { fi: 'postikortti', aa: 'kah-TÃU-pos-TAU', ipa: '[kahˈtɐ̃w posˈtaw]', sl: 'substantiivi, maskuliini' },
    'querido': { fi: 'rakas (kirjeen alussa)', aa: 'ke-RI-du', ipa: '[keˈɾidu]', sl: 'adjektiivi', huom: 'naiselle querida: Querida mãe = rakas äiti' },
    'abraço': { fi: 'halaus', aa: 'a-BRA-su', ipa: '[aˈbɾasu]', sl: 'substantiivi, maskuliini', huom: 'viestin lopussa: Um abraço! = halauksin, terveisin' },
    'um abraço': { fi: 'halauksin, terveisin (viestin lopussa)', aa: 'ũ a-BRA-su', ipa: '[ũ aˈbɾasu]', sl: 'ilmaus', huom: '{um} + {abraço}' },
    'lembranças': { fi: 'muistot; terveiset (kortissa)', aa: 'lẽ-BRÃ-sas', ipa: '[lẽˈbɾɐ̃sɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'kortin otsikko ”Lembranças de Ouro Preto!” = terveisiä Ouro Pretosta; yksikkö lembrança = muisto' },
    // <<SANAT
    // dialogi 1
    'cinto': { fi: 'turvavyö; vyö', aa: 'SĨ-tu', ipa: '[ˈsĩtu]', sl: 'substantiivi, maskuliini', huom: 'cinto de segurança = turvavyö' },
    'dirijo': { fi: 'ajan (autoa)', aa: 'di-RI-zhu', ipa: '[dʒiˈɾiʒu]', sl: 'verbi', huom: 'perusmuoto {dirigir}' },
    'dirige': { fi: 'ajaa (autoa)', aa: 'di-RI-zhi', ipa: '[dʒiˈɾiʒi]', sl: 'verbi', huom: 'perusmuoto {dirigir}; brasilialaisittain dirigir, ei conducir' },
    'graças': { fi: 'kiitos, ansiosta', aa: 'GRA-sas', ipa: '[ˈɡɾasɐs]', sl: 'substantiivi, feminiini, monikko' },
    'graças a deus': { fi: 'luojan kiitos', aa: 'GRA-saz a DEUS', ipa: '[ˈɡɾasɐz a ˈdews]', sl: 'ilmaus' },
    'rapidíssimo': { fi: 'hyvin nopea; tosi nopeasti', aa: 'ha-pi-DI-si-mu', ipa: '[hapiˈdʒisimu]', sl: 'adjektiivi, adverbi', huom: 'perusmuoto {rápido} + -íssimo; aksentti poistuu' },
    'quilômetros': { fi: 'kilometriä', aa: 'ki-LÕ-me-trus', ipa: '[kiˈlõmetɾus]', sl: 'substantiivi, maskuliini, monikko' },
    'preparado': { fi: 'valmis, valmisteltu', aa: 'pre-pa-RA-du', ipa: '[pɾepaˈɾadu]', sl: 'adjektiivi', huom: 'vrt. {pronto}' },
    'lindíssima': { fi: 'aivan ihana (feminiini)', aa: 'lĩ-DI-si-ma', ipa: '[lĩˈdʒisimɐ]', sl: 'adjektiivi, feminiini', huom: '{lindo} + -íssimo' },
    'lindíssimo': { fi: 'aivan ihana', aa: 'lĩ-DI-si-mu', ipa: '[lĩˈdʒisimu]', sl: 'adjektiivi', huom: '{lindo} + -íssimo' },
    'lindíssimos': { fi: 'aivan ihanat (maskuliinin monikko)', aa: 'lĩ-DI-si-mus', ipa: '[lĩˈdʒisimus]', sl: 'adjektiivi, monikko' },
    'lindíssimas': { fi: 'aivan ihanat (feminiinin monikko)', aa: 'lĩ-DI-si-mas', ipa: '[lĩˈdʒisimɐs]', sl: 'adjektiivi, monikko' },
    'igrejas': { fi: 'kirkot', aa: 'i-GRE-zhas', ipa: '[iˈɡɾeʒɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {igreja}' },
    'belíssimas': { fi: 'aivan upeat (feminiinin monikko)', aa: 'be-LI-si-mas', ipa: '[beˈlisimɐs]', sl: 'adjektiivi, monikko', huom: '{belo} + -íssimo' },
    'belíssimo': { fi: 'aivan upea', aa: 'be-LI-si-mu', ipa: '[beˈlisimu]', sl: 'adjektiivi', huom: '{belo} + -íssimo' },
    'ladeira': { fi: 'jyrkkä katu, rinne', aa: 'la-DEI-ra', ipa: '[laˈdejɾɐ]', sl: 'substantiivi, feminiini' },
    'ladeiras': { fi: 'jyrkät kadut', aa: 'la-DEI-ras', ipa: '[laˈdejɾɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {ladeira}' },
    'altíssimas': { fi: 'hyvin korkeat (feminiinin monikko)', aa: 'au-TSI-si-mas', ipa: '[awˈtʃisimɐs]', sl: 'adjektiivi, monikko', huom: 'perusmuoto {alto} + -íssimo' },
    'altíssimo': { fi: 'hyvin korkea', aa: 'au-TSI-si-mu', ipa: '[awˈtʃisimu]', sl: 'adjektiivi', huom: 'perusmuoto {alto} + -íssimo' },
    'cansadíssimo': { fi: 'aivan poikki', aa: 'kã-sa-DI-si-mu', ipa: '[kɐ̃saˈdʒisimu]', sl: 'adjektiivi', huom: 'perusmuoto {cansado} + -íssimo' },
    'respira': { fi: 'hengittää; hengitä', aa: 'hes-PI-ra', ipa: '[hesˈpiɾɐ]', sl: 'verbi', huom: 'perusmuoto {respirar}' },
    'capital': { fi: 'pääkaupunki', aa: 'ka-pi-TAU', ipa: '[kapiˈtaw]', sl: 'substantiivi, feminiini' },
    'mudou': { fi: 'muutti; vaihtui', aa: 'mu-DOU', ipa: '[muˈdow]', sl: 'verbi, perfekti', huom: 'perusmuoto {mudar}' },
    'portugueses': { fi: 'portugalilaiset', aa: 'poh-tu-GE-zis', ipa: '[pohtuˈɡezis]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {português}' },
    'acharam': { fi: 'löysivät', aa: 'a-SHA-rãu', ipa: '[aˈʃaɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {achar}' },
    'construíram': { fi: 'rakensivat', aa: 'kõs-tru-I-rãu', ipa: '[kõstɾuˈiɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {construir}' },
    'cheias': { fi: 'täynnä (feminiinin monikko)', aa: 'SHEI-as', ipa: '[ˈʃejɐs]', sl: 'adjektiivi, monikko', huom: 'yksikkö cheia; cheio core' },
    // dialogi 2
    'aeroporto': { fi: 'lentokenttä', aa: 'a-e-ro-POH-tu', ipa: '[aeɾoˈpohtu]', sl: 'substantiivi, maskuliini' },
    'confins': { fi: 'Confins (lentoaseman kaupunki)', aa: 'kõ-FĨS', ipa: '[kõˈfĩs]', sl: 'paikannimi', huom: 'Belo Horizonten lentoasema sijaitsee Confinsissa' },
    'voltam': { fi: 'palaavat', aa: 'VOU-tãu', ipa: '[ˈvɔwtɐ̃w]', sl: 'verbi', huom: 'perusmuoto {voltar}' },
    'voltamos': { fi: 'palaamme', aa: 'vou-TÃ-mus', ipa: '[vowˈtɐ̃mus]', sl: 'verbi', huom: 'perusmuoto {voltar}' },
    'filhos': { fi: 'pojat; lapset', aa: 'FI-ljus', ipa: '[ˈfiʎus]', sl: 'substantiivi, maskuliini, monikko', huom: 'meus filhos = lapseni' },
    'ficaram': { fi: 'jäivät; viipyivät', aa: 'fi-KA-rãu', ipa: '[fiˈkaɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {ficar}' },
    'fiquei': { fi: 'jäin; viivyin', aa: 'fi-KEI', ipa: '[fiˈkej]', sl: 'verbi, perfekti', huom: 'perusmuoto {ficar}; c muuttuu qu:ksi' },
    'semanas': { fi: 'viikkoa', aa: 'se-MÃ-nas', ipa: '[seˈmɐ̃nɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {semana}' },
    'principalmente': { fi: 'erityisesti', aa: 'prĩ-si-pau-MẼ-tsi', ipa: '[pɾĩsipawˈmẽtʃi]', sl: 'adverbi' },
    'inhotim': { fi: 'Inhotim (taidemuseo ja puutarha)', aa: 'i-njo-TSĨ', ipa: '[iɲoˈtʃĩ]', sl: 'paikannimi' },
    'muitíssimo': { fi: 'hirveän paljon', aa: 'mũi-TSI-si-mu', ipa: '[mũjˈtʃisimu]', sl: 'adverbi', huom: 'perusmuoto {muito} + -íssimo' },
    'pavilhão': { fi: 'paviljonki', aa: 'pa-vi-LJÃU', ipa: '[paviˈʎɐ̃w]', sl: 'substantiivi, maskuliini' },
    'escuta': { fi: 'kuuntelee', aa: 'es-KU-ta', ipa: '[esˈkutɐ]', sl: 'verbi', huom: 'perusmuoto {escutar}' },
    'simba': { fi: 'Simba (Leijonakuninkaan leijonanpentu)', aa: 'SĨ-ba', ipa: '[ˈsĩbɐ]', sl: 'etunimi' },
    'decolar': { fi: 'nousta ilmaan', aa: 'de-ko-LAH', ipa: '[dekoˈlah]', sl: 'verbi, perusmuoto' },
    'decolou': { fi: 'nousi ilmaan', aa: 'de-ko-LOU', ipa: '[dekoˈlow]', sl: 'verbi, perfekti', huom: 'perusmuoto {decolar}' },
    'sentaram': { fi: 'istuivat', aa: 'sẽ-TA-rãu', ipa: '[sẽˈtaɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {sentar}' },
    'poltronas': { fi: 'istuimet, nojatuolit', aa: 'pou-TRÕ-nas', ipa: '[powˈtɾõnɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö poltrona; koneessa istuin' },
    'quantas': { fi: 'kuinka monta (feminiinin monikko)', aa: 'KUÃ-tas', ipa: '[ˈkwɐ̃tɐs]', sl: 'kysymyssana', huom: 'maskuliini quantos' },
    'voo': { fi: 'lento', aa: 'VOU', ipa: '[vow]', sl: 'substantiivi, maskuliini' },
    'escala': { fi: 'välilasku; mittakaava', aa: 'es-KA-la', ipa: '[esˈkalɐ]', sl: 'substantiivi, feminiini' },
    'longuíssima': { fi: 'hyvin pitkä (feminiini)', aa: 'lõ-GI-si-ma', ipa: '[lõˈɡisimɐ]', sl: 'adjektiivi, feminiini', huom: '{longo} + -íssimo' },
    'longuíssimo': { fi: 'hyvin pitkä', aa: 'lõ-GI-si-mu', ipa: '[lõˈɡisimu]', sl: 'adjektiivi', huom: '{longo} + -íssimo' },
    'será': { fi: 'olisikohan; tulee olemaan', aa: 'se-RA', ipa: '[seˈɾa]', sl: 'verbi', huom: 'perusmuoto {ser}; será que = olisikohan niin että' },
    'mandou': { fi: 'lähetti; käski', aa: 'mã-DOU', ipa: '[mɐ̃ˈdow]', sl: 'verbi, perfekti', huom: 'perusmuoto {mandar}' },
    'voou': { fi: 'lensi', aa: 'vo-OU', ipa: '[voˈow]', sl: 'verbi, perfekti', huom: 'perusmuoto {voar}' },
    'chega': { fi: 'saapuu', aa: 'SHE-ga', ipa: '[ˈʃeɡɐ]', sl: 'verbi', huom: 'perusmuoto {chegar}' },
    'chegamos': { fi: 'saavuimme', aa: 'she-GÃ-mus', ipa: '[ʃeˈɡɐ̃mus]', sl: 'verbi, perfekti', huom: 'perusmuoto {chegar}' },
    'calmo': { fi: 'rauhallinen', aa: 'KAU-mu', ipa: '[ˈkawmu]', sl: 'adjektiivi' },
    'ruas': { fi: 'kadut', aa: 'HU-as', ipa: '[ˈhuɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö rua' },
    'beijos': { fi: 'suukkoja, terveisiä', aa: 'BEI-zhus', ipa: '[ˈbejʒus]', sl: 'substantiivi, maskuliini, monikko', huom: 'kirjeen lopussa: terveisin' },
    // kielioppi
    'rapidamente': { fi: 'nopeasti', aa: 'ha-pi-da-MẼ-tsi', ipa: '[hapidɐˈmẽtʃi]', sl: 'adverbi', huom: 'perusmuoto {rápido}: feminiini {rápida} + -mente' },
    'lento': { fi: 'hidas', aa: 'LẼ-tu', ipa: '[ˈlẽtu]', sl: 'adjektiivi' },
    'lentamente': { fi: 'hitaasti', aa: 'lẽ-ta-MẼ-tsi', ipa: '[lẽtɐˈmẽtʃi]', sl: 'adverbi' },
    'claramente': { fi: 'selvästi', aa: 'kla-ra-MẼ-tsi', ipa: '[klaɾɐˈmẽtʃi]', sl: 'adverbi' },
    'infeliz': { fi: 'onneton', aa: 'ĩ-fe-LIS', ipa: '[ĩfeˈlis]', sl: 'adjektiivi' },
    'felizmente': { fi: 'onneksi', aa: 'fe-liz-MẼ-tsi', ipa: '[feˌlizˈmẽtʃi]', sl: 'adverbi', huom: '{feliz} + -mente' },
    'infelizmente': { fi: 'valitettavasti', aa: 'ĩ-fe-liz-MẼ-tsi', ipa: '[ĩfeˌlizˈmẽtʃi]', sl: 'adverbi', huom: '{infeliz} + -mente; vastakohta {felizmente}' },
    'finalmente': { fi: 'vihdoin', aa: 'fi-nau-MẼ-tsi', ipa: '[finawˈmẽtʃi]', sl: 'adverbi' },
    'felicíssimo': { fi: 'aivan onnellinen', aa: 'fe-li-SI-si-mu', ipa: '[feliˈsisimu]', sl: 'adjektiivi', huom: '{feliz} + -íssimo; z muuttuu c:ksi' },
    'facílimo': { fi: 'hyvin helppo', aa: 'fa-SI-li-mu', ipa: '[faˈsilimu]', sl: 'adjektiivi', huom: 'epäsäännöllinen: fácil + -ílimo' },
    'dificílimo': { fi: 'hyvin vaikea', aa: 'di-fi-SI-li-mu', ipa: '[dʒifiˈsilimu]', sl: 'adjektiivi', huom: 'epäsäännöllinen: difícil + -ílimo' },
    'bonitíssimo': { fi: 'aivan ihana', aa: 'bo-ni-TSI-si-mu', ipa: '[boniˈtʃisimu]', sl: 'adjektiivi', huom: '{bonito} + -íssimo' },
    'caríssimo': { fi: 'hyvin kallis', aa: 'ka-RI-si-mu', ipa: '[kaˈɾisimu]', sl: 'adjektiivi', huom: 'perusmuoto {caro} + -íssimo' },
    'super': { fi: 'super, tosi', aa: 'SU-peh', ipa: '[ˈsupeh]', sl: 'adverbi', huom: 'arkinen vahvistussana: super legal' },
    'ciclo': { fi: 'kausi, kierto', aa: 'SI-klu', ipa: '[ˈsiklu]', sl: 'substantiivi, maskuliini' },
    'ciclo do ouro': { fi: 'kultakausi', aa: 'SI-klu du OU-ru', ipa: '[ˈsiklu du ˈowɾu]', sl: 'ilmaus' },
    'museu': { fi: 'museo', aa: 'mu-ZEU', ipa: '[muˈzew]', sl: 'substantiivi, maskuliini' },
    'inconfidência': { fi: 'salaliitto, uskottomuus', aa: 'ĩ-kõ-fi-DẼ-sja', ipa: '[ĩkõfiˈdẽsjɐ]', sl: 'substantiivi, feminiini', huom: 'Museu da Inconfidência' },
    'gasolina': { fi: 'bensiini', aa: 'ga-zo-LI-na', ipa: '[ɡazoˈlinɐ]', sl: 'substantiivi, feminiini' },
    'passaporte': { fi: 'passi', aa: 'pa-sa-POH-tsi', ipa: '[pasaˈpɔhtʃi]', sl: 'substantiivi, maskuliini' },
    'mala': { fi: 'matkalaukku', aa: 'MA-la', ipa: '[ˈmalɐ]', sl: 'substantiivi, feminiini' }
    // SANAT>>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat hoitaa automatkan: <span class="pt">Põe o cinto!</span>, <span class="pt">Quanto tempo demora?</span>, <span class="pt">Tem posto aqui perto?</span></li>
  <li>Osaat kysyä turvallisuudesta, lipuista ja aukioloajoista: <span class="pt">É seguro?</span>, <span class="pt">Tá aberto?</span></li>
  <li>Osaat kertoa, miten jokin meni: <span class="pt">devagar</span>, <span class="pt">rápido demais</span>, <span class="pt">cansadíssimo</span>.</li>
</ul>
<p data-paikka="ouro-preto">Jaysta on tullut turisti. Pelastuksen jälkeen ystävät vievät hänet katsomaan Ouro Pretoa ja Inhotimia, ja sitten Jay ja Maia lentävät takaisin Suomeen.</p>

<!-- O1 Dialogi 1 → T1 -->
<section class="osio" data-paikka="ouro-preto">
  <h2>Dialogi 1: A caminho de Ouro Preto</h2>
  <p class="ohje">Kuuntele ensin. Jay tekee espanjan virheen sanalla <span class="pt">pronto</span>: huomaa, miten Maia korjaa sen. Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi 1">
    <p class="s" data-h="kertoja" data-fi="Maanantaiaamuna Mateus, Murilo, Maia ja Jay lähtevät autolla Ouro Pretoon.">Segunda-feira de manhã. O Mateus, o Murilo, a Maia e o Jay vão de carro pra Ouro Preto.</p>
    <p class="s" data-h="mateus" data-fi="Onko kaikilla turvavyö? Minä ajan hitaasti, okei?">Todo mundo está com o cinto? Eu dirijo devagar, tá?</p>
    <p class="s" data-h="jay" data-fi="Luojan kiitos! Veljeni ajaa tosi nopeasti. Hän ei pysähdy koskaan!">Graças a Deus! O meu irmão dirige rapidíssimo. Ele nunca para!</p>
    <p class="s" data-h="murilo" data-fi="Ouro Preto on noin sadan kilometrin päässä täältä, suunnilleen kahden tunnin ajomatka.">Ouro Preto fica a uns cem quilômetros daqui, mais ou menos duas horas de carro.</p>
    <p class="s" data-h="jay" data-fi="Päästäänkö perille valmiina? (pronto = pian, espanjalaisittain)">Vamos chegar pronto?</p>
    <p class="s" data-h="maia" data-fi="Pronto? Portugaliksi pronto tarkoittaa ”valmis”. Sanalla ”pian” sanotaan logo.">Pronto? Em português “pronto” quer dizer “preparado”. Pra dizer “em pouco tempo”, a gente fala “logo”.</p>
    <p class="s" data-h="jay" data-fi="Ai niin. Päästäänkö perille pian?">Ah, certo. Vamos chegar logo?</p>
    <p class="s" data-h="mateus" data-fi="Päästään. Mutta minä ajan hitaasti. Mieluummin tulen perille myöhään kuin en ollenkaan.">Vamos, sim. Mas eu dirijo devagar. Prefiro chegar tarde do que não chegar.</p>
    <p class="s" data-h="mateus" data-fi="Tie on vaarallinen, ja tänään on paljon liikennettä.">A estrada é perigosa, e hoje tem muito trânsito.</p>
    <p class="s" data-h="kertoja" data-fi="Kaksi tuntia myöhemmin he saapuivat Ouro Pretoon.">Duas horas depois, eles chegaram a Ouro Preto.</p>
    <p class="s" data-h="murilo" data-fi="Katsokaa! Mikä ihana kaupunki! Kirkot ovat aivan upeita.">Olha só! Que cidade lindíssima! As igrejas são belíssimas.</p>
    <p class="s" data-h="jay" data-fi="Rinteet ovat tosi korkeita! Minä olen aivan poikki!">As ladeiras são altíssimas! Eu estou cansadíssimo!</p>
    <p class="s" data-h="maia" data-fi="Jay, sinä nousit vain yhden kadun. Hengitä rauhallisesti.">Jay, você só subiu uma rua. Respira devagar.</p>
    <p class="s" data-h="murilo" data-fi="Ouro Preto oli Minasin pääkaupunki pitkään. Sen jälkeen pääkaupunki siirtyi Belo Horizonteen.">Ouro Preto foi a capital de Minas durante muito tempo. Depois a capital mudou pra Belo Horizonte.</p>
    <p class="s" data-h="jay" data-fi="Miksi täällä on niin monta kirkkoa?">Por que tem tantas igrejas?</p>
    <p class="s" data-h="murilo" data-fi="Yli kolmesataa vuotta sitten portugalilaiset löysivät täältä paljon kultaa. He rakensivat kirkkoja täyteen kultaa.">Há mais de trezentos anos, os portugueses acharam muito ouro aqui. Eles construíram igrejas cheias de ouro.</p>
    <p class="s" data-h="jay" data-fi="Geologina minun täytyy nähdä se kulta!">Como geólogo, eu preciso ver o ouro!</p>
    <p class="s" data-h="maia" data-fi="Ensin lounas, sitten kulta. Sanoit, että sinulla on nälkä.">Primeiro o almoço, depois o ouro. Você disse que tem fome.</p>
    <p class="s" data-h="mateus" data-fi="Ensin pão de queijoa!">Primeiro o pão de queijo!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="cinto, trânsito, ladeiras, igrejas, estrada, devagar">
      <p>(turvavyö) Mateus: <span class="pt">Todo mundo está com o</span> <span class="aukko" data-oikea="cinto"></span><span class="pt">? Eu dirijo devagar, tá?</span></p>
      <p>(liikenne) Mateus: <span class="pt">A estrada é perigosa, e hoje tem muito</span> <span class="aukko" data-oikea="trânsito"></span>.</p>
      <p>(jyrkät kadut) Jay: <span class="pt">As</span> <span class="aukko" data-oikea="ladeiras"></span> <span class="pt">são altíssimas! Eu estou cansadíssimo!</span></p>
      <p>(kirkot) Jay: <span class="pt">Por que tem tantas</span> <span class="aukko" data-oikea="igrejas"></span>?</p>
    </div>
  </div>
</section>

<!-- O2 Automatka: estrada, trânsito, acidente, demorar, posto, cinto; dirigir → T2 -->
<section class="osio" data-paikka="ouro-preto">
  <h2>Automatka: estrada, trânsito, acidente, posto</h2>
  <p>Autossa kuljettaja sanoo ensin: <span class="pt">Põe o cinto!</span> (laita turvavyö; <span class="pt">põe</span> on <span class="pt">pôr</span>-verbin puhekäsky, jakso 15). Ajaa on <span class="pt">dirigir</span>: <span class="pt">eu dirijo</span> (g → j), <span class="pt">você dirige</span>. Tärkein matkakysymys on <span class="pt">Quanto tempo demora?</span> (kauanko kestää?) tai <span class="pt">Demora muito?</span>; perusmuoto on <span class="pt">demorar</span>. Viivytyksen syy on <span class="pt">o trânsito</span> (liikenne, ruuhka) tai <span class="pt">o acidente</span> (onnettomuus) <span class="pt">na estrada</span> (maantiellä). Tauko pidetään huoltoasemalla, <span class="pt">o posto de gasolina</span> tai lyhyesti <span class="pt">o posto</span>: siellä on vessa ja kahvia.</p>
  <p>Espanjan <span class="es-sana" lang="es">conducir</span> on portugaliksi <span class="pt">dirigir</span>, ja <span class="es-sana" lang="es">gasolinera</span> on <span class="pt">posto</span>.</p>
  <ul class="esim">
    <li class="s" data-sanakuva="auto" data-fi="Laita turvavyö! Tiellä on tänään paljon liikennettä.">Põe o cinto! A estrada tem muito trânsito hoje.</li>
    <li class="s" data-sanakuva="kello" data-fi="Kauanko Ouro Pretoon kestää? – Kaksi tuntia.">Quanto tempo demora até Ouro Preto? – Duas horas.</li>
    <li class="s" data-fi="Tiellä oli onnettomuus, ja nyt on ruuhkaa.">Teve um acidente na estrada, e agora tem trânsito.</li>
    <li class="s" data-fi="Pysähdytäänkö huoltoasemalle? Minun täytyy käydä vessassa.">Vamos parar no posto? Eu preciso ir ao banheiro.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Autossa</h3>
    <p class="ohje">Kirjoita, mitä sanot.</p>
    <div class="aukot">
      <p>Kysy kuljettajalta, kauanko matka kestää: <span class="aukko" data-oikea="Quanto tempo demora?|Quanto tempo demora até Ouro Preto?|Quanto tempo demora pra Ouro Preto?|Quanto tempo demora para Ouro Preto?|Quanto tempo demora até lá?|Quanto tempo demora a viagem?|Quanto tempo a viagem demora?|Quanto tempo vai demorar?|Quanto tempo vai demorar a viagem?|Quanto tempo a viagem vai demorar?|Vai demorar quanto tempo?|A viagem vai demorar quanto tempo?|Demora quanto tempo?|A viagem demora quanto tempo?|Demora muito?|A viagem demora muito?|Vai demorar muito?|A viagem vai demorar muito?" data-lahes="Quanto tempo leva?|Quanto tempo leva até Ouro Preto?|Quanto tempo leva pra Ouro Preto?|Quanto tempo leva para Ouro Preto?|Quanto tempo leva até lá?|Quanto tempo leva a viagem?|Quanto tempo a viagem leva?|Quanto tempo vai levar?|Quanto tempo vai levar a viagem?|Quanto tempo a viagem vai levar?|Vai levar quanto tempo?|A viagem vai levar quanto tempo?|Leva quanto tempo?|A viagem leva quanto tempo?|Leva muito tempo?|A viagem leva muito tempo?|Vai levar muito tempo?|A viagem vai levar muito tempo?" data-kohde="demorar"></span></p>
      <p>Olet kuljettaja. Käske ystävääsi laittamaan turvavyö: <span class="aukko" data-oikea="Põe o cinto.|Ponha o cinto.|Põe o cinto, tá?|Ponha o cinto, tá?|Coloca o cinto.|Coloque o cinto.|Coloca o cinto, tá?|Coloque o cinto, tá?|Põe o cinto de segurança.|Ponha o cinto de segurança.|Coloca o cinto de segurança.|Coloque o cinto de segurança.|Põe o cinto de segurança, tá?|Ponha o cinto de segurança, tá?|Coloca o cinto de segurança, tá?|Coloque o cinto de segurança, tá?"></span></p>
      <p>Kysy, onko lähellä huoltoasemaa: <span class="aukko" data-oikea="Tem um posto aqui perto?|Tem posto aqui perto?|Tem um posto de gasolina aqui perto?|Tem posto de gasolina aqui perto?|Tem um posto perto?|Tem posto perto?|Tem um posto de gasolina perto?|Tem posto de gasolina perto?|Tem um posto perto daqui?|Tem posto perto daqui?|Tem um posto de gasolina perto daqui?|Onde tem um posto aqui perto?|Onde tem posto aqui perto?|Onde tem um posto de gasolina aqui perto?|Onde tem um posto perto?|Onde tem posto perto?|Tem algum posto aqui perto?|Onde tem posto de gasolina aqui perto?|Tem posto de gasolina perto daqui?|Tem algum posto de gasolina aqui perto?|Tem algum posto perto?|Onde tem um posto de gasolina perto?"></span></p>
    </div>
  </div>
</section>

<!-- O3 Adverbit: devagar, rápido, demais; -mente: infelizmente → T3 -->
<section class="osio" data-paikka="ouro-preto">
  <h2>Adverbit: devagar, rápido, demais, infelizmente</h2>
  <p>Adverbi kertoo, miten jotain tehdään, eikä se taivu: <span class="pt">O Mateus dirige devagar</span> (hitaasti, jakso 1). <span class="pt">Rápido</span> on puheessa sekä adjektiivi (nopea: <span class="pt">um carro rápido</span>) että adverbi (nopeasti: <span class="pt">dirige rápido</span>). <span class="pt">Demais</span> on liikaa: <span class="pt">Bebi demais</span>. Puheessa <span class="pt">demais</span> on myös tosi: <span class="pt">bonito demais</span>. Monesta adjektiivista saa adverbin, kun feminiiniin lisätään <b>-mente</b>: <span class="pt">rápida</span> → <span class="pt">rapidamente</span>, <span class="pt">feliz</span> → <span class="pt">felizmente</span> (onneksi). <span class="pt">Infelizmente</span> (valitettavasti) kuulet palvelutiskillä: <span class="pt">Infelizmente não tem.</span></p>
  <p><b>-mente</b> toimii kuten espanjassa. Ansa on espanjan <span class="es-sana" lang="es">pronto</span> (pian): portugaliksi se on <span class="pt">logo</span>, ja portugalin <span class="pt">pronto</span> on valmis, kuten Maia dialogissa korjaa.</p>
  <ul class="esim">
    <li class="s" data-sanakuva="hitaasti" data-fi="Mateus ajaa hitaasti, mutta matka oli nopea.">O Mateus dirige devagar, mas a viagem foi rápida.</li>
    <li class="s" data-fi="Valitettavasti tänään ei ole pão de queijoa.">Infelizmente, hoje não tem pão de queijo.</li>
    <li class="s" data-fi="Onneksi kukaan ei loukkaantunut onnettomuudessa.">Felizmente, ninguém se machucou no acidente.</li>
    <li class="s" data-sanakuva="lounas" data-fi="Söin liikaa lounaalla: voin huonosti.">Eu comi demais no almoço: tô passando mal.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Adverbit</h3>
    <p class="ohje">Kirjoita adverbi. Suomennos on sulkeissa.</p>
    <div class="aukot">
      <p>(nopeasti) <span class="pt">O meu irmão dirige muito</span> <span class="aukko" data-oikea="rápido|rapidamente" data-lahes="depressa" data-kohde="rápido"></span>.</p>
      <p>(valitettavasti) <span class="aukko" data-oikea="Infelizmente"></span><span class="pt">, o ônibus já saiu.</span></p>
      <p>(liikaa) <span class="pt">Ontem eu bebi</span> <span class="aukko" data-oikea="demais" data-lahes="muito" data-kohde="demais"></span>.</p>
    </div>
  </div>
</section>

<!-- O4 -íssimo: cansadíssimo, caríssimo, altíssimo → T4 -->
<section class="osio" data-paikka="ouro-preto">
  <h2>-íssimo: cansadíssimo, caríssimo, altíssimo</h2>
  <p>Pääte <b>-íssimo</b> vahvistaa adjektiivin: <span class="pt">cansado</span> → <span class="pt">cansadíssimo</span> (aivan poikki), <span class="pt">caro</span> → <span class="pt">caríssimo</span> (tosi kallis), <span class="pt">alto</span> → <span class="pt">altíssimo</span>. Pääte tulee viimeisen vokaalin tilalle ja taipuu kuten adjektiivi: <span class="pt">altíssima</span>, <span class="pt">altíssimas</span>. Painollinen tavu on -ís-, ja <span class="pt">rápido</span> menettää aksenttinsa: <span class="pt">rapidíssimo</span>. Puheessa sanotaan useammin <span class="pt">muito</span> tai <span class="pt">demais</span>: <span class="pt">caro demais</span>, <span class="pt">bonito demais</span>. Kaikki kolme ovat oikein.</p>
  <p>Sama pääte on espanjassa <span class="es-sana" lang="es">-ísimo</span>; portugalissa s kirjoitetaan kahdesti: <b>-íssimo</b>.</p>
  <table class="taivutus">
    <tr><td>väsynyt → aivan poikki</td><td><span class="pt">cansado</span> → <span class="pt">cansadíssimo</span></td></tr>
    <tr><td>korkea → tosi korkea</td><td><span class="pt">alto</span> → <span class="pt">altíssimo</span></td></tr>
    <tr><td>kallis → tosi kallis</td><td><span class="pt">caro</span> → <span class="pt">caríssimo</span></td></tr>
    <tr><td>nopea → tosi nopea (aksentti poistuu)</td><td><span class="pt">rápido</span> → <span class="pt">rapidíssimo</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Ouro Preto on tosi kaunis, ja jyrkät kadut ovat tosi korkeita.">Ouro Preto é bonita demais, e as ladeiras são altíssimas.</li>
    <li class="s" data-fi="Mirelan pão de queijo on tosi herkullista!">O pão de queijo da Mirela é gostosíssimo!</li>
    <li class="s" data-fi="Tämä kahvi on tosi kallista! – Niin, mutta se on tosi hyvää.">Esse café é caríssimo! – É, mas é muito gostoso.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. -íssimo</h3>
    <p class="ohje">Kirjoita <b>-íssimo</b>-muoto. Perusmuoto on sulkeissa; muista suku ja luku.</p>
    <div class="aukot">
      <p><span class="pt">A estrada à noite é</span> <span class="aukko" data-oikea="perigosíssima"></span>. (perigoso)</p>
      <p><span class="pt">Depois da viagem, ela tá</span> <span class="aukko" data-oikea="cansadíssima"></span>. (cansado)</p>
      <p><span class="pt">O voo foi</span> <span class="aukko" data-oikea="rapidíssimo"></span>! (rápido)</p>
    </div>
  </div>
</section>

<!-- O5 Turvallisuus: perigoso, seguro → T5 -->
<section class="osio" data-paikka="ouro-preto">
  <h2>Turvallisuus: perigoso, seguro</h2>
  <p>Kysy paikallisilta turvallisuudesta: <span class="pt">Aqui é seguro?</span> (onko täällä turvallista?) tai <span class="pt">É perigoso à noite?</span> (onko illalla vaarallista?). <span class="pt">Perigoso</span> on vaarallinen ja <span class="pt">seguro</span> turvallinen; feminiinisanasta <span class="pt">perigosa</span> ja <span class="pt">segura</span>. <span class="pt">O seguro</span> on myös vakuutus: <span class="pt">seguro de viagem</span> (matkavakuutus).</p>
  <p>Espanjan <span class="es-sana" lang="es">seguro</span> on sama sana, ja <span class="es-sana" lang="es">peligroso</span> on <span class="pt">perigoso</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Onko tämä kaupunginosa turvallinen? Voinko palata kävellen?">Esse bairro é seguro? Posso voltar a pé?</li>
    <li class="s" data-fi="Jyrkät kadut ovat vaarallisia, kun sataa.">As ladeiras são perigosas quando chove.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Essa rua é segura à noite?|Esta rua é segura à noite?|A rua é segura à noite?|Essa rua é segura de noite?|Esta rua é segura de noite?|A rua é segura de noite?|À noite essa rua é segura?|À noite esta rua é segura?|De noite essa rua é segura?|De noite esta rua é segura?|É segura essa rua à noite?|É segura esta rua à noite?|É segura essa rua de noite?|É segura esta rua de noite?|Essa rua tá segura à noite?|Essa rua está segura à noite?|A rua tá segura à noite?|A rua está segura à noite?|Essa rua tá segura de noite?|Essa rua está segura de noite?|Esta rua tá segura à noite?|Esta rua está segura à noite?|A rua tá segura de noite?|A rua está segura de noite?|Esta rua tá segura de noite?|Esta rua está segura de noite?"><p class="fi">Onko tämä katu turvallinen illalla?</p><p class="s" data-fi="Onko tämä katu turvallinen illalla?">Essa rua é segura à noite?</p></div>
    <div class="kaanna" data-oikea="É perigoso dirigir à noite?|É perigoso dirigir de noite?|À noite é perigoso dirigir?|De noite é perigoso dirigir?|Dirigir à noite é perigoso?|Dirigir de noite é perigoso?|É perigoso dirigir aqui à noite?|Aqui é perigoso dirigir à noite?|É perigoso dirigir aqui de noite?"><p class="fi">Onko vaarallista ajaa illalla?</p><p class="s" data-fi="Onko vaarallista ajaa illalla?">É perigoso dirigir à noite?</p></div>
    <div class="kaanna" data-oikea="O Mateus dirige devagar, mas o Kouvonen dirige rápido demais.|O Mateus dirige devagar e o Kouvonen dirige rápido demais.|O Kouvonen dirige rápido demais, mas o Mateus dirige devagar.|O Kouvonen dirige rápido demais e o Mateus dirige devagar." data-lahes="O Mateus dirige devagar, mas o Kouvonen dirige muito rápido.|O Mateus dirige devagar e o Kouvonen dirige muito rápido.|O Kouvonen dirige muito rápido, mas o Mateus dirige devagar.|O Kouvonen dirige muito rápido e o Mateus dirige devagar." data-kohde="rápido demais"><p class="fi">Mateus ajaa hitaasti, mutta Kouvonen ajaa liian nopeasti.</p><p class="s" data-fi="Mateus ajaa hitaasti, mutta Kouvonen ajaa liian nopeasti.">O Mateus dirige devagar, mas o Kouvonen dirige rápido demais.</p></div>
  </div>
</section>

<!-- O6 Nähtävyydet: ingresso, fila, aberto, fechado, rapidinho; minikohtaus ja museon kyltti (G8) → T6 -->
<section class="osio" data-paikka="ouro-preto">
  <h2>Nähtävyydet: ingresso, fila, aberto, fechado</h2>
  <p>Museoon ostetaan pääsylippu, <span class="pt">o ingresso</span>: <span class="pt">Quanto custa o ingresso?</span> Jonossa (<span class="pt">a fila</span>) kysytään <span class="pt">Essa é a fila?</span> Kyltissä lukee <span class="pt">Aberto</span> (auki) tai <span class="pt">Fechado</span> (kiinni), feminiinisanasta <span class="pt">aberta</span>, <span class="pt">fechada</span>; puheessa kysytään <span class="pt">Tá aberto?</span> <span class="pt">Rapidinho</span> on nopeasti tai hetkinen: <span class="pt">Espera rapidinho!</span> (odota hetki!). Minasissa sanotaan <span class="pt">rapidim</span> (puhekieltä).</p>
  <p>Ansa: espanjan <span class="es-sana" lang="es">fecha</span> on päivämäärä, mutta portugalin <span class="pt">fechado</span> on kiinni; espanjan <span class="es-sana" lang="es">entrada</span> (pääsylippu) on portugaliksi <span class="pt">ingresso</span>.</p>
  <p class="ohje">Ouro Pretossa museon ovella kävijä kysyy virkailijalta. Kuuntele ja toista.</p>
  <p class="s" data-h="kavija" data-fi="Anteeksi, onko tämä lippujono?">Com licença, essa é a fila do ingresso?</p>
  <p class="s" data-h="virkailija" data-fi="On. Mutta odota hetki: museo aukeaa yhdeksältä.">É, sim. Mas espera rapidinho: o museu abre às nove.</p>
  <p class="s" data-h="kavija" data-fi="Entä maanantaina, onko museo auki?">E na segunda-feira, o museu tá aberto?</p>
  <p class="s" data-h="virkailija" data-fi="Ei, maanantaina se on kiinni.">Não, na segunda tá fechado.</p>
  <p>Museon ovella on kyltti, jossa ovat aukioloajat ja hinnat. Lue kyltti.</p>
  <div class="dokumentti ficha">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Museu</span></span><span class="ficha-otsikko"><span class="pt">Horários e ingressos</span></span></div>
    <dl>
      <dt><span class="pt">Aberto</span></dt><dd><span class="pt">de terça a domingo, das 9 às 17 horas</span></dd>
      <dt><span class="pt">Fechado</span></dt><dd><span class="pt">na segunda-feira</span></dd>
      <dt><span class="pt">Ingresso</span></dt><dd>R$ 20 · <span class="pt">estudante</span>: R$ 10</dd>
      <dt><span class="pt">Quarta-feira</span></dt><dd><span class="pt">ingresso grátis</span></dd>
    </dl>
    <p class="ficha-huom"><span class="pt">Fila do ingresso: entrada à direita.</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Museon kyltti</h3>
    <p class="ohje">Lue kyltti ja kirjoita puuttuva sana. Kahdessa viimeisessä on vihje sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Na segunda-feira, o museu tá</span> <span class="aukko" data-oikea="fechado"></span>.</p>
      <p><span class="pt">No domingo às dez, o museu tá</span> <span class="aukko" data-oikea="aberto"></span>.</p>
      <p>(pääsylippu) <span class="pt">Na quarta-feira, o</span> <span class="aukko" data-oikea="ingresso"></span> <span class="pt">é grátis.</span></p>
      <p>(jono) <span class="pt">A</span> <span class="aukko" data-oikea="fila"></span> <span class="pt">do ingresso é à direita.</span></p>
    </div>
  </div>
</section>

<!-- O7 Dialogi 2 → T7 -->
<section class="osio" data-paikka="confins">
  <h2>Dialogi 2: No aeroporto de Confins</h2>
  <p class="ohje">Torstaina Confinsin lentokentällä perhe hyvästelee Jayn ja Maian. Kuuntele ja puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi 2">
    <p class="s" data-h="kertoja" data-fi="Torstaina Confinsin lentokentällä. Jay ja Maia palaavat Helsinkiin.">Quinta-feira, no aeroporto de Confins. O Jay e a Maia voltam pra Helsinque.</p>
    <p class="s" data-h="marta" data-fi="Lapseni, te ehditte olla täällä vain vähän aikaa! Vain kaksi viikkoa!">Meus filhos, vocês ficaram pouco! Só duas semanas!</p>
    <p class="s" data-h="jay" data-fi="Se oli ihana matka, rouva Marta. Pidin kaikesta, erityisesti pão de queijosta.">Foi uma viagem lindíssima, dona Marta. Eu gostei de tudo, principalmente do pão de queijo.</p>
    <p class="s" data-h="walker" data-fi="Entä Inhotim? Piditkö Inhotimista?">E o Inhotim? Você gostou do Inhotim?</p>
    <p class="s" data-h="jay" data-fi="Pidin hirveän paljon! Paviljonki, joka kuuntelee maapalloa, on uskomaton! Olin siellä puoli tuntia.">Gostei muitíssimo! O pavilhão que escuta a Terra é incrível! Eu fiquei lá meia hora.</p>
    <p class="s" data-h="marta" data-fi="Ja nyt te palaatte Suomeen. Milloin tulette takaisin?">E agora vocês voltam pra Finlândia. Quando vocês voltam?</p>
    <p class="s" data-h="maia" data-fi="Palaamme pian, äiti. Tulette te kesällä Suomeen!">Voltamos logo, mãe. Vocês vão visitar a gente na Finlândia no verão!</p>
    <p class="s" data-h="walker" data-fi="Minä otan huuliharppuni mukaan!">Eu vou levar a minha gaita de boca!</p>
    <p class="s" data-h="jay" data-fi="Mahtavaa, herra Walker! Suomi tulee rakastamaan sitä!">Que ótimo, seu Walker! A Finlândia vai amar!</p>
    <p class="s" data-h="kertoja" data-fi="Anderson antoi Jaylle piirroksen Simbasta.">O Anderson deu pro Jay um desenho do Simba.</p>
    <p class="s" data-h="anderson" data-fi="Sinulle, Jay. Tämä on Simba. Sinä olet minun ystäväni.">Pra você, Jay. É o Simba. Você é meu amigo.</p>
    <p class="s" data-h="jay" data-fi="Kiitos, Anderson! En unohda sinua koskaan. Laitan Simban seinälle kotona.">Obrigado, Anderson! Eu nunca vou esquecer você. Vou pôr o Simba na parede lá em casa.</p>
    <p class="s" data-h="maia" data-fi="Nopeasti, Jay! Lähtöportin jono on pitkä.">Rapidim, Jay! A fila do embarque tá grande.</p>
    <p class="s" data-h="kertoja" data-fi="Kone nousi ilmaan. Maia ja Jay istuivat ikkunapaikoilla.">O avião decolou. A Maia e o Jay sentaram nas poltronas da janela.</p>
    <p class="s" data-h="jay" data-fi="Kuinka monta tuntia lento kestää?">Quantas horas de voo são?</p>
    <p class="s" data-h="maia" data-fi="Yli kaksikymmentä tuntia välilaskun kanssa. Se on pitkä matka. Nuku vähän.">Mais de vinte horas, com escala. É uma viagem longuíssima. Dorme um pouco.</p>
    <p class="s" data-h="jay" data-fi="Olisikohan Marcus vielä vihainen minulle?">Será que o Marcus ainda está bravo comigo?</p>
    <p class="s" data-h="maia" data-fi="Ei. Hän lähetti viestin: ”Hyvää matkaa, gringo. Ja kiitos pão de queijosta.”">Não. Ele mandou uma mensagem: “Boa viagem, gringo. E obrigado pelo pão de queijo.”</p>
    <p class="s" data-h="kertoja" data-fi="Kone lensi meren yli. Alhaalla Brasilia pieneni pienenemistään.">O avião voou sobre o mar. Lá embaixo, o Brasil ficou cada vez menor.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="viagem, rapidim, muitíssimo, cinto, ladeira">
      <p>(matka) Jay: <span class="pt">Foi uma</span> <span class="aukko" data-oikea="viagem"></span> <span class="pt">lindíssima, dona Marta.</span></p>
      <p>(nopeasti; Minas) Maia: <span class="aukko" data-oikea="Rapidim|Rapidinho"></span><span class="pt">, Jay! A fila do embarque tá grande.</span></p>
      <p>(hirveän paljon) Jay: <span class="pt">Gostei</span> <span class="aukko" data-oikea="muitíssimo"></span><span class="pt">! O pavilhão que escuta a Terra é incrível!</span></p>
    </div>
  </div>
</section>

<!-- O8 Lentokentällä: corredor, viagem; minikohtaus → T8 -->
<section class="osio" data-paikka="confins">
  <h2>Lentokentällä: corredor, boa viagem</h2>
  <p>Lähtöselvityksessä kysytään: <span class="pt">Janela ou corredor?</span> (ikkuna- vai käytäväpaikka?). <span class="pt">O corredor</span> on myös käytävä. Hyvästellessä sanotaan <span class="pt">Boa viagem!</span> (hyvää matkaa!), ja perillä kysytään <span class="pt">Como foi a viagem?</span> (miten matka meni?).</p>
  <p>Espanjan <span class="es-sana" lang="es">pasillo</span> on portugaliksi <span class="pt">corredor</span>, ja <span class="es-sana" lang="es">viaje</span> on <span class="pt">viagem</span>.</p>
  <p class="ohje">Confinsin lähtöselvityksessä matkustaja puhuu virkailijan kanssa. Kuuntele ja toista.</p>
  <p class="s" data-h="virkailija" data-fi="Huomenta! Passi, kiitos. Ikkuna vai käytävä?">Bom dia! Passaporte, por favor. Janela ou corredor?</p>
  <p class="s" data-h="matkustaja" data-fi="Käytävä, kiitos. Onko lento myöhässä?">Corredor, por favor. O voo tá atrasado?</p>
  <p class="s" data-h="virkailija" data-fi="Ei ole. Koneeseen nousu kymmeneltä. Hyvää matkaa!">Não tá, não. Embarque às dez. Boa viagem!</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Lentokentällä</h3>
    <p class="ohje">Kirjoita, mitä sanot.</p>
    <div class="aukot">
      <p>Virkailija kysyy: <span class="pt">Janela ou corredor?</span> Pyydä käytäväpaikkaa: <span class="aukko" data-oikea="Corredor.|O corredor.|Eu quero corredor.|Quero corredor.|Eu quero o corredor.|Quero o corredor.|Eu queria corredor.|Queria corredor.|Eu queria o corredor.|Queria o corredor.|Eu prefiro corredor.|Prefiro corredor.|Eu prefiro o corredor.|Prefiro o corredor.|Corredor, obrigado.|Corredor, obrigada."></span></p>
      <p>Ystäväsi lähtee lentokentälle. Toivota hänelle hyvää matkaa: <span class="aukko" data-oikea="Boa viagem!|Boa viagem pra você!|Boa viagem para você!|Faça uma boa viagem!|Faça boa viagem!|Tenha uma boa viagem!"></span></p>
    </div>
  </div>
</section>

<!-- O9 Ääntäminen: lauseen ääntäminen → T9 -->
<section class="osio" data-paikka="ouro-preto">
  <h2>Ääntäminen: lauseen ääntäminen</h2>
  <p>Brasilialainen sanoo lauseen yhtenä jaksona ilman taukoja sanojen välissä. Sanan lopun s ennen vokaalia kuulostaa z:lta: <span class="pt">as igrejas</span> = az igrejas. Painottomat pikkusanat lyhenevät: <span class="pt">para</span> → <span class="pt">pra</span>, <span class="pt">está</span> → <span class="pt">tá</span>, <span class="pt">você</span> → <span class="pt">cê</span>. Kyllä tai ei -kysymys nousee lopussa: <span class="pt">Tá aberto?</span> Kysymyssanalla alkava kysymys laskee: <span class="pt">Quanto tempo demora?</span></p>
  <ul class="esim">
    <li class="s">as igrejas</li>
    <li class="s" data-fi="Onko auki?">Tá aberto?</li>
    <li class="s" data-fi="Kauanko kestää?">Quanto tempo demora?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>9. Kuuntele ja kirjoita</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause. Kuuntele, miten sanat liittyvät yhteen.</p>
    <div class="sanelu" data-puhu="O mercado tá fechado, infelizmente."></div>
    <div class="sanelu" data-puhu="Tem muito trânsito na estrada: vai demorar."></div>
  </div>
</section>

<!-- O10 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa kysymykseen ääneen. Avaa malli vasta sen jälkeen; oma vastauksesi voi olla toinen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Quanto tempo demora de Belo Horizonte a Ouro Preto?</span></summary>
      <p class="s" data-fi="Autolla se kestää kaksi tuntia.">Demora duas horas de carro.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Aqui é seguro à noite?</span></summary>
      <p class="s" data-fi="On. Mutta tie on illalla vaarallinen.">É, sim. Mas a estrada é perigosa à noite.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você gosta de viajar de avião?</span></summary>
      <p class="s" data-fi="Pidän kovasti, mutta istun mieluummin käytäväpaikalla.">Gosto muito, mas eu prefiro corredor.</p>
    </details>
  </div>
</section>

<!-- O11 Kulttuuri (kaksi virkettä; pitkä teksti Treinossa) ja loppu -->
<aside class="kulttuuri" data-paikka="ouro-preto">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Ouro Preto ja Inhotim</h3>
  <figure class="kuva" data-kuva="ouro-preto"></figure>
  <p>Ouro Preto oli Minas Geraisin pääkaupunki vuoteen 1897; sen barokkikirkot ja jyrkät mukulakivikadut (<span class="pt">ladeiras</span>) ovat säilyneet, ja UNESCO otti kaupungin maailmanperintölistalle vuonna 1980. Inhotim Brumadinhossa on nykytaiteen museo ja kasvitieteellinen puutarha, joka avattiin yleisölle vuonna 2006.</p>
  <figure class="kuva" data-kuva="inhotim"></figure>
</aside>

<section class="osio" data-ei-sivulle data-paikka="ouro-preto">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l19">
      <li>Osaan hoitaa automatkan: <span class="pt">Põe o cinto!</span>, <span class="pt">Quanto tempo demora?</span></li>
      <li>Osaan kysyä turvallisuudesta ja aukioloajoista: <span class="pt">É seguro?</span>, <span class="pt">Tá aberto?</span></li>
      <li>Osaan sanoa, miten jokin meni: <span class="pt">devagar</span>, <span class="pt">rápido demais</span>, <span class="pt">cansadíssimo</span>.</li>
      <li>Osaan asioida lentokentällä: <span class="pt">Janela ou corredor?</span>, <span class="pt">Boa viagem!</span></li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l19-treino, G7): 30 kohdetta jakson sanoista (automatka ja paikat 6, ajaminen ja adverbit 6, turvallisuus,
     liput ja aukioloajat 6, lentokenttä ja automatka 5, käännökset 7) + kertaus 10 (l18 6, l16 3, l12 1) = 40. Kaikki
     kirjoitetaan. Tottakain arvion vastausmuunnelmat lisätty (Tr21, Tr22, Tr24, Tr26, Tr29). Ylivuodon askelta 6 ei
     tarvittu (G6-varoitus 45–60 hyväksytään), joten Tr28 ja Tr30 ovat mukana. Ei arvioitu: postikortti, teemasanasto,
     bem vai bom -huomio, kotitehtävä ja kulttuuri (lopussa). */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 18, 16 ja 12 sanoja; sivun lopussa ovat Jayn postikortti, teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio" data-paikka="ouro-preto">
  <h2>Jakso 19: automatka, nähtävyydet ja lentokenttä</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Automatka ja paikat</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="estrada, trânsito, acidente, posto, igreja, ladeira, cinto, fila">
      <p>(maantie) <span class="pt">A</span> <span class="aukko" data-oikea="estrada"></span> <span class="pt">pra Ouro Preto é bonita, mas perigosa.</span></p>
      <p>(ruuhka) <span class="pt">Às seis da tarde tem muito</span> <span class="aukko" data-oikea="trânsito"></span> <span class="pt">em BH.</span></p>
      <p>(onnettomuus) <span class="pt">Teve um</span> <span class="aukko" data-oikea="acidente"></span> <span class="pt">na estrada, mas ninguém se machucou.</span></p>
      <p>(huoltoasema) <span class="pt">O</span> <span class="aukko" data-oikea="posto|posto de gasolina"></span> <span class="pt">tem banheiro e café.</span></p>
      <p>(kirkko) <span class="pt">Tem uma</span> <span class="aukko" data-oikea="igreja"></span> <span class="pt">bonita perto da praça.</span></p>
      <p>(jyrkkä mäki) <span class="pt">Subi a</span> <span class="aukko" data-oikea="ladeira"></span> <span class="pt">a pé e tô cansadíssimo.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Ajaminen, adverbit ja -íssimo</h3>
    <p class="ohje">Kirjoita oikea sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(dirigir; hän) <span class="pt">A minha mãe</span> <span class="aukko" data-oikea="dirige"></span> <span class="pt">bem.</span></p>
      <p>(dirigir; minä) <span class="pt">Eu não</span> <span class="aukko" data-oikea="dirijo"></span> <span class="pt">em BH: tem trânsito demais.</span></p>
      <p>(liikaa) <span class="pt">Você trabalha</span> <span class="aukko" data-oikea="demais" data-lahes="muito" data-kohde="demais"></span><span class="pt">: descansa um pouco!</span></p>
      <p>(nopea; feminiini) <span class="pt">A viagem de avião foi</span> <span class="aukko" data-oikea="rápida"></span>.</p>
      <p>(valitettavasti) <span class="aukko" data-oikea="Infelizmente"></span><span class="pt">, o voo tá atrasado.</span></p>
      <p>(perigoso + -íssimo; feminiini) <span class="pt">Essa ladeira é</span> <span class="aukko" data-oikea="perigosíssima"></span>!</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Turvallisuus, liput ja aukioloajat</h3>
    <p class="ohje">Kirjoita oikea sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(turvallinen; feminiini) <span class="pt">A estrada é</span> <span class="aukko" data-oikea="segura"></span> <span class="pt">de dia, mas à noite é perigosa.</span></p>
      <p>(pääsylippu) <span class="pt">Quanto custa o</span> <span class="aukko" data-oikea="ingresso"></span> <span class="pt">do museu?</span></p>
      <p>(jono) <span class="pt">A</span> <span class="aukko" data-oikea="fila"></span> <span class="pt">do banheiro tá grande!</span></p>
      <p>(auki; feminiini) <span class="pt">A farmácia tá</span> <span class="aukko" data-oikea="aberta"></span> <span class="pt">no domingo?</span></p>
      <p>(kiinni; feminiini) <span class="pt">A igreja tá</span> <span class="aukko" data-oikea="fechada"></span> <span class="pt">hoje.</span></p>
      <p>(hetkinen; Minas) <span class="pt">Espera</span> <span class="aukko" data-oikea="rapidim|rapidinho"></span><span class="pt">, Jay! Já volto.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Lentokenttä ja automatka</h3>
    <p class="ohje">Kirjoita oikea sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(käytäväpaikka) – <span class="pt">Janela ou</span> <span class="aukko" data-oikea="corredor"></span><span class="pt">?</span> – <span class="pt">Janela, por favor.</span></p>
      <p>(matka) <span class="pt">Como foi a</span> <span class="aukko" data-oikea="viagem"></span> <span class="pt">de avião?</span></p>
      <p>(turvavyö) <span class="pt">No carro, todo mundo usa</span> <span class="aukko" data-oikea="cinto|o cinto|cinto de segurança|o cinto de segurança"></span>.</p>
      <p>(huoltoasema) <span class="pt">Tem um</span> <span class="aukko" data-oikea="posto|posto de gasolina"></span> <span class="pt">na estrada pra Ouro Preto?</span></p>
      <p>(nopeasti; Minas) <span class="pt">Volto</span> <span class="aukko" data-oikea="rapidim|rapidinho"></span>!</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Quanto tempo demora pra Ouro Preto?|Quanto tempo demora para Ouro Preto?|Quanto tempo demora até Ouro Preto?|Quanto tempo vai demorar pra Ouro Preto?|Quanto tempo vai demorar para Ouro Preto?|Quanto tempo vai demorar até Ouro Preto?|Demora quanto tempo pra Ouro Preto?|Demora quanto tempo para Ouro Preto?|Demora quanto tempo até Ouro Preto?|Quanto tempo demora a viagem pra Ouro Preto?|Quanto tempo demora a viagem para Ouro Preto?|Quanto tempo demora a viagem até Ouro Preto?|Quanto tempo a viagem demora pra Ouro Preto?|Quanto tempo a viagem demora até Ouro Preto?" data-lahes="Quanto tempo leva pra Ouro Preto?|Quanto tempo leva para Ouro Preto?|Quanto tempo leva até Ouro Preto?|Quanto tempo vai levar pra Ouro Preto?|Quanto tempo vai levar para Ouro Preto?|Quanto tempo vai levar até Ouro Preto?|Leva quanto tempo pra Ouro Preto?|Leva quanto tempo para Ouro Preto?|Leva quanto tempo até Ouro Preto?|Quanto tempo leva a viagem pra Ouro Preto?|Quanto tempo leva a viagem para Ouro Preto?|Quanto tempo leva a viagem até Ouro Preto?|Quanto tempo a viagem leva pra Ouro Preto?|Quanto tempo a viagem leva até Ouro Preto?" data-kohde="demorar"><p class="fi">Kauanko Ouro Pretoon kestää?</p><p class="s" data-fi="Kauanko Ouro Pretoon kestää?">Quanto tempo demora pra Ouro Preto?</p></div>
    <div class="kaanna" data-oikea="Teve um acidente na estrada.|Na estrada teve um acidente.|Aconteceu um acidente na estrada.|Na estrada aconteceu um acidente.|Houve um acidente na estrada."><p class="fi">Tiellä oli onnettomuus.</p><p class="s" data-fi="Tiellä oli onnettomuus.">Teve um acidente na estrada.</p></div>
    <div class="kaanna" data-oikea="A farmácia tá aberta?|A farmácia está aberta?|Tá aberta a farmácia?|Está aberta a farmácia?"><p class="fi">Onko apteekki auki?</p><p class="s" data-fi="Onko apteekki auki?">A farmácia tá aberta?</p></div>
    <div class="kaanna" data-oikea="Infelizmente a igreja tá fechada.|Infelizmente a igreja está fechada.|A igreja tá fechada, infelizmente.|A igreja está fechada, infelizmente.|A igreja infelizmente tá fechada.|A igreja infelizmente está fechada."><p class="fi">Valitettavasti kirkko on kiinni.</p><p class="s" data-fi="Valitettavasti kirkko on kiinni.">Infelizmente, a igreja tá fechada.</p></div>
    <div class="kaanna" data-oikea="A fila tá grande demais.|A fila está grande demais.|A fila é grande demais.|A fila tá comprida demais.|A fila está comprida demais.|A fila tá longa demais.|A fila está longa demais." data-lahes="A fila tá muito grande.|A fila está muito grande.|A fila é muito grande.|A fila tá muito comprida.|A fila está muito comprida.|A fila tá muito longa.|A fila está muito longa." data-kohde="demais"><p class="fi">Jono on liian pitkä.</p><p class="s" data-fi="Jono on liian pitkä.">A fila tá grande demais.</p></div>
    <div class="kaanna" data-oikea="Eu quero corredor.|Quero corredor.|Eu quero o corredor.|Quero o corredor.|Eu queria corredor.|Queria corredor.|Eu queria o corredor.|Queria o corredor.|Eu prefiro corredor.|Prefiro corredor.|Eu prefiro o corredor.|Prefiro o corredor."><p class="fi">Haluan käytäväpaikan.</p><p class="s" data-fi="Haluan käytäväpaikan.">Eu quero corredor.</p></div>
    <div class="kaanna" data-oikea="Aqui é seguro.|É seguro aqui.|Aqui tá seguro.|Aqui está seguro."><p class="fi">Täällä on turvallista.</p><p class="s" data-fi="Täällä on turvallista.">Aqui é seguro.</p></div>
  </div>
</section>

<section class="osio" data-paikka="bh-bairro">
  <h2>Kertaus: jaksot 18, 16 ja 12</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Lääkärissä (jakso 18)</h3>
    <p class="ohje">Kirjoita oikea sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(pää) <span class="pt">Dói a</span> <span class="aukko" data-oikea="cabeça"></span>.</p>
      <p>(cair; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="caí"></span> <span class="pt">na rua ontem.</span></p>
      <p>(pahoinvoiva; mies) <span class="pt">Tô</span> <span class="aukko" data-oikea="enjoado"></span> <span class="pt">no carro.</span></p>
      <p>(lääke) <span class="pt">Tem</span> <span class="aukko" data-oikea="remédio"></span> <span class="pt">pra dor de barriga?</span></p>
      <p>(machucar; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="machuquei"></span> <span class="pt">a mão na porta.</span></p>
      <p>(päivystys) <span class="pt">Onde fica o</span> <span class="aukko" data-oikea="pronto-socorro"></span>?</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Juhlat ja vaatekauppa (jaksot 16 ja 12)</h3>
    <p class="ohje">Kirjoita oikea sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(eilen) <span class="aukko" data-oikea="Ontem"></span> <span class="pt">eu fui ao boteco.</span></p>
      <p>(jo) – <span class="pt">Você</span> <span class="aukko" data-oikea="já"></span> <span class="pt">comeu?</span> – <span class="pt">Ainda não.</span></p>
      <p>(acabar) <span class="pt">A festa</span> <span class="aukko" data-oikea="acabou"></span> <span class="pt">às duas.</span></p>
      <p>(toinen) <span class="pt">Tem em</span> <span class="aukko" data-oikea="outra"></span> <span class="pt">cor?</span></p>
    </div>
  </div>
</section>

<section class="osio" data-paikka="inhotim">
  <h2>Postikortti Andersonille</h2>
  <p class="ohje">Anderson jakaa joka päivä toisten kirjeitä, mutta itse hän saa postia harvoin. Jay lähettää hänelle kortin Ouro Pretosta. Napauta kuvaa, niin kortti kääntyy, ja kuuntele viesti. Etsi adverbit (<span class="pt">devagar, rapidamente, cuidadosamente</span>) ja <b>-íssimo</b>-muodot.</p>
  <div class="postikortti" data-kuva="ouro-preto" data-otsikko="Lembranças de Ouro Preto!" data-h="jay"
       data-osoite="Anderson|Rua das Mangueiras, 45|Belo Horizonte – MG" data-leima="Ouro Preto · 29 DEZ">
    <p data-fi="Rakas Anderson,">Querido Anderson,</p>
    <p data-fi="Ouro Preto on aivan ihana!">Ouro Preto é lindíssima!</p>
    <p data-fi="Kiipesimme hitaasti vanhoja katuja ylös.">A gente subiu devagar as ruas antigas.</p>
    <p data-fi="Mateus ajoi huolellisesti, kuten aina.">O Mateus dirigiu cuidadosamente, como sempre.</p>
    <p data-fi="Murilo puhui nopeasti, mutta minä ymmärsin melkein kaiken.">O Murilo falou rapidamente, mas eu entendi quase tudo.</p>
    <p data-fi="Huomenna menemme Inhotimiin.">Amanhã a gente vai pra Inhotim.</p>
    <p data-fi="Iso halaus, Jay">Um abraço enorme, Jay</p>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: matkalla</h2>
  <div class="teema" data-otsikko="Matkalla" data-sanat="viagem,estrada,dirigir,cinto,posto,trânsito,demorar,acidente,perigoso,seguro,rápido,demais,infelizmente,ingresso,fila,aberto,fechado,igreja,corredor,rapidinho,ladeira"></div>
  <div class="muista">
    <p><b>Bem vai bom?</b> <span class="pt">Bem</span> (hyvin) on adverbi ja <span class="pt">bom</span> (hyvä) adjektiivi: <span class="pt">O Walker toca bem</span>, mutta <span class="pt">O Walker é um bom músico</span>.</p>
  </div>
</section>

<section class="osio" data-paikka="ouro-preto">
  <div class="kotitehtava" data-id="l19">
    <h3>Kotitehtävä</h3>
    <p>Kirjoita postikortti matkalta (4–5 lausetta): missä olet, miten matka meni ja mitä teet huomenna. Käytä ainakin yhtä adverbia (<span class="pt">devagar</span>, <span class="pt">demais</span>, <span class="pt">infelizmente</span>) ja yhtä <b>-íssimo</b>-muotoa. Kentissä on malli; teksti tallentuu tähän selaimeen. Sano kortti lopuksi ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l19-cartao" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">O meu cartão-postal</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Querido…</span> <input name="kenelle" placeholder="Querida mãe,"></label>
        <label><span class="pt">Aqui…</span> <input name="paikka" placeholder="Aqui é bonito demais!"></label>
        <label><span class="pt">A viagem…</span> <input name="matka" placeholder="A viagem demorou duas horas."></label>
        <label><span class="pt">Amanhã…</span> <input name="huomenna" placeholder="Amanhã a gente vai pra igreja."></label>
        <label><span class="pt">Um abraço</span> <input name="loppu" placeholder="Um abraço!"></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Hei Anderson! Olemme Ouro Pretossa.">Oi, Anderson! A gente tá em Ouro Preto.</p>
      <p class="s" data-fi="Tiellä oli paljon liikennettä, mutta Mateus ajaa hitaasti.">Na estrada teve muito trânsito, mas o Mateus dirige devagar.</p>
      <p class="s" data-fi="Jyrkät kadut ovat tosi korkeita, ja minä olen aivan poikki.">As ladeiras são altíssimas, e eu tô cansadíssimo.</p>
      <p class="s" data-fi="Valitettavasti museo on tänään kiinni.">Infelizmente, o museu tá fechado hoje.</p>
      <p class="s" data-fi="Halauksin, Jay.">Um abraço, Jay.</p>
    </details>
  </div>
</section>

<!-- Kulttuuri (pitkä teksti; oppitunnilla kaksi virkettä) -->
<aside class="kulttuuri" data-paikka="ouro-preto">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Ouro Preto ja kultakausi</h3>
  <figure class="kuva" data-kuva="ouro-preto"></figure>
  <p><b>Ouro Preto</b> (”musta kulta”) on pieni kaupunki Minas Geraisissa, noin sadan kilometrin päässä Belo Horizontesta. Nimen kerrotaan viittaavan tummaan kultaan, jota alueelta löydettiin. Kulta löytyi 1690-luvun lopulla, ja sen jälkeen alueelle saapui tuhansia ihmisiä. Tätä aikaa sanotaan Brasiliassa kultakaudeksi (<span class="pt">ciclo do ouro</span>).</p>
  <p>Ouro Preto oli Minas Geraisin osavaltion pääkaupunki vuoteen 1897, jolloin pääkaupungiksi vihittiin suunniteltu uusi kaupunki Belo Horizonte. Vanha kaupunki on säilynyt lähes ennallaan: jyrkät mukulakivikadut (<span class="pt">ladeiras</span>), barokkikirkot ja valkoiset talot. UNESCO otti kaupungin maailmanperintölistalle vuonna 1980. Tunnetuin barokkitaiteilija oli kuvanveistäjä ja arkkitehti Aleijadinho (Antônio Francisco Lisboa), jonka töitä on myös Ouro Preton kirkoissa.</p>
  <p>Kaupungissa on myös <span class="pt">Museu da Inconfidência</span>, joka kertoo vuoden 1789 salaliitosta Portugalin valtaa vastaan. Ouro Pretossa on perustettu vuonna 1876 myös <span class="pt">Escola de Minas</span>, kaivos- ja geologikoulu: Jaylle ja Maialle sopiva paikka.</p>
  <h3>Inhotim</h3>
  <figure class="kuva" data-kuva="inhotim"></figure>
  <p><b>Inhotim</b> on nykytaiteen museo ja kasvitieteellinen puutarha Brumadinhon kaupungissa, noin tunnin ajomatkan päässä Belo Horizontesta. Se avattiin yleisölle vuonna 2006. Taideteokset on sijoitettu galleriapaviljonkeihin ja puistoon. Yksi tunnetuimmista on ”Sonic Pavilion”, lasipaviljonki, johon mikrofonit välittävät ääniä syvästä porareiästä: geologille ihanaa kuunneltavaa.</p>
</aside>
`
});
