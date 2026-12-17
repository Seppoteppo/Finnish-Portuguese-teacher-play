/* Jakso 13: Perheen arki. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l13, ja sen sitova ”Tottakain arvio l13 ja pääistunnon linjaus”;
   sanat docs/UUDISTUS_TREMBAO_SANAT.md, l13): opetuslohkot O1–O9, kunkin perässä tehtävä T1–T9 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogin 22 äänitettyä repliikkiä ennallaan (XTTS); kaksi uutta repliikkiä (Walker mies1,
   Jay mies0) Jayn ”Ah, entendi!” -repliikin jälkeen. Walkerin seuraa ei nimetä (pääistunto). Kellotaulu, teemasanasto,
   kotitehtävä ja pitkä kulttuuriteksti ovat Treinossa. */
Kurssi.lisaa({
  id: 'l13',
  lyhyt: '13',
  jakso: 'Jakso 13',
  otsikko: 'Päivärutiini: refleksiiviverbit',
  lahde: 'Aihe: päivärutiini, vieraana, jalkapallo · Kielioppi: refleksiiviverbit · Ääntäminen: vokaalien kertaus',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, kotona Belo Horizontessa' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, opettelee portugalia' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti, eläkkeellä oleva sosiaalityöntekijä' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä, eläkkeellä oleva professori; pilates, kalastus ja huuliharppu' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli; jakaa naapureille postin joka päivä' }
  },

  aiheet: ['aika', 'toiminta', 'vapaa', 'koti', 'ihmiset'],
  uudistettu: true,

  /* Jäädytetyt 23 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l13). Avain = rivin pääsana: lembrar-se = rivi ”lembrar-se (de)”,
     torcer = rivi ”torcer (para)”. todo mundo -kupla on l16.js:ssä (avainta ei lisätä toista kertaa). */
  sanasto: [
    'acordar', 'levantar-se', 'sentar-se', 'sentir-se', 'lembrar-se', 'tomar banho', 'café da manhã', 'jantar', 'começar',
    'cedo', 'sempre', 'nunca', 'às vezes', 'todo dia', 'todo mundo', 'toalha', 'assistir', 'jogo', 'time', 'dormir',
    'depois', 'torcer', 'gol'
  ],

  sanat: {
    'jantar': { fi: 'syödä illallista; illallinen', aa: 'zhã-TAH', ipa: '[ʒɐ̃ˈtah]', sl: 'verbi, perusmuoto; substantiivi, maskuliini', huom: 'o jantar = illallinen; a gente {janta} = syömme illallista' },
    // dialogi
    'dos': { fi: '-sta, -stä (maskuliinin monikko)', aa: 'dus', ipa: '[dus]', sl: 'prepositio + artikkeli', huom: '{de} + {os}' },
    'das': { fi: '-sta, -stä (feminiinin monikko)', aa: 'das', ipa: '[das]', sl: 'prepositio + artikkeli', huom: '{de} + {as}' },
    'horas': { fi: 'tunnit; kello', aa: 'O-ras', ipa: '[ˈɔɾɐs]', sl: 'substantiivi, feminiini, monikko', huom: '”São sete horas” = kello on seitsemän' },
    'acordada': { fi: 'hereillä (feminiinisanan edellä)', aa: 'a-koh-DA-da', ipa: '[akohˈdadɐ]', sl: 'adjektiivi', huom: 'maskuliini ”acordado”' },
    'levanta': { fi: 'nostaa; nousee ylös', aa: 'le-VÃ-ta', ipa: '[leˈvɐ̃tɐ]', sl: 'verbi {levantar-se}', huom: '”você se levanta” = sinä nouset' },
    'levanto': { fi: 'minä nousen', aa: 'le-VÃ-tu', ipa: '[leˈvɐ̃tu]', sl: 'verbi {levantar-se}' },
    'levantam': { fi: 'he nousevat; te nousette', aa: 'le-VÃ-tãu', ipa: '[leˈvɐ̃tɐ̃w]', sl: 'verbi {levantar-se}' },
    'levantar-se': { fi: 'nousta ylös', aa: 'le-vã-TAH-si', ipa: '[levɐ̃ˈtahsi]', sl: 'refleksiiviverbi, perusmuoto', huom: 'eu {me} levanto, você {se} levanta; kirjakielessä myös nós nos {levantamos}' },
    'às': { fi: 'kello (aikaa ilmaistaessa); -lle (feminiinin monikko)', aa: 'as', ipa: '[as]', sl: 'prepositio + artikkeli', huom: '{a} + {as}; ”às seis” = kuudelta' },
    'toma': { fi: 'ottaa; juo; syö (aamiaista)', aa: 'TÕ-ma', ipa: '[ˈtõmɐ]', sl: 'verbi {tomar}', huom: '”tomar café” = juoda kahvia, syödä aamiaista' },
    'pilates': { fi: 'pilates', aa: 'pi-LA-tsis', ipa: '[piˈlatʃis]', sl: 'substantiivi, maskuliini' },
    'fazer pilates': { fi: 'tehdä pilatesta', aa: 'fa-ZEH pi-LA-tsis', ipa: '[faˈzeh piˈlatʃis]', sl: 'ilmaus' },
    'vezes': { fi: 'kertaa', aa: 'VE-zis', ipa: '[ˈvezis]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {vez}' },
    'três vezes por semana': { fi: 'kolme kertaa viikossa', aa: 'TREZ VE-zis poh se-MÃ-na', ipa: '[tɾez ˈvezis poh seˈmɐ̃nɐ]', sl: 'ilmaus' },
    'sente': { fi: 'tuntee; hän tuntee', aa: 'SẼ-tsi', ipa: '[ˈsẽtʃi]', sl: 'verbi {sentir}', huom: 'olosta refleksiivinä, perusmuoto {sentir-se}: ele se sente jovem = hän tuntee itsensä nuoreksi' },
    'sinto': { fi: 'minä tunnen', aa: 'SĨ-tu', ipa: '[ˈsĩtu]', sl: 'verbi {sentir}', huom: 'e muuttuu i:ksi eu-muodossa; olosta refleksiivinä, perusmuoto {sentir-se}: eu me sinto bem' },
    'sentir-se': { fi: 'tuntea olonsa', aa: 'sẽ-TSIH-si', ipa: '[sẽˈtʃihsi]', sl: 'refleksiiviverbi, perusmuoto', huom: '”Eu me sinto bem” = minulla on hyvä olo' },
    'dorme': { fi: 'nukkuu; sinä nukut', aa: 'DOH-mi', ipa: '[ˈdɔhmi]', sl: 'verbi {dormir}' },
    'durmo': { fi: 'minä nukun', aa: 'DUH-mu', ipa: '[ˈduhmu]', sl: 'verbi {dormir}' },
    'deito': { fi: 'minä menen makuulle', aa: 'DEI-tu', ipa: '[ˈdejtu]', sl: 'verbi {deitar-se}' },
    'deita': { fi: 'menee makuulle', aa: 'DEI-ta', ipa: '[ˈdejtɐ]', sl: 'verbi {deitar-se}' },
    'deitam': { fi: 'he menevät makuulle; te menette', aa: 'DEI-tãu', ipa: '[ˈdejtɐ̃w]', sl: 'verbi {deitar-se}' },
    'deitar': { fi: 'laittaa makuulle', aa: 'dei-TAH', ipa: '[dejˈtah]', sl: 'verbi, perusmuoto', huom: 'tavallisesti {deitar-se}' },
    'deitar-se': { fi: 'mennä makuulle, mennä nukkumaan', aa: 'dei-TAH-si', ipa: '[dejˈtahsi]', sl: 'refleksiiviverbi, perusmuoto', huom: 'eu {me} deito' },
    'onze': { fi: 'yksitoista', aa: 'Õ-zi', ipa: '[ˈõzi]', sl: 'lukusana' },
    'duas': { fi: 'kaksi (feminiinisanan edellä)', aa: 'DU-as', ipa: '[ˈduɐs]', sl: 'lukusana', huom: 'maskuliini {dois}; ”às duas” = kahdelta' },
    'lembro': { fi: 'minä muistan', aa: 'LẼ-bru', ipa: '[ˈlẽbɾu]', sl: 'verbi {lembrar-se}', huom: '”eu me lembro” = minä muistan' },
    'lembrar-se': { fi: 'muistaa', aa: 'lẽ-BRAH-si', ipa: '[lẽˈbɾahsi]', sl: 'refleksiiviverbi, perusmuoto', huom: 'espanjaksi ”acordarse”; portugaliksi {acordar} = herätä!' },
    'entrego': { fi: 'minä jaan, luovutan', aa: 'ẽ-TRE-gu', ipa: '[ẽˈtɾeɡu]', sl: 'verbi {entregar}' },
    'entrega': { fi: 'jakaa, luovuttaa', aa: 'ẽ-TRE-ga', ipa: '[ẽˈtɾɛɡɐ]', sl: 'verbi {entregar}' },
    'cartas': { fi: 'kirjeet', aa: 'KAH-tas', ipa: '[ˈkahtɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {carta}' },
    'carta': { fi: 'kirje', aa: 'KAH-ta', ipa: '[ˈkahtɐ]', sl: 'substantiivi, feminiini' },
    'carteiro': { fi: 'postinkantaja', aa: 'kah-TEI-ru', ipa: '[kahˈtejɾu]', sl: 'substantiivi, maskuliini' },
    'vizinho': { fi: 'naapuri', aa: 'vi-ZĨ-nju', ipa: '[viˈzĩɲu]', sl: 'substantiivi, maskuliini', huom: 'nainen ”vizinha”' },
    'vizinhos': { fi: 'naapurit', aa: 'vi-ZĨ-njus', ipa: '[viˈzĩɲus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {vizinho}' },
    'bairro': { fi: 'kaupunginosa, naapurusto', aa: 'BAI-hu', ipa: '[ˈbajhu]', sl: 'substantiivi, maskuliini' },
    'veste': { fi: 'pukee; pukeutuu', aa: 'VES-tsi', ipa: '[ˈvɛstʃi]', sl: 'verbi {vestir-se}' },
    'vestir-se': { fi: 'pukeutua', aa: 'ves-TSIH-si', ipa: '[vesˈtʃihsi]', sl: 'refleksiiviverbi, perusmuoto', huom: 'eu {me} visto, você {se} veste' },
    'vestimos': { fi: 'me pukeudumme', aa: 'ves-TSI-mus', ipa: '[vesˈtʃimus]', sl: 'verbi {vestir-se}' },
    'pega': { fi: 'ottaa, tarttuu', aa: 'PE-ga', ipa: '[ˈpɛɡɐ]', sl: 'verbi {pegar}', huom: 'espanjan ansa: espanjassa ”pegar” = lyödä, liimata; portugalissa ”ottaa, napata”' },
    'sai': { fi: 'lähtee', aa: 'SAI', ipa: '[saj]', sl: 'verbi {sair}' },
    'saio': { fi: 'minä lähden', aa: 'SAI-u', ipa: '[ˈsaju]', sl: 'verbi {sair}' },
    'conheço': { fi: 'minä tunnen', aa: 'ko-NJE-su', ipa: '[koˈɲesu]', sl: 'verbi {conhecer}' },
    'ando': { fi: 'minä kävelen', aa: 'Ã-du', ipa: '[ˈɐ̃du]', sl: 'verbi {andar}', huom: '”andar rápido” = kävellä nopeasti' },
    'converso': { fi: 'minä juttelen', aa: 'kõ-VEH-su', ipa: '[kõˈvɛhsu]', sl: 'verbi {conversar}' },
    'cozinho': { fi: 'minä laitan ruokaa', aa: 'ko-ZĨ-nju', ipa: '[koˈzĩɲu]', sl: 'verbi {cozinhar}' },
    'cozinhar': { fi: 'laittaa ruokaa', aa: 'ko-zĩ-NJAH', ipa: '[kozĩˈɲah]', sl: 'verbi, perusmuoto' },
    'divirto': { fi: 'minä pidän hauskaa', aa: 'di-VIH-tu', ipa: '[dʒiˈvihtu]', sl: 'verbi {divertir-se}' },
    'diverte': { fi: 'pitää hauskaa; hauskuuttaa', aa: 'di-VEH-tsi', ipa: '[dʒiˈvɛhtʃi]', sl: 'verbi {divertir-se}' },
    'divertir-se': { fi: 'pitää hauskaa', aa: 'di-veh-TSIH-si', ipa: '[dʒivehˈtʃihsi]', sl: 'refleksiiviverbi, perusmuoto', huom: 'eu {me} divirto' },
    'pesco': { fi: 'minä kalastan', aa: 'PES-ku', ipa: '[ˈpesku]', sl: 'verbi {pescar}' },
    'pesca': { fi: 'kalastaa', aa: 'PES-ka', ipa: '[ˈpɛskɐ]', sl: 'verbi {pescar}' },
    'pescar': { fi: 'kalastaa', aa: 'pes-KAH', ipa: '[pesˈkah]', sl: 'verbi, perusmuoto' },
    'toco': { fi: 'minä soitan', aa: 'TO-ku', ipa: '[ˈtoku]', sl: 'verbi {tocar}' },
    'tocar gaita': { fi: 'soittaa huuliharppua', aa: 'to-KAH GAI-ta', ipa: '[toˈkah ˈɡajtɐ]', sl: 'ilmaus' },
    'gaita': { fi: 'huuliharppu', aa: 'GAI-ta', ipa: '[ˈɡajtɐ]', sl: 'substantiivi, feminiini', huom: 'myös ”gaita de boca”' },
    'preguiçoso': { fi: 'laiska; laiskuri', aa: 'pre-gi-SO-zu', ipa: '[pɾeɡiˈsozu]', sl: 'adjektiivi, substantiivi, maskuliini', huom: 'feminiini ”preguiçosa”' },
    'sei': { fi: 'minä tiedän', aa: 'SEI', ipa: '[sej]', sl: 'verbi {saber}' },
    'sentam': { fi: 'he istuutuvat; te istuudutte', aa: 'SẼ-tãu', ipa: '[ˈsẽtɐ̃w]', sl: 'verbi {sentar-se}' },
    'senta': { fi: 'istuutuu; istu!', aa: 'SẼ-ta', ipa: '[ˈsẽtɐ]', sl: 'verbi {sentar-se}', huom: 'puhekielessä myös käsky: ”senta aí!”' },
    'sentar-se': { fi: 'istuutua', aa: 'sẽ-TAH-si', ipa: '[sẽˈtahsi]', sl: 'refleksiiviverbi, perusmuoto', huom: 'eu {me} sento' },
    'tomo': { fi: 'minä otan; minä juon', aa: 'TO-mu', ipa: '[ˈtomu]', sl: 'verbi {tomar}' },
    'leio': { fi: 'minä luen', aa: 'LEI-u', ipa: '[ˈleju]', sl: 'verbi {ler}' },
    'filmes': { fi: 'elokuvat', aa: 'FIU-mis', ipa: '[ˈfiwmis]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {filme}' },
    'ver filmes': { fi: 'katsoa elokuvia', aa: 'VEH FIU-mis', ipa: '[veh ˈfiwmis]', sl: 'ilmaus' },
    'vê': { fi: 'näkee; sinä näet', aa: 'VE', ipa: '[ve]', sl: 'verbi {ver}', huom: '”a gente se vê” = nähdään' },
    'amam': { fi: 'he rakastavat', aa: 'Ã-mãu', ipa: '[ˈɐ̃mɐ̃w]', sl: 'verbi {amar}' },
    'chamar-se': { fi: 'olla nimeltään', aa: 'sha-MAH-si', ipa: '[ʃaˈmahsi]', sl: 'refleksiiviverbi, perusmuoto', huom: 'eu {me} chamo' },
    'escovar': { fi: 'harjata', aa: 'es-ko-VAH', ipa: '[eskoˈvah]', sl: 'verbi, perusmuoto' },
    'dentes': { fi: 'hampaat', aa: 'DẼ-tsis', ipa: '[ˈdẽtʃis]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {dente}' },
    'escovar os dentes': { fi: 'harjata hampaat', aa: 'es-ko-VAH uz DẼ-tsis', ipa: '[eskoˈvah uz ˈdẽtʃis]', sl: 'ilmaus' },
    'almoçar': { fi: 'syödä lounas', aa: 'au-mo-SAH', ipa: '[awmoˈsah]', sl: 'verbi, perusmuoto', huom: '{almoço} = lounas' },
    'almoço': { fi: 'lounas', aa: 'au-MO-su', ipa: '[awˈmosu]', sl: 'substantiivi, maskuliini' },
    'tomar banho': { fi: 'käydä suihkussa tai kylvyssä', aa: 'to-MAH BÃ-nju', ipa: '[toˈmah ˈbɐ̃ɲu]', sl: 'ilmaus', huom: 'kirjaimellisesti ”ottaa kylpy”' },
    'tomar café da manhã': { fi: 'syödä aamiaista', aa: 'to-MAH ka-FE da mã-NJÃ', ipa: '[toˈmah kaˈfɛ da mɐ̃ˈɲɐ̃]', sl: 'ilmaus', huom: 'myös lyhyesti ”tomar café”' },
    'à tarde': { fi: 'iltapäivällä', aa: 'a TAH-di', ipa: '[a ˈtahdʒi]', sl: 'ilmaus', huom: '{a} + {a} tarde' },
    'à noite': { fi: 'illalla, yöllä', aa: 'a NOI-tsi', ipa: '[a ˈnojtʃi]', sl: 'ilmaus' },
    'todo dia': { fi: 'joka päivä', aa: 'TO-du DI-a', ipa: '[ˈtodu ˈdʒiɐ]', sl: 'ilmaus', huom: 'puhekieltä; kirjakielessä {todos os dias}' },
    'às vezes': { fi: 'joskus', aa: 'AZ VE-zis', ipa: '[az ˈvezis]', sl: 'ilmaus', huom: 'kirjaimellisesti ”kerroilla”' },
    'caminhar': { fi: 'kävellä; kävellä retkellä', aa: 'ka-mĩ-NJAH', ipa: '[kamĩˈɲah]', sl: 'verbi, perusmuoto' },
    'pintar': { fi: 'maalata', aa: 'pĩ-TAH', ipa: '[pĩˈtah]', sl: 'verbi, perusmuoto' },
    'jogar futebol': { fi: 'pelata jalkapalloa', aa: 'zho-GAH fu-tsi-BOU', ipa: '[ʒoˈɡah futʃiˈbɔw]', sl: 'ilmaus' },
    'futebol': { fi: 'jalkapallo', aa: 'fu-tsi-BOU', ipa: '[futʃiˈbɔw]', sl: 'substantiivi, maskuliini' },
    // ääntäminen (vanha osio; avaimet säilyvät muiden oppituntien kuplia varten)
    'ovos': { fi: 'munat', aa: 'O-vus', ipa: '[ˈɔvus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {ovo}; monikossa avoin o' },
    'novos': { fi: 'uudet', aa: 'NO-vus', ipa: '[ˈnɔvus]', sl: 'adjektiivi, maskuliini, monikko', huom: 'yksikkö {novo}; monikossa avoin o' },
    'fogos': { fi: 'ilotulitus, ilotulitteet', aa: 'FO-gus', ipa: '[ˈfɔɡus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {fogo} = tuli' },
    'pau': { fi: 'keppi, sauva', aa: 'PAU', ipa: '[paw]', sl: 'substantiivi, maskuliini', huom: 'vrt. {pão}' },
    'lã': { fi: 'villa', aa: 'LÃ', ipa: '[lɐ̃]', sl: 'substantiivi, feminiini', huom: 'vrt. {lá}' },
    'boi': { fi: 'härkä', aa: 'BOI', ipa: '[boj]', sl: 'substantiivi, maskuliini' },
    // kulttuuri
    'atlético mineiro': { fi: 'Clube Atlético Mineiro (Belo Horizonten jalkapalloseura)', aa: 'a-tsi-LE-tsi-ku mi-NEI-ru', ipa: '[atʃiˈlɛtʃiku miˈnejɾu]', sl: 'seuran nimi', huom: 'lempinimi {galo}' },
    'atlético': { fi: 'Atlético (Belo Horizonten jalkapalloseura)', aa: 'a-tsi-LE-tsi-ku', ipa: '[atʃiˈlɛtʃiku]', sl: 'seuran nimi' },
    'mineiro': { fi: 'Minas Geraisin, minasilainen', aa: 'mi-NEI-ru', ipa: '[miˈnejɾu]', sl: 'adjektiivi, substantiivi', huom: 'Minas Geraisin asukas on {mineiro}' },
    'galo': { fi: 'kukko', aa: 'GA-lu', ipa: '[ˈɡalu]', sl: 'substantiivi, maskuliini', huom: 'Atléticon lempinimi' },
    'cruzeiro': { fi: 'Cruzeiro (Belo Horizonten jalkapalloseura); risti', aa: 'kru-ZEI-ru', ipa: '[kɾuˈzejɾu]', sl: 'seuran nimi' },
    'raposa': { fi: 'kettu', aa: 'ha-PO-za', ipa: '[haˈpozɐ]', sl: 'substantiivi, feminiini', huom: 'Cruzeiron lempinimi' },
    'palestra italia': { fi: 'Palestra Italia (Cruzeiron entinen nimi)', aa: 'pa-LES-tra i-ta-LI-a', ipa: '[paˈlɛstɾɐ itaˈliɐ]', sl: 'seuran nimi' },
    'palestra': { fi: 'luento; harjoitussali (italiaa)', aa: 'pa-LES-tra', ipa: '[paˈlɛstɾɐ]', sl: 'substantiivi, feminiini' },
    'italia': { fi: 'Italia (nimessä italialainen kirjoitusasu)', aa: 'i-ta-LI-a', ipa: '[itaˈliɐ]', sl: 'maan nimi', huom: 'portugaliksi ”Itália”' },
    'clássico mineiro': { fi: 'Clássico Mineiro (Atléticon ja Cruzeiron derby)', aa: 'KLA-si-ku mi-NEI-ru', ipa: '[ˈklasiku miˈnejɾu]', sl: 'ilmaus' },
    'clássico': { fi: 'klassikko, derby', aa: 'KLA-si-ku', ipa: '[ˈklasiku]', sl: 'substantiivi, maskuliini' },
    'torcedores': { fi: 'kannattajat, fanit', aa: 'toh-se-DO-ris', ipa: '[tohseˈdoɾis]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö ”torcedor”' },
    'torcer': { fi: 'kannattaa (joukkuetta); kannustaa', aa: 'toh-SEH', ipa: '[tohˈseh]', sl: 'verbi, perusmuoto', huom: 'eu {torço}, você {torce}; torcer pra (para): Pra que time você torce? = Mitä joukkuetta kannatat?' },
    'mineirão': { fi: 'Mineirão (Belo Horizonten suuri stadion)', aa: 'mi-nei-RÃU', ipa: '[minejˈɾɐ̃w]', sl: 'paikan nimi' },
    'cruzeiro do sul': { fi: 'Etelän risti (tähdistö)', aa: 'kru-ZEI-ru du SUU', ipa: '[kɾuˈzejɾu du suw]', sl: 'ilmaus' },
    'semana': { fi: 'viikko', aa: 'se-MÃ-na', ipa: '[seˈmɐ̃nɐ]', sl: 'substantiivi, feminiini', huom: '”por semana” = viikossa; ”fim de semana” = viikonloppu' },
    'sempre': { fi: 'aina', aa: 'SẼ-pri', ipa: '[ˈsẽpɾi]', sl: 'adverbi' },
    'levantamos': { fi: 'me nousemme', aa: 'le-vã-TÃ-mus', ipa: '[levɐ̃ˈtɐ̃mus]', sl: 'verbi {levantar-se}' },
    'sento': { fi: 'minä istuudun', aa: 'SẼ-tu', ipa: '[ˈsẽtu]', sl: 'verbi {sentar-se}' },
    'lembra': { fi: 'muistaa; sinä muistat', aa: 'LẼ-bra', ipa: '[ˈlẽbɾɐ]', sl: 'verbi {lembrar-se}' },
    // uudistus 14.12.2026: jakson sanat ja kuplat, joita ei ollut minkään oppitunnin sanat-kentässä
    'acordar': { fi: 'herätä', aa: 'a-koh-DAH', ipa: '[akohˈdah]', sl: 'verbi, perusmuoto', huom: 'ilman pikkusanaa: eu {acordo}, você {acorda}. Espanjan ansa: espanjan acordarse = muistaa, portugaliksi {lembrar-se}' },
    'acordo': { fi: 'minä herään', aa: 'a-KOH-du', ipa: '[aˈkɔhdu]', sl: 'verbi {acordar}' },
    'me acordo': { fi: '(Jayn virhe) Jay tarkoittaa ”me lembro” = muistan', aa: 'mi a-KOH-du', ipa: '[mi aˈkɔhdu]', sl: 'virheellinen ilmaus', huom: 'espanjan acordarse = muistaa; portugaliksi muistaa on {lembrar-se}: Não me lembro de nada = en muista mitään. {acordar} = herätä, ilman pikkusanaa' },
    'sentar': { fi: 'istuutua', aa: 'sẽ-TAH', ipa: '[sẽˈtah]', sl: 'verbi {sentar-se}', huom: 'kahden verbin kanssa pikkusana tulee eteen: Posso me sentar? = Saanko istua?' },
    'café da manhã': { fi: 'aamiainen', aa: 'ka-FE da mã-NJÃ', ipa: '[kaˈfɛ da mɐ̃ˈɲɐ̃]', sl: 'ilmaus, maskuliini', huom: 'o café da manhã; kirjaimellisesti ”aamun kahvi”; Minasissa usein lyhyesti {café}' },
    'janto': { fi: 'minä syön illallista', aa: 'ZHÃ-tu', ipa: '[ˈʒɐ̃tu]', sl: 'verbi {jantar}' },
    'janta': { fi: 'syö illallista; sinä syöt illallista', aa: 'ZHÃ-ta', ipa: '[ˈʒɐ̃tɐ]', sl: 'verbi {jantar}', huom: 'a gente janta = syömme illallista' },
    'começar': { fi: 'alkaa; aloittaa', aa: 'ko-me-SAH', ipa: '[komeˈsah]', sl: 'verbi, perusmuoto', huom: 'ç = s; o jogo {começa} = ottelu alkaa' },
    'começa': { fi: 'alkaa', aa: 'ko-ME-sa', ipa: '[koˈmɛsɐ]', sl: 'verbi {começar}', huom: 'A que horas começa? = Mihin aikaan se alkaa?' },
    'cedo': { fi: 'aikaisin', aa: 'SE-du', ipa: '[ˈsedu]', sl: 'adverbi', huom: 'vastakohta {tarde} = myöhään' },
    'nunca': { fi: 'ei koskaan', aa: 'NŨ-ka', ipa: '[ˈnũkɐ]', sl: 'adverbi', huom: 'verbin edellä riittää yksin: eu nunca janto cedo' },
    'toalha': { fi: 'pyyhe', aa: 'to-A-lja', ipa: '[toˈaʎɐ]', sl: 'substantiivi, feminiini', huom: 'Cadê a toalha? = Missä pyyhe on?' },
    'assistir': { fi: 'katsoa (televisiota, ottelua, elokuvaa)', aa: 'a-sis-TSIH', ipa: '[asisˈtʃih]', sl: 'verbi, perusmuoto', huom: 'puheessa assistir o jogo, kirjakielessä assistir ao jogo. Espanjan ansa: espanjan asistir = osallistua' },
    'assisto': { fi: 'minä katson', aa: 'a-SIS-tu', ipa: '[aˈsistu]', sl: 'verbi {assistir}', huom: 'puheessa ”eu assisto o jogo”; kirjakielessä ”assisto ao jogo”' },
    'assiste': { fi: 'katsoo; sinä katsot', aa: 'a-SIS-tsi', ipa: '[aˈsistʃi]', sl: 'verbi {assistir}' },
    'assistem': { fi: 'he katsovat; te katsotte', aa: 'a-SIS-tẽi', ipa: '[aˈsistẽj]', sl: 'verbi {assistir}' },
    'assistimos': { fi: 'me katsomme', aa: 'a-sis-TSI-mus', ipa: '[asisˈtʃimus]', sl: 'verbi {assistir}' },
    'jogo': { fi: 'ottelu; peli', aa: 'ZHO-gu', ipa: '[ˈʒoɡu]', sl: 'substantiivi, maskuliini', huom: 'hoje tem jogo = tänään on ottelu; monikko {jogos}' },
    'jogos': { fi: 'ottelut; pelit', aa: 'ZHO-gus', ipa: '[ˈʒɔɡus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {jogo}; monikossa o on avoin' },
    'time': { fi: 'joukkue', aa: 'TSI-mi', ipa: '[ˈtʃimi]', sl: 'substantiivi, maskuliini', huom: 'ei englannin ”aika” (aika on {tempo}); Pra que time você torce? = Mitä joukkuetta kannatat?' },
    'torço': { fi: 'minä kannatan', aa: 'TOH-su', ipa: '[ˈtohsu]', sl: 'verbi {torcer}', huom: 'c kirjoitetaan ç:nä o:n edellä' },
    'torce': { fi: 'kannattaa; sinä kannatat', aa: 'TOH-si', ipa: '[ˈtɔhsi]', sl: 'verbi {torcer}' },
    'gol': { fi: 'maali (jalkapallossa)', aa: 'GOU', ipa: '[ɡow]', sl: 'substantiivi, maskuliini', huom: 'espanjaksi sama; monikko gols' },
    'dormir': { fi: 'nukkua', aa: 'doh-MIH', ipa: '[dohˈmih]', sl: 'verbi, perusmuoto', huom: 'ilman pikkusanaa: eu {durmo}, você {dorme}' },
    'engraçado': { fi: 'hauska, huvittava', aa: 'ẽ-gra-SA-du', ipa: '[ẽɡɾaˈsadu]', sl: 'adjektiivi', huom: 'Que engraçado! = Onpa hauskaa!' },
    'diz que': { fi: 'sanoo, että', aa: 'DIS ki', ipa: '[ˈdʒis ki]', sl: 'ilmaus', huom: '{diz} (sanoo) + {que} (että)' },
    'bolsa': { fi: 'laukku', aa: 'BOU-sa', ipa: '[ˈbowsɐ]', sl: 'substantiivi, feminiini' },
    'inteiro': { fi: 'koko, kokonainen', aa: 'ĩ-TEI-ru', ipa: '[ĩˈtejɾu]', sl: 'adjektiivi', huom: 'o bairro inteiro = koko kaupunginosa' },
    'almoça': { fi: 'syö lounasta', aa: 'au-MO-sa', ipa: '[awˈmɔsɐ]', sl: 'verbi {almoçar}' },
    'lembrar': { fi: 'muistaa; muistuttaa', aa: 'lẽ-BRAH', ipa: '[lẽˈbɾah]', sl: 'verbi, perusmuoto', huom: 'muistamisesta sanotaan tavallisesti refleksiivinä: eu me lembro ({lembrar-se})' },
    'sentir': { fi: 'tuntea', aa: 'sẽ-TSIH', ipa: '[sẽˈtʃih]', sl: 'verbi, perusmuoto', huom: 'e muuttuu i:ksi eu-muodossa: eu {sinto}; olosta refleksiivinä {sentir-se}: eu me sinto bem' },
    'sentindo': { fi: 'tuntemassa', aa: 'sẽ-TSĨ-du', ipa: '[sẽˈtʃĩdu]', sl: 'verbi {sentir}', huom: 'tô me sentindo mal = minulla on (juuri nyt) huono olo; olosta refleksiivinä, perusmuoto {sentir-se}' },
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kertoa päiväsi: <span class="pt">acordo, me levanto, tomo banho, janto</span>.</li>
  <li>Osaat sanoa, kuinka usein: <span class="pt">sempre, todo dia, às vezes, nunca</span>.</li>
  <li>Osaat pärjätä vieraana ja puhua jalkapallosta: <span class="pt">Posso tomar banho? Pra que time você torce?</span></li>
</ul>
<p data-paikka="bh-bairro">Belo Horizonte, Maian vanhempien koti. Jay herää ensimmäisenä aamuna ja huomaa, että perhe on ollut hereillä jo tunteja: Walker lähtee pilatekseen ja Anderson jakaa kirjeet naapureille.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Dialogi: A rotina da família</h2>
  <p class="ohje">Kuuntele ensin koko dialogi. Jay sekoittaa kaksi verbiä: huomaatko mitkä? Puhu sitten roolileikissä Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Belo Horizonte, Maian vanhempien koti. Kello on seitsemän aamulla.">Belo Horizonte, casa dos pais da Maia. São sete horas da manhã.</p>
    <p class="s" data-h="kertoja" data-fi="Perhe on jo hereillä. Jay nousee ylös vasta nyt.">A família já está acordada. O Jay se levanta agora.</p>
    <p class="s" data-h="marta" data-fi="Huomenta, Jay! Sinä nouset myöhään, eikö niin?">Bom dia, Jay! Você se levanta tarde, né?</p>
    <p class="s" data-h="jay" data-fi="Huomenta! Täällä kaikki nousevat aikaisin! Mihin aikaan Walker nousee?">Bom dia! Aqui todo mundo se levanta cedo! A que horas o Walker se levanta?</p>
    <p class="s" data-h="marta" data-fi="Kuudelta. Sitten hän juo aamukahvin ja menee pilatekseen.">Às seis. Depois ele toma café e vai para o pilates.</p>
    <p class="s" data-h="jay" data-fi="Pilatekseen? Maian isä tekee pilatesta?">Pilates? O pai da Maia faz pilates?</p>
    <p class="s" data-h="maia" data-fi="Kyllä, kolme kertaa viikossa. Hän sanoo tuntevansa itsensä nuoreksi.">Faz, três vezes por semana. Ele diz que se sente jovem.</p>
    <p class="s" data-h="walker" data-fi="Huomenta, Jay! Nukutko täällä hyvin?">Bom dia, Jay! Você dorme bem aqui?</p>
    <p class="s" data-h="jay" data-fi="Hyvin! Menen nukkumaan yhdeltätoista, ja sen jälkeen en ”herää” mihinkään! (Jay tarkoittaa: en muista mitään)">Muito bem! Eu me deito às onze e depois eu não me acordo de nada!</p>
    <p class="s" data-h="walker" data-fi="Kuinka hauskaa! ”Acordar” on herätä aamulla. Muistamisesta sanotaan ”me lembro”.">Que engraçado! “Acordar” é acordar de manhã. Para lembrar, a gente diz “me lembro”.</p>
    <p class="s" data-h="jay" data-fi="Ai, selvä! Yhdentoista jälkeen en muista mitään.">Ah, entendi! Depois das onze, eu não me lembro de nada.</p>
    <p class="s" data-h="walker" data-fi="Tänä iltana on ottelu. Mitä joukkuetta sinä kannatat, Jay?">Hoje à noite tem jogo. Pra que time você torce, Jay?</p>
    <p class="s" data-h="jay" data-fi="Joukkuetta? En tiedä. Mutta minä katson ottelun teidän kanssanne!">Time? Não sei. Mas eu assisto o jogo com o senhor!</p>
    <p class="s" data-h="anderson" data-fi="Huomenta! Minä jaan naapureiden kirjeet.">Bom dia! Eu entrego as cartas dos vizinhos.</p>
    <p class="s" data-h="marta" data-fi="Anderson pukeutuu, ottaa laukun ja lähtee kahdeksalta. Hän tuntee koko kaupunginosan.">O Anderson se veste, pega a bolsa e sai às oito. Ele conhece o bairro inteiro.</p>
    <p class="s" data-h="anderson" data-fi="Kaikki tuntevat minut, ja minä tunnen kaikki!">Todo mundo me conhece e eu conheço todo mundo!</p>
    <p class="s" data-h="jay" data-fi="Se on tärkeä työ, Anderson. Voinko tulla mukaasi?">É um trabalho importante, Anderson. Posso ir com você?</p>
    <p class="s" data-h="anderson" data-fi="Voit! Mutta minä kävelen nopeasti, selvä?">Pode! Mas eu ando rápido, tá?</p>
    <p class="s" data-h="marta" data-fi="Ja minä juttelen naapureiden kanssa ja laitan ruokaa. Minulla on kovasti hauskaa!">E eu converso com os vizinhos e cozinho. Me divirto muito!</p>
    <p class="s" data-h="walker" data-fi="Iltapäivisin minä kalastan tai soitan huuliharppua.">À tarde eu pesco ou toco gaita.</p>
    <p class="s" data-h="jay" data-fi="Entä illalla? Menettekö te nukkumaan aikaisin?">E à noite? Vocês se deitam cedo?</p>
    <p class="s" data-h="marta" data-fi="Me menemme nukkumaan kymmeneltä.">A gente se deita às dez.</p>
    <p class="s" data-h="jay" data-fi="Kymmeneltäkö? Minä menen nukkumaan kahdelta!">Às dez? Eu me deito às duas!</p>
    <p class="s" data-h="maia" data-fi="Tiedän, laiskuri. Huomenna nouset ylös Andersonin kanssa!">Eu sei, preguiçoso. Amanhã você se levanta com o Anderson!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="cedo, dorme, lembro, jogo, acordo, trabalho">
      <p>Jay: <span class="pt">Bom dia! Aqui todo mundo se levanta</span> <span class="aukko" data-oikea="cedo"></span>!</p>
      <p>Walker: <span class="pt">Bom dia, Jay! Você</span> <span class="aukko" data-oikea="dorme"></span> <span class="pt">bem aqui?</span></p>
      <p>Jay: <span class="pt">Ah, entendi! Depois das onze, eu não me</span> <span class="aukko" data-oikea="lembro"></span> <span class="pt">de nada.</span></p>
      <p>Walker: <span class="pt">Hoje à noite tem</span> <span class="aukko" data-oikea="jogo"></span><span class="pt">. Pra que time você torce, Jay?</span></p>
    </div>
  </div>
</section>

<!-- O2 Refleksiiviverbit → T2 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Refleksiiviverbit: levantar-se, sentar-se, sentir-se, lembrar-se</h2>
  <p>Refleksiiviverbissä teko kohdistuu tekijään itseensä: <span class="pt">levantar-se</span> on ’nostaa itsensä’ eli nousta. Verbin eteen tulee pikkusana, joka vastaa tekijää: <span class="pt">eu me</span>, mutta <span class="pt">você, ele, ela, a gente, vocês</span> ja <span class="pt">eles se</span>. Pikkusana on tuttu jo kysymyksestä <span class="pt">Como você se chama?</span> (jakso 1). Verbi taipuu tavallisesti: <span class="pt">eu me levanto, você se levanta</span>. Verbissä <span class="pt">sentir-se</span> e muuttuu eu-muodossa i:ksi: <span class="pt">eu me sinto</span>. Kahden verbin kanssa pikkusana tulee jälkimmäisen eteen: <span class="pt">Posso me sentar?</span> <span class="pt">Lembrar-se de</span> on muistaa jotakin: <span class="pt">Não me lembro</span> (en muista).</p>
  <p>Espanjasta: rakenne on sama (<span class="es-sana" lang="es">me levanto</span>, <span class="es-sana" lang="es">se sienta</span> = <span class="pt">se senta</span>), mutta espanjan <span class="es-sana" lang="es">acordarse</span> (muistaa) on portugaliksi <span class="pt">lembrar-se</span>. Portugalin <span class="pt">acordar</span> on herätä, kuten Walker dialogissa sanoo.</p>
  <table class="taivutus">
    <tr><td><span class="pt">eu</span></td><td><span class="pt">me levanto</span></td></tr>
    <tr><td><span class="pt">você, ele, ela, a gente</span></td><td><span class="pt">se levanta</span></td></tr>
    <tr><td><span class="pt">vocês, eles, elas</span></td><td><span class="pt">se levantam</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Minä nousen kuudelta.">Eu me levanto às seis.</li>
    <li class="s" data-fi="Saanko istua?">Posso me sentar?</li>
    <li class="s" data-fi="Minulla on hyvä olo täällä Maian vanhempien kotona.">Eu me sinto bem aqui na casa dos pais da Maia.</li>
    <li class="s" data-fi="Anteeksi, en muista hänen nimeään. Mikä hänen nimensä on?">Desculpa, não me lembro do nome dele. Como ele se chama?</li>
    <li class="s" data-fi="Istummeko tähän sohvalle vai keittiöön?">A gente se senta aqui no sofá ou na cozinha?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Pikkusana ja verbi</h3>
    <p class="ohje">Kirjoita pikkusana ja verbi oikeassa muodossa. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="me levanto"></span> <span class="pt">às sete.</span> (<span class="pt">levantar-se</span>)</p>
      <p><span class="pt">O Walker</span> <span class="aukko" data-oikea="se sente"></span> <span class="pt">jovem.</span> (<span class="pt">sentir-se</span>)</p>
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="se lembra"></span> <span class="pt">da Mirela?</span> (<span class="pt">lembrar-se</span>)</p>
      <p><span class="pt">Posso</span> <span class="aukko" data-oikea="me sentar|sentar-me"></span> <span class="pt">aqui?</span> (<span class="pt">sentar-se</span>, perusmuoto)</p>
    </div>
  </div>
</section>

<!-- O3 Aamusta iltaan → T3 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Aamusta iltaan: acordar, dormir, tomar banho ja ateriat</h2>
  <p>Päivä alkaa: <span class="pt">acordar</span> (herätä) on ilman pikkusanaa: <span class="pt">eu acordo</span>. Sen jälkeen noustaan: <span class="pt">eu me levanto</span>. <span class="pt">Dormir</span> on nukkua: <span class="pt">eu durmo, você dorme</span>. <span class="pt">Tomar banho</span> on käydä suihkussa (kirjaimellisesti ’ottaa kylpy’); Brasiliassa moni käy suihkussa kahdesti päivässä. Ateriat ovat <span class="pt">o café da manhã</span> (aamiainen), <span class="pt">o almoço</span> (lounas, jakso 7) ja <span class="pt">o jantar</span> (illallinen). <span class="pt">Jantar</span> on myös verbi: <span class="pt">a gente janta</span>. <span class="pt">Depois</span> on sitten; <span class="pt">depois de</span> on jälkeen: <span class="pt">depois do almoço</span>. <span class="pt">Cedo</span> on aikaisin ja <span class="pt">tarde</span> myöhään (sama sana kuin <span class="pt">boa tarde</span>).</p>
  <ul class="esim">
    <li class="s" data-sanakuva="aamu" data-fi="Herään puoli seitsemältä, ja sitten käyn suihkussa.">Eu acordo às seis e meia e depois eu tomo banho.</li>
    <li class="s" data-fi="Martan luona aamiainen on seitsemältä.">Na casa da Marta, o café da manhã é às sete.</li>
    <li class="s" data-sanakuva="lounas" data-fi="Lounas on keskipäivällä ja illallinen kahdeksalta.">O almoço é ao meio-dia e o jantar é às oito.</li>
    <li class="s" data-sanakuva="ilta" data-fi="Syömme illallista kahdeksalta, ja sitten juomme kahvia.">A gente janta às oito e depois toma café.</li>
    <li class="s" data-sanakuva="nukkua" data-h="jay" data-fi="Lauantaina menen nukkumaan myöhään ja herään myöhään.">No sábado eu durmo tarde e acordo tarde.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Aamusta iltaan</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus sanapankista. Suluissa on vihje. Kaksi jää yli.</p>
    <div class="aukot" data-pankki="acordo, café da manhã, tomo banho, almoço, cedo">
      <p>(herään) <span class="pt">Em casa eu</span> <span class="aukko" data-oikea="acordo"></span> <span class="pt">às sete.</span></p>
      <p>(aamiainen) <span class="pt">No</span> <span class="aukko" data-oikea="café da manhã"></span> <span class="pt">tem pão de queijo.</span></p>
      <p>(käyn suihkussa) <span class="pt">Depois do café, eu</span> <span class="aukko" data-oikea="tomo banho"></span>.</p>
    </div>
  </div>
</section>

<!-- O4 Kuinka usein → T4, T5 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Kuinka usein: sempre, nunca, às vezes, todo dia, todo mundo</h2>
  <p><span class="pt">Sempre</span> (aina), <span class="pt">todo dia</span> (joka päivä), <span class="pt">às vezes</span> (joskus) ja <span class="pt">nunca</span> (ei koskaan) kertovat, kuinka usein. <span class="pt">Sempre</span> ja <span class="pt">nunca</span> tulevat yleensä verbin ja pikkusanan eteen. <span class="pt">Nunca</span> riittää kielloksi yksin, ilman sanaa <span class="pt">não</span>. <span class="pt">Todo dia</span> on puhekieltä; kirjakielessä sanotaan <span class="pt">todos os dias</span>. <span class="pt">Todo mundo</span> on kaikki ihmiset, ja verbi on yksikössä kuten sanan <span class="pt">a gente</span> kanssa: <span class="pt">todo mundo se levanta</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Jay ei koskaan nouse aikaisin.">O Jay nunca se levanta cedo.</li>
    <li class="s" data-h="marta" data-fi="Aamulla juon aina kahvia ja syön kotileivonnaisia.">De manhã eu sempre tomo café com quitanda.</li>
    <li class="s" data-fi="Joskus syön illallista myöhään, kymmenen jälkeen illalla.">Às vezes eu janto tarde, depois das dez da noite.</li>
    <li class="s" data-fi="Anderson tekee töitä joka päivä aamulla.">O Anderson trabalha todo dia de manhã.</li>
    <li class="s" data-fi="Täällä kaikki juovat kahvia lounaan jälkeen.">Aqui todo mundo toma café depois do almoço.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t13-1" data-alt="Piirros: aamu Maian vanhempien keittiössä. Maia istuu pöydän ääressä ja ottaa juustoleivän lautaselta, ja hänen edessään höyryää kahvikuppi. Jay haukottelee ovella silmät kiinni. Seinällä on kello, ja ikkunan takana näkyy kaksi ihmistä."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Kuinka usein?</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus. Vihje on suluissa.</p>
    <div class="aukot">
      <p>(aina) <span class="pt">A Marta</span> <span class="aukko" data-oikea="sempre"></span> <span class="pt">acorda cedo.</span></p>
      <p>(ei koskaan) <span class="pt">O Jay</span> <span class="aukko" data-oikea="nunca"></span> <span class="pt">toma café da manhã.</span></p>
      <p>(joskus) <span class="aukko" data-oikea="Às vezes"></span> <span class="pt">a gente janta na sala.</span></p>
      <p>(joka päivä, puhekieltä) <span class="pt">A Marta faz café</span> <span class="aukko" data-oikea="todo dia"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Eu sempre me levanto cedo.|Sempre me levanto cedo.|Eu me levanto sempre cedo.|Eu me levanto cedo sempre.|Me levanto sempre cedo.|Me levanto cedo sempre.|Eu sempre levanto cedo.|Sempre levanto cedo.|Eu levanto sempre cedo.|Eu levanto cedo sempre.|Levanto sempre cedo.|Levanto cedo sempre."><p class="fi">Nousen aina aikaisin.</p><p class="s" data-fi="Nousen aina aikaisin.">Eu sempre me levanto cedo.</p></div>
    <div class="kaanna" data-oikea="Todo mundo janta às oito.|Às oito todo mundo janta.|Todo mundo janta às 8.|Às 8 todo mundo janta.|Todo mundo janta às oito horas.|Às oito horas todo mundo janta.|Todo mundo janta às 8 horas.|Às 8 horas todo mundo janta.|Todo mundo janta às 8h.|Às 8h todo mundo janta.|Todo mundo janta às 20h.|Às 20h todo mundo janta.|Todo mundo janta às 20:00.|Às 20:00 todo mundo janta.|Todo mundo janta às 8:00.|Todo mundo janta às oito da noite.|Todo mundo janta às 8 da noite.|Às oito da noite todo mundo janta.|Todo mundo janta às oito horas da noite.|Às oito horas da noite todo mundo janta.|Aqui todo mundo janta às oito.|Aqui todo mundo janta às 8."><p class="fi">Kaikki syövät illallista kahdeksalta. (kaikki = <span class="pt">todo mundo</span>)</p><p class="s" data-fi="Kaikki syövät illallista kahdeksalta.">Todo mundo janta às oito.</p></div>
    <div class="kaanna" data-oikea="Depois do almoço eu durmo.|Depois do almoço durmo.|Eu durmo depois do almoço.|Durmo depois do almoço."><p class="fi">Lounaan jälkeen nukun.</p><p class="s" data-fi="Lounaan jälkeen nukun.">Depois do almoço eu durmo.</p></div>
  </div>
</section>

<!-- O5 Oikea asiakirja (G8): vieraana ja Martan lappu → T6 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Vieraana: Martan lappu</h2>
  <p>Vieraana tarvitset nämä: <span class="pt">Posso tomar banho?</span> (Saanko käydä suihkussa?) ja <span class="pt">Cadê a toalha?</span> (Missä pyyhe on? <span class="pt">A toalha</span> on pyyhe, <span class="pt">cadê</span> jaksosta 8.) Jos olo on huono, sano <span class="pt">Eu me sinto mal</span> (<span class="pt">mal</span>, jakso 2).</p>
  <p class="ohje">Jay kysyy Martalta suihkusta.</p>
  <p class="s" data-h="jay" data-fi="Rouva Marta, saanko käydä suihkussa nyt?">Dona Marta, posso tomar banho agora?</p>
  <p class="s" data-h="marta" data-fi="No tietysti! Sininen pyyhe on sinun, se on kylpyhuoneessa.">Uai, claro! A toalha azul é sua, tá no banheiro.</p>
  <p class="s" data-h="jay" data-fi="Kiitos, rouva Marta! Täällä tunnen oloni kuin kotona.">Obrigado, dona Marta! Aqui eu me sinto em casa.</p>
  <p>Marta on kirjoittanut Jaylle lapun jääkaapin oveen. Napauta sanaa, niin näet sen merkityksen.</p>
  <div class="dokumentti ficha" lang="pt-BR">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Casa da Marta</span></span><span class="ficha-otsikko"><span class="pt">Bem-vindo, Jay!</span></span></div>
    <div class="ficha-foto" data-hahmo="marta"></div>
    <dl>
      <dt><span class="pt">Café da manhã</span></dt><dd><span class="pt">às 7:00, na cozinha</span></dd>
      <dt><span class="pt">Toalha</span></dt><dd><span class="pt">a azul, no banheiro</span></dd>
      <dt><span class="pt">Almoço</span></dt><dd><span class="pt">ao meio-dia</span></dd>
      <dt><span class="pt">Jantar</span></dt><dd><span class="pt">às 20:00</span></dd>
      <dt><span class="pt">Senha do wi-fi</span></dt><dd><span class="pt">quitanda123</span></dd>
      <dt><span class="pt">Hoje à noite</span></dt><dd><span class="pt">jogo do Cruzeiro na TV, às 20:00!</span></dd>
    </dl>
    <p class="ficha-huom"><span class="pt">Beijos, Marta</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Lue lappu ja vastaa</h3>
    <p class="ohje">Kirjoita kolmeen ensimmäiseen kohtaan puuttuva sana tai ilmaus lapun mukaan. Viimeisessä kirjoita koko kysymys.</p>
    <div class="aukot">
      <p>(aamiainen) <span class="pt">O</span> <span class="aukko" data-oikea="café da manhã"></span> <span class="pt">é às sete, na cozinha.</span></p>
      <p><span class="pt">A</span> <span class="aukko" data-oikea="toalha"></span> <span class="pt">do Jay é azul.</span></p>
      <p><span class="pt">O</span> <span class="aukko" data-oikea="jantar"></span> <span class="pt">é às oito da noite.</span></p>
      <p>Et löydä pyyhettä. Kysy Martalta puhekielen sanalla, missä se on: <span class="aukko" data-oikea="Cadê a toalha?|Cadê a minha toalha?|Cadê minha toalha?|Cadê a toalha azul?|Cadê a minha toalha azul?|Cadê minha toalha azul?|Uai, cadê a toalha?|Uai, cadê a minha toalha?"></span></p>
    </div>
  </div>
</section>

<!-- O6 Jalkapallo → T7, T8 -->
<section class="osio" data-paikka="mineirao">
  <h2>Jalkapallo: jogo, time, torcer, assistir, começar, gol</h2>
  <p>Belo Horizontessa kysytään pian: <span class="pt">Pra que time você torce?</span> (Mitä joukkuetta kannatat?) <span class="pt">Torcer pra</span> on kannattaa joukkuetta: <span class="pt">eu torço, você torce</span>; minä-muodossa c kirjoitetaan ç:nä. <span class="pt">Time</span> on joukkue, ei englannin ’aika’ (aika on <span class="pt">tempo</span>, jakso 9). <span class="pt">Jogo</span> on ottelu tai peli: <span class="pt">hoje tem jogo</span>. <span class="pt">Assistir</span> on katsoa ottelua, elokuvaa tai televisiota, ja se taipuu kuten muut -ir-verbit: <span class="pt">eu assisto, você assiste, a gente assiste, vocês assistem</span> (kirjakielessä myös <span class="pt">nós assistimos</span>). Puheessa sanotaan <span class="pt">assistir o jogo</span>, kirjakielessä <span class="pt">assistir ao jogo</span>. <span class="pt">Começar</span> on alkaa: <span class="pt">o jogo começa</span>. Kun pallo menee maaliin, koko kaupunki huutaa <span class="pt">Gol!</span></p>
  <p>Espanjasta: <span class="es-sana" lang="es">asistir</span> on espanjaksi osallistua, mutta portugalin <span class="pt">assistir</span> on katsoa. <span class="es-sana" lang="es">Equipo</span> on <span class="pt">time</span>, ja <span class="pt">gol</span> on sama.</p>
  <ul class="esim">
    <li class="s" data-fi="Minä kannatan Cruzeiroa, ja veljeni kannattaa Atléticoa.">Eu torço pro Cruzeiro, e o meu irmão torce pro Atlético.</li>
    <li class="s" data-fi="Mihin aikaan ottelu alkaa? – Kahdeksalta illalla.">A que horas começa o jogo? – Às oito da noite.</li>
    <li class="s" data-fi="Tänä iltana katsomme ottelun olohuoneessa.">Hoje à noite a gente assiste o jogo na sala.</li>
    <li class="s" data-fi="Mikä on sinun joukkueesi? – Minun joukkueeni on Galo eli Atlético!">Qual é o seu time? – O meu time é o Galo!</li>
    <li class="s" data-fi="(televisiossa) Maali! Cruzeiron maali!">Gol! Gol do Cruzeiro!</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Verbit torcer, assistir, começar ja acordar</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="torço"></span> <span class="pt">pro Cruzeiro.</span> (<span class="pt">torcer</span>)</p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="assistem"></span> <span class="pt">o jogo hoje?</span> (<span class="pt">assistir</span>)</p>
      <p><span class="pt">O jogo</span> <span class="aukko" data-oikea="começa"></span> <span class="pt">às oito.</span> (<span class="pt">começar</span>)</p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="acorda"></span> <span class="pt">cedo todo dia.</span> (<span class="pt">acordar</span>)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Mitä sanot?</h3>
    <p class="ohje">Lue tilanne ja kirjoita, mitä sanot portugaliksi.</p>
    <div class="aukot">
      <p>Kysy uudelta tuttavalta, mitä joukkuetta hän kannattaa. Käytä verbiä <span class="pt">torcer</span>: <span class="aukko" data-oikea="Pra que time você torce?|Para que time você torce?|Você torce pra que time?|Você torce para que time?|Pra qual time você torce?|Para qual time você torce?|Você torce pra qual time?|Você torce para qual time?|Qual time você torce?|Que time você torce?|Pra que time cê torce?|Para que time cê torce?|Cê torce pra que time?|Cê torce para que time?|Pra qual time cê torce?|Para qual time cê torce?|Cê torce pra qual time?|Cê torce para qual time?|Qual time cê torce?|Que time cê torce?|Pra que time ocê torce?|Para que time ocê torce?|Ocê torce pra que time?|Ocê torce para que time?|Pra qual time ocê torce?|Para qual time ocê torce?|Ocê torce pra qual time?|Ocê torce para qual time?|Qual time ocê torce?|Que time ocê torce?|Pra que time o senhor torce?|Para que time o senhor torce?|Pra que time a senhora torce?|Para que time a senhora torce?|O senhor torce pra que time?|A senhora torce pra que time?"></span></p>
      <p>Cruzeiro tekee maalin. Mitä koko stadion huutaa? <span class="aukko" data-oikea="Gol!|Gol do Cruzeiro!|Gol da Raposa!|É gol!|É gol do Cruzeiro!|Gol, gol!|Gol, gol, gol!"></span></p>
    </div>
  </div>
</section>

<!-- O7 Ääntäminen: vokaalien kertaus → T9 -->
<section class="osio">
  <h2>Ääntäminen: vokaalien kertaus</h2>
  <p>Kolme vokaalisääntöä tämän jakson sanoilla.</p>
  <div class="saanto">
    <h3>1. Nasaalivokaali ennen m:ää ja n:ää tavun lopussa</h3>
    <p>Kun m tai n on tavun lopussa, edellinen vokaali on nasaali: ilma kulkee myös nenän kautta, eikä m:ää tai n:ää äännetä selvästi.</p>
    <ul class="esim">
      <li class="s">sempre</li>
      <li class="s">nunca</li>
      <li class="s">jantar</li>
      <li class="s">sentar</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>2. Painoton loppu-e on i ja loppu-o on u</h3>
    <p>Sanan lopussa painoton e kuulostaa i:ltä ja painoton o u:lta: <span class="pt">sempre</span> (SẼ-pri), <span class="pt">time</span> (TSI-mi), <span class="pt">cedo</span> (SE-du), <span class="pt">todo</span> (TO-du). Espanjan loppuvokaali on aina selvä, mutta portugalin painoton loppuvokaali heikkenee: <span class="es-sana" lang="es">siempre</span> → <span class="pt">sempre</span>.</p>
    <ul class="esim">
      <li class="s">time</li>
      <li class="s">cedo</li>
      <li class="s">todo</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>3. Monikossa o voi avautua</h3>
    <p>Joissakin sanoissa painollinen o on yksikössä suljettu ja monikossa avoin, eli suu aukeaa enemmän: <span class="pt">jogo</span> – <span class="pt">jogos</span>. Kirjoitus ei muutu, joten kuuntele ero.</p>
    <ul class="esim">
      <li class="s">jogo</li>
      <li class="s">jogos</li>
    </ul>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>9. Sanelu</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="A gente janta depois do jogo."></div>
    <div class="sanelu" data-puhu="O Jay sempre se senta no sofá."></div>
  </div>
</section>

<!-- O8 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">A que horas você se levanta?</span></summary>
      <p class="s" data-fi="Nousen seitsemältä.">Eu me levanto às sete.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que você faz depois do jantar?</span></summary>
      <p class="s" data-fi="Illallisen jälkeen katson televisiota olohuoneessa.">Depois do jantar eu assisto TV na sala.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Pra que time você torce?</span></summary>
      <p class="s" data-fi="Kannatan Cruzeiroa! (Kerro oma joukkueesi.)">Eu torço pro Cruzeiro!</p>
    </details>
  </div>
</section>

<!-- O9 Kulttuuri (pitkä teksti Treinossa) -->
<aside class="kulttuuri" data-paikka="mineirao">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Atlético, Cruzeiro ja Mineirão</h3>
  <figure class="kuva" data-kuva="mineirao"></figure>
  <p>Belo Horizontessa on kaksi suurta jalkapalloseuraa: <span class="pt">Atlético Mineiro</span> (lempinimi <span class="pt">Galo</span>, mustavalkoinen, perustettu 1908) ja <span class="pt">Cruzeiro</span> (lempinimi <span class="pt">Raposa</span>, sinivalkoinen, perustettu 1921), ja niiden ottelu on <span class="pt">Clássico Mineiro</span>. Kaupungin suuri stadion <span class="pt">Mineirão</span> on Pampulhassa.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="bh-bairro">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l13">
      <li>Osaan käyttää refleksiiviverbejä: <span class="pt">me levanto, se sente, me lembro</span>.</li>
      <li>Osaan kertoa päiväni ja ateriat.</li>
      <li>Osaan sanoa, kuinka usein teen jotakin.</li>
      <li>Pärjään vieraana ja osaan puhua jalkapallosta.</li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l13-treino, G7): 30 kohdetta jakson sanoista (refleksiivit 6, päivä 6, toistuvuus 6, jalkapallo 6,
     käännökset 6) + kertaus 10 (l12 6, l10 3, l06 1) = 40. Kaikki kirjoitetaan. Pääistunnon linjaus: Tr22 (”Cadê a ___?”)
     pudotettu, koska T6.4 kysyy saman; tilalle assistir-kohde (Anderson katsoo Leijonakuninkaan), Tr23:n subjekti Murilo.
     Lopussa ei-arvioituina kellotaulu (9 äänitettyä riviä ennallaan), teemasanasto, kotitehtävä ja kulttuuri. */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 12, 10 ja 6 sanoja; sivun lopussa ovat perheen päivä kellotaululla, teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio" data-paikka="bh-bairro">
  <h2>Jakso 13: päivä, kuinka usein ja jalkapallo</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Refleksiiviverbit</h3>
    <p class="ohje">Kirjoita pikkusana ja verbi oikeassa muodossa. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="se levantam"></span> <span class="pt">cedo?</span> (<span class="pt">levantar-se</span>)</p>
      <p><span class="pt">O Walker</span> <span class="aukko" data-oikea="se levanta"></span> <span class="pt">às seis.</span> (<span class="pt">levantar-se</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="me sinto"></span> <span class="pt">bem hoje.</span> (<span class="pt">sentir-se</span>)</p>
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="se sente"></span> <span class="pt">mal?</span> (<span class="pt">sentir-se</span>)</p>
      <p><span class="pt">Eu não</span> <span class="aukko" data-oikea="me lembro"></span> <span class="pt">da senha do wi-fi.</span> (<span class="pt">lembrar-se</span>)</p>
      <p><span class="pt">Eles</span> <span class="aukko" data-oikea="se sentam"></span> <span class="pt">no sofá.</span> (<span class="pt">sentar-se</span>)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Päivä</h3>
    <p class="ohje">Kirjoita sana sanapankista oikeassa muodossa. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="acordar, dormir, tomar banho, café da manhã, jantar, depois, cedo, almoço">
      <p>(herää) <span class="pt">O Walker</span> <span class="aukko" data-oikea="acorda"></span> <span class="pt">às cinco e meia.</span></p>
      <p>(nukkuu) <span class="pt">O Jay</span> <span class="aukko" data-oikea="dorme"></span> <span class="pt">até as dez.</span></p>
      <p>(käy suihkussa) <span class="pt">A Maia</span> <span class="aukko" data-oikea="toma banho"></span> <span class="pt">de manhã e à noite.</span></p>
      <p>(aamiainen) <span class="pt">O</span> <span class="aukko" data-oikea="café da manhã"></span> <span class="pt">é na cozinha.</span></p>
      <p>(syömme illallista) <span class="pt">Hoje a gente</span> <span class="aukko" data-oikea="janta"></span> <span class="pt">no restaurante da Mirela.</span></p>
      <p>(jälkeen) <span class="aukko" data-oikea="Depois"></span> <span class="pt">do almoço, a gente toma café.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Kuinka usein?</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus. Vihje on suluissa.</p>
    <div class="aukot">
      <p>(aina) <span class="pt">O Anderson</span> <span class="aukko" data-oikea="sempre"></span> <span class="pt">trabalha de manhã.</span></p>
      <p>(ei koskaan) <span class="pt">Eu</span> <span class="aukko" data-oikea="nunca"></span> <span class="pt">janto cedo.</span></p>
      <p>(joskus) <span class="aukko" data-oikea="Às vezes"></span> <span class="pt">o Jay acorda cedo.</span></p>
      <p>(joka päivä, puhekieltä) <span class="pt">O Walker toma café</span> <span class="aukko" data-oikea="todo dia"></span>.</p>
      <p>(kaikki ihmiset) <span class="pt">Em BH,</span> <span class="aukko" data-oikea="todo mundo"></span> <span class="pt">torce pra um time.</span></p>
      <p>(aikaisin) <span class="pt">Em BH, a gente se levanta</span> <span class="aukko" data-oikea="cedo"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Jalkapallo</h3>
    <p class="ohje">Kirjoita sana sanapankista; taivuta verbit. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="jogo, time, gol, toalha, torcer, começar, assistir, chave">
      <p>(ottelu) <span class="pt">Hoje tem</span> <span class="aukko" data-oikea="jogo"></span> <span class="pt">no Mineirão.</span></p>
      <p>(joukkue) <span class="pt">O Atlético é outro</span> <span class="aukko" data-oikea="time"></span> <span class="pt">de BH.</span></p>
      <p>(maali) <span class="pt">O Cruzeiro faz um</span> <span class="aukko" data-oikea="gol"></span>!</p>
      <p>(katsoo) <span class="pt">O Anderson</span> <span class="aukko" data-oikea="assiste"></span> <span class="pt">O Rei Leão na TV.</span></p>
      <p>(kannattaa) <span class="pt">O Murilo</span> <span class="aukko" data-oikea="torce"></span> <span class="pt">pro Atlético.</span></p>
      <p>(alkaa) <span class="pt">O jantar</span> <span class="aukko" data-oikea="começa"></span> <span class="pt">às oito.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="A que horas você acorda?|A que horas cê acorda?|A que horas ocê acorda?|Você acorda a que horas?|Cê acorda a que horas?|Ocê acorda a que horas?|Que horas você acorda?|Que horas cê acorda?|Que horas ocê acorda?|A que horas acorda?|Que horas acorda?"><p class="fi">Mihin aikaan sinä heräät?</p><p class="s" data-fi="Mihin aikaan sinä heräät?">A que horas você acorda?</p></div>
    <div class="kaanna" data-oikea="Eu nunca me levanto cedo.|Nunca me levanto cedo.|Eu nunca levanto cedo.|Nunca levanto cedo.|Eu não me levanto cedo nunca.|Não me levanto cedo nunca.|Eu não levanto cedo nunca.|Não levanto cedo nunca."><p class="fi">En koskaan nouse aikaisin.</p><p class="s" data-fi="En koskaan nouse aikaisin.">Eu nunca me levanto cedo.</p></div>
    <div class="kaanna" data-oikea="A gente assiste o jogo hoje.|Hoje a gente assiste o jogo.|A gente assiste ao jogo hoje.|Hoje a gente assiste ao jogo.|Nós assistimos o jogo hoje.|Hoje nós assistimos o jogo.|Nós assistimos ao jogo hoje.|Hoje nós assistimos ao jogo.|Assistimos o jogo hoje.|Hoje assistimos o jogo.|Assistimos ao jogo hoje.|Hoje assistimos ao jogo.|A gente vai assistir o jogo hoje.|Hoje a gente vai assistir o jogo.|A gente vai assistir ao jogo hoje.|Hoje a gente vai assistir ao jogo.|Nós vamos assistir o jogo hoje.|Hoje nós vamos assistir o jogo.|Nós vamos assistir ao jogo hoje.|Hoje nós vamos assistir ao jogo.|Vamos assistir o jogo hoje.|Hoje vamos assistir o jogo.|Vamos assistir ao jogo hoje.|Hoje vamos assistir ao jogo."><p class="fi">Katsomme ottelua tänään.</p><p class="s" data-fi="Katsomme ottelua tänään.">A gente assiste o jogo hoje.</p></div>
    <div class="kaanna" data-oikea="Posso me sentar?|Eu posso me sentar?|Posso sentar?|Eu posso sentar?|Posso me sentar aqui?|Eu posso me sentar aqui?|Posso sentar aqui?|Eu posso sentar aqui?|Dá pra sentar aqui?|Dá para sentar aqui?|Dá pra sentar?|Dá para sentar?|Posso sentar-me?|Posso sentar-me aqui?"><p class="fi">Saanko istua?</p><p class="s" data-fi="Saanko istua?">Posso me sentar?</p></div>
    <div class="kaanna" data-oikea="Eu me sinto mal.|Me sinto mal.|Eu tô me sentindo mal.|Tô me sentindo mal.|Eu estou me sentindo mal.|Estou me sentindo mal.|Eu tô mal.|Tô mal.|Eu estou mal.|Estou mal."><p class="fi">Minulla on huono olo.</p><p class="s" data-fi="Minulla on huono olo.">Eu me sinto mal.</p></div>
    <div class="kaanna" data-oikea="Eu torço pro Cruzeiro.|Torço pro Cruzeiro.|Eu torço para o Cruzeiro.|Torço para o Cruzeiro.|Eu torço pelo Cruzeiro.|Torço pelo Cruzeiro.|Eu torço pra Raposa.|Torço pra Raposa.|Eu torço para a Raposa.|Torço para a Raposa.|Eu torço pela Raposa.|Torço pela Raposa.|O meu time é o Cruzeiro.|Meu time é o Cruzeiro."><p class="fi">Kannatan Cruzeiroa.</p><p class="s" data-fi="Kannatan Cruzeiroa.">Eu torço pro Cruzeiro.</p></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 12, 10 ja 6</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Kertaa</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p><span class="pt">Que</span> <span class="aukko" data-oikea="tamanho"></span> <span class="pt">você usa?</span> (koko)</p>
      <p><span class="pt">Posso</span> <span class="aukko" data-oikea="trocar"></span> <span class="pt">esta calça?</span> (vaihtaa)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="te"></span> <span class="pt">mostro o meu time.</span> (sinulle)</p>
      <p><span class="pt">Tem essa camiseta em</span> <span class="aukko" data-oikea="preto"></span>? (musta)</p>
      <p><span class="pt">Obrigado, tô só</span> <span class="aukko" data-oikea="olhando"></span>. (katselen vain)</p>
      <p><span class="pt">A calça não</span> <span class="aukko" data-oikea="serve"></span><span class="pt">. Tá apertada.</span> (<span class="pt">servir</span>)</p>
      <p><span class="pt">A que</span> <span class="aukko" data-oikea="horas"></span> <span class="pt">chega o voo?</span> (kellonaika)</p>
      <p><span class="pt">O ônibus tá</span> <span class="aukko" data-oikea="atrasado"></span>. (myöhässä)</p>
      <p>(milloin?) <span class="aukko" data-oikea="Quando"></span> <span class="pt">chega o voo?</span></p>
      <p><span class="pt">O pão de queijo da Marta é muito</span> <span class="aukko" data-oikea="gostoso"></span>! (herkullinen)</p>
    </div>
  </div>
</section>

<section class="osio" data-paikka="bh-bairro">
  <h2>Perheen päivä kellotaululla</h2>
  <p class="ohje">Napauta riviä: kello kääntyy oikeaan aikaan ja kertoja lukee lauseen. ”Soita kaikki” käy läpi koko päivän aamusta yöhön.</p>
  <div class="aikajana">
    <p data-aika="6:00" data-hahmo="walker" data-fi="Walker nousee kuudelta.">O Walker se levanta às seis.</p>
    <p data-aika="6:30" data-hahmo="walker" data-fi="Hän juo aamukahvin ja menee pilatekseen.">Ele toma café e vai para o pilates.</p>
    <p data-aika="7:00" data-hahmo="jay" data-fi="Jay nousee seitsemältä. Myöhään!">O Jay se levanta às sete. Tarde!</p>
    <p data-aika="8:00" data-hahmo="anderson" data-fi="Anderson pukeutuu ja lähtee jakamaan kirjeitä.">O Anderson se veste e sai com as cartas.</p>
    <p data-aika="10:00" data-hahmo="marta" data-fi="Marta juttelee naapureiden kanssa.">A Marta conversa com os vizinhos.</p>
    <p data-aika="12:00" data-hahmo="marta" data-fi="Perhe syö lounasta keskipäivällä.">A família almoça ao meio-dia.</p>
    <p data-aika="15:00" data-hahmo="walker" data-fi="Iltapäivällä Walker kalastaa tai soittaa huuliharppua.">À tarde, o Walker pesca ou toca gaita.</p>
    <p data-aika="22:00" data-hahmo="marta" data-fi="Marta ja Walker menevät nukkumaan kymmeneltä.">A Marta e o Walker se deitam às dez.</p>
    <p data-aika="2:00" data-hahmo="jay" data-fi="Jay menee nukkumaan kahdelta yöllä!">O Jay se deita às duas da manhã!</p>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: päivä ja jalkapallo</h2>
  <div class="teema" data-otsikko="Päivä ja jalkapallo" data-sanat="acordar,levantar-se,sentar-se,sentir-se,lembrar-se,tomar banho,café da manhã,jantar,começar,cedo,sempre,nunca,às vezes,todo dia,todo mundo,toalha,assistir,jogo,time,dormir,depois,torcer,gol"></div>
</section>

<section class="osio" data-paikka="bh-bairro">
  <h2>Kotitehtävä</h2>
  <div class="kotitehtava" data-id="l13">
    <p>Täytä oma päiväsi (se tallentuu tähän selaimeen). Kirjoita sitten viisi lausetta päivästäsi: milloin heräät ja nouset, mitä teet illalla ja mitä teet aina tai joskus. Käytä ainakin yhtä refleksiiviverbiä (esimerkiksi <span class="pt">me levanto</span>) ja kahta kellonaikaa. Sano teksti ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l13-rutiini" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">O meu dia</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">De manhã</span> <input name="aamu" placeholder="Eu acordo às sete."></label>
        <label><span class="pt">Depois</span> <input name="sitten" placeholder="Depois eu tomo banho e tomo café."></label>
        <label><span class="pt">À tarde</span> <input name="iltapaiva" placeholder="À tarde eu trabalho."></label>
        <label><span class="pt">À noite</span> <input name="ilta" placeholder="À noite eu assisto o jogo."></label>
        <label><span class="pt">Às vezes</span> <input name="joskus" placeholder="Às vezes eu durmo tarde."></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Minä nousen seitsemältä.">Eu me levanto às sete.</p>
      <p class="s" data-fi="Sitten käyn suihkussa ja juon kahvia.">Depois eu tomo banho e tomo café.</p>
      <p class="s" data-fi="Menen töihin kahdeksalta.">Eu vou para o trabalho às oito.</p>
      <p class="s" data-fi="Illalla katson ottelun.">À noite eu assisto o jogo.</p>
      <p class="s" data-fi="Menen aina myöhään nukkumaan.">Eu sempre durmo tarde.</p>
    </details>
  </div>
</section>

<aside class="kulttuuri" data-paikka="mineirao">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Kaupunki, joka on jaettu kahteen leiriin</h3>
  <figure class="kuva" data-kuva="mineirao"></figure>
  <p>Belo Horizontessa on kaksi suurta jalkapalloseuraa, ja kaupunki on jaettu niiden välillä. <span class="pt">Atlético Mineiro</span> eli Atlético (lempinimi <span class="pt">Galo</span>, ”kukko”) pelaa mustavalkoisissa paidoissa ja on perustettu vuonna 1908. <span class="pt">Cruzeiro</span> (lempinimi <span class="pt">Raposa</span>, ”kettu”) pelaa sinivalkoisissa paidoissa ja on perustettu vuonna 1921. Nimi tulee eteläisen taivaan Etelän Rististä (<span class="pt">Cruzeiro do Sul</span>), joka on seuran vaakunassa. Alkuun seura oli nimeltään <span class="pt">Palestra Italia</span>, ja nykyisen nimen se otti 1942.</p>
  <p>Seurojen välistä ottelua kutsutaan nimellä <span class="pt">Clássico Mineiro</span>. Fanit ovat <span class="pt">torcedores</span>, ja verbi <span class="pt">torcer</span> tarkoittaa ”kannattaa, kannustaa”. Moni perhe on jakautunut kahteen leiriin.</p>
  <p><span class="pt">Mineirão</span> on kaupungin suuri stadion Pampulhan alueella. Sen virallinen nimi on Estádio Governador Magalhães Pinto, ja se avattiin vuonna 1965. Molemmat seurat ovat pelanneet siellä kotiotteluitaan. Vuoden 2014 jalkapallon MM-kisoissa Mineirãossa pelattiin Brasilian ja Saksan välierä, jonka Saksa voitti 7–1. Tarinassa Murilo, Maian ystävä ja historianopettaja, on Atléticon fani.</p>
</aside>
`
});
