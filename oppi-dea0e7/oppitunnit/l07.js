/* Jakso 7: Työpäivä RRC:llä, Maian taide ja Jayn unelma. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet (aa = suomalaisin kirjaimin, ipa = kansainvälinen) noudattavat Belo Horizonten ääntämystä.
   Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l07, ja sen sitova ”Tottakain arvio l07”; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l07): opetuslohkot O1–O10, kunkin perässä tehtävä T1–T9 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogin 17 ja videopuhelun 10 äänitettyä repliikkiä ennallaan (XTTS); videopuheluun kaksi
   uutta repliikkiä (Jay mies0, Walker mies1) Walkerin sohvarepliikin jälkeen ja ennen Martan hyvästejä. Espanjan sanat
   (sé, estoy, trabajando, mucho) on merkitty lang="es"; äänitettävä teksti ei muutu. */
Kurssi.lisaa({
  id: 'l07',
  lyhyt: '7',
  jakso: 'Jakso 7',
  otsikko: 'Ammatit ja tekeminen: estar + gerundi',
  lahde: 'Aihe: ammatit, mitä teet juuri nyt, luvut 100–1000 · Kielioppi: fazer, ler, ouvir, saber; estar + gerúndio; kysymyssanat o que, que, qual, quanto · Ääntäminen: c ja ç',
  aiheet: ['tyo', 'numerot', 'toiminta', 'kysymys'],
  uudistettu: true,
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi ja taiteilija' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, unelmoi sohvasta' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti, eläkkeellä oleva sosiaalityöntekijä' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä, eläkkeellä oleva professori' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli' }
  },

  /* Jäädytetyt 19 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l07). Avain = rivin pääsana; rivin muut muodot (médica,
     professora, aposentada) ovat sanat-kentässä. Luvut 100–1000 ovat lohko, jota ei lasketa (pääistunnon vastaus 2). */
  sanasto: [
    'fazer', 'ler', 'ouvir', 'saber', 'qual', 'aprender', 'procurar', 'esperar', 'precisar', 'médico',
    'motorista', 'professor', 'aposentado', 'almoço', 'mês', 'então', 'trabalhar', 'comida', 'o que você faz'
  ],

  sanat: {
    // jakson uudet sanat (uudistus 14.12.2026; aiemmin määritellyt avaimet ovat aiemmilla oppitunneilla)
    'fazer': { fi: 'tehdä', aa: 'fa-ZEH', ipa: '[faˈzeh]', sl: 'verbi, perusmuoto', huom: 'epäsäännöllinen minä-muodossa: eu {faço}, você {faz}; O que você faz? = mitä teet työksesi?' },
    'ler': { fi: 'lukea', aa: 'LEH', ipa: '[leh]', sl: 'verbi, perusmuoto', huom: 'eu {leio}, você {lê}, nós {lemos}, eles {leem}' },
    'ouvir': { fi: 'kuulla, kuunnella', aa: 'ou-VIH', ipa: '[owˈvih]', sl: 'verbi, perusmuoto', huom: 'eu {ouço}, você {ouve}; puhelimessa: Você me ouve? = Kuuletko minua?' },
    'saber': { fi: 'tietää; osata (+ perusmuoto)', aa: 'sa-BEH', ipa: '[saˈbeh]', sl: 'verbi, perusmuoto', huom: 'eu {sei}, você {sabe}; sei falar inglês = osaan puhua englantia; ihmisen tai paikan tunnet verbillä {conhecer}' },
    'procurar': { fi: 'etsiä', aa: 'pro-ku-RAH', ipa: '[pɾokuˈɾah]', sl: 'verbi, perusmuoto', huom: 'ANSA: espanjan procurar = pyrkiä, yrittää. Tô {procurando} o banheiro = etsin vessaa.' },
    'esperar': { fi: 'odottaa', aa: 'es-pe-RAH', ipa: '[espeˈɾah]', sl: 'verbi, perusmuoto', huom: 'Tô {esperando} o motorista = odotan kuljettajaa' },
    'precisar': { fi: 'tarvita (precisar de); täytyä (+ perusmuoto)', aa: 'pre-si-ZAH', ipa: '[pɾesiˈzah]', sl: 'verbi, perusmuoto', huom: 'Preciso de um médico = tarvitsen lääkärin; Preciso trabalhar = minun täytyy tehdä töitä (ilman de-sanaa)' },
    'médico': { fi: 'lääkäri (mies)', aa: 'ME-di-ku', ipa: '[ˈmɛdʒiku]', sl: 'substantiivi, maskuliini', huom: 'nainen {médica}; Preciso de um médico! = Tarvitsen lääkärin!' },
    'professor': { fi: 'opettaja; professori (mies)', aa: 'pro-fe-SOH', ipa: '[pɾofeˈsoh]', sl: 'substantiivi, maskuliini', huom: 'nainen {professora}; myös yliopiston professori' },
    'mês': { fi: 'kuukausi', aa: 'MES', ipa: '[mes]', sl: 'substantiivi, maskuliini', huom: 'por mês = kuukaudessa: mil euros por mês' },
    'comida': { fi: 'ruoka', aa: 'ko-MI-da', ipa: '[koˈmidɐ]', sl: 'substantiivi, feminiini', huom: 'verbi {comer} = syödä; comida mineira = Minasin ruoka' },
    'o que você faz': { fi: 'mitä teet työksesi?', aa: 'u KI vo-SE FAS', ipa: '[u ki voˈse ˈfas]', sl: 'kysymys', huom: 'ammattikysymys; vastaus ilman artikkelia: Sou professora. Kohteliaasti: O que {o senhor} faz? Eri kysymys: O que você está {fazendo}? = mitä teet juuri nyt?' },
    'procurando': { fi: 'etsimässä', aa: 'pro-ku-RÃ-du', ipa: '[pɾokuˈɾɐ̃du]', sl: 'gerundi, verbi {procurar}', huom: 'tô procurando = etsin (juuri nyt)' },
    'esperando': { fi: 'odottamassa', aa: 'es-pe-RÃ-du', ipa: '[espeˈɾɐ̃du]', sl: 'gerundi, verbi {esperar}', huom: 'tô esperando = odotan (juuri nyt)' },
    'aprendendo': { fi: 'oppimassa, opettelemassa', aa: 'a-prẽ-DẼ-du', ipa: '[apɾẽˈdẽdu]', sl: 'gerundi, verbi {aprender}', huom: 'Tô aprendendo português = opettelen portugalia' },
    'sonhando': { fi: 'uneksimassa', aa: 'sõ-NJÃ-du', ipa: '[sõˈɲɐ̃du]', sl: 'gerundi, verbi {sonhar}', huom: 'sonhando com o sofá = uneksimassa sohvasta' },
    'tocando': { fi: 'soittamassa (soitinta)', aa: 'to-KÃ-du', ipa: '[toˈkɐ̃du]', sl: 'gerundi, verbi {tocar}', huom: 'tocando {gaita} = soittamassa huuliharppua' },
    'estou vendo': { fi: 'katson (juuri nyt)', aa: 'is-TOU VẼ-du', ipa: '[isˈtow ˈvẽdu]', sl: 'ilmaus', huom: 'vendo on tässä verbin ver (nähdä, katsoa) gerundi, ei {vender} (myydä)' },
    'hora do almoço': { fi: 'lounasaika', aa: 'O-ra du au-MO-su', ipa: '[ˈɔɾɐ du awˈmosu]', sl: 'ilmaus', huom: 'É hora do almoço = on lounasaika; {hora} = tunti, aika' },
    'música': { fi: 'musiikki', aa: 'MU-zi-ka', ipa: '[ˈmuzikɐ]', sl: 'substantiivi, feminiini', huom: 'paino ensimmäisellä tavulla, siksi aksentti' },
    'sonho': { fi: 'unelma; uni', aa: 'SÕ-nju', ipa: '[ˈsõɲu]', sl: 'substantiivi, maskuliini', huom: 'meu sonho é… = unelmani on…; verbi {sonhar}' },
    'o dia todo': { fi: 'koko päivän', aa: 'u DI-a TO-du', ipa: '[u ˈdʒiɐ ˈtodu]', sl: 'ilmaus', huom: '{dia} = päivä + {todo} = koko' },
    'isso mesmo': { fi: 'juuri niin', aa: 'I-su MEZ-mu', ipa: '[ˈisu ˈmezmu]', sl: 'ilmaus', huom: '{isso} = se + {mesmo} = juuri' },
    'pedra': { fi: 'kivi', aa: 'PE-dra', ipa: '[ˈpɛdɾɐ]', sl: 'substantiivi, feminiini', huom: 'monikko {pedras}' },
    'novo': { fi: 'uusi', aa: 'NO-vu', ipa: '[ˈnovu]', sl: 'adjektiivi, maskuliini', huom: 'feminiini {nova}; sofá novo = uusi sohva' },
    'uma vez': { fi: 'kerran, yhden kerran', aa: 'Ũ-ma VES', ipa: '[ˈũmɐ ˈves]', sl: 'ilmaus', huom: 'só uma vez = vain kerran; {vez} = kerta' },
    'estoy': { kieli: 'es', fi: '(espanjaa) olen', aa: 'es-TOI', ipa: '[esˈtoj]', sl: 'espanjan verbi', huom: 'VÄÄRIN portugaliksi! Oikein on {estou}' },
    'trabajando': { kieli: 'es', fi: '(espanjaa) työskentelemässä', aa: 'tra-ba-HAN-do', ipa: '[tɾabaˈxando]', sl: 'espanjan verbi', huom: 'VÄÄRIN portugaliksi! Oikein on {trabalhando}' },

    // dialogi ja aiemmat merkinnät
    'vendo': { fi: 'näkemässä, katsomassa (verbin ver gerundi)', aa: 'VẼ-du', ipa: '[ˈvẽdu]', sl: 'gerundi', huom: 'estou vendo = katson parhaillaan; sama muoto kuin {vender}: eu vendo = myyn' },
    'crianças': { fi: 'lapset', aa: 'kri-Ã-sas', ipa: '[kɾiˈɐ̃sɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {criança}' },
  // <SANAT>
    // paikat
    'rrc': { fi: 'RRC (Rocks Research Center, Kivien tutkimuskeskus)', aa: 'E-hi E-hi SE', ipa: '[ˈɛhi ˈɛhi ˈse]', sl: 'lyhenne', huom: 'kirjaimet: érre-érre-cê' },
    'otaniemi': { kieli: 'fi', fi: 'Otaniemi (Espoon kaupunginosa)', aa: 'O-ta-nie-mi', ipa: '[ˈotɑniemi]', sl: 'paikan nimi', huom: 'suomalainen nimi' },
    // verbit
    'lendo': { fi: 'lukemassa', aa: 'LẼ-du', ipa: '[ˈlẽdu]', sl: 'gerúndio, verbi {ler}', huom: '{estou} lendo = luen (juuri nyt)' },
    'desenhando': { fi: 'piirtämässä', aa: 'de-zẽ-NJÃ-du', ipa: '[dezẽˈɲɐ̃du]', sl: 'gerúndio, verbi {desenhar}' },
    'fazendo': { fi: 'tekemässä', aa: 'fa-ZẼ-du', ipa: '[faˈzẽdu]', sl: 'gerúndio, verbi {fazer}', huom: 'o que você está fazendo? = mitä sinä teet (nyt)?' },
    'ouvindo': { fi: 'kuuntelemassa', aa: 'ou-VĨ-du', ipa: '[owˈvĩdu]', sl: 'gerúndio, verbi {ouvir}' },
    'falando': { fi: 'puhumassa', aa: 'fa-LÃ-du', ipa: '[faˈlɐ̃du]', sl: 'gerúndio, verbi {falar}' },
    'trabalhando': { fi: 'työskentelemässä', aa: 'tra-ba-LJÃ-du', ipa: '[tɾabaˈʎɐ̃du]', sl: 'gerúndio, verbi {trabalhar}' },
    'comendo': { fi: 'syömässä', aa: 'ko-MẼ-du', ipa: '[koˈmẽdu]', sl: 'gerúndio, verbi {comer}' },
    'dormindo': { fi: 'nukkumassa', aa: 'doh-MĨ-du', ipa: '[dohˈmĩdu]', sl: 'gerúndio, verbi {dormir}' },
    'estudando': { fi: 'opiskelemassa', aa: 'es-tu-DÃ-du', ipa: '[estuˈdɐ̃du]', sl: 'gerúndio, verbi {estudar}' },
    'gerúndio': { fi: 'gerundi, kestomuodon -ndo-muoto', aa: 'zhe-RŨ-diu', ipa: '[ʒeˈɾũdʒju]', sl: 'kieliopin termi', huom: '{estar} + gerúndio = olla tekemässä' },
    'desenhar': { fi: 'piirtää', aa: 'de-zẽ-NJAH', ipa: '[dezẽˈɲah]', sl: 'verbi, perusmuoto', huom: 'vrt. espanjan dibujar' },
    'desenho': { fi: 'piirros, kuva', aa: 'de-ZẼ-nju', ipa: '[deˈzẽɲu]', sl: 'substantiivi, maskuliini', huom: 'verbi {desenhar}' },
    'desenha': { fi: 'piirtää', aa: 'de-ZẼ-nja', ipa: '[deˈzẽɲɐ]', sl: 'verbi {desenhar}' },
    'pintar': { fi: 'maalata', aa: 'pĩ-TAH', ipa: '[pĩˈtah]', sl: 'verbi, perusmuoto' },
    'pintor': { fi: 'maalari, taidemaalari', aa: 'pĩ-TOH', ipa: '[pĩˈtoh]', sl: 'substantiivi, maskuliini', huom: 'nainen {pintora}' },
    'pintora': { fi: 'maalari, taidemaalari (nainen)', aa: 'pĩ-TO-ra', ipa: '[pĩˈtoɾɐ]', sl: 'substantiivi, feminiini', huom: 'mies {pintor}' },
    'sonha': { fi: 'uneksii; näkee unta', aa: 'SÕ-nja', ipa: '[ˈsõɲɐ]', sl: 'verbi {sonhar}', huom: 'sonhar com = uneksia jostakin' },
    'sabe': { fi: 'tietää; osaa', aa: 'SA-bi', ipa: '[ˈsabi]', sl: 'verbi {saber}' },
    'sei': { fi: '(minä) tiedän; osaan', aa: 'SEI', ipa: '[sej]', sl: 'verbi {saber}' },
    'sé': { kieli: 'es', fi: '(espanjaa) tiedän', aa: 'SE', ipa: '[se]', sl: 'espanjan verbi', huom: 'VÄÄRIN portugaliksi! Oikein on {sei}' },
    'faço': { fi: '(minä) teen', aa: 'FA-su', ipa: '[ˈfasu]', sl: 'verbi {fazer}', huom: 'muista ç: kuuluu s' },
    'faz': { fi: 'tekee; teet; (säästä) on', aa: 'FAS', ipa: '[fas]', sl: 'verbi {fazer}' },
    'fazemos': { fi: '(me) teemme', aa: 'fa-ZE-mus', ipa: '[faˈzemus]', sl: 'verbi {fazer}' },
    'fazem': { fi: '(he) tekevät', aa: 'FA-zẽi', ipa: '[ˈfazẽj]', sl: 'verbi {fazer}' },
    'leio': { fi: '(minä) luen', aa: 'LEI-u', ipa: '[ˈleju]', sl: 'verbi {ler}' },
    'lê': { fi: 'lukee; luet', aa: 'LE', ipa: '[le]', sl: 'verbi {ler}' },
    'lemos': { fi: '(me) luemme', aa: 'LẼ-mus', ipa: '[ˈlẽmus]', sl: 'verbi {ler}' },
    'leem': { fi: '(he) lukevat', aa: 'LE-ẽi', ipa: '[ˈleẽj]', sl: 'verbi {ler}' },
    'ouço': { fi: '(minä) kuulen; kuuntelen', aa: 'OU-su', ipa: '[ˈowsu]', sl: 'verbi {ouvir}' },
    'ouve': { fi: 'kuulee; kuuntelee', aa: 'OU-vi', ipa: '[ˈowvi]', sl: 'verbi {ouvir}' },
    'ouvimos': { fi: '(me) kuulemme', aa: 'o-VĨ-mus', ipa: '[oˈvĩmus]', sl: 'verbi {ouvir}' },
    'ouvem': { fi: '(he) kuulevat', aa: 'OU-vẽi', ipa: '[ˈowvẽj]', sl: 'verbi {ouvir}' },
    'sabemos': { fi: '(me) tiedämme', aa: 'sa-BE-mus', ipa: '[saˈbemus]', sl: 'verbi {saber}' },
    'sabem': { fi: '(he) tietävät', aa: 'SA-bẽi', ipa: '[ˈsabẽj]', sl: 'verbi {saber}' },
    'tenho': { fi: 'minulla on (eu tenho)', aa: 'TẼ-nju', ipa: '[ˈtẽɲu]', sl: 'verbi {ter}' },
    'precisa': { fi: 'tarvitsee; tarvitset', aa: 'pre-SI-za', ipa: '[pɾeˈsizɐ]', sl: 'verbi {precisar}', huom: 'precisar de = tarvita jotakin' },
    'preciso': { fi: '(minä) tarvitsen; minun täytyy', aa: 'pre-SI-zu', ipa: '[pɾeˈsizu]', sl: 'verbi {precisar}' },
    'trabalha': { fi: 'työskentelee; työskentelet', aa: 'tra-BA-lja', ipa: '[tɾaˈbaʎɐ]', sl: 'verbi {trabalhar}' },
    'quer': { fi: 'haluaa; haluat; ({dizer}-sanan kanssa) tarkoittaa; tai siis', aa: 'KEH', ipa: '[kɛh]', sl: 'verbi {querer}' },
    'custa': { fi: 'maksaa', aa: 'KUS-ta', ipa: '[ˈkustɐ]', sl: 'verbi {custar}', huom: 'quanto custa? = paljonko se maksaa?' },
    'cozinhar': { fi: 'laittaa ruokaa', aa: 'ko-zĩ-NJAH', ipa: '[kozĩˈɲah]', sl: 'verbi, perusmuoto' },
    'conhecer': { fi: 'tuntea; tavata (ihminen, paikka)', aa: 'kõ-nje-SEH', ipa: '[kõɲeˈseh]', sl: 'verbi, perusmuoto', huom: 'ei {saber}!' },
    'diz': { fi: 'sanoo; sanotaan', aa: 'DIS', ipa: '[dʒis]', sl: 'verbi {dizer}', huom: 'a gente diz = sanotaan' },
    // kysymyssanat
    'o que': { fi: 'mitä', aa: 'u KI', ipa: '[u ki]', sl: 'kysymyssana', huom: 'puhekielessä lauseen lopussa {quê}' },
    'quê': { fi: 'mitä (lauseen lopussa)', aa: 'KE', ipa: '[ke]', sl: 'kysymyssana' },
    'qual': { fi: 'mikä (valinta, tieto)', aa: 'KUAU', ipa: '[ˈkwaw]', sl: 'kysymyssana' },
    'quanto': { fi: 'kuinka paljon', aa: 'KUÃ-tu', ipa: '[ˈkwɐ̃tu]', sl: 'kysymyssana', huom: 'feminiini {quanta}' },
    'quanta': { fi: 'kuinka paljon (feminiinisanan edellä)', aa: 'KUÃ-ta', ipa: '[ˈkwɐ̃tɐ]', sl: 'kysymyssana', huom: 'maskuliini {quanto}' },
    'vocês': { fi: 'te (monikon sinä)', aa: 'vo-SES', ipa: '[voˈses]', sl: 'persoonapronomini', huom: 'yksikkö {você}' },
    // ammatit
    'ceramista': { fi: 'keraamikko', aa: 'se-ra-MIS-ta', ipa: '[seɾaˈmistɐ]', sl: 'substantiivi, maskuliini/feminiini', huom: 'sama muoto miehelle ja naiselle' },
    'artista': { fi: 'taiteilija', aa: 'ah-TSIS-ta', ipa: '[ahˈtʃistɐ]', sl: 'substantiivi, maskuliini/feminiini' },
    'motorista': { fi: 'kuljettaja', aa: 'mo-to-RIS-ta', ipa: '[motoˈɾistɐ]', sl: 'substantiivi, maskuliini/feminiini', huom: 'auton, bussin, Uberin kuljettaja; sama muoto miehelle ja naiselle' },
    'economista': { fi: 'taloustieteilijä', aa: 'e-ko-no-MIS-ta', ipa: '[ekonoˈmistɐ]', sl: 'substantiivi, maskuliini/feminiini' },
    'estudante': { fi: 'opiskelija', aa: 'es-tu-DÃ-tsi', ipa: '[estuˈdɐ̃tʃi]', sl: 'substantiivi, maskuliini/feminiini' },
    'enfermeiro': { fi: 'sairaanhoitaja (mies)', aa: 'ẽ-feh-MEI-ru', ipa: '[ẽfehˈmejɾu]', sl: 'substantiivi, maskuliini', huom: 'nainen {enfermeira}' },
    'enfermeira': { fi: 'sairaanhoitaja (nainen)', aa: 'ẽ-feh-MEI-ra', ipa: '[ẽfehˈmejɾɐ]', sl: 'substantiivi, feminiini', huom: 'mies {enfermeiro}' },
    'engenheiro': { fi: 'insinööri (mies)', aa: 'ẽ-zhe-NJEI-ru', ipa: '[ẽʒeˈɲejɾu]', sl: 'substantiivi, maskuliini', huom: 'nainen engenheira' },
    'aposentado': { fi: 'eläkeläinen (mies)', aa: 'a-po-zẽ-TA-du', ipa: '[apozẽˈtadu]', sl: 'substantiivi, maskuliini', huom: 'nainen {aposentada}' },
    'aposentada': { fi: 'eläkeläinen (nainen)', aa: 'a-po-zẽ-TA-da', ipa: '[apozẽˈtadɐ]', sl: 'substantiivi, feminiini', huom: 'mies {aposentado}' },
    'médica': { fi: 'lääkäri (nainen)', aa: 'ME-di-ka', ipa: '[ˈmɛdʒikɐ]', sl: 'substantiivi, feminiini', huom: 'mies {médico}' },
    'profissão': { fi: 'ammatti', aa: 'pro-fi-SÃU', ipa: '[pɾofiˈsɐ̃w]', sl: 'substantiivi, feminiini' },
    'relatório': { fi: 'raportti', aa: 'he-la-TO-riu', ipa: '[helaˈtɔɾju]', sl: 'substantiivi, maskuliini' },
    'sofá': { fi: 'sohva', aa: 'so-FA', ipa: '[soˈfa]', sl: 'substantiivi, maskuliini' },
    'euro': { fi: 'euro', aa: 'EU-ru', ipa: '[ˈewɾu]', sl: 'substantiivi, maskuliini' },
    'euros': { fi: 'euroa', aa: 'EU-rus', ipa: '[ˈewɾus]', sl: 'substantiivi, monikko' },
    // luvut
    'cem': { fi: 'sata', aa: 'SẼI', ipa: '[sẽj]', sl: 'lukusana', huom: 'täsmälleen 100' },
    'cento': { fi: 'sata (+ luku)', aa: 'SẼ-tu', ipa: '[ˈsẽtu]', sl: 'lukusana', huom: 'cento e vinte = 120' },
    'vinte': { fi: 'kaksikymmentä', aa: 'VĨ-tsi', ipa: '[ˈvĩtʃi]', sl: 'lukusana' },
    'cinquenta': { fi: 'viisikymmentä', aa: 'sĩ-KUẼ-ta', ipa: '[sĩˈkwẽtɐ]', sl: 'lukusana' },
    'duzentos': { fi: 'kaksisataa', aa: 'du-ZẼ-tus', ipa: '[duˈzẽtus]', sl: 'lukusana', huom: 'feminiini duzentas' },
    'duzentas': { fi: 'kaksisataa (feminiinisanan edellä)', aa: 'du-ZẼ-tas', ipa: '[duˈzẽtɐs]', sl: 'lukusana' },
    'trezentos': { fi: 'kolmesataa', aa: 'tre-ZẼ-tus', ipa: '[tɾeˈzẽtus]', sl: 'lukusana' },
    'quatrocentos': { fi: 'neljäsataa', aa: 'kua-tro-SẼ-tus', ipa: '[kwatɾoˈsẽtus]', sl: 'lukusana' },
    'quinhentos': { fi: 'viisisataa', aa: 'ki-NJẼ-tus', ipa: '[kiˈɲẽtus]', sl: 'lukusana', huom: 'espanjassa quinientos' },
    'seiscentos': { fi: 'kuusisataa', aa: 'sei-SẼ-tus', ipa: '[sejˈsẽtus]', sl: 'lukusana' },
    'setecentos': { fi: 'seitsemänsataa', aa: 'se-te-SẼ-tus', ipa: '[seteˈsẽtus]', sl: 'lukusana' },
    'oitocentos': { fi: 'kahdeksansataa', aa: 'oi-to-SẼ-tus', ipa: '[ojtoˈsẽtus]', sl: 'lukusana' },
    'novecentos': { fi: 'yhdeksänsataa', aa: 'no-ve-SẼ-tus', ipa: '[noveˈsẽtus]', sl: 'lukusana' },
    'mil': { fi: 'tuhat', aa: 'MIU', ipa: '[miw]', sl: 'lukusana' },
    'cento e vinte': { fi: 'satakaksikymmentä', aa: 'SẼ-tu i VĨ-tsi', ipa: '[ˈsẽtu i ˈvĩtʃi]', sl: 'luku' },
    'duzentos e cinquenta': { fi: 'kaksisataaviisikymmentä', aa: 'du-ZẼ-tuz i sĩ-KUẼ-ta', ipa: '[duˈzẽtuz i sĩˈkwẽtɐ]', sl: 'luku' },
    'trezentos e cinquenta': { fi: 'kolmesataaviisikymmentä', aa: 'tre-ZẼ-tuz i sĩ-KUẼ-ta', ipa: '[tɾeˈzẽtuz i sĩˈkwẽtɐ]', sl: 'luku' },
    // geologia ja muut
    'pedras': { fi: 'kivet', aa: 'PE-dras', ipa: '[ˈpɛdɾɐs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö {pedra}' },
    'rocha': { fi: 'kivi, kallio, kivilaji', aa: 'HO-sha', ipa: '[ˈhɔʃɐ]', sl: 'substantiivi, feminiini' },
    'minério': { fi: 'malmi', aa: 'mi-NE-riu', ipa: '[miˈnɛɾju]', sl: 'substantiivi, maskuliini' },
    'mineral': { fi: 'mineraali', aa: 'mi-ne-RAU', ipa: '[mineˈɾaw]', sl: 'substantiivi, maskuliini' },
    'ferro': { fi: 'rauta', aa: 'FE-hu', ipa: '[ˈfɛhu]', sl: 'substantiivi, maskuliini' },
    'mina': { fi: 'kaivos', aa: 'MĨ-na', ipa: '[ˈmĩnɐ]', sl: 'substantiivi, feminiini' },
    'granito': { fi: 'graniitti', aa: 'gra-NI-tu', ipa: '[ɡɾaˈnitu]', sl: 'substantiivi, maskuliini' },
    'gnaisse': { fi: 'gneissi', aa: 'GNAI-si', ipa: '[ˈɡnajsi]', sl: 'substantiivi, maskuliini' },
    'xisto': { fi: 'liuske, kiilleliuske', aa: 'SHIS-tu', ipa: '[ˈʃistu]', sl: 'substantiivi, maskuliini' },
    'itabirito': { fi: 'itabiriitti (rautapitoinen kivilaji)', aa: 'i-ta-bi-RI-tu', ipa: '[itabiˈɾitu]', sl: 'substantiivi, maskuliini' },
    'quadrilátero': { fi: 'nelikulmio, neliö', aa: 'kua-dri-LA-te-ru', ipa: '[kwadɾiˈlateɾu]', sl: 'substantiivi, maskuliini' },
    'ferrífero': { fi: 'rautapitoinen', aa: 'fe-HI-fe-ru', ipa: '[feˈhifeɾu]', sl: 'adjektiivi' },
    'cultura': { fi: 'kulttuuri', aa: 'kuu-TU-ra', ipa: '[kuwˈtuɾɐ]', sl: 'substantiivi, feminiini' },
    'todos os dias': { fi: 'joka päivä', aa: 'TO-duz uz DI-as', ipa: '[ˈtoduz uz ˈdʒiɐs]', sl: 'ilmaus' },
    'todos': { fi: 'kaikki; joka', aa: 'TO-dus', ipa: '[ˈtodus]', sl: 'pronomini, monikko', huom: 'yksikkö {todo}' },
    'os': { fi: 'määräinen artikkeli (maskuliini monikko)', aa: 'us', ipa: '[us]', sl: 'artikkeli', huom: 'yksikkö {o}' },
    'dias': { fi: 'päivät', aa: 'DI-as', ipa: '[ˈdʒiɐs]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {dia}' },
    'do': { fi: '-sta, -stä; jonkun (maskuliinisanan edellä)', aa: 'du', ipa: '[du]', sl: 'prepositio + artikkeli', huom: '{de} + {o}' },
    'vaso': { fi: 'maljakko, kukkaruukku; (vaso sanitário) wc-pönttö', aa: 'VA-zu', ipa: '[ˈvazu]', sl: 'substantiivi, maskuliini', huom: 'ANSA! Espanjan vaso = juomalasi. Portugaliksi juomalasi = {copo}' },
    'copo': { fi: 'juomalasi', aa: 'KO-pu', ipa: '[ˈkɔpu]', sl: 'substantiivi, maskuliini', huom: 'espanjassa vaso; espanjan copo = hiutale' }
  // </SANAT>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kertoa ammattisi ja kysyä toisen ammattia: <span class="pt">O que você faz?</span></li>
  <li>Osaat sanoa, mitä teet juuri nyt (<span class="pt">estar</span> + gerundi), ja verbit <span class="pt">fazer</span>, <span class="pt">ler</span>, <span class="pt">ouvir</span> ja <span class="pt">saber</span>.</li>
  <li>Osaat kysyä <span class="pt">o que</span>, <span class="pt">qual</span> ja <span class="pt">quanto</span> ja sanoa, mitä tarvitset.</li>
  <li>Osaat luvut 100–1000 ja ääntää c:n ja ç:n.</li>
</ul>
<p data-paikka="otaniemi-aalto">Espoo, Otaniemi, RRC:n lounastunti. Jay lukee raporttia, Maia piirtää, ja kumpikin kertoo unelmastaan. Sitten Maian perhe soittaa Belo Horizontesta.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio" data-paikka="otaniemi-aalto">
  <h2>Dialogi: No RRC, na hora do almoço</h2>
  <p class="ohje">Kuuntele dialogi ensin ilman suomennoksia. Jay tekee kaksi espanjan virhettä (<span class="pt">que</span> ja <span class="es-sana" lang="es">sé</span>). Löydätkö ne? Puhu sitten roolileikissä Jayn repliikit ääneen.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Otaniemi, RRC:llä. On lounasaika.">Otaniemi, no RRC. É hora do almoço.</p>
    <figure class="tarinakuva" data-tarinakuva="t07-1" data-alt="Piirros: ruokalassa Maia, työkaveri valkoisessa takissa ja Jay seisovat tyhjät tarjottimet käsissään. Seinällä on kello ja taulu, jossa on kalan kuva. Ikkunan takana näkyy kuusia."></figure>
    <p class="s" data-h="kertoja" data-fi="Jay lukee raporttia. Maia piirtää.">Jay está lendo um relatório. Maia está desenhando.</p>
    <p class="s" data-h="maia" data-fi="Jay, mitä sinä teet?">Jay, o que você está fazendo?</p>
    <p class="s" data-h="jay" data-fi="Luen kenttäraporttia. Entä sinä? Mitä sinä piirrät? (väärin: ”que” ilman ”o”)">Estou lendo o relatório do campo. E você? Que está desenhando?</p>
    <p class="s" data-h="maia" data-fi="”O que”, Jay! Portugaliksi sanotaan ”o que”, ei pelkkä ”que”. Piirrän Kuusamon kiveä.">O que, Jay! Em português a gente diz “o que”, não só “que”. Estou desenhando uma pedra de Kuusamo.</p>
    <p class="s" data-h="jay" data-fi="Kaunista! Osaat piirtää todella hyvin.">Que bonito! Você sabe desenhar muito bem.</p>
    <p class="s" data-h="maia" data-fi="Haaveeni on olla maalari ja keraamikko. Tiedät sen, vai mitä?">Meu sonho é ser pintora e ceramista. Você sabe isso, né?</p>
    <p class="s" data-h="jay" data-fi="Kyllä, minä tiedän! (väärin espanjaksi: ”sé”)">Sim, eu <span class="es-sana" lang="es">sé</span>!</p>
    <p class="s" data-h="maia" data-fi="Sei! Minä tiedän, sinä tiedät. Ei ”sé”. Entä sinä, Jay? Mikä on sinun unelmasi?">Sei! Eu sei, você sabe. Não é “<span class="es-sana" lang="es">sé</span>”. E você, Jay? Qual é o seu sonho?</p>
    <p class="s" data-h="jay" data-fi="Haaveeni on olla sohvalla koko päivän tekemättä töitä.">Meu sonho é ficar no sofá o dia todo, sem trabalhar.</p>
    <p class="s" data-h="maia" data-fi="Mutta siihen tarvitaan rahaa. Paljonko sinulla on rahaa?">Mas para isso você precisa de dinheiro. Quanto dinheiro você tem?</p>
    <p class="s" data-h="jay" data-fi="Minulla on kolmesataa euroa.">Tenho trezentos euros.</p>
    <p class="s" data-h="maia" data-fi="Sohvalla oloon tarvitset tuhat euroa kuukaudessa!">Para ficar no sofá, você precisa de mil euros por mês!</p>
    <p class="s" data-h="jay" data-fi="Tuhat? Voi että! Sitten minun täytyy tehdä töitä.">Mil? Nossa! Então eu preciso trabalhar.</p>
    <p class="s" data-h="maia" data-fi="Juuri niin. Raportti on tälle päivälle, Jay!">Isso mesmo. O relatório é para hoje, Jay!</p>
    <p class="s" data-h="jay" data-fi="Selvä, selvä. Luen ja kuuntelen musiikkia.">Tá, tá. Estou lendo e ouvindo música.</p>
    <p class="s" data-h="kertoja" data-fi="Maia piirtää. Jay uneksii sohvasta.">Maia desenha. Jay sonha com o sofá.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="fazendo, sabe, então, mês, dinheiro, almoço">
      <p>Maia: <span class="pt">Jay, o que você está</span> <span class="aukko" data-oikea="fazendo"></span>?</p>
      <p>Maia: <span class="pt">Sei! Eu sei, você</span> <span class="aukko" data-oikea="sabe"></span>.</p>
      <p>Jay: <span class="pt">Mil? Nossa!</span> <span class="aukko" data-oikea="Então"></span> <span class="pt">eu preciso trabalhar.</span></p>
      <p>Maia: <span class="pt">Para ficar no sofá, você precisa de mil euros por</span> <span class="aukko" data-oikea="mês"></span>!</p>
    </div>
  </div>
</section>

<!-- O2 Fazer, ler, ouvir, saber → T2 -->
<section class="osio" data-paikka="otaniemi-aalto">
  <h2>Fazer, ler, ouvir, saber</h2>
  <p><span class="pt">Fazer</span> (tehdä), <span class="pt">ler</span> (lukea), <span class="pt">ouvir</span> (kuulla, kuunnella) ja <span class="pt">saber</span> (tietää, osata) ovat epäsäännöllisiä lähinnä minä-muodossa: <span class="pt">eu faço</span>, <span class="pt">eu leio</span>, <span class="pt">eu ouço</span>, <span class="pt">eu sei</span>. Muut muodot taipuvat kuten jakson 4 verbit. <span class="pt">Saber</span> + perusmuoto = osata: <span class="pt">sei falar inglês</span>. Tuttu <span class="pt">não sei</span> on tätä verbiä. Jay sanoi espanjaksi <span class="es-sana" lang="es">sé</span>.</p>
  <table class="taivutus">
    <tr><th>verbi</th><th><span class="pt">eu</span></th><th><span class="pt">você, ele, ela, a gente</span></th><th><span class="pt">vocês, eles, elas</span></th></tr>
    <tr><td><span class="pt">fazer</span> (tehdä)</td><td><span class="pt">faço</span></td><td><span class="pt">faz</span></td><td><span class="pt">fazem</span></td></tr>
    <tr><td><span class="pt">ler</span> (lukea)</td><td><span class="pt">leio</span></td><td><span class="pt">lê</span></td><td><span class="pt">leem</span></td></tr>
    <tr><td><span class="pt">ouvir</span> (kuulla)</td><td><span class="pt">ouço</span></td><td><span class="pt">ouve</span></td><td><span class="pt">ouvem</span></td></tr>
    <tr><td><span class="pt">saber</span> (tietää)</td><td><span class="pt">sei</span></td><td><span class="pt">sabe</span></td><td><span class="pt">sabem</span></td></tr>
  </table>
  <p>Me-muodot (<span class="pt">nós</span>): <span class="pt">fazemos</span>, <span class="pt">lemos</span>, <span class="pt">ouvimos</span>, <span class="pt">sabemos</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Minä teen lounaan.">Eu faço o almoço.</li>
    <li class="s" data-fi="Luen raporttia.">Eu leio o relatório.</li>
    <li class="s" data-fi="Jay kuuntelee musiikkia.">O Jay ouve música.</li>
    <li class="s" data-fi="Maia osaa piirtää.">A Maia sabe desenhar.</li>
    <li class="s" data-fi="Tiedätkö, missä vessa on? – En tiedä.">Cê sabe onde fica o banheiro? – Não sei.</li>
  </ul>
  <div class="muista">
    <p><b>Muista:</b> <span class="pt">saber</span> = tiedät asian tai osaat tehdä jotain. Ihmisen tai paikan tunnet verbillä <span class="pt">conhecer</span>.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Fazer, ler, ouvir, saber</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="faço"></span> <span class="pt">pão de queijo em casa.</span> (<span class="pt">fazer</span>)</p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="lê"></span> <span class="pt">o relatório.</span> (<span class="pt">ler</span>)</p>
      <p><span class="pt">Eu não</span> <span class="aukko" data-oikea="sei"></span> <span class="pt">onde a Maia está.</span> (<span class="pt">saber</span>)</p>
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="ouve"></span> <span class="pt">música no trabalho?</span> (<span class="pt">ouvir</span>)</p>
    </div>
  </div>
</section>

<!-- O3 Estar + gerundi; videopuhelu kuunteluaineistona → T3 -->
<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Estar + gerundi: mitä teet juuri nyt?</h2>
  <p>Kun teet jotain juuri nyt, sano <span class="pt">estar</span> + gerundi eli verbin ndo-muoto: -ar → -ando, -er → -endo, -ir → -indo (<span class="pt">falando</span>, <span class="pt">fazendo</span>, <span class="pt">ouvindo</span>). <span class="pt">Estar</span> taipuu, gerundi ei: <span class="pt">tô lendo</span>, <span class="pt">ela tá lendo</span>. <span class="pt">Eu leio</span> = luen (yleensä); <span class="pt">tô lendo</span> = luen juuri nyt. Espanjan ansa: <span class="pt">procurar</span> = etsiä, ei ”pyrkiä, yrittää”.</p>
  <p class="ohje">Kesken lounaan Maian perhe soittaa. Kuuntele ensin ilman suomennoksia: mitä kukin tekee juuri nyt?</p>
  <div class="videopuhelu" data-dialogi="l07-puhelu" data-soittaja="Família da Maia" data-heidan="marta,walker,anderson" data-meidan="jay,maia"
       data-heidan-tausta="belo-horizonte-panoraama" data-meidan-tausta="otaniemi-aalto"
       data-heidan-aika="Belo Horizonte · 7:30" data-meidan-aika="Espoo · 12:30"></div>
  <div class="kpl" id="l07-puhelu" data-nimi="Kuuntele puhelu">
    <p class="s" data-h="marta" data-fi="Hei, tytär! Hei, Jay! Mitä te teette?">Oi, filha! Oi, Jay! O que vocês estão fazendo?</p>
    <p class="s" data-h="maia" data-fi="Hei, äiti! Minä piirrän, ja Jay lukee raporttia.">Oi, mãe! Eu estou desenhando, e o Jay está lendo um relatório.</p>
    <p class="s" data-h="marta" data-fi="Ja minä teen juustoleipää!">E eu estou fazendo pão de queijo!</p>
    <p class="s" data-h="walker" data-fi="Minä soitan huuliharppua.">Eu estou tocando gaita.</p>
    <p class="s" data-h="anderson" data-fi="Ja minä katson Leijonakuningasta!">E eu estou vendo O Rei Leão!</p>
    <p class="s" data-h="maia" data-fi="Kivaa! Entä sinä, Jay? Teetkö töitä?">Que legal! E você, Jay? Você está trabalhando?</p>
    <p class="s" data-h="jay" data-hairio="estoy → estou" data-fi="Teen! Teen paljon töitä! (väärin: espanjaa)">¡<span class="es-sana" lang="es">Estoy trabajando mucho</span>!</p>
    <p class="s" data-h="maia" data-fi="Estou trabalhando, Jay! Ei estoy. Ja sinä uneksit sohvasta.">Estou trabalhando, Jay! Não <span class="es-sana" lang="es">estoy</span>. E você está sonhando com o sofá.</p>
    <p class="s" data-h="walker" data-fi="Hyvä, Jay! Minäkin uneksin sohvasta.">Muito bem, Jay! Eu também estou sonhando com o sofá.</p>
    <p class="s" data-h="jay" data-fi="Entä te, herra Walker? Mitä te teette työksenne?">E o senhor, seu Walker? O que o senhor faz?</p>
    <p class="s" data-h="walker" data-fi="Olen eläkkeellä oleva professori, tottakai! Sohva on minun työni.">Sou professor aposentado, uai! O sofá é o meu trabalho.</p>
    <p class="s" data-h="marta" data-fi="Walker! Sinähän soitat huuliharppua (et ole sohvalla töissä). Hei hei, lapset!">Walker! Você está tocando gaita. Tchau, crianças!</p>
  </div>
  <ul class="esim">
    <li class="s" data-fi="Etsin vessaa.">Tô procurando o banheiro.</li>
    <li class="s" data-fi="Jay etsii kännykkäänsä.">O Jay está procurando o celular.</li>
    <li class="s" data-fi="Maia odottaa Jayta.">A Maia está esperando o Jay.</li>
    <li class="s" data-fi="Opettelen portugalia.">Tô aprendendo português.</li>
    <li class="s" data-fi="Me kuuntelemme musiikkia.">A gente está ouvindo música.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Mitä teet juuri nyt?</h3>
    <p class="ohje">Kirjoita verbi gerundina. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Desculpa, tô</span> <span class="aukko" data-oikea="procurando"></span> <span class="pt">o metrô.</span> (<span class="pt">procurar</span>)</p>
      <p><span class="pt">O Jay está</span> <span class="aukko" data-oikea="esperando"></span> <span class="pt">a Maia.</span> (<span class="pt">esperar</span>)</p>
      <p><span class="pt">O Jay está</span> <span class="aukko" data-oikea="aprendendo"></span> <span class="pt">português com a Maia.</span> (<span class="pt">aprender</span>)</p>
      <p><span class="pt">A Marta está</span> <span class="aukko" data-oikea="fazendo"></span> <span class="pt">pão de queijo.</span> (<span class="pt">fazer</span>)</p>
      <p><span class="pt">Maia, o que você está</span> <span class="aukko" data-oikea="lendo"></span>? (<span class="pt">ler</span>)</p>
    </div>
  </div>
</section>

<!-- O4 Kysymyssanat o que, que, qual, quanto → T4 -->
<section class="osio" data-paikka="otaniemi-aalto">
  <h2>Kysymyssanat: o que, que, qual, quanto</h2>
  <p><span class="pt">O que</span> = mitä? Se tulee verbin edelle. Jay sanoi espanjan tapaan pelkän <span class="pt">que</span> (<span class="es-sana" lang="es">qué</span>), mutta portugaliksi kysytään <span class="pt">o que</span>. Puheessa kysymys voi loppua sanaan <span class="pt">o quê</span>. <span class="pt">Que</span> + sana = mikä, millainen, ja huudahduksena <span class="pt">Que bonito!</span> <span class="pt">Qual</span> = mikä (tieto) tai kumpi (valinta: <span class="pt">café ou cerveja?</span>). <span class="pt">Quanto</span> = kuinka paljon. Muistisääntö: <span class="pt">que</span> tulee suoraan substantiivin eteen (<span class="pt">que dia</span>), <span class="pt">qual</span> verbin <span class="pt">é</span> eteen (<span class="pt">qual é</span>).</p>
  <ul class="esim">
    <li class="s" data-fi="Mitä luet?">O que você está lendo?</li>
    <li class="s" data-fi="Mitä sinä teet? (puhetta)">Você está fazendo o quê?</li>
    <li class="s" data-fi="Mikä päivä tänään on?">Que dia é hoje?</li>
    <li class="s" data-fi="Mikä sinun nimesi on?">Qual é o seu nome?</li>
    <li class="s" data-fi="Paljonko lounas maksaa?">Quanto é o almoço?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Kysymyssanat</h3>
    <p class="ohje">Kirjoita kysymyssana.</p>
    <div class="aukot">
      <p><span class="aukko" data-oikea="O que"></span> <span class="pt">a Marta está fazendo? – Pão de queijo!</span></p>
      <p><span class="aukko" data-oikea="Qual"></span> <span class="pt">é o seu sonho?</span></p>
      <p><span class="aukko" data-oikea="Quanto"></span> <span class="pt">custa o celular?</span></p>
      <p>(Huudahdat: kuinka kaunista!) <span class="aukko" data-oikea="Que"></span> <span class="pt">bonito!</span></p>
    </div>
  </div>
</section>

<!-- O5 Ammatit ja työ → T5 -->
<section class="osio" data-paikka="otaniemi-aalto">
  <h2>Ammatit ja työ</h2>
  <p>Ammattia kysytään <span class="pt">O que você faz?</span> (mitä teet työksesi?). Vastauksessa ei ole artikkelia. Naisen muoto: -o → -a (<span class="pt">médico, médica</span>; <span class="pt">aposentado, aposentada</span>), -or + a (<span class="pt">professor, professora</span>); -ista on sama molemmille (<span class="pt">motorista</span>). <span class="pt">Aposentado</span> = eläkkeellä (espanjan <span class="es-sana" lang="es">jubilado</span>). <span class="pt">Trabalhar</span> = tehdä työtä (säännöllinen -ar-verbi).</p>
  <ul class="esim">
    <li class="s" data-fi="Mitä teet työksesi? – Olen opettaja.">O que você faz? – Sou professora.</li>
    <li class="s" data-fi="Walker on eläkkeellä oleva professori.">O Walker é professor aposentado.</li>
    <li class="s" data-fi="Marta on eläkkeellä.">A Marta é aposentada.</li>
    <li class="s" data-fi="Mateus on kuljettaja.">O Mateus é motorista.</li>
    <li class="s" data-fi="Onko Maia lääkäri? – Ei, hän on geologi.">A Maia é médica? – Não, ela é geóloga.</li>
    <li class="s" data-fi="Missä työskentelet? – RRC:llä.">Onde você trabalha? – Trabalho no RRC.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="O que a Marta faz?|A Marta faz o quê?|O que a dona Marta faz?|A dona Marta faz o quê?|O que ela faz?|Ela faz o quê?"><p class="fi">Mitä Marta tekee työkseen?</p><p class="s" data-fi="Mitä Marta tekee työkseen?">O que a Marta faz?</p></div>
    <div class="kaanna" data-oikea="O meu pai é professor aposentado.|Meu pai é professor aposentado.|O meu pai é um professor aposentado.|Meu pai é um professor aposentado."><p class="fi">Isäni on eläkkeellä oleva opettaja.</p><p class="s" data-fi="Isäni on eläkkeellä oleva opettaja.">O meu pai é professor aposentado.</p></div>
    <div class="kaanna" data-oikea="O Anderson não é motorista.|O Anderson não é um motorista.|Ele não é motorista.|Ele não é um motorista.|Não é motorista.|Não é um motorista."><p class="fi">Anderson ei ole kuljettaja.</p><p class="s" data-fi="Anderson ei ole kuljettaja.">O Anderson não é motorista.</p></div>
  </div>
</section>

<!-- O6 Tarvitsen: precisar de, então, almoço, comida → T6 -->
<section class="osio" data-paikka="otaniemi-aalto">
  <h2>Tarvitsen: precisar de, então, almoço ja comida</h2>
  <p><span class="pt">Precisar de</span> + asia = tarvita jotakin. <span class="pt">Precisar</span> + perusmuoto ilman sanaa <span class="pt">de</span> = täytyä: <span class="pt">Preciso trabalhar</span>, kuten Jay dialogissa. <span class="pt">Então</span> = no niin, sitten. <span class="pt">Almoço</span> = lounas, Brasiliassa päivän pääateria. <span class="pt">Comida</span> = ruoka (vrt. <span class="pt">comer</span>). <span class="pt">Mês</span> = kuukausi: <span class="pt">mil euros por mês</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Tarvitsen lääkärin!">Preciso de um médico!</li>
    <li class="s" data-fi="Selvä sitten! Nähdään huomenna.">Então tá! Até amanhã.</li>
    <li class="s" data-fi="RRC:n lounas on hyvää.">O almoço do RRC é gostoso.</li>
    <li class="s" data-fi="Minasin ruoka on tosi hyvää! (Minas)">A comida mineira é gostosa demais da conta!</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t07-2" data-alt="Piirros: ruokalassa Jay hymyilee. Hänen tarjottimellaan on keittokulho ja pino leipäviipaleita. Maialla on kalaa ja perunoita, ja työkaveri nauraa heidän takanaan."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Tarvita, lounas ja ruoka</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="almoço, precisa, preciso, comida, médico, sede">
      <p><span class="pt">Vamos comer? É hora do</span> <span class="aukko" data-oikea="almoço"></span>.</p>
      <p><span class="pt">A Marta</span> <span class="aukko" data-oikea="precisa"></span> <span class="pt">de um café.</span></p>
      <p><span class="pt">Hoje a Maia faz a</span> <span class="aukko" data-oikea="comida"></span>.</p>
      <p><span class="pt">Amanhã eu</span> <span class="aukko" data-oikea="preciso"></span> <span class="pt">trabalhar.</span></p>
    </div>
  </div>
</section>

<!-- O7 Luvut 100–1000 (lohko, ei lasketa) → T7 -->
<section class="osio">
  <h2>Luvut 100–1000</h2>
  <p>Täsmälleen sata on <span class="pt">cem</span>, mutta 101–199 on <span class="pt">cento e …</span>: <span class="pt">cento e vinte</span>. Sadat: <span class="pt">duzentos</span>, <span class="pt">trezentos</span>, <span class="pt">quatrocentos</span>, <span class="pt">quinhentos</span> (ei ”cincocentos”), <span class="pt">seiscentos</span>, <span class="pt">setecentos</span>, <span class="pt">oitocentos</span>, <span class="pt">novecentos</span>. Tuhat on <span class="pt">mil</span>. Sadat ja kymmenet liitetään sanalla <span class="pt">e</span>: <span class="pt">trezentos e cinquenta</span>. Sadat taipuvat: <span class="pt">duzentos euros</span>, mutta <span class="pt">duzentas pedras</span>.</p>
  <table class="taivutus">
    <tr><td>100</td><td><span class="pt">cem</span></td><td>600</td><td><span class="pt">seiscentos</span></td></tr>
    <tr><td>200</td><td><span class="pt">duzentos</span></td><td>700</td><td><span class="pt">setecentos</span></td></tr>
    <tr><td>300</td><td><span class="pt">trezentos</span></td><td>800</td><td><span class="pt">oitocentos</span></td></tr>
    <tr><td>400</td><td><span class="pt">quatrocentos</span></td><td>900</td><td><span class="pt">novecentos</span></td></tr>
    <tr><td>500</td><td><span class="pt">quinhentos</span></td><td>1000</td><td><span class="pt">mil</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="sata (täsmälleen)">cem</li>
    <li class="s" data-fi="satakaksikymmentä">cento e vinte</li>
    <li class="s" data-fi="kaksisataaviisikymmentä">duzentos e cinquenta</li>
    <li class="s" data-fi="kolmesataa euroa">trezentos euros</li>
    <li class="s" data-fi="tuhat euroa">mil euros</li>
    <li class="s" data-fi="viisisataa realia">quinhentos reais</li>
  </ul>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>7. Kuuntele ja kirjoita luku sanoin</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita luku sanoin. Vihje: c ennen e:tä on s, joten s-äänne kirjoitetaan c:llä sanoissa <span class="pt">cento</span> ja <span class="pt">setecentos</span>.</p>
    <div class="sanelu" data-puhu="setecentos e vinte"></div>
    <div class="sanelu" data-puhu="cento e cinquenta"></div>
    <p class="ohje">Kirjoita hinta sanoin.</p>
    <div class="aukot">
      <p>450 € → <span class="aukko" data-oikea="quatrocentos e cinquenta|quatrocentos e cinquenta euros"></span></p>
    </div>
  </div>
</section>

<!-- O8 Oikea asiakirja (G8): Jayn lautasliina → T8 -->
<section class="osio" data-paikka="otaniemi-aalto">
  <h2>Lue Jayn lautasliina</h2>
  <p>Lounaan jälkeen Jay laskee lautasliinalle, paljonko sohvaelämä maksaa kuukaudessa. Maia kirjoittaa alle oman kommenttinsa. Napauta sanaa, niin näet merkityksen.</p>
  <div class="dokumentti ficha" lang="pt-BR">
    <div class="ficha-yla"><span class="ficha-otsikko"><span class="pt">O sonho do Jay: a vida no sofá (por mês)</span></span></div>
    <dl>
      <dt><span class="pt">Comida</span></dt><dd>400 €</dd>
      <dt><span class="pt">Cerveja</span></dt><dd>300 €</dd>
      <dt><span class="pt">Café e pão de queijo</span></dt><dd>150 €</dd>
      <dt><span class="pt">Música</span></dt><dd>100 €</dd>
      <dt><span class="pt">Celular</span></dt><dd>50 €</dd>
      <dt><span class="pt">Total por mês</span></dt><dd>1000 € (<span class="pt">mil!</span>)</dd>
      <dt><span class="pt">Sofá novo (só uma vez)</span></dt><dd>900 €</dd>
    </dl>
    <p class="ficha-huom"><span class="pt">Jay, você tem 300 €. Então você precisa trabalhar! – Maia</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Vastaa lautasliinan perusteella</h3>
    <p class="ohje">Vastaa portugaliksi. Luvun saa kirjoittaa sanoin tai numeroin.</p>
    <div class="aukot">
      <p><span class="pt">Quanto é a comida por mês?</span> <span class="aukko" data-oikea="quatrocentos|quatrocentos euros|400 euros|400|400 €|São quatrocentos euros.|É quatrocentos euros.|Custa quatrocentos euros.|A comida é quatrocentos euros.|A comida custa quatrocentos euros.|Quatrocentos euros por mês.|São quatrocentos euros por mês.|É quatrocentos euros por mês.|Custa quatrocentos euros por mês.|A comida é quatrocentos euros por mês.|A comida custa quatrocentos euros por mês.|São 400 euros.|É 400 euros.|Custa 400 euros.|A comida é 400 euros.|A comida custa 400 euros.|400 euros por mês.|São 400 euros por mês.|É 400 euros por mês.|Custa 400 euros por mês.|A comida é 400 euros por mês.|A comida custa 400 euros por mês."></span></p>
      <p><span class="pt">Quanto custa o sofá novo?</span> <span class="aukko" data-oikea="novecentos|novecentos euros|900 euros|900|900 €|Custa novecentos euros.|São novecentos euros.|É novecentos euros.|O sofá custa novecentos euros.|O sofá novo custa novecentos euros.|O sofá é novecentos euros.|O sofá novo é novecentos euros.|Custa 900 euros.|São 900 euros.|É 900 euros.|O sofá custa 900 euros.|O sofá novo custa 900 euros.|O sofá é 900 euros.|O sofá novo é 900 euros."></span></p>
      <p><span class="pt">O Jay tem trezentos euros. O que ele precisa fazer?</span> <span class="aukko" data-oikea="Ele precisa trabalhar.|Precisa trabalhar.|O Jay precisa trabalhar.|Trabalhar.|Ele precisa trabalhar muito.|Precisa trabalhar muito.|O Jay precisa trabalhar muito.|Trabalhar muito.|Então ele precisa trabalhar.|Então o Jay precisa trabalhar."></span></p>
    </div>
  </div>
</section>

<!-- O9 Ääntäminen: c ja ç → T9 -->
<section class="osio">
  <h2>Ääntäminen: c ja ç</h2>
  <p>C ennen a:ta, o:ta ja u:ta on k. C ennen e:tä ja i:tä on s. Ç (”cê cedilha”) on aina s, ja se kirjoitetaan vain a:n, o:n ja u:n edelle. Espanjan th-äännettä ei ole.</p>
  <ul class="esim">
    <li class="s" data-fi="c ennen a, o, u = k">comida, como, médico</li>
    <li class="s" data-fi="c ennen e, i = s">cem, preciso, você</li>
    <li class="s" data-fi="ç = s">faço, ouço, almoço</li>
  </ul>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>9. Sanelu: c ja ç</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="O que você faz? – Eu faço a comida."></div>
    <div class="sanelu" data-puhu="Eu ouço a Maia no almoço."></div>
  </div>
</section>

<!-- O10 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen. Mallit ovat Jayn vastauksia.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que você faz?</span></summary>
      <p class="s" data-fi="Olen geologi. Työskentelen RRC:llä.">Eu sou geólogo. Eu trabalho no RRC.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que você está fazendo agora?</span></summary>
      <p class="s" data-fi="Opiskelen portugalia.">Eu estou estudando português.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você sabe falar inglês?</span></summary>
      <p class="s" data-fi="Osaan kyllä. Ja puhun vähän portugalia.">Sei, sim. E falo um pouco de português.</p>
    </details>
  </div>
</section>

<section class="osio" data-ei-sivulle data-paikka="otaniemi-aalto">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l07">
      <li>Osaan kertoa ammattini ja kysyä toisen ammattia.</li>
      <li>Osaan sanoa, mitä teen juuri nyt.</li>
      <li>Osaan kysyä <span class="pt">o que</span>, <span class="pt">qual</span> ja <span class="pt">quanto</span>.</li>
      <li>Osaan sanoa luvut 100–1000.</li>
    </ul>
  </div>

  <div class="kotitehtava" data-id="l07">
    <h3>Kotitehtävä</h3>
    <p>Keksi ensin, mitä nämä ihmiset tekevät juuri nyt, ja kirjoita se lomakkeelle (se tallentuu tähän selaimeen). Kirjoita sitten 5–6 lausetta työstäsi ja unelmastasi: ammattisi, mitä teet juuri nyt (<span class="pt">estar</span> + gerundi), mitä osaat (<span class="pt">saber</span>) ja mitä tarvitset (<span class="pt">preciso de</span>). Käytä ainakin yhtä lukua. Sano teksti sitten ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l07-nyt" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">O que eles estão fazendo agora?</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Eu</span> <input name="eu" placeholder="Eu estou estudando português."></label>
        <label><span class="pt">A minha família</span> <input name="familia" placeholder="A minha família está…"></label>
        <label><span class="pt">O meu amigo</span> <input name="amigo"></label>
        <label><span class="pt">O Jay</span> <input name="jay" placeholder="O Jay está sonhando…"></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Olen geologi ja työskentelen RRC:llä.">Eu sou geólogo e trabalho no RRC.</p>
      <p class="s" data-fi="Nyt luen raporttia ja kuuntelen musiikkia.">Agora estou lendo um relatório e ouvindo música.</p>
      <p class="s" data-fi="Osaan puhua suomea, englantia ja vähän portugalia.">Eu sei falar finlandês, inglês e um pouco de português.</p>
      <p class="s" data-fi="Unelmani on olla sohvalla koko päivän.">Meu sonho é ficar no sofá o dia todo.</p>
      <p class="s" data-fi="Siihen tarvitsen tuhat euroa kuukaudessa.">Para isso, preciso de mil euros por mês.</p>
      <p class="s" data-fi="Siksi minun täytyy tehdä töitä!">Então eu preciso trabalhar!</p>
    </details>
  </div>
</section>
`,

  /* Treino (#l07-treino, G7): 34 kohdetta jakson sanoista (fazer/ler/ouvir/saber 5, gerundi muilla verbeillä 5,
     ammatit 6, kysymyssanat 5, käännös 7, ruoka/kuukausi/lounas 3, kuuntelu 3) + kertaus 6 (l06 3, l04 2, l00 1:
     ”7 taaksepäin”) = 40. Kaikki kirjoitetaan. Tottakain arvio: sivun lauseiden toistot vaihdettu, R5 vaihdettu, mês saa
     keskiraskaan kohteen (sanelu). Oppija-lukija 14.12.: Treino 2 ei toista teht. 3:n verbejä (procurar, esperar ja
     aprender käännöksinä), kertaus 6 kohdetta, vaso/copo-ansa pois. Lopussa luettavaksi gerunditaulukko,
     espanjavertailut, teemasanasto ja kulttuuri (ylivuotojärjestyksen askel 0). */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 6, 4 ja 0 sanoja; sivun lopussa on luettavaksi gerunditaulukko, ammattisanasto ja kulttuuri.</p>

<section class="osio">
  <h2>Jakso 7: verbit, gerundi, ammatit ja kysymykset</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Fazer, ler, ouvir, saber</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="leio"></span> <span class="pt">muito.</span> (<span class="pt">ler</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="ouço"></span> <span class="pt">música no metrô.</span> (<span class="pt">ouvir</span>)</p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="sabem"></span> <span class="pt">onde fica o RRC?</span> (<span class="pt">saber</span>)</p>
      <p><span class="pt">O que a Maia</span> <span class="aukko" data-oikea="faz"></span><span class="pt">? – Ela é geóloga.</span> (<span class="pt">fazer</span>)</p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="lemos"></span> <span class="pt">português em casa.</span> (<span class="pt">ler</span>)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Gerundi tutuilla verbeillä</h3>
    <p class="ohje">Kirjoita verbi gerundina. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">O Jay está</span> <span class="aukko" data-oikea="falando"></span> <span class="pt">com a Marta.</span> (<span class="pt">falar</span>)</p>
      <p><span class="pt">O Anderson está</span> <span class="aukko" data-oikea="comendo"></span> <span class="pt">pão de queijo.</span> (<span class="pt">comer</span>)</p>
      <p><span class="pt">Tô</span> <span class="aukko" data-oikea="bebendo"></span> <span class="pt">uma água.</span> (<span class="pt">beber</span>)</p>
      <p><span class="pt">A Maia está</span> <span class="aukko" data-oikea="pagando"></span> <span class="pt">a conta.</span> (<span class="pt">pagar</span>)</p>
      <p><span class="pt">Nós estamos</span> <span class="aukko" data-oikea="trabalhando"></span> <span class="pt">no RRC.</span> (<span class="pt">trabalhar</span>)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Ammatit</h3>
    <p class="ohje">Kirjoita sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="motorista, professora, professor, médico, médica, aposentada, almoço, comida">
      <p><span class="pt">O Mateus trabalha no carro dele. Ele é</span> <span class="aukko" data-oikea="motorista"></span>.</p>
      <p><span class="pt">A Maia é</span> <span class="aukko" data-oikea="professora"></span> <span class="pt">de português do Jay.</span> (opettaja)</p>
      <p>(Anderson on kipeä.) <span class="pt">O Anderson precisa de um</span> <span class="aukko" data-oikea="médico"></span>!</p>
      <p><span class="pt">A Marta não trabalha. Ela é</span> <span class="aukko" data-oikea="aposentada"></span>.</p>
      <p><span class="pt">O Murilo é</span> <span class="aukko" data-oikea="professor"></span> <span class="pt">numa escola.</span> (opettaja)</p>
      <p><span class="pt">A minha mãe é</span> <span class="aukko" data-oikea="médica"></span>. (lääkäri)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Kysymyssanat</h3>
    <p class="ohje">Kirjoita kysymyssana. Suluissa on vihje.</p>
    <div class="aukot">
      <p><span class="aukko" data-oikea="Qual"></span> <span class="pt">é o seu número?</span> (mikä)</p>
      <p><span class="aukko" data-oikea="Qual|O que"></span> <span class="pt">você quer, café ou cerveja?</span> (kumpi)</p>
      <p><span class="aukko" data-oikea="O que"></span> <span class="pt">a Maia está desenhando?</span> (mitä)</p>
      <p><span class="aukko" data-oikea="Quanto"></span> <span class="pt">é a cerveja aqui?</span> (paljonko)</p>
      <p><span class="pt">Cê tá lendo o</span> <span class="aukko" data-oikea="quê"></span>? (mitä, lauseen lopussa)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="O que você faz?|O que cê faz?|O que ocê faz?|O que faz?|Você faz o quê?|Cê faz o quê?|Faz o quê?|E você, o que você faz?|E você, o que cê faz?|E você, o que faz?|E cê, o que cê faz?|E cê, o que você faz?|E cê, o que faz?|E você, Anderson, o que você faz?|E você, Anderson, o que cê faz?|E você, Anderson, o que faz?|E cê, Anderson, o que cê faz?|E cê, Anderson, o que faz?|E você, Anderson, faz o quê?|O que o senhor faz?|O senhor faz o quê?|E o senhor, o que faz?"><p class="fi">Kysy Andersonilta, mitä hän tekee työkseen.</p><p class="s" data-fi="Anderson, mitä teet työksesi?">Anderson, o que você faz?</p></div>
    <div class="kaanna" data-oikea="Eu preciso de dinheiro.|Preciso de dinheiro.|Eu tô precisando de dinheiro.|Tô precisando de dinheiro.|Eu estou precisando de dinheiro.|Estou precisando de dinheiro."><p class="fi">Tarvitsen rahaa.</p><p class="s" data-fi="Tarvitsen rahaa.">Eu preciso de dinheiro.</p></div>
    <div class="kaanna" data-oikea="O Jay está procurando o cartão.|O Jay tá procurando o cartão.|Ele está procurando o cartão.|Ele tá procurando o cartão.|O Jay está procurando o cartão dele.|O Jay tá procurando o cartão dele.|Ele está procurando o cartão dele.|Ele tá procurando o cartão dele."><p class="fi">Jay etsii korttiaan (juuri nyt).</p><p class="s" data-fi="Jay etsii korttiaan.">O Jay está procurando o cartão.</p></div>
    <div class="kaanna" data-oikea="A gente está esperando o motorista.|A gente tá esperando o motorista.|Nós estamos esperando o motorista.|Estamos esperando o motorista."><p class="fi">Odotamme kuljettajaa (juuri nyt).</p><p class="s" data-fi="Odotamme kuljettajaa.">A gente está esperando o motorista.</p></div>
    <div class="kaanna" data-oikea="A gente está aprendendo português.|A gente tá aprendendo português.|Nós estamos aprendendo português.|Estamos aprendendo português."><p class="fi">Opettelemme portugalia (juuri nyt).</p><p class="s" data-fi="Opettelemme portugalia.">A gente está aprendendo português.</p></div>
    <div class="kaanna" data-oikea="Você sabe onde fica a farmácia?|Você sabe onde fica uma farmácia?|Você sabe onde é a farmácia?|Você sabe onde é uma farmácia?|Você sabe onde está a farmácia?|Você sabe onde está uma farmácia?|Você sabe onde tá a farmácia?|Você sabe onde tá uma farmácia?|Cê sabe onde fica a farmácia?|Cê sabe onde fica uma farmácia?|Cê sabe onde é a farmácia?|Cê sabe onde é uma farmácia?|Cê sabe onde está a farmácia?|Cê sabe onde está uma farmácia?|Cê sabe onde tá a farmácia?|Cê sabe onde tá uma farmácia?|Ocê sabe onde fica a farmácia?|Ocê sabe onde fica uma farmácia?|Ocê sabe onde é a farmácia?|Ocê sabe onde é uma farmácia?|Ocê sabe onde está a farmácia?|Ocê sabe onde está uma farmácia?|Ocê sabe onde tá a farmácia?|Ocê sabe onde tá uma farmácia?|Sabe onde fica a farmácia?|Sabe onde fica uma farmácia?|Sabe onde é a farmácia?|Sabe onde é uma farmácia?|Sabe onde está a farmácia?|Sabe onde está uma farmácia?|Sabe onde tá a farmácia?|Sabe onde tá uma farmácia?|Você sabe onde tem uma farmácia?|Cê sabe onde tem uma farmácia?|Ocê sabe onde tem uma farmácia?|Sabe onde tem uma farmácia?"><p class="fi">Tiedätkö, missä apteekki on?</p><p class="s" data-fi="Tiedätkö, missä apteekki on?">Você sabe onde fica a farmácia?</p></div>
    <div class="kaanna" data-oikea="Então tá! Até amanhã!|Então, até amanhã!|Então tá bão! Até amanhã!|Então tudo bem! Até amanhã!|Então tá bom! Até amanhã!|Tá bom, então. Até amanhã!|Tá bão, então. Até amanhã!|Tá bom! Até amanhã, então.|Tudo bem, então. Até amanhã!"><p class="fi">Selvä sitten! Nähdään huomenna.</p><p class="s" data-fi="Selvä sitten! Nähdään huomenna.">Então tá! Até amanhã!</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Ruoka, kuukausi ja lounas</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p><span class="pt">A</span> <span class="aukko" data-oikea="comida"></span> <span class="pt">da Marta é gostosa demais da conta!</span> (ruoka)</p>
      <p><span class="pt">Um</span> <span class="aukko" data-oikea="mês"></span> <span class="pt">tem trinta dias.</span> (kuukausi)</p>
      <p>(Kello on 12.) <span class="pt">Maia, vamos pro</span> <span class="aukko" data-oikea="almoço"></span>? (lounas)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>7. Kuuntele ja kirjoita</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause. Luvut kirjoitetaan sanoin.</p>
    <div class="sanelu" data-puhu="Seiscentos reais por mês."></div>
    <div class="sanelu" data-puhu="Você faz o quê? – Sou motorista."></div>
    <p class="ohje">Kirjoita hinta sanoin.</p>
    <div class="aukot">
      <p>R$ 250 → <span class="aukko" data-oikea="duzentos e cinquenta reais|duzentos e cinquenta"></span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 6, 4 ja 0</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>8. Kertaa</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus. Suluissa on vihje.</p>
    <div class="aukot">
      <p><span class="pt">Tô com</span> <span class="aukko" data-oikea="sede"></span><span class="pt">. Tem água?</span> (jano)</p>
      <p><span class="pt">Como se</span> <span class="aukko" data-oikea="diz"></span> <span class="pt">isso em português?</span> (sanotaan)</p>
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="conhece"></span> <span class="pt">a família da Maia?</span> (tuntea)</p>
      <p><span class="pt">Moço, a</span> <span class="aukko" data-oikea="conta"></span><span class="pt">, por favor.</span> (lasku)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="pago"></span> <span class="pt">com cartão.</span> (<span class="pt">pagar</span>)</p>
      <p>Maia kiittää äitiään: <span class="aukko" data-oikea="Obrigada"></span><span class="pt">, mãe!</span> (kiitos)</p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Luettavaksi: gerundi ja espanja</h2>
  <table class="taivutus">
    <tr><th>perusmuoto</th><th>pääte</th><th>gerundi</th></tr>
    <tr><td><span class="pt">falar, trabalhar, procurar</span></td><td>-ar → -ando</td><td><span class="pt">falando, trabalhando, procurando</span></td></tr>
    <tr><td><span class="pt">fazer, ler, aprender</span></td><td>-er → -endo</td><td><span class="pt">fazendo, lendo, aprendendo</span></td></tr>
    <tr><td><span class="pt">ouvir</span></td><td>-ir → -indo</td><td><span class="pt">ouvindo</span></td></tr>
  </table>
  <div class="huomio">
    <p><b>Espanjasta:</b> minä-muodot poikkeavat: <span class="es-sana" lang="es">yo sé</span> → <span class="pt">eu sei</span>, <span class="es-sana" lang="es">yo hago</span> → <span class="pt">eu faço</span>. Kestomuoto on sama rakenne: <span class="es-sana" lang="es">estoy leyendo</span> → <span class="pt">estou lendo</span>. 500 on <span class="pt">quinhentos</span> (<span class="es-sana" lang="es">quinientos</span>). C ennen e:tä ja i:tä on aina s, ei th-äännettä.</p>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: ammatit</h2>
  <div class="teema" data-otsikko="Ammatit (naisen muoto -a)" data-sanat="geólogo,engenheiro,enfermeiro,pintor"></div>
  <p>Sama muoto miehelle ja naiselle (m./f.): <span class="pt">economista</span>, <span class="pt">estudante</span>, <span class="pt">artista</span>, <span class="pt">ceramista</span>.</p>
</section>

<aside class="kulttuuri" data-paikka="quadrilatero-ferrifero">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Geologia: Suomi ja Minas Gerais</h3>
  <figure class="kuva" data-kuva="quadrilatero-ferrifero"></figure>
  <p>Suomen kallioperä kuuluu Fennoskandian kilpeen, joka on yksi Euroopan vanhimmista kallioalueista. Vanhimmat Suomesta löydetyt kivet ovat yli kolme miljardia vuotta vanhoja, ja maa kohoaa yhä viimeisen jääkauden jäljiltä. Kallioperästä on löydetty muun muassa kultaa, nikkeliä ja kromia. Kivien tutkimuskeskus (Rocks Research Center, RRC) tutkii näitä aarteita Espoossa.</p>
  <p>Minas Gerais tarkoittaa ”yleiset kaivokset”: nimi tulee kultaryntäyksestä, joka alkoi alueella 1600-luvun lopulla. Belo Horizonte on Rautaneliön (<span class="pt">Quadrilátero Ferrífero</span>) pohjoisreunalla. Rautaneliö on yksi Brasilian tärkeimmistä rautamalmialueista, ja sen tyypillinen kivilaji <span class="pt">itabirito</span> on rautapitoinen. Portugaliksi kivi on <span class="pt">pedra</span> tai <span class="pt">rocha</span>, ja malmi on <span class="pt">minério</span>.</p>
</aside>
`
});
