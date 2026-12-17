/* Jakso 4: Kahvilassa ja baarissa, Jayn filosofiaa. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l04 ja ”Tottakain arvio l02–l05 ja pääistunnon päätökset”; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l04): opetuslohkot O1–O12, tehtävät T1–T10 (kaikki kirjoitettavia), Treino-sivu
   kentässä treino. Ylivuotojärjestys (G6) tehty: 1) kulttuuri (O13) ja teemasanasto Treinon loppuun, 2) espanjavertailut
   O3, O4 ja O9 kupliin, 3) ääntäminen (O11, säännöt 1–4) ja T11 Treinoon (oppija-lukijan ehdotus 14.12.), 4) T9:n
   kuuntelut Treinoon; lisäksi T3 ja T5 4 kohdetta, esimerkkejä karsittu. Oppija-lukijan korjaukset 14.12. tehty.
   Dialogin 20 äänitettyä repliikkiä ennallaan; uudet XTTS-repliikit loppuun: Maia ”Uai, é bão demais da conta!” ja
   kertoja ”A Maia paga a conta com cartão.” (Tottakain arvio: kertojan rivi päättää dialogin). Kallion dialogissa hinnat
   ovat euroja; Brasilian raha real opetetaan Restaurante da Mirelan ruokalistalla Maian puhelimessa (O10). */
Kurssi.lisaa({
  id: 'l04',
  lyhyt: '4',
  jakso: 'Jakso 4',
  otsikko: 'Tilaaminen ja hinnat: -ar-, -er- ja -ir-verbit',
  lahde: 'Aihe: kahvila ja ravintola, tilaaminen, maksaminen, hinnat, numerot 21–100 · Kielioppi: -ar / -er / -ir-verbit, gostar de, ir + perusmuoto · Ääntäminen: h, ch, nh, lh',
  aiheet: ['ruoka', 'raha', 'numerot', 'toiminta', 'ajattelu'],
  uudistettu: true,
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi ja taiteilija, maksaa laskun' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi ja harrastelijafilosofi' }
  },

  /* Jäädytetyt 25 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l04). Avain = rivin pääsana; rivin muut muodot (mais uma, moça,
     reais, a conta, débito ou crédito) ovat sanat-kentässä omina merkintöinään. Numerot 21–100 ovat lohko, ei lasketa. */
  sanasto: [
    'falar', 'gostar', 'pagar', 'tomar', 'comer', 'beber', 'abrir', 'um pouco', 'muito', 'cafezinho', 'pão de queijo',
    'água', 'suco', 'com', 'sem', 'mais um', 'pode ser', 'cardápio', 'conta', 'cartão', 'dinheiro', 'real',
    'demais da conta', 'troco', 'moço'
  ],

  sanat: {
    'cardápio': { fi: 'ruokalista', aa: 'kah-DA-pju', ipa: '[kahˈdapju]', sl: 'substantiivi, maskuliini', huom: 'myös menu' },
    'bebidas': { fi: 'juomat', aa: 'be-BI-das', ipa: '[beˈbidɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {bebida}' },
    'bebida': { fi: 'juoma', aa: 'be-BI-da', ipa: '[beˈbidɐ]', sl: 'substantiivi, feminiini', huom: 'monikko {bebidas}' },
    'comidas': { fi: 'ruoat', aa: 'ko-MI-das', ipa: '[koˈmidɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {comida}' },
    // dialogi
    'num café': { fi: 'kahvilassa', aa: 'nũ ka-FE', ipa: '[nũ kaˈfɛ]', sl: 'ilmaus', huom: '{em} + {um} = {num}' },
    'kallio': { kieli: 'fi', fi: 'Kallio (Helsingin kaupunginosa)', aa: 'KAL-li-o', ipa: '[ˈkɑlːio]', sl: 'paikannimi', huom: 'suomalainen nimi sanotaan niin kuin suomeksi' },
    'quê': { fi: 'mikä, mitä (kysymyksen lopussa)', aa: 'KE', ipa: '[ke]', sl: 'kysymyssana', huom: 'em quê? = mistä? mihin? Aksentti, kun sana on painollinen ja lauseen lopussa' },
    'eu quero': { fi: 'haluan', aa: 'EU KE-ru', ipa: '[ew ˈkɛɾu]', sl: 'ilmaus', huom: 'perusmuoto {querer}' },
    'quero': { fi: '(minä) haluan', aa: 'KE-ru', ipa: '[ˈkɛɾu]', sl: 'verbi', huom: 'perusmuoto {querer}; ”eu queria” on kohteliaampi' },
    'bolo': { fi: 'kakku, leivos', aa: 'BO-lu', ipa: '[ˈbolu]', sl: 'substantiivi, maskuliini' },
    'um café e um bolo': { fi: 'kahvi ja kakkupala', aa: 'Ũ ka-FE i Ũ BO-lu', ipa: '[ũ kaˈfɛ i ũ ˈbolu]', sl: 'ilmaus' },
    'eu bebo': { fi: 'juon', aa: 'EU BE-bu', ipa: '[ew ˈbebu]', sl: 'ilmaus', huom: 'perusmuoto {beber}' },
    'bebo': { fi: '(minä) juon', aa: 'BE-bu', ipa: '[ˈbebu]', sl: 'verbi', huom: 'perusmuoto {beber}' },
    'bebem': { fi: 'juovat, juotte', aa: 'BE-bẽi', ipa: '[ˈbebẽj]', sl: 'verbi', huom: 'perusmuoto {beber}' },
    'me gosta': { fi: '(väärin) minua miellyttää', aa: 'mi GOS-ta', ipa: '[mi ˈɡostɐ]', sl: 'virhe', huom: 'espanjan me gusta; portugaliksi {eu gosto de}' },
    'gosta': { fi: 'pitää (hän pitää; sinä pidät)', aa: 'GOS-ta', ipa: '[ˈɡɔstɐ]', sl: 'verbi', huom: 'perusmuoto {gostar}; aina prepositio {de}' },
    'gosto': { fi: '(minä) pidän', aa: 'GOS-tu', ipa: '[ˈɡostu]', sl: 'verbi', huom: 'perusmuoto {gostar}; aina prepositio {de}; myös substantiivi ”maku”' },
    'gostar': { fi: 'pitää jostakin', aa: 'gos-TAH', ipa: '[ɡosˈtah]', sl: 'verbi, perusmuoto', huom: 'gostar de + sana: eu gosto de café. Ansa: ei espanjan me gusta -rakenne' },
    'eu gosto de': { fi: 'minä pidän (jostakin)', aa: 'EU GOS-tu di', ipa: '[ew ˈɡostu dʒi]', sl: 'ilmaus' },
    'eu gosto do café': { fi: 'pidän kahvista', aa: 'EU GOS-tu du ka-FE', ipa: '[ew ˈɡostu du kaˈfɛ]', sl: 'ilmaus' },
    'gostar é com': { fi: 'gostar on aina prepositiolla', aa: 'gos-TAH E kõ', ipa: '[ɡosˈtah ɛ kõ]', sl: 'ilmaus' },
    'forte': { fi: 'vahva, voimakas', aa: 'FOH-tsi', ipa: '[ˈfɔhtʃi]', sl: 'adjektiivi', huom: 'sama muoto miehelle ja naiselle' },
    'comem': { fi: 'syövät, syötte', aa: 'KO-mẽi', ipa: '[ˈkomẽj]', sl: 'verbi', huom: 'perusmuoto {comer}' },
    'eles bebem': { fi: 'he juovat', aa: 'E-lis BE-bẽi', ipa: '[ˈelis ˈbebẽj]', sl: 'ilmaus' },
    'trabalhar': { fi: 'tehdä työtä', aa: 'tra-ba-LJAH', ipa: '[tɾabaˈʎah]', sl: 'verbi, perusmuoto' },
    'vamos trabalhar': { fi: 'me aiomme tehdä töitä', aa: 'VÃ-mus tra-ba-LJAH', ipa: '[ˈvɐ̃mus tɾabaˈʎah]', sl: 'ilmaus' },
    'nós vamos trabalhar': { fi: 'me aiomme tehdä töitä', aa: 'NOS VÃ-mus tra-ba-LJAH', ipa: '[nɔs ˈvɐ̃mus tɾabaˈʎah]', sl: 'ilmaus' },
    'eu não vou trabalhar': { fi: 'en aio tehdä töitä', aa: 'EU NÃU VOU tra-ba-LJAH', ipa: '[ew nɐ̃w vow tɾabaˈʎah]', sl: 'ilmaus' },
    'eu vou pensar': { fi: 'minä aion ajatella', aa: 'EU VOU pẽ-SAH', ipa: '[ew vow pẽˈsah]', sl: 'ilmaus' },
    'pensa': { fi: 'ajattelee, ajattelet', aa: 'PẼ-sa', ipa: '[ˈpẽsɐ]', sl: 'verbi', huom: 'perusmuoto {pensar}' },
    'pensar': { fi: 'ajatella', aa: 'pẽ-SAH', ipa: '[pẽˈsah]', sl: 'verbi, perusmuoto', huom: 'pensar em = ajatella jotakin' },
    'penso': { fi: '(minä) ajattelen', aa: 'PẼ-su', ipa: '[ˈpẽsu]', sl: 'verbi', huom: 'perusmuoto {pensar}' },
    'em quê': { fi: 'mistä? mitä? (”pensar em quê?”)', aa: 'ẽi KE', ipa: '[ẽj ˈke]', sl: 'kysymys', huom: 'kysymyksen lopussa quê saa aksentin' },
    'pensar em quê': { fi: 'ajatella mitä?', aa: 'pẽ-SAH ẽi KE', ipa: '[pẽˈsah ẽj ˈke]', sl: 'kysymys' },
    'na vida': { fi: 'elämää (kirjaimellisesti: elämässä)', aa: 'na VI-da', ipa: '[na ˈvidɐ]', sl: 'ilmaus', huom: '{em} + {a}' },
    'existo': { fi: '(minä) olen olemassa', aa: 'e-ZIS-tu', ipa: '[eˈzistu]', sl: 'verbi', huom: 'perusmuoto {existir}' },
    'existir': { fi: 'olla olemassa', aa: 'e-zis-TSIH', ipa: '[ezisˈtʃih]', sl: 'verbi, perusmuoto' },
    'à noite': { fi: 'illalla, yöllä', aa: 'a NOI-tsi', ipa: '[a ˈnojtʃi]', sl: 'ilmaus', huom: 'prepositio {a} + artikkeli {a} = à; ”de noite” on yhtä tavallinen' },
    'eles estão num bar': { fi: 'he ovat baarissa', aa: 'E-lis es-TÃU nũ BAH', ipa: '[ˈelis esˈtɐ̃w nũ bah]', sl: 'lause' },
    'agora eu bebo': { fi: 'nyt minä juon', aa: 'a-GO-ra EU BE-bu', ipa: '[aˈɡɔɾɐ ew ˈbebu]', sl: 'ilmaus' },
    'abro': { fi: '(minä) avaan', aa: 'A-bru', ipa: '[ˈabɾu]', sl: 'verbi', huom: 'perusmuoto {abrir}' },
    'abre': { fi: 'avaa, avaat; aukeaa', aa: 'A-bri', ipa: '[ˈabɾi]', sl: 'verbi', huom: 'perusmuoto {abrir}; a padaria abre = leipomo aukeaa' },
    'abrimos': { fi: '(me) avaamme', aa: 'a-BRĨ-mus', ipa: '[aˈbɾĩmus]', sl: 'verbi', huom: 'perusmuoto {abrir}' },
    'abrem': { fi: 'avaavat, avaatte', aa: 'A-brẽi', ipa: '[ˈabɾẽj]', sl: 'verbi', huom: 'perusmuoto {abrir}' },
    'abrir': { fi: 'avata; aueta', aa: 'a-BRIH', ipa: '[aˈbɾih]', sl: 'verbi, perusmuoto' },
    'a mente': { fi: 'mieli', aa: 'a MẼ-tsi', ipa: '[a ˈmẽtʃi]', sl: 'ilmaus' },
    'mente': { fi: 'mieli, ajatus', aa: 'MẼ-tsi', ipa: '[ˈmẽtʃi]', sl: 'substantiivi, feminiini' },
    'você abre': { fi: 'sinä avaat', aa: 'vo-SE A-bri', ipa: '[voˈse ˈabɾi]', sl: 'ilmaus' },
    'só a garrafa': { fi: 'vain pullon', aa: 'SO a ga-HA-fa', ipa: '[sɔ a ɡaˈhafɐ]', sl: 'ilmaus' },
    'garrafa': { fi: 'pullo', aa: 'ga-HA-fa', ipa: '[ɡaˈhafɐ]', sl: 'substantiivi, feminiini' },
    'simples': { fi: 'yksinkertainen', aa: 'SĨ-plis', ipa: '[ˈsĩplis]', sl: 'adjektiivi', huom: 'sama muoto miehelle ja naiselle' },
    'eu como': { fi: 'syön', aa: 'EU KO-mu', ipa: '[ew ˈkomu]', sl: 'ilmaus', huom: 'ansa: {como} tarkoittaa myös ”miten, kuten”. Verbi {comer}' },
    'comer': { fi: 'syödä', aa: 'ko-MEH', ipa: '[koˈmeh]', sl: 'verbi, perusmuoto' },
    'beber': { fi: 'juoda', aa: 'be-BEH', ipa: '[beˈbeh]', sl: 'verbi, perusmuoto', huom: 'yleissana; juoman tilaamisessa usein {tomar}' },
    'eu trabalho': { fi: 'minä teen työtä', aa: 'EU tra-BA-lju', ipa: '[ew tɾaˈbaʎu]', sl: 'ilmaus' },
    'eu pinto': { fi: 'minä maalaan', aa: 'EU PĨ-tu', ipa: '[ew ˈpĩtu]', sl: 'ilmaus' },
    'pinto': { fi: '(minä) maalaan', aa: 'PĨ-tu', ipa: '[ˈpĩtu]', sl: 'verbi', huom: 'perusmuoto {pintar}' },
    'pinta': { fi: 'maalaa, maalaat', aa: 'PĨ-ta', ipa: '[ˈpĩtɐ]', sl: 'verbi', huom: 'perusmuoto {pintar}' },
    'pintar': { fi: 'maalata', aa: 'pĩ-TAH', ipa: '[pĩˈtah]', sl: 'verbi, perusmuoto' },
    'eu pago a conta': { fi: 'minä maksan laskun', aa: 'EU PA-gu a KÕ-ta', ipa: '[ew ˈpaɡu a ˈkõtɐ]', sl: 'lause' },
    'pago': { fi: '(minä) maksan', aa: 'PA-gu', ipa: '[ˈpaɡu]', sl: 'verbi', huom: 'perusmuoto {pagar}' },
    'pagar': { fi: 'maksaa (laskun, jotakin)', aa: 'pa-GAH', ipa: '[paˈɡah]', sl: 'verbi, perusmuoto', huom: 'pagar com cartão = maksaa kortilla; hinnasta sanotaan {custar}: o café custa três euros' },
    'paga': { fi: 'maksaa (hän maksaa); maksat', aa: 'PA-ga', ipa: '[ˈpaɡɐ]', sl: 'verbi', huom: 'perusmuoto {pagar}' },
    'a conta': { fi: 'lasku', aa: 'a KÕ-ta', ipa: '[a ˈkõtɐ]', sl: 'ilmaus' },
    'conta': { fi: 'lasku; tili', aa: 'KÕ-ta', ipa: '[ˈkõtɐ]', sl: 'substantiivi, feminiini', huom: 'A conta, por favor = Lasku, kiitos; myös verbi {contar}: hän laskee, kertoo' },
    'quanto é a conta': { fi: 'paljonko lasku on?', aa: 'KUÃ-tu E a KÕ-ta', ipa: '[ˈkwɐ̃tu ɛ a ˈkõtɐ]', sl: 'kysymys' },
    'quanto é': { fi: 'paljonko se on?', aa: 'KUÃ-tu E', ipa: '[ˈkwɐ̃tu ɛ]', sl: 'kysymys', huom: 'maksaessa' },
    'sanduíche': { fi: 'voileipä, sämpylä', aa: 'sã-du-I-shi', ipa: '[sɐ̃duˈiʃi]', sl: 'substantiivi, maskuliini', huom: 'monikko {sanduíches}; kirjoitetaan aksentilla' },
    'sanduíches': { fi: 'voileivät', aa: 'sã-du-I-shis', ipa: '[sɐ̃duˈiʃis]', sl: 'substantiivi, maskuliini, monikko' },
    'trinta e cinco': { fi: 'kolmekymmentäviisi', aa: 'TRĨ-ta i SĨ-ku', ipa: '[ˈtɾĩtɐ i ˈsĩku]', sl: 'lukusana' },
    'trinta e cinco euros': { fi: 'kolmekymmentäviisi euroa', aa: 'TRĨ-ta i SĨ-ku EU-rus', ipa: '[ˈtɾĩtɐ i ˈsĩku ˈewɾus]', sl: 'ilmaus' },
    'mais barata': { fi: 'halvempi (feminiini)', aa: 'MAIS ba-RA-ta', ipa: '[majs baˈɾatɐ]', sl: 'ilmaus', huom: 'mais + adjektiivi = vertailu; barata sopii feminiinisanaan' },
    'barata': { fi: 'halpa (feminiini)', aa: 'ba-RA-ta', ipa: '[baˈɾatɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {barato}' },
    'né': { fi: 'eikö niin?, vai mitä?', aa: 'NE', ipa: '[nɛ]', sl: 'puhekieli', huom: 'lyhenne sanoista não é' },
    'a gente vai beber': { fi: 'me aiomme juoda', aa: 'a ZHẼ-tsi VAI be-BEH', ipa: '[a ˈʒẽtʃi vaj beˈbeh]', sl: 'ilmaus' },
    'beber cerveja': { fi: 'juoda olutta', aa: 'be-BEH seh-VE-zha', ipa: '[beˈbeh sehˈveʒɐ]', sl: 'ilmaus' },
    'comer pão de queijo': { fi: 'syödä juustopullaa', aa: 'ko-MEH PÃU di KEI-zhu', ipa: '[koˈmeh pɐ̃w dʒi ˈkejʒu]', sl: 'ilmaus' },
    'pão de queijo': { fi: 'juustopulla (pieni minasgeraisilainen juustosämpylä)', aa: 'PÃU di KEI-zhu', ipa: '[ˈpɐ̃w dʒi ˈkejʒu]', sl: 'substantiivi, maskuliini', huom: 'Minas: Minas Geraisin tunnetuin leivonnainen; tehdään maniokkitärkkelyksestä ja juustosta' },
    'adoro': { fi: '(minä) rakastan, ihailen', aa: 'a-DO-ru', ipa: '[aˈdoɾu]', sl: 'verbi', huom: 'perusmuoto {adorar}; ei prepositiota: eu adoro café' },
    'eu adoro': { fi: 'minä rakastan (jotakin)', aa: 'EU a-DO-ru', ipa: '[ew aˈdoɾu]', sl: 'ilmaus', huom: 'ei prepositiota, toisin kuin {gostar}' },
    'amo': { fi: '(minä) rakastan', aa: 'Ã-mu', ipa: '[ˈɐ̃mu]', sl: 'verbi', huom: 'perusmuoto {amar}' },

    // kahvila
    'cafezinho': { fi: 'pieni vahva kahvi', aa: 'ka-fe-ZĨ-nju', ipa: '[kafeˈzĩɲu]', sl: 'substantiivi, maskuliini', huom: 'café + pääte -zinho = pikkukahvi; monikko {cafezinhos}' },
    'café com leite': { fi: 'maitokahvi', aa: 'ka-FE kõ LEI-tsi', ipa: '[kaˈfɛ kõ ˈlejtʃi]', sl: 'ilmaus' },
    'suco': { fi: 'mehu', aa: 'SU-ku', ipa: '[ˈsuku]', sl: 'substantiivi, maskuliini' },
    'refrigerante': { fi: 'limsa, virvoitusjuoma', aa: 'he-fri-zhe-RÃ-tsi', ipa: '[hefɾiʒeˈɾɐ̃tʃi]', sl: 'substantiivi, maskuliini' },
    'chope': { fi: 'tuoppi (hanaolut)', aa: 'SHO-pi', ipa: '[ˈʃopi]', sl: 'substantiivi, maskuliini', huom: 'Brasiliassa kylmä hanaolut' },
    'doce': { fi: 'jälkiruoka, makeinen; makea', aa: 'DO-si', ipa: '[ˈdosi]', sl: 'adjektiivi, substantiivi', huom: 'sama muoto miehelle ja naiselle' },
    'salgado': { fi: 'suolainen välipala; suolainen', aa: 'sau-GA-du', ipa: '[sawˈɡadu]', sl: 'adjektiivi, substantiivi', huom: 'kahviloissa salgado = suolainen leivonnainen' },
    'troco': { fi: 'vaihtoraha', aa: 'TRO-ku', ipa: '[ˈtɾoku]', sl: 'substantiivi, maskuliini', huom: 'Tem troco? = Onko teillä vaihtorahaa?' },
    'eu queria': { fi: 'haluaisin (kohtelias tilaus)', aa: 'EU ke-RI-a', ipa: '[ew keˈɾiɐ]', sl: 'ilmaus', huom: 'kohteliaampi kuin {eu quero}' },
    'queria': { fi: 'halusi; haluaisi', aa: 'ke-RI-a', ipa: '[keˈɾiɐ]', sl: 'verbi', huom: 'perusmuoto {querer}' },
    'um cafezinho': { fi: 'pieni kahvi', aa: 'Ũ ka-fe-ZĨ-nju', ipa: '[ũ kafeˈzĩɲu]', sl: 'ilmaus' },
    'água': { fi: 'vesi', aa: 'A-gua', ipa: '[ˈaɡwɐ]', sl: 'substantiivi, feminiini', huom: 'água com gás = hiilihapollinen vesi, água sem gás = hiilihapoton vesi' },

    // numerot 20–100
    'trinta': { fi: 'kolmekymmentä', aa: 'TRĨ-ta', ipa: '[ˈtɾĩtɐ]', sl: 'lukusana' },
    'quarenta': { fi: 'neljäkymmentä', aa: 'kua-RẼ-ta', ipa: '[kwaˈɾẽtɐ]', sl: 'lukusana' },
    'cinquenta': { fi: 'viisikymmentä', aa: 'sĩ-KUẼ-ta', ipa: '[sĩˈkwẽtɐ]', sl: 'lukusana' },
    'sessenta': { fi: 'kuusikymmentä', aa: 'se-SẼ-ta', ipa: '[seˈsẽtɐ]', sl: 'lukusana' },
    'setenta': { fi: 'seitsemänkymmentä', aa: 'se-TẼ-ta', ipa: '[seˈtẽtɐ]', sl: 'lukusana' },
    'oitenta': { fi: 'kahdeksankymmentä', aa: 'oi-TẼ-ta', ipa: '[ojˈtẽtɐ]', sl: 'lukusana' },
    'noventa': { fi: 'yhdeksänkymmentä', aa: 'no-VẼ-ta', ipa: '[noˈvẽtɐ]', sl: 'lukusana' },
    'cem': { fi: 'sata', aa: 'SẼI', ipa: '[sẽj]', sl: 'lukusana', huom: 'vain kun luku on tasan 100; 101 = cento e um' },
    'vinte e um': { fi: 'kaksikymmentäyksi', aa: 'VĨ-tsi i Ũ', ipa: '[ˈvĩtʃi i ũ]', sl: 'lukusana' },
    'vinte e uma': { fi: 'kaksikymmentäyksi (feminiini)', aa: 'VĨ-tsi i U-ma', ipa: '[ˈvĩtʃi i ˈumɐ]', sl: 'lukusana' },
    'vinte e dois': { fi: 'kaksikymmentäkaksi', aa: 'VĨ-tsi i DOIS', ipa: '[ˈvĩtʃi i dojs]', sl: 'lukusana' },
    'trinta e três': { fi: 'kolmekymmentäkolme', aa: 'TRĨ-ta i TRES', ipa: '[ˈtɾĩtɐ i tɾes]', sl: 'lukusana' },
    'quarenta e sete': { fi: 'neljäkymmentäseitsemän', aa: 'kua-RẼ-ta i SE-tsi', ipa: '[kwaˈɾẽtɐ i ˈsɛtʃi]', sl: 'lukusana' },
    'cinquenta e oito': { fi: 'viisikymmentäkahdeksan', aa: 'sĩ-KUẼ-ta i OI-tu', ipa: '[sĩˈkwẽtɐ i ˈojtu]', sl: 'lukusana' },
    'sessenta e nove': { fi: 'kuusikymmentäyhdeksän', aa: 'se-SẼ-ta i NO-vi', ipa: '[seˈsẽtɐ i ˈnɔvi]', sl: 'lukusana' },
    'setenta e quatro': { fi: 'seitsemänkymmentäneljä', aa: 'se-TẼ-ta i KUA-tru', ipa: '[seˈtẽtɐ i ˈkwatɾu]', sl: 'lukusana' },
    'oitenta e cinco': { fi: 'kahdeksankymmentäviisi', aa: 'oi-TẼ-ta i SĨ-ku', ipa: '[ojˈtẽtɐ i ˈsĩku]', sl: 'lukusana' },
    'noventa e seis': { fi: 'yhdeksänkymmentäkuusi', aa: 'no-VẼ-ta i SEIS', ipa: '[noˈvẽtɐ i sejs]', sl: 'lukusana' },
    'cento': { fi: 'sata (yhdistelmissä)', aa: 'SẼ-tu', ipa: '[ˈsẽtu]', sl: 'lukusana', huom: 'cento e um = 101' },

    // kielioppi: verbimuodot ja esimerkit
    'falamos': { fi: '(me) puhumme', aa: 'fa-LÃ-mus', ipa: '[faˈlɐ̃mus]', sl: 'verbi', huom: 'perusmuoto {falar}' },
    'comemos': { fi: '(me) syömme', aa: 'ko-MẼ-mus', ipa: '[koˈmẽmus]', sl: 'verbi', huom: 'perusmuoto {comer}' },
    'come': { fi: 'syö, syöt', aa: 'KO-mi', ipa: '[ˈkomi]', sl: 'verbi', huom: 'perusmuoto {comer}' },
    'bebemos': { fi: '(me) juomme', aa: 'be-BE-mus', ipa: '[beˈbemus]', sl: 'verbi', huom: 'perusmuoto {beber}' },
    'trabalhamos': { fi: '(me) työskentelemme', aa: 'tra-ba-LJÃ-mus', ipa: '[tɾabaˈʎɐ̃mus]', sl: 'verbi', huom: 'perusmuoto {trabalhar}' },
    'trabalha': { fi: 'työskentelee, työskentelet', aa: 'tra-BA-lja', ipa: '[tɾaˈbaʎɐ]', sl: 'verbi', huom: 'perusmuoto {trabalhar}' },
    'moro': { fi: '(minä) asun', aa: 'MO-ru', ipa: '[ˈmɔɾu]', sl: 'verbi', huom: 'perusmuoto {morar}' },
    'mora': { fi: 'asuu, asut', aa: 'MO-ra', ipa: '[ˈmɔɾɐ]', sl: 'verbi', huom: 'perusmuoto {morar}' },
    'moram': { fi: 'asuvat, asutte', aa: 'MO-rãu', ipa: '[ˈmoɾɐ̃w]', sl: 'verbi', huom: 'perusmuoto {morar}' },
    'morar': { fi: 'asua', aa: 'mo-RAH', ipa: '[moˈɾah]', sl: 'verbi, perusmuoto' },
    'compra': { fi: 'ostaa, ostat', aa: 'KÕ-pra', ipa: '[ˈkõpɾɐ]', sl: 'verbi', huom: 'perusmuoto {comprar}' },
    'comprar': { fi: 'ostaa', aa: 'kõ-PRAH', ipa: '[kõˈpɾah]', sl: 'verbi, perusmuoto' },
    'falo': { fi: '(minä) puhun', aa: 'FA-lu', ipa: '[ˈfalu]', sl: 'verbi', huom: 'perusmuoto {falar}' },
    'vendo': { fi: '(minä) myyn', aa: 'VẼ-du', ipa: '[ˈvẽdu]', sl: 'verbi', huom: 'perusmuoto {vender}; ansa: ei ver (nähdä)' },
    'vende': { fi: 'myy, myyt', aa: 'VẼ-di', ipa: '[ˈvẽdʒi]', sl: 'verbi', huom: 'perusmuoto {vender}' },
    'vender': { fi: 'myydä', aa: 'vẽ-DEH', ipa: '[vẽˈdeh]', sl: 'verbi, perusmuoto' },
    'decido': { fi: '(minä) päätän', aa: 'de-SI-du', ipa: '[deˈsidu]', sl: 'verbi', huom: 'perusmuoto {decidir}' },
    'decidir': { fi: 'päättää', aa: 'de-si-DIH', ipa: '[desiˈdʒih]', sl: 'verbi, perusmuoto' },
    'o jay bebe': { fi: 'Jay juo', aa: 'u ZHEI BE-bi', ipa: '[u ˈʒej ˈbebi]', sl: 'ilmaus' },
    'bebe': { fi: 'juo, juot', aa: 'BE-bi', ipa: '[ˈbebi]', sl: 'verbi', huom: 'perusmuoto {beber}' },
    'a maia pinta': { fi: 'Maia maalaa', aa: 'a MAI-a PĨ-ta', ipa: '[a ˈmaja ˈpĩtɐ]', sl: 'ilmaus' },
    'o jay não trabalha': { fi: 'Jay ei tee töitä', aa: 'u ZHEI NÃU tra-BA-lja', ipa: '[u ˈʒej nɐ̃w tɾaˈbaʎɐ]', sl: 'ilmaus' },
    'vou comprar': { fi: 'aion ostaa', aa: 'VOU kõ-PRAH', ipa: '[vow kõˈpɾah]', sl: 'ilmaus' },
    'vamos beber': { fi: 'aiomme juoda; juodaan', aa: 'VÃ-mus be-BEH', ipa: '[ˈvɐ̃mus beˈbeh]', sl: 'ilmaus' },
    'vão comer': { fi: 'aikovat syödä', aa: 'VÃU ko-MEH', ipa: '[vɐ̃w koˈmeh]', sl: 'ilmaus' },
    'vai pagar': { fi: 'aikoo maksaa', aa: 'VAI pa-GAH', ipa: '[vaj paˈɡah]', sl: 'ilmaus' },
    'vou beber': { fi: 'aion juoda', aa: 'VOU be-BEH', ipa: '[vow beˈbeh]', sl: 'ilmaus' },
    'não vou': { fi: 'en aio, en mene', aa: 'NÃU VOU', ipa: '[nɐ̃w vow]', sl: 'ilmaus' },
    'depois': { fi: 'sen jälkeen, myöhemmin', aa: 'de-POIS', ipa: '[deˈpojs]', sl: 'adverbi' },

    // ääntäminen
    'chuva': { fi: 'sade', aa: 'SHU-va', ipa: '[ˈʃuvɐ]', sl: 'substantiivi, feminiini' },
    'chegar': { fi: 'saapua', aa: 'she-GAH', ipa: '[ʃeˈɡah]', sl: 'verbi, perusmuoto' },
    'banho': { fi: 'kylpy, suihku', aa: 'BÃ-nju', ipa: '[ˈbɐ̃ɲu]', sl: 'substantiivi, maskuliini' },
    'olho': { fi: 'silmä', aa: 'O-lju', ipa: '[ˈoʎu]', sl: 'substantiivi, maskuliini' },
    'mulher': { fi: 'nainen; vaimo', aa: 'mu-LJEH', ipa: '[muˈʎɛh]', sl: 'substantiivi, feminiini', huom: 'monikko mulheres' },
    'hora': { fi: 'tunti; kellonaika; hetki', aa: 'O-ra', ipa: '[ˈɔɾɐ]', sl: 'substantiivi, feminiini', huom: 'alun h on äänetön' },
    'ninho': { fi: 'pesä', aa: 'NĨ-nju', ipa: '[ˈnĩɲu]', sl: 'substantiivi, maskuliini' },
    'chave': { fi: 'avain', aa: 'SHA-vi', ipa: '[ˈʃavi]', sl: 'substantiivi, feminiini' },
    'folha': { fi: 'lehti; paperiarkki', aa: 'FO-lja', ipa: '[ˈfoʎɐ]', sl: 'substantiivi, feminiini' },

    // uudistus 14.12.2026: jäädytetyt sanat, joilla ei ollut merkintää tässä tai aiemmassa jaksossa, ja uudet kuplat.
    // Myöhemmissä jaksoissa jo olevien avainten (um pouco l06/l11, real l11, moça l18, sempre l05) aa ja ipa ovat samat.
    'tomar': { fi: 'ottaa, juoda (kahvia, mehua, olutta)', aa: 'to-MAH', ipa: '[toˈmah]', sl: 'verbi, perusmuoto', huom: 'puheessa juoma ”otetaan”: tomar café, tomar uma cerveja; {beber} on yleissana' },
    'tomamos': { fi: '(me) otamme, juomme', aa: 'to-MÃ-mus', ipa: '[toˈmɐ̃mus]', sl: 'verbi', huom: 'perusmuoto {tomar}' },
    'sem': { fi: 'ilman', aa: 'SẼI', ipa: '[sẽj]', sl: 'prepositio', huom: 'vastakohta {com}: água sem gás = vesi ilman hiilihappoa' },
    'gás': { fi: 'kaasu; (juomassa) hiilihappo', aa: 'GAS', ipa: '[ɡas]', sl: 'substantiivi, maskuliini', huom: 'água com gás = hiilihapollinen vesi' },
    'ou': { fi: 'tai; (kysymyksessä) vai', aa: 'ou', ipa: '[ow]', sl: 'konjunktio', huom: 'Café ou suco? = Kahvia vai mehua?' },
    'cafezinhos': { fi: 'pienet kahvit', aa: 'ka-fe-ZĨ-njus', ipa: '[kafeˈzĩɲus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {cafezinho}' },
    'um pouco': { fi: 'vähän', aa: 'Ũ POU-ku', ipa: '[ũ ˈpowku]', sl: 'ilmaus', huom: 'Falo um pouco de português = puhun vähän portugalia' },
    'mais um': { fi: 'vielä yksi, yksi lisää (maskuliinisanan edellä)', aa: 'MAIZ Ũ', ipa: '[majz ˈũ]', sl: 'ilmaus', huom: 'mais um café; feminiinisanan edellä {mais uma}' },
    'mais uma': { fi: 'vielä yksi, yksi lisää (feminiinisanan edellä)', aa: 'MAIZ Ũ-ma', ipa: '[majz ˈũmɐ]', sl: 'ilmaus', huom: 'mais uma água; maskuliinisanan edellä {mais um}' },
    'pode ser': { fi: 'käy, sopii (vastaus ehdotukseen)', aa: 'PO-di SEH', ipa: '[ˈpɔdʒi ˈseh]', sl: 'ilmaus', huom: '{pode} + {ser}; Café ou suco? – Pode ser café.' },
    'moço': { fi: 'hei, anteeksi (tarjoilijalle tai myyjälle, mies); nuori mies', aa: 'MO-su', ipa: '[ˈmosu]', sl: 'substantiivi, maskuliini; puhuttelu', huom: 'Moço, a conta! = Anteeksi, lasku! Sopii minkä ikäiselle tahansa; naiselle {moça}' },
    'moça': { fi: 'hei, anteeksi (tarjoilijalle tai myyjälle, nainen); nuori nainen', aa: 'MO-sa', ipa: '[ˈmosɐ]', sl: 'substantiivi, feminiini; puhuttelu', huom: 'perusmuoto {moço}; Moça, a conta, por favor!' },
    'cartão': { fi: 'kortti (pankki- tai luottokortti)', aa: 'kah-TÃU', ipa: '[kahˈtɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'pagar com cartão = maksaa kortilla; kassalla kysytään {débito ou crédito}' },
    'débito': { fi: 'pankkikortti (debit)', aa: 'DE-bi-tu', ipa: '[ˈdɛbitu]', sl: 'substantiivi, maskuliini' },
    'crédito': { fi: 'luottokortti (credit)', aa: 'KRE-di-tu', ipa: '[ˈkɾɛdʒitu]', sl: 'substantiivi, maskuliini' },
    'débito ou crédito': { fi: 'pankki- vai luottokortti? (kassan kysymys)', aa: 'DE-bi-tu ou KRE-di-tu', ipa: '[ˈdɛbitu ow ˈkɾɛdʒitu]', sl: 'kysymys', huom: 'vastaus: Débito. tai Crédito.' },
    'dinheiro': { fi: 'raha; käteinen', aa: 'di-NJEI-ru', ipa: '[dʒiˈɲejɾu]', sl: 'substantiivi, maskuliini', huom: 'pagar com dinheiro (myös em dinheiro) = maksaa käteisellä' },
    'real': { fi: 'real (Brasilian raha)', aa: 'he-AU', ipa: '[heˈaw]', sl: 'substantiivi, maskuliini', huom: 'monikko {reais}; merkki R$: R$ 5 = cinco reais' },
    'restaurante': { fi: 'ravintola', aa: 'hes-tau-RÃ-tsi', ipa: '[hestawˈɾɐ̃tʃi]', sl: 'substantiivi, maskuliini' },
    'bolo do dia': { fi: 'päivän kakku', aa: 'BO-lu du DI-a', ipa: '[ˈbolu du ˈdʒiɐ]', sl: 'ilmaus' },
    'demais da conta': { fi: 'tosi, todella (Minas)', aa: 'de-MAIZ da KÕ-ta', ipa: '[deˈmajz da ˈkõtɐ]', sl: 'ilmaus, puhekieli', huom: 'Minas: = {muito}, mutta tulee sanan perään: bão demais da conta = tosi hyvä' },
    'sempre': { fi: 'aina', aa: 'SẼ-pri', ipa: '[ˈsẽpɾi]', sl: 'adverbi' },
    'vida': { fi: 'elämä', aa: 'VI-da', ipa: '[ˈvidɐ]', sl: 'substantiivi, feminiini' }
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat tilata kahvilassa: <span class="pt">Eu queria um cafezinho</span>, <span class="pt">mais um</span>, <span class="pt">com</span> ja <span class="pt">sem</span>.</li>
  <li>Osaat pyytää ruokalistan ja laskun ja maksaa kortilla tai käteisellä.</li>
  <li>Osaat taivuttaa säännöllisiä <b>-ar</b>-, <b>-er</b>- ja <b>-ir</b>-verbejä, kertoa, mistä pidät (<span class="pt">gostar de</span>) ja mitä aiot tehdä (<span class="pt">vou tomar</span>).</li>
  <li>Osaat lukea hinnat realeina sataan asti.</li>
</ul>
<p data-paikka="kallio-kahvila">Helsinki, Kallio, lauantai. Jay ja Maia istuvat päivällä kahvilassa ja illalla baarissa. Jay filosofoi, kuten aina, ja Maia maksaa laskun.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio">
  <h2>Dialogi: Penso, logo existo</h2>
  <p class="ohje">Kuuntele dialogi ensin ilman suomennoksia. Jay tekee heti alussa espanjasta tulevan virheen verbillä <span class="pt">gostar</span>: huomaatko, miten Maia korjaa sen? Puhu sitten roolileikissä Jayn repliikit ääneen.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Helsinki, Kallio. Jay ja Maia ovat kahvilassa.">Helsinque, no Kallio. Jay e Maia estão num café.</p>
    <p class="s" data-h="maia" data-fi="Haluan kahvin ja kakkupalan. Entä sinä, Jay?">Eu quero um café e um bolo. E você, Jay?</p>
    <p class="s" data-h="jay" data-fi="Minäkin juon kahvin. Minua miellyttää suomalainen kahvi (väärin): se on vahvaa!">Eu bebo um café também. Me gosta o café finlandês: é forte!</p>
    <p class="s" data-h="maia" data-fi="Jay! Portugaliksi sanotaan eu gosto de café. Gostar-verbin kanssa käytetään aina prepositiota de.">Jay! Em português é eu gosto de café. Gostar é sempre com de.</p>
    <p class="s" data-h="jay" data-fi="Anteeksi! Minä pidän suomalaisesta kahvista.">Desculpa! Eu gosto do café finlandês.</p>
    <p class="s" data-h="kertoja" data-fi="He juovat kahvia ja syövät kakkua.">Eles bebem café e comem bolo.</p>
    <p class="s" data-h="maia" data-fi="Tänään me aiomme tehdä paljon töitä, Jay.">Hoje nós vamos trabalhar muito, Jay.</p>
    <p class="s" data-h="jay" data-fi="Minä en aio tehdä paljon töitä. Minä aion ajatella.">Eu não vou trabalhar muito. Eu vou pensar.</p>
    <p class="s" data-h="maia" data-fi="Ajatella mitä?">Pensar em quê?</p>
    <p class="s" data-h="jay" data-fi="Elämää! Minä ajattelen, siis olen olemassa.">Na vida! Eu penso, logo eu existo.</p>
    <p class="s" data-paikka="kallio-hameentie-ilta" data-h="kertoja" data-fi="Illalla he ovat baarissa.">À noite, eles estão num bar.</p>
    <p class="s" data-h="jay" data-fi="Nyt minä juon oluen ja avaan mieleni.">Agora eu bebo uma cerveja e abro a mente.</p>
    <p class="s" data-h="maia" data-fi="Sinä avaat vain pullon, Jay!">Você abre só a garrafa, Jay!</p>
    <p class="s" data-h="jay" data-fi="Elämä on yksinkertaista: minä syön, minä juon, minä ajattelen.">A vida é simples: eu como, eu bebo, eu penso.</p>
    <p class="s" data-h="maia" data-fi="Ja minä teen töitä, maalaan ja maksan laskun!">E eu trabalho, eu pinto e eu pago a conta!</p>
    <p class="s" data-h="jay" data-fi="Paljonko lasku on?">Quanto é a conta?</p>
    <p class="s" data-h="maia" data-fi="Kaksi olutta ja kolme voileipää: se on kolmekymmentäviisi euroa.">Duas cervejas e três sanduíches: são trinta e cinco euros.</p>
    <p class="s" data-h="jay" data-fi="Kolmekymmentäviisi euroa! Belo Horizontessa olut on halvempaa, eikö niin?">Trinta e cinco euros! Em Belo Horizonte a cerveja é mais barata, né?</p>
    <p class="s" data-h="maia" data-fi="On kyllä. Belo Horizontessa me aiomme juoda olutta ja syödä juustopullia.">É, sim. Em Belo Horizonte a gente vai beber cerveja e comer pão de queijo.</p>
    <p class="s" data-h="jay" data-fi="Juustopullia? Minä rakastan juustopullia!">Pão de queijo? Eu adoro pão de queijo!</p>
    <p class="s" data-h="maia" data-fi="No tottakai, se on tosi hyvää!">Uai, é bão demais da conta!</p>
    <p class="s" data-h="kertoja" data-fi="Maia maksaa laskun kortilla.">A Maia paga a conta com cartão.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="gosto, comem, abro, demais da conta, paga, conta">
      <p>Maia: <span class="pt">Jay! Em português é eu</span> <span class="aukko" data-oikea="gosto"></span> <span class="pt">de café.</span></p>
      <p>Kertoja: <span class="pt">Eles bebem café e</span> <span class="aukko" data-oikea="comem"></span> <span class="pt">bolo.</span></p>
      <p>Jay: <span class="pt">Agora eu bebo uma cerveja e</span> <span class="aukko" data-oikea="abro"></span> <span class="pt">a mente.</span></p>
      <p>Maia: <span class="pt">Uai, é bão</span> <span class="aukko" data-oikea="demais da conta"></span>!</p>
    </div>
  </div>
</section>

<!-- O2 Kahvilassa: tomar, com ja sem → T2 -->
<section class="osio" data-paikka="kallio-kahvila">
  <h2>Kahvilassa: tomar, com ja sem</h2>
  <p>Brasiliassa juoma ”otetaan”: <span class="pt">tomar um café</span>. <span class="pt">Beber</span> (juoda) on yleissana, jota Jay käyttää dialogissa. <span class="pt">Cafezinho</span> on pieni vahva kahvi, jota tarjotaan kaikkialla. <span class="pt">Com</span> on ”kanssa” ja <span class="pt">sem</span> ”ilman”. Tilaus alkaa usein sanoilla <span class="pt">Eu queria</span> (haluaisin) tai <span class="pt">Eu quero</span> (haluan). Pikkusana <span class="pt">ou</span> on ”tai, vai”.</p>
  <ul class="esim">
    <li class="s" data-sanakuva="kahvi" data-fi="Haluaisin pienen kahvin, kiitos.">Eu queria um cafezinho, por favor.</li>
    <li class="s" data-fi="Otan maitokahvin.">Eu tomo um café com leite.</li>
    <li class="s" data-sanakuva="vesi" data-fi="Vesi ilman hiilihappoa, kiitos.">Uma água sem gás, por favor.</li>
    <li class="s" data-fi="Me juomme hiilihapollista vettä.">A gente toma água com gás.</li>
    <li class="s" data-sanakuva="mehu" data-fi="Otatko mehua vai pienen kahvin?">Você toma suco ou cafezinho?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Tilaa kahvilassa</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suomenkielinen vihje on sulkeissa. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="sem, com, toma, suco, cafezinho, água">
      <p><span class="pt">Uma água</span> <span class="aukko" data-oikea="sem"></span> <span class="pt">gás, por favor.</span> (ilman)</p>
      <p><span class="pt">Um café</span> <span class="aukko" data-oikea="com"></span> <span class="pt">leite, por favor.</span> (kanssa)</p>
      <p><span class="pt">O Jay</span> <span class="aukko" data-oikea="toma|bebe"></span> <span class="pt">um cafezinho.</span> (ottaa)</p>
      <p><span class="pt">Eu queria um</span> <span class="aukko" data-oikea="suco"></span> <span class="pt">e um pão de queijo.</span> (mehu)</p>
    </div>
  </div>
</section>

<!-- O3 Säännölliset verbit 1: -ar → T3 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Säännölliset verbit 1: -ar</h2>
  <p>Verbin perusmuoto päättyy aina <b>-ar</b>, <b>-er</b> tai <b>-ir</b>. Nykyajan muoto tehdään näin: perusmuodon pääte pois ja tilalle tekijän pääte. -ar-verbin päätteet ovat <b>-o</b> (<span class="pt">eu</span>), <b>-a</b> (<span class="pt">você</span>, <span class="pt">ele</span>, <span class="pt">ela</span>, <span class="pt">a gente</span>), <b>-amos</b> (<span class="pt">nós</span>) ja <b>-am</b> (<span class="pt">vocês</span>, <span class="pt">eles</span>, <span class="pt">elas</span>). <span class="pt">Você</span>, <span class="pt">ele</span>, <span class="pt">ela</span> ja <span class="pt">a gente</span> saavat saman muodon, siksi tekijä sanotaan yleensä ääneen. Samoin kuin <span class="pt">falar</span> (puhua) taipuvat <span class="pt">pagar</span> (maksaa) ja <span class="pt">tomar</span> (ottaa).</p>
  <table class="taivutus">
    <tr><td>minä puhun</td><td>eu falo</td></tr>
    <tr><td>sinä puhut, hän puhuu, me puhumme (puhekieli)</td><td>você, ele, ela, a gente fala</td></tr>
    <tr><td>me puhumme</td><td>nós falamos</td></tr>
    <tr><td>te puhutte, he puhuvat</td><td>vocês, eles, elas falam</td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Puhun vähän portugalia.">Eu falo um pouco de português.</li>
    <li class="s" data-fi="Te puhutte paljon!">Vocês falam muito!</li>
    <li class="s" data-fi="Me maksamme kortilla.">A gente paga com cartão.</li>
    <li class="s" data-fi="Me otamme pienen kahvin.">Nós tomamos um cafezinho.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Taivuta -ar-verbi</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa, ja tekijä on aina lauseessa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="falo"></span> <span class="pt">português e finlandês.</span> (<span class="pt">falar</span>)</p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="paga"></span> <span class="pt">a conta.</span> (<span class="pt">pagar</span>)</p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="tomamos"></span> <span class="pt">água com gás.</span> (<span class="pt">tomar</span>)</p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="falam"></span> <span class="pt">português?</span> (<span class="pt">falar</span>)</p>
    </div>
  </div>
</section>

<!-- O4 Gostar de, muito ja um pouco → T4 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Gostar de, muito ja um pouco</h2>
  <p><span class="pt">Gostar</span> (pitää jostakin) on -ar-verbi, ja sen perään tulee aina <span class="pt">de</span>: <span class="pt">eu gosto de café</span>. Asiasta yleensä sanotaan <span class="pt">de</span>, yhdestä tietystä asiasta <span class="pt">do</span> tai <span class="pt">da</span> (<span class="pt">de</span> + artikkeli): <span class="pt">gosto do café finlandês</span>. Tekijä on ihminen, ei kahvi, siksi Maia korjasi Jayn espanjan mukaisen lauseen <span class="pt">Me gosta o café</span>.</p>
  <p><span class="pt">Muito</span> on verbin kanssa ”paljon” ja adjektiivin edessä ”tosi”: <span class="pt">muito caro</span>. <span class="pt">Um pouco</span> on ”vähän”. Minasissa sanotaan usein <span class="pt">muito</span>-sanan sijaan <span class="pt">demais da conta</span> (tosi, todella) sanan perään, kuten Maia: <span class="pt">bão demais da conta</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Pidän kahvista.">Eu gosto de café.</li>
    <li class="s" data-fi="Pidän tosi paljon juustopullasta.">Eu gosto muito de pão de queijo.</li>
    <li class="s" data-fi="Maia pitää suomalaisesta kahvista.">A Maia gosta do café finlandês.</li>
    <li class="s" data-fi="Pidätkö oluesta? – Vähän.">Você gosta de cerveja? – Um pouco.</li>
    <li class="s" data-fi="Juustopulla on täällä tosi kallis.">O pão de queijo aqui é muito caro.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Eu gosto de cerveja.|Gosto de cerveja.|Eu gosto da cerveja.|Gosto da cerveja."><p class="fi">Pidän oluesta.</p><p class="s" data-fi="Pidän oluesta.">Eu gosto de cerveja.</p></div>
    <div class="kaanna" data-oikea="A Maia gosta muito de pão de queijo.|Ela gosta muito de pão de queijo.|A Maia gosta muito do pão de queijo.|Ela gosta muito do pão de queijo."><p class="fi">Maia pitää tosi paljon juustopullasta.</p><p class="s" data-fi="Maia pitää tosi paljon juustopullasta.">A Maia gosta muito de pão de queijo.</p></div>
    <div class="kaanna" data-oikea="Eu falo um pouco de português.|Falo um pouco de português."><p class="fi">Puhun vähän portugalia.</p><p class="s" data-fi="Puhun vähän portugalia.">Eu falo um pouco de português.</p></div>
    <div class="kaanna" data-oikea="O café aqui é muito caro.|Aqui o café é muito caro.|O café é muito caro aqui."><p class="fi">Kahvi on täällä tosi kallista.</p><p class="s" data-fi="Kahvi on täällä tosi kallista.">O café aqui é muito caro.</p></div>
  </div>
</section>

<!-- O5 Säännölliset verbit 2: -er ja -ir → T5 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Säännölliset verbit 2: -er ja -ir</h2>
  <p>-er- ja -ir-verbeillä on samat päätteet -o, -e ja -em. Ne eroavat vain nós-muodossa: <span class="pt">comemos</span>, <span class="pt">abrimos</span>. Huomaa: <span class="pt">eu como</span> on ”minä syön”, mutta <span class="pt">Como?</span> = anteeksi, mitä? / miten? Kielto <span class="pt">não</span> tulee verbin eteen.</p>
  <table class="taivutus">
    <tr><td>minä syön, avaan</td><td>eu como, abro</td></tr>
    <tr><td>sinä syöt, hän syö, me syömme (puhekieli)</td><td>você, ele, ela, a gente come, abre</td></tr>
    <tr><td>me syömme, avaamme</td><td>nós comemos, abrimos</td></tr>
    <tr><td>te syötte, he syövät</td><td>vocês, eles, elas comem, abrem</td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Syön juustopullan aamulla.">Eu como pão de queijo de manhã.</li>
    <li class="s" data-fi="Me juomme vettä.">Nós bebemos água.</li>
    <li class="s" data-fi="Leipomo aukeaa aamulla.">A padaria abre de manhã.</li>
    <li class="s" data-fi="Avaamme lahjan huomenna.">Nós abrimos o presente amanhã.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Taivuta -er- ja -ir-verbi</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="como"></span> <span class="pt">um pão de queijo e bebo um café.</span> (<span class="pt">comer</span>)</p>
      <p><span class="pt">A farmácia</span> <span class="aukko" data-oikea="abre"></span> <span class="pt">de manhã.</span> (<span class="pt">abrir</span>)</p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="abrimos"></span> <span class="pt">a garrafa.</span> (<span class="pt">abrir</span>)</p>
      <p><span class="pt">Eles não</span> <span class="aukko" data-oikea="bebem"></span> <span class="pt">cerveja.</span> (<span class="pt">beber</span>)</p>
    </div>
  </div>
</section>

<!-- O6 Tulevaisuus: ir + perusmuoto → T6 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Tulevaisuus: ir + perusmuoto</h2>
  <p>Kun kerrot, mitä aiot tehdä, sano verbi <span class="pt">ir</span> (mennä) ja perusmuoto: <span class="pt">vou</span>, <span class="pt">vai</span>, <span class="pt">vamos</span>, <span class="pt">vão</span> + <span class="pt">tomar</span>. Vain <span class="pt">ir</span> taipuu. Espanjan ansa: välissä ei ole a:ta (<span class="es-sana" lang="es">voy a beber</span>, mutta <span class="pt">vou beber</span>).</p>
  <ul class="esim">
    <li class="s" data-fi="Aion ottaa pienen kahvin.">Eu vou tomar um cafezinho.</li>
    <li class="s" data-fi="Maia aikoo maksaa laskun.">A Maia vai pagar a conta.</li>
    <li class="s" data-fi="Huomenna en aio juoda olutta.">Amanhã eu não vou beber cerveja.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Mitä aiotte tehdä?</h3>
    <p class="ohje">Kirjoita aukkoon kaksi sanaa: verbin <span class="pt">ir</span> muoto ja perusmuoto.</p>
    <div class="aukot">
      <p><span class="pt">Amanhã a gente</span> <span class="aukko" data-oikea="vai tomar"></span> <span class="pt">um cafezinho.</span> (<span class="pt">ir</span> + <span class="pt">tomar</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="vou pagar"></span> <span class="pt">a conta.</span> (<span class="pt">ir</span> + <span class="pt">pagar</span>)</p>
      <p><span class="pt">Em Belo Horizonte vocês</span> <span class="aukko" data-oikea="vão comer"></span> <span class="pt">pão de queijo.</span> (<span class="pt">ir</span> + <span class="pt">comer</span>)</p>
    </div>
  </div>
</section>

<!-- O7 Tarjoilijan kanssa → T7 -->
<section class="osio" data-paikka="kallio-kahvila">
  <h2>Tarjoilijan kanssa: moço, cardápio, mais um, pode ser</h2>
  <p>Belo Horizontessa tarjoilijaa ja myyjää kutsutaan sanalla <span class="pt">moço</span> (mies) tai <span class="pt">moça</span> (nainen), oli hän minkä ikäinen tahansa. Ruokalista on <span class="pt">cardápio</span>. ”Vielä yksi” on maskuliinisanan edellä <span class="pt">mais um</span> ja feminiinisanan edellä <span class="pt">mais uma</span>. Ehdotukseen vastataan <span class="pt">Pode ser</span> (käy, sopii).</p>
  <ul class="esim">
    <li class="s" data-h="jay" data-fi="Anteeksi (tarjoilija), ruokalista, kiitos.">Moço, o cardápio, por favor.</li>
    <li class="s" data-h="maia" data-fi="Anteeksi, vielä yksi pieni kahvi, kiitos!">Moça, mais um cafezinho, por favor!</li>
    <li class="s" data-h="jay" data-fi="Vielä yksi vesi, kiitos.">Mais uma água, por favor.</li>
    <li class="s" data-fi="Kahvia vai mehua? – Kahvi käy.">Café ou suco? – Pode ser café.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Mitä sanot?</h3>
    <p class="ohje">Kirjoita, mitä sanot. Kohdissa 1 ja 2 kutsu tarjoilijaa sanalla <span class="pt">moço</span> tai <span class="pt">moça</span>; alkuun saa lisätä <span class="pt">Com licença</span> tai <span class="pt">Desculpa</span>. <span class="pt">Por favor</span> ja artikkeli <span class="pt">o</span> saavat puuttua.</p>
    <div class="aukot">
      <p>Kutsut miestarjoilijaa ja pyydät ruokalistan: <span class="aukko" data-kehys="tiukka" data-oikea="Moço, o cardápio, por favor.|Moço, o cardápio.|Moço, por favor, o cardápio.|Moço, eu queria o cardápio, por favor.|Moço, eu queria o cardápio.|Moço, eu quero o cardápio, por favor.|Moço, eu quero o cardápio.|Moço, cardápio, por favor.|Moço, cardápio.|Oi, moço, o cardápio, por favor.|Oi, moço, o cardápio.|Oi, moço, por favor, o cardápio.|Oi, moço, eu queria o cardápio, por favor.|Oi, moço, eu queria o cardápio.|Oi, moço, eu quero o cardápio, por favor.|Oi, moço, eu quero o cardápio.|Oi, moço, cardápio, por favor.|Oi, moço, cardápio.|Com licença, moço, o cardápio, por favor.|Com licença, moço, o cardápio.|Com licença, moço, por favor, o cardápio.|Com licença, moço, eu queria o cardápio, por favor.|Com licença, moço, eu queria o cardápio.|Com licença, moço, eu quero o cardápio, por favor.|Com licença, moço, eu quero o cardápio.|Com licença, moço, cardápio, por favor.|Com licença, moço, cardápio.|Desculpa, moço, o cardápio, por favor.|Desculpa, moço, o cardápio.|Desculpa, moço, por favor, o cardápio.|Desculpa, moço, eu queria o cardápio, por favor.|Desculpa, moço, eu queria o cardápio.|Desculpa, moço, eu quero o cardápio, por favor.|Desculpa, moço, eu quero o cardápio.|Desculpa, moço, cardápio, por favor.|Desculpa, moço, cardápio.|Desculpe, moço, o cardápio, por favor.|Desculpe, moço, o cardápio.|Desculpe, moço, por favor, o cardápio.|Desculpe, moço, eu queria o cardápio, por favor.|Desculpe, moço, eu queria o cardápio.|Desculpe, moço, eu quero o cardápio, por favor.|Desculpe, moço, eu quero o cardápio.|Desculpe, moço, cardápio, por favor.|Desculpe, moço, cardápio.|O cardápio, por favor, moço.|O cardápio, moço, por favor.|O cardápio, moço.|Eu queria o cardápio, moço.|Eu queria o cardápio, por favor, moço.|Eu quero o cardápio, moço.|Eu quero o cardápio, por favor, moço.|Por favor, moço, o cardápio."></span></p>
      <p>Pyydät naistarjoilijalta vielä yhden pienen kahvin: <span class="aukko" data-kehys="tiukka" data-oikea="Moça, mais um cafezinho, por favor.|Moça, mais um cafezinho.|Moça, por favor, mais um cafezinho.|Moça, eu queria mais um cafezinho, por favor.|Moça, eu queria mais um cafezinho.|Moça, eu quero mais um cafezinho, por favor.|Moça, eu quero mais um cafezinho.|Oi, moça, mais um cafezinho, por favor.|Oi, moça, mais um cafezinho.|Oi, moça, por favor, mais um cafezinho.|Oi, moça, eu queria mais um cafezinho, por favor.|Oi, moça, eu queria mais um cafezinho.|Oi, moça, eu quero mais um cafezinho, por favor.|Oi, moça, eu quero mais um cafezinho.|Com licença, moça, mais um cafezinho, por favor.|Com licença, moça, mais um cafezinho.|Com licença, moça, por favor, mais um cafezinho.|Com licença, moça, eu queria mais um cafezinho, por favor.|Com licença, moça, eu queria mais um cafezinho.|Com licença, moça, eu quero mais um cafezinho, por favor.|Com licença, moça, eu quero mais um cafezinho.|Desculpa, moça, mais um cafezinho, por favor.|Desculpa, moça, mais um cafezinho.|Desculpa, moça, por favor, mais um cafezinho.|Desculpa, moça, eu queria mais um cafezinho, por favor.|Desculpa, moça, eu queria mais um cafezinho.|Desculpa, moça, eu quero mais um cafezinho, por favor.|Desculpa, moça, eu quero mais um cafezinho.|Desculpe, moça, mais um cafezinho, por favor.|Desculpe, moça, mais um cafezinho.|Desculpe, moça, por favor, mais um cafezinho.|Desculpe, moça, eu queria mais um cafezinho, por favor.|Desculpe, moça, eu queria mais um cafezinho.|Desculpe, moça, eu quero mais um cafezinho, por favor.|Desculpe, moça, eu quero mais um cafezinho.|Mais um cafezinho, por favor, moça.|Mais um cafezinho, moça, por favor.|Mais um cafezinho, moça.|Eu queria mais um cafezinho, moça.|Eu queria mais um cafezinho, por favor, moça.|Eu quero mais um cafezinho, moça.|Eu quero mais um cafezinho, por favor, moça.|Por favor, moça, mais um cafezinho."></span></p>
      <p>Haluat vielä yhden veden ilman hiilihappoa: <span class="aukko" data-oikea="Mais uma água sem gás, por favor.|Eu queria mais uma água sem gás, por favor.|Eu quero mais uma água sem gás, por favor."></span></p>
      <p>Tarjoilija ehdottaa mehua. Se käy sinulle: <span class="aukko" data-oikea="Pode ser.|Sim, pode ser.|Pode ser, sim.|Pode ser suco.|Pode ser um suco.|Sim, pode ser suco.|Sim, pode ser um suco.|Pode ser, obrigado.|Pode ser, obrigada.|Sim, pode ser, obrigado.|Sim, pode ser, obrigada.|Pode ser. Eu quero um suco.|Pode ser. Eu queria um suco.|Sim, pode ser. Eu quero um suco.|Pode ser suco, obrigado.|Pode ser suco, obrigada.|Pode ser um suco, obrigado.|Pode ser um suco, obrigada.|Pode ser, sim, obrigado.|Pode ser, sim, obrigada.|Sim, pode ser. Eu queria um suco."></span></p>
    </div>
  </div>
</section>

<!-- O8 Maksaminen → T8 -->
<section class="osio" data-paikka="kallio-hameentie-ilta">
  <h2>Maksaminen: conta, cartão, dinheiro, troco</h2>
  <p>Laskua pyydetään <span class="pt">A conta, por favor</span>. Kassalla kysytään <span class="pt">Cartão ou dinheiro?</span> (kortilla vai käteisellä?) ja kortista <span class="pt">Débito ou crédito?</span> (pankki- vai luottokortti?). Kortilla maksetaan <span class="pt">com cartão</span>, käteisellä <span class="pt">com dinheiro</span>. Vaihtoraha on <span class="pt">troco</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Anteeksi, lasku, kiitos.">Moça, a conta, por favor.</li>
    <li class="s" data-sanakuva="kortti" data-fi="Pankki- vai luottokortti? – Pankkikortti.">Débito ou crédito? – Débito.</li>
    <li class="s" data-sanakuva="raha" data-fi="Maksan käteisellä. Onko teillä vaihtorahaa?">Eu pago com dinheiro. Tem troco?</li>
    <li class="s" data-sanakuva="raha" data-fi="Tässä ovat vaihtorahat.">Aqui está o troco.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>8. Sanelu: maksaminen</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Moço, tem troco?"></div>
    <div class="sanelu" data-puhu="Débito, por favor."></div>
    <div class="sanelu" data-puhu="A gente paga a conta com cartão."></div>
  </div>
</section>

<!-- O9 Numerot 21–100 (lohko, ei lasketa) → T9 -->
<section class="osio">
  <h2>Numerot 21–100</h2>
  <p>Kymmenluvut ovat omia sanojaan. Väliluvussa kymmenluvun ja yksikön välissä on <span class="pt">e</span> (ja). Tasan sata on <span class="pt">cem</span>, mutta yhdistelmissä <span class="pt">cento</span>: <span class="pt">cento e um</span> = 101.</p>
  <ul class="esim">
    <li class="s" data-fi="20">vinte</li>
    <li class="s" data-fi="30">trinta</li>
    <li class="s" data-fi="40">quarenta</li>
    <li class="s" data-fi="50">cinquenta</li>
    <li class="s" data-fi="60">sessenta</li>
    <li class="s" data-fi="70">setenta</li>
    <li class="s" data-fi="80">oitenta</li>
    <li class="s" data-fi="90">noventa</li>
    <li class="s" data-fi="100">cem</li>
  </ul>
  <ul class="esim">
    <li class="s" data-fi="21">vinte e um</li>
    <li class="s" data-fi="22">vinte e dois</li>
    <li class="s" data-fi="33">trinta e três</li>
    <li class="s" data-fi="85">oitenta e cinco</li>
    <li class="s" data-fi="96">noventa e seis</li>
  </ul>
  <div class="muista">
    <p><b>Muista:</b> yksi ja kaksi taipuvat suvun mukaan myös yhdistelmissä: <span class="pt">vinte e um euros</span>, mutta <span class="pt">vinte e uma cervejas</span>.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>9. Kirjoita luku sanoina</h3>
    <p class="ohje">Lisää kuuntelua on Treino-sivulla.</p>
    <div class="aukot">
      <p>35 → <span class="aukko" data-oikea="trinta e cinco"></span></p>
      <p>47 → <span class="aukko" data-oikea="quarenta e sete"></span></p>
      <p>74 → <span class="aukko" data-oikea="setenta e quatro"></span></p>
    </div>
  </div>
</section>

<!-- O10 Oikea asiakirja (G8): Restaurante da Mirelan ruokalista Maian puhelimessa → T10 -->
<section class="osio" data-paikka="kallio-hameentie-ilta">
  <h2>Ruokalista Belo Horizontesta: real ja reais</h2>
  <p>Baarissa Jay kysyy, onko olut Belo Horizontessa halvempaa. Maia näyttää puhelimestaan ystävänsä Mirelan ravintolan ruokalistan; ravintola on Mercado Centralin lähellä. Brasilian raha on <span class="pt">real</span>, monikossa <span class="pt">reais</span>, merkki R$. <span class="pt">Real</span> on maskuliini: <span class="pt">um real</span>, <span class="pt">dois reais</span>, <span class="pt">vinte e um reais</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Pieni kahvi maksaa viisi realia.">Um cafezinho custa cinco reais.</li>
    <li class="s" data-fi="Paljonko se on? – 36 realia.">Quanto é? – São trinta e seis reais.</li>
  </ul>
  <p class="ohje">Maian puhelimessa: Mirelan ruokalista, hinnat realeina. Napauta tuotetta: kuulet tilauksen (<span class="pt">Eu queria …</span>), ja tuote tulee tilaukseesi.</p>
  <div class="cardapio" data-otsikko="Restaurante da Mirela · Belo Horizonte" data-valuutta="R$">
    <div data-ryhma="Cardápio">
      <p data-hinta="5" data-art="um">cafezinho</p>
      <p data-hinta="8" data-art="um">café com leite</p>
      <p data-hinta="12" data-art="um">suco</p>
      <p data-hinta="4" data-art="uma">água com gás</p>
      <p data-hinta="4" data-art="uma">água sem gás</p>
      <p data-hinta="6" data-art="um">pão de queijo</p>
      <p data-hinta="9" data-art="um">bolo do dia</p>
    </div>
    <div data-ryhma="Débito, crédito ou dinheiro"></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>10. Vastaa ruokalistan perusteella</h3>
    <p class="ohje">Kirjoita hinnat sanoin ja sano myös rahan nimi: <span class="pt">reais</span>. Alku <span class="pt">São …</span> tai <span class="pt">É …</span> saa puuttua.</p>
    <div class="aukot">
      <p><span class="pt">Quanto é um cafezinho no Restaurante da Mirela?</span> <span class="aukko" data-oikea="cinco reais|São cinco reais.|É cinco reais.|Custa cinco reais.|Um cafezinho é cinco reais.|Um cafezinho custa cinco reais.|5 reais|São 5 reais.|É 5 reais.|Custa 5 reais."></span></p>
      <p><span class="pt">O Jay toma dois cafezinhos e um suco. Quanto é a conta?</span> <span class="aukko" data-oikea="vinte e dois reais|São vinte e dois reais.|É vinte e dois reais.|A conta é vinte e dois reais.|22 reais|São 22 reais.|É 22 reais.|A conta é 22 reais."></span></p>
      <p><span class="pt">O Jay paga a conta de vinte e dois reais com cinquenta reais. Quanto é o troco?</span> <span class="aukko" data-oikea="vinte e oito reais|São vinte e oito reais.|É vinte e oito reais.|O troco é vinte e oito reais.|28 reais|São 28 reais.|É 28 reais.|O troco é 28 reais."></span></p>
      <p>Olet Mirelan ravintolassa. Mirela kysyy: <span class="pt">Cartão ou dinheiro?</span> Vastaa, että maksat käteisellä: <span class="aukko" data-oikea="Dinheiro.|Com dinheiro.|Em dinheiro.|Eu pago com dinheiro.|Pago com dinheiro.|Eu pago em dinheiro.|Pago em dinheiro.|Eu vou pagar com dinheiro.|Vou pagar com dinheiro.|Vou pagar em dinheiro.|Eu vou pagar em dinheiro."></span></p>
    </div>
  </div>
</section>

<!-- O11 Ääntäminen (h, ch, nh, lh) ja T11 ovat Treino-sivulla (ylivuotoaskel 3 ja oppija-lukijan ehdotus 14.12.) -->

<!-- O12 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen. Avaa malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você gosta de café?</span></summary>
      <p class="s" data-fi="Pidän kyllä. Pidän tosi paljon kahvista.">Gosto, sim. Eu gosto muito de café.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você vai tomar café ou suco?</span></summary>
      <p class="s" data-fi="Aion ottaa mehun.">Eu vou tomar um suco.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Quanto é um pão de queijo no Restaurante da Mirela?</span></summary>
      <p class="s" data-fi="Kuusi realia.">Seis reais.</p>
    </details>
  </div>
</section>

<section class="osio" data-ei-sivulle data-paikka="sornainen-vaasanaukio">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l04">
      <li>Osaan tilata kahvilassa ja pyytää laskun.</li>
      <li>Osaan taivuttaa -ar-, -er- ja -ir-verbejä.</li>
      <li>Osaan sanoa, mistä pidän ja mitä aion tehdä.</li>
      <li>Osaan lukea hinnat realeina.</li>
    </ul>
  </div>

  <div class="kotitehtava" data-id="l04">
    <h3>Kotitehtävä</h3>
    <p>Kirjoita kuusi lausetta: mitä juot ja syöt aamulla, mistä pidät ja mistä et, mitä aiot tehdä huomenna, mitä jokin maksaa realeina ja miten maksat. Sano ne ääneen.</p>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Aamulla juon kahvia.">De manhã eu bebo café.</p>
      <p class="s" data-fi="Syön juustopullan aamulla.">Eu como pão de queijo de manhã.</p>
      <p class="s" data-fi="Pidän kahvista, mutta en pidä teestä.">Eu gosto de café, mas não gosto de chá.</p>
      <p class="s" data-fi="Huomenna en aio juoda olutta.">Amanhã eu não vou beber cerveja.</p>
      <p class="s" data-fi="Pieni kahvi maksaa viisi realia.">Um cafezinho custa cinco reais.</p>
      <p class="s" data-fi="Maksan kortilla.">Eu pago com cartão.</p>
    </details>
  </div>
</section>
`,

  /* Treino (#l04-treino, G7): 31 kohdetta jaksosta (taivutus 5, ir + perusmuoto 3, ravintolassa 6, tilaaminen 4,
     käännös 5, hinnat 2, lukujen sanelu 2 (T9:stä, ylivuotoaskel 4), ääntämisen sanelu 4 (T11 ja säännöt 1–4,
     ylivuotoaskel 3)) + kertaus 9 (l03 ja l01) = 40. Kaikki kirjoitetaan. Uudet kohteet sanoille moço / moça ja
     mais um / mais uma (Tottakain arvio, G3). Lopussa teemasanasto ja kulttuuri (ylivuotojärjestyksen askel 1). */
  treino: `
<p class="ohje">Hinnat ja luvut kirjoitetaan sanoin. Lopussa kerrataan jaksojen 3 ja 1 sanoja.</p>

<section class="osio" data-paikka="kallio-kahvila">
  <h2>Jakso 4: verbit, tilaaminen ja hinnat</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Säännölliset verbit</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="pago"></span> <span class="pt">com cartão.</span> (<span class="pt">pagar</span>)</p>
      <p><span class="pt">A gente</span> <span class="aukko" data-oikea="toma"></span> <span class="pt">um suco.</span> (<span class="pt">tomar</span>)</p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="comem"></span> <span class="pt">pão de queijo?</span> (<span class="pt">comer</span>)</p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="falamos"></span> <span class="pt">português em casa.</span> (<span class="pt">falar</span>)</p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="gosta"></span> <span class="pt">do café finlandês.</span> (<span class="pt">gostar</span>)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Mitä aiot tehdä?</h3>
    <p class="ohje">Kirjoita aukkoon verbin <span class="pt">ir</span> muoto ja perusmuoto.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="vou tomar"></span> <span class="pt">um cafezinho.</span> (<span class="pt">ir</span> + <span class="pt">tomar</span>)</p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="vai pagar"></span> <span class="pt">com dinheiro.</span> (<span class="pt">ir</span> + <span class="pt">pagar</span>)</p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="vamos beber"></span> <span class="pt">água.</span> (<span class="pt">ir</span> + <span class="pt">beber</span>)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Ravintolassa</h3>
    <p class="ohje">Kirjoita sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="moço, moça, cardápio, conta, cartão, troco, dinheiro">
      <p>Jay kutsuu miestarjoilijaa: <span class="aukko" data-kehys="tiukka" data-oikea="Moço"></span><span class="pt">, um cafezinho, por favor!</span></p>
      <p>Maia kutsuu naistarjoilijaa: <span class="aukko" data-kehys="tiukka" data-oikea="Moça"></span><span class="pt">, uma água, por favor!</span></p>
      <p><span class="pt">Moço, o</span> <span class="aukko" data-oikea="cardápio"></span><span class="pt">, por favor.</span> (ruokalista)</p>
      <p><span class="pt">Moça, a</span> <span class="aukko" data-oikea="conta"></span><span class="pt">, por favor.</span> (lasku)</p>
      <p><span class="pt">Eu pago com</span> <span class="aukko" data-oikea="cartão"></span>. (kortti)</p>
      <p><span class="pt">Aqui está o</span> <span class="aukko" data-oikea="troco"></span>. (vaihtoraha)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Tilaa ja vastaa</h3>
    <p class="ohje">Kirjoita sana tai ilmaus sanapankista. Yksi jää yli.</p>
    <div class="aukot" data-pankki="mais um, mais uma, pode ser, demais da conta, suco">
      <p><span class="pt">Moço,</span> <span class="aukko" data-oikea="mais um"></span> <span class="pt">cafezinho, por favor!</span> (vielä yksi)</p>
      <p><span class="pt">Moça,</span> <span class="aukko" data-oikea="mais uma"></span> <span class="pt">cerveja, por favor!</span> (vielä yksi)</p>
      <p><span class="pt">Um suco? –</span> <span class="aukko" data-oikea="Pode ser"></span>! (käy)</p>
      <p><span class="pt">O pão de queijo é bão</span> <span class="aukko" data-oikea="demais da conta"></span>! (Minas: tosi)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="A Maia fala um pouco de finlandês.|Ela fala um pouco de finlandês."><p class="fi">Maia puhuu vähän suomea.</p><p class="s" data-fi="Maia puhuu vähän suomea.">A Maia fala um pouco de finlandês.</p></div>
    <div class="kaanna" data-oikea="A gente come pão de queijo de manhã.|Nós comemos pão de queijo de manhã.|Comemos pão de queijo de manhã.|De manhã a gente come pão de queijo.|De manhã nós comemos pão de queijo.|De manhã comemos pão de queijo."><p class="fi">Me syömme juustopullaa aamulla.</p><p class="s" data-fi="Me syömme juustopullaa aamulla.">A gente come pão de queijo de manhã.</p></div>
    <div class="kaanna" data-oikea="Uma água sem gás, por favor.|Água sem gás, por favor.|Eu queria uma água sem gás, por favor.|Eu quero uma água sem gás, por favor.|Eu queria água sem gás.|Eu quero água sem gás.|Eu queria água sem gás, por favor.|Eu quero água sem gás, por favor."><p class="fi">Vesi ilman hiilihappoa, kiitos.</p><p class="s" data-fi="Vesi ilman hiilihappoa, kiitos.">Uma água sem gás, por favor.</p></div>
    <div class="kaanna" data-oikea="Eu pago com dinheiro.|Pago com dinheiro.|Eu pago em dinheiro.|Pago em dinheiro."><p class="fi">Maksan käteisellä.</p><p class="s" data-fi="Maksan käteisellä.">Eu pago com dinheiro.</p></div>
    <div class="kaanna" data-oikea="Um suco e um cafezinho, por favor.|Um cafezinho e um suco, por favor.|Eu queria um suco e um cafezinho, por favor.|Eu queria um cafezinho e um suco, por favor.|Eu quero um suco e um cafezinho, por favor.|Eu quero um cafezinho e um suco, por favor.|Suco e cafezinho, por favor.|Cafezinho e suco, por favor."><p class="fi">Mehu ja pieni kahvi, kiitos.</p><p class="s" data-fi="Mehu ja pieni kahvi, kiitos.">Um suco e um cafezinho, por favor.</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Hinnat realeina</h3>
    <p class="ohje">Kirjoita hinta tai sana sanoin.</p>
    <div class="aukot">
      <p>R$ 45 → <span class="aukko" data-oikea="quarenta e cinco reais|quarenta e cinco"></span></p>
      <p><span class="pt">A conta é vinte e sete reais. Eu pago com cinquenta. O</span> <span class="aukko" data-oikea="troco"></span> <span class="pt">é vinte e três reais.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>7. Kuuntele ja kirjoita luku</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita luku sanoina.</p>
    <div class="sanelu" data-puhu="sessenta e nove"></div>
    <div class="sanelu" data-puhu="cinquenta e oito"></div>
  </div>
</section>

<section class="osio">
  <h2>Ääntäminen: h, ch, nh, lh</h2>
  <p>Kirjain h on yksinään äänetön, mutta yhdistelmissä ch, nh ja lh se muuttaa edellisen kirjaimen äänteen.</p>
  <div class="saanto">
    <h3>1. Alun h on äänetön</h3>
    <ul class="esim">
      <li class="s">hoje</li>
      <li class="s">hora</li>
      <li class="s">hotel</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>2. ch = sh</h3>
    <ul class="esim">
      <li class="s">chave</li>
      <li class="s">chuva</li>
      <li class="s">chocolate</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>3. nh = nj</h3>
    <p>Yksi pehmeä n-äänne: kielen keskiosa painuu suulakea vasten.</p>
    <ul class="esim">
      <li class="s">banho</li>
      <li class="s">ninho</li>
      <li class="s">minha</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>4. lh = lj</h3>
    <p>Yksi pehmeä l-äänne, joka lausutaan kuin yhtenä äänteenä lj.</p>
    <ul class="esim">
      <li class="s">filho</li>
      <li class="s">olho</li>
      <li class="s">mulher</li>
    </ul>
  </div>
  <div class="huomio">
    <p><b>Suomalaisen sudenkuoppa:</b> <span class="pt">filho</span> ei ole ”fil-ho” eikä ”fi-lio”. Toista hitaasti <span class="pt">filho, olho, mulher</span> ja tunne, miten kieli nousee suulakea vasten.</p>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>8. Kuuntele ja kirjoita sana</h3>
    <p class="ohje">Paina ▶ ja kirjoita sana. Siinä on äänetön h, ch, nh tai lh.</p>
    <div class="sanelu" data-puhu="tchau"></div>
    <div class="sanelu" data-puhu="senhor"></div>
    <div class="sanelu" data-puhu="hoje"></div>
    <div class="sanelu" data-puhu="trabalho"></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 3 ja 1</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>9. Kaupassa (jakso 3)</h3>
    <p class="ohje">Käännä ensimmäinen lause. Täydennä sitten muut.</p>
    <div class="kaanna" data-oikea="Quanto custa isso?|Quanto é isso?|Isso custa quanto?"><p class="fi">Paljonko tämä maksaa?</p><p class="s" data-fi="Paljonko tämä maksaa?">Quanto custa isso?</p></div>
    <div class="aukot">
      <p><span class="pt">Mais alguma coisa? – Não,</span> <span class="aukko" data-oikea="só isso"></span><span class="pt">, obrigado.</span> (siinä kaikki)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="quero|queria"></span> <span class="pt">um pão, por favor.</span> (<span class="pt">querer</span>)</p>
      <p><span class="pt">Nó, que</span> <span class="aukko" data-oikea="caro"></span>! (kallis)</p>
      <p><span class="aukko" data-oikea="Tem|Há"></span> <span class="pt">banheiro aqui?</span> (onko)</p>
      <p><span class="pt">Obrigado! – De</span> <span class="aukko" data-oikea="nada"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>10. Kun et ymmärrä ja mistä olet (jakso 1)</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus.</p>
    <div class="aukot">
      <p><span class="pt">Desculpa, não</span> <span class="aukko" data-oikea="entendi"></span>. (en ymmärtänyt)</p>
      <p><span class="pt">Pode repetir?</span> <span class="aukko" data-oikea="Mais devagar"></span><span class="pt">, por favor.</span> (hitaammin)</p>
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="é"></span> <span class="pt">de onde?</span> (<span class="pt">ser</span>)</p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: kahvilassa</h2>
  <div class="teema" data-otsikko="Kahvilassa" data-sanat="cafezinho,café com leite,suco,água,cerveja,chá,pão de queijo,bolo,sanduíche,salgado,cardápio,a conta,troco,cartão,dinheiro"></div>
</section>

<!-- O13 Kulttuuri (ylivuotojärjestyksen askel 1: oppitunnilta Treinon loppuun) -->
<aside class="kulttuuri" data-paikka="pao-de-queijo">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Cafezinho ja pão de queijo</h3>
  <figure class="kuva" data-kuva="pao-de-queijo"></figure>
  <p>Brasilia on pitkään ollut maailman suurin kahvin tuottaja, ja Minas Gerais on sen suurin kahvinviljelyosavaltio. Pieni vahva kahvi, <span class="pt">cafezinho</span>, tarjotaan vieraalle, kaupassa, toimistossa ja kotona, usein valmiiksi makeutettuna. Suomalaiset juovat kahvia vielä enemmän, joten Jay ja Maia löytävät yhteisen aiheen.</p>
  <p><span class="pt">Pão de queijo</span> on Minas Geraisin tunnetuin leivonnainen: pieni pallo, ulkoa rapea ja sisältä pehmeä. Se tehdään maniokkitärkkelyksestä ja juustosta ilman vehnäjauhoja. Belo Horizontessa sitä syödään aamiaisella ja välipalana kahvin kanssa, ja sitä myydään lähes jokaisessa leipomossa (<span class="pt">padaria</span>).</p>
</aside>
`
});
