/* Jakso 11: Ostoksilla Mercado Centralissa. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l11 ja liite ”Tottakain arvio l11”; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l11): opetuslohkot O1–O10, kunkin perässä tehtävä T1–T8 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogin 22 äänitettyä repliikkiä ennallaan; kaksi uutta repliikkiä (Jay, Mirela)
   Mirelan hintarepliikin jälkeen. Kuitti on tavallinen dokumentti, koska kuitti-komponentti laskee euroina. */
Kurssi.lisaa({
  id: 'l11',
  lyhyt: '11',
  jakso: 'Jakso 11',
  otsikko: 'Ostoksilla: vertailu ja se-passiivi',
  lahde: 'Aihe: tori, ruoka ja kassa · Kielioppi: vertailu, se-passiivi · Ääntäminen: painomerkit',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, kotona Belo Horizontessa' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, opettelee portugalia' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti, eläkkeellä oleva sosiaalityöntekijä' },
    mirela: { nimi: 'Mirela', tyyppi: 'nainen', vaihto: 3, kuvaus: 'Maian lapsuudenystävä, pitää pientä ravintolaa lähellä toria' },
    kassa: { nimi: 'Kassa', tyyppi: 'nainen', vaihto: 5, kuvaus: 'kassanhoitaja Mercado Centralissa (pieni rooli)' }
  },

  aiheet: ['ruoka', 'raha', 'kaupunki', 'ominaisuus'],
  uudistettu: true,

  /* Jäädytetyt 21 sanaa (UUDISTUS_TREMBAO_SANAT.md l11). Avain = rivin ydin kuten gostar (de) → gostar:
     ”(do) que” → que (rivin jäsenet do ja que), ”tão … quanto” → tão (quanto pakotetaan saneluissa T7.2 ja Treino 4.2). */
  sanasto: [
    'que', 'menos', 'tão', 'melhor', 'pior', 'maior', 'menor', 'vender', 'quilo', 'provar', 'caixa', 'aceitar',
    'carne', 'frango', 'arroz', 'feijão', 'feijão tropeiro', 'levar', 'cpf na nota', 'sacola', 'à vista ou parcelado'
  ],

  sanat: {
    // uudistus 14.12.2026: jakson uudet avaimet (ei aiemmin kurssissa)
    'do que': { fi: 'kuin (vertailussa)', aa: 'du ki', ipa: '[du ki]', sl: 'ilmaus', huom: 'mais caro do que = kalliimpi kuin; lyhyesti myös pelkkä {que}. Luvun edellä kuin on {de}: mais de trinta reais = yli kolmekymmentä realia' },
    'tão': { fi: 'yhtä (vertailussa); niin', aa: 'TÃU', ipa: '[tɐ̃w]', sl: 'adverbi', huom: 'tão … quanto = yhtä … kuin: tão bom quanto = yhtä hyvä kuin' },
    'menos': { fi: 'vähemmän; (adjektiivin edellä) vähemmän …, ei niin …', aa: 'ME-nus', ipa: '[ˈmenus]', sl: 'adverbi', huom: 'menos caro do que = halvempi kuin; vastakohta {mais}' },
    'menor': { fi: 'pienempi; pienin', aa: 'me-NOH', ipa: '[meˈnɔh]', sl: 'adjektiivi', huom: 'sanan {pequeno} vertailumuoto; sama muoto miehelle ja naiselle' },
    'provar': { fi: 'maistaa; sovittaa (vaatetta)', aa: 'pro-VAH', ipa: '[pɾoˈvah]', sl: 'verbi, perusmuoto', huom: 'Posso provar? = Saanko maistaa?; espanjaksi probar' },
    'posso provar': { fi: 'saanko maistaa?', aa: 'PO-su pro-VAH', ipa: '[ˈpɔsu pɾoˈvah]', sl: 'kysymys', huom: '{posso} = voin, saan + {provar} = maistaa' },
    'aceitar': { fi: 'hyväksyä, ottaa vastaan', aa: 'a-sei-TAH', ipa: '[asejˈtah]', sl: 'verbi, perusmuoto', huom: 'Aceita cartão? = Käykö kortti?' },
    'aceita': { fi: 'hyväksyy, ottaa vastaan; (maksusta) käy', aa: 'a-SEI-ta', ipa: '[aˈsejtɐ]', sl: 'verbi {aceitar}', huom: 'perusmuoto {aceitar}' },
    'aceitam': { fi: 'hyväksyvät, ottavat vastaan; (vocês aceitam) hyväksyttekö, käykö teillä', aa: 'a-SEI-tãu', ipa: '[aˈsejtɐ̃w]', sl: 'verbi {aceitar}', huom: 'perusmuoto {aceitar}; Vocês aceitam cartão? = Käykö teillä kortti?' },
    'aceita cartão': { fi: 'käykö kortti?', aa: 'a-SEI-ta kah-TÃU', ipa: '[aˈsejtɐ kahˈtɐ̃w]', sl: 'kysymys', huom: 'kirjaimellisesti ”hyväksyykö (kauppa) kortin?”; {aceitar} + {cartão}' },
    'caixa': { fi: 'kassa; kassanhoitaja', aa: 'KAI-sha', ipa: '[ˈkajʃɐ]', sl: 'substantiivi, maskuliini', huom: 'o caixa = kassa; a caixa = laatikko. Paga no caixa = maksa kassalle' },
    'carne': { fi: 'liha', aa: 'KAH-ni', ipa: '[ˈkahni]', sl: 'substantiivi, feminiini', huom: 'Carne ou frango? = Lihaa vai kanaa?' },
    'feijão tropeiro': { fi: 'feijão tropeiro (Minasin papuruoka: pavut, maniokkijauho ja pekoni)', aa: 'fei-ZHÃU tro-PEI-ru', ipa: '[fejˈʒɐ̃w tɾoˈpejɾu]', sl: 'substantiivi, maskuliini', huom: 'Minas: Minas Geraisin perinneruoka; {tropeiro} = karjanajaja, joka kuljetti sitä matkoillaan' },
    'tropeiro': { fi: 'karjanajaja, muulikaravaanin kuljettaja (ennen vanhaan)', aa: 'tro-PEI-ru', ipa: '[tɾoˈpejɾu]', sl: 'substantiivi, maskuliini', huom: 'ruoan nimessä {feijão tropeiro}' },
    'meio': { fi: 'puoli, puolikas', aa: 'ME-iu', ipa: '[ˈmeju]', sl: 'lukusana, adjektiivi', huom: '{meio quilo} = puoli kiloa; {meio-dia} = keskipäivä; kellonajassa {e meia}' },
    'vista': { fi: 'näkymä, näkö; (ilmauksessa à vista) kertamaksuna', aa: 'VIS-ta', ipa: '[ˈvistɐ]', sl: 'substantiivi, feminiini', huom: '{à vista} = kertamaksuna' },
    'cpf': { fi: 'CPF (brasilialaisen henkilötunnus ja verotunniste)', aa: 'se-pe-E-fi', ipa: '[sepeˈɛfi]', sl: 'lyhenne, maskuliini', huom: 'kirjaimet luetaan: cê, pê, efe' },
    'nota': { fi: 'kuitti, lasku; (koulussa) arvosana', aa: 'NO-ta', ipa: '[ˈnɔtɐ]', sl: 'substantiivi, feminiini', huom: 'kaupassa lyhyesti sanasta nota fiscal = verokuitti' },
    'cpf na nota': { fi: 'henkilötunnus kuittiin? (kassan kysymys)', aa: 'se-pe-E-fi na NO-ta', ipa: '[sepeˈɛfi na ˈnɔtɐ]', sl: 'kysymys', huom: 'ulkomaalainen vastaa: Não, obrigado tai Não, obrigada; {cpf} + {na} + {nota}' },
    'à vista': { fi: 'kertamaksuna, kerralla', aa: 'a VIS-ta', ipa: '[a ˈvistɐ]', sl: 'ilmaus', huom: 'vastakohta {parcelado}' },
    'parcelado': { fi: 'osamaksulla, eriin jaettuna', aa: 'pah-se-LA-du', ipa: '[pahseˈladu]', sl: 'adjektiivi', huom: 'Brasiliassa luottokorttiostoksen voi jakaa kuukausieriin; vastakohta {à vista}' },
    'à vista ou parcelado': { fi: 'kertamaksu vai osamaksu? (luottokortilla)', aa: 'a VIS-ta ou pah-se-LA-du', ipa: '[a ˈvistɐ ow pahseˈladu]', sl: 'kysymys', huom: 'turisti vastaa À vista' },
    'de tudo': { fi: 'kaikkea, kaikenlaista', aa: 'di TU-du', ipa: '[dʒi ˈtudu]', sl: 'ilmaus', huom: '{de} + {tudo}; Aqui se vende de tudo = täällä myydään kaikkea' },
    'quanta coisa': { fi: 'kuinka paljon tavaraa!', aa: 'KUÃ-ta KOI-za', ipa: '[ˈkwɐ̃tɐ ˈkojzɐ]', sl: 'huudahdus', huom: '{quanta} + {coisa}' },
    'que saudade': { fi: 'kuinka kova ikävä (on ollut)!', aa: 'ki sau-DA-di', ipa: '[ki sawˈdadʒi]', sl: 'huudahdus', huom: 'sanotaan, kun tapaa pitkästä aikaa; {saudade}' },
    'que delícia': { fi: 'kuinka herkullista!', aa: 'ki de-LI-sia', ipa: '[ki deˈlisjɐ]', sl: 'huudahdus', huom: '{delícia} = herkku' },
    'que gostoso': { fi: 'kuinka herkullista!, namia!', aa: 'ki gos-TO-zu', ipa: '[ki ɡosˈtozu]', sl: 'huudahdus', huom: '{gostoso} = herkullinen' },
    'vou levar': { fi: 'otan sen (ostaessa); vien', aa: 'VOU le-VAH', ipa: '[vow leˈvah]', sl: 'ilmaus', huom: '{vou} + {levar}: ostopäätös torilla ja kaupassa' },
    'ainda': { fi: 'vielä, yhä', aa: 'a-Ĩ-da', ipa: '[aˈĩdɐ]', sl: 'adverbi' },
    'outro': { fi: 'toinen, muu', aa: 'OU-tru', ipa: '[ˈowtɾu]', sl: 'pronomini, adjektiivi', huom: 'feminiini {outra}' },
    'o outro': { fi: 'se toinen', aa: 'u OU-tru', ipa: '[u ˈowtɾu]', sl: 'ilmaus', huom: '{o} + {outro}' },
    'importante': { fi: 'tärkeä', aa: 'ĩ-poh-TÃ-tsi', ipa: '[ĩpohˈtɐ̃tʃi]', sl: 'adjektiivi', huom: 'sama muoto miehelle ja naiselle' },
    'quase': { fi: 'melkein', aa: 'KUA-zi', ipa: '[ˈkwazi]', sl: 'adverbi' },
    'queijo minas': { fi: 'Minasin tuorejuusto (valkoinen, mieto)', aa: 'KEI-zhu MĨ-nas', ipa: '[ˈkejʒu ˈmĩnɐs]', sl: 'substantiivi, maskuliini', huom: 'Minas: kuitissa ja kaupassa tuotteen nimi; {queijo}' },
    'comida a quilo': { fi: 'kilohintainen lounasravintola (ruoka punnitaan)', aa: 'ko-MI-da a KI-lu', ipa: '[koˈmidɐ a ˈkilu]', sl: 'ilmaus', huom: 'otat itse, lautanen punnitaan, maksat painon mukaan; {comida} + {quilo}' },
    'farinha': { fi: 'jauho; (Brasiliassa usein) maniokkijauho', aa: 'fa-RĨ-nja', ipa: '[faˈɾĩɲɐ]', sl: 'substantiivi, feminiini', huom: 'espanjaksi harina' },
    'uber': { fi: 'Uber (kyytisovellus)', aa: 'U-beh', ipa: '[ˈubeh]', sl: 'nimi, maskuliini', huom: 'o Uber = Uber-kyyti' },
    'o rio': { fi: 'Rio (Rio de Janeiro, lyhyesti)', aa: 'u HI-u', ipa: '[u ˈhiu]', sl: 'paikan nimi', huom: 'kaupungin nimi artikkelin kanssa; muuten {rio} = joki' },
    'produto': { fi: 'tuote', aa: 'pro-DU-tu', ipa: '[pɾoˈdutu]', sl: 'substantiivi, maskuliini' },
    'fruta': { fi: 'hedelmä', aa: 'FRU-ta', ipa: '[ˈfɾutɐ]', sl: 'substantiivi, feminiini' },
    'frutas': { fi: 'hedelmät', aa: 'FRU-tas', ipa: '[ˈfɾutɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'perusmuoto {fruta}' },
    'doce': { fi: 'makea; jälkiruoka, makeinen', aa: 'DO-si', ipa: '[ˈdosi]', sl: 'adjektiivi, substantiivi', huom: 'vastakohta {salgado}' },
    // dialogi
    'horizonte': { fi: 'horisontti', aa: 'o-ri-ZÕ-tsi', ipa: '[oɾiˈzõtʃi]', sl: 'substantiivi, maskuliini' },
    'sábado': { fi: 'lauantai', aa: 'SA-ba-du', ipa: '[ˈsabadu]', sl: 'substantiivi, maskuliini' },
    'no': { fi: '-ssa, -ssä (maskuliinisanan edellä)', aa: 'nu', ipa: '[nu]', sl: 'prepositio + artikkeli', huom: '{em} + {o}' },
    'do': { fi: '-sta, -stä (maskuliinisanan edellä); kuin (vertailussa)', aa: 'du', ipa: '[du]', sl: 'prepositio + artikkeli', huom: '{de} + {o}; vertailussa ”do que”' },
    'mercado': { fi: 'tori, kauppahalli', aa: 'meh-KA-du', ipa: '[mehˈkadu]', sl: 'substantiivi, maskuliini' },
    'central': { fi: 'keskus-, keskeinen', aa: 'sẽ-TRAU', ipa: '[sẽˈtɾaw]', sl: 'adjektiivi' },
    'mercado central': { fi: 'Mercado Central (Belo Horizonten kauppahalli)', aa: 'meh-KA-du sẽ-TRAU', ipa: '[mehˈkadu sẽˈtɾaw]', sl: 'paikan nimi' },
    'olha': { fi: 'katso!, kuule!', aa: 'O-lja', ipa: '[ˈoʎɐ]', sl: 'verbi {olhar}', huom: 'huudahduksena myös ”kuules”' },
    'vende': { fi: 'myy', aa: 'VẼ-di', ipa: '[ˈvẽdʒi]', sl: 'verbi {vender}', huom: '”aqui se vende” = täällä myydään' },
    'queijo': { fi: 'juusto', aa: 'KEI-zhu', ipa: '[ˈkejʒu]', sl: 'substantiivi, maskuliini' },
    'queijos': { fi: 'juustot', aa: 'KEI-zhus', ipa: '[ˈkejʒus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {queijo}' },
    'quanta': { fi: 'kuinka paljon (feminiinisanan edellä)', aa: 'KUÃ-ta', ipa: '[ˈkwɐ̃tɐ]', sl: 'kysymyssana', huom: 'maskuliini {quanto}; ”Quanta coisa!” = kuinka paljon kaikkea!' },
    'minas': { fi: 'Minas (lyhyesti Minas Gerais, Brasilian osavaltio)', aa: 'MĨ-nas', ipa: '[ˈmĩnɐs]', sl: 'paikan nimi', huom: 'kirjaimellisesti ”kaivokset”' },
    'uma': { fi: 'yksi, eräs (feminiinisanan edellä)', aa: 'Ũ-ma', ipa: '[ˈũmɐ]', sl: 'lukusana, artikkeli, feminiini', huom: 'maskuliini {um}' },
    'amiga': { fi: 'ystävä (nainen)', aa: 'a-MI-ga', ipa: '[aˈmiɡɐ]', sl: 'substantiivi, feminiini', huom: 'mies {amigo}' },
    'tem': { fi: 'hänellä on; on (löytyy)', aa: 'TẼI', ipa: '[tẽj]', sl: 'verbi {ter}', huom: 'puhekielessä usein ”on, siellä on”: ”tem promoção”' },
    'saudade': { fi: 'kaipaus, ikävä', aa: 'sau-DA-di', ipa: '[sawˈdadʒi]', sl: 'substantiivi, feminiini', huom: '”Que saudade!” = kuinka kova ikävä on ollut! Brasilialaisten rakastama sana' },
    'gosta': { fi: 'pitää (hän pitää; sinä pidät)', aa: 'GOS-ta', ipa: '[ˈɡɔstɐ]', sl: 'verbi {gostar}', huom: 'aina ”gostar de”: ”você gosta de queijo?”' },
    'pero': { kieli: 'es', fi: 'mutta (espanjaa!)', aa: 'PE-ro', ipa: '[ˈpeɾo]', sl: 'espanjan sana', huom: 'portugaliksi {mas}' },
    'parece': { fi: 'näyttää, vaikuttaa', aa: 'pa-RE-si', ipa: '[paˈɾɛsi]', sl: 'verbi {parecer}' },
    'diz': { fi: 'sanoo', aa: 'DIS', ipa: '[dʒis]', sl: 'verbi {dizer}', huom: '”a gente diz” = me sanomme' },
    'mistura': { fi: 'sekoittaa', aa: 'mis-TU-ra', ipa: '[misˈtuɾɐ]', sl: 'verbi {misturar}' },
    'misturar': { fi: 'sekoittaa', aa: 'mis-tu-RAH', ipa: '[mistuˈɾah]', sl: 'verbi, perusmuoto' },
    'espanhol': { fi: 'espanja (kieli); espanjalainen', aa: 'es-pã-NJOU', ipa: '[espɐ̃ˈɲɔw]', sl: 'substantiivi, maskuliini' },
    'pode': { fi: 'voi, saa', aa: 'PO-di', ipa: '[ˈpɔdʒi]', sl: 'verbi {poder}' },
    'podem': { fi: 'voivat; voitte', aa: 'PO-dẽi', ipa: '[ˈpɔdẽj]', sl: 'verbi {poder}', huom: '”vocês podem” = te voitte' },
    'hum': { fi: 'hmm', aa: 'Ũ', ipa: '[ũ]', sl: 'huudahdus' },
    'delícia': { fi: 'herkku; ihana asia', aa: 'de-LI-sia', ipa: '[deˈlisjɐ]', sl: 'substantiivi, feminiini', huom: '”Que delícia!” = kuinka herkullista!' },
    'leva': { fi: 'vie; ottaa', aa: 'LE-va', ipa: '[ˈlɛvɐ]', sl: 'verbi {levar}', huom: '”a gente leva” = me otamme, me viemme' },
    'quilo': { fi: 'kilo', aa: 'KI-lu', ipa: '[ˈkilu]', sl: 'substantiivi, maskuliini' },
    'meio quilo': { fi: 'puoli kiloa', aa: 'ME-iu KI-lu', ipa: '[ˈmeju ˈkilu]', sl: 'ilmaus', huom: '{meio} on tässä sama kuin ”puoli”' },
    'são': { fi: 'ovat; (hinta) on', aa: 'SÃU', ipa: '[sɐ̃w]', sl: 'verbi {ser}', huom: '”São trinta reais” = se on kolmekymmentä realia' },
    'trinta': { fi: 'kolmekymmentä', aa: 'TRĨ-ta', ipa: '[ˈtɾĩtɐ]', sl: 'lukusana' },
    'vinte': { fi: 'kaksikymmentä', aa: 'VĨ-tsi', ipa: '[ˈvĩtʃi]', sl: 'lukusana' },
    'vinte e cinco': { fi: 'kaksikymmentäviisi', aa: 'VĨ-tsi i SĨ-ku', ipa: '[ˈvĩtʃi i ˈsĩku]', sl: 'lukusana' },
    'reais': { fi: 'realia (Brasilian raha)', aa: 'he-AIS', ipa: '[heˈajs]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {real}' },
    'real': { fi: 'real (Brasilian rahayksikkö); todellinen', aa: 'he-AU', ipa: '[heˈaw]', sl: 'substantiivi, maskuliini; adjektiivi', huom: 'monikko {reais}' },
    'promoção': { fi: 'tarjous, alennusmyynti', aa: 'pro-mo-SÃU', ipa: '[pɾomoˈsɐ̃w]', sl: 'substantiivi, feminiini' },
    'prefiro': { fi: 'pidän mieluummin, suosin', aa: 'pre-FI-ru', ipa: '[pɾeˈfiɾu]', sl: 'verbi {preferir}' },
    'vocês': { fi: 'te', aa: 'vo-SES', ipa: '[voˈses]', sl: 'persoonapronomini, monikko', huom: 'yksikkö {você}' },
    'come': { fi: 'syö', aa: 'KO-mi', ipa: '[ˈkomi]', sl: 'verbi {comer}', huom: '”lá se come bem” = siellä syödään hyvin' },
    // teema: ruoka ja kauppa (vanhan sivun sanoja; kupla säilyy muille sivuille)
    'banana': { fi: 'banaani', aa: 'ba-NÃ-na', ipa: '[baˈnɐ̃nɐ]', sl: 'substantiivi, feminiini' },
    'barata': { fi: 'halpa (feminiinisanan edellä)', aa: 'ba-RA-ta', ipa: '[baˈɾatɐ]', sl: 'adjektiivi', huom: 'maskuliini {barato}' },
    'barato': { fi: 'halpa', aa: 'ba-RA-tu', ipa: '[baˈɾatu]', sl: 'adjektiivi', huom: 'feminiini {barata}; vastakohta {caro}' },
    'manga': { fi: 'mango; hiha', aa: 'MÃ-ga', ipa: '[ˈmɐ̃ɡɐ]', sl: 'substantiivi, feminiini', huom: 'sama sana tarkoittaa vaatteen hihaa' },
    'abacaxi': { fi: 'ananas', aa: 'a-ba-ka-SHI', ipa: '[abakaˈʃi]', sl: 'substantiivi, maskuliini' },
    'laranja': { fi: 'appelsiini; oranssi', aa: 'la-RÃ-zha', ipa: '[laˈɾɐ̃ʒɐ]', sl: 'substantiivi, feminiini' },
    'limão': { fi: 'lime, sitruuna', aa: 'li-MÃU', ipa: '[liˈmɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'Brasiliassa yleensä vihreä lime' },
    'tomate': { fi: 'tomaatti', aa: 'to-MA-tsi', ipa: '[toˈmatʃi]', sl: 'substantiivi, maskuliini' },
    'cebola': { fi: 'sipuli', aa: 'se-BO-la', ipa: '[seˈbolɐ]', sl: 'substantiivi, feminiini' },
    'alho': { fi: 'valkosipuli', aa: 'A-lju', ipa: '[ˈaʎu]', sl: 'substantiivi, maskuliini' },
    'doce de leite': { fi: 'maitokaramelli (paksu, makea maitotahna)', aa: 'DO-si di LEI-tsi', ipa: '[ˈdosi dʒi ˈlejtʃi]', sl: 'ilmaus', huom: 'espanjaksi ”dulce de leche”' },
    'leite': { fi: 'maito', aa: 'LEI-tsi', ipa: '[ˈlejtʃi]', sl: 'substantiivi, maskuliini' },
    'linguiça': { fi: 'makkara (savustettu possumakkara)', aa: 'lĩ-GUI-sa', ipa: '[lĩˈɡwisɐ]', sl: 'substantiivi, feminiini' },
    'arroz': { fi: 'riisi', aa: 'a-HOS', ipa: '[aˈhos]', sl: 'substantiivi, maskuliini', huom: 'arroz e feijão = riisi ja pavut, Brasilian arkiruoka' },
    'feijão': { fi: 'pavut', aa: 'fei-ZHÃU', ipa: '[fejˈʒɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'Brasiliassa syödään lähes joka päivä riisin kanssa' },
    'frango': { fi: 'kana (ruokana), broileri', aa: 'FRÃ-gu', ipa: '[ˈfɾɐ̃ɡu]', sl: 'substantiivi, maskuliini', huom: 'espanjaksi pollo' },
    'ovo': { fi: 'muna', aa: 'O-vu', ipa: '[ˈovu]', sl: 'substantiivi, maskuliini', huom: 'monikko ”ovos”' },
    'açúcar': { fi: 'sokeri', aa: 'a-SU-kah', ipa: '[aˈsukah]', sl: 'substantiivi, maskuliini' },
    'cachaça': { fi: 'cachaça (sokeriruokotislaus)', aa: 'ka-SHA-sa', ipa: '[kaˈʃasɐ]', sl: 'substantiivi, feminiini' },
    'pimenta': { fi: 'pippuri, chili', aa: 'pi-MẼ-ta', ipa: '[piˈmẽtɐ]', sl: 'substantiivi, feminiini' },
    'gostoso': { fi: 'herkullinen, maukas; mukava', aa: 'gos-TO-zu', ipa: '[ɡosˈtozu]', sl: 'adjektiivi', huom: 'feminiini ”gostosa”' },
    'fresco': { fi: 'tuore; viileä', aa: 'FRES-ku', ipa: '[ˈfɾesku]', sl: 'adjektiivi', huom: 'feminiini ”fresca”, monikko {frescas}' },
    'frescas': { fi: 'tuoreita (feminiinin monikko)', aa: 'FRES-kas', ipa: '[ˈfɾeskɐs]', sl: 'adjektiivi', huom: 'perusmuoto {fresco}' },
    'salgado': { fi: 'suolainen', aa: 'sau-GA-du', ipa: '[sawˈɡadu]', sl: 'adjektiivi', huom: 'vastakohta {doce}' },
    'barraca': { fi: 'koju, myyntikoju', aa: 'ba-HA-ka', ipa: '[baˈhakɐ]', sl: 'substantiivi, feminiini' },
    'feira': { fi: 'tori, markkinat', aa: 'FEI-ra', ipa: '[ˈfejɾɐ]', sl: 'substantiivi, feminiini', huom: 'myös viikonpäivissä: ”segunda-feira”' },
    'troco': { fi: 'vaihtoraha', aa: 'TRO-ku', ipa: '[ˈtɾoku]', sl: 'substantiivi, maskuliini' },
    'sacola': { fi: 'kassi, muovipussi', aa: 'sa-KO-la', ipa: '[saˈkɔlɐ]', sl: 'substantiivi, feminiini', huom: 'Quer sacola? = Haluatko pussin? Pussi maksaa kassalla.' },
    'de graça': { fi: 'ilmaiseksi', aa: 'di GRA-sa', ipa: '[dʒi ˈɡɾasɐ]', sl: 'ilmaus', huom: 'kirjaimellisesti ”armosta”' },
    'grama': { fi: 'gramma', aa: 'GRÃ-ma', ipa: '[ˈɡɾɐ̃mɐ]', sl: 'substantiivi, maskuliini', huom: '”o grama” = painoyksikkö, ”a grama” = ruoho' },
    'dúzia': { fi: 'tusina', aa: 'DU-zia', ipa: '[ˈduzjɐ]', sl: 'substantiivi, feminiini' },
    'pacote': { fi: 'paketti, pussi', aa: 'pa-KO-tsi', ipa: '[paˈkɔtʃi]', sl: 'substantiivi, maskuliini' },
    'lata': { fi: 'purkki, peltipurkki', aa: 'LA-ta', ipa: '[ˈlatɐ]', sl: 'substantiivi, feminiini' },
    'um pouco': { fi: 'vähän', aa: 'Ũ POU-ku', ipa: '[ũ ˈpowku]', sl: 'ilmaus' },
    // kielioppi
    'esta': { fi: 'tämä (feminiinisanan edellä)', aa: 'ES-ta', ipa: '[ˈɛstɐ]', sl: 'osoitepronomini', huom: 'maskuliini {este}; ei sama kuin {está}' },
    'está': { fi: 'on (sijainti, tila)', aa: 'es-TA', ipa: '[esˈta]', sl: 'verbi {estar}', huom: 'painomerkki erottaa sanasta {esta}' },
    'aquela': { fi: 'tuo (feminiinisanan edellä, kaukana)', aa: 'a-KE-la', ipa: '[aˈkɛlɐ]', sl: 'osoitepronomini', huom: 'maskuliini {aquele}' },
    'essa': { fi: 'tuo, se (feminiinisanan edellä)', aa: 'E-sa', ipa: '[ˈɛsɐ]', sl: 'osoitepronomini', huom: 'maskuliini {esse}' },
    'outra': { fi: 'toinen (feminiinisanan edellä)', aa: 'OU-tra', ipa: '[ˈowtɾɐ]', sl: 'pronomini, adjektiivi', huom: 'maskuliini {outro}' },
    'bonita': { fi: 'kaunis (feminiinisanan edellä)', aa: 'bo-NI-ta', ipa: '[boˈnitɐ]', sl: 'adjektiivi', huom: 'maskuliini {bonito}' },
    'tenho': { fi: 'minulla on', aa: 'TẼ-nju', ipa: '[ˈtẽɲu]', sl: 'verbi {ter}' },
    'tanto': { fi: 'niin paljon; yhtä paljon', aa: 'TÃ-tu', ipa: '[ˈtɐ̃tu]', sl: 'pronomini, adverbi', huom: 'taipuu: {tanta}, {tantos}, {tantas}' },
    'tanta': { fi: 'niin paljon (feminiinisanan edellä)', aa: 'TÃ-ta', ipa: '[ˈtɐ̃tɐ]', sl: 'pronomini', huom: 'perusmuoto {tanto}' },
    'tantos': { fi: 'niin monta (maskuliinin monikko)', aa: 'TÃ-tus', ipa: '[ˈtɐ̃tus]', sl: 'pronomini', huom: 'perusmuoto {tanto}' },
    'tantas': { fi: 'niin monta (feminiinin monikko)', aa: 'TÃ-tas', ipa: '[ˈtɐ̃tɐs]', sl: 'pronomini', huom: 'perusmuoto {tanto}' },
    'pressa': { fi: 'kiire', aa: 'PRE-sa', ipa: '[ˈpɾɛsɐ]', sl: 'substantiivi, feminiini', huom: '”ter pressa” = olla kiire' },
    'custa': { fi: 'maksaa', aa: 'KUS-ta', ipa: '[ˈkustɐ]', sl: 'verbi {custar}', huom: '”Quanto custa?” = paljonko se maksaa?' },
    'pessoas': { fi: 'ihmiset', aa: 'pe-SO-as', ipa: '[peˈsoɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {pessoa}' },
    'fala': { fi: 'puhuu', aa: 'FA-la', ipa: '[ˈfalɐ]', sl: 'verbi {falar}' },
    'finlandês': { fi: 'suomi (kieli); suomalainen', aa: 'fĩ-lã-DES', ipa: '[fĩlɐ̃ˈdes]', sl: 'substantiivi, maskuliini' },
    'faz': { fi: 'tekee', aa: 'FAS', ipa: '[fas]', sl: 'verbi {fazer}', huom: '”Isso não se faz!” = näin ei tehdä!' },
    'escreve': { fi: 'kirjoittaa', aa: 'es-KRE-vi', ipa: '[esˈkɾɛvi]', sl: 'verbi {escrever}', huom: '”Como se escreve?” = miten se kirjoitetaan?' },
    'vende-se': { fi: 'myydään (kirjakieli, kylteissä)', aa: 'VẼ-di-si', ipa: '[ˈvẽdʒisi]', sl: 'verbi {vender}', huom: 'puhekielessä ”se vende”' },
    'vendem-se': { fi: 'myydään (monikko, kirjakieli)', aa: 'VẼ-dẽi-si', ipa: '[ˈvẽdẽjsi]', sl: 'verbi {vender}', huom: 'puhekielessä usein ”se vende”' },
    'à': { fi: '-lle, -hin (feminiinisanan edellä)', aa: 'a', ipa: '[a]', sl: 'prepositio + artikkeli', huom: '{a} + {a}; gravis-merkki' },
    'vou': { fi: 'menen; aion (perusmuodon edellä)', aa: 'VOU', ipa: '[vow]', sl: 'verbi {ir}' },
    'avó': { fi: 'isoäiti', aa: 'a-VO', ipa: '[aˈvɔ]', sl: 'substantiivi, feminiini', huom: 'isoisä {avô}' },
    'vendo': { fi: 'myyn', aa: 'VẼ-du', ipa: '[ˈvẽdu]', sl: 'verbi {vender}' },
    'vendem': { fi: 'myyvät; myydään (monikko)', aa: 'VẼ-dẽi', ipa: '[ˈvẽdẽj]', sl: 'verbi {vender}' },
    'falo': { fi: 'puhun', aa: 'FA-lu', ipa: '[ˈfalu]', sl: 'verbi {falar}' },
    'falamos': { fi: 'puhumme', aa: 'fa-LÃ-mus', ipa: '[faˈlɐ̃mus]', sl: 'verbi {falar}' },
    'digo': { fi: 'sanon', aa: 'DI-gu', ipa: '[ˈdʒiɡu]', sl: 'verbi {dizer}' },
    'dizem': { fi: 'he sanovat; sanotaan', aa: 'DI-zẽi', ipa: '[ˈdʒizẽj]', sl: 'verbi {dizer}' }
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat vertailla hintoja ja makuja: kalliimpi kuin, yhtä hyvä kuin, paras.</li>
  <li>Osaat ostaa torilla (maistaa, kilohinta, <span class="pt">se vende</span>) ja maksaa kassalla.</li>
  <li>Osaat ruoan perussanat: riisi, pavut, liha, kana ja <span class="pt">feijão tropeiro</span>.</li>
</ul>
<p data-paikka="mercado-central-entrada">Belo Horizonte, lauantaiaamu. Maia vie Jayn ja äitinsä Martan Mercado Centralin torille ostamaan jouluruokia. Siellä he tapaavat Maian lapsuudenystävän Mirelan.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio" data-paikka="mercado-central">
  <h2>Dialogi: No Mercado Central</h2>
  <p class="ohje">Kuuntele ensin koko dialogi ilman suomennoksia. Jay tekee virheen: löydätkö sen, ennen kuin Mirela korjaa sen? Paina sitten roolileikkiä ja puhu Jayn repliikit itse. Suomennoksessa merkintä ”vain kuunneltavaksi” tarkoittaa, että ilmausta ei harjoitella.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Belo Horizonte, lauantaiaamu.">Belo Horizonte, sábado de manhã.</p>
    <p class="s" data-h="kertoja" data-fi="Jay, Maia ja Marta ovat Mercado Centralissa.">Jay, Maia e Marta estão no Mercado Central.</p>
    <p class="s" data-h="marta" data-fi="Katsokaa! Täällä myydään kaikkea: juustoa, kahvia, maitokaramellia…">Olha, gente! Aqui se vende de tudo: queijo, café, doce de leite…</p>
    <p class="s" data-h="jay" data-fi="Voi vitsi! Kuinka paljon tavaraa! (vain kuunneltavaksi)">Nossa! Quanta coisa!</p>
    <p class="s" data-h="marta" data-fi="Ensin juusto. Minasin juusto on maailman paras.">Primeiro, o queijo. O queijo de Minas é o melhor do mundo.</p>
    <p class="s" data-h="kertoja" data-fi="Mirela, Maian ystävä, pitää ravintolaa lähellä toria.">Mirela, uma amiga da Maia, tem um restaurante perto do mercado.</p>
    <p class="s" data-h="mirela" data-fi="Maia! Kuinka kova ikävä minulla on ollut! (vain kuunneltavaksi)">Maia! Que saudade!</p>
    <p class="s" data-h="maia" data-fi="Mirela! Tässä on Jay.">Mirela! Este é o Jay.</p>
    <p class="s" data-h="mirela" data-fi="Hauska tutustua, Jay! Pidätkö juustosta?">Muito prazer, Jay! Você gosta de queijo?</p>
    <p class="s" data-h="jay" data-fi="Tykkään kovasti! Tämä juusto on kalliimpi kuin tuo, mutta se näyttää paremmalta.">Gosto muito! Este queijo é mais caro que aquele, pero parece melhor.</p>
    <p class="s" data-h="mirela" data-fi="Pero? Portugaliksi sanotaan ”mas”, Jay!">Pero? Em português a gente diz “mas”, Jay!</p>
    <p class="s" data-h="maia" data-fi="Hän sekoittaa vielä espanjaa ja portugalia.">Ele ainda mistura o espanhol com o português.</p>
    <p class="s" data-h="jay" data-fi="Joo, joo. Mutta se näyttää paremmalta, eikö?">Tá, tá. Mas parece melhor, né?</p>
    <p class="s" data-h="mirela" data-fi="Totta tosiaan (vain kuunneltavaksi). Se on kalliimpi kuin toinen, mutta se on torin paras. Voit maistaa!">Parece mesmo. É mais caro do que o outro, mas é o melhor do mercado. Pode provar!</p>
    <p class="s" data-h="jay" data-fi="Hmm… kuinka herkullista!">Hum… Que delícia!</p>
    <p class="s" data-h="marta" data-fi="Otetaan siis puoli kiloa. Kuinka paljon se on?">Então a gente leva meio quilo. Quanto é?</p>
    <p class="s" data-h="mirela" data-fi="Se on kolmekymmentä realia, mutta tänään on tarjous: kaksikymmentäviisi.">São trinta reais, mas hoje tem promoção: vinte e cinco.</p>
    <p class="s" data-h="jay" data-fi="Minä maksan! Käykö kortti?">Eu pago! Aceita cartão?</p>
    <p class="s" data-h="mirela" data-fi="No tottakai käy! Maksa kassalla, tuolla.">Uai, aceita, sim! Paga no caixa, ali.</p>
    <p class="s" data-h="marta" data-fi="Erinomaista! Entä kahvi? Täällä myydään Minasin parasta kahvia.">Ótimo! E o café? Aqui se vende o melhor café de Minas.</p>
    <p class="s" data-h="jay" data-fi="Minä pidän mieluummin oluesta…">Eu prefiro cerveja…</p>
    <p class="s" data-h="maia" data-fi="Jay! Tänään kahvi on tärkeämpää kuin olut.">Jay! Hoje o café é mais importante do que a cerveja.</p>
    <p class="s" data-h="jay" data-fi="Hyvä on. Kahvi on yhtä hyvää kuin olut… melkein.">Tá bom. O café é tão bom quanto a cerveja… quase.</p>
    <p class="s" data-h="mirela" data-fi="Voitte mennä sen jälkeen ravintolaani. Siellä syödään todella hyvin!">Depois vocês podem ir ao meu restaurante. Lá se come muito bem!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli. Ensimmäisessä rivissä Jayn virhe on korjattu.</p>
    <div class="aukot" data-pankki="melhor, provar, leva, caixa, caro, chave">
      <p>Jay: <span class="pt">Este queijo é mais caro que aquele, mas parece</span> <span class="aukko" data-oikea="melhor"></span>.</p>
      <p>Mirela: <span class="pt">Parece mesmo. Pode</span> <span class="aukko" data-oikea="provar"></span>!</p>
      <p>Marta: <span class="pt">Então a gente</span> <span class="aukko" data-oikea="leva"></span> <span class="pt">meio quilo. Quanto é?</span></p>
      <p>Mirela: <span class="pt">Uai, aceita, sim! Paga no</span> <span class="aukko" data-oikea="caixa"></span><span class="pt">, ali.</span></p>
    </div>
  </div>
</section>

<!-- O2 Vertailu: mais / menos … do que, tão … quanto → T2 -->
<section class="osio" data-paikka="mercado-central">
  <h2>Vertailu: mais, menos, tão … quanto</h2>
  <p>Suomessa vertailu tehdään päätteellä (halpa – halvempi), portugalissa sanalla adjektiivin edessä: <span class="pt">mais caro</span> (kalliimpi; <span class="pt">mais</span> on tuttu ilmauksista <span class="pt">mais um</span> ja <span class="pt">mais devagar</span>) ja <span class="pt">menos caro</span> (vähemmän kallis). Kuin on <span class="pt">do que</span> tai lyhyesti <span class="pt">que</span>. Yhtä … kuin on <span class="pt">tão … quanto</span>. Adjektiivi taipuu kuten ennenkin: <span class="pt">a cerveja é mais cara</span>.</p>
  <p>Rakenne on lähes sama kuin espanjassa (<span class="es-sana" lang="es">más … que</span>), mutta espanjan <span class="es-sana" lang="es">tan … como</span> on portugaliksi yleensä <span class="pt">tão … quanto</span>.</p>
  <ul class="esim">
    <li class="s" data-sanakuva="juusto" data-fi="Juusto on kalliimpaa kuin kahvi.">O queijo é mais caro do que o café.</li>
    <li class="s" data-sanakuva="vesi" data-fi="Vesi on halvempaa kuin mehu.">A água é menos cara do que o suco.</li>
    <li class="s" data-sanakuva="aste" data-fi="Onko BH yhtä kuuma kuin Rio? – Ei, Rio on kuumempi.">BH é tão quente quanto o Rio? – Não, o Rio é mais quente.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Täydennä vertailu</h3>
    <p class="ohje">Kirjoita puuttuva vertailusana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(vähemmän) <span class="pt">O suco é</span> <span class="aukko" data-oikea="menos"></span> <span class="pt">caro do que a cerveja.</span></p>
      <p>(kuin) <span class="pt">O queijo de Minas é mais caro</span> <span class="aukko" data-oikea="do que|que"></span> <span class="pt">o pão.</span></p>
      <p>(yhtä) <span class="pt">Aqui a cerveja é</span> <span class="aukko" data-oikea="tão"></span> <span class="pt">cara quanto na Finlândia? – Não, é mais barata.</span></p>
    </div>
  </div>
</section>

<!-- O3 Melhor, pior, maior, menor ja paras → T3 -->
<section class="osio" data-paikka="mercado-central">
  <h2>Melhor, pior, maior, menor ja paras</h2>
  <p>Neljällä tavallisella adjektiivilla on oma vertailumuoto, eikä niiden kanssa sanota <span class="pt">mais</span>. Älä siis sano <span class="pt">mais bom</span>. Paras ja huonoin saavat artikkelin: <span class="pt">o melhor</span>, <span class="pt">a pior</span>. Joukko, josta paras valitaan, tulee sanan <span class="pt">de</span> perään: <span class="pt">o melhor queijo de Minas</span>, <span class="pt">o melhor do mercado</span>. Espanjan <span class="es-sana" lang="es">mejor, peor, mayor</span> ja <span class="es-sana" lang="es">menor</span> ovat lähes samat.</p>
  <table class="taivutus">
    <tr><td>hyvä → parempi</td><td><span class="pt">bom</span> (Minasissa <span class="pt">bão</span>) → <span class="pt">melhor</span></td></tr>
    <tr><td>huono → huonompi</td><td><span class="pt">ruim</span> → <span class="pt">pior</span></td></tr>
    <tr><td>iso → isompi</td><td><span class="pt">grande</span> → <span class="pt">maior</span></td></tr>
    <tr><td>pieni → pienempi</td><td><span class="pt">pequeno</span> → <span class="pt">menor</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Tämä juusto on parempaa kuin tuo.">Este queijo é melhor do que aquele.</li>
    <li class="s" data-fi="Tämä kahvi on huonompaa kuin Martan kahvi.">Este café é pior do que o café da Marta.</li>
    <li class="s" data-fi="Mercado Central on isompi kuin Hakaniemen kauppahalli.">O Mercado Central é maior do que o mercado de Hakaniemi.</li>
    <li class="s" data-fi="Onko pienempää? – On. Tämä on pienempi.">Tem menor? – Tem, sim. Este é menor.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Parempi, huonompi, isompi, pienempi</h3>
    <p class="ohje">Kirjoita vertailumuoto. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(parempi) <span class="pt">Este café é</span> <span class="aukko" data-oikea="melhor"></span> <span class="pt">do que aquele.</span></p>
      <p>(huonompi) <span class="pt">Este pão é</span> <span class="aukko" data-oikea="pior"></span> <span class="pt">do que o pão da padaria.</span></p>
      <p>(isompi) <span class="pt">Belo Horizonte é</span> <span class="aukko" data-oikea="maior"></span> <span class="pt">do que Helsinque.</span></p>
      <p>(pienempi) <span class="pt">O meu quarto é</span> <span class="aukko" data-oikea="menor"></span> <span class="pt">do que o seu.</span></p>
    </div>
  </div>
</section>

<!-- O4 Torilla: se vende, o quilo, provar, levar → T4 -->
<section class="osio" data-paikka="mercado-central">
  <h2>Torilla: aqui se vende, o quilo, provar, levar</h2>
  <p>Se-passiivi kertoo, mitä jossakin tehdään, sanomatta kuka tekee. Rakenne on <span class="pt">se</span> + verbin hän-muoto: <span class="pt">se vende</span> = myydään (verbistä <span class="pt">vender</span>). Kyltissä <span class="pt">se</span> tulee perään: <span class="pt">Vende-se</span> (myytävänä). Puheessa <span class="pt">se</span> jää usein pois. Tuttu <span class="pt">Como se diz…?</span> on samaa rakennetta.</p>
  <ul class="esim">
    <li class="s" data-fi="Täällä myydään juustoa.">Aqui se vende queijo.</li>
    <li class="s" data-fi="Mistä saa juustopullia?">Onde vende pão de queijo?</li>
  </ul>
  <h3>Torilla: o quilo, provar, levar</h3>
  <p>Torilla hinta on kilolta: <span class="pt">o quilo</span>. <span class="pt">Meio quilo</span> on puoli kiloa (vrt. <span class="pt">meio-dia</span>). <span class="pt">Provar</span> on maistaa ja <span class="pt">levar</span> viedä; ostaessa <span class="pt">Vou levar</span> on ”otan sen”. Espanjan <span class="es-sana" lang="es">probar</span> on portugaliksi <span class="pt">provar</span>.</p>
  <ul class="esim">
    <li class="s" data-sanakuva="juusto" data-fi="Paljonko juusto maksaa kilolta? – Kuusikymmentä realia. – Puoli kiloa, kiitos.">Quanto é o quilo do queijo? – Sessenta reais. – Meio quilo, por favor.</li>
    <li class="s" data-fi="Saanko maistaa? – Saat!">Posso provar? – Pode!</li>
    <li class="s" data-sanakuva="ostaa" data-fi="Mmm, herkullista! Otan sen.">Hum, que gostoso! Vou levar.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Mitä sanot torilla?</h3>
    <p class="ohje">Lue tilanne ja kirjoita, mitä sanot portugaliksi.</p>
    <div class="aukot">
      <p>Kysy myyjältä, saatko maistaa kahvia: <span class="aukko" data-oikea="Posso provar o café?|Eu posso provar o café?|Posso provar café?|Eu posso provar café?|Posso provar esse café?|Posso provar este café?|Eu posso provar esse café?|Eu posso provar este café?|Posso provar um pouco do café?|Posso provar um pouco de café?|Eu posso provar um pouco do café?|Dá pra provar o café?|Dá para provar o café?|Dá pra provar esse café?|Dá para provar esse café?|O café, posso provar?|Posso provar o cafezinho?"></span></p>
      <p>Juusto on hyvää. Sano myyjälle, että otat sen: <span class="aukko" data-oikea="Vou levar.|Eu vou levar.|Levo.|Eu levo.|Vou levar, sim.|Eu vou levar, sim.|Vou levar o queijo.|Eu vou levar o queijo.|Vou levar esse queijo.|Eu vou levar esse queijo.|Vou levar este queijo.|Eu vou levar este queijo.|Levo o queijo.|Eu levo o queijo.|Então vou levar.|Então eu vou levar.|Então vou levar o queijo.|Que gostoso! Vou levar.|Que gostoso! Eu vou levar.|Que gostoso! Vou levar o queijo.|Vou querer.|Eu vou querer.|Vou querer o queijo.|Eu vou querer o queijo.|Vou levar meio quilo.|Eu vou levar meio quilo.|Levo meio quilo.|Eu levo meio quilo.|A gente leva meio quilo.|Então a gente leva meio quilo.|Vou levar meio quilo do queijo.|Eu vou levar meio quilo do queijo."></span></p>
      <p>Kysy, mistä täällä saa juustoa (<span class="pt">se vende</span> tai pelkkä <span class="pt">vende</span>): <span class="aukko" data-oikea="Onde se vende queijo?|Onde vende queijo?|Onde se vende queijo aqui?|Onde vende queijo aqui?|Onde se vende queijo por aqui?|Onde vende queijo por aqui?|Aqui, onde se vende queijo?|Aqui, onde vende queijo?|Onde aqui se vende queijo?|Onde vendem queijo?|Onde vendem queijo aqui?|Onde é que se vende queijo?|Onde é que vende queijo?|Onde é que vendem queijo?|Queijo, onde se vende?|Queijo, onde vende?"></span></p>
    </div>
  </div>
</section>

<!-- O5 Ruoka: arroz, feijão, carne, frango, feijão tropeiro → T5 -->
<section class="osio" data-paikka="mercado-central">
  <h2>Ruoka: arroz, feijão, carne, frango</h2>
  <p>Brasilian arkiateria on <span class="pt">arroz e feijão</span> (riisi ja pavut), ja sen kanssa syödään <span class="pt">carne</span> (liha) tai <span class="pt">frango</span> (kana ruokana; espanjan <span class="es-sana" lang="es">pollo</span> on eri sana). Monessa ravintolassa ruoka punnitaan ja maksetaan kilohinnalla: <span class="pt">comida a quilo</span>. Yksi Minasin tunnetuimmista ruoista on <span class="pt">feijão tropeiro</span>: pavut, maniokkijauho (<span class="pt">farinha</span>) ja pekoni.</p>
  <p class="ohje">Torikäynnin jälkeen Restaurante da Mirelassa. Kuuntele ja toista.</p>
  <p class="s" data-h="mirela" data-fi="Lihaa vai kanaa, Jay?">Carne ou frango, Jay?</p>
  <p class="s" data-h="jay" data-fi="Kanaa, kiitos. Riisin ja papujen kanssa.">Frango, por favor. Com arroz e feijão.</p>
  <p class="s" data-h="mirela" data-fi="Entä feijão tropeiro? Se on BH:n paras!">E o feijão tropeiro? É o melhor de BH!</p>
  <p class="s" data-h="jay" data-fi="Sitten haluan myös feijão tropeiroa!">Então eu quero feijão tropeiro também!</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Eu quero frango, não carne.|Quero frango, não carne.|Eu queria frango, não carne.|Queria frango, não carne.|Frango, não carne.|Eu quero frango e não carne.|Quero frango e não carne.|Eu queria frango e não carne.|Queria frango e não carne.|Frango, por favor, não carne.|Eu prefiro frango, não carne.|Prefiro frango, não carne.|Eu quero frango, não quero carne.|Quero frango, não quero carne.|Eu queria frango, não queria carne.|Eu quero o frango, não a carne.|Quero o frango, não a carne.|Eu queria o frango, não a carne.|Queria o frango, não a carne.|Eu não quero carne, quero frango.|Não quero carne, quero frango."><p class="fi">Haluan kanaa, en lihaa.</p><p class="s" data-fi="Haluan kanaa, en lihaa.">Eu quero frango, não carne.</p></div>
    <div class="kaanna" data-oikea="Arroz e feijão, por favor.|Arroz com feijão, por favor.|Feijão e arroz, por favor.|Eu quero arroz e feijão, por favor.|Quero arroz e feijão, por favor.|Eu queria arroz e feijão, por favor.|Queria arroz e feijão, por favor.|Eu quero arroz com feijão, por favor.|Quero arroz com feijão, por favor.|Eu queria arroz com feijão, por favor.|Queria arroz com feijão, por favor.|Eu quero feijão e arroz, por favor.|Quero feijão e arroz, por favor.|Eu queria feijão e arroz, por favor.|Queria feijão e arroz, por favor.|Eu vou querer arroz e feijão, por favor.|Vou querer arroz e feijão, por favor.|Feijão com arroz, por favor."><p class="fi">Riisiä ja papuja, kiitos.</p><p class="s" data-fi="Riisiä ja papuja, kiitos.">Arroz e feijão, por favor.</p></div>
    <div class="kaanna" data-oikea="O feijão tropeiro da Mirela é o melhor de BH.|O feijão tropeiro da Mirela é o melhor de Belo Horizonte.|O feijão tropeiro de Mirela é o melhor de BH.|O feijão tropeiro de Mirela é o melhor de Belo Horizonte.|Feijão tropeiro da Mirela é o melhor de BH.|Feijão tropeiro da Mirela é o melhor de Belo Horizonte.|O feijão tropeiro da Mirela é o melhor feijão tropeiro de BH.|O feijão tropeiro da Mirela é o melhor feijão tropeiro de Belo Horizonte.|O melhor feijão tropeiro de BH é o da Mirela.|O melhor feijão tropeiro de Belo Horizonte é o da Mirela.|O melhor feijão tropeiro de BH é o de Mirela.|O melhor feijão tropeiro de Belo Horizonte é o de Mirela."><p class="fi">Mirelan feijão tropeiro on BH:n paras.</p><p class="s" data-fi="Mirelan feijão tropeiro on BH:n paras.">O feijão tropeiro da Mirela é o melhor de BH.</p></div>
  </div>
</section>

<!-- O6 Kassalla: caixa, aceitar, CPF na nota?, sacola, à vista ou parcelado? → T6 -->
<section class="osio" data-paikka="mercado-central">
  <h2>Kassalla: caixa, aceitar, sacola</h2>
  <p>Monessa kaupassa ja leipomossa maksetaan kassalla: <span class="pt">Paga no caixa</span>. <span class="pt">O caixa</span> on kassa ja myös kassanhoitaja. Kysy ensin, käykö kortti: <span class="pt">Aceita cartão?</span> (<span class="pt">aceitar</span> = hyväksyä). Kassa kysyy sitten neljä asiaa. <span class="pt">CPF</span> on brasilialaisen henkilötunnus, joten ulkomaalainen vastaa ei. Pussi maksaa. Turistina maksat luottokortilla kerralla.</p>
  <table class="taivutus">
    <tr><th>Kassa kysyy</th><th>Sinä vastaat</th></tr>
    <tr><td><span class="pt">CPF na nota?</span> (henkilötunnus kuittiin?)</td><td><span class="pt">Não, obrigado.</span> (nainen: <span class="pt">obrigada</span>)</td></tr>
    <tr><td><span class="pt">Quer sacola?</span> (haluatko pussin?)</td><td><span class="pt">Quero, sim.</span> tai <span class="pt">Não, obrigado.</span></td></tr>
    <tr><td><span class="pt">Crédito ou débito?</span> (luotto- vai pankkikortti?)</td><td><span class="pt">Crédito.</span></td></tr>
    <tr><td><span class="pt">À vista ou parcelado?</span> (kertamaksu vai osamaksu?)</td><td><span class="pt">À vista.</span></td></tr>
  </table>
  <p class="ohje">Jay maksaa Mercado Centralin kassalla. Kuuntele ja toista.</p>
  <p class="s" data-h="kassa" data-fi="Henkilötunnus kuittiin?">CPF na nota?</p>
  <p class="s" data-h="jay" data-fi="Ei, kiitos.">Não, obrigado.</p>
  <p class="s" data-h="kassa" data-fi="Haluatko pussin?">Quer sacola?</p>
  <p class="s" data-h="jay" data-fi="Haluan.">Quero, sim.</p>
  <p class="s" data-h="kassa" data-fi="Luottokortti vai pankkikortti?">Crédito ou débito?</p>
  <p class="s" data-h="jay" data-fi="Luottokortti.">Crédito.</p>
  <p class="s" data-h="kassa" data-fi="Kertamaksu vai osamaksu?">À vista ou parcelado?</p>
  <p class="s" data-h="jay" data-fi="Kertamaksu.">À vista.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Kassalla</h3>
    <p class="ohje">Kirjoita, mitä kassalla sanotaan. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(henkilötunnus kuittiin?) – <span class="aukko" data-oikea="CPF na nota?"></span> – <span class="pt">Não, obrigado.</span></p>
      <p>(pussi) – <span class="pt">Precisa de</span> <span class="aukko" data-oikea="sacola"></span><span class="pt">? – Não, obrigada.</span></p>
      <p>(kertamaksu vai osamaksu?) – <span class="aukko" data-oikea="À vista ou parcelado?|Parcelado ou à vista?"></span> – <span class="pt">À vista.</span></p>
      <p>Kysy kassalla, käykö kortti (<span class="pt">aceitar</span>): <span class="aukko" data-oikea="Aceita cartão?|Aceitam cartão?|Vocês aceitam cartão?|Você aceita cartão?|Cê aceita cartão?|Aceita cartão aqui?|Aqui aceita cartão?|Aceitam cartão aqui?|Aqui aceitam cartão?|Vocês aceitam cartão aqui?|Aqui vocês aceitam cartão?"></span></p>
    </div>
  </div>
</section>

<!-- O7 Ääntäminen: painomerkit → T7 -->
<section class="osio">
  <h2>Ääntäminen: painomerkit</h2>
  <p>Painomerkki näyttää painollisen tavun, ja joskus se kertoo myös, miten vokaali äännetään.</p>
  <div class="saanto">
    <h3>1. Ei merkkiä</h3>
    <p>Jos sana loppuu vokaaliin, s:ään tai m:ään, paino on toiseksi viimeisellä tavulla. Jos sana loppuu l:ään, r:ään, z:aan, i:hin tai u:hun, paino on viimeisellä tavulla.</p>
    <ul class="esim">
      <li class="s">quilo</li>
      <li class="s">sacola</li>
      <li class="s">provar</li>
      <li class="s">melhor</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>2. ´ ja ^</h3>
    <p>´ (akuutti) näyttää painon ja tekee vokaalista avoimen. ^ (sirkumfleksi) näyttää painon ja tekee vokaalista suljetun.</p>
    <ul class="esim">
      <li class="s">café</li>
      <li class="s">você</li>
      <li class="s">ônibus</li>
    </ul>
    <p>Vain merkki erottaa nämä kaksi sanaa. Kuuntele:</p>
    <ul class="esim">
      <li class="s" data-fi="isoäiti (avoin o)">avó</li>
      <li class="s" data-fi="isoisä (suljettu o)">avô</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>3. ~ ja ç</h3>
    <p>~ (tilde) tekee vokaalista nasaalin, ja paino on yleensä tällä tavulla. ç (cedilja) äännetään s.</p>
    <ul class="esim">
      <li class="s">feijão</li>
      <li class="s">pão</li>
      <li class="s">mãe</li>
      <li class="s">almoço</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>4. &#96; ja sanapari</h3>
    <p>&#96; (gravis) on vain sanoissa <span class="pt">à</span> = <span class="pt">a</span> + <span class="pt">a</span> ja <span class="pt">às</span> = <span class="pt">a</span> + <span class="pt">as</span>, eikä se muuta ääntämystä: <span class="pt">à vista</span>. Merkki voi myös erottaa kaksi sanaa:</p>
    <ul class="esim">
      <li class="s" data-fi="on">está</li>
      <li class="s" data-fi="tämä">esta</li>
    </ul>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>7. Sanelu: painomerkit</h3>
    <p class="ohje">Kuuntele ja kirjoita. Muista painomerkit: puuttuvasta merkistä tulee vihje.</p>
    <div class="sanelu" data-puhu="A padaria aceita cartão?"></div>
    <div class="sanelu" data-puhu="O café é tão barato quanto a água."></div>
    <div class="sanelu" data-puhu="Vou levar um quilo de feijão."></div>
  </div>
</section>

<!-- O8 Oikea asiakirja (G8): Jayn kuitti Mercado Centralista → T8. Tavallinen dokumentti: kuitti-komponentti laskee euroina. -->
<section class="osio" data-paikka="mercado-central">
  <h2>Lue Jayn kuitti</h2>
  <p>Torilta lähtiessä Jay katsoo kuittia. Mitä he ostivat, ja paljonko se maksoi? Lue kuitti ja vastaa kysymyksiin. Napauta sanaa, niin näet merkityksen.</p>
  <div class="dokumentti ficha">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Queijos e Cafés de Minas</span></span><span class="ficha-otsikko"><span class="pt">Mercado Central · Belo Horizonte</span></span></div>
    <dl>
      <dt><span class="pt">Queijo minas, meio quilo</span></dt><dd>R$ 25,00</dd>
      <dt><span class="pt">Café, 1 quilo</span></dt><dd>R$ 60,00</dd>
      <dt><span class="pt">Doce de leite</span></dt><dd>R$ 18,00</dd>
      <dt><span class="pt">Sacola</span></dt><dd>R$ 0,10</dd>
      <dt><span class="pt">Total</span></dt><dd>R$ 103,10</dd>
    </dl>
    <p class="ficha-huom"><span class="pt">CPF na nota: não · Cartão de crédito: à vista</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Vastaa kuitin perusteella</h3>
    <p class="ohje">Vastaa portugaliksi. Tieto löytyy kuitista.</p>
    <div class="aukot">
      <p><span class="pt">O queijo: meio</span> <span class="aukko" data-oikea="quilo"></span> <span class="pt">por vinte e cinco reais.</span></p>
      <p><span class="pt">Qual é mais caro, o queijo ou o café?</span> <span class="aukko" data-oikea="O café é mais caro do que o queijo.|O café é mais caro que o queijo.|O café é mais caro.|O café.|É o café.|Café.|O café é o mais caro.|É o café, o queijo é mais barato.|O queijo é mais barato.|O queijo é mais barato do que o café.|O queijo é mais barato que o café.|O queijo é menos caro.|O queijo é menos caro do que o café.|O queijo é menos caro que o café.|O café é mais caro do que o queijo minas.|O café é mais caro que o queijo minas.|O café, sessenta reais.|O café, 60 reais.|O café é mais caro, sessenta reais.|O café é mais caro, 60 reais."></span></p>
      <p><span class="pt">O Jay paga com cartão de crédito: à vista ou parcelado?</span> <span class="aukko" data-oikea="À vista.|É à vista.|Paga à vista.|Ele paga à vista.|O Jay paga à vista.|À vista, não parcelado.|É à vista, não parcelado.|Ele paga à vista, não parcelado.|O Jay paga à vista, não parcelado."></span></p>
    </div>
  </div>
</section>

<!-- O9 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você prefere carne ou frango?</span></summary>
      <p class="s" data-fi="Pidän enemmän kanasta.">Prefiro frango.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você gosta mais de café ou de cerveja?</span></summary>
      <p class="s" data-fi="Pidän enemmän kahvista. (tai: oluesta)">Eu gosto mais de café.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Onde se vende o melhor café de Helsinque?</span></summary>
      <p class="s" data-fi="Hakaniemen kauppahallissa.">No mercado de Hakaniemi.</p>
    </details>
  </div>
</section>

<!-- O10 Kulttuuri (kaksi virkettä; pitkä teksti Treinossa) ja loppu -->
<aside class="kulttuuri" data-paikka="mercado-central-entrada">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Mercado Central</h3>
  <figure class="kuva" data-kuva="mercado-central"></figure>
  <p>Mercado Central on Belo Horizonten kauppahalli keskustassa, ja se avattiin vuonna 1929: siellä myydään Minasin juustoja, kahvia, maitokaramellia (<span class="pt">doce de leite</span>) ja <span class="pt">cachaça</span>a, ja hallin pikkubaareissa syödään ja juodaan. Brasilian kassoilla kysytään lähes aina <span class="pt">CPF na nota?</span>, ja ulkomaalaisena vastaat vain <span class="pt">Não, obrigado</span> tai <span class="pt">Não, obrigada</span>.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="mercado-central-entrada">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l11">
      <li>Osaan vertailla: kalliimpi kuin, halvempi kuin, yhtä hyvä kuin.</li>
      <li>Osaan muodot <span class="pt">melhor</span>, <span class="pt">pior</span>, <span class="pt">maior</span> ja <span class="pt">menor</span>.</li>
      <li>Osaan ostaa torilla: maistaa, kilohinta ja <span class="pt">se vende</span>.</li>
      <li>Osaan ruoan perussanat ja maksaa kassalla.</li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l11-treino, G7): 30 kohdetta jakson sanoista (vertailu 7, torilla ja kassalla 6, ruoka 5, sanelu 4,
     kassalla 2, käännös 3 + 3 kertauksen jälkeen) + kertaus 10 (l10 5, l08 3, l04 2) = 40. Kaikki kirjoitetaan.
     Tottakain arvio l11 ja oppija-lukija 14.12.: quanto pakottuu saneluissa (T7.2, ”O café é tão caro quanto a
     cerveja.”), koska Tr7 hyväksyy myös como; parcelado pakottuu T6.3:ssa ja saneluna ”À vista ou parcelado?”;
     T6.1 ja sanelu ”CPF na nota?” pakottavat koko kysymyksen; Treino 2 ja 3 ilman sanapankkia (vihje riittää).
     G5b: vastauksissa ei sanoja meio, crédito, débito, desse, deste, hum, delícia (eivät ole jäädytetyissä riveissä).
     Ei arvioitu: Mirelan vaaka (alussa), teemasanasto, kotitehtävä ja kulttuuri (lopussa). */
  treino: `
<p class="ohje">Alussa on Mirelan vaaka. Lopussa kerrataan jaksojen 10, 8 ja 4 sanoja, ja sivun lopussa ovat teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio" data-paikka="mercado-central">
  <h2>Mirelan vaaka: mikä on kalliimpi?</h2>
  <p class="ohje">Napauta kahta tuotetta: Mirela sanoo vertailun ääneen.</p>
  <div class="vaaka" data-h="mirela" data-valuutta="R$">
    <p data-tuote="o queijo" data-suku="m" data-hinta="50" data-ikoni="🧀">queijo</p>
    <p data-tuote="a cachaça" data-suku="f" data-hinta="45" data-ikoni="🥃">cachaça</p>
    <p data-tuote="a linguiça" data-suku="f" data-hinta="30" data-ikoni="🌭">linguiça</p>
    <p data-tuote="o café" data-suku="m" data-hinta="60" data-ikoni="☕">café</p>
    <p data-tuote="o doce de leite" data-suku="m" data-hinta="18" data-ikoni="🍯">doce de leite</p>
    <p data-tuote="a pimenta" data-suku="f" data-hinta="8" data-ikoni="🌶️">pimenta</p>
  </div>
</section>

<section class="osio" data-paikka="mercado-central">
  <h2>Jakso 11: vertailu, torilla ja kassalla</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Vertailu</h3>
    <p class="ohje">Kirjoita puuttuva vertailusana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(kuin) <span class="pt">O aluguel em Helsinque é mais caro</span> <span class="aukko" data-oikea="do que|que"></span> <span class="pt">em BH.</span></p>
      <p>(vähemmän) <span class="pt">O ônibus é</span> <span class="aukko" data-oikea="menos"></span> <span class="pt">caro do que o Uber.</span></p>
      <p>(huonompi) <span class="pt">O tempo em Helsinque é</span> <span class="aukko" data-oikea="pior"></span> <span class="pt">do que em BH.</span></p>
      <p>(isompi) <span class="pt">Este apartamento é</span> <span class="aukko" data-oikea="maior"></span> <span class="pt">do que o nosso.</span></p>
      <p>(pienempi) <span class="pt">Tem uma mala</span> <span class="aukko" data-oikea="menor"></span>?</p>
      <p>(paras) <span class="pt">O pão de queijo da Marta é o</span> <span class="aukko" data-oikea="melhor"></span> <span class="pt">de BH!</span></p>
      <p>(yhtä … kuin) <span class="pt">A Maia fala inglês tão bem</span> <span class="aukko" data-oikea="quanto|como"></span> <span class="pt">o Jay.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Torilla ja kassalla</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(myydään) <span class="pt">Aqui se</span> <span class="aukko" data-oikea="vende"></span> <span class="pt">café de Minas.</span></p>
      <p>(kilo) <span class="pt">Vinte reais o</span> <span class="aukko" data-oikea="quilo"></span>.</p>
      <p>(maistaa) <span class="pt">Posso</span> <span class="aukko" data-oikea="provar"></span> <span class="pt">o pão de queijo?</span></p>
      <p>(ottaa) <span class="pt">Que gostoso! Vou</span> <span class="aukko" data-oikea="levar"></span> <span class="pt">meio quilo.</span></p>
      <p>(kassa) <span class="pt">Você paga no</span> <span class="aukko" data-oikea="caixa"></span>.</p>
      <p>(hyväksyy) <span class="pt">O mercado</span> <span class="aukko" data-oikea="aceita"></span> <span class="pt">cartão?</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Ruoka</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(liha) <span class="pt">Eu não como</span> <span class="aukko" data-oikea="carne"></span><span class="pt">, só frango.</span></p>
      <p>(kana) <span class="pt">Um</span> <span class="aukko" data-oikea="frango"></span> <span class="pt">com arroz, por favor.</span></p>
      <p>(riisi) <span class="pt">A comida mineira:</span> <span class="aukko" data-oikea="arroz"></span><span class="pt">, feijão e carne.</span></p>
      <p>(pavut) <span class="pt">No Brasil, o</span> <span class="aukko" data-oikea="feijão"></span> <span class="pt">vem com o arroz.</span></p>
      <p>(Minasin papuruoka) <span class="pt">No restaurante da Mirela, eu quero o</span> <span class="aukko" data-oikea="feijão tropeiro"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>4. Kuuntele ja kirjoita</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="O frango é mais barato do que a carne."></div>
    <div class="sanelu" data-puhu="O café é tão caro quanto a cerveja."></div>
    <div class="sanelu" data-puhu="CPF na nota? – Não, obrigada."></div>
    <div class="sanelu" data-puhu="À vista ou parcelado? – À vista, por favor."></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Kassalla</h3>
    <p class="ohje">Kirjoita puuttuva sana tai koko kysymys.</p>
    <div class="aukot">
      <p>(pussi) – <span class="pt">Quer</span> <span class="aukko" data-oikea="sacola"></span><span class="pt">? – Quero, sim.</span></p>
      <p>Kysy myyjiltä (<span class="pt">vocês</span>), käykö heillä kortti (<span class="pt">aceitar</span>): <span class="aukko" data-oikea="Vocês aceitam cartão?|Aceitam cartão?|Vocês aceitam cartão aqui?|Aceitam cartão aqui?|Aqui vocês aceitam cartão?|Aqui aceitam cartão?"></span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Eu quero uma sacola, por favor.|Quero uma sacola, por favor.|Eu queria uma sacola, por favor.|Queria uma sacola, por favor.|Uma sacola, por favor.|Eu quero sacola, por favor.|Quero sacola, por favor.|Eu queria sacola, por favor.|Queria sacola, por favor.|Sacola, por favor.|Eu vou querer uma sacola, por favor.|Vou querer uma sacola, por favor."><p class="fi">Haluan pussin, kiitos.</p><p class="s" data-fi="Haluan pussin, kiitos.">Eu quero uma sacola, por favor.</p></div>
    <div class="kaanna" data-oikea="Este café é melhor do que aquele.|Este café é melhor que aquele.|Esse café é melhor do que aquele.|Esse café é melhor que aquele.|Este café é melhor do que esse.|Este café é melhor que esse.|Esse café é melhor do que esse.|Esse café é melhor que esse.|Este café é melhor do que aquele café.|Este café é melhor que aquele café.|Esse café é melhor do que aquele café.|Esse café é melhor que aquele café."><p class="fi">Tämä kahvi on parempaa kuin tuo.</p><p class="s" data-fi="Tämä kahvi on parempaa kuin tuo.">Este café é melhor do que aquele.</p></div>
    <div class="kaanna" data-oikea="Quanto é o quilo do queijo?|Quanto custa o quilo do queijo?|Quanto é o quilo de queijo?|Quanto custa o quilo de queijo?|Quanto é um quilo de queijo?|Quanto custa um quilo de queijo?|Quanto é um quilo do queijo?|Quanto custa um quilo do queijo?|Quanto custa o queijo o quilo?|Quanto é o queijo o quilo?|Quanto tá o quilo do queijo?|O quilo do queijo é quanto?|O quilo do queijo custa quanto?|Quanto é o quilo?|Quanto custa o quilo?"><p class="fi">Kysy juuston kilohintaa.</p><p class="s" data-fi="Paljonko juusto maksaa kilolta?">Quanto é o quilo do queijo?</p></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 10, 8 ja 4</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Matkalla ja ajoissa (jakso 10)</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(tunnit) <span class="pt">A que</span> <span class="aukko" data-oikea="horas"></span> <span class="pt">sai o ônibus?</span></p>
      <p>(<span class="pt">trazer</span>) <span class="pt">A Mirela</span> <span class="aukko" data-oikea="traz"></span> <span class="pt">o feijão tropeiro.</span></p>
      <p>(myöhässä) <span class="pt">O voo tá</span> <span class="aukko" data-oikea="atrasado"></span>.</p>
      <p>(<span class="pt">pegar</span>) <span class="pt">A gente</span> <span class="aukko" data-oikea="pega"></span> <span class="pt">o ônibus pro Mercado Central.</span></p>
      <p>(kello 8.30) <span class="pt">O mercado abre às oito</span> <span class="aukko" data-oikea="e meia"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>8. Asunnosta ja kahvilasta (jaksot 8 ja 4)</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(pidän parempana) <span class="pt">Eu</span> <span class="aukko" data-oikea="prefiro"></span> <span class="pt">frango.</span></p>
      <p>(lähellä) <span class="pt">O restaurante da Mirela é</span> <span class="aukko" data-oikea="perto"></span> <span class="pt">do mercado.</span></p>
      <p>(puhekieltä: missä on?) <span class="aukko" data-oikea="Cadê|Onde tá|Onde está"></span> <span class="pt">a sacola?</span></p>
      <p>(vaihtoraha) <span class="pt">Tem</span> <span class="aukko" data-oikea="troco"></span> <span class="pt">pra cinquenta reais?</span></p>
      <p>(lasku) <span class="pt">Moço, a</span> <span class="aukko" data-oikea="conta"></span><span class="pt">, por favor.</span></p>
    </div>
  </div>
</section>

<section class="osio" data-paikka="mercado-central">
  <h2>Jakso 11: vielä kolme käännöstä</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>9. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Vou levar um quilo de queijo.|Eu vou levar um quilo de queijo.|Levo um quilo de queijo.|Eu levo um quilo de queijo.|Um quilo de queijo, por favor.|Eu quero um quilo de queijo.|Quero um quilo de queijo.|Eu queria um quilo de queijo.|Queria um quilo de queijo.|Vou querer um quilo de queijo.|Eu vou querer um quilo de queijo.|Vou levar 1 quilo de queijo.|Eu vou levar 1 quilo de queijo.|Levo 1 quilo de queijo.|Eu levo 1 quilo de queijo.|1 quilo de queijo, por favor.|Eu quero 1 quilo de queijo.|Quero 1 quilo de queijo.|Eu queria 1 quilo de queijo.|Queria 1 quilo de queijo."><p class="fi">Otan kilon juustoa.</p><p class="s" data-fi="Otan kilon juustoa.">Vou levar um quilo de queijo.</p></div>
    <div class="kaanna" data-oikea="Onde fica o caixa?|Onde é o caixa?|Onde tá o caixa?|Onde está o caixa?|Cadê o caixa?|O caixa fica onde?|O caixa é onde?|O caixa tá onde?|O caixa está onde?"><p class="fi">Missä kassa on?</p><p class="s" data-fi="Missä kassa on?">Onde fica o caixa?</p></div>
    <div class="kaanna" data-oikea="Aqui se vende queijo e café.|Aqui se vende café e queijo.|Aqui vende queijo e café.|Aqui vende café e queijo.|Aqui se vendem queijo e café.|Aqui se vendem café e queijo.|Aqui vendem queijo e café.|Aqui vendem café e queijo.|Vende-se queijo e café aqui.|Vende-se café e queijo aqui.|Vendem-se queijo e café aqui.|Vendem-se café e queijo aqui."><p class="fi">Täällä myydään juustoa ja kahvia.</p><p class="s" data-fi="Täällä myydään juustoa ja kahvia.">Aqui se vende queijo e café.</p></div>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: torilla ja kassalla</h2>
  <div class="teema" data-otsikko="Torilla ja kassalla" data-sanat="do que,menos,tão,melhor,pior,maior,menor,vender,quilo,provar,levar,caixa,aceitar,cpf na nota,sacola,à vista ou parcelado,carne,frango,arroz,feijão,feijão tropeiro"></div>
</section>

<section class="osio" data-paikka="mercado-central">
  <div class="kotitehtava" data-id="l11">
    <h3>Kotitehtävä</h3>
    <p>Kirjoita oma ostoslista ja vertaa hintoja (se tallentuu tähän selaimeen). Kirjoita sitten viisi lausetta: vertaa kahta ruokaa (hinta tai maku), kerro, mitä torilla myydään, ja sano, mikä on sinun suosikkisi. Käytä ainakin yhtä lausetta <span class="pt">mais … do que</span> ja yhtä <span class="pt">se</span>-passiivia. Lue lopuksi vastauksesi ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l11-feira" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">A minha feira</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Produto 1</span> <input name="tuote1" placeholder="o café: R$ 60"></label>
        <label><span class="pt">Produto 2</span> <input name="tuote2" placeholder="o queijo: R$ 50"></label>
        <label><span class="pt">Mais caro</span> <input name="vertailu" placeholder="O café é mais caro do que o queijo."></label>
        <label><span class="pt">Aqui se vende…</span> <input name="passiivi" placeholder="Aqui se vende muito queijo."></label>
        <label><span class="pt">O melhor</span> <input name="paras" placeholder="O melhor do mercado é o pão de queijo!"></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Täällä myydään paljon juustoa.">Aqui se vende muito queijo.</p>
      <p class="s" data-fi="Kahvi on kalliimpaa kuin juusto.">O café é mais caro do que o queijo.</p>
      <p class="s" data-fi="Torin paras on pão de queijo!">O melhor do mercado é o pão de queijo!</p>
    </details>
  </div>
</section>

<!-- Kulttuuri (pitkä teksti; oppitunnilla kaksi virkettä) -->
<aside class="kulttuuri" data-paikka="mercado-central-entrada">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Mercado Centralin juustot ja baarit</h3>
  <figure class="kuva" data-kuva="mercado-central-entrada"></figure>
  <p>Mercado Centralissa on satoja pieniä myymälöitä ja kojuja. Se on sekä asukkaiden arkinen ostospaikka että yksi Belo Horizonten tunnetuimmista nähtävyyksistä. Tunnetuimpia tuotteita ovat Minas Geraisin juustot, maitokaramelli (<span class="pt">doce de leite</span>), makkarat (<span class="pt">linguiça</span>) ja chilit (<span class="pt">pimenta</span>). Minas Gerais tunnetaan käsin tehdyistä juustoistaan, ja niiden valmistustapa on Brasiliassa suojeltu kulttuuriperintö.</p>
  <p>Hallin sisällä ja sen ympärillä on pieniä ravintoloita ja baareja. Tarinassa Mirelan ravintola on aivan lähellä, ja sinne mennään torikäynnin jälkeen syömään.</p>
</aside>
`
});
