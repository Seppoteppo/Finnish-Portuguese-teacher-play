/* Jakso 16: Korttelijuhlat ja Walkerin huuliharppu. Oma materiaali, ei kirjan tekstiä.
   Kielioppi: pretérito perfeito (säännölliset verbit, kirjoitusmuutokset -cei, -guei, -quei), comigo. Ääntäminen: tavun lopun l.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l16, ”Tottakain arvio l16” ja liite; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l16): opetuslohkot O1–O9, kunkin perässä tehtävä (kaikki kirjoitettavia), Treino-sivu
   kentässä treino. Dialogien 36 äänitettyä repliikkiä ja vastaajan 5 viestiä ennallaan; kaksi uutta repliikkiä (Marta
   dialogissa 1, kertoja O7:ssä). Tottakain arvion mukaan botecolohko (O6) ennen comigo-lohkoa (O5), jotta T5:n boteco on
   opetettu; T5.3:ssa vihje (mennyt aika); há-vihje kehotteessa (tarkistimessa ei ole vastauskohtaista vihjettä).
   Botecon minikohtauksen asiakas ja tarjoilija ovat pieniä rooleja (mies7, nainen5); boteco on yleinen, ei tarinan paikka.
   tocar ja gaita ovat kuplia, eivät opetettuja sanoja. */
Kurssi.lisaa({
  id: 'l16',
  lyhyt: '16',
  jakso: 'Jakso 16',
  otsikko: 'Mitä tapahtui? Perfekti',
  lahde: 'Aihe: juhla, boteco ja puhelin · Kielioppi: perfekti (säännölliset verbit), comigo · Ääntäminen: tavun lopun l',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'geologi, Jayn opettaja' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, juhlissa liian innostunut' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti, tarjoilee kaikille' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä, soittaa huuliharppua' },
    marina: { nimi: 'Marina', tyyppi: 'nainen', vaihto: 2, kuvaus: 'Maian ystävä, sairaanhoitaja' },
    mirela: { nimi: 'Mirela', tyyppi: 'nainen', vaihto: 3, kuvaus: 'Maian ystävä, ravintoloitsija' },
    mateus: { nimi: 'Mateus', tyyppi: 'mies', vaihto: 3, kuvaus: 'Maian ystävä, sambarumpali' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli, jakaa naapuruston postin' },
    asiakas: { nimi: 'Asiakas', tyyppi: 'mies', vaihto: 7, kuvaus: 'asiakas botecossa (pieni rooli)' },
    tarjoilija: { nimi: 'Tarjoilija', tyyppi: 'nainen', vaihto: 5, kuvaus: 'tarjoilija botecossa (pieni rooli)' }
  },

  aiheet: ['vapaa', 'ruoka', 'toiminta', 'tunteet'],
  uudistettu: true,

  /* Jäädytetyt 19 sanaa (UUDISTUS_TREMBAO_SANAT.md l16): faz = ”faz (+ aika)”, ligar = ”ligar (pra)”, saúde = ”saúde!”. */
  sanasto: [
    'festa', 'dançar', 'boteco', 'porção', 'gelado', 'saúde', 'ontem', 'passado', 'já', 'ainda não', 'de novo', 'faz',
    'comigo', 'ligar', 'mandar mensagem', 'esquecer', 'acabar', 'chope', 'tira-gosto'
  ],

  sanat: {
    // uudistus 14.12.2026: jakson uudet avaimet (ei aiemmin kurssissa; gelado ja gelada samoin ääntein kuin l20.js:ssä)
    'dançar': { fi: 'tanssia', aa: 'dã-SAH', ipa: '[dɐ̃ˈsah]', sl: 'verbi, perusmuoto', huom: 'perfekti: eu {dancei}, você {dançou}; ”Quer dançar comigo?” = haluatko tanssia kanssani?' },
    'porção': { fi: '(jaettava) annos', aa: 'poh-SÃU', ipa: '[pohˈsɐ̃w]', sl: 'substantiivi, feminiini', huom: '”uma porção de mandioca” = maniokkiannos; monikko {porções}' },
    'porções': { fi: 'annokset', aa: 'poh-SÕIS', ipa: '[pohˈsõjs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {porção}' },
    'gelado': { fi: 'jääkylmä, kylmä', aa: 'zhe-LA-du', ipa: '[ʒeˈladu]', sl: 'adjektiivi', huom: '”um chope bem gelado” = jääkylmä tuoppi; feminiini {gelada}' },
    'gelada': { fi: 'jääkylmä (feminiinisanan edellä)', aa: 'zhe-LA-da', ipa: '[ʒeˈladɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {gelado}; ”uma cerveja bem gelada”' },
    'saúde': { fi: 'kippis!; terveydeksi!; terveys', aa: 'sa-U-di', ipa: '[saˈudʒi]', sl: 'huudahdus; substantiivi, feminiini', huom: 'maljaa nostettaessa; sama sana sanotaan aivastavalle' },
    'ontem': { fi: 'eilen', aa: 'Õ-tẽi', ipa: '[ˈõtẽj]', sl: 'adverbi', huom: '”ontem à noite” = eilen illalla; espanjaksi ayer' },
    'passado': { fi: 'viime; mennyt', aa: 'pa-SA-du', ipa: '[paˈsadu]', sl: 'adjektiivi', huom: '”no sábado passado” = viime lauantaina; feminiini {passada}' },
    'passada': { fi: 'viime (feminiinisanan edellä)', aa: 'pa-SA-da', ipa: '[paˈsadɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {passado}' },
    'comigo': { fi: 'minun kanssani, mukaani', aa: 'ko-MI-gu', ipa: '[koˈmiɡu]', sl: 'prepositio + pronomini', huom: '{com} + eu; ”Vem comigo!” = tule mukaani! Espanjaksi conmigo' },
    'liguei': { fi: 'soitin', aa: 'li-GEI', ipa: '[liˈɡej]', sl: 'verbi, perfekti', huom: 'perusmuoto {ligar}; g muuttuu gu:ksi' },
    'mandar mensagem': { fi: 'lähettää viesti', aa: 'mã-DAH mẽ-SA-zhẽi', ipa: '[mɐ̃ˈdah mẽˈsaʒẽj]', sl: 'ilmaus', huom: '”Me manda mensagem!” = laita minulle viesti!' },
    'mandar': { fi: 'lähettää; käskeä', aa: 'mã-DAH', ipa: '[mɐ̃ˈdah]', sl: 'verbi, perusmuoto', huom: '{mandar mensagem} = lähettää viesti' },
    'manda': { fi: 'lähettää; lähetä! (puhekielen käsky)', aa: 'MÃ-da', ipa: '[ˈmɐ̃dɐ]', sl: 'verbi', huom: 'perusmuoto {mandar}' },
    'mando': { fi: 'lähetän', aa: 'MÃ-du', ipa: '[ˈmɐ̃du]', sl: 'verbi', huom: 'perusmuoto {mandar}' },
    'mensagem': { fi: 'viesti', aa: 'mẽ-SA-zhẽi', ipa: '[mẽˈsaʒẽj]', sl: 'substantiivi, feminiini', huom: 'espanjaksi mensaje' },
    'mensagem de voz': { fi: 'ääniviesti', aa: 'mẽ-SA-zhẽi di VOS', ipa: '[mẽˈsaʒẽj dʒi ˈvɔs]', sl: 'ilmaus' },
    'voz': { fi: 'ääni (puheääni)', aa: 'VOS', ipa: '[vɔs]', sl: 'substantiivi, feminiini' },
    'esquecer': { fi: 'unohtaa', aa: 'es-ke-SEH', ipa: '[eskeˈseh]', sl: 'verbi, perusmuoto', huom: 'espanjaksi olvidar' },
    'esqueci': { fi: 'unohdin', aa: 'es-ke-SI', ipa: '[eskeˈsi]', sl: 'verbi, perfekti', huom: 'perusmuoto {esquecer}' },
    'esqueceu': { fi: 'unohti; unohdit', aa: 'es-ke-SEU', ipa: '[eskeˈsew]', sl: 'verbi, perfekti', huom: 'perusmuoto {esquecer}' },
    'acabar': { fi: 'loppua, päättyä', aa: 'a-ka-BAH', ipa: '[akaˈbah]', sl: 'verbi, perusmuoto', huom: '”Acabou o frango!” = kana loppui!' },
    'acabou': { fi: 'loppui, päättyi', aa: 'a-ka-BOU', ipa: '[akaˈbow]', sl: 'verbi, perfekti', huom: 'perusmuoto {acabar}' },
    'troquei': { fi: 'vaihdoin', aa: 'tro-KEI', ipa: '[tɾoˈkej]', sl: 'verbi, perfekti', huom: 'perusmuoto {trocar}; c muuttuu qu:ksi' },
    'comido': { fi: 'syöty', aa: 'ko-MI-du', ipa: '[koˈmidu]', sl: 'verbi {comer}, partisiippi', huom: '”tenho comido” = olen syönyt viime aikoina usein; ”söin” on {comi}' },
    'pretérito': { fi: 'mennyt aikamuoto', aa: 'pre-TE-ri-tu', ipa: '[pɾeˈtɛɾitu]', sl: 'kieliopin termi' },
    'pretérito perfeito': { fi: 'perfekti (portugalin aikamuoto: tein, söin)', aa: 'pre-TE-ri-tu peh-FEI-tu', ipa: '[pɾeˈtɛɾitu pehˈfejtu]', sl: 'kieliopin termi', huom: 'vastaa suomen imperfektiä' },
    'mandioca': { fi: 'maniokki', aa: 'mã-di-O-ka', ipa: '[mɐ̃dʒiˈɔkɐ]', sl: 'substantiivi, feminiini', huom: '”porção de mandioca” = paistettua maniokkia' },
    'do dia': { fi: 'päivän (tänään tarjolla)', aa: 'du DI-a', ipa: '[du ˈdʒiɐ]', sl: 'ilmaus', huom: '{do} + {dia}' },
    'ih': { fi: 'voi! (pettymys, harmi)', aa: 'I', ipa: '[i]', sl: 'huudahdus' },
    // dialogin ja vastaajan kuplat (ei opeteta)
    'clube da esquina': { fi: 'Clube da Esquina (”kulmakerho”, Belo Horizonten muusikkojen ystäväpiiri)', aa: 'KLU-bi da es-KĨ-na', ipa: '[ˈklubi da esˈkĩnɐ]', sl: 'nimi', huom: 'ks. kulttuuri' },
    'clube': { fi: 'kerho, seura', aa: 'KLU-bi', ipa: '[ˈklubi]', sl: 'substantiivi, maskuliini' },
    'junto': { fi: 'yhdessä; mukana', aa: 'ZHŨ-tu', ipa: '[ˈʒũtu]', sl: 'adverbi', huom: '”cantou junto” = lauloi mukana' },
    'tu': { fi: 'sinä (tu-muoto; Belo Horizontessa {você})', aa: 'TU', ipa: '[tu]', sl: 'persoonapronomini', huom: 'osassa Brasiliaa ja Portugalissa; espanjaksi tú' },
    'passo': { fi: 'askel', aa: 'PA-su', ipa: '[ˈpasu]', sl: 'substantiivi, maskuliini', huom: '”errei o passo” = astuin väärin' },
    'desde': { fi: '-sta lähtien, alkaen', aa: 'DEZ-di', ipa: '[ˈdezdʒi]', sl: 'prepositio', huom: '”desde as oito” = kahdeksasta asti' },
    'cabelo': { fi: 'hiukset, tukka', aa: 'ka-BE-lu', ipa: '[kaˈbelu]', sl: 'substantiivi, maskuliini' },
    'palavra': { fi: 'sana', aa: 'pa-LA-vra', ipa: '[paˈlavɾɐ]', sl: 'substantiivi, feminiini' },
    'bravo': { fi: 'vihainen', aa: 'BRA-vu', ipa: '[ˈbɾavu]', sl: 'adjektiivi', huom: '”ficou bravo” = suuttui; espanjan bravo = rohkea' },
    'buscar': { fi: 'hakea; etsiä', aa: 'bus-KAH', ipa: '[busˈkah]', sl: 'verbi, perusmuoto', huom: '”pra buscar mais chope” = hakemaan lisää olutta; eu {busquei}' },
    'procurei': { fi: 'etsin', aa: 'pro-ku-REI', ipa: '[pɾokuˈɾej]', sl: 'verbi, perfekti', huom: 'perusmuoto {procurar}' },
    'guardar': { fi: 'ottaa talteen, säilyttää', aa: 'guah-DAH', ipa: '[ɡwahˈdah]', sl: 'verbi, perusmuoto' },
    'guardei': { fi: 'otin talteen', aa: 'guah-DEI', ipa: '[ɡwahˈdej]', sl: 'verbi, perfekti', huom: 'perusmuoto {guardar}' },
    'óculos escuros': { fi: 'aurinkolasit', aa: 'O-ku-lus es-KU-rus', ipa: '[ˈɔkulus esˈkuɾus]', sl: 'ilmaus', huom: 'kirjaimellisesti ”tummat silmälasit”' },
    'escuros': { fi: 'tummat; pimeät', aa: 'es-KU-rus', ipa: '[esˈkuɾus]', sl: 'adjektiivi, monikko', huom: 'yksikkö {escuro}' },
    'encontrei': { fi: 'löysin', aa: 'ẽ-kõ-TREI', ipa: '[ẽkõˈtɾej]', sl: 'verbi, perfekti', huom: 'perusmuoto {encontrar}' },
     'ligar': { fi: 'soittaa (puhelimella); kytkeä päälle', aa: 'li-GAH', ipa: '[liˈɡah]', sl: 'verbi, perusmuoto', huom: 'ligar pra alguém = soittaa jollekulle; ligar o rádio = laittaa radio päälle' },
    'ligou': { fi: 'soitti (puhelimella)', aa: 'li-GOU', ipa: '[liˈɡow]', sl: 'verbi {ligar}, perfekti' },
   'pessoal': { fi: '(puhek.) porukka, kaikki; henkilökohtainen', aa: 'pe-so-AU', ipa: '[pesoˈaw]', sl: 'substantiivi; adjektiivi', huom: 'Boa noite, pessoal! = Hyvää iltaa, kaikki!' },
    'tocar': { fi: 'soittaa (soitinta); koskea', aa: 'to-KAH', ipa: '[toˈkah]', sl: 'verbi, perusmuoto' },
    // <<SANAT
    // dialogi 1
    'sábado': { fi: 'lauantai', aa: 'SA-ba-du', ipa: '[ˈsabadu]', sl: 'substantiivi, maskuliini' },
    'à': { fi: '-lle, -hin; à noite = illalla (a + a)', aa: 'a', ipa: '[a]', sl: 'prepositio + artikkeli', huom: '{a} + {a}' },
    'horizonte': { fi: 'horisontti', aa: 'o-ri-ZÕ-tsi', ipa: '[oɾiˈzõtʃi]', sl: 'substantiivi, maskuliini' },
    'dos': { fi: '-sta, -stä (monikko, de + os)', aa: 'dus', ipa: '[dus]', sl: 'prepositio + artikkeli', huom: '{de} + os' },
    'está': { fi: 'on, olet (tila, sijainti)', aa: 'es-TA', ipa: '[esˈta]', sl: 'verbi {estar}', huom: 'olla jossakin tai jossakin tilassa' },
    'tem': { fi: 'on, hänellä on; (puhekieli) on olemassa', aa: 'TẼI', ipa: '[tẽj]', sl: 'verbi {ter}', huom: 'tem pão de queijo = pão de queijoa on tarjolla' },
    'queijo': { fi: 'juusto', aa: 'KEI-zhu', ipa: '[ˈkejʒu]', sl: 'substantiivi, maskuliini' },
    'pão de queijo': { fi: 'juustoleipä (pieni, pehmeä juustopulla)', aa: 'PÃU di KEI-zhu', ipa: '[ˈpɐ̃w dʒi ˈkejʒu]', sl: 'ilmaus', huom: 'Minas Geraisin tunnetuin leivonnainen' },
    'feijão': { fi: 'pavut; papu', aa: 'fei-ZHÃU', ipa: '[fejˈʒɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'Brasiliassa syödään lähes päivittäin' },
    'comeu': { fi: 'söi', aa: 'ko-MEU', ipa: '[koˈmew]', sl: 'verbi, perfekti', huom: 'perusmuoto {comer}' },
    'comi': { fi: 'söin', aa: 'ko-MI', ipa: '[koˈmi]', sl: 'verbi, perfekti', huom: 'perusmuoto {comer}' },
    'comer': { fi: 'syödä', aa: 'ko-MEH', ipa: '[koˈmeh]', sl: 'verbi, perusmuoto' },
    'bebeu': { fi: 'joi', aa: 'be-BEU', ipa: '[beˈbew]', sl: 'verbi, perfekti', huom: 'perusmuoto {beber}' },
    'bebi': { fi: 'join', aa: 'be-BI', ipa: '[beˈbi]', sl: 'verbi, perfekti', huom: 'perusmuoto {beber}' },
    'alguma': { fi: 'jokin (feminiinisanan edellä)', aa: 'au-GŨ-ma', ipa: '[awˈɡũmɐ]', sl: 'pronomini', huom: 'maskuliini {algum}' },
    'alguma coisa': { fi: 'jotain', aa: 'au-GŨ-ma KOI-za', ipa: '[awˈɡũmɐ ˈkojzɐ]', sl: 'ilmaus' },
    'chope': { fi: 'tuoppi, tynnyriolut', aa: 'SHO-pi', ipa: '[ˈʃopi]', sl: 'substantiivi, maskuliini', huom: 'kylmä tynnyriolut, tyypillinen {boteco}ssa' },
    'chopes': { fi: 'tuopit', aa: 'SHO-pis', ipa: '[ˈʃopis]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {chope}' },
    'dona': { fi: 'rouva (kohtelias puhuttelu etunimen edellä)', aa: 'DÕ-na', ipa: '[ˈdõnɐ]', sl: 'substantiivi, feminiini', huom: 'Brasiliassa iäkkäämpää naista puhutellaan dona + etunimi' },
    'pegou': { fi: 'otti, nappasi', aa: 'pe-GOU', ipa: '[peˈɡow]', sl: 'verbi, perfekti', huom: 'perusmuoto {pegar}' },
    'gaita': { fi: 'huuliharppu; (etelässä) harmonikka', aa: 'GAI-ta', ipa: '[ˈɡajtɐ]', sl: 'substantiivi, feminiini' },
    'gaita de boca': { fi: 'huuliharppu', aa: 'GAI-ta di BO-ka', ipa: '[ˈɡajtɐ dʒi ˈbokɐ]', sl: 'ilmaus', huom: 'kirjaimellisesti ”suun gaita”' },
    'toco': { fi: 'soitan', aa: 'TO-ku', ipa: '[ˈtoku]', sl: 'verbi', huom: 'perusmuoto {tocar}' },
    'toca': { fi: 'soittaa, soitat', aa: 'TO-ka', ipa: '[ˈtɔkɐ]', sl: 'verbi', huom: 'perusmuoto {tocar}' },
    'tocou': { fi: 'soitti', aa: 'to-KOU', ipa: '[toˈkow]', sl: 'verbi, perfekti', huom: 'perusmuoto {tocar}' },
    'toquei': { fi: 'soitin', aa: 'to-KEI', ipa: '[toˈkej]', sl: 'verbi, perfekti', huom: 'perusmuoto {tocar}; c muuttuu qu:ksi' },
    'vocês': { fi: 'te (monikko), te kaikki', aa: 'vo-SES', ipa: '[voˈses]', sl: 'persoonapronomini', huom: 'yksikkö {você}' },
    'uma': { fi: 'yksi, eräs (feminiinisanan edellä)', aa: 'Ũ-ma', ipa: '[ˈũmɐ]', sl: 'artikkeli, lukusana', huom: 'maskuliini {um}' },
    'do': { fi: '-sta, -stä (maskuliinisanan edellä, de + o)', aa: 'du', ipa: '[du]', sl: 'prepositio + artikkeli', huom: '{de} + {o}' },
    'esquina': { fi: 'kadunkulma', aa: 'es-KĨ-na', ipa: '[esˈkĩnɐ]', sl: 'substantiivi, feminiini' },
    'toda': { fi: 'koko, kaikki (feminiinisanan edellä); joka (ilman artikkelia: joka viikko)', aa: 'TO-da', ipa: '[ˈtodɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {todo}' },
    'cantou': { fi: 'lauloi', aa: 'kã-TOU', ipa: '[kɐ̃ˈtow]', sl: 'verbi, perfekti', huom: 'perusmuoto {cantar}' },
    'cantei': { fi: 'lauloin', aa: 'kã-TEI', ipa: '[kɐ̃ˈtej]', sl: 'verbi, perfekti', huom: 'perusmuoto {cantar}' },
    'gostou': { fi: 'piti', aa: 'gos-TOU', ipa: '[ɡosˈtow]', sl: 'verbi, perfekti', huom: 'perusmuoto {gostar}' },
    'gostei': { fi: 'pidin', aa: 'gos-TEI', ipa: '[ɡosˈtej]', sl: 'verbi, perfekti', huom: 'perusmuoto {gostar}; rakenne gostar de' },
    'quer': { fi: 'haluaa; haluat', aa: 'KEH', ipa: '[kɛh]', sl: 'verbi', huom: 'perusmuoto {querer}' },
    'quero': { fi: 'haluan', aa: 'KE-ru', ipa: '[ˈkɛɾu]', sl: 'verbi', huom: 'perusmuoto {querer}' },
    'contigo': { fi: 'kanssasi (tu-muoto)', aa: 'kõ-TSI-gu', ipa: '[kõˈtʃiɡu]', sl: 'prepositio + pronomini', huom: 'Belo Horizontessa sanotaan {com você}; espanjaksi contigo' },
    'fala': { fi: 'puhuu; puhut', aa: 'FA-la', ipa: '[ˈfalɐ]', sl: 'verbi', huom: 'perusmuoto {falar}' },
    'eles': { fi: 'he (miehet tai sekaryhmä)', aa: 'E-lis', ipa: '[ˈelis]', sl: 'persoonapronomini', huom: 'naiset {elas}' },
    'elas': { fi: 'he (naiset)', aa: 'E-las', ipa: '[ˈɛlɐs]', sl: 'persoonapronomini', huom: '{eles}' },
    'ela': { fi: 'hän (nainen)', aa: 'E-la', ipa: '[ˈɛlɐ]', sl: 'persoonapronomini', huom: 'mies {ele}' },
    'dançaram': { fi: 'tanssivat', aa: 'dã-SA-rãu', ipa: '[dɐ̃ˈsaɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {dançar}' },
    'dançou': { fi: 'tanssi', aa: 'dã-SOU', ipa: '[dɐ̃ˈsow]', sl: 'verbi, perfekti', huom: 'perusmuoto {dançar}' },
    'dancei': { fi: 'tanssin', aa: 'dã-SEI', ipa: '[dɐ̃ˈsej]', sl: 'verbi, perfekti', huom: 'perusmuoto {dançar}; ç muuttuu c:ksi' },
    'dançamos': { fi: 'tanssimme', aa: 'dã-SÃ-mus', ipa: '[dɐ̃ˈsɐ̃mus]', sl: 'verbi, perfekti', huom: 'perusmuoto {dançar}' },
    'pisar': { fi: 'astua, polkea', aa: 'pi-ZAH', ipa: '[piˈzah]', sl: 'verbi, perusmuoto' },
    'pisou': { fi: 'astui', aa: 'pi-ZOU', ipa: '[piˈzow]', sl: 'verbi, perfekti', huom: 'perusmuoto {pisar}' },
    'no': { fi: '-ssa, -ssä (maskuliinisanan edellä, em + o)', aa: 'nu', ipa: '[nu]', sl: 'prepositio + artikkeli', huom: '{em} + {o}' },
    'duas': { fi: 'kaksi (feminiinisanan edellä)', aa: 'DU-as', ipa: '[ˈduɐs]', sl: 'lukusana', huom: 'maskuliini {dois}' },
    'vezes': { fi: 'kertaa', aa: 'VE-zis', ipa: '[ˈvezis]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {vez}' },
    'desculpa': { fi: 'anteeksi', aa: 'dis-KUU-pa', ipa: '[dʒisˈkuwpɐ]', sl: 'huudahdus', huom: 'arkinen; kirjaimellisesti ”(hän) antaa anteeksi”' },
    'errei': { fi: 'erehdyin, tein virheen', aa: 'e-HEI', ipa: '[eˈhej]', sl: 'verbi, perfekti', huom: 'perusmuoto {errar}' },
    'essa': { fi: 'tämä, tuo (feminiinisanan edellä)', aa: 'E-sa', ipa: '[ˈɛsɐ]', sl: 'pronomini', huom: 'maskuliini {esse}' },
    // dialogi 2
    'continua': { fi: 'jatkuu', aa: 'kõ-tsi-NU-a', ipa: '[kõtʃiˈnuɐ]', sl: 'verbi', huom: 'perusmuoto {continuar}' },
    'inteira': { fi: 'koko (feminiinisanan edellä)', aa: 'ĩ-TEI-ra', ipa: '[ĩˈtejɾɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini {inteiro}' },
    'a noite inteira': { fi: 'koko yön', aa: 'a NOI-tsi ĩ-TEI-ra', ipa: '[a ˈnojtʃi ĩˈtejɾɐ]', sl: 'ilmaus' },
    'cozinhar': { fi: 'laittaa ruokaa', aa: 'ko-zĩ-NJAH', ipa: '[kozĩˈɲah]', sl: 'verbi, perusmuoto' },
    'cozinhei': { fi: 'laitoin ruokaa', aa: 'ko-zĩ-NJEI', ipa: '[kozĩˈɲej]', sl: 'verbi, perfekti', huom: 'perusmuoto {cozinhar}' },
    'cinquenta': { fi: 'viisikymmentä', aa: 'sĩ-KUẼ-ta', ipa: '[sĩˈkwẽtɐ]', sl: 'lukusana' },
    'pessoas': { fi: 'ihmiset', aa: 'pe-SO-as', ipa: '[peˈsoɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {pessoa}' },
    'todo mundo': { fi: 'kaikki (ihmiset)', aa: 'TO-du MŨ-du', ipa: '[ˈtodu ˈmũdu]', sl: 'ilmaus', huom: 'kirjaimellisesti ”koko maailma”; verbi on hän-muodossa' },
    'tambor': { fi: 'rumpu', aa: 'tã-BOH', ipa: '[tɐ̃ˈboh]', sl: 'substantiivi, maskuliini' },
    'as': { fi: '-t (feminiinin monikon artikkeli); as oito = kello kahdeksan', aa: 'as', ipa: '[as]', sl: 'artikkeli', huom: 'maskuliini {os}' },
    'os': { fi: '-t (maskuliinin monikon artikkeli)', aa: 'us', ipa: '[us]', sl: 'artikkeli', huom: 'feminiini {as}' },
    'morreu': { fi: 'kuoli', aa: 'mo-HEU', ipa: '[moˈhew]', sl: 'verbi, perfekti', huom: 'perusmuoto {morrer}' },
    'horas': { fi: 'tuntia', aa: 'O-ras', ipa: '[ˈɔɾɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {hora}' },
    'contei': { fi: 'laskin; kerroin', aa: 'kõ-TEI', ipa: '[kõˈtej]', sl: 'verbi, perfekti', huom: 'perusmuoto {contar}' },
    'abraçar': { fi: 'halata', aa: 'a-bra-SAH', ipa: '[abɾaˈsah]', sl: 'verbi, perusmuoto' },
    'abraçou': { fi: 'halasi', aa: 'a-bra-SOU', ipa: '[abɾaˈsow]', sl: 'verbi, perfekti', huom: 'perusmuoto {abraçar}' },
    'abracei': { fi: 'halasin', aa: 'a-bra-SEI', ipa: '[abɾaˈsej]', sl: 'verbi, perfekti', huom: 'perusmuoto {abraçar}; ç muuttuu c:ksi' },
    'poste': { fi: 'pylväs, lyhtypylväs', aa: 'POS-tsi', ipa: '[ˈpostʃi]', sl: 'substantiivi, maskuliini' },
    'falou': { fi: 'puhui; sanoi', aa: 'fa-LOU', ipa: '[faˈlow]', sl: 'verbi, perfekti', huom: 'perusmuoto {falar}' },
    'falei': { fi: 'puhuin; sanoin', aa: 'fa-LEI', ipa: '[faˈlej]', sl: 'verbi, perfekti', huom: 'perusmuoto {falar}' },
    'falamos': { fi: 'puhuimme', aa: 'fa-LÃ-mus', ipa: '[faˈlɐ̃mus]', sl: 'verbi, perfekti', huom: 'perusmuoto {falar}' },
    'falaram': { fi: 'puhuivat', aa: 'fa-LA-rãu', ipa: '[faˈlaɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {falar}' },
    'óculos': { fi: 'silmälasit', aa: 'O-ku-lus', ipa: '[ˈɔkulus]', sl: 'substantiivi, maskuliini, monikko', huom: 'aina monikossa' },
    'grandes': { fi: 'isot', aa: 'GRÃ-dis', ipa: '[ˈɡɾɐ̃dʒis]', sl: 'adjektiivi, monikko', huom: 'yksikkö {grande}' },
    'olhou': { fi: 'katsoi', aa: 'o-LJOU', ipa: '[oˈʎow]', sl: 'verbi, perfekti', huom: 'perusmuoto {olhar}' },
    'espanhol': { fi: 'espanja (kieli); espanjalainen', aa: 'es-pã-NJOU', ipa: '[espɐ̃ˈɲɔw]', sl: 'substantiivi, maskuliini' },
    'achou': { fi: 'arveli, luuli', aa: 'a-SHOU', ipa: '[aˈʃow]', sl: 'verbi, perfekti', huom: 'perusmuoto {achar}' },
    'elogio': { fi: 'kehu', aa: 'e-LO-zhju', ipa: '[eˈlɔʒju]', sl: 'substantiivi, maskuliini' },
    'ficou': { fi: 'jäi; tuli joksikin', aa: 'fi-KOU', ipa: '[fiˈkow]', sl: 'verbi, perfekti', huom: 'perusmuoto {ficar}; ficou bravo = suuttui' },
    'conheço': { fi: 'tunnen', aa: 'ko-NJE-su', ipa: '[koˈɲesu]', sl: 'verbi', huom: 'perusmuoto {conhecer}' },
    'saiu': { fi: 'lähti, meni ulos', aa: 'sa-IU', ipa: '[saˈiw]', sl: 'verbi, perfekti', huom: 'perusmuoto {sair}' },
    'faz': { fi: '(aikaa) sitten: faz uma hora = tunti sitten; tekee', aa: 'FAS', ipa: '[fas]', sl: 'verbi {fazer}', huom: 'aikamääreenä: ”X aikaa sitten”; kirjakielessä myös {há} uma hora' },
    'faz uma hora': { fi: 'tunti sitten', aa: 'FAIS Ũ-ma O-ra', ipa: '[fajs ˈũmɐ ˈɔɾɐ]', sl: 'ilmaus' },
    'voltou': { fi: 'palasi', aa: 'vou-TOU', ipa: '[vowˈtow]', sl: 'verbi, perfekti', huom: 'perusmuoto {voltar}' },
    'virou': { fi: 'kääntyi', aa: 'vi-ROU', ipa: '[viˈɾow]', sl: 'verbi, perfekti', huom: 'perusmuoto {virar}' },
    'desapareceu': { fi: 'katosi', aa: 'di-za-pa-re-SEU', ipa: '[dʒizapaɾeˈsew]', sl: 'verbi, perfekti', huom: 'perusmuoto {desaparecer}' },
    // kielioppi
    'vem': { fi: 'tulee; tulet', aa: 'VẼI', ipa: '[vẽj]', sl: 'verbi {vir}', huom: 'vem com a gente = tulee mukaan' },
    'beberam': { fi: 'joivat', aa: 'be-BE-rãu', ipa: '[beˈbeɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {beber}' },
    'beber': { fi: 'juoda', aa: 'be-BEH', ipa: '[beˈbeh]', sl: 'verbi, perusmuoto' },
    'comemos': { fi: 'söimme', aa: 'ko-MẼ-mus', ipa: '[koˈmẽmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {comer}' },
    'comeram': { fi: 'söivät', aa: 'ko-ME-rãu', ipa: '[koˈmeɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {comer}' },
    'abri': { fi: 'avasin', aa: 'a-BRI', ipa: '[aˈbɾi]', sl: 'verbi, perfekti', huom: 'perusmuoto {abrir}' },
    'abriu': { fi: 'avasi', aa: 'a-BRIU', ipa: '[aˈbɾiw]', sl: 'verbi, perfekti', huom: 'perusmuoto {abrir}' },
    'abrimos': { fi: 'avasimme', aa: 'a-BRĨ-mus', ipa: '[aˈbɾĩmus]', sl: 'verbi, perfekti', huom: 'perusmuoto {abrir}' },
    'abriram': { fi: 'avasivat', aa: 'a-BRI-rãu', ipa: '[aˈbɾiɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {abrir}' },
    'busquei': { fi: 'hain; etsin', aa: 'bus-KEI', ipa: '[busˈkej]', sl: 'verbi, perfekti', huom: 'perusmuoto {buscar}; c muuttuu qu:ksi' },
    'paguei': { fi: 'maksoin', aa: 'pa-GEI', ipa: '[paˈɡej]', sl: 'verbi, perfekti', huom: 'perusmuoto {pagar}; g muuttuu gu:ksi' },
    'cheguei': { fi: 'saavuin', aa: 'she-GEI', ipa: '[ʃeˈɡej]', sl: 'verbi, perfekti', huom: 'perusmuoto {chegar}; g muuttuu gu:ksi' },
    'chegou': { fi: 'saapui', aa: 'she-GOU', ipa: '[ʃeˈɡow]', sl: 'verbi, perfekti', huom: 'perusmuoto {chegar}' },
    'chegaram': { fi: 'saapuivat', aa: 'she-GA-rãu', ipa: '[ʃeˈɡaɾɐ̃w]', sl: 'verbi, perfekti', huom: 'perusmuoto {chegar}' },
    'comecei': { fi: 'aloitin', aa: 'ko-me-SEI', ipa: '[komeˈsej]', sl: 'verbi, perfekti', huom: 'perusmuoto {começar}; ç muuttuu c:ksi' },
    'conosco': { fi: 'kanssamme (kirjakieli)', aa: 'ko-NOS-ku', ipa: '[koˈnosku]', sl: 'prepositio + pronomini', huom: 'puhekielessä {com a gente}' },
    'com você': { fi: 'kanssasi', aa: 'kõ vo-SE', ipa: '[kõ voˈse]', sl: 'ilmaus', huom: 'Brasiliassa tavallinen' },
    'com a gente': { fi: 'kanssamme (puhekieli)', aa: 'kõ a ZHẼ-tsi', ipa: '[kõ a ˈʒẽtʃi]', sl: 'ilmaus' },
    'com ele': { fi: 'hänen kanssaan', aa: 'kõ E-li', ipa: '[kõ ˈeli]', sl: 'ilmaus' },
    // kulttuuri ja harjoitukset
    'boteco': { fi: 'boteco, kulmakuppila', aa: 'bo-TE-ku', ipa: '[boˈtɛku]', sl: 'substantiivi, maskuliini', huom: 'vaatimaton baari' },
    'botequim': { fi: 'boteco (toinen nimi)', aa: 'bo-tsi-KĨ', ipa: '[botʃiˈkĩ]', sl: 'substantiivi, maskuliini', huom: 'sama kuin {boteco}' },
    'petisco': { fi: 'pikkupurtava, välipala', aa: 'pe-TSIS-ku', ipa: '[peˈtʃisku]', sl: 'substantiivi, maskuliini' },
    'tira-gosto': { fi: 'pikkupurtava (olutpöydässä)', aa: 'TSI-ra-GOS-tu', ipa: '[ˌtʃiɾaˈɡostu]', sl: 'substantiivi, maskuliini', huom: 'kirjaimellisesti ”vie maun pois”, syödään juoman kanssa' },
    'samba': { fi: 'samba', aa: 'SÃ-ba', ipa: '[ˈsɐ̃bɐ]', sl: 'substantiivi, maskuliini' },
    'futebol': { fi: 'jalkapallo', aa: 'fu-tsi-BOU', ipa: '[futʃiˈbɔw]', sl: 'substantiivi, maskuliini' },
    'falta': { fi: 'puute; virhe (jalkapallossa)', aa: 'FAU-ta', ipa: '[ˈfawtɐ]', sl: 'substantiivi, feminiini' },
    'amigos': { fi: 'ystävät', aa: 'a-MI-gus', ipa: '[aˈmiɡus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {amigo}' },
    'ontem à noite': { fi: 'eilen illalla', aa: 'Õ-tẽi a NOI-tsi', ipa: '[ˈõtẽj a ˈnojtʃi]', sl: 'ilmaus' },
    'anteontem': { fi: 'toissapäivänä', aa: 'ã-tsi-Õ-tẽi', ipa: '[ɐ̃tʃiˈõtẽj]', sl: 'adverbi' },
    'ainda não': { fi: 'ei vielä', aa: 'a-Ĩ-da NÃU', ipa: '[aˈĩdɐ nɐ̃w]', sl: 'ilmaus' },
    'de novo': { fi: 'taas, uudestaan', aa: 'di NO-vu', ipa: '[dʒi ˈnovu]', sl: 'ilmaus' }
    // SANAT>>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kertoa, mitä tapahtui: <span class="pt">dancei, comi, abri</span> – ja milloin: <span class="pt">ontem, já, faz uma hora</span>.</li>
  <li>Osaat tilata botecossa ja nostaa maljan: <span class="pt">um chope bem gelado, uma porção, saúde!</span></li>
  <li>Osaat pyytää mukaan ja hoitaa puhelinasiat: <span class="pt">quer dançar comigo?, me liga!, esqueci o celular</span>.</li>
</ul>
<p data-paikka="festa-rua">Lauantai-ilta Belo Horizontessa. Maian vanhempien kadulla on korttelijuhlat, ja Walker on tuonut huuliharppunsa.</p>

<!-- O1 Dialogi 1 → T1 -->
<section class="osio" data-paikka="festa-rua">
  <h2>Dialogi 1: Festa na rua</h2>
  <p class="ohje">Kuuntele ensin. Jay käyttää espanjan sanaa: huomaatko minkä? Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi 1">
    <p class="s" data-h="kertoja" data-fi="Lauantai-ilta Belo Horizontessa.">Sábado à noite, em Belo Horizonte.</p>
    <p class="s" data-h="kertoja" data-fi="Maian vanhempien katu juhlii.">A rua dos pais da Maia está em festa.</p>
    <p class="s" data-h="marta" data-fi="Jay, oletko jo syönyt? Täällä on pão de queijoa ja papuja!">Jay, você já comeu? Tem pão de queijo e feijão!</p>
    <p class="s" data-h="jay" data-fi="Olen jo syönyt, kiitos! Söin paljon pão de queijoa.">Já comi, obrigado! Comi muito pão de queijo.</p>
    <p class="s" data-h="marta" data-fi="Entä oletko juonut jotain?">E bebeu alguma coisa?</p>
    <p class="s" data-h="jay" data-fi="Join vain yhden tuopin, rouva Marta.">Bebi só um chope, dona Marta.</p>
    <p class="s" data-h="marta" data-fi="Vain yhden? No sitten vielä yksi jääkylmä tuoppi! Kippis!">Só um? Então mais um chope bem gelado! Saúde!</p>
    <p class="s" data-h="kertoja" data-fi="Walker otti huuliharppunsa.">O Walker pegou a gaita de boca.</p>
    <p class="s" data-h="walker" data-fi="Hyvää iltaa, väki! Tänään soitan teille.">Boa noite, pessoal! Hoje eu toco para vocês.</p>
    <p class="s" data-h="kertoja" data-fi="Hän soitti Clube da Esquinan kappaleen, ja koko katu lauloi mukana.">Ele tocou uma música do Clube da Esquina, e a rua toda cantou junto.</p>
    <p class="s" data-h="maia" data-fi="Piditkö siitä, Jay?">Gostou, Jay?</p>
    <p class="s" data-h="jay" data-fi="Pidin paljon! Walker soittaa tosi hyvin.">Gostei muito! O Walker toca muito bem.</p>
    <p class="s" data-h="maia" data-fi="Kiva! Haluatko tanssia kanssani?">Que bom! Quer dançar comigo?</p>
    <p class="s" data-h="jay" data-fi="Haluan tanssia kanssasi! (espanjalainen muoto)">Quero dançar contigo!</p>
    <p class="s" data-h="maia" data-fi="Contigo? Täällä sanotaan ”com você”. Contigo kuuluu niille, jotka sanovat ”tu”.">Contigo? Aqui a gente fala “com você”. “Contigo” é de quem fala “tu”.</p>
    <p class="s" data-h="jay" data-fi="Ai niin, selvä! Haluan tanssia kanssasi.">Ah, certo! Quero dançar com você.</p>
    <p class="s" data-h="kertoja" data-fi="He tanssivat. Jay astui Maian jalkaan kahdesti.">Eles dançaram. O Jay pisou no pé da Maia duas vezes.</p>
    <p class="s" data-h="maia" data-fi="Auts! Astuit taas jalkaani!">Ai! Você pisou no meu pé de novo!</p>
    <p class="s" data-h="jay" data-fi="Anteeksi! Askel meni väärin.">Desculpa! Eu errei o passo.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Täydennä dialogin repliikit sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="chope, já, comigo, de novo, festa, saúde">
      <p>Jay: <span class="pt">Bebi só um</span> <span class="aukko" data-oikea="chope"></span><span class="pt">, dona Marta.</span></p>
      <p>Marta: <span class="pt">Jay, você</span> <span class="aukko" data-oikea="já"></span> <span class="pt">comeu? Tem pão de queijo e feijão!</span></p>
      <p>Maia: <span class="pt">Que bom! Quer dançar</span> <span class="aukko" data-oikea="comigo"></span>?</p>
      <p>Maia: <span class="pt">Ai! Você pisou no meu pé</span> <span class="aukko" data-oikea="de novo"></span>!</p>
    </div>
  </div>
</section>

<!-- O2 Perfekti: säännölliset -ar, -er, -ir; kirjoitusmuutokset → T2 -->
<section class="osio" data-paikka="festa-rua">
  <h2>Perfekti: mitä tapahtui (-ar, -er, -ir)</h2>
  <p>Portugalin <span class="pt">perfeito</span> = suomen imperfekti (tein, menin); portugalin <span class="pt">imperfeito</span> = tein ennen, tapanani oli. Usein <span class="pt">perfeito</span> vastaa myös suomen perfektiä (olen syönyt): portugali ei tarvitse apuverbiä. <span class="pt">Já comi</span> = söin jo / olen jo syönyt. Tämän jakson <span class="pt">pretérito perfeito</span> (kurssilla perfekti) kertoo, mitä tapahtui ja päättyi. Pääte tulee perusmuodon päätteen tilalle; päätteet ovat taulukossa: <span class="pt">falar</span> → <span class="pt">eu falei</span>, <span class="pt">ele falou</span>. <span class="pt">Eu</span>-muodossa kirjoitus voi muuttua, ääni pysyy: <span class="pt">dançar</span> → <span class="pt">dancei</span>, <span class="pt">pagar</span> → <span class="pt">paguei</span>, <span class="pt">ficar</span> → <span class="pt">fiquei</span>.</p>
  <p>Espanjan preteriti (<span class="es-sana" lang="es">bailé, comí, abrí</span>) on lähes sama, mutta portugalissa ei ole aksenttia: <span class="pt">dancei, comi, abri</span>.</p>
  <table class="taivutus">
    <tr><th></th><td><b>-ar</b>: <span class="pt">falar</span></td><td><b>-er</b>: <span class="pt">comer</span></td><td><b>-ir</b>: <span class="pt">abrir</span></td></tr>
    <tr><th>eu</th><td><span class="pt">falei</span></td><td><span class="pt">comi</span></td><td><span class="pt">abri</span></td></tr>
    <tr><th>você, ele, ela, a gente</th><td><span class="pt">falou</span></td><td><span class="pt">comeu</span></td><td><span class="pt">abriu</span></td></tr>
    <tr><th>nós</th><td><span class="pt">falamos</span></td><td><span class="pt">comemos</span></td><td><span class="pt">abrimos</span></td></tr>
    <tr><th>vocês, eles, elas</th><td><span class="pt">falaram</span></td><td><span class="pt">comeram</span></td><td><span class="pt">abriram</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-sanakuva="syoda" data-fi="Söin jo.">Eu já comi.</li>
    <li class="s" data-sanakuva="tanssia" data-fi="Tanssin ja maksoin tuopin.">Eu dancei e paguei o chope.</li>
    <li class="s" data-sanakuva="juoda" data-fi="He joivat paljon.">Eles beberam muito.</li>
    <li class="s" data-sanakuva="ovi" data-fi="Avasin oven.">Eu abri a porta.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Perfekti</h3>
    <p class="ohje">Kirjoita verbi <span class="pt">perfeito</span>-muodossa (söin, tanssin). Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">No sábado eu</span> <span class="aukko" data-oikea="dancei"></span> <span class="pt">com a Maia.</span> (dançar)</p>
      <p><span class="pt">O Jay</span> <span class="aukko" data-oikea="bebeu"></span> <span class="pt">seis chopes.</span> (beber)</p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="comeram"></span> <span class="pt">pão de queijo?</span> (comer)</p>
      <p><span class="pt">A Marta</span> <span class="aukko" data-oikea="abriu"></span> <span class="pt">a porta pro Walker.</span> (abrir)</p>
      <p><span class="pt">No sábado eu</span> <span class="aukko" data-oikea="troquei"></span> <span class="pt">a camiseta.</span> (trocar)</p>
    </div>
  </div>
</section>

<!-- O3 Milloin? ontem, passado, já, ainda não, faz, de novo → T3 -->
<section class="osio" data-paikka="festa-rua">
  <h2>Milloin? ontem, passado, já, ainda não, faz, de novo</h2>
  <p>Perfektin kanssa kerrotaan, milloin jotain tapahtui: <span class="pt">ontem</span> (eilen), <span class="pt">ontem à noite</span> (eilen illalla), <span class="pt">no sábado passado</span> (viime lauantaina), <span class="pt">no mês passado</span> (viime kuussa). <span class="pt">Faz</span> + aika on ”sitten”: <span class="pt">faz uma hora</span> (tunti sitten), <span class="pt">faz dois dias</span>; kirjakielessä myös <span class="pt">há uma hora</span>, mutta puheessa kuulet <span class="pt">faz</span>.</p>
  <p><span class="pt">Já</span> on ”jo”, ja sen kielteinen pari on <span class="pt">ainda não</span> (ei vielä). Lyhyeen kysymykseen vastataan verbillä: <span class="pt">Comeu? – Comi.</span> <span class="pt">De novo</span> on ”taas, uudestaan”: <span class="pt">Fala de novo?</span> pyytää toistamaan.</p>
  <p>Espanjan <span class="es-sana" lang="es">ayer</span> on <span class="pt">ontem</span>, <span class="es-sana" lang="es">ya</span> on <span class="pt">já</span>, <span class="es-sana" lang="es">todavía no</span> on <span class="pt">ainda não</span> ja <span class="es-sana" lang="es">hace una hora</span> on <span class="pt">faz uma hora</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Söitkö jo?">Você já comeu?</li>
    <li class="s" data-fi="En ole vielä syönyt.">Ainda não comi.</li>
    <li class="s" data-fi="Jay lähti tunti sitten.">O Jay saiu faz uma hora.</li>
    <li class="s" data-fi="Anteeksi, sanotko uudestaan?">Desculpa, fala de novo?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Milloin?</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje. Viimeiseen kohtaan kirjoita lyhyt vastaus.</p>
    <div class="aukot">
      <p>(eilen) <span class="aukko" data-oikea="Ontem"></span> <span class="pt">eu comi muito pão de queijo.</span></p>
      <p>(viime) <span class="pt">No sábado</span> <span class="aukko" data-oikea="passado"></span> <span class="pt">a gente dançou na rua.</span></p>
      <p>(aikaa sitten; puhekielen sana, ei <span class="pt">há</span>) <span class="pt">O ônibus chegou</span> <span class="aukko" data-oikea="faz" data-lahes="há" data-kohde="faz"></span> <span class="pt">dez minutos.</span></p>
      <p>Marta kysyy: <span class="pt">Você já comeu?</span> Et ole vielä syönyt. Vastaa lyhyesti: <span class="aukko" data-oikea="Ainda não.|Ainda não comi.|Não, ainda não.|Não, ainda não comi.|Eu ainda não comi.|Não, eu ainda não comi.|Não comi ainda.|Ainda não, obrigado.|Ainda não, obrigada.|Ainda não comi, obrigado.|Ainda não comi, obrigada.|Não, ainda não, obrigado.|Não, ainda não, obrigada."></span></p>
    </div>
  </div>
</section>

<!-- O4 Dialogi 2 → T4 -->
<section class="osio" data-paikka="festa-rua">
  <h2>Dialogi 2: Quatro da manhã</h2>
  <p class="ohje">Kello on neljä aamulla. Ystävät kertovat illasta perfektillä. Etsi päätteet <b>-ei</b>, <b>-ou</b>, <b>-eu</b>, <b>-iu</b>. Mitä Jay sanoi Marcukselle?</p>
  <div class="kpl" data-nimi="Kuuntele dialogi 2">
    <p class="s" data-h="kertoja" data-fi="Aamuneljä. Juhlat jatkuvat.">Quatro da manhã. A festa continua.</p>
    <p class="s" data-h="marina" data-fi="Voi että mikä juhla! Me tanssittiin koko yö.">Gente, que festa! A gente dançou a noite inteira.</p>
    <p class="s" data-h="mirela" data-fi="Minä laitoin ruokaa viidellekymmenelle, ja kaikki söivät kaiken!">Eu cozinhei para cinquenta pessoas, e todo mundo comeu tudo!</p>
    <p class="s" data-h="mateus" data-fi="Minä soitin rumpua kahdeksasta asti. Käteni on aivan poikki!">Eu toquei o tambor desde as oito. Minha mão morreu!</p>
    <p class="s" data-h="marina" data-fi="Ja Walker soitti huuliharppua viisi tuntia!">E o Walker tocou gaita por cinco horas!</p>
    <p class="s" data-h="mirela" data-fi="Entä Jay? Hän joi paljon tuoppeja, eikö niin?">E o Jay? Ele bebeu muito chope, né?</p>
    <p class="s" data-h="marina" data-fi="Joi! Minä laskin kuusi tuoppia.">Bebeu! Eu contei seis chopes.</p>
    <p class="s" data-h="mateus" data-fi="Hän lauloi, tanssi pöydän päällä ja halasi lyhtypylvästä.">Ele cantou, dançou em cima da mesa e abraçou o poste.</p>
    <p class="s" data-h="mirela" data-fi="Sitten hän puhui miehelle, jolla oli isot silmälasit.">Depois ele falou com um homem de óculos grandes.</p>
    <p class="s" data-h="marina" data-fi="Mitä hän sanoi?">O que ele falou?</p>
    <p class="s" data-h="mirela" data-fi="Hän katsoi miehen hiuksia ja sanoi: ”Mikä outo tukka!”">Olhou o cabelo do homem e falou: “Que cabelo esquisito!”</p>
    <p class="s" data-h="marina" data-fi="Esquisito? Esquisito on outo! Espanjassa sama sana (exquisito) on kehu, mutta portugalissa ei!">Esquisito? Esquisito é estranho! Em espanhol essa palavra é um elogio, mas em português não!</p>
    <p class="s" data-h="mateus" data-fi="Jay luuli, että se on kehu, kuten espanjassa.">O Jay achou que é um elogio, como em espanhol.</p>
    <p class="s" data-h="mirela" data-fi="Mies suuttui kovasti. Minä tunnen hänet: hän on Marcus meidän koulusta!">O homem ficou muito bravo. Eu conheço ele: é o Marcus, da nossa escola!</p>
    <p class="s" data-h="marina" data-fi="Marcus? Voi ei! Missä Jay nyt on?">O Marcus? Nossa! E cadê o Jay agora?</p>
    <p class="s" data-h="mirela" data-fi="Hän lähti tunti sitten hakemaan lisää tuoppeja. Hän ei ole palannut.">Ele saiu faz uma hora pra buscar mais chope. Não voltou.</p>
    <p class="s" data-h="mateus" data-fi="Uai… missä Jay on?">Uai… cadê o Jay?</p>
    <p class="s" data-h="kertoja" data-fi="Kadunkulmassa musta auto kääntyi ja katosi.">Na esquina, um carro preto virou e desapareceu.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje; verbi taivutetaan.</p>
    <div class="aukot">
      <p>(juhla) Marina: <span class="pt">Gente, que</span> <span class="aukko" data-oikea="festa"></span><span class="pt">! A gente dançou a noite inteira.</span></p>
      <p>(aikaa sitten; puhekielen sana, ei <span class="pt">há</span>) Mirela: <span class="pt">Ele saiu</span> <span class="aukko" data-oikea="faz" data-lahes="há" data-kohde="faz"></span> <span class="pt">uma hora pra buscar mais chope.</span></p>
      <p>(beber) Mirela: <span class="pt">E o Jay? Ele</span> <span class="aukko" data-oikea="bebeu"></span> <span class="pt">muito chope, né?</span></p>
    </div>
  </div>
</section>

<!-- O6 Botecossa (G8): boteco, chope, porção, tira-gosto, gelado, saúde; acabou → T6 (ennen O5:tä, Tottakain arvio) -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Botecossa: chope, porção, tira-gosto, saúde!</h2>
  <p><span class="pt">O boteco</span> on pieni kulmabaari; Belo Horizontessa niitä on melkein joka korttelissa.</p>
  <p class="s" data-fi="Mennäänkö botecoon?">Bora pro boteco?</p>
  <p>Hanaolut on <span class="pt">o chope</span>, ja se juodaan <span class="pt">bem gelado</span> (jääkylmänä). Ruoka tilataan isona jaettavana annoksena, <span class="pt">uma porção</span>, ja oluen kanssa syötävä naposteltava on <span class="pt">o tira-gosto</span>. Malja nostetaan sanalla <span class="pt">Saúde!</span></p>
  <p>Espanjan <span class="es-sana" lang="es">ración</span> on <span class="pt">porção</span>, <span class="es-sana" lang="es">tapa</span> on <span class="pt">tira-gosto</span> ja <span class="es-sana" lang="es">¡salud!</span> on <span class="pt">saúde!</span></p>
  <p>Belo Horizonten boteco kirjoittaa ruokalistansa liitutaululle. Lue taulu.</p>
  <div class="dokumentti ficha">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Boteco do Zé</span></span><span class="ficha-otsikko"><span class="pt">Cardápio</span></span></div>
    <dl>
      <dt><span class="pt">Chope bem gelado</span></dt><dd>R$ 9</dd>
      <dt><span class="pt">Porção de mandioca</span></dt><dd>R$ 28</dd>
      <dt><span class="pt">Porção de queijo</span></dt><dd>R$ 32</dd>
      <dt><span class="pt">Tira-gosto do dia: pão de queijo</span></dt><dd>R$ 15</dd>
    </dl>
    <p class="ficha-huom"><span class="pt">Acabou: frango!</span></p>
  </div>
  <p class="ohje">Samassa botecossa asiakas tilaa tarjoilijalta. Kuuntele ja toista.</p>
  <p class="s" data-h="asiakas" data-fi="Neiti, yksi jääkylmä tuoppi, kiitos!">Moça, um chope bem gelado, por favor!</p>
  <p class="s" data-h="tarjoilija" data-fi="Selvä! Entä naposteltavaksi?">Tá bom! E de tira-gosto?</p>
  <p class="s" data-h="asiakas" data-fi="Onko kanaa?">Tem frango?</p>
  <p class="s" data-h="tarjoilija" data-fi="Voi, kana loppui. On juustoannos.">Ih, acabou o frango. Tem porção de queijo.</p>
  <p class="s" data-h="asiakas" data-fi="No sitten juustoannos.">Então uma porção de queijo.</p>
  <p>Kun jotain ei enää ole, kuulet: <span class="pt">Acabou o frango!</span> (Kana loppui!)</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Botecossa</h3>
    <p class="ohje">Kolmeen ensimmäiseen kohtaan kirjoita puuttuva sana taulun mukaan; suluissa on vihje. Kahteen viimeiseen kirjoita, mitä sanot.</p>
    <div class="aukot">
      <p>(loppui) <span class="pt">No Boteco do Zé, o frango</span> <span class="aukko" data-oikea="acabou"></span>.</p>
      <p>(jaettava annos) <span class="pt">Uma</span> <span class="aukko" data-oikea="porção"></span> <span class="pt">de queijo custa trinta e dois reais.</span></p>
      <p>(naposteltava) <span class="pt">O</span> <span class="aukko" data-oikea="tira-gosto"></span> <span class="pt">do dia é pão de queijo.</span></p>
      <p>Olet botecossa. Tilaa yksi jääkylmä tuoppi: <span class="aukko" data-oikea="Um chope bem gelado.|Um chope gelado.|Me vê um chope bem gelado.|Me vê um chope gelado.|Quero um chope bem gelado.|Quero um chope gelado.|Eu quero um chope bem gelado.|Eu quero um chope gelado.|Queria um chope bem gelado.|Queria um chope gelado.|Eu queria um chope bem gelado.|Eu queria um chope gelado.|Me dá um chope bem gelado.|Me dá um chope gelado.|Me traz um chope bem gelado.|Me traz um chope gelado.|Traz um chope bem gelado.|Traz um chope gelado.|Vou querer um chope bem gelado.|Vou querer um chope gelado.|Eu vou querer um chope bem gelado.|Eu vou querer um chope gelado."></span></p>
      <p>Ystävät nostavat lasinsa. Mitä sanot? <span class="aukko" data-oikea="Saúde!|Saúde, gente!"></span></p>
    </div>
  </div>
</section>

<!-- O5 Comigo: kanssani; com você, com a gente → T5 -->
<section class="osio" data-paikka="festa-rua">
  <h2>Comigo: kanssani; com você, com a gente</h2>
  <p><span class="pt">Com</span> (kanssa) ja <span class="pt">eu</span> sulautuvat: <span class="pt">comigo</span> (kanssani). Muut ovat tavallisia: <span class="pt">com você</span>, <span class="pt">com ele</span>, <span class="pt">com ela</span>, <span class="pt">com a gente</span>, <span class="pt">com vocês</span>. Näin pyydetään mukaan: <span class="pt">Quer dançar comigo?</span> <span class="pt">Vem comigo!</span> Kysy, tuleeko joku mukaan: <span class="pt">Você vem com a gente?</span></p>
  <p>Espanjan <span class="es-sana" lang="es">conmigo</span> on <span class="pt">comigo</span>, mutta espanjan <span class="es-sana" lang="es">contigo</span> on Belo Horizontessa <span class="pt">com você</span>; <span class="pt">contigo</span> kuuluu niille, jotka sanovat <span class="pt">tu</span>, kuten Maia dialogissa sanoo.</p>
  <ul class="esim">
    <li class="s" data-fi="Haluatko tanssia kanssani?">Quer dançar comigo?</li>
    <li class="s" data-fi="Puhuin hänen kanssaan.">Eu falei com ele.</li>
    <li class="s" data-fi="Tuletko meidän kanssamme?">Você vem com a gente?</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t16-2" data-alt="Piirros: illan juhlat sisällä, ikkunasta näkyy hämärtyvä taivas. Katon rajassa on värivalot ja seinällä kaiutin. Marta nostaa toisen kätensä ilmaan ja vetää Jayta kädestä mukaansa, Jay näyttää huolestuneelta, ja Maia nauraa heidän takanaan. Vieressä on lasiovinen kaappi täynnä pulloja, ja pöydällä on kakkua."></figure>
  <p class="s" data-h="maia" data-fi="Tule mukaani, Jay! Mennään tanssimaan!">Vem comigo, Jay! Bora dançar!</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Quer dançar comigo?|Você quer dançar comigo?|Cê quer dançar comigo?|Ocê quer dançar comigo?"><p class="fi">Haluatko tanssia kanssani?</p><p class="s" data-fi="Haluatko tanssia kanssani?">Quer dançar comigo?</p></div>
    <div class="kaanna" data-oikea="Você vem com a gente pro boteco?|Vem com a gente pro boteco?|Cê vem com a gente pro boteco?|Ocê vem com a gente pro boteco?|Você vem com a gente para o boteco?|Vem com a gente para o boteco?|Você vem com a gente ao boteco?|Você vai com a gente pro boteco?|Vai com a gente pro boteco?|Cê vai com a gente pro boteco?|Você vai com a gente para o boteco?|Vai com a gente para o boteco?|Você vem pro boteco com a gente?|Cê vem pro boteco com a gente?|Vem pro boteco com a gente?|Você vai pro boteco com a gente?|Cê vai pro boteco com a gente?|Vai pro boteco com a gente?|Você vai com a gente no boteco?|Cê vai com a gente no boteco?|Vai com a gente no boteco?|Você vem conosco pro boteco?|Vem conosco pro boteco?|Cê vem conosco pro boteco?|Você vem conosco para o boteco?|Vem conosco para o boteco?|Você vem conosco ao boteco?|Você vai conosco pro boteco?|Vai conosco pro boteco?|Você vai conosco para o boteco?|Você vem pro boteco conosco?|Vem pro boteco conosco?|Você vai pro boteco conosco?|Vai pro boteco conosco?"><p class="fi">Tuletko meidän kanssamme botecoon?</p><p class="s" data-fi="Tuletko meidän kanssamme botecoon?">Você vem com a gente pro boteco?</p></div>
    <div class="kaanna" data-oikea="Dancei com a Maia de novo.|Eu dancei com a Maia de novo.|Dancei de novo com a Maia.|Eu dancei de novo com a Maia."><p class="fi">Tanssin taas Maian kanssa. (mennyt aika)</p><p class="s" data-fi="Tanssin taas Maian kanssa.">Dancei com a Maia de novo.</p></div>
  </div>
</section>

<!-- O7 Puhelin: ligar, mandar mensagem, esquecer; kertojan rivi ja Jayn vastaaja → T7 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Puhelin: ligar, mandar mensagem, esquecer</h2>
  <p>Soittaminen on <span class="pt">ligar</span>: <span class="pt">Eu liguei pra Maia</span> (soitin Maialle); <span class="pt">eu</span>-muodossa g → gu kuten <span class="pt">pagar</span> → <span class="pt">paguei</span>. Viesti lähetetään: <span class="pt">mandar mensagem</span>. Ystävä sanoo lopuksi <span class="pt">Me liga!</span> tai <span class="pt">Me manda mensagem!</span> (puheen käsky, jakso 14). Kun jokin unohtuu: <span class="pt">Esqueci o celular!</span></p>
  <p>Espanjan <span class="es-sana" lang="es">llamar</span> on <span class="pt">ligar</span>, <span class="es-sana" lang="es">mandar un mensaje</span> on <span class="pt">mandar mensagem</span> ja <span class="es-sana" lang="es">olvidar</span> on <span class="pt">esquecer</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Soitin Maialle eilen.">Eu liguei pra Maia ontem.</li>
    <li class="s" data-fi="Unohdin kännykän kotiin.">Esqueci o celular em casa.</li>
  </ul>
  <p class="s" data-h="maia" data-fi="Jay, soita minulle tai lähetä viesti!">Jay, me liga ou me manda mensagem!</p>
  <div class="kpl" data-nimi="Kuuntele">
    <p class="s" data-h="kertoja" data-fi="Juhlat loppuivat viideltä. Jay unohti kännykkänsä pöydälle.">A festa acabou às cinco. O Jay esqueceu o celular na mesa.</p>
  </div>
  <p class="ohje">Sunnuntaiaamuna Maia löytää puhelimen. Kuuntele Jayn viisi ääniviestiä. Kuka soitti, mihin aikaan ja mitä tapahtui? Avaa teksti vasta sitten.</p>
  <div class="vastaaja" data-otsikko="Correio de voz · Jay" data-kello="07:30">
    <p data-h="maia" data-aika="03:20" data-fi="Jay, missä olet? Etsin sinua koko juhlista. Soita minulle, jooko?">Jay, cadê você? Eu procurei você na festa toda. Me liga, tá?</p>
    <p data-h="mirela" data-aika="03:45" data-fi="Jay, täällä Mirela. Puhuitko Marcuksen kanssa? Hän suuttui kovasti. Ole varovainen!">Jay, aqui é a Mirela. Você falou com o Marcus? Ele ficou muito bravo. Cuidado!</p>
    <p data-h="mateus" data-aika="04:10" data-fi="Jay, Mateus täällä. Unohdit aurinkolasisi pöydälle. Otin ne talteen sinulle.">Jay, o Mateus falando. Você esqueceu os óculos escuros na mesa. Eu guardei pra você.</p>
    <p data-h="walker" data-aika="05:30" data-fi="Jay, Walker tässä. Juhlat loppuivat. Minä soitin viiteen asti! Palasitko kotiin?">Jay, o Walker aqui. A festa acabou. Eu toquei até as cinco! Você voltou pra casa?</p>
    <p data-h="anderson" data-aika="07:15" data-fi="Jay, huomenta! Heräsin aikaisin ja löysin lippiksen kadunkulmasta. Onko se sinun?">Jay, bom dia! Eu acordei cedo e encontrei um boné na esquina. É seu?</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Puhelin</h3>
    <p class="ohje">Kirjoita verbi <span class="pt">perfeito</span>-muodossa (söin, tanssin) tai se, mitä sanot. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(soittaa; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="liguei"></span> <span class="pt">pra Marina às três.</span> (ligar)</p>
      <p>Pyydä Jayta soittamaan sinulle: <span class="aukko" data-oikea="Me liga!|Me liga, tá?|Me liga, tá bom?|Me liga depois!|Me ligue!|Você me liga?|Cê me liga?|Você me liga, tá?|Cê me liga, tá?|Você pode me ligar?|Cê pode me ligar?|Pode me ligar?" data-lahes="Liga pra mim!|Liga pra mim, tá?|Liga para mim!|Liga pra mim depois!" data-kohde="Me liga!"></span></p>
      <p>Sano Martalle, että aiot lähettää Maialle viestin: <span class="aukko" data-oikea="Vou mandar mensagem pra Maia.|Eu vou mandar mensagem pra Maia.|Vou mandar uma mensagem pra Maia.|Eu vou mandar uma mensagem pra Maia.|Vou mandar mensagem para a Maia.|Eu vou mandar mensagem para a Maia.|Vou mandar uma mensagem para a Maia.|Eu vou mandar uma mensagem para a Maia.|Vou mandar mensagem pra ela.|Eu vou mandar mensagem pra ela.|Vou mandar uma mensagem pra ela.|Eu vou mandar uma mensagem pra ela.|Eu mando mensagem pra Maia.|Mando mensagem pra Maia.|Eu mando uma mensagem pra Maia.|Mando uma mensagem pra Maia.|Eu mando mensagem pra ela.|Mando mensagem pra ela.|Eu mando uma mensagem pra ela.|Mando uma mensagem pra ela."></span></p>
      <p>(unohdin) <span class="aukko" data-oikea="Esqueci"></span> <span class="pt">o celular na festa!</span></p>
    </div>
  </div>
</section>

<!-- O8 Ääntäminen: tavun lopun l → T8 -->
<section class="osio" data-paikka="festa-rua">
  <h2>Ääntäminen: tavun lopun l</h2>
  <p>Tavun lopussa l äännetään Brasiliassa u:na: <span class="pt">Brasil</span> (bra-ZIU), <span class="pt">azul</span>, <span class="pt">mal</span>, <span class="pt">voltou</span> (vou-TOU). Tavun alussa l on tavallinen l: <span class="pt">falar</span>, <span class="pt">ligar</span>. L:ään päättyvä sana on painollinen viimeiseltä tavulta: <span class="pt">espanhol</span>, <span class="pt">Brasil</span>.</p>
  <p>Espanjassa l on aina l (<span class="es-sana" lang="es">español, mal</span>), mutta portugalin <span class="pt">espanhol</span> ja <span class="pt">mal</span> loppuvat u-ääneen.</p>
  <ul class="esim">
    <li class="s">Brasil</li>
    <li class="s">azul</li>
    <li class="s">futebol</li>
    <li class="s">falta</li>
    <li class="s">falar</li>
  </ul>
  <p class="s" data-h="jay" data-fi="Minulla on huono olo, kuule!">Tô mal, sô!</p>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>8. Kuuntele ja kirjoita</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause. Kuuntele, miten tavun lopun l kuulostaa.</p>
    <div class="sanelu" data-puhu="O Jay não voltou da festa."></div>
    <div class="sanelu" data-puhu="Eu liguei pro Brasil ontem."></div>
  </div>
</section>

<!-- O9 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa kysymykseen ääneen. Avaa malli vasta sen jälkeen; oma vastauksesi voi olla toinen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que você comeu ontem?</span></summary>
      <p class="s" data-fi="Söin pão de queijoa ja papuja.">Comi pão de queijo e feijão.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você quer dançar comigo?</span></summary>
      <p class="s" data-fi="Haluan tanssia kanssasi!">Quero dançar com você!</p>
    </details>
  </div>
</section>

<!-- O10 Kulttuuri (kaksi virkettä; pitkä teksti Treinossa) ja loppu -->
<aside class="kulttuuri" data-paikka="clube-da-esquina">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Botecot ja Clube da Esquina</h3>
  <figure class="kuva" data-kuva="clube-da-esquina"></figure>
  <p>Belo Horizontea kutsutaan botecojen pääkaupungiksi, ja täällä syntyi myös muusikkojen ystäväpiiri <span class="pt">Clube da Esquina</span>.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="festa-rua">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l16">
      <li>Osaan kertoa perfektillä, mitä tapahtui: <span class="pt">dancei, comi, abri</span>.</li>
      <li>Osaan sanoa, milloin: <span class="pt">ontem, já, ainda não, faz uma hora</span>.</li>
      <li>Osaan tilata botecossa ja nostaa maljan: <span class="pt">um chope bem gelado, saúde!</span></li>
      <li>Osaan hoitaa puhelinasiat ja pyytää mukaan: <span class="pt">me liga!, esqueci o celular, vem comigo!</span></li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l16-treino, G7): 30 kohdetta jakson sanoista (perfekti 6, boteco 6, milloin 6, puhelin ja comigo 6,
     käännökset 6) + kertaus 10 (l15 6, l13 3, l09 1) = 40. Kaikki kirjoitetaan. Tottakain arvio l16: liitteen
     vastausvaihtoehdot; Tr17:ssä há-vihje kehotteessa. Ei arvioitu: teemasanasto, kotitehtävä ja kulttuuri (lopussa). */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 15, 13 ja 9 sanoja; sivun lopussa ovat teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio" data-paikka="festa-rua">
  <h2>Jakso 16: perfekti, boteco ja puhelin</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Perfekti</h3>
    <p class="ohje">Kirjoita verbi <span class="pt">perfeito</span>-muodossa (söin, tanssin). Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="dancei"></span> <span class="pt">muito na festa.</span> (dançar)</p>
      <p><span class="pt">O Jay</span> <span class="aukko" data-oikea="esqueceu"></span> <span class="pt">o celular na mesa.</span> (esquecer)</p>
      <p><span class="pt">A festa</span> <span class="aukko" data-oikea="acabou"></span> <span class="pt">às cinco.</span> (acabar)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="liguei"></span> <span class="pt">pra Maia às três.</span> (ligar)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="paguei"></span> <span class="pt">a conta, moço.</span> (pagar)</p>
      <p><span class="pt">A gente</span> <span class="aukko" data-oikea="abriu"></span> <span class="pt">a cerveja às dez.</span> (abrir)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Botecossa</h3>
    <p class="ohje">Kirjoita sana sanapankista; taivuta sitä tarvittaessa. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="boteco, porção, tira-gosto, chope, gelado, saúde, festa, comigo">
      <p>(kuppila) <span class="pt">Bora pro</span> <span class="aukko" data-oikea="boteco"></span> <span class="pt">da esquina?</span></p>
      <p><span class="pt">Moço, mais uma</span> <span class="aukko" data-oikea="porção"></span> <span class="pt">de mandioca!</span></p>
      <p><span class="pt">Pão de queijo é um ótimo</span> <span class="aukko" data-oikea="tira-gosto"></span>.</p>
      <p><span class="pt">Mais um</span> <span class="aukko" data-oikea="chope"></span> <span class="pt">bem gelado, moço!</span></p>
      <p><span class="pt">A cerveja tá bem</span> <span class="aukko" data-oikea="gelada"></span>.</p>
      <p><span class="aukko" data-oikea="Saúde"></span><span class="pt">, gente! Feliz Natal!</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Milloin?</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(eilen) <span class="aukko" data-oikea="Ontem"></span> <span class="pt">à noite a gente dançou na rua.</span></p>
      <p>(viime) <span class="pt">No mês</span> <span class="aukko" data-oikea="passado"></span> <span class="pt">eu comecei a estudar português.</span></p>
      <p>(jo) <span class="pt">Obrigado, eu</span> <span class="aukko" data-oikea="já"></span> <span class="pt">comi!</span></p>
      <p>(ei vielä) – <span class="pt">O Jay voltou?</span> – <span class="aukko" data-oikea="Ainda não|Não, ainda não|Ainda não voltou|Não, ainda não voltou|Ele ainda não voltou"></span>!</p>
      <p>(aikaa sitten; puhekielen sana, ei <span class="pt">há</span>) <span class="pt">A Maia ligou</span> <span class="aukko" data-oikea="faz" data-lahes="há" data-kohde="faz"></span> <span class="pt">dois dias.</span></p>
      <p>(taas) <span class="pt">Você esqueceu o celular</span> <span class="aukko" data-oikea="de novo"></span>?</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Puhelin ja comigo</h3>
    <p class="ohje">Kirjoita oikea sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(kanssani) <span class="pt">Vem</span> <span class="aukko" data-oikea="comigo"></span> <span class="pt">pro boteco!</span></p>
      <p>(ligar; hän) <span class="pt">A Maia</span> <span class="aukko" data-oikea="ligou"></span> <span class="pt">pro Jay às três.</span></p>
      <p>(esquecer; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="esqueci"></span> <span class="pt">a chave em casa.</span></p>
      <p>(acabar) <span class="pt">Uai, o pão de queijo</span> <span class="aukko" data-oikea="acabou"></span>?</p>
      <p>(lähettää viesti; perusmuoto) <span class="pt">Eu vou</span> <span class="aukko" data-oikea="mandar mensagem|mandar uma mensagem"></span> <span class="pt">pra Marta.</span></p>
      <p>(dançar; he) <span class="pt">Eles</span> <span class="aukko" data-oikea="dançaram"></span> <span class="pt">a noite toda.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Já comi, obrigado.|Já comi, obrigada.|Eu já comi, obrigado.|Eu já comi, obrigada.|Obrigado, já comi.|Obrigada, já comi.|Obrigado, eu já comi.|Obrigada, eu já comi.|Obrigado, mas já comi.|Obrigada, mas já comi.|Obrigado, mas eu já comi.|Obrigada, mas eu já comi."><p class="fi">Söin jo, kiitos.</p><p class="s" data-fi="Söin jo, kiitos.">Já comi, obrigado.</p></div>
    <div class="kaanna" data-oikea="Ontem eu liguei pra Maia.|Ontem liguei pra Maia.|Eu liguei pra Maia ontem.|Liguei pra Maia ontem.|Liguei ontem pra Maia.|Eu liguei ontem pra Maia.|Ontem eu liguei para a Maia.|Ontem liguei para a Maia.|Eu liguei para a Maia ontem.|Liguei para a Maia ontem.|Ontem eu liguei pra ela.|Ontem liguei pra ela.|Eu liguei pra ela ontem.|Liguei pra ela ontem."><p class="fi">Eilen soitin Maialle.</p><p class="s" data-fi="Eilen soitin Maialle.">Ontem eu liguei pra Maia.</p></div>
    <div class="kaanna" data-oikea="A festa acabou faz uma hora.|Acabou a festa faz uma hora.|Acabou a festa faz 1 hora.|Acabou a festa há uma hora.|Faz uma hora que a festa acabou.|A festa acabou faz 1 hora.|Faz 1 hora que a festa acabou.|A festa acabou há uma hora.|A festa acabou há 1 hora."><p class="fi">Juhla loppui tunti sitten.</p><p class="s" data-fi="Juhla loppui tunti sitten.">A festa acabou faz uma hora.</p></div>
    <div class="kaanna" data-oikea="Esqueci o celular em casa.|Eu esqueci o celular em casa.|Esqueci meu celular em casa.|Eu esqueci meu celular em casa.|Esqueci o meu celular em casa.|Eu esqueci o meu celular em casa.|Esqueci o celular lá em casa.|Eu esqueci o celular lá em casa."><p class="fi">Unohdin kännykän kotiin.</p><p class="s" data-fi="Unohdin kännykän kotiin.">Esqueci o celular em casa.</p></div>
    <div class="kaanna" data-oikea="Um chope bem gelado e uma porção de queijo.|Me traz um chope bem gelado e uma porção de queijo.|Me traz um chope gelado e uma porção de queijo.|Vou querer um chope bem gelado e uma porção de queijo.|Vou querer um chope gelado e uma porção de queijo.|Eu vou querer um chope bem gelado e uma porção de queijo.|Eu vou querer um chope gelado e uma porção de queijo.|Um chope gelado e uma porção de queijo.|Uma porção de queijo e um chope bem gelado.|Uma porção de queijo e um chope gelado.|Quero um chope bem gelado e uma porção de queijo.|Quero um chope gelado e uma porção de queijo.|Eu quero um chope bem gelado e uma porção de queijo.|Eu quero um chope gelado e uma porção de queijo.|Queria um chope bem gelado e uma porção de queijo.|Queria um chope gelado e uma porção de queijo.|Eu queria um chope bem gelado e uma porção de queijo.|Eu queria um chope gelado e uma porção de queijo.|Me vê um chope bem gelado e uma porção de queijo.|Me vê um chope gelado e uma porção de queijo.|Me dá um chope bem gelado e uma porção de queijo.|Me dá um chope gelado e uma porção de queijo."><p class="fi">Yksi jääkylmä tuoppi ja juustoannos.</p><p class="s" data-fi="Yksi jääkylmä tuoppi ja juustoannos.">Um chope bem gelado e uma porção de queijo.</p></div>
    <div class="kaanna" data-oikea="No sábado passado eu dancei com a Maia.|No sábado passado dancei com a Maia.|Sábado passado eu dancei com a Maia.|Sábado passado dancei com a Maia.|Eu dancei com a Maia no sábado passado.|Dancei com a Maia no sábado passado.|Eu dancei com a Maia sábado passado.|Dancei com a Maia sábado passado."><p class="fi">Viime lauantaina tanssin Maian kanssa.</p><p class="s" data-fi="Viime lauantaina tanssin Maian kanssa.">No sábado passado eu dancei com a Maia.</p></div>
  </div>
</section>

<section class="osio" data-paikka="bh-bairro">
  <h2>Kertaus: jaksot 15, 13 ja 9</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Kotona ja juhlapöydässä (jakso 15)</h3>
    <p class="ohje">Kirjoita oikea sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(vir, puhe) <span class="aukko" data-oikea="Vem"></span> <span class="pt">cá, Maia!</span></p>
      <p>(lasi) <span class="pt">Me dá um</span> <span class="aukko" data-oikea="copo"></span>?</p>
      <p>(kylläinen; Jay) – <span class="pt">Mais farofa?</span> – <span class="pt">Não, obrigado. Tô</span> <span class="aukko" data-oikea="satisfeito"></span>.</p>
      <p>(hoidan sen) – <span class="pt">Quem traz as cadeiras?</span> – <span class="aukko" data-oikea="Pode deixar"></span><span class="pt">, eu trago!</span></p>
      <p>(jääkaappi) <span class="pt">O chope tá na</span> <span class="aukko" data-oikea="geladeira"></span>.</p>
      <p>(varo!) <span class="aukko" data-oikea="Cuidado"></span> <span class="pt">com o chope, Jay!</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Päivä ja sää (jaksot 13 ja 9)</h3>
    <p class="ohje">Kirjoita oikea sana tai muoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(acordar, preesens) <span class="pt">No domingo eu</span> <span class="aukko" data-oikea="acordo"></span> <span class="pt">às dez.</span></p>
      <p>(kaikki ihmiset) <span class="aukko" data-oikea="Todo mundo"></span> <span class="pt">gosta de pão de queijo.</span></p>
      <p>(dormir, preesens) <span class="pt">No domingo eu sempre</span> <span class="aukko" data-oikea="durmo"></span> <span class="pt">muito.</span></p>
      <p>(kuumuus, helle) <span class="pt">Hoje tá muito</span> <span class="aukko" data-oikea="calor"></span><span class="pt">! Bora tomar um chope?</span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: juhla, boteco ja puhelin</h2>
  <div class="teema" data-otsikko="Juhla, boteco ja puhelin" data-sanat="festa,dançar,comigo,boteco,chope,gelado,porção,tira-gosto,saúde,ontem,passado,já,ainda não,de novo,faz uma hora,ligar,mandar mensagem,esquecer,acabar"></div>
</section>

<section class="osio" data-paikka="bh-bairro">
  <div class="kotitehtava" data-id="l16">
    <h3>Kotitehtävä</h3>
    <p>Jätä ystävälle ääniviesti: mitä teit eilen tai viime viikonloppuna? Käytä ainakin kolmea verbiä <span class="pt">perfeito</span>-muodossa (söin, tanssin) ja yhtä aikasanaa (<span class="pt">ontem</span>, <span class="pt">já</span>, <span class="pt">faz</span>). Kentissä on malli; teksti tallentuu tähän selaimeen. Sano viesti lopuksi ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l16-viesti" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">A minha mensagem de voz</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Oi!</span> <input name="kenelle" placeholder="Oi, Maia!"></label>
        <label><span class="pt">Ontem eu…</span> <input name="eilen" placeholder="Ontem eu dancei muito."></label>
        <label><span class="pt">Depois eu…</span> <input name="sitten" placeholder="Depois eu comi pão de queijo e bebi um chope bem gelado."></label>
        <label><span class="pt">Você…?</span> <input name="kysymys" placeholder="Você gostou da festa?"></label>
        <label><span class="pt">No fim</span> <input name="loppu" placeholder="Esqueci o celular na mesa. Me liga! Tchau!"></label>
      </div>
    </div>
  </div>
</section>

<!-- Kulttuuri (pitkä teksti; oppitunnilla kaksi virkettä) -->
<aside class="kulttuuri" data-paikka="clube-da-esquina">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Botecot ja Clube da Esquina</h3>
  <figure class="kuva" data-kuva="clube-da-esquina"></figure>
  <p><b>Boteco</b> (myös <span class="pt">botequim</span>) on Brasiliassa tavallinen, vaatimaton kulmakuppila. Siellä istutaan pöydän ääressä, juodaan kylmää olutta ja syödään pieniä annoksia, joita sanotaan nimellä <span class="pt">petisco</span> tai <span class="pt">tira-gosto</span>. Olut tarjoillaan usein tuoppina, jota sanotaan <span class="pt">chope</span>. Belo Horizontea kutsutaan usein ”botecojen pääkaupungiksi”, ja kaupungissa on lukematon määrä pieniä, perheyritysten pitämiä botecoja.</p>
  <p><b>Clube da Esquina</b> (”kulmakerho”) oli 1960- ja 1970-lukujen vaihteessa Belo Horizontessa syntynyt muusikkojen ystäväpiiri. Siihen kuuluivat muun muassa Milton Nascimento, Lô Borges ja Beto Guedes. Nimi tulee kadunkulmasta Santa Terezan kaupunginosassa, jossa ystävät kokoontuivat soittamaan ja juttelemaan. Vuonna 1972 ilmestyi samanniminen kaksoislevy. Musiikki yhdistää brasilialaista laulua, jazzia ja rockia, ja se tunnetaan koko Brasiliassa.</p>
  <p><b>Tarinassa:</b> Walker on soittanut Clube da Esquinan kappaleita huuliharpulla jo vuosia. Brasiliassa huuliharppua kutsutaan nimellä <span class="pt">gaita de boca</span>, ”suun gaita”.</p>
</aside>
`
});
