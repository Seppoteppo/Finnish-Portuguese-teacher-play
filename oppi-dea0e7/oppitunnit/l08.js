/* Jakso 8: Asunnon etsintä Purjolle. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet (aa = suomalaisin kirjaimin, ipa = kansainvälinen) noudattavat Belo Horizonten ääntämystä.
   Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l08 ja sen ”Tottakain arvio l08”; sanat docs/UUDISTUS_TREMBAO_SANAT.md,
   l08): opetuslohkot O1–O10, kunkin perässä tehtävä T1–T8 (kaikki kirjoitettavia), Treino-sivu kentässä treino. Dialogin
   20 äänitettyä repliikkiä ennallaan; uudet repliikit: kertoja ensimmäisen kertojan repliikin jälkeen (andar), Maia viimeisenä
   (morar, ali, pertim). Pohjapiirroksen grid-area-tyylit ovat komponentin vaatimia (assets/komponentit.js pohjapiirros). */
Kurssi.lisaa({
  id: 'l08',
  lyhyt: '8',
  jakso: 'Jakso 8',
  otsikko: 'Asunto ja paikat: este, esse, aquele',
  lahde: 'Aihe: asunto, huoneet, osoite · Kielioppi: preferir, ver, pedir; este/esse/aquele; aqui/aí/ali/lá · Ääntäminen: r',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, opettelee portugalia' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti, eläkkeellä oleva sosiaalityöntekijä' }
  },

  aiheet: ['koti', 'paikka', 'kaupunki', 'raha'],
  uudistettu: true,

  /* Jäädytetyt 25 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l08). Avaimet lá (k01), chave ja morar (l04), cozinha (l00) ja
     sofá (l02) ovat jo aiemmissa tiedostoissa; terceiro ja primeiro ovat l09:ssä (tässä ilmauksina terceiro andar ja
     primeiro andar). */
  sanasto: [
    'apartamento', 'quarto', 'chuveiro', 'prédio', 'andar', 'aluguel', 'bairro', 'perto', 'longe', 'preferir', 'ver', 'pedir',
    'aquele', 'aí', 'lá', 'ali', 'cadê', 'chave', 'senha', 'morar', 'rua', 'cozinha', 'sala', 'sofá', 'endereço'
  ],

  sanat: {
  // <SANAT>
    // paikat
    'kallio': { kieli: 'fi', fi: 'Kallio (Helsingin kaupunginosa)', aa: 'KAL-li-o', ipa: '[ˈkɑlːio]', sl: 'paikan nimi', huom: 'suomalainen nimi, ”kallio” = rocha' },
    'sörnäinen': { kieli: 'fi', fi: 'Sörnäinen (Helsingin kaupunginosa)', aa: 'SÖR-nä-i-nen', ipa: '[ˈsørnæinen]', sl: 'paikan nimi', huom: 'suomalainen nimi' },
    // asunto
    'apartamento': { fi: 'asunto, kerrostaloasunto', aa: 'a-pah-ta-MẼ-tu', ipa: '[apahtaˈmẽtu]', sl: 'substantiivi, maskuliini' },
    'sala': { fi: 'olohuone; sali', aa: 'SA-la', ipa: '[ˈsalɐ]', sl: 'substantiivi, feminiini' },
    'quarto': { fi: 'makuuhuone, huone', aa: 'KUAH-tu', ipa: '[ˈkwahtu]', sl: 'substantiivi, maskuliini', huom: 'espanjassa cuarto = huone; portugalin {quarto} on tavallisesti makuuhuone' },
    'quartos': { fi: 'makuuhuoneet', aa: 'KUAH-tus', ipa: '[ˈkwahtus]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {quarto}' },
    'banheiro': { fi: 'kylpyhuone, wc', aa: 'bã-NJEI-ru', ipa: '[bɐ̃ˈɲejɾu]', sl: 'substantiivi, maskuliini', huom: 'Brasiliassa wc ja kylpyhuone ovat samassa sanassa' },
    'varanda': { fi: 'parveke, terassi', aa: 'va-RÃ-da', ipa: '[vaˈɾɐ̃dɐ]', sl: 'substantiivi, feminiini', huom: 'ei {balcão}!' },
    'balcão': { fi: 'tiski, myymäläpöytä', aa: 'bau-KÃU', ipa: '[bawˈkɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'ANSA! Espanjan balcón = parveke. Portugaliksi parveke = {varanda}' },
    'corredor': { fi: 'käytävä', aa: 'ko-he-DOH', ipa: '[koheˈdoh]', sl: 'substantiivi, maskuliini' },
    'cômodo': { fi: 'huone (talon sisällä)', aa: 'KÕ-mo-du', ipa: '[ˈkõmodu]', sl: 'substantiivi, maskuliini' },
    'janela': { fi: 'ikkuna', aa: 'zha-NE-la', ipa: '[ʒaˈnɛlɐ]', sl: 'substantiivi, feminiini' },
    'porta': { fi: 'ovi', aa: 'POH-ta', ipa: '[ˈpɔhtɐ]', sl: 'substantiivi, feminiini' },
    'prédio': { fi: 'kerrostalo, rakennus', aa: 'PRE-diu', ipa: '[ˈpɾɛdʒju]', sl: 'substantiivi, maskuliini' },
    'andar': { fi: 'kerros', aa: 'ã-DAH', ipa: '[ɐ̃ˈdah]', sl: 'substantiivi, maskuliini', huom: 'Brasiliassa kerrokset lasketaan katutason ({térreo}) yläpuolelta: {primeiro andar} = Suomen 2. kerros. Myös verbi: andar = kävellä' },
    'aluguel': { fi: 'vuokra', aa: 'a-lu-GEU', ipa: '[aluˈɡɛw]', sl: 'substantiivi, maskuliini', huom: 'espanjaksi alquiler' },
    'alugar': { fi: 'vuokrata', aa: 'a-lu-GAH', ipa: '[aluˈɡah]', sl: 'verbi, perusmuoto' },
    'vizinho': { fi: 'naapuri', aa: 'vi-ZĨ-nju', ipa: '[viˈzĩɲu]', sl: 'substantiivi, maskuliini' },
    'bairro': { fi: 'kaupunginosa', aa: 'BAI-hu', ipa: '[ˈbajhu]', sl: 'substantiivi, maskuliini' },
    'jardim': { fi: 'puutarha, piha', aa: 'zhah-DĨ', ipa: '[ʒahˈdʒĩ]', sl: 'substantiivi, maskuliini' },
    'parque': { fi: 'puisto', aa: 'PAH-ki', ipa: '[ˈpahki]', sl: 'substantiivi, maskuliini' },
    'metrô': { fi: 'metro', aa: 'me-TRO', ipa: '[meˈtɾo]', sl: 'substantiivi, maskuliini' },
    'farmácia': { fi: 'apteekki', aa: 'fah-MA-sja', ipa: '[fahˈmasjɐ]', sl: 'substantiivi, feminiini' },
    'barato': { fi: 'halpa', aa: 'ba-RA-tu', ipa: '[baˈɾatu]', sl: 'adjektiivi', huom: 'vastakohta {caro}' },
    'mais barato': { fi: 'halvempi', aa: 'MAIZ ba-RA-tu', ipa: '[majz baˈɾatu]', sl: 'ilmaus' },
    'nova': { fi: 'uusi (feminiinisanan edellä)', aa: 'NO-va', ipa: '[ˈnɔvɐ]', sl: 'adjektiivi', huom: 'maskuliini {novo}' },
    // verbit
    'procura': { fi: 'etsii; etsit', aa: 'pro-KU-ra', ipa: '[pɾoˈkuɾɐ]', sl: 'verbi {procurar}' },
    'falam': { fi: '(he) puhuvat', aa: 'FA-lãu', ipa: '[ˈfalɐ̃w]', sl: 'verbi {falar}' },
    'entende': { fi: 'ymmärtää; ymmärrät', aa: 'ẽ-TẼ-di', ipa: '[ẽˈtẽdʒi]', sl: 'verbi {entender}' },
    'abre': { fi: 'avaa; avaat', aa: 'A-bri', ipa: '[ˈabɾi]', sl: 'verbi {abrir}' },
    'quero': { fi: '(minä) haluan', aa: 'KE-ru', ipa: '[ˈkɛɾu]', sl: 'verbi {querer}' },
    'gosta': { fi: 'pitää; pidät', aa: 'GOS-ta', ipa: '[ˈɡɔstɐ]', sl: 'verbi {gostar}', huom: '{gostar} {de} + substantiivi' },
    'mora': { fi: 'asuu; asut', aa: 'MO-ra', ipa: '[ˈmɔɾɐ]', sl: 'verbi {morar}' },
    'moro': { fi: '(minä) asun', aa: 'MO-ru', ipa: '[ˈmɔɾu]', sl: 'verbi {morar}' },
    'fica': { fi: 'sijaitsee; jää', aa: 'FI-ka', ipa: '[ˈfikɐ]', sl: 'verbi {ficar}', huom: 'onde fica? = missä se on?' },
    'pergunto': { fi: '(minä) kysyn', aa: 'peh-GŨ-tu', ipa: '[pehˈɡũtu]', sl: 'verbi {perguntar}' },
    'pede': { fi: 'pyytää; tilaa', aa: 'PE-di', ipa: '[ˈpɛdʒi]', sl: 'verbi {pedir}' },
    'pedindo': { fi: 'pyytämässä', aa: 'pe-DĨ-du', ipa: '[peˈdʒĩdu]', sl: 'gerúndio, verbi {pedir}' },
    'pedem': { fi: '(he) pyytävät', aa: 'PE-dẽi', ipa: '[ˈpɛdẽj]', sl: 'verbi {pedir}' },
    'pedimos': { fi: '(me) pyydämme', aa: 'pe-DI-mus', ipa: '[peˈdʒimus]', sl: 'verbi {pedir}' },
    'peço': { fi: '(minä) pyydän; tilaan', aa: 'PE-su', ipa: '[ˈpɛsu]', sl: 'verbi {pedir}', huom: 'muista ç: kuuluu s' },
    'prefiro': { fi: '(minä) pidän parempana', aa: 'pre-FI-ru', ipa: '[pɾeˈfiɾu]', sl: 'verbi {preferir}', huom: 'espanjassa prefiero' },
    'prefere': { fi: 'pitää parempana', aa: 'pre-FE-ri', ipa: '[pɾeˈfɛɾi]', sl: 'verbi {preferir}' },
    'preferimos': { fi: '(me) pidämme parempana', aa: 'pre-fe-RI-mus', ipa: '[pɾefeˈɾimus]', sl: 'verbi {preferir}' },
    'preferem': { fi: '(he) pitävät parempana', aa: 'pre-FE-rẽi', ipa: '[pɾeˈfɛɾẽj]', sl: 'verbi {preferir}' },
    'vejo': { fi: '(minä) näen; (minä) katson (elokuvaa, televisiota)', aa: 'VE-zhu', ipa: '[ˈveʒu]', sl: 'verbi {ver}', huom: 'espanjassa veo' },
    'vê': { fi: 'näkee; näet; katsoo, katsot (elokuvaa, televisiota)', aa: 'VE', ipa: '[ve]', sl: 'verbi {ver}' },
    'vemos': { fi: '(me) näemme', aa: 'VE-mus', ipa: '[ˈvemus]', sl: 'verbi {ver}' },
    'veem': { fi: '(he) näkevät', aa: 'VE-ẽi', ipa: '[ˈveẽj]', sl: 'verbi {ver}' },
    'perguntar': { fi: 'kysyä', aa: 'peh-gũ-TAH', ipa: '[pehɡũˈtah]', sl: 'verbi, perusmuoto', huom: 'ei {pedir}!' },
    'quantos': { fi: 'kuinka monta (maskuliini monikko)', aa: 'KUÃ-tus', ipa: '[ˈkwɐ̃tus]', sl: 'kysymyssana' },
    // osoitesanat
    'essa': { fi: 'tuo, se (feminiinisanan edellä)', aa: 'E-sa', ipa: '[ˈɛsɐ]', sl: 'osoitepronomini', huom: 'maskuliini {esse}' },
    'aquela': { fi: 'tuo tuolla (feminiinisanan edellä)', aa: 'a-KE-la', ipa: '[aˈkɛlɐ]', sl: 'osoitepronomini', huom: 'feminiini; perusmuoto {aquele}' },
    'neste': { fi: 'tässä (maskuliinisanan edellä)', aa: 'NES-tsi', ipa: '[ˈnestʃi]', sl: 'prepositio + osoitesana', huom: '{em} + {este}' },
    'nesta': { fi: 'tässä (feminiinisanan edellä)', aa: 'NES-ta', ipa: '[ˈnɛstɐ]', sl: 'prepositio + osoitesana', huom: '{em} + {esta}' },
    'nesse': { fi: 'tuossa (maskuliinisanan edellä)', aa: 'NE-si', ipa: '[ˈnesi]', sl: 'prepositio + osoitesana', huom: '{em} + {esse}' },
    'nessa': { fi: 'tuossa (feminiinisanan edellä)', aa: 'NE-sa', ipa: '[ˈnɛsɐ]', sl: 'prepositio + osoitesana', huom: '{em} + {essa}' },
    'naquele': { fi: 'tuossa tuolla (maskuliinisanan edellä)', aa: 'na-KE-li', ipa: '[naˈkeli]', sl: 'prepositio + osoitesana', huom: '{em} + {aquele}' },
    'naquela': { fi: 'tuossa tuolla (feminiinisanan edellä)', aa: 'na-KE-la', ipa: '[naˈkɛlɐ]', sl: 'prepositio + osoitesana', huom: '{em} + {aquela}' },
    'deste': { fi: 'tämän (maskuliinisanan edellä)', aa: 'DES-tsi', ipa: '[ˈdestʃi]', sl: 'prepositio + osoitesana', huom: '{de} + {este}' },
    'desta': { fi: 'tämän (feminiinisanan edellä)', aa: 'DES-ta', ipa: '[ˈdɛstɐ]', sl: 'prepositio + osoitesana', huom: '{de} + {esta}' },
    'desse': { fi: 'tuosta; tuon (maskuliinisanan edellä)', aa: 'DE-si', ipa: '[ˈdesi]', sl: 'prepositio + osoitesana', huom: '{de} + {esse}' },
    'dessa': { fi: 'tuon (feminiinisanan edellä)', aa: 'DE-sa', ipa: '[ˈdɛsɐ]', sl: 'prepositio + osoitesana', huom: '{de} + {essa}' },
    'daquele': { fi: 'tuon tuolla (maskuliinisanan edellä)', aa: 'da-KE-li', ipa: '[daˈkeli]', sl: 'prepositio + osoitesana', huom: '{de} + {aquele}' },
    'daquela': { fi: 'tuon tuolla (feminiinisanan edellä)', aa: 'da-KE-la', ipa: '[daˈkɛlɐ]', sl: 'prepositio + osoitesana', huom: '{de} + {aquela}' },
    'ali': { fi: 'tuolla (näkyvissä)', aa: 'a-LI', ipa: '[aˈli]', sl: 'adverbi', huom: 'vrt. {aqui}, {aí}, {lá}' },
    'cá': { fi: 'täällä (puhekieli)', aa: 'KA', ipa: '[ka]', sl: 'adverbi', huom: 'sama kuin {aqui}' },
    'daqui': { fi: 'täältä', aa: 'da-KI', ipa: '[daˈki]', sl: 'adverbi', huom: '{de} + {aqui}' },
    'dali': { fi: 'tuolta', aa: 'da-LI', ipa: '[daˈli]', sl: 'adverbi', huom: '{de} + {ali}' },
    'corro': { fi: '(minä) juoksen', aa: 'KO-hu', ipa: '[ˈkohu]', sl: 'verbi {correr}' },
    'coro': { fi: 'kuoro', aa: 'KO-ru', ipa: '[ˈkoɾu]', sl: 'substantiivi, maskuliini' },
    'em cima': { fi: 'päällä, yläpuolella; ylhäällä', aa: 'ẽi SĨ-ma', ipa: '[ẽj ˈsĩmɐ]', sl: 'ilmaus', huom: 'vastakohta {embaixo}' },

    // uudistus 14.12.2026: jakson sanat ja kuplat, joilla ei ollut omaa merkintää missään oppitunnissa
    'chuveiro': { fi: 'suihku', aa: 'shu-VEI-ru', ipa: '[ʃuˈvejɾu]', sl: 'substantiivi, maskuliini', huom: 'Brasiliassa usein sähkösuihku' },
    'perto': { fi: 'lähellä', aa: 'PEH-tu', ipa: '[ˈpɛhtu]', sl: 'adverbi', huom: 'paikan kanssa {perto de}: perto de você = sinun lähelläsi; vastakohta {longe}. ANSA: espanjan cerca on portugaliksi perto' },
    'longe': { fi: 'kaukana', aa: 'LÕ-zhi', ipa: '[ˈlõʒi]', sl: 'adverbi', huom: 'paikan kanssa {longe de}; É longe? = Onko se kaukana?; espanjaksi lejos' },
    'aqui perto': { fi: 'tässä lähellä', aa: 'a-KI PEH-tu', ipa: '[aˈki ˈpɛhtu]', sl: 'ilmaus', huom: '{aqui} + {perto}' },
    'preferir': { fi: 'pitää parempana, ottaa mieluummin', aa: 'pre-fe-RIH', ipa: '[pɾefeˈɾih]', sl: 'verbi, perusmuoto', huom: 'minä-muoto {prefiro}; muut kuten -ir-verbit: {prefere}, {preferimos}, {preferem}' },
    'ver': { fi: 'nähdä; (puheessa) katsoa', aa: 'VEH', ipa: '[veh]', sl: 'verbi, perusmuoto', huom: 'epäsäännöllinen: eu {vejo}, você {vê}, nós {vemos}, eles {veem}; ver TV = katsoa televisiota' },
    'pedir': { fi: 'pyytää; tilata', aa: 'pe-DIH', ipa: '[peˈdʒih]', sl: 'verbi, perusmuoto', huom: 'minä-muoto {peço}; pedir um Uber = tilata Uber-kyyti. Kysyä on {perguntar}' },
    'aquele': { fi: 'tuo (tuolla, kaukana meistä molemmista)', aa: 'a-KE-li', ipa: '[aˈkeli]', sl: 'osoitepronomini', huom: 'feminiini {aquela}; usein paikkasanan kanssa: aquele prédio lá = tuo talo tuolla. Em ja de sulautuvat: {naquele}, {daquele}, samoin {neste}, {desse}. Asiasta ilman nimeä {isso}, kaukana {aquilo}' },
    'aquilo': { fi: 'tuo (asia tuolla kaukana)', aa: 'a-KI-lu', ipa: '[aˈkilu]', sl: 'osoitepronomini (ei sukua)', huom: 'kuten {isso}, mutta kaukana: O que é aquilo? = Mikä tuo tuolla on?' },
    'aí': { fi: 'siinä, siellä (sinun luonasi)', aa: 'a-I', ipa: '[aˈi]', sl: 'adverbi', huom: 'vrt. {aqui}, {ali}, {lá}; {tá aí} = siinähän se on' },
    'tá aí': { fi: 'siinähän se on (sinun luonasi)', aa: 'TA a-I', ipa: '[ta aˈi]', sl: 'ilmaus, puhekieli', huom: '{tá} = {está}; tavallinen vastaus kysymykseen {cadê}' },
    'cadê': { fi: 'missä on…? (puhekieltä)', aa: 'ka-DE', ipa: '[kaˈde]', sl: 'kysymyssana, puhekieli', huom: 'kun etsit jotain, jonka pitäisi olla tässä: Cadê a chave? = Missä avain on?' },
    'senha': { fi: 'salasana; PIN-koodi; (pankissa, apteekissa) vuoronumero', aa: 'SẼ-nja', ipa: '[ˈsẽɲɐ]', sl: 'substantiivi, feminiini', huom: 'a senha do wi-fi = wifin salasana' },
    'wi-fi': { fi: 'wifi, langaton verkko', aa: 'uai-FAI', ipa: '[wajˈfaj]', sl: 'substantiivi, maskuliini; kansainvälinen tuotenimi', huom: 'Wi-Fi on alun perin tuotenimi; kirjoitetaan myös wifi' },
    // Oma merkintä tälle sivulle: ver-verbin gerundi (l04:n ensimmäinen merkintä on homografi eu vendo = myyn). Ääntämys sama.
    'vendo': { fi: 'näkemässä, katsomassa', aa: 'VẼ-du', ipa: '[ˈvẽdu]', sl: 'gerúndio, verbi {ver}', huom: 'tá vendo = näet parhaillaan; sama kirjoitusasu kuin eu vendo = myyn' },
    'rua': { fi: 'katu', aa: 'HU-a', ipa: '[ˈhuɐ]', sl: 'substantiivi, feminiini', huom: 'osoitteessa ensin katu ja numero: Rua da Bahia, trezentos' },
    'endereço': { fi: 'osoite', aa: 'ẽ-de-RE-su', ipa: '[ẽdeˈɾesu]', sl: 'substantiivi, maskuliini', huom: 'Qual é o seu endereço? = Mikä on osoitteesi?' },
    'moramos': { fi: '(me) asumme', aa: 'mo-RÃ-mus', ipa: '[moˈɾɐ̃mus]', sl: 'verbi {morar}' },
    'em que': { fi: 'missä, millä (kysymyksessä sanan edellä): em que bairro? = missä kaupunginosassa?', aa: 'ẽi KI', ipa: '[ẽj ki]', sl: 'kysymysilmaus', huom: '{em} + {que}' },
    'por mês': { fi: 'kuukaudessa', aa: 'POH MES', ipa: '[poh ˈmes]', sl: 'ilmaus', huom: '{por} + {mês}: mil reais por mês = tuhat realia kuukaudessa' },
    'térreo': { fi: 'katutaso, pohjakerros', aa: 'TE-hiu', ipa: '[ˈtɛhju]', sl: 'substantiivi, maskuliini', huom: 'kerrokset lasketaan tämän yläpuolelta: {primeiro andar} = Suomen 2. kerros' },
    'primeiro andar': { fi: 'Suomen 2. kerros (kirjaimellisesti ensimmäinen kerros)', aa: 'pri-MEI-ru ã-DAH', ipa: '[pɾiˈmejɾu ɐ̃ˈdah]', sl: 'ilmaus', huom: 'kerrokset lasketaan katutason ({térreo}) yläpuolelta; {primeiro} = ensimmäinen' },
    'terceiro andar': { fi: 'Suomen 4. kerros (kirjaimellisesti kolmas kerros)', aa: 'teh-SEI-ru ã-DAH', ipa: '[tehˈsejɾu ɐ̃ˈdah]', sl: 'ilmaus', huom: 'Brasiliassa kerrokset lasketaan katutason ({térreo}) yläpuolelta; {terceiro} = kolmas' },
    'nada': { fi: 'ei mitään; (kieltolauseessa) mitään', aa: 'NA-da', ipa: '[ˈnadɐ]', sl: 'pronomini', huom: 'não entende nada = ei ymmärrä mitään; espanjaksi sama' },
    'pergunta': { fi: 'kysyy; kysyt', aa: 'peh-GŨ-ta', ipa: '[pehˈɡũtɐ]', sl: 'verbi {perguntar}', huom: 'substantiivina a pergunta = kysymys' },
    'lugar': { fi: 'paikka', aa: 'lu-GAH', ipa: '[luˈɡah]', sl: 'substantiivi, maskuliini' },
    'embaixo': { fi: 'alhaalla; alla', aa: 'ẽ-BAI-shu', ipa: '[ẽˈbajʃu]', sl: 'adverbi', huom: 'vastakohta {em cima}' },
    'lá embaixo': { fi: 'alakerrassa, tuolla alhaalla', aa: 'LA ẽ-BAI-shu', ipa: '[la ẽˈbajʃu]', sl: 'ilmaus', huom: '{lá} + {embaixo}' },
    'pertim': { fi: 'ihan lähellä (puhekieltä)', aa: 'peh-TSĨ', ipa: '[pehˈtʃĩ]', sl: 'adverbi, puhekieli', huom: 'Minas: puhekieltä, = pertinho, ihan lähellä ({perto} + pääte -inho)' },
    'tv': { fi: 'televisio, tv', aa: 'te-VE', ipa: '[teˈve]', sl: 'substantiivi, feminiini', huom: 'luetaan ”tevê”; ver TV = katsoa televisiota' },
    'uber': { fi: 'Uber (kyytipalvelu)', aa: 'U-beh', ipa: '[ˈubeh]', sl: 'nimi', huom: 'pedir um Uber = tilata Uber-kyyti' },
    'cerca': { fi: 'aita', aa: 'SEH-ka', ipa: '[ˈsehkɐ]', sl: 'substantiivi, feminiini', huom: 'ANSA! Espanjan cerca = lähellä; portugaliksi lähellä = {perto}' },
    'helsinginkatu': { kieli: 'fi', fi: 'Helsinginkatu (katu Kalliossa)', aa: 'HEL-sin-gin-ka-tu', ipa: '[ˈhelsiŋiŋkɑtu]', sl: 'paikan nimi', huom: 'suomalainen nimi' },
    'rua da bahia': { fi: 'Rua da Bahia (katu Belo Horizontessa)', aa: 'HU-a da ba-I-a', ipa: '[ˈhuɐ da baˈiɐ]', sl: 'paikan nimi', huom: '{rua} = katu; {bahia} on Brasilian osavaltio' },
    'bahia': { fi: 'Bahia (Brasilian osavaltio)', aa: 'ba-I-a', ipa: '[baˈiɐ]', sl: 'paikan nimi', huom: 'alun h on äänetön' },
    'lourdes': { fi: 'Lourdes (Belo Horizonten kaupunginosa)', aa: 'LOUH-dis', ipa: '[ˈlowhdʒis]', sl: 'paikan nimi' }
  // </SANAT>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kertoa, millainen asunto on ja missä asut.</li>
  <li>Osaat osoittaa: <span class="pt">este</span>, <span class="pt">esse</span>, <span class="pt">aquele</span> ja <span class="pt">aqui</span>, <span class="pt">aí</span>, <span class="pt">ali</span>, <span class="pt">lá</span>.</li>
  <li>Osaat verbit <span class="pt">preferir</span>, <span class="pt">ver</span> ja <span class="pt">pedir</span> sekä kysyä avainta, salasanaa ja osoitetta.</li>
</ul>
<p data-paikka="helsingin-kaupunginosat">Helsinki, Kallio, lauantaiaamu. Jayn äiti Purjo muuttaa Helsinkiin ja katsoo asuntoa, mutta hän ei puhu portugalia, joten Jay ja Maia puhuvat asunnosta portugaliksi.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio">
  <h2>Dialogi: Um apartamento em Kallio</h2>
  <p class="ohje">Kuuntele ensin ilman suomennoksia. Jay tekee espanjan vaikuttaman virheen sanalla <span class="pt">balcão</span>. Löydätkö sen? Sitten roolileikki: puhu Jayn osuudet. Purjon toiveita koskevat repliikit (vuokra ja sauna) ovat vain kuunneltavaksi: niiden uudet sanat näet kuplista, eikä niitä harjoitella.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Helsinki, Kallio. Jayn äiti Purjo etsii asuntoa.">Helsinque, Kallio. A Purjo, a mãe do Jay, procura um apartamento.</p>
    <p class="s" data-h="kertoja" data-fi="Asunto on neljännessä kerroksessa.">O apartamento fica no terceiro andar.</p>
    <p class="s" data-h="kertoja" data-fi="Purjo ei puhu portugalia. Jay ja Maia puhuvat portugalia, eikä hän ymmärrä mitään.">A Purjo não fala português. Jay e Maia falam português, e ela não entende nada.</p>
    <figure class="tarinakuva" data-tarinakuva="t08-1" data-alt="Piirros: asuntonäyttö valoisassa asunnossa, ikkunasta näkyy kerrostaloja. Välittäjä heilauttaa kättä ja pitää punaista kansiota, Purjo hymyilee pyöreiden silmälasiensa takaa, Maia seisoo vieressä ja Jay kurkistaa ovelta."></figure>
    <p class="s" data-h="jay" data-fi="Maia, katso. Tässä asunnossa on kaksi makuuhuonetta.">Maia, olha. Este apartamento tem dois quartos.</p>
    <p class="s" data-h="maia" data-fi="Kyllä. Iso makuuhuone on täällä. Kylpyhuone on siinä lähellä sinua. Keittiö on tuolla.">Sim. O quarto grande está aqui. O banheiro está aí, perto de você. A cozinha está lá.</p>
    <p class="s" data-h="jay" data-fi="Tuo huone (siinä) on pieni. Tuo huone tuolla on isompi.">Esse quarto é pequeno. Aquele quarto lá é maior.</p>
    <p class="s" data-h="maia" data-fi="Mutta tässä huoneessa on iso ikkuna. Täältä näen puiston.">Mas este quarto tem uma janela grande. Eu vejo o parque daqui.</p>
    <p class="s" data-h="jay" data-fi="Kaunista! Ja siinä on ”balcão”! (väärin: espanjan balcón = parveke)">Que bonito! E tem um balcão!</p>
    <p class="s" data-h="maia" data-fi="Balcão? Ei, Jay. Balcão on kahvilan tiski. Täällä parveke on ”varanda”.">Balcão? Não, Jay. Balcão é o balcão do café. Aqui a gente diz “varanda”.</p>
    <p class="s" data-h="jay" data-fi="Ahaa, selvä. On parveke. Minä pidän tästä asunnosta enemmän.">Ah, tá. Tem uma varanda. Eu prefiro este apartamento.</p>
    <p class="s" data-h="maia" data-fi="Minäkin pidän tästä enemmän. Paljonko vuokra on?">Eu também prefiro este. Quanto é o aluguel?</p>
    <p class="s" data-h="jay" data-fi="Vuokra on yhdeksänsataa euroa kuukaudessa.">O aluguel é novecentos euros por mês.</p>
    <p class="s" data-h="maia" data-fi="Se on vähän kallis.">É um pouco caro.</p>
    <p class="s" data-h="kertoja" data-fi="Purjo avaa keittiön oven ja katsoo kaiken. Hän puhuu suomea.">A Purjo abre a porta da cozinha e olha tudo. Ela fala finlandês.</p>
    <p class="s" data-h="maia" data-fi="Mitä äitisi pyytää?">O que a sua mãe está pedindo?</p>
    <p class="s" data-h="jay" data-fi="Hän pyytää halvempaa vuokraa. Hän kysyy myös, onko talossa sauna.">Ela pede um aluguel mais barato. E pergunta: tem sauna no prédio?</p>
    <p class="s" data-h="maia" data-fi="On. Se on alakerrassa. Ja aivan lähellä on apteekki.">Tem. Ela é lá embaixo. E aqui perto tem uma farmácia.</p>
    <p class="s" data-h="jay" data-fi="Mahtavaa! Äitini pitää parempana paikkaa, joka on lähellä kaikkea.">Ótimo! A minha mãe prefere um lugar perto de tudo.</p>
    <p class="s" data-h="maia" data-fi="Ja sinä, Jay? Mitä sinä toivot?">E você, Jay? O que você quer?</p>
    <p class="s" data-h="jay" data-fi="Minä haluan asunnon, jossa on iso sohva.">Eu quero um apartamento com um sofá grande.</p>
    <p class="s" data-h="kertoja" data-fi="Purjo hymyilee. Hänestä asunto on hyvä.">A Purjo sorri. Ela gosta do apartamento.</p>
    <p class="s" data-h="maia" data-fi="No niin, Jay! Mehän asumme tuolla, ihan lähellä!">Uai, Jay! A gente mora ali, pertim!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="andar, aí, aquele, prefiro, ali, caro, grande">
      <p>Kertoja: <span class="pt">O apartamento fica no terceiro</span> <span class="aukko" data-oikea="andar"></span>.</p>
      <p>Maia: <span class="pt">O banheiro está</span> <span class="aukko" data-oikea="aí"></span><span class="pt">, perto de você.</span></p>
      <p>Jay: <span class="pt">Esse quarto é pequeno.</span> <span class="aukko" data-oikea="Aquele"></span> <span class="pt">quarto lá é maior.</span></p>
      <p>Jay: <span class="pt">Ah, tá. Tem uma varanda. Eu</span> <span class="aukko" data-oikea="prefiro"></span> <span class="pt">este apartamento.</span></p>
      <p>Maia: <span class="pt">Uai, Jay! A gente mora</span> <span class="aukko" data-oikea="ali"></span><span class="pt">, pertim!</span></p>
    </div>
  </div>
</section>

<!-- O2 Asunto ja huoneet → T2 -->
<section class="osio">
  <h2>Asunto ja huoneet</h2>
  <p><span class="pt">Apartamento</span> on kerrostaloasunto ja <span class="pt">prédio</span> kerrostalo. Huoneet ovat <span class="pt">sala</span> (olohuone), <span class="pt">quarto</span> (makuuhuone; hotellissa huone), <span class="pt">cozinha</span> (keittiö) ja <span class="pt">banheiro</span> (kylpyhuone ja wc, jakso 3). <span class="pt">Chuveiro</span> on suihku: Brasiliassa se on usein sähkösuihku. <span class="pt">Sofá</span> on sohva.</p>
  <ul class="esim">
    <li class="s" data-sanakuva="huone" data-fi="Asunnossa on olohuone, keittiö ja kaksi makuuhuonetta.">O apartamento tem uma sala, uma cozinha e dois quartos.</li>
    <li class="s" data-sanakuva="keittio" data-fi="Keittiö on pieni, mutta olohuone on iso.">A cozinha é pequena, mas a sala é grande.</li>
    <li class="s" data-sanakuva="kylpyhuone" data-fi="Kylpyhuoneessa on suihku ja sauna.">O banheiro tem chuveiro e sauna.</li>
    <li class="s" data-sanakuva="sohva" data-h="jay" data-fi="Haluan ison sohvan olohuoneeseen.">Eu quero um sofá grande na sala.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t08-2" data-alt="Piirros: asunnon keittiössä välittäjä nostaa paperia ilmaan, Purjo hymyilee kädet yhdessä ja Jay nostaa molemmat kädet ylös suu auki."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Asunto ja huoneet</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Suluissa on vihje. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="apartamento, sala, cozinha, chuveiro, sofá, carro">
      <p>(asunto) <span class="pt">A Purjo procura um</span> <span class="aukko" data-oikea="apartamento"></span> <span class="pt">em Kallio.</span></p>
      <p>(olohuone) <span class="pt">A Maia está na</span> <span class="aukko" data-oikea="sala"></span>.</p>
      <p>(keittiö) <span class="pt">A Purjo abre a porta da</span> <span class="aukko" data-oikea="cozinha"></span>.</p>
      <p>(suihku) <span class="pt">Com licença, onde fica o</span> <span class="aukko" data-oikea="chuveiro"></span>?</p>
      <p>(sohva) <span class="pt">O Jay está no</span> <span class="aukko" data-oikea="sofá"></span>.</p>
    </div>
  </div>
</section>

<!-- O3 Tämä, tuo, tuo tuolla: osoitus- ja paikkasanat → T3 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Este, esse, aquele ja aqui, aí, ali, lá</h2>
  <p>Portugalin kielessä on kolme osoitussanaa, mutta ne eivät vastaa suomen sanoja yksi yhteen: ne kertovat, kuinka kaukana asia on puhujasta ja kuulijasta. <span class="pt">Este</span> / <span class="pt">esta</span> (tämä) on lähellä minua, <span class="pt">esse</span> / <span class="pt">essa</span> (tuo, se) lähellä sinua (jakso 5), ja uusi <span class="pt">aquele</span> / <span class="pt">aquela</span> (tuo tuolla) on kaukana meistä molemmista. Puheessa <span class="pt">esse</span> korvaa usein myös sanan <span class="pt">este</span>.</p>
  <p>Paikkasanat menevät samoin: <span class="pt">aqui</span> (täällä), <span class="pt">aí</span> (siinä, sinun luonasi), <span class="pt">ali</span> (tuolla, näet sen) ja <span class="pt">lá</span> (tuolla, siellä kauempana, myös näkymättä: <span class="pt">lá em Minas</span>). Usein ne tulevat pareina: <span class="pt">aquele prédio lá</span>. Paikasta, joka ei liiku (talo, apteekki), sanotaan usein <span class="pt">é</span> tai <span class="pt">fica</span> (<span class="pt">O prédio é ali.</span>), ihmisestä tai tavarasta <span class="pt">está</span> (<span class="pt">A chave tá aí.</span>). Puheessa <span class="pt">está</span> on tavallinen myös huoneesta tai paikasta, kun näytät, missä se on juuri nyt: <span class="pt">A cozinha está lá.</span></p>
  <table class="taivutus">
    <tr><th>kuinka kaukana</th><th>tämä, tuo</th><th>täällä, tuolla</th></tr>
    <tr><td>lähellä minua</td><td><span class="pt">este / esta</span></td><td><span class="pt">aqui</span></td></tr>
    <tr><td>lähellä sinua</td><td><span class="pt">esse / essa</span></td><td><span class="pt">aí</span></td></tr>
    <tr><td>kaukana meistä</td><td><span class="pt">aquele / aquela</span></td><td><span class="pt">ali, lá</span></td></tr>
  </table>
  <p class="ohje">Jay seisoo olohuoneessa ja Maia käytävällä kylpyhuoneen ovella. Napauta huonetta: Jay sanoo Maialle, mikä huone on.</p>
  <div class="pohjapiirros" data-h="jay" data-mina="sala">
    <span data-huone="cozinha" data-nimi="a cozinha" data-suku="f" data-etaisyys="3" data-fi="keittiö, kaukana" style="grid-area: 1 / 1 / 2 / 3"></span>
    <span data-huone="quarto" data-nimi="o quarto" data-suku="m" data-etaisyys="3" data-fi="makuuhuone, kaukana" style="grid-area: 1 / 3 / 2 / 5"></span>
    <span data-huone="banheiro" data-nimi="o banheiro" data-suku="m" data-etaisyys="2" data-fi="kylpyhuone, lähellä Maiaa" style="grid-area: 2 / 1 / 3 / 2"></span>
    <span data-huone="corredor" data-nimi="o corredor" data-suku="m" data-etaisyys="2" data-fi="käytävä, lähellä Maiaa" style="grid-area: 2 / 2 / 3 / 5"></span>
    <span data-huone="sala" data-nimi="a sala" data-suku="f" data-etaisyys="1" data-fi="olohuone, tässä" style="grid-area: 3 / 1 / 4 / 4"></span>
    <span data-huone="varanda" data-nimi="a varanda" data-suku="f" data-etaisyys="1" data-fi="parveke, ihan vieressä" style="grid-area: 3 / 4 / 4 / 5"></span>
  </div>
  <ul class="esim">
    <li class="s" data-fi="Tämä asunto on pieni.">Este apartamento é pequeno.</li>
    <li class="s" data-fi="Tuo huone (siinä sinun luonasi) on iso.">Esse quarto é grande.</li>
    <li class="s" data-fi="Keittiö on tuolla.">A cozinha está lá.</li>
    <li class="s" data-fi="Missä apteekki on? – Tuolla.">Onde fica a farmácia? – Ali.</li>
    <li class="s" data-h="maia" data-fi="No, mikä kapine tuo tuolla on? (Minas)">Uai, que trem é aquele lá?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Kuinka kaukana?</h3>
    <p class="ohje">Kirjoita osoitus- tai paikkasana. Suluissa kerrotaan, missä asia on. Pohjapiirros on yllä.</p>
    <div class="aukot">
      <p>(Jay on olohuoneessa; keittiö on kaukana.) <span class="aukko" data-oikea="Aquela|Ali|Lá"></span> <span class="pt">é a cozinha.</span></p>
      <p>(Jay kysyy Maialta, joka seisoo kylpyhuoneen ovella: siinä sinun luonasi.) <span class="pt">O banheiro está</span> <span class="aukko" data-oikea="aí"></span><span class="pt">, Maia?</span></p>
      <p>(Osoitat apteekkia kadun toisella puolella; näet sen.) <span class="pt">A farmácia fica</span> <span class="aukko" data-oikea="ali|lá"></span>.</p>
      <p>(Maian perhe on kaukana Brasiliassa.) <span class="pt">A família da Maia está</span> <span class="aukko" data-oikea="lá"></span><span class="pt">, em BH.</span></p>
    </div>
  </div>
</section>

<!-- O4 Cadê? Perto ou longe? Avain ja salasana → T4 (oppija-lukija 14.12.: osoitus- ja paikkasanojen jälkeen, ennen verbejä) -->
<section class="osio">
  <h2>Cadê? Perto ou longe?</h2>
  <p><span class="pt">Cadê…?</span> on puhekielen ”missä on…?”: kysyt jotain, jonka pitäisi olla tässä (<span class="pt">Cadê a chave?</span>). Vastaus on usein <span class="pt">Tá aqui!</span> tai <span class="pt">Tá aí!</span> (<span class="pt">tá</span> = <span class="pt">está</span>, jakso 2). <span class="pt">Perto</span> on lähellä ja <span class="pt">longe</span> kaukana; paikan kanssa <span class="pt">perto de</span>, <span class="pt">longe de</span>. Kysymys <span class="pt">É longe?</span> ratkaisee, kävelläänkö vai tilataanko Uber. <span class="pt">Chave</span> on avain. <span class="pt">Senha</span> on salasana ja PIN: wifin salasana, kortin PIN ja ovikoodi.</p>
  <p>Espanjan <span class="es-sana" lang="es">cerca</span> on portugaliksi <span class="pt">perto</span> (portugalin <span class="pt">cerca</span> on aita), ja <span class="es-sana" lang="es">lejos</span> on <span class="pt">longe</span>.</p>
  <p class="ohje">Sörnäisissä ennen asuntonäyttöä:</p>
  <p class="s" data-h="jay" data-fi="Maia, missä avain on?">Maia, cadê a chave?</p>
  <p class="s" data-h="maia" data-fi="No siinähän se on, sinun vieressäsi!">Uai, tá aí, perto de você!</p>
  <p class="s" data-h="jay" data-fi="Ai niin. Onko Kallio kaukana?">Ah, tá. E Kallio é longe?</p>
  <p class="s" data-h="maia" data-fi="Ei, se on tässä lähellä.">Não, é aqui perto.</p>
  <ul class="esim">
    <li class="s" data-fi="Anteeksi, mikä on wifin salasana?">Com licença, qual é a senha do wi-fi?</li>
    <li class="s" data-fi="Missä Jay on? – Sohvalla.">Cadê o Jay? – Tá no sofá.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Mitä sanot?</h3>
    <p class="ohje">Lue tilanne ja kirjoita koko lause portugaliksi.</p>
    <div class="aukot">
      <p>Et löydä avainta. Kysy puhekielen sanalla, missä se on: <span class="aukko" data-oikea="Cadê a chave?|Cadê a minha chave?|Cadê minha chave?|Uai, cadê a chave?|Uai, cadê a minha chave?|Cadê a chave, uai?|Maia, cadê a chave?|Uai, Maia, cadê a chave?"></span></p>
      <p>Olet uudessa asunnossa. Kysy wifin salasanaa: <span class="aukko" data-oikea="Qual é a senha do wi-fi?|Qual a senha do wi-fi?|Qual é a senha do wi-fi, por favor?|Qual a senha do wi-fi, por favor?|A senha do wi-fi, por favor."></span></p>
      <p>Kysy, onko apteekki kaukana: <span class="aukko" data-oikea="A farmácia é longe?|A farmácia fica longe?|A farmácia está longe?|A farmácia tá longe?|É longe a farmácia?|Fica longe a farmácia?|Tá longe a farmácia?|A farmácia é longe daqui?|A farmácia fica longe daqui?|A farmácia está longe daqui?|A farmácia tá longe daqui?"></span></p>
    </div>
  </div>
</section>

<!-- O5 Verbit preferir, ver ja pedir → T5 -->
<section class="osio">
  <h2>Verbit preferir, ver ja pedir</h2>
  <p>Näiden kolmen verbin minä-muoto on epäsäännöllinen: <span class="pt">prefiro</span>, <span class="pt">vejo</span>, <span class="pt">peço</span>. Muut muodot taipuvat kuten -er- ja -ir-verbit (jakso 4), paitsi <span class="pt">ver</span>: <span class="pt">você vê</span>, <span class="pt">eles veem</span>. <span class="pt">Preferir</span> on pitää parempana, ottaa mieluummin. <span class="pt">Ver</span> on nähdä, puheessa myös katsoa (<span class="pt">ver TV</span>). <span class="pt">Pedir</span> on pyytää tai tilata jotakin: <span class="pt">pedir um Uber</span>. Kysyminen on eri verbi, <span class="pt">perguntar</span>.</p>
  <table class="taivutus">
    <tr><th></th><th>preferir (pitää parempana)</th><th>ver (nähdä)</th><th>pedir (pyytää, tilata)</th></tr>
    <tr><td>eu</td><td><span class="pt">prefiro</span></td><td><span class="pt">vejo</span></td><td><span class="pt">peço</span></td></tr>
    <tr><td>você, ele, ela, a gente</td><td><span class="pt">prefere</span></td><td><span class="pt">vê</span></td><td><span class="pt">pede</span></td></tr>
    <tr><td>nós</td><td><span class="pt">preferimos</span></td><td><span class="pt">vemos</span></td><td><span class="pt">pedimos</span></td></tr>
    <tr><td>vocês, eles, elas</td><td><span class="pt">preferem</span></td><td><span class="pt">veem</span></td><td><span class="pt">pedem</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Pidän tästä asunnosta enemmän.">Eu prefiro este apartamento.</li>
    <li class="s" data-sanakuva="vesi" data-fi="Kahvia vai vettä? – Otan mieluummin vettä.">Café ou água? – Prefiro água.</li>
    <li class="s" data-fi="Näen puiston täältä.">Eu vejo o parque daqui.</li>
    <li class="s" data-fi="Näetkö talon tuolla?">Você vê o prédio ali?</li>
    <li class="s" data-sanakuva="kahvi" data-fi="Tilaan kahvin.">Eu peço um café.</li>
    <li class="s" data-sanakuva="auto" data-fi="Tilataanko Uber?">Vamos pedir um Uber?</li>
  </ul>
  <div class="huomio">
    <p><b>Espanjasta:</b> <span class="es-sana" lang="es">prefiero</span> → <span class="pt">prefiro</span>, <span class="es-sana" lang="es">veo</span> → <span class="pt">vejo</span>, <span class="es-sana" lang="es">pido</span> → <span class="pt">peço</span>.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Preferir, ver, pedir</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on suluissa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="prefiro"></span> <span class="pt">o quarto grande.</span> (<span class="pt">preferir</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="vejo"></span> <span class="pt">o parque da janela.</span> (<span class="pt">ver</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="peço"></span> <span class="pt">um café, por favor.</span> (<span class="pt">pedir</span>)</p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="pedem"></span> <span class="pt">um Uber?</span> (<span class="pt">pedir</span>)</p>
    </div>
  </div>
</section>

<!-- O6 Asua ja osoite: morar, endereço, rua, bairro, andar → T6 -->
<section class="osio">
  <h2>Asua ja osoite</h2>
  <p><span class="pt">Morar</span> on asua, tavallinen -ar-verbi (jakso 4): <span class="pt">eu moro</span>, <span class="pt">você mora</span>, <span class="pt">nós moramos</span>, <span class="pt">eles moram</span>. Brasilialainen osoite (<span class="pt">o endereço</span>) alkaa kadusta: <span class="pt">rua</span> ja numero, sitten asunto ja kaupunginosa (<span class="pt">o bairro</span>). Belo Horizontessa paikka sanotaan usein kaupunginosana, esimerkiksi Savassi tai Lourdes. Kerros on <span class="pt">o andar</span>. Laskenta alkaa katutasosta (<span class="pt">o térreo</span>), joten <span class="pt">primeiro andar</span> on Suomen toinen kerros. Vuokra (<span class="pt">o aluguel</span>) sanotaan kuukautta kohti: <span class="pt">por mês</span>.</p>
  <p><span class="pt">Em</span> + <span class="pt">um</span> sulautuu muotoon <span class="pt">num</span> ja <span class="pt">em</span> + <span class="pt">uma</span> muotoon <span class="pt">numa</span>: <span class="pt">moro num apartamento</span>, <span class="pt">moro numa casa</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Missä asut? – Helsingissä.">Onde você mora? – Moro em Helsinque.</li>
    <li class="s" data-fi="Maia ja Jay asuvat Sörnäisissä.">A Maia e o Jay moram em Sörnäinen.</li>
    <li class="s" data-fi="Millä kadulla asut? – Rua da Bahialla.">Em que rua você mora? – Na Rua da Bahia.</li>
    <li class="s" data-fi="Mikä on osoitteesi? – Rua da Bahia 300.">Qual é o seu endereço? – Rua da Bahia, trezentos.</li>
    <li class="s" data-fi="Missä kaupunginosassa? – Lourdesissa.">Em que bairro? – Lourdes.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Onde você mora?|Onde cê mora?|Onde ocê mora?|Você mora onde?|Cê mora onde?|Ocê mora onde?|Onde mora?|Mora onde?"><p class="fi">Missä sinä asut?</p><p class="s" data-fi="Missä sinä asut?">Onde você mora?</p></div>
    <div class="kaanna" data-oikea="Qual é o seu endereço?|Qual o seu endereço?|Qual é seu endereço?|Qual seu endereço?|Qual é o endereço?|Qual o endereço?"><p class="fi">Mikä on osoitteesi?</p><p class="s" data-fi="Mikä on osoitteesi?">Qual é o seu endereço?</p></div>
    <div class="kaanna" data-oikea="O aluguel é mil reais por mês.|O aluguel é de mil reais por mês.|O aluguel é 1000 reais por mês.|O aluguel é de 1000 reais por mês.|O aluguel é 1.000 reais por mês.|O aluguel é de 1.000 reais por mês.|O aluguel é R$ 1.000 por mês.|O aluguel é R$ 1000 por mês.|O aluguel custa mil reais por mês.|O aluguel custa 1000 reais por mês.|O aluguel custa 1.000 reais por mês.|O aluguel custa R$ 1.000 por mês.|O aluguel custa R$ 1000 por mês.|Por mês, o aluguel é mil reais.|Por mês, o aluguel é 1.000 reais."><p class="fi">Vuokra on tuhat realia kuukaudessa.</p><p class="s" data-fi="Vuokra on tuhat realia kuukaudessa.">O aluguel é mil reais por mês.</p></div>
  </div>
</section>

<!-- O7 Ääntäminen: r → T7 -->
<section class="osio">
  <h2>Ääntäminen: r</h2>
  <p>Portugalin r-kirjaimella on kaksi ääntä. Tässä kerrataan tarkemmin jakson 0 sääntö 4.</p>
  <div class="saanto">
    <h3>Pehmeä h: sanan alussa, rr ja tavun lopussa</h3>
    <p>Belo Horizontessa kuuluu pehmeä h, kuten suomen sanassa ”hauska”.</p>
    <ul class="esim">
      <li class="s">rua</li>
      <li class="s">bairro</li>
      <li class="s">carro</li>
      <li class="s">quarto</li>
      <li class="s">andar</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>Lyhyt r: kahden vokaalin välissä ja konsonantin jälkeen</h3>
    <p>Kielen kärki napauttaa kerran, kuten suomen r.</p>
    <ul class="esim">
      <li class="s">prédio</li>
      <li class="s">prefiro</li>
      <li class="s">chuveiro</li>
      <li class="s">endereço</li>
      <li class="s">caro</li>
    </ul>
  </div>
  <p>Molemmat samassa sanassa: <span class="pt">morar</span> (mo-RAH). Vertaa: <span class="pt">caro</span> (kallis, lyhyt r) ja <span class="pt">carro</span> (auto, h). Espanjassa sanan alun r ja rr värähtelevät, Brasiliassa ne ovat pehmeä h: sano <span class="pt">rua</span> ”HU-a”.</p>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>7. Sanelu</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="O quarto do apartamento é grande."></div>
    <div class="sanelu" data-puhu="Qual é a rua?"></div>
    <div class="sanelu" data-puhu="Eu prefiro morar perto."></div>
    <div class="sanelu" data-puhu="A farmácia é ali."></div>
  </div>
</section>

<!-- O8 Oikea asiakirja (G8): Maian viesti äidilleen → T8 -->
<section class="osio" data-paikka="helsingin-kaupunginosat">
  <h2>Maian viesti äidilleen</h2>
  <p class="ohje">Asuntonäytön jälkeen Maia kirjoittaa äidilleen Belo Horizonteen, ja Marta vastaa heti. Napauta viestiä: kuulet sen ja näet suomennoksen.</p>
  <div class="chat" data-otsikko="Mãe" data-paiva="Helsinque, sábado" data-mina="maia">
    <p data-h="maia" data-aika="11:40" data-fi="Äiti, katso Purjon asuntoa!">Mãe, olha o apartamento da Purjo!</p>
    <p data-h="maia" data-aika="11:40" data-fi="Osoite: Helsinginkatu, Kallion kaupunginosa.">Endereço: Helsinginkatu, bairro Kallio.</p>
    <p data-h="maia" data-aika="11:41" data-fi="Neljäs kerros: olohuone, keittiö ja kaksi makuuhuonetta.">Terceiro andar: sala, cozinha e dois quartos.</p>
    <p data-h="maia" data-aika="11:41" data-fi="Kylpyhuoneessa suihku. Talossa on sauna, alakerrassa.">Banheiro com chuveiro. Sauna no prédio, lá embaixo.</p>
    <p data-h="maia" data-aika="11:42" data-fi="Vuokra: yhdeksänsataa euroa kuukaudessa.">Aluguel: novecentos euros por mês.</p>
    <p data-h="maia" data-aika="11:42" data-fi="Ja me asumme lähellä, Sörnäisissä!">E a gente mora perto, em Sörnäinen!</p>
    <p data-h="marta" data-aika="11:45" data-fi="Kuinka kaunista, tyttäreni! Entä missä Jayn iso sohva on?">Que bonito, filha! E cadê o sofá grande do Jay?</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Vastaa viestien perusteella</h3>
    <p class="ohje">Tieto löytyy viesteistä. Kirjoita puuttuva sana tai lyhyt vastaus.</p>
    <div class="aukot">
      <p><span class="pt">Em que</span> <span class="aukko" data-oikea="bairro"></span> <span class="pt">fica o apartamento? – Em Kallio.</span></p>
      <p><span class="pt">O apartamento tem quantos quartos?</span> <span class="aukko" data-oikea="Dois quartos.|Tem dois quartos.|O apartamento tem dois quartos.|Ele tem dois quartos.|São dois quartos.|2 quartos.|Tem 2 quartos.|O apartamento tem 2 quartos.|Ele tem 2 quartos.|São 2 quartos.|Tem dois.|Dois."></span></p>
      <p><span class="pt">Quanto é o</span> <span class="aukko" data-oikea="aluguel"></span><span class="pt">? – Novecentos euros por mês.</span></p>
      <p>Marta kysyy: <span class="aukko" data-oikea="Cadê"></span> <span class="pt">o sofá grande do Jay?</span></p>
    </div>
  </div>
</section>

<!-- O9 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen. Mallit ovat Jayn vastauksia.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Onde você mora?</span></summary>
      <p class="s" data-fi="Asun Helsingissä, Sörnäisissä.">Eu moro em Helsinque, em Sörnäinen.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você mora num apartamento ou numa casa?</span></summary>
      <p class="s" data-fi="Asun kerrostaloasunnossa.">Moro num apartamento.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">É perto ou longe do trabalho?</span></summary>
      <p class="s" data-fi="Se on kaukana. Työpaikka on Espoossa.">É longe. O trabalho fica em Espoo.</p>
    </details>
  </div>
</section>

<!-- O10 Kulttuuri (ylivuodon 1. askel: kaksi virkettä; pitkä teksti, kotitehtävä ja teemasanasto Treinossa) -->
<aside class="kulttuuri" data-paikka="helsingin-kaupunginosat">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Kallio ja yhteinen sauna</h3>
  <figure class="kuva" data-kuva="helsingin-kaupunginosat"></figure>
  <p>Kallio on Sörnäisten naapuri, entinen työläiskaupunginosa, jossa on kivitaloja 1900-luvun alusta. Monessa suomalaisessa kerrostalossa on yhteinen sauna, siksi Purjo kysyy siitä; Belo Horizontessa kaupunginosa on <span class="pt">bairro</span>, esimerkiksi Savassi.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="sornainen-vaasanaukio">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l08">
      <li>Osaan kertoa asunnosta ja sen huoneista.</li>
      <li>Osaan osoittaa: tämä, tuo ja tuo tuolla.</li>
      <li>Osaan taivuttaa verbit pitää parempana, nähdä ja pyytää.</li>
      <li>Osaan kysyä avainta, salasanaa ja osoitetta.</li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l08-treino, G7): 28 kohdetta jakson sanoista (A preferir, ver, pedir 6; B osoittaminen ja paikka 5; C asunto 5;
     D osoite, avain ja salasana 6; E käännökset 6) + kertaus 10 (l07 5, l05 3, l01 2) = 38. Kaikki kirjoitetaan.
     Tottakain arvio l08: C-osaan quarto-kohde; Tr12 hyväksyy myös lá; R10:een vihje (hitaasti). Suunnitelman Tr10
     (”O banheiro fica ___.”, ali|lá) pudotettu: sama tehtävä kuin Tr12, eikä se pakota sanaa.
     Oppija-lukija 14.12.: C-osa 7 → 5 (apartamento pakotetaan sanelussa T7, sofá oppitunnin T2:ssa); katu-aukon vastaus ei
     näy kohteessa; käännös ”kerrostalon” ja vendo-muunnelmat; kulttuuri: Belo Horizonten kaupunginosat.
     Ylivuoto (suunnitelman 1. askel): kotitehtävä, teemasanasto ja kulttuuriteksti. */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 7, 5 ja 1 sanoja; sivun lopussa ovat kotitehtävä, teemasanasto ja kulttuuri.</p>

<section class="osio">
  <h2>Jakso 8: asunto, osoittaminen ja verbit</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Preferir, ver, pedir</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on suluissa.</p>
    <div class="aukot">
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="prefere"></span> <span class="pt">café ou água?</span> (<span class="pt">preferir</span>)</p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="preferimos"></span> <span class="pt">o apartamento de Kallio.</span> (<span class="pt">preferir</span>)</p>
      <p><span class="pt">A gente</span> <span class="aukko" data-oikea="vê"></span> <span class="pt">o parque da varanda.</span> (<span class="pt">ver</span>)</p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="veem"></span> <span class="pt">aquele prédio lá?</span> (<span class="pt">ver</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="peço"></span> <span class="pt">um Uber.</span> (<span class="pt">pedir</span>)</p>
      <p><span class="pt">A Purjo</span> <span class="aukko" data-oikea="pede"></span> <span class="pt">um aluguel mais barato.</span> (<span class="pt">pedir</span>)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Kuinka kaukana?</h3>
    <p class="ohje">Kirjoita osoitus- tai paikkasana. Suluissa kerrotaan, missä asia on.</p>
    <div class="aukot">
      <p>(tuo tuolla) <span class="aukko" data-oikea="Aquele"></span> <span class="pt">prédio lá é muito grande.</span></p>
      <p>(tuo tuolla; <span class="pt">rua</span> on feminiinisana) <span class="aukko" data-oikea="Aquela"></span> <span class="pt">rua é longe?</span></p>
      <p>(siinä, sinun vieressäsi) <span class="pt">A chave? Tá</span> <span class="aukko" data-oikea="aí"></span><span class="pt">, perto de você!</span></p>
      <p>(siellä kaukana) <span class="pt">A Maia é de BH. A família dela mora</span> <span class="aukko" data-oikea="lá"></span>.</p>
      <p>(tuolla, näet sen) <span class="pt">Olha, a farmácia é</span> <span class="aukko" data-oikea="ali|lá"></span>!</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Asunto</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="quarto, sala, cozinha, chuveiro, prédio, carro">
      <p>(makuuhuone) <span class="pt">A Purjo prefere o</span> <span class="aukko" data-oikea="quarto"></span> <span class="pt">grande.</span></p>
      <p>(olohuone) <span class="pt">A gente vê TV na</span> <span class="aukko" data-oikea="sala"></span>.</p>
      <p>(keittiö) <span class="pt">O café está na</span> <span class="aukko" data-oikea="cozinha"></span>.</p>
      <p>(suihku) <span class="pt">O banheiro tem</span> <span class="aukko" data-oikea="chuveiro"></span> <span class="pt">e sauna.</span></p>
      <p>(kerrostalo) <span class="pt">A sauna fica no</span> <span class="aukko" data-oikea="prédio"></span><span class="pt">, lá embaixo.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Osoite, avain ja salasana</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="andar, rua, bairro, endereço, chave, senha, mês">
      <p>(kerros) <span class="pt">Eu moro no primeiro</span> <span class="aukko" data-oikea="andar"></span>.</p>
      <p>(katu) <span class="pt">Moço, em que</span> <span class="aukko" data-oikea="rua"></span> <span class="pt">fica a farmácia?</span></p>
      <p>(kaupunginosa) <span class="pt">Qual é o</span> <span class="aukko" data-oikea="bairro"></span><span class="pt">? – Savassi.</span></p>
      <p>(osoite; sanot kuljettajalle) <span class="pt">Moço, o</span> <span class="aukko" data-oikea="endereço"></span> <span class="pt">é Rua da Bahia, trezentos.</span></p>
      <p>(avain) <span class="pt">Cadê a</span> <span class="aukko" data-oikea="chave"></span> <span class="pt">do apartamento?</span></p>
      <p>(salasana) <span class="pt">Qual é a</span> <span class="aukko" data-oikea="senha"></span> <span class="pt">do wi-fi?</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Eu quero um sofá grande.|Quero um sofá grande.|Eu queria um sofá grande.|Queria um sofá grande."><p class="fi">Haluan ison sohvan.</p><p class="s" data-fi="Haluan ison sohvan.">Eu quero um sofá grande.</p></div>
    <div class="kaanna" data-oikea="Eu moro perto.|Moro perto.|Eu moro aqui perto.|Moro aqui perto.|Eu moro perto daqui.|Moro perto daqui."><p class="fi">Asun lähellä.</p><p class="s" data-fi="Asun lähellä.">Eu moro perto.</p></div>
    <div class="kaanna" data-oikea="É longe?|Fica longe?|Tá longe?|Está longe?|É muito longe?|Isso é longe?|É longe daqui?|Fica longe daqui?|Tá longe daqui?|Está longe daqui?"><p class="fi">Onko se kaukana?</p><p class="s" data-fi="Onko se kaukana?">É longe?</p></div>
    <div class="kaanna" data-oikea="Em que bairro você mora?|Em que bairro cê mora?|Em que bairro ocê mora?|Em qual bairro você mora?|Em qual bairro cê mora?|Em qual bairro ocê mora?|Em que bairro mora?|Em qual bairro mora?|Você mora em que bairro?|Cê mora em que bairro?|Ocê mora em que bairro?|Você mora em qual bairro?|Cê mora em qual bairro?|Ocê mora em qual bairro?|Mora em que bairro?|Mora em qual bairro?|Qual bairro você mora?|Qual bairro cê mora?|Qual bairro ocê mora?|Qual é o seu bairro?|Qual o seu bairro?|Qual é seu bairro?|Qual seu bairro?"><p class="fi">Missä kaupunginosassa asut?</p><p class="s" data-fi="Missä kaupunginosassa asut?">Em que bairro você mora?</p></div>
    <div class="kaanna" data-oikea="Cadê a chave?|Uai, cadê a chave?|Cadê a chave, uai?"><p class="fi">Missä avain on? (puhekieltä)</p><p class="s" data-fi="Missä avain on?">Cadê a chave?</p></div>
    <div class="kaanna" data-oikea="Você vê aquele prédio lá?|Cê vê aquele prédio lá?|Ocê vê aquele prédio lá?|Você vê aquele prédio ali?|Cê vê aquele prédio ali?|Ocê vê aquele prédio ali?|Vê aquele prédio lá?|Vê aquele prédio ali?|Você vê o prédio lá?|Cê vê o prédio lá?|Ocê vê o prédio lá?|Você vê o prédio ali?|Cê vê o prédio ali?|Ocê vê o prédio ali?|Vê o prédio lá?|Vê o prédio ali?|Você está vendo aquele prédio lá?|Você tá vendo aquele prédio lá?|Cê está vendo aquele prédio lá?|Cê tá vendo aquele prédio lá?|Ocê tá vendo aquele prédio lá?|Tá vendo aquele prédio lá?"><p class="fi">Näetkö tuon kerrostalon tuolla?</p><p class="s" data-fi="Näetkö tuon kerrostalon tuolla?">Você vê aquele prédio lá?</p></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 7, 5 ja 1</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Jakso 7</h3>
    <p class="ohje">Kirjoita verbin oikea muoto tai puuttuva sana. Suluissa on perusmuoto tai vihje.</p>
    <div class="aukot">
      <p><span class="pt">O que você</span> <span class="aukko" data-oikea="faz"></span><span class="pt">? – Sou geóloga.</span> (<span class="pt">fazer</span>)</p>
      <p><span class="pt">Eu não</span> <span class="aukko" data-oikea="sei"></span> <span class="pt">onde fica.</span> (<span class="pt">saber</span>)</p>
      <p><span class="pt">A Purjo está</span> <span class="aukko" data-oikea="procurando"></span> <span class="pt">um apartamento.</span> (<span class="pt">procurar</span>, -ndo-muoto)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="preciso"></span> <span class="pt">de um carro.</span> (<span class="pt">precisar</span>)</p>
      <p><span class="pt">O aluguel é mil reais por</span> <span class="aukko" data-oikea="mês"></span>. (kuukausi)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Jaksot 5 ja 1</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p><span class="pt">Esta é a</span> <span class="aukko" data-oikea="minha"></span> <span class="pt">mãe.</span> (minun)</p>
      <p><span class="pt">O irmão</span> <span class="aukko" data-oikea="dele"></span> <span class="pt">é o Kouvonen.</span> (hänen = Jayn)</p>
      <p><span class="pt">Valeu,</span> <span class="aukko" data-oikea="sô"></span>! (Minas: kuule, kaveri)</p>
      <p><span class="pt">Desculpa, não</span> <span class="aukko" data-oikea="entendi"></span>. (en ymmärtänyt)</p>
      <p><span class="pt">Pode repetir? Mais</span> <span class="aukko" data-oikea="devagar"></span><span class="pt">, por favor.</span> (hitaasti)</p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Kotitehtävä: oma koti</h2>
  <div class="kotitehtava" data-id="l08">
    <p>Kuvaa kotiasi portugaliksi 4–5 lauseella: asutko asunnossa vai talossa ja missä kaupunginosassa, mitä huoneita kodissa on ja mitä on lähellä. Sano teksti sitten ääneen.</p>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Asun asunnossa Sörnäisissä.">Eu moro num apartamento em Sörnäinen.</p>
      <p class="s" data-fi="Asunnossa on olohuone, keittiö ja yksi makuuhuone.">O apartamento tem uma sala, uma cozinha e um quarto.</p>
      <p class="s" data-fi="Apteekki on tässä lähellä.">A farmácia é aqui perto.</p>
    </details>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: asunto</h2>
  <div class="teema" data-otsikko="Asunto" data-sanat="apartamento,prédio,andar,sala,quarto,cozinha,chuveiro,sofá,aluguel,chave,senha,endereço,rua,bairro,morar,preferir,ver,pedir,cadê,perto,longe,aquele,aí,ali,lá"></div>
</section>

<aside class="kulttuuri" data-paikka="savassi">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Belo Horizonten kaupunginosat: Savassi ja Lourdes</h3>
  <p>Belo Horizonte on suunniteltu kaupunki, joka vihittiin vuonna 1897. Sen keskusta rajattiin kehäkadun, Avenida do Contornon, sisään. Kaupunki jakautuu moniin kaupunginosiin, ja paikka kerrotaan usein kaupunginosan nimellä: <span class="pt">Em que bairro você mora?</span></p>
  <p>Savassi ja Lourdes ovat kaksi tunnettua kaupunginosaa (<span class="pt">bairro</span>) keskustan lähellä, mutta ne ovat erilaisia. Savassissa on kauppoja, baareja ja ravintoloita, ja illalla kaduilla on paljon ihmisiä. Lourdes on enemmän asuinalue, jossa on paljon korkeita kerrostaloja.</p>
</aside>
`
});
