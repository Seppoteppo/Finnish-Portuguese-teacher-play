/* Jakso 12: Kesävaatteita Savassissa. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet (aa = suomalaisin kirjaimin, ipa = kansainvälinen) noudattavat Belo Horizonten ääntämystä.
   Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l12, ja sen sitova ”Tottakain arvio l12 ja pääistunnon linjaus”;
   sanat docs/UUDISTUS_TREMBAO_SANAT.md, l12): opetuslohkot O1–O9, kunkin perässä tehtävä T1–T9 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogin 22 äänitettyä repliikkiä ennallaan (XTTS); kaksi uutta repliikkiä: Maia (nainen0)
   Marinan ”Por isso…” -repliikin jälkeen ja kertoja dialogin viimeisenä. O4:n minikohtauksen myyjä on nimetön pieni rooli
   neutraalilla äänellä (nainen5). Sovituskoppi-komponentti ennallaan; kuitti on tavallinen dokumentti kuten l11:ssä. */
Kurssi.lisaa({
  id: 'l12',
  lyhyt: '12',
  jakso: 'Jakso 12',
  otsikko: 'Vaatteet ja värit: objektipronominit',
  lahde: 'Aihe: vaatteet ja värit, koko ja sovitus, vaihto · Kielioppi: objektipronominit me, te, ele, ela · Ääntäminen: konsonanttien kertaus',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, kotona Belo Horizontessa' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, opettelee portugalia' },
    marina: { nimi: 'Marina', tyyppi: 'nainen', vaihto: 2, kuvaus: 'Maian lapsuudenystävä, sairaanhoitaja; järjestää kaiken ja puhuu nopeasti' },
    vendedora: { nimi: 'Myyjä', tyyppi: 'nainen', vaihto: 5, kuvaus: 'myyjä toisessa vaatekaupassa Savassissa (esimerkkikohtaus)' }
  },

  aiheet: ['raha', 'ominaisuus', 'kaupunki', 'toiminta'],
  uudistettu: true,

  /* Jäädytetyt 23 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l12; me lisätty pääistunnossa 14.12.). Avain = rivin pääsana:
     tô só olhando = rivi ”(es)tô só olhando”, outro = rivi ”outro / outra”, ficar bem = rivi ”ficar bem (em)”. Rivin muut
     muodot (outra, estou só olhando, fica bem, preta, branca …) ovat sanat-kentässä tai aiemmilla oppitunneilla. */
  sanasto: [
    'te', 'me', 'mostrar', 'usar', 'servir', 'ficar bem', 'tô só olhando', 'tamanho', 'provador', 'apertado', 'largo',
    'camiseta', 'calça', 'chinelo', 'cor', 'preto', 'branco', 'azul', 'vermelho', 'verde', 'protetor solar', 'outro', 'trocar'
  ],

  sanat: {
  // <SANAT>
    // jakson uudet sanat (uudistus 14.12.2026; aiemmin määritellyt avaimet ovat aiemmilla oppitunneilla)
    'te': { fi: 'sinua, sinut; sinulle', aa: 'tsi', ipa: '[tʃi]', sl: 'objektipronomini', huom: 'verbin edessä: Eu te ajudo = autan sinua; Posso te ajudar? Kieliopissa sana kuuluu muotoon tu, mutta Brasiliassa sitä käytetään {você}-puheessa' },
    'me': { fi: 'minua, minut; minulle', aa: 'mi', ipa: '[mi]', sl: 'objektipronomini', huom: 'verbin edessä: A Marina me ajuda = Marina auttaa minua; Pode me mostrar? = voitko näyttää minulle?' },
    'mostro': { fi: 'minä näytän', aa: 'MOS-tru', ipa: '[ˈmostɾu]', sl: 'verbi {mostrar}', huom: 'Eu te mostro = näytän sinulle' },
    'usar': { fi: 'käyttää; pitää yllään', aa: 'u-ZAH', ipa: '[uˈzah]', sl: 'verbi, perusmuoto', huom: 'säännöllinen -ar-verbi: eu {uso}, você {usa}' },
    'uso': { fi: 'minä käytän; minulla on yllä', aa: 'U-zu', ipa: '[ˈuzu]', sl: 'verbi {usar}', huom: 'Eu uso tamanho M = käytän kokoa M' },
    'usa': { fi: 'käyttää; sinä käytät', aa: 'U-za', ipa: '[ˈuzɐ]', sl: 'verbi {usar}' },
    'servir': { fi: 'sopia (kokonsa puolesta), käydä; palvella; tarjoilla', aa: 'seh-VIH', ipa: '[sehˈvih]', sl: 'verbi, perusmuoto', huom: '{não serve} = ei käy, ei sovi' },
    'serve': { fi: 'sopii (kokonsa puolesta), käy; palvelee', aa: 'SEH-vi', ipa: '[ˈsɛhvi]', sl: 'verbi {servir}', huom: 'Não serve = ei käy, ei sovi' },
    'servem': { fi: 'sopivat, käyvät (kokonsa puolesta)', aa: 'SEH-vẽi', ipa: '[ˈsɛhvẽj]', sl: 'verbi {servir}', huom: 'As calças não servem = housut eivät käy (puheessa yleensä yksikkö: a calça não serve)' },
    'não serve': { fi: 'ei käy, ei sovi (koko)', aa: 'NÃU SEH-vi', ipa: '[ˈnɐ̃w ˈsɛhvi]', sl: 'ilmaus', huom: '{não} + {serve}; sanotaan sekä tiukasta että väljästä vaatteesta' },
    'ficar bem': { fi: 'pukea, sopia (jollekulle)', aa: 'fi-KAH BẼI', ipa: '[fiˈkah bẽj]', sl: 'ilmaus', huom: 'ficar bem em alguém: Fica bem em você! = Pukee sinua!' },
    'fica bem': { fi: 'pukee, sopii (jollekulle)', aa: 'FI-ka BẼI', ipa: '[ˈfikɐ bẽj]', sl: 'ilmaus', huom: 'perusmuoto {ficar bem}; Fica bem em você! = Pukee sinua!' },
    'tô só olhando': { fi: 'katselen vain', aa: 'TO SO o-LJÃ-du', ipa: '[ˈto ˈsɔ oˈʎɐ̃du]', sl: 'ilmaus, puhekieli', huom: 'vastaus myyjälle, kun haluat katsella rauhassa: Obrigado, tô só olhando. Kirjakielessä {estou só olhando}' },
    'estou só olhando': { fi: 'katselen vain', aa: 'es-TOU SO o-LJÃ-du', ipa: '[esˈtow ˈsɔ oˈʎɐ̃du]', sl: 'ilmaus', huom: 'puheessa {tô só olhando}' },
    'olhando': { fi: 'katsomassa, katselemassa', aa: 'o-LJÃ-du', ipa: '[oˈʎɐ̃du]', sl: 'verbi {olhar}', huom: 'ndo-muoto: tô só olhando = katselen vain' },
    'olhar': { fi: 'katsoa, katsella', aa: 'o-LJAH', ipa: '[oˈʎah]', sl: 'verbi, perusmuoto' },
    'tamanho': { fi: 'koko', aa: 'ta-MÃ-nju', ipa: '[taˈmɐ̃ɲu]', sl: 'substantiivi, maskuliini', huom: 'Que tamanho você usa? = mitä kokoa käytät? Vaatekoot P, M, {g}, GG' },
    'g': { fi: 'G (vaatekoko: iso)', aa: 'ZHE', ipa: '[ʒe]', sl: 'kirjain', huom: 'vaatekoot: P, M, G, GG = pieni, keskikoko, iso, tosi iso' },
    'm': { fi: 'M (vaatekoko: keskikoko)', aa: 'E-mi', ipa: '[ˈemi]', sl: 'kirjain', huom: 'vaatekoot: P, M, G, GG = pieni, keskikoko, iso, tosi iso' },
    'provador': { fi: 'sovituskoppi', aa: 'pro-va-DOH', ipa: '[pɾovaˈdoh]', sl: 'substantiivi, maskuliini', huom: 'verbistä {provar} = sovittaa' },
    'apertado': { fi: 'tiukka, ahdas', aa: 'a-peh-TA-du', ipa: '[apehˈtadu]', sl: 'adjektiivi', huom: 'feminiini {apertada}; vastakohta {largo}' },
    'apertada': { fi: 'tiukka (feminiinisanan edellä)', aa: 'a-peh-TA-da', ipa: '[apehˈtadɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {apertado}' },
    'largo': { fi: 'väljä, leveä', aa: 'LAH-gu', ipa: '[ˈlahɡu]', sl: 'adjektiivi', huom: 'feminiini {larga}. Espanjan ansa: espanjan largo = pitkä, mutta portugaliksi pitkä on {comprido}' },
    'larga': { fi: 'väljä, leveä (feminiinisanan edellä)', aa: 'LAH-ga', ipa: '[ˈlahɡɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {largo}. Espanjan ansa: ei ”pitkä”' },
    'camiseta': { fi: 't-paita', aa: 'ka-mi-ZE-ta', ipa: '[kamiˈzetɐ]', sl: 'substantiivi, feminiini' },
    'calça': { fi: 'housut', aa: 'KAU-sa', ipa: '[ˈkawsɐ]', sl: 'substantiivi, feminiini', huom: 'portugaliksi yksikkö, vaikka suomeksi monikko: a calça; monikko {calças}' },
    'calças': { fi: 'housut (monikko)', aa: 'KAU-sas', ipa: '[ˈkawsɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {calça}; puheessa yksi housupari on yleensä a calça' },
    'chinelo': { fi: 'varvastossu, varvassandaali', aa: 'shi-NE-lu', ipa: '[ʃiˈnɛlu]', sl: 'substantiivi, maskuliini', huom: 'Brasilian kesän arkikenkä; usein yksikössä: o chinelo = varvastossut; monikko {chinelos}' },
    'chinelos': { fi: 'varvastossut', aa: 'shi-NE-lus', ipa: '[ʃiˈnɛlus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {chinelo}' },
    'cor': { fi: 'väri', aa: 'KOH', ipa: '[koh]', sl: 'substantiivi, feminiini', huom: 'a cor; monikko {cores}; {de que cor} = minkä värinen' },
    'cores': { fi: 'värit', aa: 'KO-ris', ipa: '[ˈkoɾis]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {cor}' },
    'de que cor': { fi: 'minkä värinen?', aa: 'di KI KOH', ipa: '[dʒi ki ˈkoh]', sl: 'kysymys', huom: 'De que cor é? = Minkä värinen se on? De que cor você gosta? = Mistä väristä pidät?' },
    'preto': { fi: 'musta', aa: 'PRE-tu', ipa: '[ˈpɾetu]', sl: 'adjektiivi', huom: 'feminiini {preta}' },
    'preta': { fi: 'musta (feminiinisanan edellä)', aa: 'PRE-ta', ipa: '[ˈpɾetɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {preto}' },
    'pretas': { fi: 'mustat (feminiinin monikko)', aa: 'PRE-tas', ipa: '[ˈpɾetɐs]', sl: 'adjektiivi, feminiini, monikko', huom: 'perusmuoto {preto}; yksikkö {preta}' },
    'em preto': { fi: 'mustana (vaatteesta)', aa: 'ẽi PRE-tu', ipa: '[ẽj ˈpɾetu]', sl: 'ilmaus', huom: 'Tem em preto? = Onko tätä mustana?' },
    'branco': { fi: 'valkoinen; (ihmisestä) kalpea', aa: 'BRÃ-ku', ipa: '[ˈbɾɐ̃ku]', sl: 'adjektiivi', huom: 'feminiini {branca}' },
    'branca': { fi: 'valkoinen (feminiinisanan edellä)', aa: 'BRÃ-ka', ipa: '[ˈbɾɐ̃kɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {branco}' },
    'azul': { fi: 'sininen', aa: 'a-ZUU', ipa: '[aˈzuw]', sl: 'adjektiivi', huom: 'sama molemmissa suvuissa: o chinelo azul, a camiseta azul; monikko {azuis}' },
    'vermelho': { fi: 'punainen', aa: 'veh-ME-lju', ipa: '[vehˈmeʎu]', sl: 'adjektiivi', huom: 'feminiini {vermelha}' },
    'vermelha': { fi: 'punainen (feminiinisanan edellä)', aa: 'veh-ME-lja', ipa: '[vehˈmeʎɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {vermelho}' },
    'verde': { fi: 'vihreä', aa: 'VEH-di', ipa: '[ˈvehdʒi]', sl: 'adjektiivi', huom: 'sama molemmissa suvuissa: o chinelo verde, a camiseta verde' },
    'protetor solar': { fi: 'aurinkovoide', aa: 'pro-te-TOH so-LAH', ipa: '[pɾoteˈtoh soˈlah]', sl: 'substantiivi, maskuliini', huom: 'o protetor solar; saa apteekista ({farmácia}). {protetor} = suoja, {solar} = aurinko-' },
    'protetor': { fi: 'suoja, suojain', aa: 'pro-te-TOH', ipa: '[pɾoteˈtoh]', sl: 'substantiivi, maskuliini' },
    'solar': { fi: 'aurinko- (aurinkoon liittyvä)', aa: 'so-LAH', ipa: '[soˈlah]', sl: 'adjektiivi' },
    'trocar': { fi: 'vaihtaa', aa: 'tro-KAH', ipa: '[tɾoˈkah]', sl: 'verbi, perusmuoto', huom: 'säännöllinen -ar-verbi; trocar por = vaihtaa johonkin: trocar por outro tamanho. Älä sekoita sanaan {troco} (vaihtoraha)' },
    'trocas': { fi: 'vaihdot', aa: 'TRO-kas', ipa: '[ˈtɾɔkɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'kuitissa: Trocas em até 30 dias = vaihto 30 päivän sisällä; vrt. {trocar}' },
    'em até': { fi: 'viimeistään … sisällä', aa: 'ẽi a-TE', ipa: '[ẽj aˈtɛ]', sl: 'ilmaus', huom: 'em até 30 dias = 30 päivän sisällä' },
    'estar de': { fi: 'olla yllä (vaatteesta), olla pukeutunut johonkin', aa: 'es-TAH di', ipa: '[esˈtah dʒi]', sl: 'ilmaus', huom: 'O Jay está de casaco = Jaylla on takki yllään; puheessa {tá de}' },
    'está de': { fi: 'on yllään, on pukeutunut johonkin', aa: 'es-TA di', ipa: '[esˈta dʒi]', sl: 'ilmaus', huom: 'perusmuoto {estar de}; Jay está de casaco = Jaylla on takki yllään' },
    'tá de': { fi: 'on yllään (puhekieltä)', aa: 'TA di', ipa: '[ˈta dʒi]', sl: 'ilmaus, puhekieli', huom: 'perusmuoto {estar de}; = {está de}' },
    'pra ele': { fi: 'hänelle (miehelle); sille', aa: 'pra E-li', ipa: '[pɾa ˈeli]', sl: 'ilmaus', huom: '{pra} + {ele}; naiselle {pra ela}' },
    'pra ela': { fi: 'hänelle (naiselle); sille', aa: 'pra E-la', ipa: '[pɾa ˈɛlɐ]', sl: 'ilmaus', huom: '{pra} + {ela}; miehelle {pra ele}' },
    // kuplat: dialogi (ei opeteta)
    'savassi': { fi: 'Savassi (Belo Horizonten kaupunginosa)', aa: 'sa-va-SI', ipa: '[savaˈsi]', sl: 'paikan nimi' },
    'estar com calor': { fi: 'olla kuuma, hikoilla', aa: 'es-TAH kõ ka-LOH', ipa: '[esˈtah kõ kaˈloh]', sl: 'ilmaus', huom: 'vastakohta {estar com frio}' },
    'estar com frio': { fi: 'olla kylmä, palella', aa: 'es-TAH kõ FRIU', ipa: '[esˈtah kõ fɾiw]', sl: 'ilmaus' },
    'comprida': { fi: 'pitkä (feminiinisanan edellä)', aa: 'kõ-PRI-da', ipa: '[kõˈpɾidɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {comprido}' },
    'comprido': { fi: 'pitkä', aa: 'kõ-PRI-du', ipa: '[kõˈpɾidu]', sl: 'adjektiivi', huom: 'feminiini {comprida}; vastakohta {curto}. Ei sama kuin {largo}' },
    'curta': { fi: 'lyhyt (feminiinisanan edellä)', aa: 'KUH-ta', ipa: '[ˈkuhtɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {curto}' },
    'curto': { fi: 'lyhyt', aa: 'KUH-tu', ipa: '[ˈkuhtu]', sl: 'adjektiivi', huom: 'feminiini {curta}; vastakohta {comprido}' },
    'organizar': { fi: 'järjestää, organisoida', aa: 'oh-ga-ni-ZAH', ipa: '[ohɡaniˈzah]', sl: 'verbi, perusmuoto' },
    'organiza': { fi: 'järjestää', aa: 'oh-ga-NI-za', ipa: '[ohɡaˈnizɐ]', sl: 'verbi {organizar}' },
    'odeio': { fi: 'minä vihaan', aa: 'o-DE-iu', ipa: '[oˈdeju]', sl: 'verbi {odiar}' },
    'ajudo': { fi: 'minä autan', aa: 'a-ZHU-du', ipa: '[aˈʒudu]', sl: 'verbi {ajudar}', huom: 'Eu te ajudo = autan sinua' },
    'calma': { fi: 'rauhoitu!; rauhallisuus', aa: 'KAU-ma', ipa: '[ˈkawmɐ]', sl: 'huudahdus; substantiivi, feminiini', huom: 'Calma, Jay! = Rauhoitu, Jay!' },
    'claro': { fi: 'tietysti, totta kai', aa: 'KLA-ru', ipa: '[ˈklaɾu]', sl: 'adverbi; adjektiivi', huom: 'adjektiivina myös vaalea, kirkas' },
    'rápido': { fi: 'nopeasti; nopea', aa: 'HA-pi-du', ipa: '[ˈhapidu]', sl: 'adverbi, adjektiivi', huom: 'fala muito rápido = puhuu tosi nopeasti' },
    'experimentar': { fi: 'sovittaa; kokeilla', aa: 'es-pe-ri-mẽ-TAH', ipa: '[espeɾimẽˈtah]', sl: 'verbi, perusmuoto', huom: 'arkipuheessa tavallisemmin {provar} (jakso 11)' },
    'vai até o pé': { fi: 'ulottuu jalkaan asti', aa: 'VAI a-TE u PE', ipa: '[ˈvaj aˈtɛ u ˈpɛ]', sl: 'ilmaus', huom: '{vai} = menee, {até} = asti, {pé} = jalka' },
    'contrário': { fi: 'vastakohta', aa: 'kõ-TRA-riu', ipa: '[kõˈtɾaɾju]', sl: 'substantiivi, maskuliini', huom: 'o contrário de = jonkin vastakohta' },
    'perfeito': { fi: 'täydellinen', aa: 'peh-FEI-tu', ipa: '[pehˈfejtu]', sl: 'adjektiivi' },
    'acha': { fi: 'luulee; sinä luulet', aa: 'A-sha', ipa: '[ˈaʃɐ]', sl: 'verbi {achar}', huom: 'Você acha? = Luuletko?' },
    'por isso': { fi: 'siksi, sen vuoksi', aa: 'po-RI-su', ipa: '[poˈɾisu]', sl: 'ilmaus', huom: '{por} + {isso}' },
    'chapéus': { fi: 'hatut', aa: 'sha-PEUS', ipa: '[ʃaˈpɛws]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {chapéu}' },
    'chapéu': { fi: 'hattu', aa: 'sha-PEU', ipa: '[ʃaˈpɛw]', sl: 'substantiivi, maskuliini' },
    'pareço': { fi: 'minä näytän (joltakin)', aa: 'pa-RE-su', ipa: '[paˈɾesu]', sl: 'verbi {parecer}', huom: 'pareço brasileiro = näytän brasilialaiselta' },
    'falta': { fi: 'puuttuu', aa: 'FAU-ta', ipa: '[ˈfawtɐ]', sl: 'verbi {faltar}', huom: 'Falta o chinelo = varvastossut puuttuvat vielä' },
    // kuplat: sovituskoppi-komponentti
    'boné': { fi: 'lippalakki', aa: 'bo-NE', ipa: '[boˈnɛ]', sl: 'substantiivi, maskuliini' },
    'levá-la': { fi: 'ottaa se, viedä se (feminiini, kirjakieli)', aa: 'le-VA-la', ipa: '[leˈvalɐ]', sl: 'verbi {levar} + objektipronomini', huom: 'puhekielessä ”levar ela”; maskuliini {levá-lo}' },
    'levá-lo': { fi: 'ottaa se, viedä se (maskuliini, kirjakieli)', aa: 'le-VA-lu', ipa: '[leˈvalu]', sl: 'verbi {levar} + objektipronomini', huom: 'puhekielessä ”levar ele”; feminiini {levá-la}' },
    // kuplat: kuitti ja Treino
    'calor moda': { fi: 'Calor Moda (keksitty vaatekaupan nimi)', aa: 'ka-LOH MO-da', ipa: '[kaˈloh ˈmɔdɐ]', sl: 'nimi', huom: '{calor} = helle, {moda} = muoti' },
    'moda': { fi: 'muoti', aa: 'MO-da', ipa: '[ˈmɔdɐ]', sl: 'substantiivi, feminiini' },
    'pois não': { fi: 'miten voin auttaa? (myyjä, tarjoilija); kyllä, toki', aa: 'POIS NÃU', ipa: '[ˈpojs ˈnɐ̃w]', sl: 'ilmaus', huom: 'kohtelias myyjän kysymys; ei tarkoita ”ei”' },
    // vanhan sivun kuplat (eivät enää sivulla; muut oppitunnit voivat viitata niihin)
    'meia': { fi: 'sukka', aa: 'MEI-a', ipa: '[ˈmejɐ]', sl: 'substantiivi, feminiini' },
    'meias': { fi: 'sukat', aa: 'ME-ias', ipa: '[ˈmejɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {meia}' },
    'compras': { fi: 'ostokset', aa: 'KÕ-pras', ipa: '[ˈkõpɾɐs]', sl: 'substantiivi, feminiini, monikko', huom: '”fazer compras” = tehdä ostoksia' },
    'caça': { fi: 'metsästys', aa: 'KA-sa', ipa: '[ˈkasɐ]', sl: 'substantiivi, feminiini', huom: 'ääntyy ”KA-sa”, ei sama kuin {casa}' },
    'malha': { fi: 'neulos, trikoo', aa: 'MA-lja', ipa: '[ˈmaʎɐ]', sl: 'substantiivi, feminiini', huom: 'vrt. {mala}' },
    'vestido': { fi: 'mekko', aa: 'ves-TSI-du', ipa: '[vesˈtʃidu]', sl: 'substantiivi, maskuliini' },
    'saia': { fi: 'hame; (verbi) lähde!', aa: 'SA-ia', ipa: '[ˈsajɐ]', sl: 'substantiivi, feminiini', huom: 'sama kirjoitusasu on verbin {sair} käskymuoto: ”saia!” = lähde!' },
    'blusa': { fi: 'pusero', aa: 'BLU-za', ipa: '[ˈbluzɐ]', sl: 'substantiivi, feminiini' },
    'tênis': { fi: 'lenkkari, tennari; tennis', aa: 'TẼ-nis', ipa: '[ˈtẽnis]', sl: 'substantiivi, maskuliini', huom: 'sama muoto yksikössä ja monikossa' },
    'óculos de sol': { fi: 'aurinkolasit', aa: 'O-ku-luz di SOU', ipa: '[ˈɔkuluz dʒi sɔw]', sl: 'ilmaus, maskuliini monikko', huom: '{óculos} on aina monikko' },
    'óculos': { fi: 'silmälasit', aa: 'O-ku-lus', ipa: '[ˈɔkulus]', sl: 'substantiivi, maskuliini, monikko' },
    'desconto': { fi: 'alennus', aa: 'dis-KÕ-tu', ipa: '[dʒisˈkõtu]', sl: 'substantiivi, maskuliini' },
    'liquidação': { fi: 'alennusmyynti, loppuunmyynti', aa: 'li-kui-da-SÃU', ipa: '[likwidaˈsɐ̃w]', sl: 'substantiivi, feminiini' },
    'cinza': { fi: 'harmaa', aa: 'SĨ-za', ipa: '[ˈsĩzɐ]', sl: 'adjektiivi', huom: 'sama molemmissa suvuissa' },
    'marrom': { fi: 'ruskea', aa: 'ma-HÕ', ipa: '[maˈhõ]', sl: 'adjektiivi', huom: 'sama molemmissa suvuissa' },
    'rosa': { fi: 'vaaleanpunainen; ruusu', aa: 'HO-za', ipa: '[ˈhɔzɐ]', sl: 'adjektiivi, substantiivi, feminiini', huom: 'väri ei taivu' },
    'amarelo': { fi: 'keltainen', aa: 'a-ma-RE-lu', ipa: '[amaˈɾɛlu]', sl: 'adjektiivi', huom: 'feminiini ”amarela”' },
    'roxo': { fi: 'violetti', aa: 'HO-shu', ipa: '[ˈhoʃu]', sl: 'adjektiivi', huom: 'feminiini ”roxa”' },
    'lhes': { fi: 'heille; teille (kirjakieli)', aa: 'LJIS', ipa: '[ʎis]', sl: 'objektipronomini', huom: 'puheessa ”pra eles”' },
    'lo': { fi: 'sen, hänet (verbin perässä, kirjakieli)', aa: 'LU', ipa: '[lu]', sl: 'objektipronomini', huom: 'muoto {o} perusmuodon -r:n jälkeen: ”vê-lo”' },
    'la': { fi: 'sen, hänet (verbin perässä, kirjakieli)', aa: 'LA', ipa: '[la]', sl: 'objektipronomini', huom: 'muoto {a} perusmuodon -r:n jälkeen: ”comprá-la”' },
    'ajudá-lo': { fi: 'auttaa häntä (kirjakieli)', aa: 'a-zhu-DA-lu', ipa: '[aʒuˈdalu]', sl: 'verbi + objektipronomini', huom: 'perusmuoto {ajudar}; puheessa ”ajudar ele”' },
    'comprá-la': { fi: 'ostaa se (kirjakieli)', aa: 'kõ-PRA-la', ipa: '[kõˈpɾalɐ]', sl: 'verbi + objektipronomini', huom: 'perusmuoto {comprar}; puheessa ”comprar ela” tai pelkkä {comprar}' },
    'vê-lo': { fi: 'nähdä hänet (kirjakieli)', aa: 'VE-lu', ipa: '[ˈvelu]', sl: 'verbi + objektipronomini', huom: 'perusmuoto {ver}; puheessa ”ver ele”' },
    // kulttuuri
    'curral': { fi: 'karjatarha', aa: 'ku-HAU', ipa: '[kuˈhaw]', sl: 'substantiivi, maskuliini' },
    'curral del rei': { fi: 'Curral del Rei (kylä, jonka paikalle Belo Horizonte rakennettiin)', aa: 'ku-HAU deu HEI', ipa: '[kuˈhaw dew hej]', sl: 'paikan nimi' },
    'del': { kieli: 'es', fi: 'espanjan ”de el” (-n, jonkun)', aa: 'DEL', ipa: '[del]', sl: 'espanjan sana', huom: 'vanhan kylän nimessä' },
    'avenida': { fi: 'iso katu, bulevardi', aa: 'a-ve-NI-da', ipa: '[aveˈnidɐ]', sl: 'substantiivi, feminiini' },
    'avenida do contorno': { fi: 'Avenida do Contorno (Belo Horizonten kehäkatu)', aa: 'a-ve-NI-da du kõ-TOH-nu', ipa: '[aveˈnidɐ du kõˈtohnu]', sl: 'paikan nimi' },
    'contorno': { fi: 'ääriviiva, kehä', aa: 'kõ-TOH-nu', ipa: '[kõˈtohnu]', sl: 'substantiivi, maskuliini' },
    'avenida afonso pena': { fi: 'Avenida Afonso Pena (Belo Horizonten pääkatu)', aa: 'a-ve-NI-da a-FÕ-su PE-na', ipa: '[aveˈnidɐ aˈfõsu ˈpenɐ]', sl: 'paikan nimi' },
    'afonso': { fi: 'Afonso (etunimi)', aa: 'a-FÕ-su', ipa: '[aˈfõsu]', sl: 'nimi' },
  // </SANAT>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat ostaa vaatteita: koko, väri, sovitus ja vaihto.</li>
  <li>Osaat sanoa, sopiiko vaate: <span class="pt">não serve</span>, <span class="pt">tá apertado</span>, <span class="pt">fica bem</span>.</li>
  <li>Osaat objektipronominit <span class="pt">me</span>, <span class="pt">te</span>, <span class="pt">ele</span> ja <span class="pt">ela</span>: <span class="pt">Eu te ajudo.</span></li>
</ul>
<p data-paikka="savassi">Belo Horizonte, Savassi. Jaylla on mukanaan vain suomalaisia talvivaatteita, mutta joulukuussa Brasiliassa on kesä. Maian ystävä Marina vie hänet ostoksille.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio" data-paikka="savassi">
  <h2>Dialogi: Roupa de verão</h2>
  <p class="ohje">Kuuntele ensin. Löydätkö Jayn kaksi espanjan virhettä? Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Belo Horizonte, Savassi. Tänään on hyvin kuuma.">Belo Horizonte, Savassi. Está muito quente hoje.</p>
    <p class="s" data-h="kertoja" data-fi="Jaylla on yllään pitkät housut ja takki. Hänellä on hyvin kuuma.">Jay está de calça comprida e de casaco. Ele está com muito calor.</p>
    <figure class="tarinakuva" data-tarinakuva="t12-1" data-alt="Piirros: aurinkoinen katu Savassissa. Jay hikoilee ruskeassa takissa, ja Maia viittoo kohti vaatekaupan ikkunaa, jossa on shortseja ja lippiksiä."></figure>
    <p class="s" data-h="kertoja" data-fi="Marina, Maian ystävä, on sairaanhoitaja. Hän järjestää kaiken ja puhuu hyvin nopeasti.">Marina, amiga da Maia, é enfermeira. Ela organiza tudo e fala muito rápido.</p>
    <p class="s" data-h="marina" data-fi="Jay, et voi pitää takkia täällä! Tänään ostetaan kesävaatteita.">Jay, você não pode usar casaco aqui! Hoje a gente compra roupa de verão.</p>
    <p class="s" data-h="jay" data-fi="Minulla on vain talvivaatteita. Vihaan kuumuutta.">Eu só tenho roupa de inverno. Eu odeio calor.</p>
    <p class="s" data-h="maia" data-fi="Rauhoitu, Jay. Marina auttaa sinua.">Calma, Jay. A Marina te ajuda.</p>
    <p class="s" data-h="marina" data-fi="Totta kai autan sinua! Ensin t-paita. Mistä väristä sinä pidät?">Eu te ajudo, claro! Primeiro, uma camiseta. De que cor você gosta?</p>
    <p class="s" data-h="jay" data-fi="Minä pidän sinisestä. (virhe: espanjan ”me gusta”)">Me gosta o azul.</p>
    <p class="s" data-h="marina" data-fi="Gostar-verbin kanssa tulee ”de”: eu gosto do azul. Ei ”me gosta”.">Gostar tem “de”: eu gosto do azul. Não é “me gosta”.</p>
    <p class="s" data-h="jay" data-fi="Minä pidän sinisestä. Saanko sovittaa?">Eu gosto do azul. Posso experimentar?</p>
    <p class="s" data-h="marina" data-fi="Saat! Sovituskoppi on tuolla.">Pode! O provador é ali.</p>
    <p class="s" data-h="jay" data-fi="Se ei käy. Se on tiukka.">Não serve. Está apertada.</p>
    <p class="s" data-h="marina" data-fi="Pyydän sinulle sitten isomman koon.">Então eu peço um tamanho maior pra você.</p>
    <p class="s" data-h="jay" data-fi="Nämä shortsit ovat tosi ”larga”. Ne yltävät jalkaan asti!">Esta bermuda é muito larga. Vai até o pé!</p>
    <p class="s" data-h="marina" data-fi="Pitkä, Jay! Larga on tiukan vastakohta: leveä, väljä.">Comprida, Jay! Larga é o contrário de apertada.</p>
    <p class="s" data-h="maia" data-fi="Espanjassa ”largo” on pitkä, mutta portugalissa ei.">Em espanhol “largo” é comprido, mas em português não.</p>
    <p class="s" data-h="jay" data-fi="Selvä. Haluan siis lyhyet shortsit. Nämä tässä, haluan ne.">Entendi. Então eu quero uma bermuda curta. Esta aqui, eu quero ela.</p>
    <p class="s" data-h="marina" data-fi="Tämä on täydellinen. Se pukee sinua!">Perfeito! Ela fica bem em você.</p>
    <p class="s" data-h="jay" data-fi="Luuletko? Olen hyvin valkoinen.">Você acha? Eu estou muito branco.</p>
    <p class="s" data-h="marina" data-fi="Siksi tarvitset aurinkoa! Näytän sinulle hattukaupan.">Por isso você precisa de sol! Vou te mostrar a loja de chapéus.</p>
    <p class="s" data-h="maia" data-fi="Voi että, Jay! Ja aurinkovoidetta myös!">Nó, Jay! E de protetor solar também!</p>
    <p class="s" data-h="jay" data-fi="Kiitti, Marina! Nyt minä näytän brasilialaiselta!">Valeu, Marina! Agora eu pareço brasileiro!</p>
    <p class="s" data-h="marina" data-fi="Ei vielä! Puuttuvat vielä varvastossut.">Ainda não! Falta o chinelo.</p>
    <p class="s" data-h="kertoja" data-fi="Jay ostaa sinisen t-paidan, shortsit ja mustat varvastossut.">O Jay leva uma camiseta azul, uma bermuda e um chinelo preto.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="te, provador, serve, tamanho, cor, bermuda">
      <p>Maia: <span class="pt">Calma, Jay. A Marina</span> <span class="aukko" data-oikea="te"></span> <span class="pt">ajuda.</span></p>
      <p>Marina: <span class="pt">Pode! O</span> <span class="aukko" data-oikea="provador"></span> <span class="pt">é ali.</span></p>
      <p>Jay: <span class="pt">Não</span> <span class="aukko" data-oikea="serve"></span><span class="pt">. Está apertada.</span></p>
      <p>Marina: <span class="pt">Então eu peço um</span> <span class="aukko" data-oikea="tamanho"></span> <span class="pt">maior pra você.</span></p>
    </div>
  </div>
</section>

<!-- O2 Kesävaatteet: camiseta, calça, chinelo, protetor solar; usar ja estar de → T2 -->
<section class="osio" data-paikka="savassi">
  <h2>Kesävaatteet: camiseta, calça, chinelo</h2>
  <p><span class="pt">Camiseta</span> on t-paita ja <span class="pt">calça</span> housut; portugaliksi housut ovat yksikössä: <span class="pt">a calça</span>. <span class="pt">Chinelo</span> on varvastossu, Brasilian kesän arkikenkä. <span class="pt">Usar</span> on käyttää ja pitää yllä: <span class="pt">eu uso</span>, <span class="pt">você usa</span>. Juuri nyt yllä olevasta vaatteesta sanotaan <span class="pt">estar de</span>: <span class="pt">O Jay está de casaco.</span> BH:n aurinkoon tarvitset aurinkovoidetta, <span class="pt">protetor solar</span>; sitä saa apteekista.</p>
  <p>Espanjasta: <span class="es-sana" lang="es">pantalón</span> on <span class="pt">calça</span> ja <span class="es-sana" lang="es">chancla</span> on <span class="pt">chinelo</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Kesällä käytän t-paitaa, shortseja ja varvastossuja.">No verão eu uso camiseta, bermuda e chinelo.</li>
    <li class="s" data-fi="Tänään Jaylla on yllään housut ja takki, mutta on kuuma.">Hoje o Jay está de calça e casaco, mas faz calor.</li>
    <li class="s" data-h="marina" data-fi="Jay, joulukuussa pidetään varvastossuja, ei takkia!">Jay, em dezembro a gente usa chinelo, não casaco!</li>
    <li class="s" data-fi="Mistä täältä läheltä saa aurinkovoidetta? – Tuolta apteekista.">Onde tem protetor solar aqui perto? – Ali, na farmácia.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t12-2" data-alt="Piirros: vaatekaupan sovituskopissa Jay katsoo peiliin, ja hänellä on keltainen lippis, sininen paita ja mustat shortsit. Maia nostaa kätensä iloisena."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Kesävaatteet</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="calça, chinelo, protetor solar, casaco, guarda-chuva">
      <p>(housut) <span class="pt">Faz calor! Eu não quero usar</span> <span class="aukko" data-oikea="calça"></span>.</p>
      <p>(varvastossut) <span class="pt">A Marina tá de</span> <span class="aukko" data-oikea="chinelo|chinelos"></span>.</p>
      <p>(aurinkovoide) <span class="pt">Na farmácia: – Moça, tem</span> <span class="aukko" data-oikea="protetor solar"></span>?</p>
    </div>
  </div>
</section>

<!-- O3 Värit ja ’toinen’: cor, preto, branco, azul, vermelho, verde, outro / outra → T3, T4 -->
<section class="osio" data-paikka="savassi">
  <h2>Värit: de que cor é?</h2>
  <p>Väri on <span class="pt">a cor</span>: <span class="pt">De que cor é?</span> (Minkä värinen se on?) Värisana tulee vaatteen perään ja taipuu kuten adjektiivi: <span class="pt">o chinelo preto</span>, <span class="pt">a camiseta preta</span>; <span class="pt">branco</span> – <span class="pt">branca</span>; <span class="pt">vermelho</span> – <span class="pt">vermelha</span>. <span class="pt">Azul</span> ja <span class="pt">verde</span> ovat samat molemmissa suvuissa: <span class="pt">a calça azul</span>, <span class="pt">o chinelo verde</span>. Kaupassa kysytään <span class="pt">Tem em preto?</span> (Onko tätä mustana?) ja <span class="pt">Tem outra cor?</span> (Onko muuta väriä?). <span class="pt">Outro</span> / <span class="pt">outra</span> on toinen, muu: <span class="pt">o outro tamanho</span>, <span class="pt">a outra camiseta</span>.</p>
  <p>Espanjasta: vaatteesta <span class="es-sana" lang="es">negro</span> on <span class="pt">preto</span>, <span class="es-sana" lang="es">rojo</span> on <span class="pt">vermelho</span> ja <span class="es-sana" lang="es">otro</span> / <span class="es-sana" lang="es">otra</span> on <span class="pt">outro</span> / <span class="pt">outra</span>.</p>
  <p class="ohje">Napauta väriä: Jay vaihtaa vaatteen, ja Marina sanoo mielipiteensä.</p>
  <div class="provador" data-h="jay" data-myyja="marina">
    <div data-esine="a camiseta" data-suku="f" data-osa="paita" data-varit="azul:#2b55a6,vermelha:#c0392b,verde:#2e8b57,amarela:#f1c40f,branca:#f4f4f4"></div>
    <div data-esine="o boné" data-suku="m" data-osa="lippis" data-varit="preto:#222222,branco:#f4f4f4,vermelho:#c0392b,laranja:#e67e22"></div>
  </div>
  <ul class="esim">
    <li class="s" data-fi="Minkä värinen tämä t-paita on? – Punainen.">De que cor é essa camiseta? – É vermelha.</li>
    <li class="s" data-fi="Pidän vihreistä varvastossuista, mutta mustat ovat halvemmat.">Eu gosto do chinelo verde, mas o preto é mais barato.</li>
    <li class="s" data-fi="Anteeksi, onko tätä t-paitaa valkoisena, kokoa G?">Moça, tem essa camiseta em branco, tamanho G?</li>
    <li class="s" data-h="marina" data-fi="No, etkö pidä sinisestä? Tuolla on muutakin väriä.">Uai, cê não gosta do azul? Tem outra cor ali.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Värit</h3>
    <p class="ohje">Kirjoita väri. Katso, onko vaate maskuliini vai feminiini. Vihje on suluissa.</p>
    <div class="aukot">
      <p>(musta) <span class="pt">A camiseta é</span> <span class="aukko" data-oikea="preta"></span>.</p>
      <p>(valkoinen) <span class="pt">O chinelo é</span> <span class="aukko" data-oikea="branco"></span>.</p>
      <p>(punainen) <span class="pt">Eu quero a calça</span> <span class="aukko" data-oikea="vermelha"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Mitä sanot?</h3>
    <p class="ohje">Lue tilanne ja kirjoita, mitä sanot myyjälle portugaliksi.</p>
    <div class="aukot">
      <p>Pidät t-paidasta mutta et sen väristä. Kysy myyjältä, onko muuta väriä. <span class="aukko" data-oikea="Tem outra cor?|Tem em outra cor?|Tem de outra cor?|Você tem outra cor?|Cê tem outra cor?|Ocê tem outra cor?|Vocês têm outra cor?|Tem outras cores?|Tem em outras cores?|Tem essa camiseta em outra cor?|Tem esta camiseta em outra cor?|Tem a camiseta em outra cor?|Essa camiseta tem outra cor?|Esta camiseta tem outra cor?|Essa camiseta tem em outra cor?|Esta camiseta tem em outra cor?|Tem essa em outra cor?|Tem esta em outra cor?|Tem outra cor dessa camiseta?|Tem outra cor desta camiseta?|Você tem essa camiseta em outra cor?|Cê tem essa camiseta em outra cor?"></span></p>
      <p>Kysy myyjältä, onko näitä housuja mustana. <span class="aukko" data-oikea="Tem essa calça em preto?|Tem esta calça em preto?|Tem a calça em preto?|Tem em preto?|Tem preto?|Essa calça tem em preto?|Esta calça tem em preto?|Tem essa calça preta?|Tem esta calça preta?|Tem a calça preta?|Tem uma calça preta?|Tem essa em preto?|Tem esta em preto?|Tem essa preta?|Tem esta preta?|Tem preta?|Tem ela em preto?|Você tem essa calça em preto?|Cê tem essa calça em preto?|Ocê tem essa calça em preto?|Vocês têm essa calça em preto?|Você tem essa calça preta?|Cê tem essa calça preta?|Tem essas calças em preto?|Tem estas calças em preto?|Tem as calças em preto?|Essas calças têm em preto?|Tem essas calças pretas?|Tem estas calças pretas?"></span></p>
    </div>
  </div>
</section>

<!-- O4 Kaupassa: tô só olhando, tamanho, provador, servir, apertado, largo, ficar bem → T5 -->
<section class="osio" data-paikka="savassi">
  <h2>Kaupassa: koko ja sovitus</h2>
  <p>Myyjä tulee heti kysymään <span class="pt">Posso te ajudar?</span> Jos haluat katsella rauhassa, sano <span class="pt">Tô só olhando, obrigado</span> (nainen: <span class="pt">obrigada</span>). Koko on <span class="pt">o tamanho</span>: P, M, G ja GG (pieni, keskikoko, iso, tosi iso). Sovituskoppi on <span class="pt">o provador</span>, ja sovittaa on <span class="pt">provar</span> (jakso 11). Liian pieni vaate on <span class="pt">apertado</span> (tiukka), liian iso <span class="pt">largo</span> (väljä). Kummastakin sanotaan <span class="pt">Não serve</span> (ei käy; <span class="pt">servir</span>). Pyydä silloin <span class="pt">Tem maior?</span> tai <span class="pt">Tem menor?</span> Kun vaate sopii, myyjä sanoo <span class="pt">Fica bem em você!</span> (pukee sinua; <span class="pt">ficar bem</span>).</p>
  <p>Espanjasta: espanjan <span class="es-sana" lang="es">largo</span> on pitkä, mutta portugalin <span class="pt">largo</span> on väljä; pitkä on <span class="pt">comprido</span>, kuten Jay dialogissa oppii.</p>
  <p class="ohje">Toisessa kaupassa Savassissa myyjä tulee heti Jayn luo. Kuuntele ja toista.</p>
  <p class="s" data-h="vendedora" data-fi="Hei! Voinko auttaa sinua?">Oi! Posso te ajudar?</p>
  <p class="s" data-h="jay" data-fi="Kiitos, katselen vain.">Obrigado, tô só olhando.</p>
  <p class="s" data-h="vendedora" data-fi="Haluatko sovittaa noita housuja? Mikä on kokosi?">Quer provar essa calça? Qual é o seu tamanho?</p>
  <p class="s" data-h="jay" data-fi="G. Missä sovituskoppi on?">G. Onde é o provador?</p>
  <ul class="esim">
    <li class="s" data-fi="Housut eivät käy, ne ovat liian tiukat. Onko isompaa kokoa?">A calça não serve, tá muito apertada. Tem um tamanho maior?</li>
    <li class="s" data-fi="Sininen t-paita on väljä. Onko teillä pienempää?">A camiseta azul tá larga. Você tem uma menor?</li>
    <li class="s" data-h="marina" data-fi="Jay, vihreä pukee sinua tosi hyvin!">Jay, o verde fica muito bem em você!</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Kaupassa</h3>
    <p class="ohje">Kirjoita ensimmäiseen kohtaan koko vastaus. Muihin kohtiin tulee sana tai ilmaus; vihje on suluissa.</p>
    <div class="aukot">
      <p>Myyjä kysyy: <span class="pt">Posso te ajudar?</span> Vastaa puhekielellä kuten Jay, että katselet vain. <span class="aukko" data-oikea="Obrigado, tô só olhando.|Obrigada, tô só olhando.|Tô só olhando, obrigado.|Tô só olhando, obrigada.|Obrigado, eu tô só olhando.|Obrigada, eu tô só olhando.|Eu tô só olhando, obrigado.|Eu tô só olhando, obrigada.|Não, obrigado, tô só olhando.|Não, obrigada, tô só olhando.|Não, obrigado, eu tô só olhando.|Não, obrigada, eu tô só olhando.|Só tô olhando, obrigado.|Só tô olhando, obrigada.|Obrigado, só tô olhando.|Obrigada, só tô olhando.|Tô só olhando.|Eu tô só olhando.|Só tô olhando."></span></p>
      <p>(tiukka) <span class="pt">A calça não serve. Tá</span> <span class="aukko" data-oikea="apertada"></span>.</p>
      <p>(väljä) <span class="pt">A camiseta tá muito</span> <span class="aukko" data-oikea="larga"></span><span class="pt">. Tem menor?</span></p>
      <p>(pukee) <span class="pt">Essa cor</span> <span class="aukko" data-oikea="fica bem|fica muito bem"></span> <span class="pt">em você!</span></p>
    </div>
  </div>
</section>

<!-- O5 Objektipronominit: me, te, ele, ela; mostrar → T6, T7 -->
<section class="osio" data-paikka="savassi">
  <h2>Objektipronominit: me, te, ele, ela</h2>
  <p>Objekti on se, johon teko kohdistuu: Marina auttaa <b>minua</b>. Puheessa objektipronomini on pikkusana verbin edessä: <span class="pt">me</span> (minua, minulle) ja <span class="pt">te</span> (sinua, sinulle). <span class="pt">Te</span> sopii Brasiliassa <span class="pt">você</span>-puheeseen: <span class="pt">Eu te ajudo.</span> Kun verbejä on kaksi, pikkusana tulee jälkimmäisen eteen: <span class="pt">Posso te ajudar?</span> <span class="pt">Vou te mostrar.</span> Hänestä ja asiasta puhekielessä sanotaan <span class="pt">ele</span> ja <span class="pt">ela</span> verbin jälkeen: <span class="pt">Eu quero ela</span> (sen, bermudan; dialogi). <span class="pt">Mostrar</span> on näyttää: <span class="pt">Pode me mostrar?</span> Hänelle on <span class="pt">pra ele</span>, <span class="pt">pra ela</span>.</p>
  <p>Teksteissä näet myös <span class="pt">o</span> ja <span class="pt">a</span>: <span class="pt">Eu a vejo</span> = <span class="pt">Eu vejo ela</span>. Espanjasta: rakenne on kuin espanjassa (<span class="es-sana" lang="es">me ayuda</span> = <span class="pt">me ajuda</span>, <span class="es-sana" lang="es">te veo</span> = <span class="pt">te vejo</span>), mutta <span class="es-sana" lang="es">me gusta</span> ei ole portugalia: <span class="pt">eu gosto de</span>.</p>
  <table class="taivutus">
    <tr><td>minua, minulle</td><td><span class="pt">me</span></td></tr>
    <tr><td>sinua, sinulle</td><td><span class="pt">te</span></td></tr>
    <tr><td>hänet, sen (verbin jälkeen)</td><td><span class="pt">ele</span> / <span class="pt">ela</span></td></tr>
    <tr><td>hänelle</td><td><span class="pt">pra ele</span> / <span class="pt">pra ela</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Marina auttaa minua.">A Marina me ajuda.</li>
    <li class="s" data-fi="Voinko auttaa sinua?">Posso te ajudar?</li>
    <li class="s" data-fi="Näytän sinulle sinisen t-paidan, se on tuolla.">Eu te mostro a camiseta azul, ela tá ali.</li>
    <li class="s" data-fi="Anteeksi, voitko näyttää minulle noita mustia varvastossuja tuolla?">Moça, pode me mostrar aquele chinelo preto ali?</li>
    <li class="s" data-fi="Vihreät shortsit? Ne sopivat, haluan ne! (puhekieltä)">A bermuda verde? Fica bem, eu quero ela!</li>
    <li class="s" data-fi="Maia tuntee hänet. (puhekieltä)">A Maia conhece ele.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Objektipronominit</h3>
    <p class="ohje">Kirjoita pikkusana. Suluissa on, kenestä tai mistä puhutaan.</p>
    <div class="aukot">
      <p>(minua) <span class="pt">Marina, você</span> <span class="aukko" data-oikea="me"></span> <span class="pt">ajuda?</span></p>
      <p>(sinua) <span class="pt">Claro, Jay! Eu</span> <span class="aukko" data-oikea="te"></span> <span class="pt">ajudo.</span></p>
      <p>(hänet = Jay; puhekieltä) <span class="pt">O Jay? A Marina ajuda</span> <span class="aukko" data-oikea="ele"></span>.</p>
      <p>(sen = t-paidan; puhekieltä) <span class="pt">A camiseta verde? Eu vou levar</span> <span class="aukko" data-oikea="ela"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Posso te ajudar?|Eu posso te ajudar?|Posso ajudar você?|Eu posso ajudar você?"><p class="fi">Voinko auttaa sinua?</p><p class="s" data-fi="Voinko auttaa sinua?">Posso te ajudar?</p></div>
    <div class="kaanna" data-oikea="Eu te mostro o provador.|Te mostro o provador.|Vou te mostrar o provador.|Eu vou te mostrar o provador.|Eu mostro o provador pra você.|Mostro o provador pra você.|Eu mostro o provador para você.|Mostro o provador para você.|Eu mostro pra você o provador.|Eu mostro para você o provador.|Vou mostrar o provador pra você.|Eu vou mostrar o provador pra você.|Vou mostrar o provador para você.|Eu vou mostrar o provador para você.|Eu mostro o provador procê.|Eu mostro o provador pra cê."><p class="fi">Näytän sinulle sovituskopin.</p><p class="s" data-fi="Näytän sinulle sovituskopin.">Eu te mostro o provador.</p></div>
    <div class="kaanna" data-oikea="Pode me mostrar a camiseta preta?|Você pode me mostrar a camiseta preta?|Cê pode me mostrar a camiseta preta?|Ocê pode me mostrar a camiseta preta?|Pode me mostrar uma camiseta preta?|Você pode me mostrar uma camiseta preta?|Cê pode me mostrar uma camiseta preta?|Ocê pode me mostrar uma camiseta preta?|Você me mostra a camiseta preta?|Cê me mostra a camiseta preta?|Você me mostra uma camiseta preta?|Cê me mostra uma camiseta preta?|Me mostra a camiseta preta?|Me mostra uma camiseta preta?|Dá pra me mostrar a camiseta preta?|Dá pra me mostrar uma camiseta preta?"><p class="fi">Voitko näyttää minulle mustan t-paidan?</p><p class="s" data-fi="Voitko näyttää minulle mustan t-paidan?">Pode me mostrar a camiseta preta?</p></div>
  </div>
</section>

<!-- O6 Oikea asiakirja (G8): Jayn kuitti; trocar → T8. Tavallinen dokumentti kuten l11:ssä. -->
<section class="osio" data-paikka="savassi">
  <h2>Vaihto ja kuitti: trocar</h2>
  <p><span class="pt">Trocar</span> on vaihtaa: <span class="pt">Posso trocar?</span> (Voinko vaihtaa?) Vaatteen saa yleensä vaihtaa, kun kuitti on tallessa; kuitissa lukee, monenko päivän sisällä. Vaihdetaan toiseen kokoon tai väriin: <span class="pt">trocar por outro tamanho</span>, <span class="pt">trocar por outra cor</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Anteeksi, voinko vaihtaa tämän t-paidan? Se on tiukka.">Moça, posso trocar esta camiseta? Ela tá apertada.</li>
    <li class="s" data-fi="Haluaisin vaihtaa shortsit toiseen kokoon, kiitos.">Eu queria trocar a bermuda por outro tamanho, por favor.</li>
  </ul>
  <p>Illalla Jay lukee kuittinsa. T-paita tuntuu kotona taas pieneltä. Napauta sanaa, niin näet merkityksen.</p>
  <div class="dokumentti ficha">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Calor Moda</span></span><span class="ficha-otsikko"><span class="pt">Savassi · Belo Horizonte</span></span></div>
    <dl>
      <dt><span class="pt">1 camiseta azul, tamanho G</span></dt><dd>R$ 49,90</dd>
      <dt><span class="pt">1 bermuda verde, tamanho G</span></dt><dd>R$ 79,90</dd>
      <dt><span class="pt">1 chinelo preto, 42</span></dt><dd>R$ 39,90</dd>
      <dt><span class="pt">Total</span></dt><dd>R$ 169,70</dd>
    </dl>
    <p class="ficha-huom"><span class="pt">Cartão de crédito, à vista · CPF na nota? Não · Trocas em até 30 dias, com a nota. Obrigado!</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Vastaa kuitin perusteella</h3>
    <p class="ohje">Kahteen ensimmäiseen kohtaan tulee yksi sana; vihje on suluissa. Viimeiseen kirjoita koko kysymys.</p>
    <div class="aukot">
      <p>(kuitista) <span class="pt">De que cor é a camiseta do Jay? – A camiseta é</span> <span class="aukko" data-oikea="azul"></span>.</p>
      <p>(vaihtaa) <span class="pt">A camiseta não serve. O Jay pode</span> <span class="aukko" data-oikea="trocar"></span> <span class="pt">a camiseta em até 30 dias.</span></p>
      <p>Jay haluaa vaihtaa shortsit toisen värisiin. Kysy myyjältä, voiko ne vaihtaa toiseen väriin. <span class="aukko" data-oikea="Posso trocar por outra cor?|Posso trocar a bermuda por outra cor?|Posso trocar esta bermuda por outra cor?|Posso trocar essa bermuda por outra cor?|Eu posso trocar por outra cor?|Eu posso trocar a bermuda por outra cor?|Eu posso trocar esta bermuda por outra cor?|Eu posso trocar essa bermuda por outra cor?|Dá pra trocar por outra cor?|Dá pra trocar a bermuda por outra cor?|Dá pra trocar esta bermuda por outra cor?|Dá pra trocar essa bermuda por outra cor?|Quero trocar por outra cor.|Eu quero trocar por outra cor.|Queria trocar por outra cor.|Eu queria trocar por outra cor.|Quero trocar esta bermuda por outra cor.|Quero trocar essa bermuda por outra cor.|Eu quero trocar esta bermuda por outra cor.|Eu quero trocar essa bermuda por outra cor.|Queria trocar esta bermuda por outra cor.|Queria trocar essa bermuda por outra cor.|Eu queria trocar esta bermuda por outra cor.|Eu queria trocar essa bermuda por outra cor.|Quero trocar a bermuda por outra cor.|Eu quero trocar a bermuda por outra cor.|Queria trocar a bermuda por outra cor.|Eu queria trocar a bermuda por outra cor.|Posso trocar ela por outra cor?|Posso trocar essa por outra cor?|Posso trocar por uma outra cor?|Posso trocar a bermuda por uma outra cor?|Pode trocar por outra cor?|Pode trocar a bermuda por outra cor?|Pode trocar esta bermuda por outra cor?|Pode trocar essa bermuda por outra cor?|Pode trocar ela por outra cor?|Você pode trocar por outra cor?|Você pode trocar a bermuda por outra cor?|Cê pode trocar por outra cor?|Cê pode trocar a bermuda por outra cor?|Dá pra trocar ela por outra cor?"></span></p>
    </div>
  </div>
</section>

<!-- O7 Ääntäminen: konsonanttien kertaus → T9 -->
<section class="osio">
  <h2>Ääntäminen: konsonanttien kertaus</h2>
  <p>Nämä säännöt opit jaksoissa 0–10. Kuuntele sanat ja sano perässä.</p>
  <table class="taivutus">
    <tr><td>ch</td><td>sh</td><td><span class="pt">chinelo</span></td></tr>
    <tr><td>lh, nh</td><td>lj, nj</td><td><span class="pt">vermelho</span> · <span class="pt">tamanho</span> · <span class="pt">olhando</span></td></tr>
    <tr><td>r sanan alussa, rr ja tavun lopussa</td><td>h</td><td><span class="pt">verde</span> · <span class="pt">cor</span> · <span class="pt">largo</span></td></tr>
    <tr><td>r vokaalien välissä ja konsonantin jälkeen</td><td>lyhyt r</td><td><span class="pt">preto</span> · <span class="pt">branco</span> · <span class="pt">cores</span></td></tr>
    <tr><td>l tavun lopussa</td><td>u</td><td><span class="pt">azul</span> · <span class="pt">calça</span></td></tr>
    <tr><td>d ja t i-äänteen edellä (myös sanan lopun e on i)</td><td>pehmeä d kuin englannin jeans; t = ts</td><td><span class="pt">verde</span> · <span class="pt">a gente</span></td></tr>
  </table>
  <p>Espanjasta: espanjan <span class="es-sana" lang="es">tamaño</span> on <span class="pt">tamanho</span>: ñ = nh.</p>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>9. Sanelu: konsonantit</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="A calça vermelha tá apertada."></div>
    <div class="sanelu" data-puhu="Eu te mostro a bermuda verde."></div>
  </div>
</section>

<!-- O8 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen. Mallit ovat Jayn vastauksia.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">De que cor você gosta?</span></summary>
      <p class="s" data-fi="Pidän sinisestä (väristä yleensä; ”do azul” = siitä sinisestä).">Eu gosto de azul.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Que tamanho você usa?</span></summary>
      <p class="s" data-fi="Käytän kokoa G.">Eu uso tamanho G.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que você usa no verão?</span></summary>
      <p class="s" data-fi="Käytän shortseja, varvastossuja ja aurinkovoidetta.">Eu uso bermuda, chinelo e protetor solar.</p>
    </details>
  </div>
</section>

<!-- O9 Kulttuuri (pitkä teksti Treinossa) ja itsearvio -->
<aside class="kulttuuri" data-paikka="belo-horizonte-panoraama">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Belo Horizonte, suunniteltu kaupunki</h3>
  <figure class="kuva" data-kuva="belo-horizonte-panoraama"></figure>
  <p>Belo Horizonte on suunniteltu kaupunki: se rakennettiin Minas Geraisin uudeksi pääkaupungiksi ja vihittiin joulukuussa 1897, ja alkuperäistä keskustaa kiertää kehäkatu <span class="pt">Avenida do Contorno</span>. Savassi on keskustan eteläpuolella, ja se tunnetaan kaupoistaan, kahviloistaan ja ravintoloistaan.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="savassi">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l12">
      <li>Osaan nimetä kesävaatteet ja värit.</li>
      <li>Osaan kysyä kokoa ja sanoa, sopiiko vaate.</li>
      <li>Osaan käyttää sanoja <span class="pt">me</span>, <span class="pt">te</span>, <span class="pt">ele</span> ja <span class="pt">ela</span>.</li>
      <li>Osaan pyytää vaihtoa ja lukea kuitin.</li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l12-treino, G7): 30 kohdetta jakson sanoista (objektipronominit 6, värit 6, kaupassa 6, vaatteet ja usar 5,
     käännökset 7) + kertaus 10 (l11 6, l09 3, l05 1) = 40. Kaikki kirjoitetaan. Tottakain arvion mukaan muunnellut
     kohteet: Tr17 (largo maskuliinina), Tr24 (myyjän Pois não?), Tr30 (a gente te ajuda), R4 (maior ilman vaatetta) ja
     R9 (dou … pra você). Tr11 azuis → pretos: G5b ei tunnista muotoa azuis, koska l09:n kuplassa lukee ”yksikkö azul”
     ilman linkkiä {azul}. Oppija-lukijan jälkeen: Tr9 boné → chinelo novo, R5 levar|comprar|pegar (ottaa ostaessa),
     R10 dele|do Jay, Tr27 myös monikko (as calças não servem). Lopussa luettavaksi teemasanasto, kotitehtävä ja kulttuuri. */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 11, 9 ja 5 sanoja; sivun lopussa on teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio">
  <h2>Jakso 12: vaatteet, värit ja objektipronominit</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Objektipronominit</h3>
    <p class="ohje">Kirjoita pikkusana. Suluissa on, kenestä tai mistä puhutaan.</p>
    <div class="aukot">
      <p>(minulle) <span class="pt">Moço, você</span> <span class="aukko" data-oikea="me"></span> <span class="pt">mostra o provador?</span></p>
      <p>(sinua) <span class="pt">Eu</span> <span class="aukko" data-oikea="te"></span> <span class="pt">ajudo com as malas.</span></p>
      <p>(sinulle) <span class="pt">Vou</span> <span class="aukko" data-oikea="te"></span> <span class="pt">mostrar o meu bairro.</span></p>
      <p>(hänet = Marina; puhekieltä) <span class="pt">A Marina? Eu conheço</span> <span class="aukko" data-oikea="ela"></span>.</p>
      <p>(sen = chinelo; puhekieltä) <span class="pt">O chinelo preto? Eu vou levar</span> <span class="aukko" data-oikea="ele"></span>.</p>
      <p>(hänelle = Jaylle) <span class="pt">Eu mostro a camiseta pra</span> <span class="aukko" data-oikea="ele"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Värit</h3>
    <p class="ohje">Kirjoita väri oikeassa muodossa: katso, onko sana maskuliini vai feminiini, yksikkö vai monikko. Vihje on suluissa.</p>
    <div class="aukot">
      <p>(musta) <span class="pt">Eu quero uma calça</span> <span class="aukko" data-oikea="preta"></span>.</p>
      <p>(valkoinen) <span class="pt">A camiseta</span> <span class="aukko" data-oikea="branca"></span> <span class="pt">é barata.</span></p>
      <p>(punainen) <span class="pt">O meu chinelo novo é</span> <span class="aukko" data-oikea="vermelho"></span>.</p>
      <p>(vihreä) <span class="pt">A Maia tem uma bermuda</span> <span class="aukko" data-oikea="verde"></span>.</p>
      <p>(mustat; monikko) <span class="pt">Os chinelos do Jay são</span> <span class="aukko" data-oikea="pretos"></span>.</p>
      <p>(väri) <span class="pt">De que</span> <span class="aukko" data-oikea="cor"></span> <span class="pt">é o chinelo?</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Kaupassa</h3>
    <p class="ohje">Kirjoita sana sanapankista oikeassa muodossa: verbi ja adjektiivi taivutetaan. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="tamanho, provador, servir, apertado, largo, protetor solar, chave, casaco">
      <p>(koko) <span class="pt">Que</span> <span class="aukko" data-oikea="tamanho"></span> <span class="pt">você usa? – M.</span></p>
      <p>(sovituskoppi) <span class="pt">Com licença, onde é o</span> <span class="aukko" data-oikea="provador"></span>?</p>
      <p>(ei käy) <span class="pt">Essa calça não</span> <span class="aukko" data-oikea="serve"></span><span class="pt">. Tá apertada.</span></p>
      <p>(tiukka) <span class="pt">A camiseta tá</span> <span class="aukko" data-oikea="apertada"></span><span class="pt">. Tem maior?</span></p>
      <p>(väljä) <span class="pt">O casaco do Jay é muito</span> <span class="aukko" data-oikea="largo"></span> <span class="pt">pra Maia.</span></p>
      <p>(aurinkovoide) <span class="pt">Vou pra farmácia comprar</span> <span class="aukko" data-oikea="protetor solar"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Vaatteet ja usar</h3>
    <p class="ohje">Kirjoita puuttuva sana. Vihje on suluissa.</p>
    <div class="aukot">
      <p>(t-paita) <span class="pt">A</span> <span class="aukko" data-oikea="camiseta"></span> <span class="pt">do Jay é azul.</span></p>
      <p>(housut) <span class="pt">O Jay tá de</span> <span class="aukko" data-oikea="calça"></span> <span class="pt">e casaco.</span></p>
      <p>(varvastossut) <span class="pt">No Brasil, a gente usa</span> <span class="aukko" data-oikea="chinelo|chinelos"></span> <span class="pt">no verão.</span></p>
      <p>(<span class="pt">usar</span>; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="uso"></span> <span class="pt">tamanho G.</span></p>
      <p>(<span class="pt">usar</span>; hän) <span class="pt">A Marina</span> <span class="aukko" data-oikea="usa"></span> <span class="pt">chinelo verde.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Não, obrigado, tô só olhando.|Não, obrigada, tô só olhando.|Não, obrigado, eu tô só olhando.|Não, obrigada, eu tô só olhando.|Não, obrigado, só tô olhando.|Não, obrigada, só tô olhando.|Não, tô só olhando, obrigado.|Não, tô só olhando, obrigada.|Obrigado, tô só olhando.|Obrigada, tô só olhando.|Obrigado, eu tô só olhando.|Obrigada, eu tô só olhando.|Eu tô só olhando.|Tô só olhando, obrigado.|Tô só olhando, obrigada.|Não, tô só olhando.|Tô só olhando."><p class="fi">Myyjä kysyy <span class="pt">Pois não?</span> Vastaa puhekielellä: ”Ei kiitos, katselen vain.”</p><p class="s" data-fi="Ei kiitos, katselen vain.">Não, obrigado, tô só olhando.</p></div>
    <div class="kaanna" data-oikea="Tem em vermelho?|Tem vermelho?|Tem vermelha?|Tem esse em vermelho?|Tem essa em vermelho?|Tem este em vermelho?|Tem esta em vermelho?|Tem esse vermelho?|Tem essa vermelha?|Tem este vermelho?|Tem esta vermelha?|Tem ele em vermelho?|Tem ela em vermelho?|Você tem em vermelho?|Cê tem em vermelho?|Ocê tem em vermelho?|Vocês têm em vermelho?"><p class="fi">Onko tätä punaisena?</p><p class="s" data-fi="Onko tätä punaisena?">Tem em vermelho?</p></div>
    <div class="kaanna" data-oikea="Posso trocar esta calça?|Posso trocar essa calça?|Posso trocar a calça?|Eu posso trocar esta calça?|Eu posso trocar essa calça?|Eu posso trocar a calça?|Dá pra trocar esta calça?|Dá pra trocar essa calça?|Dá pra trocar a calça?|Posso trocar estas calças?|Posso trocar essas calças?|Eu posso trocar estas calças?|Eu posso trocar essas calças?"><p class="fi">Voinko vaihtaa nämä housut?</p><p class="s" data-fi="Voinko vaihtaa nämä housut?">Posso trocar esta calça?</p></div>
    <div class="kaanna" data-oikea="Não serve. Tem maior?|Não serve. Tem um maior?|Não serve. Tem uma maior?|Não serve. Tem tamanho maior?|Não serve. Tem um tamanho maior?|Não serve. Tem uma calça maior?|A calça não serve. Tem maior?|A calça não serve. Tem um maior?|A calça não serve. Tem uma maior?|A calça não serve. Tem tamanho maior?|A calça não serve. Tem um tamanho maior?|A calça não serve. Tem uma calça maior?|Essa calça não serve. Tem maior?|Essa calça não serve. Tem um maior?|Essa calça não serve. Tem uma maior?|Essa calça não serve. Tem tamanho maior?|Essa calça não serve. Tem um tamanho maior?|Essa calça não serve. Tem uma calça maior?|Esta calça não serve. Tem maior?|Esta calça não serve. Tem um maior?|Esta calça não serve. Tem uma maior?|Esta calça não serve. Tem tamanho maior?|Esta calça não serve. Tem um tamanho maior?|Esta calça não serve. Tem uma calça maior?|Ela não serve. Tem maior?|Ela não serve. Tem um maior?|Ela não serve. Tem uma maior?|Ela não serve. Tem tamanho maior?|Ela não serve. Tem um tamanho maior?|Ela não serve. Tem uma calça maior?|As calças não servem. Tem maior?|As calças não servem. Tem um tamanho maior?|Essas calças não servem. Tem maior?|Essas calças não servem. Tem um tamanho maior?|Elas não servem. Tem maior?|Elas não servem. Tem um tamanho maior?|Não servem. Tem maior?|Não servem. Tem um tamanho maior?"><p class="fi">(housut, <span class="pt">a calça</span>) Ne eivät käy. Onko isompaa?</p><p class="s" data-fi="(housut) Ne eivät käy. Onko isompaa?">Não serve. Tem maior?</p></div>
    <div class="kaanna" data-oikea="O azul fica bem em você.|Azul fica bem em você.|O azul fica muito bem em você.|Azul fica muito bem em você.|A cor azul fica bem em você.|A cor azul fica muito bem em você."><p class="fi">Sininen pukee sinua.</p><p class="s" data-fi="Sininen pukee sinua.">O azul fica bem em você.</p></div>
    <div class="kaanna" data-oikea="Pode me mostrar outra camiseta?|Você pode me mostrar outra camiseta?|Cê pode me mostrar outra camiseta?|Ocê pode me mostrar outra camiseta?|Pode me mostrar uma outra camiseta?|Você pode me mostrar uma outra camiseta?|Cê pode me mostrar uma outra camiseta?|Pode me mostrar a outra camiseta?|Você pode me mostrar a outra camiseta?|Cê pode me mostrar a outra camiseta?|Você me mostra outra camiseta?|Cê me mostra outra camiseta?|Me mostra outra camiseta?|Dá pra me mostrar outra camiseta?|Dá pra me mostrar a outra camiseta?"><p class="fi">Voitko näyttää minulle toisen t-paidan?</p><p class="s" data-fi="Voitko näyttää minulle toisen t-paidan?">Pode me mostrar outra camiseta?</p></div>
    <div class="kaanna" data-oikea="A gente te ajuda amanhã.|Amanhã a gente te ajuda.|A gente vai te ajudar amanhã.|Amanhã a gente vai te ajudar.|A gente ajuda você amanhã.|Amanhã a gente ajuda você.|A gente vai ajudar você amanhã.|Amanhã a gente vai ajudar você."><p class="fi">Autamme sinua huomenna. (puhekieltä: <span class="pt">a gente</span>)</p><p class="s" data-fi="Autamme sinua huomenna.">A gente te ajuda amanhã.</p></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 11, 9 ja 5</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Kertaa</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p><span class="pt">Este queijo é mais caro</span> <span class="aukko" data-oikea="do que|que"></span> <span class="pt">aquele.</span> (kuin)</p>
      <p><span class="pt">Posso</span> <span class="aukko" data-oikea="provar"></span> <span class="pt">o queijo?</span> (maistaa)</p>
      <p><span class="pt">O café de Minas é o</span> <span class="aukko" data-oikea="melhor"></span> <span class="pt">do Brasil.</span> (paras)</p>
      <p><span class="pt">O Mercado Central é</span> <span class="aukko" data-oikea="maior"></span> <span class="pt">que a padaria.</span> (isompi)</p>
      <p><span class="pt">Vou</span> <span class="aukko" data-oikea="levar|comprar|pegar"></span> <span class="pt">meio quilo de queijo.</span> (ottaa ostaessa)</p>
      <p><span class="pt">Paga no</span> <span class="aukko" data-oikea="caixa"></span><span class="pt">, moço.</span> (kassa)</p>
      <p><span class="pt">No</span> <span class="aukko" data-oikea="verão"></span> <span class="pt">faz calor em BH.</span> (kesä)</p>
      <p><span class="pt">Tá chovendo! Cadê o</span> <span class="aukko" data-oikea="guarda-chuva"></span>? (sateenvarjo)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="dou"></span> <span class="pt">o casaco pra você.</span> (<span class="pt">dar</span>)</p>
      <p><span class="pt">Essa camiseta é</span> <span class="aukko" data-oikea="dele|do Jay"></span><span class="pt">? – Não, é da Maia.</span> (hänen = Jayn)</p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: vaatteet ja värit</h2>
  <div class="teema" data-otsikko="Vaatteet ja värit" data-sanat="camiseta,calça,chinelo,protetor solar,cor,preto,branco,azul,vermelho,verde,outro,tamanho,provador,servir,apertado,largo,ficar bem,usar,tô só olhando,trocar,mostrar,me,te"></div>
</section>

<section class="osio" data-paikka="savassi">
  <h2>Kotitehtävä</h2>
  <div class="kotitehtava" data-id="l12">
    <p>Täytä oma kesälaukkusi (se tallentuu tähän selaimeen). Kirjoita sitten 4–5 lausetta: mitä vaatteita otat mukaan Brasilian kesään, minkä värisiä ne ovat ja mitä kokoa käytät. Sano teksti lopuksi ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l12-mala" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">A minha mala de verão</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Roupa</span> <input name="vaate1" placeholder="uma camiseta verde"></label>
        <label><span class="pt">Roupa</span> <input name="vaate2" placeholder="uma bermuda azul"></label>
        <label><span class="pt">Tamanho</span> <input name="koko" placeholder="Eu uso tamanho M."></label>
        <label><span class="pt">Cor</span> <input name="vari" placeholder="Eu gosto do azul."></label>
        <label><span class="pt">Fica bem?</span> <input name="sopii" placeholder="O verde fica bem em você."></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Käytän kokoa M.">Eu uso tamanho M.</p>
      <p class="s" data-fi="Haluan vihreän t-paidan.">Eu quero uma camiseta verde.</p>
      <p class="s" data-fi="Kesällä käytän varvastossuja ja aurinkovoidetta.">Eu uso chinelo e protetor solar no verão.</p>
    </details>
  </div>
</section>

<aside class="kulttuuri" data-paikka="belo-horizonte-panoraama">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Belo Horizonte, suunniteltu kaupunki</h3>
  <figure class="kuva" data-kuva="belo-horizonte-panoraama"></figure>
  <p>Belo Horizonte ei kasvanut vähitellen, vaan se suunniteltiin etukäteen. Minas Geraisin uudeksi pääkaupungiksi haluttiin moderni kaupunki, koska vanha pääkaupunki Ouro Preto oli rakennettu vuoristoon ja sillä oli vähän tilaa kasvaa. Kaupungin suunnitteli insinööri Aarão Reis, ja se vihittiin käyttöön joulukuussa 1897. Alussa sen nimi oli <span class="pt">Cidade de Minas</span>, ja nykyinen nimi tuli käyttöön vuonna 1901. Paikalla oli aiemmin pieni kylä, <span class="pt">Curral del Rei</span>.</p>
  <p>Suunnitelmassa kadut ovat säännöllisessä ruudukossa, ja niitä leikkaavat leveät, vinot pääkadut. Suunnitellun keskusta-alueen ympärillä kulkee kehäkatu <span class="pt">Avenida do Contorno</span>, joka merkitsi alkuperäisen kaupungin rajan. Kaupungin pääkatuja on <span class="pt">Avenida Afonso Pena</span>. Kaupunki on kasvanut kauas tuon rajan ulkopuolelle.</p>
  <p>Savassi on keskustan eteläpuolella sijaitseva kaupunginosa, joka tunnetaan kaupoistaan, kahviloistaan ja ravintoloistaan. Siellä Jay ja Marina tekevät ostoksia.</p>
</aside>
`
});
