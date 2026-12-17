/* Jakso 18: Lääkärissä. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l18, ”Tottakain arvio l18” ja liite; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l18): opetuslohkot O1–O10, kunkin perässä tehtävä T1–T9 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogien 19 + 17 äänitettyä repliikkiä ennallaan; kaksi uutta repliikkiä Dialogi 2:ssa
   (Marina, Jay) ennen Marinan riviä ”Abra a boca”. O6:n apteekkikohtauksen roolit ovat neutraaleja (asiakas mies7,
   apteekkari nainen5); ei uusia tarinatietoja. Tottakain arvio: dente saa esimerkin (O3), T6.3:ssa vihje alérgico,
   kehokuvassa säilyy ”Eu abracei o poste.”, avain direito; colocar, nada ja tá bom ovat jo olemassa (l10, l08, l02).
   Ylivuodon askeleita 2–5 ei tehty (pääistunnon sääntö: mitattu 45–60 min hyväksytään), joten Tr10 säilyy.
   Oppija-lukija 14.12.: O3:een dói no/na/nas ja kehonosaparit listaksi; teht. 3 ilman sulkuvihjeitä (Treinon teht. 1
   pitää vihjeet); 5.1 ja 5.4 uudet lauseet; 6.3 dipirona; käännös (teht. 8) siirretty mesmo-lohkon perään; 8.2 ja
   8.3 lisämuunnelmat; ääntämisen monikkovirke tarkennettu.
   Tottakain toteutusarvio (16.12.): 3.1 saa vihjeen (kurkku), koska dente ja cabeça sopisivat myös; kupla cantar;
   8.2 hyväksyy myös ”Dói (a) minha barriga …” ja ”… dói (a) minha barriga”; Treinon 5.2 ja 5.3 lisämuunnelmat. */
Kurssi.lisaa({
  id: 'l18',
  lyhyt: '18',
  jakso: 'Jakso 18',
  otsikko: 'Lääkärissä: perfekti kertomisessa',
  lahde: 'Aihe: lääkärissä, kehonosat, apteekki · Kielioppi: perfekti tapaturman kertomisessa, mesmo · Ääntäminen: diftongit',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'geologi, pelastaa Jayn' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, pelastettu' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli, pelastuksen sankari' },
    marina: { nimi: 'Marina', tyyppi: 'nainen', vaihto: 2, kuvaus: 'sairaanhoitaja' },
    mirela: { nimi: 'Mirela', tyyppi: 'nainen', vaihto: 3, kuvaus: 'Maian ystävä, tuo pão de queijoa' },
    mateus: { nimi: 'Mateus', tyyppi: 'mies', vaihto: 3, kuvaus: 'Maian ystävä' },
    murilo: { nimi: 'Murilo', tyyppi: 'mies', vaihto: 4, kuvaus: 'Maian ystävä, historianopettaja' },
    marcus: { nimi: 'Marcus', tyyppi: 'mies', vaihto: 5, kuvaus: 'jengipomo, koominen konna' },
    cida: { nimi: 'Dona Cida', tyyppi: 'nainen', vaihto: 5, kuvaus: 'mäen asukas, auttaa ystäviä' },
    asiakas: { nimi: 'Asiakas', tyyppi: 'mies', vaihto: 7, kuvaus: 'asiakas apteekissa Belo Horizontessa (pieni rooli)' },
    apteekkari: { nimi: 'Apteekkari', tyyppi: 'nainen', vaihto: 5, kuvaus: 'apteekkari Belo Horizontessa (pieni rooli)' }
  },

  aiheet: ['keho', 'toiminta', 'ihmiset', 'viestinta'],
  uudistettu: true,

  /* Jäädytetyt 23 sanaa (UUDISTUS_TREMBAO_SANAT.md l18). */
  sanasto: [
    'cabeça', 'barriga', 'costas', 'garganta', 'dente', 'mão', 'perna', 'pé', 'braço', 'doer', 'dor', 'febre',
    'passar mal', 'enjoado', 'machucar', 'cair', 'alérgico', 'diarreia', 'remédio', 'pronto-socorro', 'receita',
    'descansar', 'mesmo'
  ],

  sanat: {
    // <<SANAT
    // uudistus 14.12.2026: jakson uudet avaimet (cabeça l17, mão l03, pé l02, remédio l03 ja mesmo l00 ovat jo olemassa)
    'costas': { fi: 'selkä', aa: 'KOS-tas', ipa: '[ˈkɔstɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'aina monikossa: ”dói nas costas” = selkään sattuu. Espanjan costa = rannikko; selkä on espanjaksi espalda' },
    'dente': { fi: 'hammas', aa: 'DẼ-tsi', ipa: '[ˈdẽtʃi]', sl: 'substantiivi, maskuliini', huom: '”dor de dente” = hammassärky' },
    'perna': { fi: 'jalka (koko jalka)', aa: 'PEH-na', ipa: '[ˈpɛhnɐ]', sl: 'substantiivi, feminiini', huom: 'jalkaterä on {pé}' },
    'pernas': { fi: 'jalat', aa: 'PEH-nas', ipa: '[ˈpɛhnɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {perna}' },
    'braço': { fi: 'käsivarsi', aa: 'BRA-su', ipa: '[ˈbɾasu]', sl: 'substantiivi, maskuliini', huom: 'koko käsivarsi; kämmen ja sormet ovat {mão}' },
    'dor': { fi: 'kipu, särky', aa: 'DOH', ipa: '[doh]', sl: 'substantiivi, feminiini', huom: '”tô com dor de cabeça” = päätäni särkee; espanjan dolor' },
    'passar': { fi: 'kulkea ohi; käydä; viettää (aikaa)', aa: 'pa-SAH', ipa: '[paˈsah]', sl: 'verbi, perusmuoto', huom: '{passar mal} = voida huonosti' },
    'passar mal': { fi: 'voida huonosti, olla kipeä', aa: 'pa-SAH MAU', ipa: '[paˈsah ˈmaw]', sl: 'ilmaus', huom: '”tô passando mal” = voin huonosti; {passar} + {mal}' },
    'passando': { fi: 'kulkemassa; (passando mal) voimassa huonosti', aa: 'pa-SÃ-du', ipa: '[paˈsɐ̃du]', sl: 'verbi {passar}, gerundi', huom: 'perusmuoto {passar}; ”tô passando mal” = voin huonosti' },
    'enjoado': { fi: 'pahoinvoiva', aa: 'ẽ-zho-A-du', ipa: '[ẽʒoˈadu]', sl: 'adjektiivi', huom: 'nainen {enjoada}; ”tô enjoado” = minua oksettaa. Ansa: espanjan enojado = vihainen' },
    'enjoada': { fi: 'pahoinvoiva (nainen)', aa: 'ẽ-zho-A-da', ipa: '[ẽʒoˈadɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {enjoado}' },
    'machucar': { fi: 'satuttaa, loukata (fyysisesti)', aa: 'ma-shu-KAH', ipa: '[maʃuˈkah]', sl: 'verbi, perusmuoto', huom: 'eu {machuquei} (c → qu, ääni pysyy), você {machucou}; {me machuquei} = loukkaannuin' },
    'machuquei': { fi: 'satutin, loukkasin', aa: 'ma-shu-KEI', ipa: '[maʃuˈkej]', sl: 'verbi, perfekti', huom: 'perusmuoto {machucar}; ”machuquei o pé” = loukkasin jalkateräni' },
    'machucou': { fi: 'satutti, loukkasi', aa: 'ma-shu-KOU', ipa: '[maʃuˈkow]', sl: 'verbi, perfekti', huom: 'perusmuoto {machucar}' },
    'me machuquei': { fi: 'loukkaannuin', aa: 'mi ma-shu-KEI', ipa: '[mi maʃuˈkej]', sl: 'ilmaus', huom: '{me} + {machuquei}' },
    'cair': { fi: 'kaatua, pudota', aa: 'ka-IH', ipa: '[kaˈih]', sl: 'verbi, perusmuoto', huom: 'taipuu kuten {sair}: eu {caí}, você {caiu}, eles {caíram}' },
    'caí': { fi: 'kaaduin, putosin', aa: 'ka-I', ipa: '[kaˈi]', sl: 'verbi, perfekti', huom: 'perusmuoto {cair}; espanjan me caí on portugaliksi pelkkä caí' },
    'caiu': { fi: 'kaatui, putosi', aa: 'ka-IU', ipa: '[kaˈiw]', sl: 'verbi, perfekti', huom: 'perusmuoto {cair}' },
    'caíram': { fi: 'kaatuivat, putosivat', aa: 'ka-I-rãu', ipa: '[kaˈiɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {cair}' },
    'doeu': { fi: 'sattui', aa: 'do-EU', ipa: '[doˈew]', sl: 'verbi, perfekti', huom: 'perusmuoto {doer}; ”doeu muito” = sattui kovasti' },
    'doendo': { fi: 'sattumassa', aa: 'do-Ẽ-du', ipa: '[doˈẽdu]', sl: 'verbi {doer}, gerundi', huom: 'perusmuoto {doer}; ”tá doendo” = sattuu (juuri nyt)' },
    'alérgico': { fi: 'allerginen', aa: 'a-LEH-zhi-ku', ipa: '[aˈlɛhʒiku]', sl: 'adjektiivi', huom: '”sou alérgico a…” = olen allerginen jollekin; nainen {alérgica}' },
    'alérgica': { fi: 'allerginen (nainen)', aa: 'a-LEH-zhi-ka', ipa: '[aˈlɛhʒikɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {alérgico}' },
    'algum': { fi: 'jokin, joku', aa: 'au-GŨ', ipa: '[awˈɡũ]', sl: 'pronomini', huom: '”algum remédio” = jokin lääke; vrt. {alguém} = joku (ihminen)' },
    'dipirona': { fi: 'dipyroni (Brasiliassa tavallinen kipu- ja kuumelääke)', aa: 'di-pi-RÕ-na', ipa: '[dʒipiˈɾõnɐ]', sl: 'substantiivi, feminiini', huom: 'lääkeaine, ei tuotenimi' },
    'diarreia': { fi: 'ripuli', aa: 'di-a-HEI-a', ipa: '[dʒiaˈhejɐ]', sl: 'substantiivi, feminiini', huom: '”tô com diarreia” = minulla on ripuli' },
    'pronto-socorro': { fi: 'päivystys (sairaalan)', aa: 'PRÕ-tu so-KO-hu', ipa: '[ˈpɾõtu soˈkohu]', sl: 'substantiivi, maskuliini', huom: '{socorro} = apua!; espanjan urgencias' },
    'descansar': { fi: 'levätä', aa: 'dis-kã-SAH', ipa: '[dʒiskɐ̃ˈsah]', sl: 'verbi, perusmuoto', huom: 'puhekielen käsky {descansa} (lepää!); eu {descansei} = lepäsin' },
    'descansei': { fi: 'lepäsin', aa: 'dis-kã-SEI', ipa: '[dʒiskɐ̃ˈsej]', sl: 'verbi, perfekti', huom: 'perusmuoto {descansar}' },
    'receita': { fi: 'resepti (lääkärin); ruokaohje', aa: 'he-SEI-ta', ipa: '[heˈsejtɐ]', sl: 'substantiivi, feminiini', huom: '”Precisa de receita?” = tarvitaanko resepti? Espanjan receta' },
    'direito': { fi: 'oikea (oikeanpuoleinen)', aa: 'di-REI-tu', ipa: '[dʒiˈɾejtu]', sl: 'adjektiivi', huom: 'feminiini {direita}; ”o pé direito” = oikea jalkaterä' },
    'mesmos': { fi: 'samat (maskuliinin monikko)', aa: 'MEZ-mus', ipa: '[ˈmezmus]', sl: 'adjektiivi, monikko', huom: 'perusmuoto {mesmo}' },
    'mesmas': { fi: 'samat (feminiinin monikko)', aa: 'MEZ-mas', ipa: '[ˈmezmɐs]', sl: 'adjektiivi, feminiini, monikko', huom: 'perusmuoto {mesmo}' },
    'aqui mesmo': { fi: 'juuri tässä, juuri tänne', aa: 'a-KI MEZ-mu', ipa: '[aˈki ˈmezmu]', sl: 'ilmaus', huom: '{aqui} + {mesmo}' },
    'orientação': { fi: 'ohje, opastus', aa: 'o-ri-ẽ-ta-SÃU', ipa: '[oɾiẽtaˈsɐ̃w]', sl: 'substantiivi, feminiini' },
    'cliente': { fi: 'asiakas', aa: 'kli-Ẽ-tsi', ipa: '[kliˈẽtʃi]', sl: 'substantiivi, maskuliini tai feminiini' },
    'orientação ao cliente': { fi: 'ohjeet asiakkaalle', aa: 'o-ri-ẽ-ta-SÃU au kli-Ẽ-tsi', ipa: '[oɾiẽtaˈsɐ̃w aw kliˈẽtʃi]', sl: 'ilmaus' },
    'comprimido': { fi: 'tabletti', aa: 'kõ-pri-MI-du', ipa: '[kõpɾiˈmidu]', sl: 'substantiivi, maskuliini' },
    'por dia': { fi: 'päivässä, päivittäin', aa: 'poh DI-a', ipa: '[poh ˈdʒiɐ]', sl: 'ilmaus', huom: '”3 vezes por dia” = kolme kertaa päivässä' },
    'nem': { fi: 'ei edes; eikä', aa: 'NẼI', ipa: '[nẽj]', sl: 'adverbi, konjunktio', huom: '”Ele nem funciona!” = se ei edes toimi! ”cerveja nem chope” = (ei) olutta eikä tuoppia' },
    'sistema': { fi: 'järjestelmä', aa: 'sis-TẼ-ma', ipa: '[sisˈtẽmɐ]', sl: 'substantiivi, maskuliini', huom: 'a-päätteinen mutta maskuliini: o sistema' },
    'único': { fi: 'ainoa; yhtenäinen', aa: 'U-ni-ku', ipa: '[ˈuniku]', sl: 'adjektiivi' },
    'sistema único de saúde': { fi: 'yhtenäinen terveysjärjestelmä (SUS)', aa: 'sis-TẼ-ma U-ni-ku di sa-U-di', ipa: '[sisˈtẽmɐ ˈuniku dʒi saˈudʒi]', sl: 'nimi', huom: 'Brasilian julkinen terveydenhuolto' },
    'plano': { fi: 'suunnitelma; (vakuutus)sopimus', aa: 'PLÃ-nu', ipa: '[ˈplɐ̃nu]', sl: 'substantiivi, maskuliini' },
    'plano de saúde': { fi: 'yksityinen sairausvakuutus', aa: 'PLÃ-nu di sa-U-di', ipa: '[ˈplɐ̃nu dʒi saˈudʒi]', sl: 'ilmaus' },
    // tehtävän 3 kupla (Tottakain toteutusarvio 14.12.)
    'cantar': { fi: 'laulaa', aa: 'kã-TAH', ipa: '[kɐ̃ˈtah]', sl: 'verbi, perusmuoto', huom: 'kuten espanjaksi; ”não posso cantar” = en voi laulaa' },
    // dialogien kuplat (suunnitelman kuplataulukon lisättävät; colocar l10, nada l08, tá bom l02 ovat jo olemassa)
    'meia hora': { fi: 'puoli tuntia', aa: 'MEI-a O-ra', ipa: '[ˈmejɐ ˈɔɾɐ]', sl: 'ilmaus', huom: '{meia} = puoli' },
    'lá em cima': { fi: 'tuolla ylhäällä', aa: 'LA ẽi SI-ma', ipa: '[ˈla ẽj ˈsimɐ]', sl: 'ilmaus', huom: '{lá} = tuolla; {em cima} = ylhäällä, päällä' },
    'pobre': { fi: 'parka; köyhä', aa: 'PO-bri', ipa: '[ˈpɔbɾi]', sl: 'adjektiivi', huom: '”o pobre rapaz” = poikaparka' },
    'quinta série': { fi: 'viides luokka (koulussa)', aa: 'KĨ-ta SE-ri', ipa: '[ˈkĩtɐ ˈsɛɾi]', sl: 'ilmaus', huom: '{quinta} = viides (vrt. quinta-feira); {série} = luokka' },
    'série': { fi: 'luokka (koulussa); sarja', aa: 'SE-ri', ipa: '[ˈsɛɾi]', sl: 'substantiivi, feminiini' },
    'favorito': { fi: 'lempi-, suosikki', aa: 'fa-vo-RI-tu', ipa: '[favoˈɾitu]', sl: 'adjektiivi', huom: 'feminiini favorita' },
    'boca': { fi: 'suu', aa: 'BO-ka', ipa: '[ˈbokɐ]', sl: 'substantiivi, feminiini', huom: '”Abra a boca” = avaa suu' },
    'fundo': { fi: 'syvään; syvä; pohja', aa: 'FŨ-du', ipa: '[ˈfũdu]', sl: 'adverbi, adjektiivi, substantiivi' },
    'respire fundo': { fi: 'hengitä syvään', aa: 'hes-PI-ri FŨ-du', ipa: '[hesˈpiɾi ˈfũdu]', sl: 'ilmaus', huom: '{respire} + {fundo}' },
    'normal': { fi: 'normaali', aa: 'noh-MAU', ipa: '[nohˈmaw]', sl: 'adjektiivi' },
    'nada grave': { fi: 'ei mitään vakavaa', aa: 'NA-da GRA-vi', ipa: '[ˈnadɐ ˈɡɾavi]', sl: 'ilmaus', huom: '{nada} = ei mitään; {grave} = vakava' },
    'jeito': { fi: 'tapa, keino', aa: 'ZHEI-tu', ipa: '[ˈʒejtu]', sl: 'substantiivi, maskuliini', huom: '{de jeito nenhum} = ei missään nimessä' },
    'de jeito nenhum': { fi: 'ei missään nimessä', aa: 'di ZHEI-tu ne-NJŨ', ipa: '[dʒi ˈʒejtu neˈɲũ]', sl: 'ilmaus', huom: '{jeito} = tapa; {nenhum} = ei yhtään' },
    'paciente': { fi: 'potilas; kärsivällinen', aa: 'pa-si-Ẽ-tsi', ipa: '[pasiˈẽtʃi]', sl: 'substantiivi; adjektiivi', huom: 'Marinan sanaleikki: ”você é paciente mesmo” = olet todellinen potilas (ja todella kärsivällinen)' },
    'nunca mais': { fi: 'ei enää koskaan', aa: 'NŨ-ka MAIS', ipa: '[ˈnũkɐ ˈmajs]', sl: 'ilmaus', huom: '{nunca} = ei koskaan; {mais} = enää' },
    // dialogi 1
    'entrego': { fi: 'vien (perille), jaan', aa: 'ẽ-TRE-gu', ipa: '[ẽˈtɾeɡu]', sl: 'verbi', huom: 'perusmuoto {entregar}; entregar uma carta = toimittaa kirje' },
    'passei': { fi: 'kävin, ohitin; vietin', aa: 'pa-SEI', ipa: '[paˈsej]', sl: 'verbi, perfekti', huom: 'perusmuoto {passar}' },
    'passou': { fi: 'kävi, ohitti; vietti', aa: 'pa-SOU', ipa: '[paˈsow]', sl: 'verbi, perfekti', huom: 'perusmuoto {passar}' },
    'acenar': { fi: 'vilkuttaa', aa: 'a-se-NAH', ipa: '[aseˈnah]', sl: 'verbi, perusmuoto' },
    'acenei': { fi: 'vilkutin', aa: 'a-se-NEI', ipa: '[aseˈnej]', sl: 'verbi, perfekti', huom: 'perusmuoto {acenar}' },
    'acenou': { fi: 'vilkutti', aa: 'a-se-NOU', ipa: '[aseˈnow]', sl: 'verbi, perfekti', huom: 'perusmuoto {acenar}' },
    'corri': { fi: 'juoksin', aa: 'ko-HI', ipa: '[koˈhi]', sl: 'verbi, perfekti', huom: 'perusmuoto {correr}' },
    'correu': { fi: 'juoksi', aa: 'ko-HEU', ipa: '[koˈhew]', sl: 'verbi, perfekti', huom: 'perusmuoto {correr}' },
    'moça': { fi: 'neiti, nuori nainen', aa: 'MO-sa', ipa: '[ˈmosɐ]', sl: 'substantiivi, feminiini', huom: 'puhuttelu: ”hei neiti”' },
    'procuram': { fi: 'etsivät; etsitte', aa: 'pro-KU-rãu', ipa: '[pɾoˈkuɾɐ̃w]', sl: 'verbi', huom: 'perusmuoto {procurar}' },
    'amarela': { fi: 'keltainen (feminiinisanan edellä)', aa: 'a-ma-RE-la', ipa: '[amaˈɾɛlɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {amarelo}' },
    'neto': { fi: 'pojanpoika, lapsenlapsi', aa: 'NE-tu', ipa: '[ˈnɛtu]', sl: 'substantiivi, maskuliini', huom: 'nainen neta' },
    'levou': { fi: 'vei', aa: 'le-VOU', ipa: '[leˈvow]', sl: 'verbi, perfekti', huom: 'perusmuoto {levar}' },
    'chorou': { fi: 'itki', aa: 'sho-ROU', ipa: '[ʃoˈɾow]', sl: 'verbi, perfekti', huom: 'perusmuoto {chorar}' },
    'cida': { fi: 'Cida (etunimi, Aparecida)', aa: 'SI-da', ipa: '[ˈsidɐ]', sl: 'etunimi', huom: 'dona Cida = rouva Cida' },
    'parem': { fi: 'pysähtykää', aa: 'PA-rẽi', ipa: '[ˈpaɾẽj]', sl: 'verbi, käskymuoto', huom: 'perusmuoto {parar}' },
    'solte': { fi: 'päästä irti', aa: 'SOU-tsi', ipa: '[ˈsowtʃi]', sl: 'verbi, käskymuoto', huom: 'perusmuoto {soltar}' },
    'soltou': { fi: 'päästi irti', aa: 'sou-TOU', ipa: '[sowˈtow]', sl: 'verbi, perfekti', huom: 'perusmuoto {soltar}' },
    'bola de gude': { fi: 'marmorikuula', aa: 'BO-la di GU-di', ipa: '[ˈbɔlɐ dʒi ˈɡudʒi]', sl: 'ilmaus', huom: 'lasten leikki' },
    'gude': { fi: 'marmorikuula (bola de gude)', aa: 'GU-di', ipa: '[ˈɡudʒi]', sl: 'substantiivi, maskuliini' },
    'vermelha': { fi: 'punainen (feminiinisanan edellä)', aa: 'veh-ME-lja', ipa: '[vehˈmeʎɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {vermelho}' },
    'pediu': { fi: 'pyysi', aa: 'pe-DIU', ipa: '[peˈdʒiw]', sl: 'verbi, perfekti', huom: 'perusmuoto {pedir}' },
    'lanche': { fi: 'välipala, eväs', aa: 'LÃ-shi', ipa: '[ˈlɐ̃ʃi]', sl: 'substantiivi, maskuliini', huom: 'koulussa evästä sanotaan lanche' },
    'pensou': { fi: 'ajatteli', aa: 'pẽ-SOU', ipa: '[pẽˈsow]', sl: 'verbi, perfekti', huom: 'perusmuoto {pensar}' },
    'portunhol': { fi: 'portunhol (portugalin ja espanjan sekoitus)', aa: 'poh-tu-NJOU', ipa: '[pohtuˈɲɔw]', sl: 'substantiivi, maskuliini', huom: 'leikillinen sana' },
    'funciona': { fi: 'toimii', aa: 'fũ-si-Õ-na', ipa: '[fũsiˈõnɐ]', sl: 'verbi', huom: 'perusmuoto {funcionar}' },
    'vizinho': { fi: 'naapuri', aa: 'vi-ZĨ-nju', ipa: '[viˈzĩɲu]', sl: 'substantiivi, maskuliini' },
    'vizinhos': { fi: 'naapurit', aa: 'vi-ZĨ-njus', ipa: '[viˈzĩɲus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {vizinho}' },
    'aplaudiu': { fi: 'taputti', aa: 'ap-lau-DIU', ipa: '[aplawˈdʒiw]', sl: 'verbi, perfekti', huom: 'perusmuoto aplaudir' },
    'aplaudiram': { fi: 'taputtivat', aa: 'ap-lau-DI-rãu', ipa: '[aplawˈdʒiɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto aplaudir' },
    'salvar': { fi: 'pelastaa', aa: 'sau-VAH', ipa: '[sawˈvah]', sl: 'verbi, perusmuoto' },
    'salvou': { fi: 'pelasti', aa: 'sau-VOU', ipa: '[sawˈvow]', sl: 'verbi, perfekti', huom: 'perusmuoto {salvar}' },
    'salvaram': { fi: 'pelastivat', aa: 'sau-VA-rãu', ipa: '[sawˈvaɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {salvar}' },
    'herói': { fi: 'sankari', aa: 'e-ROI', ipa: '[eˈɾɔj]', sl: 'substantiivi, maskuliini', huom: 'nainen heroína' },
    'hakuna': { fi: 'hakuna (swahilia)', aa: 'a-KU-na', ipa: '[aˈkunɐ]', sl: 'ilmaus', huom: 'hakuna matata = ei huolia, laulu Leijonakuninkaasta' },
    'matata': { fi: 'matata (swahilia)', aa: 'ma-TA-ta', ipa: '[maˈtatɐ]', sl: 'ilmaus', huom: 'hakuna matata = ei huolia' },
    // dialogi 2
    'upa': { fi: 'UPA, julkinen päivystys', aa: 'U-pa', ipa: '[ˈupɐ]', sl: 'substantiivi, feminiini', huom: 'Unidade de Pronto Atendimento, auki ympäri vuorokauden' },
    'cuida': { fi: 'hoitaa', aa: 'KUI-da', ipa: '[ˈkujdɐ]', sl: 'verbi', huom: 'perusmuoto {cuidar}; cuidar de = pitää huolta' },
    'senta': { fi: 'istu', aa: 'SẼ-ta', ipa: '[ˈsẽtɐ]', sl: 'verbi, käskymuoto', huom: 'perusmuoto {sentar}; puhekielessä sama kuin hän-muoto' },
    'dói': { fi: 'sattuu', aa: 'DOI', ipa: '[dɔj]', sl: 'verbi', huom: 'perusmuoto {doer}' },
    'doem': { fi: 'sattuvat', aa: 'DO-ẽi', ipa: '[ˈdɔẽj]', sl: 'verbi', huom: 'perusmuoto {doer}' },
    'doer': { fi: 'sattua', aa: 'do-EH', ipa: '[doˈeh]', sl: 'verbi, perusmuoto', huom: 'kipeä kehonosa on subjekti: {dói} a cabeça, {doem} as pernas; perfekti {doeu}' },
    'espalda': { kieli: 'es', fi: 'selkä (espanjaa)', aa: 'es-PAL-da', ipa: '[esˈpawdɐ]', sl: 'substantiivi, espanjaa', huom: 'portugaliksi {costas}' },
    'barriga': { fi: 'vatsa', aa: 'ba-HI-ga', ipa: '[baˈhiɡɐ]', sl: 'substantiivi, feminiini', huom: '”dor de barriga” = vatsakipu' },
    'abra': { fi: 'avaa', aa: 'A-bra', ipa: '[ˈabɾɐ]', sl: 'verbi, käskymuoto', huom: 'perusmuoto {abrir}; kohtelias käsky' },
    'respire': { fi: 'hengitä', aa: 'hes-PI-ri', ipa: '[hesˈpiɾi]', sl: 'verbi, käskymuoto', huom: 'perusmuoto {respirar}' },
    'febre': { fi: 'kuume', aa: 'FE-bri', ipa: '[ˈfɛbɾi]', sl: 'substantiivi, feminiini', huom: '”tô com febre” = minulla on kuumetta' },
    'deixa': { fi: 'anna; jätä', aa: 'DEI-sha', ipa: '[ˈdejʃɐ]', sl: 'verbi', huom: 'perusmuoto {deixar}; deixa eu ver = annahan minun katsoa' },
    'grave': { fi: 'vakava', aa: 'GRA-vi', ipa: '[ˈɡɾavi]', sl: 'adjektiivi' },
    'toma': { fi: 'ota; juo', aa: 'TÕ-ma', ipa: '[ˈtõmɐ]', sl: 'verbi', huom: 'perusmuoto {tomar}; puhekielessä käsky' },
    'descansa': { fi: 'lepää', aa: 'dis-KÃ-sa', ipa: '[dʒisˈkɐ̃sɐ]', sl: 'verbi', huom: 'perusmuoto {descansar}; puhekielessä käsky' },
    'prometo': { fi: 'lupaan', aa: 'pro-ME-tu', ipa: '[pɾoˈmetu]', sl: 'verbi', huom: 'perusmuoto {prometer}' },
    'dorme': { fi: 'nuku', aa: 'DOH-mi', ipa: '[ˈdɔhmi]', sl: 'verbi', huom: 'perusmuoto {dormir}; puhekielessä käsky' },
    // kielioppi (osa vanhan sivun sanoja; kupla säilyy muille sivuille)
    'mesma': { fi: 'sama (feminiini)', aa: 'MEZ-ma', ipa: '[ˈmezmɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {mesmo}' },
    'mesma coisa': { fi: 'sama asia', aa: 'MEZ-ma KOI-za', ipa: '[ˈmezmɐ ˈkojzɐ]', sl: 'ilmaus' },
    'agora mesmo': { fi: 'juuri nyt', aa: 'a-GO-ra MEZ-mu', ipa: '[aˈɡɔɾɐ ˈmezmu]', sl: 'ilmaus' },
    'venho': { fi: 'tulen', aa: 'VẼ-nju', ipa: '[ˈvẽɲu]', sl: 'verbi', huom: 'perusmuoto {vir}' },
    'outra': { fi: 'toinen (feminiini)', aa: 'OU-tra', ipa: '[ˈowtɾɐ]', sl: 'pronomini, feminiini', huom: 'maskuliini {outro}' },
    'outra vez': { fi: 'taas, uudestaan', aa: 'OU-tra VES', ipa: '[ˈowtɾɐ ves]', sl: 'ilmaus' },
    'outros': { fi: 'toiset (maskuliinin monikko)', aa: 'O-trus', ipa: '[ˈotɾus]', sl: 'pronomini, monikko', huom: 'yksikkö {outro}' },
    'outras': { fi: 'toiset (feminiinin monikko)', aa: 'OU-tras', ipa: '[ˈowtɾɐs]', sl: 'pronomini, monikko', huom: 'yksikkö {outra}' },
    'ajudaram': { fi: 'auttoivat', aa: 'a-zhu-DA-rãu', ipa: '[aʒuˈdaɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {ajudar}' },
    'pés': { fi: 'jalat, jalkaterät', aa: 'PES', ipa: '[pɛs]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {pé}' },
    'contou': { fi: 'kertoi; laski', aa: 'kõ-TOU', ipa: '[kõˈtow]', sl: 'verbi, perfekti', huom: 'perusmuoto {contar}' },
    'mostrou': { fi: 'näytti', aa: 'mos-TROU', ipa: '[mosˈtɾow]', sl: 'verbi, perfekti', huom: 'perusmuoto {mostrar}' },
    'subiram': { fi: 'nousivat', aa: 'su-BI-rãu', ipa: '[suˈbiɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {subir}' },
    'subi': { fi: 'nousin', aa: 'su-BI', ipa: '[suˈbi]', sl: 'verbi, perfekti', huom: 'perusmuoto {subir}' },
    'subiu': { fi: 'nousi', aa: 'su-BIU', ipa: '[suˈbiw]', sl: 'verbi, perfekti', huom: 'perusmuoto {subir}' },
    'subimos': { fi: 'nousimme', aa: 'su-BĨ-mus', ipa: '[suˈbĩmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {subir}' },
    'saí': { fi: 'lähdin', aa: 'sa-I', ipa: '[saˈi]', sl: 'verbi, perfekti', huom: 'perusmuoto {sair}' },
    'saímos': { fi: 'lähdimme', aa: 'sa-Ĩ-mus', ipa: '[saˈĩmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {sair}' },
    'saíram': { fi: 'lähtivät', aa: 'sa-I-rãu', ipa: '[saˈiɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {sair}' },
    'ouvi': { fi: 'kuulin', aa: 'o-VI', ipa: '[oˈvi]', sl: 'verbi, perfekti', huom: 'perusmuoto {ouvir}' },
    'ouviu': { fi: 'kuuli', aa: 'o-VIU', ipa: '[oˈviw]', sl: 'verbi, perfekti', huom: 'perusmuoto {ouvir}' },
    'ouvimos': { fi: 'kuulimme', aa: 'o-VĨ-mus', ipa: '[oˈvĩmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {ouvir}' },
    'ouviram': { fi: 'kuulivat', aa: 'o-VI-rãu', ipa: '[oˈviɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {ouvir}' },
    'li': { fi: 'luin', aa: 'LI', ipa: '[li]', sl: 'verbi, perfekti', huom: 'perusmuoto {ler}' },
    'leu': { fi: 'luki', aa: 'LEU', ipa: '[lew]', sl: 'verbi, perfekti', huom: 'perusmuoto {ler}' },
    'lemos': { fi: 'luimme', aa: 'LẼ-mus', ipa: '[ˈlẽmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {ler}' },
    'leram': { fi: 'lukivat', aa: 'LE-rãu', ipa: '[ˈlɛɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {ler}' },
    'resfriado': { fi: 'flunssainen; flunssa', aa: 'hes-fri-A-du', ipa: '[hesfɾiˈadu]', sl: 'adjektiivi, substantiivi', huom: 'Brasiliassa tavallinen sana flunssalle' },
    'constipado': { fi: 'ummetuksessa oleva', aa: 'kõs-tsi-PA-du', ipa: '[kõstʃiˈpadu]', sl: 'adjektiivi', huom: 'ansa: espanjan constipado = flunssainen' },
    'pães': { fi: 'leivät', aa: 'PÃIS', ipa: '[pɐ̃js]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {pão}' },
    'mães': { fi: 'äidit', aa: 'MÃIS', ipa: '[mɐ̃js]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {mãe}' },
    'corações': { fi: 'sydämet', aa: 'ko-ra-SÕIS', ipa: '[koɾɐˈsõjs]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {coração}' },
    'boi': { fi: 'härkä', aa: 'BOI', ipa: '[boj]', sl: 'substantiivi, maskuliini' },
    'põe': { fi: 'panee', aa: 'PÕI', ipa: '[põj]', sl: 'verbi', huom: 'perusmuoto {pôr}' },
    // kehonosat ja kulttuuri (vanhan sivun sanoja; kupla säilyy)
    'estômago': { fi: 'vatsalaukku', aa: 'es-TÕ-ma-gu', ipa: '[esˈtõmɐɡu]', sl: 'substantiivi, maskuliini' },
    'garganta': { fi: 'kurkku', aa: 'gah-GÃ-ta', ipa: '[ɡahˈɡɐ̃tɐ]', sl: 'substantiivi, feminiini', huom: '”dor de garganta” = kurkkukipu' },
    'pescoço': { fi: 'kaula', aa: 'pes-KO-su', ipa: '[pesˈkosu]', sl: 'substantiivi, maskuliini' },
    'ombro': { fi: 'olkapää', aa: 'Õ-bru', ipa: '[ˈõbɾu]', sl: 'substantiivi, maskuliini' },
    'joelho': { fi: 'polvi', aa: 'zho-E-lju', ipa: '[ʒoˈeʎu]', sl: 'substantiivi, maskuliini' },
    'nariz': { fi: 'nenä', aa: 'na-RIS', ipa: '[naˈɾis]', sl: 'substantiivi, maskuliini' },
    'orelha': { fi: 'korva', aa: 'o-RE-lja', ipa: '[oˈɾeʎɐ]', sl: 'substantiivi, feminiini' },
    'dor de cabeça': { fi: 'päänsärky', aa: 'DOH di ka-BE-sa', ipa: '[doh dʒi kaˈbesɐ]', sl: 'ilmaus' },
    'ubs': { fi: 'UBS, perusterveysasema', aa: 'U BE E-si', ipa: '[u be ˈɛsi]', sl: 'lyhenne', huom: 'Unidade Básica de Saúde' },
    'samu': { fi: 'SAMU, ambulanssipalvelu', aa: 'SA-mu', ipa: '[ˈsamu]', sl: 'lyhenne', huom: 'hätänumero 192' },
    'posto': { fi: 'asema, piste', aa: 'POS-tu', ipa: '[ˈpostu]', sl: 'substantiivi, maskuliini', huom: 'posto de saúde = terveysasema' },
    'de repente': { fi: 'yhtäkkiä', aa: 'di he-PẼ-tsi', ipa: '[dʒi heˈpẽtʃi]', sl: 'ilmaus' },
    'por fim': { fi: 'lopuksi', aa: 'poh FĨ', ipa: '[poh fĩ]', sl: 'ilmaus', huom: 'myös finalmente' }
    // SANAT>>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat sanoa, mihin sattuu: <span class="pt">dói a cabeça</span>, <span class="pt">tô com dor de garganta</span>.</li>
  <li>Osaat kertoa tapaturman perfektillä: <span class="pt">caí</span>, <span class="pt">machuquei o pé</span>.</li>
  <li>Osaat asioida apteekissa ja päivystyksessä: <span class="pt">remédio</span>, <span class="pt">receita</span>, <span class="pt">sou alérgico a…</span></li>
</ul>
<p data-paikka="favela">Sunnuntai Belo Horizontessa. Anderson tietää, mistä Jay löytyy: ystävät nousevat Morro do Cascalho -mäelle, ja sen jälkeen Marina tutkii Jayn päivystyksessä.</p>

<!-- O1 Dialogi 1 → T1 -->
<section class="osio" data-paikka="favela">
  <h2>Dialogi 1: A casa amarela</h2>
  <p class="ohje">Kuuntele ensin. Mieti, miten ystävät saavat Marcuksen rauhoittumaan. Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi 1">
    <p class="s" data-h="kertoja" data-fi="Puoli tuntia myöhemmin ryhmä on Morro do Cascalho -mäen juurella.">Meia hora depois, o grupo está no pé do Morro do Cascalho.</p>
    <p class="s" data-h="maia" data-fi="Anderson, mistä sinä tiedät, missä mies asuu?">Anderson, como você sabe onde o homem mora?</p>
    <p class="s" data-h="anderson" data-fi="Minä vien hänen kirjeensä joka viikko. Tänä aamuna kävin siellä ja näin Jayn ikkunassa. Vilkutin hänelle, ja hän vilkutti minulle. Sitten juoksin kotiin.">Eu entrego as cartas dele toda semana. Hoje cedo eu passei lá e vi o Jay na janela. Eu acenei pra ele, e ele acenou pra mim. Depois eu corri pra casa.</p>
    <p class="s" data-h="cida" data-fi="Neiti, etsittekö te sitä ulkomaalaista poikaa? Hän on keltaisessa talossa tuolla ylhäällä. Pojanpoikani vei hänelle ruokaa aamulla. Parka itki paljon.">Moça, vocês procuram o rapaz gringo? Ele está na casa amarela, lá em cima. Meu neto levou comida pra ele hoje cedo. O pobre rapaz chorou muito.</p>
    <p class="s" data-h="maia" data-fi="Kiitos paljon, rouva Cida!">Muito obrigada, dona Cida!</p>
    <p class="s" data-h="kertoja" data-fi="Keltaisen talon ovella Marcus seisoo mikroaaltouuni kädessään.">Na casa amarela, o Marcus está na porta, com um micro-ondas na mão.</p>
    <p class="s" data-h="marcus" data-fi="Seis! Minulla on se ulkomaalainen, ja minä aion panna hänet mikroaaltouuniin!">Parem! Eu tenho o gringo, e eu vou colocar ele no micro-ondas!</p>
    <p class="s" data-h="jay" data-fi="Maia! Minä en ole pão de queijo!">Maia! Eu não sou pão de queijo!</p>
    <p class="s" data-h="maia" data-fi="Marcus, päästä Jay heti vapaaksi!">Marcus, solte o Jay agora!</p>
    <p class="s" data-h="murilo" data-fi="Marcus? Minä olen Murilo, viidenneltä luokalta!">Marcus? Sou eu, o Murilo, da quinta série!</p>
    <p class="s" data-h="marina" data-fi="Ja minä olen Marina. Sinä annoit minulle punaisen marmorikuulan!">E eu sou a Marina. Você me deu uma bola de gude vermelha!</p>
    <p class="s" data-h="mirela" data-fi="Ja minä toin pão de queijoa, sinun lempparisi! Pyysit koulussa aina minun eväitäni.">E eu trouxe pão de queijo, o seu favorito! Você sempre pediu o meu lanche na escola.</p>
    <p class="s" data-h="marcus" data-fi="Mirelan pão de queijo… Minä söin sinun eväsi joka päivä. Anteeksi, Mirela.">O pão de queijo da Mirela… Eu comi o seu lanche todo dia. Desculpa, Mirela.</p>
    <p class="s" data-h="mateus" data-fi="Marcus, Jay ei puhunut sinusta pahaa. Hän ajatteli espanjaksi. Hän puhuu portunholia!">Marcus, o Jay não falou mal de você. Ele pensou em espanhol. Ele fala portunhol!</p>
    <p class="s" data-h="marcus" data-fi="Selvä, selvä. En pane ketään mikroaaltouuniin. Se ei edes toimi!">Tá bom, tá bom. Eu não vou colocar ninguém no micro-ondas. Ele nem funciona!</p>
    <p class="s" data-h="kertoja" data-fi="Marcus avasi oven, ja Jay tuli ulos. Rouva Cida ja naapurit taputtivat.">O Marcus abriu a porta, e o Jay saiu. Dona Cida e os vizinhos aplaudiram.</p>
    <p class="s" data-h="jay" data-fi="Kiitos, Anderson! Sinä pelastit minut!">Obrigado, Anderson! Você me salvou!</p>
    <p class="s" data-h="maia" data-fi="Anderson, sinä olet meidän sankarimme!">Anderson, você é o nosso herói!</p>
    <p class="s" data-h="anderson" data-fi="Ei kestä, Jay! Hakuna matata!">De nada, Jay! Hakuna matata!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="vi, levou, trouxe, mão, pé">
      <p>(näin) Anderson: <span class="pt">Hoje cedo eu passei lá e</span> <span class="aukko" data-oikea="vi"></span> <span class="pt">o Jay na janela.</span></p>
      <p>(kädessä) Kertoja: <span class="pt">O Marcus está na porta, com um micro-ondas na</span> <span class="aukko" data-oikea="mão"></span>.</p>
      <p>(toin) Mirela: <span class="pt">E eu</span> <span class="aukko" data-oikea="trouxe"></span> <span class="pt">pão de queijo, o seu favorito!</span></p>
    </div>
  </div>
</section>

<!-- O2 Dialogi 2 (kaksi uutta repliikkiä) → T2 -->
<section class="osio" data-paikka="upa">
  <h2>Dialogi 2: Na UPA</h2>
  <p class="ohje">Marina tutkii Jayn. Jay sanoo yhden sanan espanjaksi: huomaa, miten Marina korjaa sen. Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi 2">
    <p class="s" data-h="kertoja" data-fi="Tunti myöhemmin UPA-päivystyksessä. Marina työskentelee siellä, ja tänään hän hoitaa Jayta.">Uma hora depois, na UPA. A Marina trabalha lá, e hoje ela cuida do Jay.</p>
    <p class="s" data-h="marina" data-fi="Jay, istu tähän. Mihin sattuu?">Jay, senta aqui. Onde dói?</p>
    <p class="s" data-h="jay" data-fi="Päähän sattuu, ja selkään sattuu paljon. (espanjalainen sana)">Dói a cabeça, e dói muito a espalda.</p>
    <p class="s" data-h="marina" data-fi="Espalda? Portugaliksi se on ”costas”. Sattuuko selkään?">Espalda? Em português é “costas”. Dói nas costas?</p>
    <p class="s" data-h="jay" data-fi="Juuri niin! Selkään sattuu. Ja vatsaankin.">Isso! Dói nas costas. E a barriga também.</p>
    <p class="s" data-h="marina" data-fi="Entä mitä tapahtui? Kaaduitko?">E o que aconteceu? Você caiu?</p>
    <p class="s" data-h="jay" data-fi="Kaaduin. Kaaduin mäellä ja loukkasin jalkani.">Caí, sim. Eu caí no morro e machuquei a perna.</p>
    <p class="s" data-h="marina" data-fi="Avaa suu. Hengitä syvään.">Abra a boca. Respire fundo.</p>
    <p class="s" data-h="jay" data-fi="Aaaa…">Ah…</p>
    <p class="s" data-h="marina" data-fi="Onko sinulla kuumetta? Katsotaan. Kolmekymmentäseitsemän pilkku kaksi. Normaali.">Você tem febre? Deixa eu ver. Trinta e sete e dois. Normal.</p>
    <p class="s" data-h="jay" data-fi="Join liikaa, eikö niin?">Eu bebi demais, né?</p>
    <p class="s" data-h="marina" data-fi="Joit todella! Kuusi tuoppia ja yö mäellä. Mutta sinulla ei ole mitään vakavaa.">Bebeu mesmo! Seis chopes e uma noite no morro. Mas você não tem nada grave.</p>
    <p class="s" data-h="jay" data-fi="Kiitos, Marina. Haluan vielä yhden tuopin.">Obrigado, Marina. Eu quero outro chope.</p>
    <p class="s" data-h="marina" data-fi="Toisen tuopin? Ei missään nimessä! Juo toinen vesi.">Outro chope? De jeito nenhum! Toma outra água.</p>
    <p class="s" data-h="marina" data-fi="Apteekista saa lääkettä päänsärkyyn. Mutta paras lääke on nukkua.">Tem remédio na farmácia pra dor de cabeça. Mas o melhor remédio é dormir.</p>
    <p class="s" data-h="jay" data-fi="Sinä olet oikea sairaanhoitaja, Marina.">Você é enfermeira de verdade, Marina.</p>
    <p class="s" data-h="marina" data-fi="Ja sinä olet oikea potilas! Lepää. Äläkä enää koskaan sano Marcukselle ”esquisito”.">E você é paciente mesmo! Descansa. E nunca mais fala “esquisito” pro Marcus.</p>
    <p class="s" data-h="jay" data-fi="Ei enää koskaan. Lupaan.">Nunca mais. Eu prometo.</p>
    <p class="s" data-h="kertoja" data-fi="Jay nukkui kaksitoista tuntia. Maia pysyi hänen vieressään.">O Jay dormiu doze horas. A Maia ficou do lado dele.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="dói, costas, machuquei, febre, cabeça, barriga">
      <p>(sattuu) Marina: <span class="pt">Jay, senta aqui. Onde</span> <span class="aukko" data-oikea="dói"></span>?</p>
      <p>(selkään) Jay: <span class="pt">Isso! Dói nas</span> <span class="aukko" data-oikea="costas"></span><span class="pt">. E a barriga também.</span></p>
      <p>(loukkasin) Jay: <span class="pt">Caí, sim. Eu caí no morro e</span> <span class="aukko" data-oikea="machuquei"></span> <span class="pt">a perna.</span></p>
      <p>(kuumetta) Marina: <span class="pt">Você tem</span> <span class="aukko" data-oikea="febre"></span><span class="pt">? Deixa eu ver.</span></p>
    </div>
  </div>
</section>

<!-- O3 Kehonosat ja kipu: cabeça, garganta, dente, barriga, costas, braço, mão, perna, pé; doer, dor → T3 -->
<section class="osio" data-paikka="upa">
  <h2>Mihin sattuu? Kehonosat, doer ja dor</h2>
  <p>Kipu kerrotaan verbillä <span class="pt">doer</span> (sattua) tai sanalla <span class="pt">dor</span> (kipu). <span class="pt">Dói</span> + kehonosa: <span class="pt">Dói a cabeça</span> (päähän sattuu), <span class="pt">Dói o pé</span>. Kehonosa on lauseen subjekti, joten kahdesta sanotaan <span class="pt">doem</span>: <span class="pt">Doem as pernas</span>. Yhtä tavallinen on <span class="pt">dói</span> + <span class="pt">no</span>, <span class="pt">na</span> tai <span class="pt">nas</span> + kehonosa: <span class="pt">Dói na cabeça</span>, <span class="pt">Dói nas pernas</span>; silloin verbi on aina <span class="pt">dói</span>. Sanalla <span class="pt">dor</span> sanotaan <span class="pt">estar com dor de</span> + kehonosa ilman artikkelia: <span class="pt">Tô com dor de garganta</span>, <span class="pt">dor de dente</span>, <span class="pt">dor de barriga</span>. Hoitaja kysyy ensin: <span class="pt">Onde dói?</span></p>
  <p>Kehonosista kannattaa muistaa kolme asiaa:</p>
  <ul>
    <li><span class="pt">a mão</span> on vain kämmen ja sormet, <span class="pt">o braço</span> koko käsivarsi;</li>
    <li><span class="pt">o pé</span> on jalkaterä, <span class="pt">a perna</span> koko jalka;</li>
    <li>selkä on aina monikossa: <span class="pt">as costas</span>, <span class="pt">Dói nas costas</span>.</li>
  </ul>
  <p>Espanjan <span class="es-sana" lang="es">me duele la cabeza</span> on portugaliksi <span class="pt">dói a cabeça</span> ilman <span class="es-sana" lang="es">me</span>-sanaa, ja <span class="es-sana" lang="es">espalda</span> on <span class="pt">costas</span> (espanjan <span class="es-sana" lang="es">costa</span> on rannikko).</p>
  <ul class="esim">
    <li class="s" data-sanakuva="paa" data-fi="Päähän sattuu, ja kurkku on kipeä.">Dói a cabeça, e eu tô com dor de garganta.</li>
    <li class="s" data-sanakuva="selka" data-fi="Selkään ja käsivarteen sattuu ottelun jälkeen.">Doem as costas e o braço depois do jogo.</li>
    <li class="s" data-sanakuva="jalka" data-fi="Käteen ei satu, mutta jalkaan ja jalkaterään sattuu kovasti.">A mão não dói, mas a perna e o pé doem muito.</li>
    <li class="s" data-fi="Hammasta särkee, kun syön.">Dói o dente quando eu como.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Kehonosat</h3>
    <p class="ohje">Kirjoita kehonosa sanapankista. Lauseesta näkee, mikä sana sopii; kohdassa 1 on vihje sulkeissa. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="garganta, dente, perna, pé, braço, cabeça">
      <p>(kurkku) <span class="pt">Tô com dor de</span> <span class="aukko" data-oikea="garganta"></span> <span class="pt">e não posso falar nem cantar.</span></p>
      <p><span class="pt">Dói o</span> <span class="aukko" data-oikea="dente"></span> <span class="pt">quando eu bebo água gelada.</span></p>
      <p><span class="pt">Caí na rua: dói a</span> <span class="aukko" data-oikea="perna"></span> <span class="pt">esquerda.</span></p>
      <p><span class="pt">Dói o</span> <span class="aukko" data-oikea="pé"></span> <span class="pt">direito: não posso andar.</span></p>
    </div>
  </div>
</section>

<!-- O4 Oireet: estar com febre / diarreia, passar mal, enjoado; descansar → T4 -->
<section class="osio" data-paikka="upa">
  <h2>Oireet: tô com febre, tô passando mal, tô enjoado</h2>
  <p>Oireet kerrotaan usein samalla rakenteella kuin nälkä (jakso 6): <span class="pt">estar com</span> + sana. <span class="pt">Tô com febre</span> (minulla on kuumetta), <span class="pt">Tô com diarreia</span> (minulla on ripuli), <span class="pt">Tô com dor de cabeça</span>. Tavallisin tapa sanoa, että on huono olo tai kipeä, on <span class="pt">Tô passando mal</span> (<span class="pt">passar mal</span>; <span class="pt">estar</span> + gerundi, jakso 7). <span class="pt">Tô enjoado</span>, naisella <span class="pt">enjoada</span>, on pahoinvointia: autossa, bussissa tai kuuden chopen jälkeen. Hoitajan ohje on <span class="pt">Descansa!</span> (lepää!) tai <span class="pt">Você precisa descansar</span>.</p>
  <p>Espanjan <span class="es-sana" lang="es">enojado</span> (vihainen) muistuttaa sanaa <span class="pt">enjoado</span>, mutta <span class="pt">enjoado</span> on pahoinvoiva.</p>
  <ul class="esim">
    <li class="s" data-fi="Onko sinulla kuumetta? – On: 38.">Você tá com febre? – Tô, sim: trinta e oito.</li>
    <li class="s" data-fi="Eilen söin paljon, ja tänään minulla on ripuli.">Ontem eu comi muito, e hoje tô com diarreia.</li>
    <li class="s" data-fi="Minua oksettaa bussissa. Voitteko pysähtyä tässä?">Tô enjoada no ônibus. Pode parar aqui, por favor?</li>
    <li class="s" data-fi="No, voitko huonosti? Lepää vähän ja juo vettä.">Uai, cê tá passando mal? Descansa um pouco e toma água.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Mitä sanot?</h3>
    <p class="ohje">Lue tilanne ja kirjoita, mitä sanot portugaliksi.</p>
    <div class="aukot">
      <p>Olet apteekissa. Kerro, että sinulla on ripuli: <span class="aukko" data-oikea="Tô com diarreia.|Estou com diarreia.|Eu tô com diarreia.|Eu estou com diarreia.|Tenho diarreia.|Eu tenho diarreia."></span></p>
      <p>Kerro ystävälle, että voit huonosti. Käytä ilmausta <span class="pt">passar mal</span>: <span class="aukko" data-oikea="Tô passando mal.|Estou passando mal.|Eu tô passando mal.|Eu estou passando mal."></span></p>
      <p>Autossa sinua oksettaa. Sano se, ja käytä sanaa <span class="pt">enjoado</span> tai <span class="pt">enjoada</span>: <span class="aukko" data-oikea="Tô enjoado.|Tô enjoada.|Estou enjoado.|Estou enjoada.|Eu tô enjoado.|Eu tô enjoada.|Eu estou enjoado.|Eu estou enjoada.|Tô enjoado no carro.|Tô enjoada no carro.|Estou enjoado no carro.|Estou enjoada no carro.|Eu tô enjoado no carro.|Eu tô enjoada no carro.|Eu estou enjoado no carro.|Eu estou enjoada no carro." data-lahes="Tô passando mal.|Estou passando mal.|Eu tô passando mal.|Eu estou passando mal.|Tô passando mal no carro.|Estou passando mal no carro.|Eu tô passando mal no carro.|Eu estou passando mal no carro." data-kohde="enjoado / enjoada"></span></p>
    </div>
  </div>
</section>

<!-- O5 Tapaturma perfektillä: cair, machucar, doer; depois, então → T5 -->
<section class="osio" data-paikka="upa">
  <h2>Mitä tapahtui? Tapaturma perfektillä: caí, machuquei, doeu</h2>
  <p>Muistutus: portugalin perfekti (<span class="pt">perfeito</span>, jaksot 16–17) vastaa suomen imperfektiä: kaaduin, loukkasin. Tapaturma kerrotaan perfektillä siinä järjestyksessä kuin asiat tapahtuivat; järjestystä näyttävät <span class="pt">depois</span> (sitten, jakso 13) ja <span class="pt">então</span> (no niin, joten, jakso 7). <span class="pt">Cair</span> (kaatua) taipuu kuten <span class="pt">sair</span>: <span class="pt">eu caí</span>, <span class="pt">você caiu</span>, <span class="pt">eles caíram</span>. <span class="pt">Machucar</span> on satuttaa: <span class="pt">machuquei o pé</span> = loukkasin jalkateräni; omistussanaa ei tarvita. <span class="pt">Me machuquei</span> = loukkaannuin. Kirjoitus muuttuu, ääni pysyy: <span class="pt">machucar</span> → <span class="pt">machuquei</span>, kuten <span class="pt">ficar</span> → <span class="pt">fiquei</span>. <span class="pt">Doer</span>: <span class="pt">doeu muito</span> = sattui kovasti. Lepäsin: <span class="pt">descansei</span>.</p>
  <p>Espanjan <span class="es-sana" lang="es">me caí</span> on portugaliksi pelkkä <span class="pt">caí</span>, ilman <span class="es-sana" lang="es">me</span>-sanaa.</p>
  <ul class="esim">
    <li class="s" data-sanakuva="kaatua" data-fi="Eilen kaaduin kadulla ja loukkasin käsivarteni.">Ontem eu caí na rua e machuquei o braço.</li>
    <li class="s" data-sanakuva="sattua" data-fi="Loukkaannuin! – Mitä tapahtui? – Putosin tuolilta.">Me machuquei! – O que aconteceu? – Caí da cadeira.</li>
    <li class="s" data-sanakuva="kasi" data-fi="Hän kaatui pelissä ja loukkasi kätensä. Sattui kovasti!">Ele caiu no jogo e machucou a mão. Doeu muito!</li>
    <li class="s" data-sanakuva="paivystys" data-fi="Sattui kovasti, joten menin päivystykseen.">Doeu muito, então eu fui pro pronto-socorro.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Tapaturma</h3>
    <p class="ohje">Kirjoita verbi perfektissä. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">No sábado eu</span> <span class="aukko" data-oikea="caí"></span> <span class="pt">na festa.</span> (cair)</p>
      <p><span class="pt">O meu irmão</span> <span class="aukko" data-oikea="caiu"></span> <span class="pt">da bicicleta.</span> (cair)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="machuquei"></span> <span class="pt">a mão no trabalho.</span> (machucar)</p>
      <p><span class="pt">Ontem isso</span> <span class="aukko" data-oikea="doeu"></span> <span class="pt">muito!</span> (doer)</p>
    </div>
  </div>
</section>

<!-- O6 Apteekissa ja päivystyksessä: remédio, receita, alérgico, pronto-socorro; minikohtaus ja apteekin lappu (G8) → T6 -->
<section class="osio" data-paikka="upa">
  <h2>Apteekissa ja päivystyksessä: remédio, receita, pronto-socorro</h2>
  <p>Hätätilanteessa mene päivystykseen: <span class="pt">o pronto-socorro</span> (sairaalan päivystys) tai <span class="pt">UPA</span> (ympärivuorokautinen julkinen päivystys); ambulanssin numero on 192. Pienissä vaivoissa apteekki (<span class="pt">a farmácia</span>, jakso 3) auttaa: <span class="pt">Tem remédio pra…?</span> (onko lääkettä … varten?). Moneen lääkkeeseen tarvitaan resepti, <span class="pt">a receita</span>: <span class="pt">Precisa de receita?</span> Kerro allergiasta aina: <span class="pt">Sou alérgico a…</span> (nainen: <span class="pt">alérgica</span>). Matkailijan tavallisin vaiva on ripuli, <span class="pt">a diarreia</span>.</p>
  <p>Espanjan <span class="es-sana" lang="es">receta</span> on portugaliksi <span class="pt">receita</span> ja <span class="es-sana" lang="es">urgencias</span> <span class="pt">pronto-socorro</span>.</p>
  <p class="ohje">Apteekissa Belo Horizontessa. Kuuntele ja toista.</p>
  <p class="s" data-h="asiakas" data-fi="Hyvää päivää. Onko teillä lääkettä ripuliin? Voin huonosti.">Boa tarde. Tem remédio pra diarreia? Tô passando mal.</p>
  <p class="s" data-h="apteekkari" data-fi="On. Oletko allerginen jollekin lääkkeelle?">Tem, sim. Você é alérgico a algum remédio?</p>
  <p class="s" data-h="asiakas" data-fi="Olen: olen allerginen dipyronille. Tarvitaanko resepti?">Sou, sim: sou alérgico à dipirona. Precisa de receita?</p>
  <p class="s" data-h="apteekkari" data-fi="Ei tarvita. Mutta jos tulee kuumetta, mene päivystykseen.">Não precisa. Mas com febre, vai pro pronto-socorro.</p>

  <p>Apteekissa lääkepussiin nidotaan lappu, jossa on ohjeet. Lue asiakkaan lappu.</p>
  <div class="dokumentti ficha" lang="pt-BR">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Farmácia</span></span><span class="ficha-otsikko"><span class="pt">Orientação ao cliente</span></span></div>
    <dl>
      <dt><span class="pt">Remédio</span></dt><dd><span class="pt">pra diarreia. Não tem dipirona.</span></dd>
      <dt><span class="pt">Tomar</span></dt><dd><span class="pt">1 comprimido depois de comer, 3 vezes por dia.</span></dd>
      <dt><span class="pt">Beber</span></dt><dd><span class="pt">muita água. Não beber cerveja nem chope.</span></dd>
      <dt><span class="pt">Receita</span></dt><dd><span class="pt">Não precisa de receita.</span></dd>
    </dl>
    <p class="ficha-huom"><span class="pt">Febre ou dor forte? Vá ao pronto-socorro.</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Apteekin lappu</h3>
    <p class="ohje">Kohdat 1–2: täydennä lapun avulla. Kohta 3: kirjoita, mitä sanot. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(resepti) <span class="pt">Precisa de</span> <span class="aukko" data-oikea="receita"></span> <span class="pt">pra esse remédio? – Não precisa.</span></p>
      <p>(päivystys) <span class="pt">Febre forte? Você vai pro</span> <span class="aukko" data-oikea="pronto-socorro"></span>.</p>
      <p>Kerro apteekkarille, että olet allerginen dipyronille (<span class="pt">dipirona</span>). Käytä sanaa <span class="pt">alérgico</span> tai <span class="pt">alérgica</span>: <span class="aukko" data-oikea="Sou alérgico à dipirona.|Sou alérgica à dipirona.|Eu sou alérgico à dipirona.|Eu sou alérgica à dipirona.|Sou alérgico a dipirona.|Sou alérgica a dipirona.|Eu sou alérgico a dipirona.|Eu sou alérgica a dipirona." data-lahes="Tenho alergia à dipirona.|Tenho alergia a dipirona.|Eu tenho alergia à dipirona.|Eu tenho alergia a dipirona." data-kohde="alérgico / alérgica"></span></p>
    </div>
  </div>
</section>

<!-- O7 Mesmo: sama, todella, juuri; outro kertaa → T7 (mesmo), T8 (käännös; siirretty tähän, oppija 14.12.) -->
<section class="osio" data-paikka="upa">
  <h2>Mesmo: sama, todella, juuri</h2>
  <p><span class="pt">Mesmo</span> on puheen yleissana, jolla on kolme tavallista merkitystä. Ensimmäinen on sama: <span class="pt">o mesmo remédio</span>, <span class="pt">a mesma farmácia</span>; tässä se taipuu (<span class="pt">mesmo</span>, <span class="pt">mesma</span>, <span class="pt">mesmos</span>, <span class="pt">mesmas</span>). Toinen on todella, oikeasti: <span class="pt">Bebeu mesmo!</span> (Joit todella!); tässä se ei taivu. Kolmas on juuri: <span class="pt">agora mesmo</span> (juuri nyt), <span class="pt">aqui mesmo</span> (juuri tässä), <span class="pt">Isso mesmo!</span> (Juuri niin!). <span class="pt">Outro</span> (toinen, jakso 12) on samanlainen sana: sen edessä ei ole <span class="pt">um</span>-sanaa: <span class="pt">outro chope</span>, <span class="pt">outra água</span>.</p>
  <p><span class="pt">Mesmo</span> on espanjan <span class="es-sana" lang="es">mismo</span>: <span class="es-sana" lang="es">lo mismo</span> = <span class="pt">o mesmo</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Onko se sama lääke kuin eilen? – Juuri niin.">É o mesmo remédio de ontem? – Isso mesmo.</li>
    <li class="s" data-fi="Sattuu juuri tähän, jalkaterään, ei jalkaan.">Dói aqui mesmo, no pé, não na perna.</li>
    <li class="s" data-fi="Haluatko toisen tuopin? – En, kiitos. Voin todella huonosti.">Quer outro chope? – Não, obrigado. Tô passando mal mesmo.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Mesmo vai mesma?</h3>
    <p class="ohje">Kirjoita <span class="pt">mesmo</span> tai <span class="pt">mesma</span>. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(sama) <span class="pt">Tô com a</span> <span class="aukko" data-oikea="mesma"></span> <span class="pt">dor de ontem.</span></p>
      <p>(todella) <span class="pt">Você tá passando mal</span> <span class="aukko" data-oikea="mesmo"></span><span class="pt">? – Tô, sim.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Eu caí e machuquei o pé.|Eu caí e me machuquei no pé.|Eu caí e machuquei meu pé.|Eu caí e machuquei o meu pé.|Caí e machuquei o pé.|Caí e me machuquei no pé.|Caí e machuquei meu pé.|Caí e machuquei o meu pé.|Eu caí e eu machuquei o pé.|Eu caí e eu me machuquei no pé."><p class="fi">Kaaduin ja loukkasin jalkani. (jalkaterä)</p><p class="s" data-fi="Kaaduin ja loukkasin jalkani.">Eu caí e machuquei o pé.</p></div>
    <div class="kaanna" data-oikea="Dói a barriga e eu tô com febre.|Dói a barriga e tô com febre.|Dói a barriga e eu estou com febre.|Dói a barriga e estou com febre.|Dói a barriga e eu tenho febre.|Dói a barriga e tenho febre.|Dói na barriga e eu tô com febre.|Dói na barriga e tô com febre.|Dói na barriga e eu estou com febre.|Dói na barriga e estou com febre.|Dói na barriga e eu tenho febre.|Dói na barriga e tenho febre.|Dói na minha barriga e eu tô com febre.|Dói na minha barriga e tô com febre.|Dói na minha barriga e eu estou com febre.|Dói na minha barriga e estou com febre.|Dói na minha barriga e eu tenho febre.|Dói na minha barriga e tenho febre.|A barriga dói e eu tô com febre.|A barriga dói e tô com febre.|A barriga dói e eu estou com febre.|A barriga dói e estou com febre.|A barriga dói e eu tenho febre.|A barriga dói e tenho febre.|Minha barriga dói e eu tô com febre.|Minha barriga dói e tô com febre.|Minha barriga dói e eu estou com febre.|Minha barriga dói e estou com febre.|Minha barriga dói e eu tenho febre.|Minha barriga dói e tenho febre.|A minha barriga dói e eu tô com febre.|A minha barriga dói e tô com febre.|A minha barriga dói e eu estou com febre.|A minha barriga dói e estou com febre.|A minha barriga dói e eu tenho febre.|A minha barriga dói e tenho febre.|Tá doendo a barriga e eu tô com febre.|Tá doendo a barriga e tô com febre.|Tá doendo a barriga e eu estou com febre.|Tá doendo a barriga e estou com febre.|Tá doendo a barriga e eu tenho febre.|Tá doendo a barriga e tenho febre.|Está doendo a barriga e eu tô com febre.|Está doendo a barriga e tô com febre.|Está doendo a barriga e eu estou com febre.|Está doendo a barriga e estou com febre.|Está doendo a barriga e eu tenho febre.|Está doendo a barriga e tenho febre.|A barriga tá doendo e eu tô com febre.|A barriga tá doendo e tô com febre.|A barriga tá doendo e eu estou com febre.|A barriga tá doendo e estou com febre.|A barriga tá doendo e eu tenho febre.|A barriga tá doendo e tenho febre.|A barriga está doendo e eu tô com febre.|A barriga está doendo e tô com febre.|A barriga está doendo e eu estou com febre.|A barriga está doendo e estou com febre.|A barriga está doendo e eu tenho febre.|A barriga está doendo e tenho febre.|Eu tô com febre e dói a barriga.|Eu tô com febre e dói na barriga.|Eu tô com febre e dói na minha barriga.|Eu tô com febre e a barriga dói.|Eu tô com febre e minha barriga dói.|Eu tô com febre e a minha barriga dói.|Eu tô com febre e tá doendo a barriga.|Eu tô com febre e está doendo a barriga.|Eu tô com febre e a barriga tá doendo.|Eu tô com febre e a barriga está doendo.|Tô com febre e dói a barriga.|Tô com febre e dói na barriga.|Tô com febre e dói na minha barriga.|Tô com febre e a barriga dói.|Tô com febre e minha barriga dói.|Tô com febre e a minha barriga dói.|Tô com febre e tá doendo a barriga.|Tô com febre e está doendo a barriga.|Tô com febre e a barriga tá doendo.|Tô com febre e a barriga está doendo.|Eu estou com febre e dói a barriga.|Eu estou com febre e dói na barriga.|Eu estou com febre e dói na minha barriga.|Eu estou com febre e a barriga dói.|Eu estou com febre e minha barriga dói.|Eu estou com febre e a minha barriga dói.|Eu estou com febre e tá doendo a barriga.|Eu estou com febre e está doendo a barriga.|Eu estou com febre e a barriga tá doendo.|Eu estou com febre e a barriga está doendo.|Estou com febre e dói a barriga.|Estou com febre e dói na barriga.|Estou com febre e dói na minha barriga.|Estou com febre e a barriga dói.|Estou com febre e minha barriga dói.|Estou com febre e a minha barriga dói.|Estou com febre e tá doendo a barriga.|Estou com febre e está doendo a barriga.|Estou com febre e a barriga tá doendo.|Estou com febre e a barriga está doendo.|Eu tenho febre e dói a barriga.|Eu tenho febre e dói na barriga.|Eu tenho febre e dói na minha barriga.|Eu tenho febre e a barriga dói.|Eu tenho febre e minha barriga dói.|Eu tenho febre e a minha barriga dói.|Eu tenho febre e tá doendo a barriga.|Eu tenho febre e está doendo a barriga.|Eu tenho febre e a barriga tá doendo.|Eu tenho febre e a barriga está doendo.|Tenho febre e dói a barriga.|Tenho febre e dói na barriga.|Tenho febre e dói na minha barriga.|Tenho febre e a barriga dói.|Tenho febre e minha barriga dói.|Tenho febre e a minha barriga dói.|Tenho febre e tá doendo a barriga.|Tenho febre e está doendo a barriga.|Tenho febre e a barriga tá doendo.|Tenho febre e a barriga está doendo.|Tô com dor de barriga e febre.|Tô com dor de barriga e com febre.|Tô com dor de barriga e tô com febre.|Tô com dor de barriga e estou com febre.|Tô com dor de barriga e eu tô com febre.|Tô com dor de barriga e eu estou com febre.|Tô com dor de barriga e tenho febre.|Tô com dor de barriga e eu tenho febre.|Estou com dor de barriga e febre.|Estou com dor de barriga e com febre.|Estou com dor de barriga e tô com febre.|Estou com dor de barriga e estou com febre.|Estou com dor de barriga e eu tô com febre.|Estou com dor de barriga e eu estou com febre.|Estou com dor de barriga e tenho febre.|Estou com dor de barriga e eu tenho febre.|Eu tô com dor de barriga e febre.|Eu tô com dor de barriga e com febre.|Eu tô com dor de barriga e tô com febre.|Eu tô com dor de barriga e estou com febre.|Eu tô com dor de barriga e eu tô com febre.|Eu tô com dor de barriga e eu estou com febre.|Eu tô com dor de barriga e tenho febre.|Eu tô com dor de barriga e eu tenho febre.|Eu estou com dor de barriga e febre.|Eu estou com dor de barriga e com febre.|Eu estou com dor de barriga e tô com febre.|Eu estou com dor de barriga e estou com febre.|Eu estou com dor de barriga e eu tô com febre.|Eu estou com dor de barriga e eu estou com febre.|Eu estou com dor de barriga e tenho febre.|Eu estou com dor de barriga e eu tenho febre.|Tenho dor de barriga e febre.|Tenho dor de barriga e tô com febre.|Tenho dor de barriga e estou com febre.|Tenho dor de barriga e eu tô com febre.|Tenho dor de barriga e eu estou com febre.|Tenho dor de barriga e tenho febre.|Tenho dor de barriga e eu tenho febre.|Eu tenho dor de barriga e febre.|Eu tenho dor de barriga e tô com febre.|Eu tenho dor de barriga e estou com febre.|Eu tenho dor de barriga e eu tô com febre.|Eu tenho dor de barriga e eu estou com febre.|Eu tenho dor de barriga e tenho febre.|Eu tenho dor de barriga e eu tenho febre.|Tô com febre e com dor de barriga.|Tô com febre e dor de barriga.|Estou com febre e com dor de barriga.|Estou com febre e dor de barriga.|Eu tô com febre e com dor de barriga.|Eu tô com febre e dor de barriga.|Eu estou com febre e com dor de barriga.|Eu estou com febre e dor de barriga.|Tenho febre e dor de barriga.|Eu tenho febre e dor de barriga.|Dói a minha barriga e eu tô com febre.|Dói a minha barriga e tô com febre.|Dói a minha barriga e eu estou com febre.|Dói a minha barriga e estou com febre.|Dói a minha barriga e eu tenho febre.|Dói a minha barriga e tenho febre.|Dói minha barriga e eu tô com febre.|Dói minha barriga e tô com febre.|Dói minha barriga e eu estou com febre.|Dói minha barriga e estou com febre.|Dói minha barriga e eu tenho febre.|Dói minha barriga e tenho febre.|Tô com febre e dói a minha barriga.|Tô com febre e dói minha barriga.|Eu tô com febre e dói a minha barriga.|Eu tô com febre e dói minha barriga.|Estou com febre e dói a minha barriga.|Estou com febre e dói minha barriga.|Eu estou com febre e dói a minha barriga.|Eu estou com febre e dói minha barriga.|Tenho febre e dói a minha barriga.|Tenho febre e dói minha barriga.|Eu tenho febre e dói a minha barriga.|Eu tenho febre e dói minha barriga.|Tô com dor na barriga e febre.|Tô com dor na barriga e com febre.|Estou com dor na barriga e febre.|Estou com dor na barriga e com febre.|Eu tô com dor na barriga e febre.|Eu tô com dor na barriga e com febre.|Eu estou com dor na barriga e febre.|Eu estou com dor na barriga e com febre."><p class="fi">Vatsaan sattuu, ja minulla on kuumetta.</p><p class="s" data-fi="Vatsaan sattuu, ja minulla on kuumetta.">Dói a barriga e eu tô com febre.</p></div>
    <div class="kaanna" data-oikea="Tem remédio pra dor de cabeça?|Tem remédio para dor de cabeça?|Tem um remédio pra dor de cabeça?|Tem um remédio para dor de cabeça?|Tem algum remédio pra dor de cabeça?|Tem algum remédio para dor de cabeça?|Vocês têm remédio pra dor de cabeça?|Vocês têm remédio para dor de cabeça?|Vocês têm um remédio pra dor de cabeça?|Vocês têm um remédio para dor de cabeça?|Vocês têm algum remédio pra dor de cabeça?|Vocês têm algum remédio para dor de cabeça?|Você tem remédio pra dor de cabeça?|Você tem remédio para dor de cabeça?|Você tem um remédio pra dor de cabeça?|Você tem um remédio para dor de cabeça?|Você tem algum remédio pra dor de cabeça?|Você tem algum remédio para dor de cabeça?|Cê tem remédio pra dor de cabeça?|Cê tem remédio para dor de cabeça?|Cê tem um remédio pra dor de cabeça?|Cê tem um remédio para dor de cabeça?|Cê tem algum remédio pra dor de cabeça?|Cê tem algum remédio para dor de cabeça?|O senhor tem remédio pra dor de cabeça?|O senhor tem remédio para dor de cabeça?|O senhor tem um remédio pra dor de cabeça?|O senhor tem um remédio para dor de cabeça?|O senhor tem algum remédio pra dor de cabeça?|O senhor tem algum remédio para dor de cabeça?|A senhora tem remédio pra dor de cabeça?|A senhora tem remédio para dor de cabeça?|A senhora tem um remédio pra dor de cabeça?|A senhora tem um remédio para dor de cabeça?|A senhora tem algum remédio pra dor de cabeça?|A senhora tem algum remédio para dor de cabeça?"><p class="fi">Onko teillä lääkettä päänsärkyyn?</p><p class="s" data-fi="Onko teillä lääkettä päänsärkyyn?">Tem remédio pra dor de cabeça?</p></div>
  </div>
</section>

<!-- O8 Ääntäminen: diftongit → T9 -->
<section class="osio">
  <h2>Ääntäminen: diftongit</h2>
  <p>Diftongi on kaksi vokaalia samassa tavussa; toinen on lyhyt i tai u. Tämän jakson sanoissa niitä on paljon: <span class="pt">dói</span>, <span class="pt">doeu</span>, <span class="pt">caiu</span>, <span class="pt">machuquei</span>, <span class="pt">receita</span>. Nasaalidiftongi soi nenässä: <span class="pt">mão</span>, <span class="pt">pão</span>, <span class="pt">mãe</span>. Monikossa nasaalidiftongin perään tulee usein vain -s: <span class="pt">mão</span> → <span class="pt">mãos</span>, <span class="pt">mãe</span> → <span class="pt">mães</span>. Osa -ão-sanoista vaihtaa diftongin: <span class="pt">pão</span> → <span class="pt">pães</span>.</p>
  <ul class="esim">
    <li class="s">dói</li>
    <li class="s">doeu</li>
    <li class="s">caiu</li>
    <li class="s">machuquei</li>
    <li class="s">receita</li>
    <li class="s">mão</li>
    <li class="s">mãos</li>
    <li class="s">pães</li>
  </ul>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>9. Kuuntele ja kirjoita</h3>
    <p class="ohje">Kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Eu caí e machuquei a mão."></div>
    <div class="sanelu" data-puhu="Toma o remédio e descansa um pouco."></div>
  </div>
</section>

<!-- O9 Puhu -->
<section class="osio" data-paikka="upa">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Lääkärissä ja apteekissa</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen. Avaa malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Onde dói?</span></summary>
      <p class="s" data-fi="Päähän sattuu, ja minulla on kuumetta.">Dói a cabeça, e eu tô com febre.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que aconteceu?</span></summary>
      <p class="s" data-fi="Kaaduin kadulla ja loukkasin jalkateräni.">Eu caí na rua e machuquei o pé.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você é alérgico a algum remédio?</span></summary>
      <p class="s" data-fi="En, en ole allerginen lääkkeille.">Não, eu não sou alérgico a remédio.</p>
    </details>
  </div>
</section>

<!-- O10 Kulttuuri (kaksi virkettä; pitkä teksti Treinossa) ja loppu -->
<aside class="kulttuuri" data-paikka="upa">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Terveydenhuolto Brasiliassa: SUS ja UPA</h3>
  <figure class="kuva" data-kuva="upa"></figure>
  <p><b>SUS</b> (<span class="pt">Sistema Único de Saúde</span>) on Brasilian julkinen terveydenhuolto, joka on tarkoitettu ilmaiseksi kaikille maassa oleville, myös ulkomaalaisille. Kiireelliseen apuun on <span class="pt">UPA</span>, joka on auki ympäri vuorokauden; hätänumerot ovat 190 poliisi, 192 ambulanssi (<span class="pt">SAMU</span>) ja 193 palokunta.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="upa">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l18">
      <li>Osaan sanoa, mihin sattuu: <span class="pt">Dói a cabeça</span>, <span class="pt">Tô com dor de garganta</span>.</li>
      <li>Osaan kertoa oireista: <span class="pt">Tô com febre</span>, <span class="pt">Tô passando mal</span>, <span class="pt">Tô enjoado</span>.</li>
      <li>Osaan kertoa tapaturman perfektillä: <span class="pt">Caí e machuquei o pé</span>.</li>
      <li>Osaan asioida apteekissa ja päivystyksessä: <span class="pt">remédio</span>, <span class="pt">receita</span>, <span class="pt">Sou alérgico a…</span></li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l18-treino, G7): 28 kohdetta jakson sanoista (kehonosat 6 (sanapankki), kipu ja oireet 6, tapaturma ja lepo 6,
     apteekki ja päivystys 6, käännös 4) + kertaus 10 (l17 6, l15 3, l11 1) = 38. Kaikki kirjoitetaan.
     Oppija 14.12.: käännöksistä pois Tr25 (Mihin sattuu?) ja Tr27 (voin huonosti ja oksettaa); Tr26 hyväksyy myös dói no.
     Tottakain arvio l18: vihjeet Tr11 (yksi sana), Tr12 (passar mal) ja Tr28 (ei UPA); muunnelmat Tr26, Tr28, Tr29.
     R5 hyväksyy myös oikean kirjoitusasun louro. Ei arvioitu: kehokuva (alussa; joelho → perna, ”Eu abracei o poste.”
     säilyy), teemasanasto, kotitehtävä ja kulttuuri (lopussa). */
  treino: `
<p class="ohje">Alussa Marina tutkii Jayn kehokuvassa. Harjoitusten jälkeen kerrataan jaksojen 17, 15 ja 11 sanoja, ja sivun lopussa ovat teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio" data-paikka="upa">
  <h2>Mihin sattuu? Marina tutkii Jayn</h2>
  <p class="ohje">Napauta kehon osaa, niin Jay kertoo, mihin sattuu ja miksi (perfektillä). Paina sitten ”Marina kysyy”: Marina kysyy, sattuuko johonkin, ja sinä näytät kohdan.</p>
  <div class="keho" data-h="jay" data-kysyja="marina">
    <p data-osa="cabeca" data-nimi="a cabeça" data-fi="Pää on kipeä. Join liikaa olutta.">Dói a cabeça. Eu bebi chope demais.</p>
    <p data-osa="garganta" data-nimi="a garganta" data-fi="Kurkku on kipeä. Lauloin koko yön.">Dói a garganta. Eu cantei a noite toda.</p>
    <p data-osa="barriga" data-nimi="a barriga" data-fi="Vatsaan sattuu. Söin kaksikymmentä juustoleipää.">Dói a barriga. Eu comi vinte pães de queijo.</p>
    <p data-osa="braco" data-nimi="o braço" data-fi="Käsivarteen sattuu. Halasin lyhtypylvästä.">Dói o braço. Eu abracei o poste.</p>
    <p data-osa="mao" data-nimi="a mão" data-fi="Käteen sattuu. Vilkutin Andersonille koko aamun.">Dói a mão. Eu acenei pro Anderson a manhã toda.</p>
    <p data-osa="perna" data-nimi="a perna" data-fi="Jalkaan sattuu. Kaaduin mäellä.">Dói a perna. Eu caí no morro.</p>
    <p data-osa="pe" data-nimi="o pé" data-fi="Jalkaterään sattuu. Tanssin pöydän päällä.">Dói o pé. Eu dancei em cima da mesa.</p>
  </div>
</section>

<section class="osio" data-paikka="upa">
  <h2>Jakso 18: kipu, oireet, tapaturma ja apteekki</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Kehonosat</h3>
    <p class="ohje">Kirjoita kehonosa sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="barriga, cabeça, costas, garganta, braço, perna, mão, dente">
      <p>(vatsa) <span class="pt">Comi muito feijão no almoço: dói a</span> <span class="aukko" data-oikea="barriga"></span>.</p>
      <p>(pää) <span class="pt">Tô com dor de</span> <span class="aukko" data-oikea="cabeça"></span> <span class="pt">e febre.</span></p>
      <p>(selkä) <span class="pt">Doem as</span> <span class="aukko" data-oikea="costas"></span> <span class="pt">depois do trabalho.</span></p>
      <p>(kurkku) <span class="pt">Falei a noite toda na festa: dói a</span> <span class="aukko" data-oikea="garganta"></span>.</p>
      <p>(käsivarsi) <span class="pt">Caí e machuquei o</span> <span class="aukko" data-oikea="braço"></span> <span class="pt">direito.</span></p>
      <p>(jalka, koko jalka) <span class="pt">A</span> <span class="aukko" data-oikea="perna"></span> <span class="pt">dói muito depois do jogo.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Kipu ja oireet</h3>
    <p class="ohje">Kirjoita sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(doer; monikko) <span class="aukko" data-oikea="Doem"></span> <span class="pt">os pés depois da festa.</span></p>
      <p>(doer; perfekti) <span class="pt">Ontem</span> <span class="aukko" data-oikea="doeu"></span> <span class="pt">a cabeça o dia todo.</span></p>
      <p>(kipu) <span class="pt">Eu tenho muita</span> <span class="aukko" data-oikea="dor"></span> <span class="pt">nas costas.</span></p>
      <p>(kuume) <span class="pt">O meu filho tá com</span> <span class="aukko" data-oikea="febre"></span><span class="pt">: trinta e nove graus!</span></p>
      <p>(pahoinvoiva, yksi sana; nainen) <span class="pt">Ela tá</span> <span class="aukko" data-oikea="enjoada" data-lahes="passando mal" data-kohde="enjoada"></span> <span class="pt">no ônibus.</span></p>
      <p>(voida huonosti, <span class="pt">passar mal</span>; minä, nyt) <span class="pt">Hoje eu tô</span> <span class="aukko" data-oikea="passando mal" data-lahes="mal|enjoado|enjoada" data-kohde="passando mal"></span><span class="pt">. Vou ficar em casa.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Tapaturma ja lepo</h3>
    <p class="ohje">Kirjoita verbi perfektissä tai käskynä. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Eles</span> <span class="aukko" data-oikea="caíram"></span> <span class="pt">na rua ontem.</span> (cair)</p>
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="caiu"></span> <span class="pt">da bicicleta?</span> (cair)</p>
      <p><span class="pt">Eu me</span> <span class="aukko" data-oikea="machuquei"></span> <span class="pt">no jogo.</span> (machucar)</p>
      <p><span class="pt">O meu pai</span> <span class="aukko" data-oikea="machucou"></span> <span class="pt">as costas.</span> (machucar)</p>
      <p><span class="pt">Ontem eu</span> <span class="aukko" data-oikea="descansei"></span> <span class="pt">o dia todo.</span> (descansar)</p>
      <p><span class="aukko" data-oikea="Descansa"></span> <span class="pt">um pouco, Jay!</span> (descansar, puhekielen käsky)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Apteekki ja päivystys</h3>
    <p class="ohje">Kirjoita sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(lääke) <span class="pt">Esse</span> <span class="aukko" data-oikea="remédio"></span> <span class="pt">é pra febre.</span></p>
      <p>(resepti) <span class="pt">O médico me deu uma</span> <span class="aukko" data-oikea="receita"></span>.</p>
      <p>(päivystys) <span class="pt">Ele caiu e foi pro</span> <span class="aukko" data-oikea="pronto-socorro"></span>.</p>
      <p>(allerginen; nainen) <span class="pt">Ela é</span> <span class="aukko" data-oikea="alérgica"></span> <span class="pt">a esse remédio.</span></p>
      <p>(ripuli) <span class="pt">Aquela comida me deu</span> <span class="aukko" data-oikea="diarreia"></span>.</p>
      <p>(sama; feminiini) <span class="pt">É a</span> <span class="aukko" data-oikea="mesma"></span> <span class="pt">farmácia de ontem.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Dói o dente.|O dente dói.|Dói o meu dente.|Dói meu dente.|Meu dente dói.|O meu dente dói.|Dói no dente.|Dói no meu dente.|Tô com dor de dente.|Estou com dor de dente.|Eu tô com dor de dente.|Eu estou com dor de dente.|Tenho dor de dente.|Eu tenho dor de dente.|Tá doendo o dente.|Está doendo o dente.|O dente tá doendo.|O dente está doendo.|Meu dente tá doendo.|Meu dente está doendo.|O meu dente tá doendo.|O meu dente está doendo.|Tá doendo o meu dente.|Está doendo o meu dente.|Tá doendo meu dente.|Está doendo meu dente."><p class="fi">Hampaaseen sattuu.</p><p class="s" data-fi="Hampaaseen sattuu.">Dói o dente.</p></div>
    <div class="kaanna" data-oikea="Onde fica o pronto-socorro?|Onde é o pronto-socorro?|Onde está o pronto-socorro?|Onde tá o pronto-socorro?|O pronto-socorro fica onde?|O pronto-socorro é onde?|O pronto-socorro está onde?|O pronto-socorro tá onde?|Cadê o pronto-socorro?|Onde tem um pronto-socorro?|Onde tem pronto-socorro?|Onde que fica o pronto-socorro?|Onde fica um pronto-socorro?|Onde é que fica o pronto-socorro?" data-lahes="Onde fica a UPA?|Onde é a UPA?|Onde está a UPA?|Onde tá a UPA?|A UPA fica onde?|A UPA é onde?|A UPA está onde?|A UPA tá onde?|Cadê a UPA?|Onde tem uma UPA?|Onde tem UPA?|Onde que fica a UPA?" data-kohde="pronto-socorro"><p class="fi">Missä on päivystys? (jakson sana, ei nimeä UPA)</p><p class="s" data-fi="Missä on päivystys?">Onde fica o pronto-socorro?</p></div>
    <div class="kaanna" data-oikea="Precisa de receita pra esse remédio?|Precisa de receita pra este remédio?|Precisa de receita para esse remédio?|Precisa de receita para este remédio?|Precisa receita pra esse remédio?|Precisa receita pra este remédio?|Precisa receita para esse remédio?|Precisa receita para este remédio?|Esse remédio precisa de receita?|Este remédio precisa de receita?|Esse remédio precisa receita?|Este remédio precisa receita?|Pra esse remédio precisa de receita?|Pra este remédio precisa de receita?|Para esse remédio precisa de receita?|Para este remédio precisa de receita?|Pra esse remédio precisa receita?|Pra este remédio precisa receita?|Para esse remédio precisa receita?|Para este remédio precisa receita?|Precisa de uma receita pra esse remédio?|Precisa de uma receita pra este remédio?"><p class="fi">Tarvitaanko tähän lääkkeeseen resepti?</p><p class="s" data-fi="Tarvitaanko tähän lääkkeeseen resepti?">Precisa de receita pra esse remédio?</p></div>
    <div class="kaanna" data-oikea="Machuquei o braço.|Machuquei meu braço.|Machuquei o meu braço.|Eu machuquei o braço.|Eu machuquei meu braço.|Eu machuquei o meu braço.|Me machuquei no braço.|Eu me machuquei no braço."><p class="fi">Loukkasin käsivarteni.</p><p class="s" data-fi="Loukkasin käsivarteni.">Machuquei o braço.</p></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 17, 15 ja 11</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Mitä tapahtui? (jakso 17)</h3>
    <p class="ohje">Kirjoita oikea muoto tai sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(sumir) <span class="pt">O Jay</span> <span class="aukko" data-oikea="sumiu"></span><span class="pt">! Ninguém sabe onde ele tá.</span></p>
      <p>(joku) <span class="aukko" data-oikea="Alguém"></span> <span class="pt">viu o meu celular?</span></p>
      <p>(perder; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="perdi"></span> <span class="pt">a carteira no ônibus.</span></p>
      <p>(acontecer) <span class="pt">O que</span> <span class="aukko" data-oikea="aconteceu"></span> <span class="pt">com você?</span></p>
      <p>(vaaleatukkainen) <span class="pt">Ele é alto,</span> <span class="aukko" data-oikea="loiro|louro"></span> <span class="pt">e tem barba.</span></p>
      <p>(poliisi) <span class="pt">Liga pra</span> <span class="aukko" data-oikea="polícia"></span>!</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Kotona ja kaupassa (jaksot 15 ja 11)</h3>
    <p class="ohje">Kirjoita oikea sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(lautanen) <span class="pt">Cuidado, o</span> <span class="aukko" data-oikea="prato"></span> <span class="pt">tá quente!</span></p>
      <p>(ole kuin kotonasi) <span class="pt">Fica à</span> <span class="aukko" data-oikea="vontade"></span><span class="pt">, Jay!</span></p>
      <p>(älä huoli, minä hoidan) <span class="pt">Pode</span> <span class="aukko" data-oikea="deixar"></span><span class="pt">: eu lavo os copos.</span></p>
      <p>(parempi) <span class="pt">Esse remédio é</span> <span class="aukko" data-oikea="melhor"></span> <span class="pt">do que o outro.</span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: lääkärissä</h2>
  <div class="teema" data-otsikko="Lääkärissä" data-sanat="cabeça,barriga,costas,garganta,dente,mão,perna,pé,braço,doer,dor,febre,passar mal,enjoado,machucar,cair,alérgico,diarreia,remédio,pronto-socorro,receita,descansar,mesmo"></div>
</section>

<section class="osio" data-paikka="upa">
  <div class="kotitehtava" data-id="l18">
    <h3>Kotitehtävä</h3>
    <p>Täytä potilaskortti Jayn tai oman tapaturmasi mukaan; se tallentuu tähän selaimeen. Kerro sitten 4–5 lauseella tapaturma perfektillä ja sano se ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l18-ficha" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">Ficha da UPA</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Nome</span> <input name="nimi" placeholder="Jay"></label>
        <label><span class="pt">O que dói?</span> <input name="kipu" placeholder="Dói a cabeça."></label>
        <label><span class="pt">O que aconteceu?</span> <input name="tapahtui" placeholder="Eu caí no morro."></label>
        <label><span class="pt">Febre?</span> <input name="kuume" placeholder="Não."></label>
        <label><span class="pt">Alérgico a…?</span> <input name="allergia" placeholder="Não."></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Eilen kaaduin kadulla.">Ontem eu caí na rua.</p>
      <p class="s" data-fi="Loukkasin jalkateräni ja käteni.">Machuquei o pé e a mão.</p>
      <p class="s" data-fi="Sattui kovasti, joten menin päivystykseen.">Doeu muito, então eu fui pro pronto-socorro.</p>
      <p class="s" data-fi="Nyt minun pitää levätä.">Agora eu preciso descansar.</p>
    </details>
  </div>
</section>

<!-- Kulttuuri (pitkä teksti; oppitunnilla kaksi virkettä) -->
<aside class="kulttuuri" data-paikka="upa">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Terveydenhuolto Brasiliassa: SUS ja UPA</h3>
  <figure class="kuva" data-kuva="upa"></figure>
  <p><b>SUS</b> eli <span class="pt">Sistema Único de Saúde</span> (”yhtenäinen terveysjärjestelmä”) on Brasilian julkinen terveydenhuolto. Se perustettiin 1988 vahvistetun perustuslain pohjalta, ja se on tarkoitettu kaikille maassa oleville ilmaiseksi, myös ulkomaalaisille. Rinnalla toimii yksityinen terveydenhuolto, johon moni ostaa vakuutuksen (<span class="pt">plano de saúde</span>).</p>
  <p>Tavallinen sairaus hoidetaan lähimmällä terveysasemalla, joka on <span class="pt">UBS</span> (perusterveysasema, myös <span class="pt">posto de saúde</span>). Kiireellisempään apuun on <span class="pt">UPA</span>, ympärivuorokautinen julkinen päivystys. Siellä hoitaja arvioi ensin, kuinka kiireellinen potilaan tila on, ja vakavat tapaukset menevät ensin.</p>
  <p>Hätänumerot ovat Brasiliassa lyhyitä: <b>190</b> poliisi, <b>192</b> ambulanssi (<span class="pt">SAMU</span>) ja <b>193</b> palokunta. Lääkkeitä saa apteekista (<span class="pt">farmácia</span>), ja farmaseutti neuvoo pienissä vaivoissa.</p>
  <p><b>Tarinassa:</b> Marina on sairaanhoitaja (<span class="pt">enfermeira</span>) ja työskentelee UPAssa. Hän tutkii Jayn nopeasti: kuume mitataan, suu tarkistetaan ja potilas lähetetään lepäämään.</p>
</aside>
`
});
