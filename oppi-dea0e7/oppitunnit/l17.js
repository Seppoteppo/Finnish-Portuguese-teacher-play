/* Jakso 17: Jay on kadonnut! Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l17, ”Tottakain arvio l17” ja liite; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l17): opetuslohkot O1–O10, kunkin perässä tehtävä T1–T8 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogien 37 äänitettyä repliikkiä ennallaan; kaksi uutta repliikkiä: Walker
   (”Vamos ligar pra polícia?”) ja Jay (”Socorro! Alguém me ajuda! Eu tô aqui!”). Marinan ryhmäviesti on chat-komponentti
   (Marina, nainen2). Retrato falado, teemasanasto, kotitehtävä ja pitkä kulttuuriteksti ovat Treinossa.
   curto, comprido ja óculos ovat vain kuplia (ei opetettuja sanoja). Vanhat avaimet säilyvät, koska haku on yhteinen. */
Kurssi.lisaa({
  id: 'l17',
  lyhyt: '17',
  jakso: 'Jakso 17',
  otsikko: 'Ihmisen kuvaileminen: epäsäännöllinen perfekti',
  lahde: 'Aihe: ihmisen kuvaileminen ja ongelmat · Kielioppi: epäsäännöllinen perfekti, levar/trazer · Ääntäminen: painolliset e ja o',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'geologi, huolissaan Jaysta' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, kadonnut' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli, jakaa postia naapurustossa' },
    marina: { nimi: 'Marina', tyyppi: 'nainen', vaihto: 2, kuvaus: 'Maian ystävä, sairaanhoitaja' },
    mirela: { nimi: 'Mirela', tyyppi: 'nainen', vaihto: 3, kuvaus: 'Maian ystävä' },
    mateus: { nimi: 'Mateus', tyyppi: 'mies', vaihto: 3, kuvaus: 'Maian ystävä' },
    murilo: { nimi: 'Murilo', tyyppi: 'mies', vaihto: 4, kuvaus: 'Maian ystävä, historianopettaja' },
    marcus: { nimi: 'Marcus', tyyppi: 'mies', vaihto: 5, kuvaus: 'jengipomo, koominen konna' }
  },

  aiheet: ['ihmiset', 'ominaisuus', 'keho', 'toiminta'],
  uudistettu: true,

  /* Jäädytetyt 23 sanaa (UUDISTUS_TREMBAO_SANAT.md l17). */
  sanasto: [
    'alto', 'baixo', 'magro', 'cabelo', 'loiro', 'escuro', 'barba', 'olho', 'cara', 'gringo', 'alguém', 'ninguém',
    'sumir', 'ir embora', 'acontecer', 'perder', 'achar', 'carteira', 'foto', 'polícia', 'socorro', 'moreno', 'roubar'
  ],

  sanat: {
    // <<SANAT
    // uudistus 14.12.2026: jakson uudet avaimet (escuro ja polícia siirtyvät tänne l20:stä; cara saa tyyppi-merkityksen)
    'alto': { fi: 'pitkä (ihminen); korkea', aa: 'AU-tu', ipa: '[ˈawtu]', sl: 'adjektiivi', huom: 'feminiini {alta}; vastakohta {baixo}; {no alto} = ylhäällä, laella' },
    'baixo': { fi: 'lyhyt (ihminen); matala; hiljaa (puheesta)', aa: 'BAI-shu', ipa: '[ˈbajʃu]', sl: 'adjektiivi', huom: 'feminiini {baixa}; vastakohta {alto}; fala mais baixo = puhu hiljempaa' },
    'baixa': { fi: 'lyhyt (nainen); matala', aa: 'BAI-sha', ipa: '[ˈbajʃɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {baixo}' },
    'magra': { fi: 'laiha (nainen)', aa: 'MA-gra', ipa: '[ˈmaɡɾɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {magro}' },
    'cabelo': { fi: 'hiukset, tukka', aa: 'ka-BE-lu', ipa: '[kaˈbelu]', sl: 'substantiivi, maskuliini', huom: 'yksikössä, vaikka suomeksi sanotaan hiukset: o cabelo escuro = tumma tukka; espanjan pelo' },
    'escuro': { fi: 'tumma; pimeä', aa: 'es-KU-ru', ipa: '[esˈkuɾu]', sl: 'adjektiivi', huom: 'cabelo escuro = tumma tukka; Já tá escuro = on jo pimeää; vastakohta {claro}' },
    'polícia': { fi: 'poliisi (laitos)', aa: 'po-LI-sja', ipa: '[poˈlisjɐ]', sl: 'substantiivi, feminiini', huom: 'a polícia; ligar pra polícia = soittaa poliisille; hätänumero 190' },
    'cara': { fi: 'tyyppi, jätkä (puhekieltä); kasvot, naama', aa: 'KA-ra', ipa: '[ˈkaɾɐ]', sl: 'substantiivi', huom: 'um cara alto = pitkä tyyppi (maskuliini); cara de bobo = tyhmä naama (feminiini); myös kallis, feminiini sanasta {caro}' },
    'alguém': { fi: 'joku', aa: 'au-GẼI', ipa: '[awˈɡẽj]', sl: 'pronomini', huom: 'Alguém viu o Jay? = Näkikö joku Jayn?; vastakohta {ninguém}; espanjan alguien' },
    'ninguém': { fi: 'ei kukaan', aa: 'nĩ-GẼI', ipa: '[nĩˈɡẽj]', sl: 'pronomini', huom: 'Ninguém viu = kukaan ei nähnyt; Não vi ninguém = en nähnyt ketään; espanjan nadie' },
    'sumir': { fi: 'kadota (puhekieltä)', aa: 'su-MIH', ipa: '[suˈmih]', sl: 'verbi, perusmuoto', huom: 'perfekti {sumiu}; kirjakielessä {desapareceu}' },
    'sumiu': { fi: 'katosi', aa: 'su-MIU', ipa: '[suˈmiw]', sl: 'verbi, perfekti', huom: 'perusmuoto {sumir}' },
    'ir embora': { fi: 'lähteä (pois)', aa: 'IH ẽ-BO-ra', ipa: '[ih ẽˈbɔɾɐ]', sl: 'ilmaus', huom: 'Ele foi embora = hän lähti pois; Vou embora = lähden nyt' },
    'acontecer': { fi: 'tapahtua', aa: 'a-kõ-te-SEH', ipa: '[akõteˈseh]', sl: 'verbi, perusmuoto', huom: 'O que aconteceu? = Mitä tapahtui?' },
    'aconteceu': { fi: 'tapahtui', aa: 'a-kõ-te-SEU', ipa: '[akõteˈsew]', sl: 'verbi, perfekti', huom: 'perusmuoto {acontecer}' },
    'perder': { fi: 'hukata, kadottaa; myöhästyä (kulkuneuvosta)', aa: 'peh-DEH', ipa: '[pehˈdeh]', sl: 'verbi, perusmuoto', huom: 'Perdi o ônibus = myöhästyin bussista; {perdido} = eksyksissä' },
    'perdi': { fi: 'hukkasin; myöhästyin', aa: 'peh-DI', ipa: '[pehˈdʒi]', sl: 'verbi, perfekti', huom: 'perusmuoto {perder}' },
    'achar': { fi: 'löytää; luulla', aa: 'a-SHAH', ipa: '[aˈʃah]', sl: 'verbi, perusmuoto', huom: 'Achei! = Löysin!; Acho que sim = luulen niin; espanjan encontrar' },
    'roubar': { fi: 'varastaa, ryöstää', aa: 'hou-BAH', ipa: '[howˈbah]', sl: 'verbi, perusmuoto', huom: 'Me roubaram! = Minulta varastettiin!; espanjan robar' },
    'roubaram': { fi: 'varastivat, ryöstivät', aa: 'hou-BA-rãu', ipa: '[howˈbaɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {roubar}' },
    'roubou': { fi: 'varasti', aa: 'hou-BOU', ipa: '[howˈbow]', sl: 'verbi, perfekti', huom: 'perusmuoto {roubar}' },
    'me roubaram': { fi: 'minulta varastettiin', aa: 'mi hou-BA-rãu', ipa: '[mi howˈbaɾɐ̃w]', sl: 'ilmaus', huom: 'sanasta sanaan: (he) ryöstivät minut' },
    'moreno': { fi: 'tummahiuksinen; ruskettunut, tumma', aa: 'mo-RE-nu', ipa: '[moˈɾenu]', sl: 'adjektiivi', huom: 'feminiini {morena}; Brasilian yleisin ihmisen kuvaussana; espanjan moreno' },
    'morena': { fi: 'tummahiuksinen (nainen); ruskettunut', aa: 'mo-RE-na', ipa: '[moˈɾenɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {moreno}' },
    'socorro': { fi: 'apua!', aa: 'so-KO-hu', ipa: '[soˈkohu]', sl: 'huudahdus', huom: 'hätähuuto: Socorro! Alguém me ajuda! = Apua! Auttakaa joku!' },
    'levei': { fi: 'vein', aa: 'le-VEI', ipa: '[leˈvej]', sl: 'verbi, perfekti', huom: 'perusmuoto {levar}' },
    // uudistus 14.12.2026: dialogin ja tehtävien kuplat
    'em lugar nenhum': { fi: 'ei missään', aa: 'ẽi lu-GAH ne-NJŨ', ipa: '[ẽj luˈɡah neˈɲũ]', sl: 'ilmaus', huom: '{lugar} = paikka; {nenhum} = ei yhtään' },
    'nenhum': { fi: 'ei yhtään, ei mikään', aa: 'ne-NJŨ', ipa: '[neˈɲũ]', sl: 'pronomini' },
    'grupo': { fi: 'ryhmä; viestiryhmä', aa: 'GRU-pu', ipa: '[ˈɡɾupu]', sl: 'substantiivi, maskuliini' },
    'grupo do bairro': { fi: 'naapuruston (viesti)ryhmä', aa: 'GRU-pu du BAI-hu', ipa: '[ˈɡɾupu du ˈbajhu]', sl: 'ilmaus', huom: '{grupo} + {bairro}' },
    'bobo': { fi: 'tyhmä, hölmö', aa: 'BO-bu', ipa: '[ˈbobu]', sl: 'adjektiivi', huom: 'cara de bobo = tyhmä naama' },
    'opinião': { fi: 'mielipide', aa: 'o-pi-ni-ÃU', ipa: '[opiniˈɐ̃w]', sl: 'substantiivi, feminiini' },
    'nessa hora': { fi: 'silloin, sillä hetkellä', aa: 'NE-sa O-ra', ipa: '[ˈnɛsɐ ˈɔɾɐ]', sl: 'ilmaus', huom: '{nessa} + {hora}' },
    'enquanto': { fi: 'sillä aikaa kun', aa: 'ĩ-KUÃ-tu', ipa: '[ĩˈkwɐ̃tu]', sl: 'konjunktio' },
    'enquanto isso': { fi: 'samaan aikaan', aa: 'ĩ-KUÃ-tu I-su', ipa: '[ĩˈkwɐ̃tu ˈisu]', sl: 'ilmaus', huom: '{enquanto} + {isso}' },
    'no alto': { fi: 'ylhäällä, laella', aa: 'nu AU-tu', ipa: '[nu ˈawtu]', sl: 'ilmaus', huom: 'no alto do morro = mäen laella; vrt. {alto} = pitkä' },
    'cabeça': { fi: 'pää', aa: 'ka-BE-sa', ipa: '[kaˈbesɐ]', sl: 'substantiivi, feminiini', huom: 'Ai, minha cabeça! = Voi, päätäni!' },
    'terrível': { fi: 'kamala', aa: 'te-HI-veu', ipa: '[teˈhivew]', sl: 'adjektiivi' },
    'sobre': { fi: 'jostakin, -sta; päällä', aa: 'SO-bri', ipa: '[ˈsobɾi]', sl: 'prepositio', huom: 'sobre o meu cabelo = minun tukastani' },
    'o tempo todo': { fi: 'koko ajan', aa: 'u TẼ-pu TO-du', ipa: '[u ˈtẽpu ˈtodu]', sl: 'ilmaus', huom: '{tempo} = aika; {todo} = koko' },
    'respeito': { fi: 'kunnioitus', aa: 'hes-PEI-tu', ipa: '[hesˈpejtu]', sl: 'substantiivi, maskuliini' },
    'buscar': { fi: 'hakea', aa: 'bus-KAH', ipa: '[busˈkah]', sl: 'verbi, perusmuoto', huom: 'Vou buscar mais chope = menen hakemaan lisää tuoppeja' },
    'enorme': { fi: 'valtava', aa: 'e-NOH-mi', ipa: '[eˈnɔhmi]', sl: 'adjektiivi', huom: 'monikko {enormes}' },
    'procura-se': { fi: 'etsitään (etsintäkuulutus)', aa: 'pro-KU-ra-si', ipa: '[pɾoˈkuɾɐsi]', sl: 'ilmaus', huom: '{procurar} = etsiä' },
    // dialogi 1
    'domingo': { fi: 'sunnuntai', aa: 'do-MĨ-gu', ipa: '[doˈmĩɡu]', sl: 'substantiivi, maskuliini' },
    'achei': { fi: 'löysin; arvelin', aa: 'a-SHEI', ipa: '[aˈʃej]', sl: 'verbi, perfekti', huom: 'perusmuoto {achar}' },
    'última': { fi: 'viimeinen (feminiinisanan edellä)', aa: 'UU-tsi-ma', ipa: '[ˈuwtʃimɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {último}' },
    'pela última vez': { fi: 'viimeisen kerran', aa: 'PE-la UU-tsi-ma VES', ipa: '[ˈpelɐ ˈuwtʃimɐ ves]', sl: 'ilmaus', huom: 'pela = por + a' },
    'filha': { fi: 'tytär', aa: 'FI-lja', ipa: '[ˈfiʎɐ]', sl: 'substantiivi, feminiini', huom: 'poika {filho}; minha filha on myös hellittelysana' },
    'às': { fi: '-lta, -ltä (kellonajassa; a + as)', aa: 'as', ipa: '[as]', sl: 'prepositio + artikkeli', huom: 'às duas = kello kaksi' },
    'disse': { fi: 'sanoi; sanoin', aa: 'DI-si', ipa: '[ˈdʒisi]', sl: 'verbi, perfekti', huom: 'perusmuoto {dizer}' },
    'vi': { fi: 'näin', aa: 'VI', ipa: '[vi]', sl: 'verbi, perfekti', huom: 'perusmuoto {ver}' },
    'viu': { fi: 'näki', aa: 'VIU', ipa: '[viw]', sl: 'verbi, perfekti', huom: 'perusmuoto {ver}' },
    'foi': { fi: 'meni; oli', aa: 'FOI', ipa: '[foj]', sl: 'verbi, perfekti', huom: 'perusmuoto {ir} tai {ser}' },
    'foi embora': { fi: 'lähti pois', aa: 'FOI ẽ-BO-ra', ipa: '[foj ẽˈbɔɾɐ]', sl: 'ilmaus', huom: 'perusmuoto {ir embora}' },
    'foram': { fi: 'menivät; olivat', aa: 'FO-rãu', ipa: '[ˈfoɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {ir} tai {ser}' },
    'juntos': { fi: 'yhdessä (monikko)', aa: 'ZHŨ-tus', ipa: '[ˈʒũtus]', sl: 'adverbi', huom: 'yksikkö {junto}' },
    'anos': { fi: 'vuotta', aa: 'Ã-nus', ipa: '[ˈɐ̃nus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {ano}' },
    'vejo': { fi: 'näen', aa: 'VE-zhu', ipa: '[ˈveʒu]', sl: 'verbi', huom: 'perusmuoto {ver}' },
    'esteve': { fi: 'oli (jossakin)', aa: 'es-TE-vi', ipa: '[esˈtevi]', sl: 'verbi, perfekti', huom: 'perusmuoto {estar}' },
    'veio': { fi: 'tuli', aa: 'VEI-u', ipa: '[ˈveju]', sl: 'verbi, perfekti', huom: 'perusmuoto {vir}' },
    'convite': { fi: 'kutsu', aa: 'kõ-VI-tsi', ipa: '[kõˈvitʃi]', sl: 'substantiivi, maskuliini', huom: 'sem convite = ilman kutsua' },
    'deus': { fi: 'Jumala', aa: 'DEUS', ipa: '[dews]', sl: 'substantiivi, maskuliini' },
    'meu deus': { fi: 'voi jumalani', aa: 'MEU DEUS', ipa: '[mew dews]', sl: 'huudahdus' },
    'vamos': { fi: 'mennään; lähdetään; tehdään, aiomme (perusmuodon edellä)', aa: 'VÃ-mus', ipa: '[ˈvɐ̃mus]', sl: 'verbi {ir}', huom: 'vamos + perusmuoto = tehdään jotakin yhdessä; Vamos ligar pra polícia? = Soitetaanko poliisille?' },
    'bairro': { fi: 'kaupunginosa, naapurusto', aa: 'BAI-hu', ipa: '[ˈbajhu]', sl: 'substantiivi, maskuliini' },
    'escrevo': { fi: 'kirjoitan', aa: 'es-KRE-vu', ipa: '[esˈkɾevu]', sl: 'verbi', huom: 'perusmuoto {escrever}' },
    'magro': { fi: 'laiha', aa: 'MA-gru', ipa: '[ˈmaɡɾu]', sl: 'adjektiivi', huom: 'feminiini {magra}; espanjan delgado' },
    'curto': { fi: 'lyhyt', aa: 'KUH-tu', ipa: '[ˈkuhtu]', sl: 'adjektiivi', huom: 'vastakohta {comprido}' },
    'loiro': { fi: 'vaalea(tukkainen)', aa: 'LOI-ru', ipa: '[ˈlojɾu]', sl: 'adjektiivi', huom: 'feminiini {loira}; kirjoitetaan myös louro; espanjan rubio' },
    'loira': { fi: 'vaalea(tukkainen, nainen)', aa: 'LOI-ra', ipa: '[ˈlojɾɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {loiro}' },
    'olhos': { fi: 'silmät', aa: 'O-ljus', ipa: '[ˈɔʎus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {olho}' },
    'azuis': { fi: 'siniset', aa: 'a-ZUIS', ipa: '[aˈzujs]', sl: 'adjektiivi, monikko', huom: 'yksikkö {azul}' },
    'barba': { fi: 'parta', aa: 'BAH-ba', ipa: '[ˈbahbɐ]', sl: 'substantiivi, feminiini' },
    'veste': { fi: 'pukee; hänellä on yllään', aa: 'VES-tsi', ipa: '[ˈvɛstʃi]', sl: 'verbi', huom: 'perusmuoto {vestir}' },
    'camiseta': { fi: 't-paita', aa: 'ka-mi-ZE-ta', ipa: '[kamiˈzetɐ]', sl: 'substantiivi, feminiini' },
    'calça': { fi: 'housut', aa: 'KAU-sa', ipa: '[ˈkawsɐ]', sl: 'substantiivi, feminiini', huom: 'usein monikossa as calças' },
    'preta': { fi: 'musta (feminiinisanan edellä)', aa: 'PRE-ta', ipa: '[ˈpɾetɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {preto}' },
    'usa': { fi: 'käyttää; käytät', aa: 'U-za', ipa: '[ˈuzɐ]', sl: 'verbi', huom: 'perusmuoto {usar}' },
    'redondos': { fi: 'pyöreät', aa: 'he-DÕ-dus', ipa: '[heˈdõdus]', sl: 'adjektiivi, monikko', huom: 'yksikkö redondo' },
    'enormes': { fi: 'valtavat', aa: 'e-NOH-mis', ipa: '[eˈnɔhmis]', sl: 'adjektiivi, monikko', huom: 'yksikkö {enorme}' },
    'dele': { fi: 'hänen (mies); hänestä', aa: 'DE-li', ipa: '[ˈdeli]', sl: 'pronomini', huom: 'de + ele; o cabelo dele = hänen hiuksensa' },
    'lados': { fi: 'sivut', aa: 'LA-dus', ipa: '[ˈladus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {lado}' },
    'topete': { fi: 'töyhtö, tupee', aa: 'to-PE-tsi', ipa: '[toˈpetʃi]', sl: 'substantiivi, maskuliini', huom: 'pystyyn kammattu etutukka' },
    'descrição': { fi: 'kuvaus', aa: 'dis-kri-SÃU', ipa: '[dʒiskɾiˈsɐ̃w]', sl: 'substantiivi, feminiini' },
    'nessa': { fi: 'tässä, tuossa (em + essa)', aa: 'NE-sa', ipa: '[ˈnɛsɐ]', sl: 'prepositio + pronomini', huom: 'nessa hora = tällä hetkellä, silloin' },
    'entrou': { fi: 'tuli sisään, meni sisään', aa: 'ẽ-TROU', ipa: '[ẽˈtɾow]', sl: 'verbi, perfekti', huom: 'perusmuoto {entrar}' },
    'cartas': { fi: 'kirjeet', aa: 'KAH-tas', ipa: '[ˈkahtɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {carta}' },
    'trouxe': { fi: 'toi; toin', aa: 'TROU-si', ipa: '[ˈtɾowsi]', sl: 'verbi, perfekti', huom: 'perusmuoto {trazer}' },
    // dialogi 2
    'num': { fi: 'eräässä, jossakin (em + um)', aa: 'nũ', ipa: '[nũ]', sl: 'prepositio + artikkeli', huom: 'em + um' },
    'morro': { fi: 'mäki, kukkula', aa: 'MO-hu', ipa: '[ˈmohu]', sl: 'substantiivi, maskuliini', huom: 'Brasiliassa usein asuttu rinne' },
    'cascalho': { fi: 'sora', aa: 'kas-KA-lju', ipa: '[kasˈkaʎu]', sl: 'substantiivi, maskuliini', huom: 'geologien sana: irtonainen sora' },
    'gringo': { fi: 'ulkomaalainen, gringo', aa: 'GRĨ-gu', ipa: '[ˈɡɾĩɡu]', sl: 'substantiivi, maskuliini', huom: 'arkinen, yleensä ei loukkaus; Belo Horizontessa se tarkoittaa usein sinua' },
    'fiz': { fi: 'tein', aa: 'FIS', ipa: '[fis]', sl: 'verbi, perfekti', huom: 'perusmuoto {fazer}' },
    'fez': { fi: 'teki', aa: 'FEIS', ipa: '[fejs]', sl: 'verbi, perfekti', huom: 'perusmuoto {fazer}' },
    'feio': { fi: 'ruma', aa: 'FEI-u', ipa: '[ˈfeju]', sl: 'adjektiivi', huom: 'vastakohta {bonito}' },
    'comprido': { fi: 'pitkä (esine, hiukset)', aa: 'kõ-PRI-du', ipa: '[kõˈpɾidu]', sl: 'adjektiivi', huom: 'vastakohta {curto}; ihmisestä {alto}; ei {largo}' },
    'vim': { fi: 'tulin', aa: 'VĨ', ipa: '[vĩ]', sl: 'verbi, perfekti', huom: 'perusmuoto {vir}' },
    'vim parar': { fi: 'päädyin', aa: 'VĨ pa-RAH', ipa: '[vĩ paˈɾah]', sl: 'ilmaus', huom: 'como eu vim parar aqui = miten päädyin tänne' },
    'meus': { fi: 'minun (monikko)', aa: 'MEUS', ipa: '[mews]', sl: 'omistuspronomini', huom: 'yksikkö {meu}' },
    'homens': { fi: 'miehet', aa: 'O-mẽis', ipa: '[ˈomẽjs]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {homem}' },
    'levaram': { fi: 'veivät', aa: 'le-VA-rãu', ipa: '[leˈvaɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {levar}' },
    'trouxeram': { fi: 'toivat', aa: 'trou-SE-rãu', ipa: '[tɾowˈseɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {trazer}' },
    'dormiu': { fi: 'nukkui', aa: 'doh-MIU', ipa: '[dohˈmiw]', sl: 'verbi, perfekti', huom: 'perusmuoto {dormir}' },
    'deixei': { fi: 'jätin', aa: 'dei-SHEI', ipa: '[dejˈʃej]', sl: 'verbi, perfekti', huom: 'perusmuoto {deixar}' },
    'carteira': { fi: 'lompakko', aa: 'kah-TEI-ra', ipa: '[kahˈtejɾɐ]', sl: 'substantiivi, feminiini' },
    'micro-ondas': { fi: 'mikroaaltouuni', aa: 'mi-kru-Õ-das', ipa: '[mikɾuˈõdɐs]', sl: 'substantiivi, maskuliini', huom: 'sama muoto yksikössä ja monikossa' },
    'geólogo': { fi: 'geologi', aa: 'zhe-O-lo-gu', ipa: '[ʒeˈɔloɡu]', sl: 'substantiivi, maskuliini', huom: 'nainen {geóloga}' },
    'pequena': { fi: 'pieni (feminiinisanan edellä)', aa: 'pe-KẼ-na', ipa: '[peˈkẽnɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {pequeno}' },
    // kielioppi
    'tive': { fi: 'minulla oli; sain', aa: 'TSI-vi', ipa: '[ˈtʃivi]', sl: 'verbi, perfekti', huom: 'perusmuoto {ter}' },
    'teve': { fi: 'hänellä oli', aa: 'TE-vi', ipa: '[ˈtevi]', sl: 'verbi, perfekti', huom: 'perusmuoto {ter}' },
    'fui': { fi: 'menin; olin', aa: 'FUI', ipa: '[ˈfuj]', sl: 'verbi, perfekti', huom: 'perusmuoto {ir} tai {ser}' },
    'fomos': { fi: 'menimme; olimme', aa: 'FO-mus', ipa: '[ˈfomus]', sl: 'verbi, perfekti', huom: 'perusmuoto {ir} tai {ser}' },
    'fizemos': { fi: 'teimme', aa: 'fi-ZẼ-mus', ipa: '[fiˈzẽmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {fazer}' },
    'fizeram': { fi: 'tekivät; (laukuista) pakkasivat', aa: 'fi-ZE-rãu', ipa: '[fiˈzeɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {fazer}' },
    'tivemos': { fi: 'meillä oli', aa: 'tsi-VẼ-mus', ipa: '[tʃiˈvẽmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {ter}' },
    'tiveram': { fi: 'heillä oli', aa: 'tsi-VE-rãu', ipa: '[tʃiˈveɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {ter}' },
    'estive': { fi: 'olin (jossakin)', aa: 'es-TSI-vi', ipa: '[esˈtʃivi]', sl: 'verbi, perfekti', huom: 'perusmuoto {estar}' },
    'estivemos': { fi: 'olimme (jossakin)', aa: 'es-tsi-VẼ-mus', ipa: '[estʃiˈvẽmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {estar}' },
    'estiveram': { fi: 'olivat (jossakin)', aa: 'es-tsi-VE-rãu', ipa: '[estʃiˈveɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {estar}' },
    'dissemos': { fi: 'sanoimme', aa: 'di-SẼ-mus', ipa: '[dʒiˈsẽmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {dizer}' },
    'disseram': { fi: 'sanoivat', aa: 'di-SE-rãu', ipa: '[dʒiˈseɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {dizer}' },
    'vimos': { fi: 'näimme', aa: 'VĨ-mus', ipa: '[ˈvĩmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {ver}' },
    'viram': { fi: 'näkivät', aa: 'VI-rãu', ipa: '[ˈviɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {ver}' },
    'viemos': { fi: 'tulimme', aa: 'vi-Ẽ-mus', ipa: '[viˈẽmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {vir}' },
    'vieram': { fi: 'tulivat', aa: 'vi-E-rãu', ipa: '[viˈeɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {vir}' },
    'dei': { fi: 'annoin', aa: 'DEI', ipa: '[dej]', sl: 'verbi, perfekti', huom: 'perusmuoto {dar}' },
    'deu': { fi: 'antoi', aa: 'DEU', ipa: '[dew]', sl: 'verbi, perfekti', huom: 'perusmuoto {dar}' },
    'demos': { fi: 'annoimme', aa: 'DẼ-mus', ipa: '[ˈdẽmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {dar}' },
    'deram': { fi: 'antoivat', aa: 'DE-rãu', ipa: '[ˈdeɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {dar}' },
    'pude': { fi: 'pystyin', aa: 'PU-di', ipa: '[ˈpudʒi]', sl: 'verbi, perfekti', huom: 'perusmuoto {poder}' },
    'pôde': { fi: 'pystyi', aa: 'PO-di', ipa: '[ˈpodʒi]', sl: 'verbi, perfekti', huom: 'perusmuoto {poder}; vrt. pode (preesens) [ˈpɔdʒi]' },
    'puderam': { fi: 'pystyivät', aa: 'pu-DE-rãu', ipa: '[puˈdeɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {poder}' },
    'quis': { fi: 'halusin; halusi', aa: 'KIS', ipa: '[kis]', sl: 'verbi, perfekti', huom: 'perusmuoto {querer}' },
    'quiseram': { fi: 'halusivat', aa: 'ki-ZE-rãu', ipa: '[kiˈzeɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {querer}' },
    'soube': { fi: 'sain tietää; sai tietää', aa: 'SOU-bi', ipa: '[ˈsowbi]', sl: 'verbi, perfekti', huom: 'perusmuoto {saber}' },
    'souberam': { fi: 'saivat tietää', aa: 'sou-BE-rãu', ipa: '[sowˈbeɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {saber}' },
    'pus': { fi: 'panin', aa: 'PUS', ipa: '[pus]', sl: 'verbi, perfekti', huom: 'perusmuoto {pôr}' },
    'pôs': { fi: 'pani', aa: 'POIS', ipa: '[pojs]', sl: 'verbi, perfekti', huom: 'perusmuoto {pôr}' },
    'puseram': { fi: 'panivat', aa: 'pu-ZE-rãu', ipa: '[puˈzeɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {pôr}' },
    'levar': { fi: 'viedä; ottaa mukaan; kestää (aikaa)', aa: 'le-VAH', ipa: '[leˈvah]', sl: 'verbi, perusmuoto', huom: 'vastakohta {trazer}' },
    'levo': { fi: 'vien', aa: 'LE-vu', ipa: '[ˈlɛvu]', sl: 'verbi', huom: 'perusmuoto {levar}' },
    'leva': { fi: 'vie', aa: 'LE-va', ipa: '[ˈlɛvɐ]', sl: 'verbi', huom: 'perusmuoto {levar}' },
    'levamos': { fi: 'viemme', aa: 'le-VÃ-mus', ipa: '[leˈvɐ̃mus]', sl: 'verbi', huom: 'perusmuoto {levar}' },
    'levam': { fi: 'vievät, viette', aa: 'LE-vãu', ipa: '[ˈlɛvɐ̃w]', sl: 'verbi', huom: 'perusmuoto {levar}' },
    'trago': { fi: 'tuon', aa: 'TRA-gu', ipa: '[ˈtɾaɡu]', sl: 'verbi', huom: 'perusmuoto {trazer}' },
    'traz': { fi: 'tuo', aa: 'TRAS', ipa: '[tɾas]', sl: 'verbi', huom: 'perusmuoto {trazer}' },
    'trazemos': { fi: 'tuomme', aa: 'tra-ZẼ-mus', ipa: '[tɾaˈzẽmus]', sl: 'verbi', huom: 'perusmuoto {trazer}' },
    'trazem': { fi: 'tuovat', aa: 'TRA-zẽi', ipa: '[ˈtɾazẽj]', sl: 'verbi', huom: 'perusmuoto {trazer}' },
    'altura': { fi: 'pituus', aa: 'au-TU-ra', ipa: '[awˈtuɾɐ]', sl: 'substantiivi, feminiini' },
    'média': { fi: 'keskimääräinen (feminiini)', aa: 'ME-dja', ipa: '[ˈmɛdʒjɐ]', sl: 'adjektiivi, feminiini', huom: 'de altura média = keskipitkä' },
    'nova': { fi: 'uusi (feminiinisanan edellä)', aa: 'NO-va', ipa: '[ˈnɔvɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {novo}' },
    'castanho': { fi: 'ruskea', aa: 'kas-TÃ-nju', ipa: '[kasˈtɐ̃ɲu]', sl: 'adjektiivi', huom: 'silmille ja hiuksille' },
    'castanhos': { fi: 'ruskeat (monikko)', aa: 'kas-TÃ-njus', ipa: '[kasˈtɐ̃ɲus]', sl: 'adjektiivi, monikko', huom: 'yksikkö {castanho}' },
    'muitas': { fi: 'monet (feminiinin monikko)', aa: 'MŨI-tas', ipa: '[ˈmũjtɐs]', sl: 'pronomini, monikko', huom: 'muitas vezes = usein' },
    'alta': { fi: 'pitkä (nainen)', aa: 'AU-ta', ipa: '[ˈawtɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {alto}' },
    'verdes': { fi: 'vihreät', aa: 'VEH-dis', ipa: '[ˈvehdʒis]', sl: 'adjektiivi, monikko', huom: 'yksikkö {verde}' },
    'videochamada': { fi: 'videopuhelu', aa: 'vi-di-o-sha-MA-da', ipa: '[vidʒioʃaˈmadɐ]', sl: 'substantiivi, feminiini' },
    'liso': { fi: 'suora (hius)', aa: 'LI-zu', ipa: '[ˈlizu]', sl: 'adjektiivi' },
    'cacheado': { fi: 'kihara', aa: 'ka-she-A-du', ipa: '[kaʃeˈadu]', sl: 'adjektiivi' },
    'careca': { fi: 'kalju', aa: 'ka-RE-ka', ipa: '[kaˈɾɛkɐ]', sl: 'adjektiivi' },
    'ruivo': { fi: 'punatukkainen; (hiuksista) punainen', aa: 'HUI-vu', ipa: '[ˈhujvu]', sl: 'adjektiivi' },
    'bigode': { fi: 'viikset', aa: 'bi-GO-di', ipa: '[biˈɡɔdʒi]', sl: 'substantiivi, maskuliini' },
    'vila': { fi: 'kylä; asuinalue, kaupunginosa', aa: 'VI-la', ipa: '[ˈvilɐ]', sl: 'substantiivi, feminiini' },
    'aglomerado': { fi: 'taajama, asutuskeskittymä; favela (Belo Horizontessa)', aa: 'a-glo-me-RA-du', ipa: '[aɡlomeˈɾadu]', sl: 'substantiivi, maskuliini' }
    // SANAT>>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kuvailla ihmisen: <span class="pt">alto, baixo, magro, moreno, loiro, cabelo escuro, olhos azuis, barba</span>.</li>
  <li>Osaat kertoa, mitä tapahtui, epäsäännöllisellä perfektillä: <span class="pt">fui, fiz, tive, disse, vi, veio, trouxe</span>.</li>
  <li>Osaat ilmoittaa ongelmasta ja pyytää apua: <span class="pt">O que aconteceu? Perdi a carteira. Me roubaram! Socorro!</span></li>
</ul>
<p data-paikka="bh-bairro">Sunnuntaiaamu Belo Horizontessa. Juhlat ovat ohi, mutta Jay ei ole palannut. Ystävät ja perhe yrittävät kuvailla Jayn ja miehen, jonka kanssa hän lähti.</p>

<!-- O1 Dialogi 1 → T1 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Dialogi 1: Cadê o Jay?</h2>
  <p class="ohje">Kuuntele. Kuka näki Jayn viimeksi? Miten Jayta ja Marcusta kuvaillaan? Etsi epäsäännölliset perfektit: <span class="pt">vi, disse, foi, esteve, veio, trouxe</span>.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi 1">
    <p class="s" data-h="kertoja" data-fi="Sunnuntaiaamu. Jay ei palannut juhlista.">Domingo de manhã. O Jay não voltou da festa.</p>
    <p class="s" data-h="maia" data-fi="Voi ei, en ole löytänyt Jayta mistään!">Gente, eu não achei o Jay em lugar nenhum!</p>
    <p class="s" data-h="marta" data-fi="Milloin näit Jayn viimeksi, tyttäreni?">Quando você viu o Jay pela última vez, minha filha?</p>
    <p class="s" data-h="maia" data-fi="Näin hänet kolmelta yöllä. Hän sanoi: ”Menen hakemaan lisää tuoppeja.” Sitten hän lähti.">Eu vi o Jay às três da manhã. Ele disse: “Vou buscar mais chope.” Depois ele foi embora.</p>
    <p class="s" data-h="marina" data-fi="Minä näin hänet Marcuksen kanssa. He lähtivät yhdessä!">Eu vi o Jay com o Marcus. Os dois foram embora juntos!</p>
    <p class="s" data-h="murilo" data-fi="Yhdessä? Siitä on kaksikymmentä vuotta, kun viimeksi näin Marcuksen.">Juntos? Faz vinte anos que eu não vejo o Marcus.</p>
    <p class="s" data-h="walker" data-fi="Kuka tämä Marcus on? Oliko hän juhlissa?">Quem é esse Marcus? Ele esteve na festa?</p>
    <p class="s" data-h="mirela" data-fi="Oli kyllä. Hän tuli ilman kutsua.">Esteve, sim. Ele veio sem convite.</p>
    <p class="s" data-h="walker" data-fi="Soitetaanko poliisille?">Vamos ligar pra polícia?</p>
    <p class="s" data-h="marta" data-fi="Voi Jumalani! Lähetetään viesti naapuruston ryhmään.">Meu Deus! Vamos mandar uma mensagem pro grupo do bairro.</p>
    <p class="s" data-h="marina" data-fi="Minä kirjoitan. Maia, millainen Jay on?">Eu escrevo. Maia, como o Jay é?</p>
    <p class="s" data-h="maia" data-fi="Jay on pitkä ja laiha. Hänellä on lyhyet vaaleat hiukset, siniset silmät ja parta.">O Jay é alto e magro. Ele tem cabelo curto e loiro, olhos azuis e barba.</p>
    <p class="s" data-h="marina" data-fi="Mitä hänellä on yllään?">E o que ele veste?</p>
    <p class="s" data-h="maia" data-fi="Hänellä on sininen t-paita ja mustat housut.">Ele está de camiseta azul e calça preta.</p>
    <p class="s" data-h="marina" data-fi="Hyvä. Entä Marcus? Millainen hän on?">Ótimo. E o Marcus? Como ele é?</p>
    <p class="s" data-h="mirela" data-fi="Marcus on lyhyt ja käyttää isoja pyöreitä silmälaseja. Hänen tukkansa on tosi outo: sivuilta lyhyt ja päältä valtava töyhtö!">O Marcus é baixo e usa óculos redondos enormes. O cabelo dele é muito estranho: curto dos lados e um topete enorme em cima!</p>
    <p class="s" data-h="mateus" data-fi="Ja hänellä on tyhmä naama!">E ele tem cara de bobo!</p>
    <p class="s" data-h="murilo" data-fi="Mateus! Se ei ole kuvaus, se on mielipide.">Mateus! Isso não é uma descrição, é uma opinião.</p>
    <p class="s" data-h="kertoja" data-fi="Silloin Anderson tuli sisään kortteliin tarkoitettujen kirjeiden kanssa.">Nessa hora, o Anderson entrou com as cartas do bairro.</p>
    <p class="s" data-h="anderson" data-fi="Huomenta, kaikki! Toin kirjeet.">Bom dia, gente! Eu trouxe as cartas.</p>
    <p class="s" data-h="marta" data-fi="Kiitos, Anderson. Ei nyt, poikani. Jay on kadonnut.">Obrigada, Anderson. Agora não, meu filho. O Jay desapareceu.</p>
    <p class="s" data-h="anderson" data-fi="Isot silmälasit? Iso töyhtö? Minä tunnen tuon miehen!">Óculos grandes? Topete? Eu conheço esse homem!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="achei, polícia, alto, barba, magro, cabelo">
      <p>Maia: <span class="pt">Gente, eu não</span> <span class="aukko" data-oikea="achei"></span> <span class="pt">o Jay em lugar nenhum!</span></p>
      <p>Walker: <span class="pt">Vamos ligar pra</span> <span class="aukko" data-oikea="polícia"></span>?</p>
      <p>Maia: <span class="pt">O Jay é</span> <span class="aukko" data-oikea="alto"></span> <span class="pt">e magro.</span></p>
      <p>Maia: <span class="pt">Ele tem cabelo curto e loiro, olhos azuis e</span> <span class="aukko" data-oikea="barba"></span>.</p>
    </div>
  </div>
</section>

<!-- O2 Epäsäännöllinen perfekti → T2 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Epäsäännöllinen perfekti: fui, fiz, tive, disse, vi, trouxe</h2>
  <p>Jakson 16 perfekti oli säännöllinen. Yleisimmillä verbeillä perfekti on epäsäännöllinen, ja muodot opitaan taulukosta. <span class="pt">Ser</span> ja <span class="pt">ir</span> ovat perfektissä samat: <span class="pt">fui</span> (olin; menin), <span class="pt">foi</span>. Eu-muoto ja hän-muoto eroavat usein yhdellä vokaalilla (<span class="pt">fiz – fez</span>, <span class="pt">tive – teve</span>), ja vocês- ja eles-muoto päättyy aina -ram (<span class="pt">foram</span>, <span class="pt">fizeram</span>).</p>
  <p>Espanjan muodot ovat lähes samat (<span class="es-sana" lang="es">fui, hice, tuve, dije, vine</span>), mutta portugalin hän-muoto päättyy usein -e: <span class="pt">teve</span>, <span class="pt">disse</span>, <span class="pt">trouxe</span>.</p>
  <table class="taivutus">
    <tr><th>perusmuoto</th><th>eu</th><th>você, ele, a gente</th><th>vocês, eles</th></tr>
    <tr><td><span class="pt">ser</span> / <span class="pt">ir</span></td><td><span class="pt">fui</span></td><td><span class="pt">foi</span></td><td><span class="pt">foram</span></td></tr>
    <tr><td><span class="pt">fazer</span></td><td><span class="pt">fiz</span></td><td><span class="pt">fez</span></td><td><span class="pt">fizeram</span></td></tr>
    <tr><td><span class="pt">ter</span></td><td><span class="pt">tive</span></td><td><span class="pt">teve</span></td><td><span class="pt">tiveram</span></td></tr>
    <tr><td><span class="pt">estar</span></td><td><span class="pt">estive</span></td><td><span class="pt">esteve</span></td><td><span class="pt">estiveram</span></td></tr>
    <tr><td><span class="pt">dizer</span></td><td><span class="pt">disse</span></td><td><span class="pt">disse</span></td><td><span class="pt">disseram</span></td></tr>
    <tr><td><span class="pt">ver</span></td><td><span class="pt">vi</span></td><td><span class="pt">viu</span></td><td><span class="pt">viram</span></td></tr>
    <tr><td><span class="pt">vir</span></td><td><span class="pt">vim</span></td><td><span class="pt">veio</span></td><td><span class="pt">vieram</span></td></tr>
    <tr><td><span class="pt">trazer</span></td><td><span class="pt">trouxe</span></td><td><span class="pt">trouxe</span></td><td><span class="pt">trouxeram</span></td></tr>
    <tr><td><span class="pt">dar</span></td><td><span class="pt">dei</span></td><td><span class="pt">deu</span></td><td><span class="pt">deram</span></td></tr>
    <tr><td><span class="pt">poder</span></td><td><span class="pt">pude</span></td><td><span class="pt">pôde</span></td><td><span class="pt">puderam</span></td></tr>
    <tr><td><span class="pt">querer</span> (vain tiedoksi)</td><td><span class="pt">quis</span></td><td><span class="pt">quis</span></td><td><span class="pt">quiseram</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-sanakuva="juhla" data-fi="Menin juhliin.">Eu fui à festa.</li>
    <li class="s" data-fi="Mitä sinä teit?">O que você fez?</li>
    <li class="s" data-sanakuva="nahda" data-fi="Näin Jayn kolmelta.">Eu vi o Jay às três.</li>
    <li class="s" data-fi="Miksi et tullut?">Por que você não veio?</li>
    <li class="s" data-sanakuva="lahja" data-fi="Maia antoi Jaylle lahjan.">A Maia deu um presente pro Jay.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Epäsäännöllinen perfekti</h3>
    <p class="ohje">Kirjoita verbi perfeito-muodossa (söin, tanssin). Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Ontem eu</span> <span class="aukko" data-oikea="fui"></span> <span class="pt">à festa.</span> (ir)</p>
      <p><span class="pt">O que o Jay</span> <span class="aukko" data-oikea="fez"></span>? (fazer)</p>
      <p><span class="pt">A Marina</span> <span class="aukko" data-oikea="viu"></span> <span class="pt">o Jay com o Marcus.</span> (ver)</p>
      <p><span class="pt">O Marcus</span> <span class="aukko" data-oikea="veio"></span> <span class="pt">sem convite.</span> (vir)</p>
    </div>
  </div>
</section>

<!-- O3 Mitä tapahtui? acontecer, sumir, perder, achar, roubar; ir embora; socorro → T3 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Mitä tapahtui? acontecer, sumir, perder, achar, roubar</h2>
  <p>Hätätilanteen ensimmäinen kysymys on <span class="pt">O que aconteceu?</span> (Mitä tapahtui?). Jakson sanat:</p>
  <ul>
    <li><span class="pt">acontecer</span> = tapahtua</li>
    <li><span class="pt">sumir</span> = kadota (puhekieltä): <span class="pt">sumiu</span>. Marta käytti kirjakielen sanaa <span class="pt">desapareceu</span>.</li>
    <li><span class="pt">perder</span> = hukata; myöhästyä (bussista)</li>
    <li><span class="pt">achar</span> = löytää; luulla: <span class="pt">Acho que sim</span> (luulen niin)</li>
    <li><span class="pt">roubar</span> = varastaa: <span class="pt">Me roubaram!</span> (Minulta varastettiin!)</li>
    <li><span class="pt">ir embora</span> = lähteä pois: <span class="pt">Ele foi embora</span></li>
    <li><span class="pt">Socorro!</span> = apua! Poliisin hätänumero on 190.</li>
  </ul>
  <p>Espanjan <span class="es-sana" lang="es">¿qué pasó?</span> on <span class="pt">O que aconteceu?</span>, <span class="es-sana" lang="es">robar</span> on <span class="pt">roubar</span>, ja espanjan <span class="es-sana" lang="es">encontrar</span> on puheessa usein <span class="pt">achar</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="No, Jay on kadonnut!">Uai, o Jay sumiu!</li>
    <li class="s" data-fi="Mitä tapahtui?">O que aconteceu?</li>
    <li class="s" data-fi="Myöhästyin bussista!">Perdi o ônibus!</li>
    <li class="s" data-fi="Löysin auton avaimen keittiöstä!">Achei a chave do carro na cozinha!</li>
    <li class="s" data-fi="Minulta varastettiin! Soita poliisille!">Me roubaram! Liga pra polícia!</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Mitä tapahtui?</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje. Viimeiseen kohtaan kirjoita, mitä sanot.</p>
    <div class="aukot">
      <p>(tapahtui) <span class="pt">O que</span> <span class="aukko" data-oikea="aconteceu"></span><span class="pt">? Você tá bem?</span></p>
      <p>(katosi; puhekieltä, ei <span class="pt">desapareceu</span>) <span class="pt">O meu celular</span> <span class="aukko" data-oikea="sumiu" data-lahes="desapareceu" data-kohde="sumiu"></span>!</p>
      <p>(hukata; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="perdi"></span> <span class="pt">a carteira no mercado.</span> (perder)</p>
      <p>Joku varasti kännykkäsi. Kerro poliisille: <span class="aukko" data-oikea="Me roubaram!|Me roubaram o celular!|Me roubaram o meu celular!|Me roubaram meu celular!|Roubaram o meu celular!|Roubaram meu celular!|Roubaram o celular!|Eles me roubaram!|Eles roubaram o meu celular!|Eles roubaram meu celular!|Eles roubaram o celular!|Alguém roubou o meu celular!|Alguém roubou meu celular!|Alguém roubou o celular!"></span></p>
    </div>
  </div>
</section>

<!-- O4 Dialogi 2 → T4 -->
<section class="osio" data-paikka="favela">
  <h2>Dialogi 2: Enquanto isso, no morro</h2>
  <p class="ohje">Samaan aikaan Jay herää Marcuksen talossa. Hän tekee kaksi espanjan virhettä: <span class="pt">esquisito</span> ja <span class="pt">largo</span>. Kuuntele, miten Marcus korjaa ne. Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi 2">
    <p class="s" data-h="kertoja" data-fi="Samaan aikaan pienessä huoneessa, Morro do Cascalho -mäen laella…">Enquanto isso, num quarto pequeno, no alto do Morro do Cascalho…</p>
    <p class="s" data-h="jay" data-fi="Voi, päätäni… Missä minä olen?">Ai, minha cabeça… Onde eu estou?</p>
    <p class="s" data-h="marcus" data-fi="Huomenta, gringo. Olet minun kodissani, Morro do Cascalholla.">Bom dia, gringo. Você está na minha casa, no Morro do Cascalho.</p>
    <p class="s" data-h="jay" data-fi="Kuka sinä olet? Mitä minä tein? Miksi minä olen täällä?">Quem é você? O que eu fiz? Por que eu estou aqui?</p>
    <p class="s" data-h="marcus" data-fi="Minä olen Marcus. Eilen illalla sinä sanoit kamalan asian minun tukastani.">Eu sou o Marcus. Ontem à noite você disse uma coisa terrível sobre o meu cabelo.</p>
    <p class="s" data-h="jay" data-fi="Minä? Minä sanoin vain: ”Mikä outo tukka!” Se oli kehu! Espanjassa…">Eu? Eu só disse: “Que cabelo esquisito!” Foi um elogio! Em espanhol…</p>
    <p class="s" data-h="marcus" data-fi="Kehu?! Esquisito on ruma ja outo, gringo!">Um elogio?! Esquisito é feio e estranho, gringo!</p>
    <p class="s" data-h="jay" data-fi="Voi… anteeksi. Tukkasi on tosi kaunis ja tosi leveä!">Ah… desculpa. O seu cabelo é muito bonito e muito largo!</p>
    <p class="s" data-h="marcus" data-fi="Leveä?! Töyhtö on pitkä, ei leveä! Largo on toinen asia.">Largo?! O topete é comprido, não é largo! Largo é outra coisa.</p>
    <p class="s" data-h="jay" data-fi="Selvä, selvä… Comprido. Miten minä tulin tänne?">Tá, tá… Comprido. Como eu vim parar aqui?</p>
    <p class="s" data-h="marcus" data-fi="Mieheni veivät sinut juhlista autooni ja toivat sinut tänne. Nukuit koko ajan!">Meus homens levaram você da festa pro meu carro e trouxeram você pra cá. Você dormiu o tempo todo!</p>
    <p class="s" data-h="jay" data-fi="Mitä sinä haluat? Minulla ei ole rahaa. Jätin lompakon kotiin.">O que você quer? Eu não tenho dinheiro. Eu deixei a carteira em casa.</p>
    <p class="s" data-h="marcus" data-fi="En halua rahaa. Haluan kunnioitusta! Ja minulla on iso mikroaaltouuni.">Eu não quero dinheiro. Eu quero respeito! E eu tenho um micro-ondas grande.</p>
    <p class="s" data-h="jay" data-fi="Mikroaaltouuni? Minä en ole ruokaa! Minä olen geologi!">Micro-ondas? Eu não sou comida! Eu sou geólogo!</p>
    <p class="s" data-h="kertoja" data-fi="Jay katsoi ikkunasta. Alhaalla kaupunki on pieni ja kaunis.">Pela janela, o Jay viu a cidade lá embaixo. Ela é pequena e bonita.</p>
    <p class="s" data-h="jay" data-fi="Apua! Auttakaa joku! Minä olen täällä!">Socorro! Alguém me ajuda! Eu tô aqui!</p>
    <p class="s" data-h="jay" data-fi="Maia, missä sinä olet?">Maia, onde você está?</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Jay Marcuksen talossa</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="gringo, carteira, socorro, magro, cabelo">
      <p><span class="pt">Pro Marcus, o Jay é só um</span> <span class="aukko" data-oikea="gringo"></span>.</p>
      <p><span class="pt">O Jay não tem dinheiro: a</span> <span class="aukko" data-oikea="carteira"></span> <span class="pt">dele tá em casa.</span></p>
      <p><span class="pt">Na janela, o Jay diz:</span> <span class="aukko" data-oikea="Socorro"></span><span class="pt">! Eu tô aqui!</span></p>
    </div>
  </div>
</section>

<!-- O5 Levar ja trazer → T5 -->
<section class="osio" data-paikka="favela">
  <h2>Levar ja trazer: viedä ja tuoda</h2>
  <p><span class="pt">Levar</span> on viedä (poispäin puhujasta) ja <span class="pt">trazer</span> tuoda (puhujaa kohti), kuten suomessa. <span class="pt">Levar</span> taipuu perfektissä säännöllisesti, <span class="pt">trazer</span> epäsäännöllisesti. Dialogissa Marcuksen miehet veivät Jayn juhlista autoon (<span class="pt">levaram</span>) ja toivat hänet tänne (<span class="pt">trouxeram</span>).</p>
  <p>Espanjan <span class="es-sana" lang="es">llevar</span> ja <span class="es-sana" lang="es">traer</span> toimivat samoin; espanjan <span class="es-sana" lang="es">traje</span> on portugaliksi <span class="pt">trouxe</span>.</p>
  <table class="taivutus">
    <tr><th>perusmuoto</th><th>eu</th><th>você, ele, a gente</th><th>vocês, eles</th></tr>
    <tr><td><span class="pt">levar</span></td><td><span class="pt">levei</span></td><td><span class="pt">levou</span></td><td><span class="pt">levaram</span></td></tr>
    <tr><td><span class="pt">trazer</span></td><td><span class="pt">trouxe</span></td><td><span class="pt">trouxe</span></td><td><span class="pt">trouxeram</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Anderson toi kirjeet.">O Anderson trouxe as cartas.</li>
    <li class="s" data-fi="Miehet veivät Jayn mäelle.">Os homens levaram o Jay pro morro.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause. Viedä = <span class="pt">levar</span>, tuoda = <span class="pt">trazer</span>.</p>
    <div class="kaanna" data-oikea="O que aconteceu? Quem levou o Jay?|Quem levou o Jay? O que aconteceu?|O que aconteceu? Quem levou ele?|Quem levou ele? O que aconteceu?|O que aconteceu? Quem levou o Jay embora?|O que que aconteceu? Quem levou o Jay?|O que que aconteceu? Quem levou ele?"><p class="fi">Mitä tapahtui? Kuka vei Jayn?</p><p class="s" data-fi="Mitä tapahtui? Kuka vei Jayn?">O que aconteceu? Quem levou o Jay?</p></div>
    <div class="kaanna" data-oikea="Eu trouxe um café pra Maia.|Trouxe um café pra Maia.|Eu trouxe café pra Maia.|Trouxe café pra Maia.|Eu trouxe um café para a Maia.|Trouxe um café para a Maia.|Eu trouxe café para a Maia.|Trouxe café para a Maia.|Eu trouxe um café pra ela.|Trouxe um café pra ela.|Eu trouxe café pra ela.|Trouxe café pra ela.|Eu trouxe um café para ela.|Trouxe um café para ela.|Eu trouxe o café pra Maia.|Trouxe o café pra Maia.|Eu trouxe o café para a Maia.|Trouxe o café para a Maia.|Eu trouxe o café pra ela.|Trouxe o café pra ela.|Eu trouxe o café para ela.|Trouxe o café para ela.|Eu trouxe um cafezinho pra Maia.|Trouxe um cafezinho pra Maia.|Eu trouxe um cafezinho para a Maia.|Trouxe um cafezinho para a Maia."><p class="fi">Toin Maialle kahvin.</p><p class="s" data-fi="Toin Maialle kahvin.">Eu trouxe um café pra Maia.</p></div>
    <div class="kaanna" data-oikea="Eles levaram o Jay pro carro.|Levaram o Jay pro carro.|Eles levaram ele pro carro.|Levaram ele pro carro.|Eles levaram o Jay para o carro.|Levaram o Jay para o carro.|Eles levaram ele para o carro.|Levaram ele para o carro.|Eles levaram o Jay ao carro.|Levaram o Jay ao carro.|Eles levaram ele ao carro.|Levaram ele ao carro."><p class="fi">He veivät Jayn autoon.</p><p class="s" data-fi="He veivät Jayn autoon.">Eles levaram o Jay pro carro.</p></div>
  </div>
</section>

<!-- O6 Ihmisen kuvailu → T6 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Ihmisen kuvailu: alto, baixo, moreno, loiro, cabelo, olhos</h2>
  <p>Ihmistä kuvataan verbeillä <span class="pt">ser</span> (pituus, vartalo) ja <span class="pt">ter</span> (hiukset, silmät, parta). <span class="pt">Alto</span> on pitkä ja <span class="pt">baixo</span> lyhyt. Adjektiivi taipuu: <span class="pt">alto – alta</span>, <span class="pt">loiro – loira</span>, <span class="pt">moreno – morena</span> (tummahiuksinen, myös ruskettunut). Hiukset ovat yksikössä: <span class="pt">o cabelo escuro</span> (tumma tukka); <span class="pt">escuro</span> on myös pimeä. Tukka voi olla <span class="pt">curto</span> (lyhyt) tai <span class="pt">comprido</span> (pitkä). Silmä on <span class="pt">o olho</span>, silmät <span class="pt">os olhos</span>. Puheessa mies on usein <span class="pt">o cara</span> (tyyppi, jätkä): <span class="pt">um cara alto</span> (pitkä tyyppi). <span class="pt">Gringo</span> on ulkomaalainen; Belo Horizontessa se tarkoittaa yleensä sinua, eikä se ole loukkaus. Valokuva on <span class="pt">uma foto</span>.</p>
  <p>Espanjan <span class="es-sana" lang="es">moreno</span> on sama, <span class="es-sana" lang="es">rubio</span> on <span class="pt">loiro</span>, <span class="es-sana" lang="es">delgado</span> <span class="pt">magro</span> ja <span class="es-sana" lang="es">pelo</span> <span class="pt">cabelo</span>. Varo ansaa: espanjan <span class="es-sana" lang="es">largo</span> on pitkä, mutta portugalin <span class="pt">largo</span> on leveä (jakso 12); pitkä ihminen on <span class="pt">alto</span>.</p>
  <p><span class="ryhma" data-hahmot="jay,marcus"></span></p>
  <ul class="esim">
    <li class="s" data-sanakuva="laiha" data-fi="Jay on pitkä ja laiha.">O Jay é alto e magro.</li>
    <li class="s" data-fi="Hänellä on parta ja siniset silmät.">Ele tem barba e olhos azuis.</li>
    <li class="s" data-sanakuva="tukka" data-fi="Hän on tummahiuksinen: hänellä on tumma tukka.">Ela é morena, de cabelo escuro.</li>
    <li class="s" data-sanakuva="ilta" data-fi="On jo pimeää.">Já tá escuro.</li>
    <li class="s" data-fi="Tämä kuva on Jaysta.">Essa foto é do Jay.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Kuvaile</h3>
    <p class="ohje">Kirjoita puuttuva sana tai koko lause. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(tumma tukka; ei <span class="pt">preto</span>) <span class="pt">A Maia tem</span> <span class="aukko" data-oikea="cabelo escuro|o cabelo escuro" data-lahes="cabelo preto|o cabelo preto" data-kohde="escuro"></span>.</p>
      <p>(tummahiuksinen; mies) <span class="pt">O meu irmão é</span> <span class="aukko" data-oikea="moreno"></span>.</p>
      <p>Kuvaile Jay tässä järjestyksessä: pitkä, laiha, vaalea. <span class="aukko" data-oikea="O Jay é alto, magro e loiro.|Ele é alto, magro e loiro.|É alto, magro e loiro.|O Jay é alto, magro e louro.|Ele é alto, magro e louro.|É alto, magro e louro."></span></p>
      <p>Kysy Marinalta, onko hänellä kuva Jaysta. <span class="aukko" data-oikea="Tem uma foto do Jay?|Tem foto do Jay?|Você tem uma foto do Jay?|Você tem foto do Jay?|Cê tem uma foto do Jay?|Cê tem foto do Jay?|Ocê tem uma foto do Jay?|Ocê tem foto do Jay?|Tem uma foto dele?|Tem foto dele?|Você tem uma foto dele?|Você tem foto dele?|Cê tem uma foto dele?|Cê tem foto dele?|Ocê tem uma foto dele?|Ocê tem foto dele?|Tem alguma foto do Jay?|Tem alguma foto dele?|Você tem alguma foto do Jay?|Você tem alguma foto dele?"></span></p>
    </div>
  </div>
</section>

<!-- O7 Oikea asiakirja (G8): Marinan viesti naapuruston ryhmään; alguém, ninguém → T7 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Marinan viesti naapuruston ryhmään</h2>
  <p class="ohje">Marina kirjoittaa naapuruston WhatsApp-ryhmään, kuten dialogissa lupasi. Napauta viestiä: kuulet sen ja näet suomennoksen.</p>
  <div class="chat" data-otsikko="Grupo do bairro" data-paiva="domingo de manhã">
    <p data-h="marina" data-fi="Hei kaikki, Jay on kadonnut!">Gente, o Jay sumiu!</p>
    <p data-h="marina" data-fi="Hän on ulkomaalainen, suomalainen: pitkä, laiha ja vaalea, ja hänellä on parta ja siniset silmät.">Ele é gringo, finlandês: alto, magro e loiro, com barba e olhos azuis.</p>
    <p data-h="marina" data-fi="Hänellä on yllään sininen t-paita ja mustat housut.">Ele tá de camiseta azul e calça preta.</p>
    <p data-h="marina" data-fi="Hän lähti juhlista kolmen jälkeen yöllä erään lyhyen tyypin kanssa.">Ele foi embora da festa depois das três da manhã com um cara baixo.</p>
    <p data-h="marina" data-fi="Näkikö joku Jayn? Soittakaa minulle!">Alguém viu o Jay? Me liga!</p>
  </div>
  <p>Ryhmässä kysytään <span class="pt">Alguém viu o Jay?</span> (Näkikö joku Jayn?). <span class="pt">Alguém</span> on joku ja <span class="pt">ninguém</span> ei kukaan: <span class="pt">Ninguém viu</span> (Kukaan ei nähnyt). Kun kielto on verbin edessä, <span class="pt">ninguém</span> tulee perään: <span class="pt">Não vi ninguém</span> (En nähnyt ketään).</p>
  <p>Espanjan <span class="es-sana" lang="es">alguien</span> on <span class="pt">alguém</span> ja <span class="es-sana" lang="es">nadie</span> <span class="pt">ninguém</span>.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Viesti ja ryhmä</h3>
    <p class="ohje">Kaksi ensimmäistä kohtaa ovat viestistä. Suluissa on vihje. Kahteen viimeiseen kirjoita, mitä sanot.</p>
    <div class="aukot">
      <p>(lyhyt jätkä; kaksi sanaa) <span class="pt">O Jay saiu da festa com um</span> <span class="aukko" data-oikea="cara baixo" data-lahes="homem baixo" data-kohde="cara"></span>.</p>
      <p>(lähti pois; <span class="pt">ir embora</span>) <span class="pt">O Jay</span> <span class="aukko" data-oikea="foi embora" data-lahes="saiu" data-kohde="foi embora"></span> <span class="pt">da festa depois das três da manhã.</span></p>
      <p>Kysy ryhmältä: näkikö joku Jayn? <span class="aukko" data-oikea="Alguém viu o Jay?|Alguém viu ele?|Gente, alguém viu o Jay?|Gente, alguém viu ele?|Alguém viu o Jay, gente?|Alguém aí viu o Jay?|Alguém aí viu ele?|Gente, alguém aí viu o Jay?" data-lahes="Vocês viram o Jay?|Vocês viram ele?|Gente, vocês viram o Jay?|Gente, vocês viram ele?|Vocês viram o Jay, gente?|Viram o Jay?|Viram ele?" data-kohde="alguém"></span></p>
      <p>Ystäväsi kysyy: <span class="pt">Alguém viu a minha chave?</span> Vastaa, ettei kukaan nähnyt. <span class="aukko" data-oikea="Ninguém viu.|Não, ninguém viu.|Ninguém.|Ninguém viu a sua chave.|Ninguém viu sua chave.|Ninguém viu a chave.|Ninguém viu ela.|Ninguém aqui viu.|Aqui ninguém viu.|Não, ninguém viu a chave.|Não, ninguém viu a sua chave.|Não, ninguém viu sua chave."></span></p>
    </div>
  </div>
</section>

<!-- O8 Ääntäminen: painolliset e ja o → T8 (sanelu) -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Ääntäminen: painolliset e ja o</h2>
  <p>Painollinen e ja o voivat olla avoimia (suu auki) tai suljettuja. Aksentti kertoo laadun: é ja ó ovat avoimia (<span class="pt">café</span>, <span class="pt">avó</span>), ê ja ô suljettuja (<span class="pt">você</span>, <span class="pt">avô</span>). Avoin é on lähellä suomen ä:tä. Suljettu ê ja ô ovat kuin suomen e ja o, mutta suu on hieman pienemmällä raolla. Ilman aksenttia laatu opitaan korvalla: <span class="pt">olho</span> (suljettu o), mutta <span class="pt">olhos</span> (avoin o). Perfektin <span class="pt">pôde</span> (pystyi) ja preesensin <span class="pt">pode</span> (voi) eroavat juuri tästä. Espanjan e ja o ovat aina samanlaisia, joten tämä ero on uusi.</p>
  <ul class="esim">
    <li class="s">café</li>
    <li class="s">você</li>
    <li class="s">avó</li>
    <li class="s">avô</li>
    <li class="s">pode</li>
    <li class="s">pôde</li>
    <li class="s">olho</li>
    <li class="s">olhos</li>
  </ul>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>8. Sanelu</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause. Kuuntele, onko o avoin vai suljettu.</p>
    <div class="sanelu" data-puhu="O Jay tem olhos azuis e barba."></div>
    <div class="sanelu" data-puhu="Ele não pôde ir embora."></div>
  </div>
</section>

<!-- O9 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen. Avaa malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Como o Jay é?</span></summary>
      <p class="s" data-fi="Jay on pitkä ja laiha. Hänellä on vaaleat hiukset ja parta.">O Jay é alto e magro. Ele tem cabelo loiro e barba.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que aconteceu com o Jay?</span></summary>
      <p class="s" data-fi="Hän katosi. Hän lähti juhlista Marcuksen kanssa.">Ele sumiu. Ele foi embora da festa com o Marcus.</p>
    </details>
  </div>
</section>

<!-- O10 Kulttuuri (kaksi virkettä; pitkä teksti Treinossa) ja loppu -->
<aside class="kulttuuri" data-paikka="favela">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Favelat eli aglomerados</h3>
  <figure class="kuva" data-kuva="favela"></figure>
  <p>Belo Horizontessa favelaa sanotaan usein sanoilla <span class="pt">vila</span> tai <span class="pt">aglomerado</span>: se on tiiviisti rakennettu, usein rinteelle ilman kaupungin suunnitelmaa syntynyt asuinalue, jonka asukkaista suurin osa on tavallisia työssäkäyviä ihmisiä. Tarinan <span class="pt">Morro do Cascalho</span> on keksitty paikka (<span class="pt">cascalho</span> = sora), ja Marcus on koominen konna, mutta mäen muut asukkaat ovat tavallisia ihmisiä.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="bh-bairro">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l17">
      <li>Osaan epäsäännöllisen perfektin: <span class="pt">fui, fiz, tive, disse, vi, veio, trouxe</span>.</li>
      <li>Osaan erottaa toisistaan <span class="pt">levar</span> (viedä) ja <span class="pt">trazer</span> (tuoda).</li>
      <li>Osaan kuvailla ihmisen: pituus, hiukset, silmät ja parta.</li>
      <li>Osaan kertoa, mitä tapahtui, ja pyytää apua: <span class="pt">Me roubaram! Socorro!</span></li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l17-treino, G7): 30 kohdetta jakson sanoista (epäsäännöllinen perfekti 6, kuvailu ja sanapankki 6,
     mitä tapahtui 6, ihmiset ja tilanteet 6, käännös 6) + kertaus 10 (l16 6, l14 3, l10 1) = 40. Kaikki kirjoitetaan.
     Tottakain arvio l17: Tr10 eri lause kuin T6.2 (nainen, morena), Tr24:n vihje ”ir …”, Tr14:n vihje (ei desapareceu).
     Ei arvioitu: retrato falado (alussa, Mirelan äänitteet ennallaan), teemasanasto, kotitehtävä ja kulttuuri (lopussa). */
  treino: `
<p class="ohje">Alussa rakennat Marcuksen kasvokuvan Mirelan kuvauksen mukaan. Lopussa kerrataan jaksojen 16, 14 ja 10 sanoja, ja sivun lopussa ovat teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio" data-paikka="bh-bairro">
  <h2>Retrato falado: miltä Marcus näyttää?</h2>
  <p class="ohje">Mirela muistaa miehen, jonka kanssa Jay lähti. Kuuntele Mirelan kuvaus (▶) ja rakenna kasvokuva: valitse tukka, hiusten väri, lasit ja viikset. Jokainen valinta sanotaan ääneen. Paina lopuksi ”Tarkista”.</p>
  <div class="retrato" data-h="mirela" data-pohja="iho:#d9a982;paita:#6b2fa0;tausta:#efd9f7;ilme:virne"
       data-kuvaus="O Marcus é baixo. Ele tem um topete enorme e loiro. Ele usa óculos redondos enormes e tem bigode."
       data-oikea="tukka:topete;hiukset:loiro;lasit:isot-lasit;viikset:viikset">
    <p data-osa="tukka" data-arvo="lyhyt" data-nappi="curto">Ele tem cabelo curto.</p>
    <p data-osa="tukka" data-arvo="pitka" data-nappi="comprido">Ele tem cabelo comprido.</p>
    <p data-osa="tukka" data-arvo="topete" data-nappi="topete">Ele tem um topete enorme.</p>
    <p data-osa="tukka" data-arvo="kalju" data-nappi="careca">Ele é careca.</p>
    <p data-osa="hiukset" data-arvo="preto" data-vari="#1c120d" data-nappi="preto">O cabelo dele é preto.</p>
    <p data-osa="hiukset" data-arvo="castanho" data-vari="#6b3e1f" data-nappi="castanho">O cabelo dele é castanho.</p>
    <p data-osa="hiukset" data-arvo="loiro" data-vari="#e8c547" data-nappi="loiro">O cabelo dele é loiro.</p>
    <p data-osa="hiukset" data-arvo="ruivo" data-vari="#b5541c" data-nappi="ruivo">O cabelo dele é ruivo.</p>
    <p data-osa="lasit" data-arvo="ei" data-nappi="sem óculos">Ele não usa óculos.</p>
    <p data-osa="lasit" data-arvo="lasit" data-nappi="óculos">Ele usa óculos.</p>
    <p data-osa="lasit" data-arvo="tummat-lasit" data-nappi="óculos escuros">Ele usa óculos escuros.</p>
    <p data-osa="lasit" data-arvo="isot-lasit" data-nappi="óculos redondos">Ele usa óculos redondos enormes.</p>
    <p data-osa="viikset" data-arvo="ei" data-nappi="sem bigode">Ele não tem bigode.</p>
    <p data-osa="viikset" data-arvo="viikset" data-nappi="com bigode">Ele tem bigode.</p>
  </div>
</section>

<section class="osio" data-paikka="bh-bairro">
  <h2>Jakso 17: perfekti, kuvailu ja ongelmat</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Epäsäännöllinen perfekti</h3>
    <p class="ohje">Kirjoita verbi perfeito-muodossa (söin, tanssin). Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="estive"></span> <span class="pt">na festa até as três.</span> (estar)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="fiz"></span> <span class="pt">o jantar ontem.</span> (fazer)</p>
      <p><span class="pt">O Jay</span> <span class="aukko" data-oikea="disse"></span><span class="pt">: “Que cabelo esquisito!”</span> (dizer)</p>
      <p><span class="pt">O Anderson</span> <span class="aukko" data-oikea="trouxe"></span> <span class="pt">as cartas.</span> (trazer)</p>
      <p><span class="pt">Eu não</span> <span class="aukko" data-oikea="vi"></span> <span class="pt">ninguém.</span> (ver)</p>
      <p><span class="pt">Ontem eu</span> <span class="aukko" data-oikea="tive"></span> <span class="pt">muita fome.</span> (ter)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Kuvaile</h3>
    <p class="ohje">Kirjoita sana sanapankista oikeassa muodossa. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="alto, baixo, magro, loiro, moreno, barba, olhos, gringo">
      <p>(lyhyt) <span class="pt">O Marcus é</span> <span class="aukko" data-oikea="baixo"></span>.</p>
      <p>(laiha) <span class="pt">O Jay é alto e</span> <span class="aukko" data-oikea="magro"></span>.</p>
      <p>(vaalea; nainen; taivuta) <span class="pt">Ela é</span> <span class="aukko" data-oikea="loira|loura"></span> <span class="pt">e tem olhos azuis.</span></p>
      <p>(tummahiuksinen; nainen; taivuta) <span class="pt">A minha amiga é</span> <span class="aukko" data-oikea="morena"></span>.</p>
      <p>(parta) <span class="pt">Você tem</span> <span class="aukko" data-oikea="barba"></span>?</p>
      <p>(silmät) <span class="pt">Ele tem</span> <span class="aukko" data-oikea="olhos"></span> <span class="pt">azuis.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Mitä tapahtui?</h3>
    <p class="ohje">Kirjoita puuttuva sana oikeassa muodossa. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(tapahtui) <span class="pt">Gente, o que</span> <span class="aukko" data-oikea="aconteceu"></span> <span class="pt">aqui?</span></p>
      <p>(katosi; puhekieltä, ei <span class="pt">desapareceu</span>) <span class="pt">A minha carteira</span> <span class="aukko" data-oikea="sumiu" data-lahes="desapareceu" data-kohde="sumiu"></span>!</p>
      <p>(myöhästyä; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="perdi"></span> <span class="pt">o ônibus!</span> (perder)</p>
      <p>(löysin) <span class="aukko" data-oikea="Achei" data-lahes="Encontrei" data-kohde="achei"></span> <span class="pt">o celular! Tá aqui na mesa.</span></p>
      <p>(varastivat) <span class="aukko" data-oikea="Roubaram|Me roubaram|Eles roubaram"></span> <span class="pt">o meu celular no ônibus!</span> (roubar)</p>
      <p>(apua!) <span class="aukko" data-oikea="Socorro"></span><span class="pt">! Liga pra polícia!</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Ihmiset ja tilanteet</h3>
    <p class="ohje">Kirjoita sana tai ilmaus. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(joku) <span class="aukko" data-oikea="Alguém"></span> <span class="pt">fala inglês aqui?</span></p>
      <p>(ei kukaan) <span class="aukko" data-oikea="Ninguém"></span> <span class="pt">viu a minha carteira.</span></p>
      <p>(jätkä) <span class="pt">Quem é aquele</span> <span class="aukko" data-oikea="cara" data-lahes="homem" data-kohde="cara"></span> <span class="pt">de barba?</span></p>
      <p>(ulkomaalainen) <span class="pt">Bom dia,</span> <span class="aukko" data-oikea="gringo"></span><span class="pt">! Você é de onde?</span></p>
      <p>(pimeä) <span class="pt">Já tá</span> <span class="aukko" data-oikea="escuro"></span><span class="pt">. Bora pra casa.</span></p>
      <p>(lähteä pois; <span class="pt">ir …</span>; perusmuoto) <span class="pt">Tô cansado. Quero</span> <span class="aukko" data-oikea="ir embora" data-lahes="sair|ir pra casa|ir para casa" data-kohde="ir embora"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause jakson sanoin.</p>
    <div class="kaanna" data-oikea="Perdi a carteira.|Perdi a minha carteira.|Perdi minha carteira.|Eu perdi a carteira.|Eu perdi a minha carteira.|Eu perdi minha carteira."><p class="fi">Hukkasin lompakkoni.</p><p class="s" data-fi="Hukkasin lompakkoni.">Perdi a carteira.</p></div>
    <div class="kaanna" data-oikea="Liga pra polícia!|Ligue pra polícia!|Liga para a polícia!|Ligue para a polícia!|Chama a polícia!|Chame a polícia!"><p class="fi">Soita poliisille!</p><p class="s" data-fi="Soita poliisille!">Liga pra polícia!</p></div>
    <div class="kaanna" data-oikea="Tem uma foto dele?|Tem foto dele?|Você tem uma foto dele?|Você tem foto dele?|Cê tem uma foto dele?|Cê tem foto dele?|Ocê tem uma foto dele?|Ocê tem foto dele?|Tem uma foto dela?|Tem foto dela?|Você tem uma foto dela?|Você tem foto dela?|Cê tem uma foto dela?|Cê tem foto dela?|Ocê tem uma foto dela?|Ocê tem foto dela?|Tem alguma foto dele?|Tem alguma foto dela?|Você tem alguma foto dele?|Você tem alguma foto dela?"><p class="fi">Onko sinulla kuva hänestä?</p><p class="s" data-fi="Onko sinulla kuva hänestä?">Tem uma foto dele?</p></div>
    <div class="kaanna" data-oikea="Eu tenho cabelo loiro e barba.|Tenho cabelo loiro e barba.|Eu tenho o cabelo loiro e barba.|Tenho o cabelo loiro e barba.|Eu tenho barba e cabelo loiro.|Tenho barba e cabelo loiro.|Eu tenho barba e o cabelo loiro.|Tenho barba e o cabelo loiro.|Tenho cabelo loiro e tenho barba.|Eu tenho cabelo loiro e tenho barba.|Eu tenho cabelo louro e barba.|Tenho cabelo louro e barba."><p class="fi">Minulla on vaalea tukka ja parta.</p><p class="s" data-fi="Minulla on vaalea tukka ja parta.">Eu tenho cabelo loiro e barba.</p></div>
    <div class="kaanna" data-oikea="O que aconteceu? Me roubaram!|O que aconteceu? Eles me roubaram!|O que que aconteceu? Me roubaram!|O que que aconteceu? Eles me roubaram!"><p class="fi">Mitä tapahtui? Minulta varastettiin!</p><p class="s" data-fi="Mitä tapahtui? Minulta varastettiin!">O que aconteceu? Me roubaram!</p></div>
    <div class="kaanna" data-oikea="O Jay é um gringo alto e loiro com barba.|O Jay é um gringo alto, loiro e com barba.|O Jay é um gringo alto e loiro, de barba.|O Jay é um gringo loiro e alto com barba.|O Jay é um gringo alto e loiro e tem barba.|O Jay é um gringo alto e loiro que tem barba.|O Jay é gringo, alto, loiro e tem barba.|Ele é um gringo alto e loiro com barba.|Ele é um gringo alto e loiro e tem barba.|Ele é um gringo alto e loiro, de barba.|Ele é um gringo alto, loiro e com barba.|Ele é um gringo loiro e alto com barba.|O Jay é um gringo alto, loiro, com barba.|Ele é um gringo alto, loiro, com barba.|O Jay é um gringo alto e louro com barba.|Ele é um gringo alto e louro com barba."><p class="fi">Jay on pitkä ja vaalea gringo, jolla on parta.</p><p class="s" data-fi="Jay on pitkä ja vaalea gringo, jolla on parta.">O Jay é um gringo alto e loiro com barba.</p></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 16, 14 ja 10</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Juhlat (jakso 16)</h3>
    <p class="ohje">Kirjoita oikea muoto tai sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(ligar; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="liguei"></span> <span class="pt">pra polícia.</span></p>
      <p>(unohdin) <span class="aukko" data-oikea="Esqueci"></span> <span class="pt">a chave em casa!</span></p>
      <p>(jääkylmä) <span class="pt">Moço, um chope bem</span> <span class="aukko" data-oikea="gelado"></span>!</p>
      <p>(jo) <span class="pt">Você</span> <span class="aukko" data-oikea="já"></span> <span class="pt">comeu?</span></p>
      <p>(viime) <span class="pt">No sábado</span> <span class="aukko" data-oikea="passado"></span> <span class="pt">teve festa na rua.</span></p>
      <p>(kanssani) <span class="pt">Quer dançar</span> <span class="aukko" data-oikea="comigo"></span>?</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Kaupungilla (jaksot 14 ja 10)</h3>
    <p class="ohje">Kirjoita oikea sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(oikealle) <span class="pt">Vire à</span> <span class="aukko" data-oikea="direita"></span> <span class="pt">na esquina.</span></p>
      <p>(bussipysäkki) <span class="pt">O</span> <span class="aukko" data-oikea="ponto de ônibus"></span> <span class="pt">fica na praça.</span></p>
      <p>(eksyksissä) <span class="pt">O Jay tá</span> <span class="aukko" data-oikea="perdido"></span><span class="pt">? Ele não conhece o bairro.</span></p>
      <p>(kuka) <span class="aukko" data-oikea="Quem"></span> <span class="pt">levou o Jay?</span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: ihminen ja ongelma</h2>
  <div class="teema" data-otsikko="Ihminen ja ongelma" data-sanat="alto,baixo,magro,cabelo,loiro,escuro,barba,olho,cara,gringo,alguém,ninguém,sumir,ir embora,acontecer,perder,achar,carteira,foto,polícia,socorro,moreno,roubar"></div>
</section>

<section class="osio" data-paikka="bh-bairro">
  <div class="kotitehtava" data-id="l17">
    <h3>Kotitehtävä</h3>
    <p>Kuvaile yksi tuttu ihminen (4–5 lausetta): pituus, hiukset, silmät ja vaatteet. Kirjoita sitten kaksi lausetta siitä, mitä teit eilen, ja käytä epäsäännöllistä perfektiä (<span class="pt">fui, fiz, vi, tive, disse</span>). Kentissä on malli; se tallentuu tähän selaimeen. Lue teksti lopuksi ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l17-kuvaus" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">Procura-se!</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Quem?</span> <input name="nimi" placeholder="o meu irmão"></label>
        <label><span class="pt">Como é?</span> <input name="on" placeholder="Alto e magro."></label>
        <label><span class="pt">Cabelo</span> <input name="tukka" placeholder="Ele tem cabelo loiro e barba."></label>
        <label><span class="pt">Olhos</span> <input name="silmat" placeholder="Os olhos dele são azuis."></label>
        <label><span class="pt">Roupa</span> <input name="vaatteet" placeholder="Camiseta azul e calça preta."></label>
        <label><span class="pt">Ontem eu…</span> <input name="eilen" placeholder="Ontem eu fui ao mercado e vi um amigo."></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Veljeni on pitkä ja laiha.">O meu irmão é alto e magro.</p>
      <p class="s" data-fi="Hänellä on vaaleat hiukset ja parta.">Ele tem cabelo loiro e barba.</p>
      <p class="s" data-fi="Hänellä on siniset silmät.">Ele tem olhos azuis.</p>
      <p class="s" data-fi="Eilen menin kauppaan ja näin erään ystävän.">Ontem eu fui ao mercado e vi um amigo.</p>
      <p class="s" data-fi="Hän sanoi: ”Huomenta, gringo!”">Ele disse: “Bom dia, gringo!”</p>
    </details>
  </div>
</section>

<!-- Kulttuuri (pitkä teksti; oppitunnilla kaksi virkettä) -->
<aside class="kulttuuri" data-paikka="favela">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Arki favelassa</h3>
  <p>Favelat ovat syntyneet, kun ihmiset, joilla ei ollut varaa asuntoon valmiilla alueella, rakensivat kotinsa itse, usein rinteille ja mäille. Siksi talot ovat tiheässä.</p>
  <p>Favelat ovat tavallisia asuinalueita. Siellä asuvat ihmiset käyvät töissä ja lapset koulussa. Alueilla on kauppoja, kahviloita, kirkkoja, jalkapallokenttiä ja usein vahva naapuruus: ihmiset tuntevat toisensa, auttavat toisiaan ja juhlivat yhdessä musiikin kanssa. Suurin osa asukkaista ei liity rikollisuuteen, ja mediassa näkyvä kuva on usein yksipuolinen.</p>
  <p><b>Tarinassa</b> osa mäen asukkaista auttaa Jayta. Nimi <span class="pt">Morro do Cascalho</span> sopii geologille, koska <span class="pt">cascalho</span> on soraa.</p>
</aside>
`
});
