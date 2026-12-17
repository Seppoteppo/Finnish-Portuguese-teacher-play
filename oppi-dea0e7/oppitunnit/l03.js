/* Jakso 3: Joululahjaostoksilla Hakaniemen kauppahallissa. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l03 ja ”Tottakain arvio l02–l05 ja pääistunnon päätökset”; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l03). Merkinnät: O = opetuslohko (opetusteksti), T = tehtävä. Opetuslohkot O1–O9, kunkin
   perässä tehtävä T1–T8 (kaikki kirjoitettavia), Treino-sivu kentässä treino. Dialogin 20 äänitettyä repliikkiä ennallaan
   (Maia, Jay ja myyjä ovat Cartesia-ottoja); kaksi uutta repliikkiä vain kertojalle dialogin loppuun. O6:n leipomokohtaus
   neutraaleilla rooleilla: asiakas mies7, leipomon myyjä kertojan äänellä (nainen5 on jo myyjällä). Jay ja Maia eivät saa
   toista ääntä (pääistunto 14.12.). */
Kurssi.lisaa({
  id: 'l03',
  lyhyt: '3',
  jakso: 'Jakso 3',
  otsikko: 'Asiointi: há, artikkelit ja suku',
  lahde: 'Aihe: asiointi, kaupat, hinnat, numerot 11–20 · Kielioppi: há ja tem, suku ja luku, artikkelit, no / na / do / da · Ääntäminen: nasaalivokaalit',
  aiheet: ['raha', 'ruoka', 'numerot', 'kaupunki'],
  uudistettu: true,
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, tekee joululahjalistaa' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, haluaisi oluen' },
    vendedora: { nimi: 'Myyjä', tyyppi: 'nainen', vaihto: 5, kuvaus: 'brasilialainen kauppahallin myyjä Helsingissä' },
    cliente: { nimi: 'Asiakas', tyyppi: 'mies', vaihto: 7, kuvaus: 'asiakas leipomossa (esimerkkikohtaus)' },
    atendente: { nimi: 'Leipomon myyjä', tyyppi: 'kertoja', kuvaus: 'myyjä leipomossa (esimerkkikohtaus, kertojan ääni)' }
  },

  /* Jäädytetyt 25 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l03). Avain = rivin pääsana: o = o / a (os / as), caro = caro /
     cara, barato = barato / barata, querer = querer (eu quero), só = só (só isso), feliz natal = feliz Natal! / boas festas!
     Numerot 11–20 ovat lohko, jota ei lasketa (kuten l01:n 0–10). banheiro (l08.js), comprar (l04.js) ja feliz natal
     (l15.js) on määritelty myöhemmissä tiedostoissa; niitä ei lisätä tänne uudelleen (kirjoittajan ohje). */
  sanasto: [
    'há', 'tem', 'o', 'quanto custa', 'isso', 'caro', 'barato', 'querer', 'só', 'mais alguma coisa',
    'aqui', 'mercado', 'padaria', 'farmácia', 'sacolão', 'banheiro', 'presente', 'queijo', 'café', 'cerveja',
    'de nada', 'feliz natal', 'nó', 'comprar', 'pão'
  ],

  sanat: {
    // uudistus 14.12.2026: jakson uudet merkinnät (avaimet, joita ei ole missään muualla)
    'isso': { fi: 'tuo, tämä, se (kun osoitat tavaraa)', aa: 'I-su', ipa: '[ˈisu]', sl: 'osoittava pronomini', huom: 'Quanto custa isso? = paljonko tuo maksaa?; Só isso = siinä kaikki' },
    'querer': { fi: 'haluta', aa: 'ke-REH', ipa: '[keˈɾeh]', sl: 'verbi, perusmuoto', huom: 'eu {quero}, você {quer}, ele {quer}, ela {quer}; kaupassa: Eu quero um pão.' },
    'só isso': { fi: 'siinä kaikki; vain tämä', aa: 'SO I-su', ipa: '[sɔ ˈisu]', sl: 'ilmaus', huom: 'ostoksen lopuksi: Só isso, obrigado.' },
    'mais alguma coisa': { fi: 'jotain muuta?', aa: 'MAIZ au-GŨ-ma KOI-za', ipa: '[majz awˈɡũmɐ ˈkojzɐ]', sl: 'kysymys', huom: 'myyjän ja kassan kysymys; vastaus: Só isso, obrigado.' },
    'mais': { fi: 'enemmän, lisää; plus (laskussa)', aa: 'MAIS', ipa: '[majs]', sl: 'adverbi', huom: 'doze mais seis = kaksitoista plus kuusi' },
    'coisa': { fi: 'asia, tavara, juttu', aa: 'KOI-za', ipa: '[ˈkojzɐ]', sl: 'substantiivi, feminiini' },
    'sacolão': { fi: 'hedelmä- ja vihanneskauppa', aa: 'sa-ko-LÃU', ipa: '[sakoˈlɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'Minas: Belo Horizontessa hedelmät ja vihannekset ostetaan sacolãosta: vou pro sacolão' },
    'nó': { fi: 'vau!, voi että! (= {nossa})', aa: 'NO', ipa: '[nɔ]', sl: 'huudahdus, puhekieli', huom: 'Minas: lyhyt muoto sanasta nossa; kirjoitetaan myös nu. Nó, que caro! = Voi että, kuinka kallista!' },
    'cara': { fi: 'kallis (feminiinisanan edellä); puheessa myös: tyyppi, jätkä', aa: 'KA-ra', ipa: '[ˈkaɾɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {caro}; a cerveja é cara' },
    'caros': { fi: 'kalliit (maskuliinisanasta)', aa: 'KA-rus', ipa: '[ˈkaɾus]', sl: 'adjektiivi, monikko', huom: 'yksikkö {caro}' },
    'pão francês': { fi: 'tavallinen brasilialainen sämpylä', aa: 'PÃU frã-SES', ipa: '[ˈpɐ̃w fɾɐ̃ˈses]', sl: 'substantiivi, maskuliini', huom: 'kirjaimellisesti ”ranskalainen leipä”; leipomon aamun perusostos' },
    'francês': { fi: 'ranskalainen (mies); ranskan kieli', aa: 'frã-SES', ipa: '[fɾɐ̃ˈses]', sl: 'adjektiivi, substantiivi, maskuliini', huom: 'naiselle {francesa}' },
    'haver': { fi: 'olla olemassa (kirjakieli)', aa: 'a-VEH', ipa: '[aˈveh]', sl: 'verbi, perusmuoto', huom: 'tässä merkityksessä vain muodossa {há}; h on äänetön' },
    'família': { fi: 'perhe', aa: 'fa-MI-lja', ipa: '[faˈmiʎɐ]', sl: 'substantiivi, feminiini' },
    'grande': { fi: 'iso, suuri', aa: 'GRÃ-di', ipa: '[ˈɡɾɐ̃dʒi]', sl: 'adjektiivi', huom: 'sama muoto maskuliinille ja feminiinille' },
    'então': { fi: 'sitten; no niin; siis', aa: 'ẽ-TÃU', ipa: '[ẽˈtɐ̃w]', sl: 'adverbi' },
    'cerveza': { kieli: 'es', fi: 'olut (espanjaa!)', aa: 'ser-VE-sa', ipa: '[seɾˈβesa]', sl: 'espanjaa', huom: 'portugaliksi {cerveja}' },
    'volte sempre': { fi: 'tervetuloa uudelleen!', aa: 'VOU-tsi SẼ-pri', ipa: '[ˈvowtʃi ˈsẽpɾi]', sl: 'ilmaus', huom: 'kirjaimellisesti ”palaa aina”; kuitissa ja kaupan ovella' },
    'volte': { fi: 'palaa!, tule takaisin! (kohtelias)', aa: 'VOU-tsi', ipa: '[ˈvowtʃi]', sl: 'verbi', huom: 'perusmuoto {voltar}' },
    'total': { fi: 'yhteensä; summa', aa: 'to-TAU', ipa: '[toˈtaw]', sl: 'substantiivi, adjektiivi, maskuliini', huom: 'kuitin TOTAL = maksettava summa' },
    'queijo da serra': { fi: 'vuoristojuusto (Minasin juusto)', aa: 'KEI-zhu da SE-ha', ipa: '[ˈkejʒu da ˈsɛhɐ]', sl: 'ilmaus' },
    'serra': { fi: 'vuoristo, vuorijono', aa: 'SE-ha', ipa: '[ˈsɛhɐ]', sl: 'substantiivi, feminiini', huom: 'Belo Horizonten vieressä on Serra do Curral' },
    'por': { fi: 'kautta; takia; (sanoissa {por favor}) ole hyvä', aa: 'POH', ipa: '[poh]', sl: 'prepositio', huom: 'por favor = ole hyvä ja…, kiitos (pyytäessä)' },

    // dialogi
    'no mercado de hakaniemi': { fi: 'Hakaniemen kauppahallissa', aa: 'nu meh-KA-du di a-ka-NIE-mi', ipa: '[nu mehˈkadu dʒi akaˈni̯emi]', sl: 'ilmaus' },
    'mercado': { fi: 'tori, kauppahalli; (Brasiliassa) ruokakauppa', aa: 'meh-KA-du', ipa: '[mehˈkadu]', sl: 'substantiivi, maskuliini', huom: 'Brasiliassa ”vou pro mercado” = käyn ruokakaupassa; kauppahallikin on mercado' },
    'hakaniemi': { kieli: 'fi', fi: 'Hakaniemi (Helsingin kaupunginosa)', aa: 'HA-ka-nie-mi', ipa: '[ˈhɑkɑnieːmi]', sl: 'paikannimi' },
    'compram': { fi: 'ostavat, ostatte', aa: 'KÕ-prãu', ipa: '[ˈkõpɾɐ̃w]', sl: 'verbi', huom: 'perusmuoto {comprar}; ”eles compram” = he ostavat' },
    'presentes': { fi: 'lahjat', aa: 'pre-ZẼ-tsis', ipa: '[pɾeˈzẽtʃis]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {presente}' },
    'presente': { fi: 'lahja', aa: 'pre-ZẼ-tsi', ipa: '[pɾeˈzẽtʃi]', sl: 'substantiivi, maskuliini', huom: 'myös ”nykyisyys”; presentes = lahjat' },
    'presentes de natal': { fi: 'joululahjat', aa: 'pre-ZẼ-tsis di na-TAU', ipa: '[pɾeˈzẽtʃis dʒi naˈtaw]', sl: 'ilmaus' },
    'natal': { fi: 'joulu', aa: 'na-TAU', ipa: '[naˈtaw]', sl: 'substantiivi, maskuliini', huom: 'myös ”syntymä”; Natal on myös kaupungin nimi' },
    'queijo': { fi: 'juusto', aa: 'KEI-zhu', ipa: '[ˈkejʒu]', sl: 'substantiivi, maskuliini', huom: 'espanjaksi queso' },
    'cafés': { fi: 'kahvit', aa: 'ka-FES', ipa: '[kaˈfɛs]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {café}; ”dois cafés” = kaksi kahvia' },
    'chocolate': { fi: 'suklaa', aa: 'sho-ko-LA-tsi', ipa: '[ʃokoˈlatʃi]', sl: 'substantiivi, maskuliini' },
    'chocolates': { fi: 'suklaat, suklaakonvehdit', aa: 'sho-ko-LA-tsis', ipa: '[ʃokoˈlatʃis]', sl: 'substantiivi, maskuliini, monikko' },
    'cerveja': { fi: 'olut', aa: 'seh-VE-zha', ipa: '[sehˈveʒɐ]', sl: 'substantiivi, feminiini' },
    'peixe': { fi: 'kala', aa: 'PEI-shi', ipa: '[ˈpejʃi]', sl: 'substantiivi, maskuliini' },
    'lista': { fi: 'lista', aa: 'LIS-ta', ipa: '[ˈlistɐ]', sl: 'substantiivi, feminiini' },
    'para o meu pai': { fi: 'isälleni', aa: 'PA-ra u MEU PAI', ipa: '[ˈpaɾɐ u ˈmew paj]', sl: 'ilmaus' },
    'para a minha mãe': { fi: 'äidilleni', aa: 'PA-ra a MĨ-nja MÃI', ipa: '[ˈpaɾɐ a ˈmĩɲɐ mɐ̃j]', sl: 'ilmaus' },
    'para mim': { fi: 'minulle', aa: 'PA-ra MĨ', ipa: '[ˈpaɾɐ ˈmĩ]', sl: 'ilmaus', huom: 'prepositioiden jälkeen {mim}, ei {eu}' },
    'mim': { fi: 'minua, minulle (prepositioiden jälkeen)', aa: 'MĨ', ipa: '[mĩ]', sl: 'persoonapronomini', huom: 'para mim, de mim' },
    'há': { fi: 'on, löytyy, on olemassa', aa: 'A', ipa: '[a]', sl: 'verbi {haver}', huom: 'ei muutu monikossa; puheessa usein {tem}. Espanjan hay.' },
    'há cerveja aqui': { fi: 'onko täällä olutta?', aa: 'A seh-VE-zha a-KI', ipa: '[a sehˈveʒɐ aˈki]', sl: 'kysymys' },
    'os presentes': { fi: 'lahjat', aa: 'us pre-ZẼ-tsis', ipa: '[us pɾeˈzẽtʃis]', sl: 'ilmaus' },
    'os': { fi: 'määräinen artikkeli, maskuliini monikko', aa: 'us', ipa: '[us]', sl: 'artikkeli', huom: 'yksikkö {o}; feminiini {as}' },
    'as': { fi: 'määräinen artikkeli, feminiini monikko', aa: 'as', ipa: '[as]', sl: 'artikkeli', huom: 'yksikkö {a}; maskuliini {os}' },
    'uns': { fi: 'joitakin (maskuliini monikko); noin (luvun edellä)', aa: 'ũs', ipa: '[ũs]', sl: 'artikkeli, monikko', huom: 'yksikkö {um}; feminiini {umas}' },
    'umas': { fi: 'joitakin (feminiini monikko); noin (luvun edellä)', aa: 'U-mas', ipa: '[ˈumɐs]', sl: 'artikkeli, monikko', huom: 'yksikkö {uma}; maskuliini {uns}' },
    'na lista': { fi: 'listalla', aa: 'na LIS-ta', ipa: '[na ˈlistɐ]', sl: 'ilmaus', huom: '{em} + {a}' },
    'na': { fi: '-ssa, -ssä (feminiinisanan edellä)', aa: 'na', ipa: '[na]', sl: 'prepositio + artikkeli', huom: '{em} + {a}' },
    'nos': { fi: '-ssa, -ssä (maskuliini monikon edellä)', aa: 'nus', ipa: '[nus]', sl: 'prepositio + artikkeli', huom: '{em} + {os}' },
    'nas': { fi: '-ssa, -ssä (feminiini monikon edellä)', aa: 'nas', ipa: '[nas]', sl: 'prepositio + artikkeli', huom: '{em} + {as}' },
    'dos': { fi: '-sta, -stä; -ien (omistus) (maskuliini monikon edellä)', aa: 'dus', ipa: '[dus]', sl: 'prepositio + artikkeli', huom: '{de} + {os}' },
    'das': { fi: '-sta, -stä (feminiini monikon edellä)', aa: 'das', ipa: '[das]', sl: 'prepositio + artikkeli', huom: '{de} + {as}' },
    'a sua família': { fi: 'sinun perheesi', aa: 'a SU-a fa-MI-lja', ipa: '[a ˈsuɐ faˈmiʎɐ]', sl: 'ilmaus' },
    'também': { fi: 'myös', aa: 'tã-BẼI', ipa: '[tɐ̃ˈbẽj]', sl: 'adverbi', huom: 'espanjaksi también' },
    'quanto': { fi: 'kuinka paljon, kuinka monta', aa: 'KUÃ-tu', ipa: '[ˈkwɐ̃tu]', sl: 'kysymyssana' },
    'quanto custa': { fi: 'paljonko maksaa?', aa: 'KUÃ-tu KUS-ta', ipa: '[ˈkwɐ̃tu ˈkustɐ]', sl: 'kysymys' },
    'quanto custa o queijo': { fi: 'paljonko juusto maksaa?', aa: 'KUÃ-tu KUS-ta u KEI-zhu', ipa: '[ˈkwɐ̃tu ˈkustɐ u ˈkejʒu]', sl: 'kysymys' },
    'custa': { fi: 'maksaa (hinnasta)', aa: 'KUS-ta', ipa: '[ˈkustɐ]', sl: 'verbi', huom: 'perusmuoto {custar}; espanjassa cuesta' },
    'custar': { fi: 'maksaa', aa: 'kus-TAH', ipa: '[kusˈtah]', sl: 'verbi, perusmuoto' },
    'custam': { fi: 'maksavat', aa: 'KUS-tãu', ipa: '[ˈkustɐ̃w]', sl: 'verbi', huom: 'perusmuoto {custar}' },
    'cuesta': { kieli: 'es', fi: 'maksaa (espanjaa!)', aa: 'KUES-ta', ipa: '[ˈkwestɐ]', sl: 'espanjaa', huom: 'Jayn espanjalainen virhe: oikein {custa}' },
    'euro': { fi: 'euro', aa: 'EU-ru', ipa: '[ˈewɾu]', sl: 'substantiivi, maskuliini' },
    'euros': { fi: 'euroa', aa: 'EU-rus', ipa: '[ˈewɾus]', sl: 'substantiivi, maskuliini, monikko' },
    'que caro': { fi: 'kuinka kallista!', aa: 'KI KA-ru', ipa: '[ki ˈkaɾu]', sl: 'huudahdus' },
    'barato': { fi: 'halpa', aa: 'ba-RA-tu', ipa: '[baˈɾatu]', sl: 'adjektiivi', huom: 'vastakohta {caro}; feminiinisanasta {barata}' },
    'vendedora': { fi: 'myyjä (nainen)', aa: 'vẽ-de-DO-ra', ipa: '[vẽdeˈdoɾɐ]', sl: 'substantiivi, feminiini', huom: 'mies {vendedor}' },
    'vendedor': { fi: 'myyjä (mies)', aa: 'vẽ-de-DOH', ipa: '[vẽdeˈdoh]', sl: 'substantiivi, maskuliini', huom: 'nainen {vendedora}' },
    'cada': { fi: 'jokainen, kukin; yhä (vertailumuodon kanssa: yhä pienempi)', aa: 'KA-da', ipa: '[ˈkadɐ]', sl: 'pronomini', huom: 'ei muutu suvun eikä luvun mukaan' },
    'cada café': { fi: 'jokainen kahvi', aa: 'KA-da ka-FE', ipa: '[ˈkadɐ kaˈfɛ]', sl: 'ilmaus' },
    'são dezoito euros': { fi: 'se on kahdeksantoista euroa', aa: 'SÃU de-ZOI-tu EU-rus', ipa: '[sɐ̃w deˈzojtu ˈewɾus]', sl: 'ilmaus', huom: 'hinta kerrotaan verbillä {ser}' },
    'está certo': { fi: 'se on oikein', aa: 'es-TA SEH-tu', ipa: '[esˈta ˈsɛhtu]', sl: 'ilmaus' },
    'certo': { fi: 'oikea; selvä', aa: 'SEH-tu', ipa: '[ˈsɛhtu]', sl: 'adjektiivi', huom: 'puheessa ”certo!” = selvä!' },
    'loja': { fi: 'kauppa, myymälä', aa: 'LO-zha', ipa: '[ˈlɔʒɐ]', sl: 'substantiivi, feminiini' },
    'na loja ao lado': { fi: 'viereisessä kaupassa', aa: 'na LO-zha AU LA-du', ipa: '[na ˈlɔʒɐ aw ˈladu]', sl: 'ilmaus' },
    'ao lado': { fi: 'vieressä', aa: 'AU LA-du', ipa: '[aw ˈladu]', sl: 'ilmaus', huom: 'myös {ao lado de} + sana' },
    'só uma': { fi: 'vain yksi', aa: 'SO U-ma', ipa: '[sɔ ˈumɐ]', sl: 'ilmaus' },
    'de nada': { fi: 'ole hyvä; ei kestä; (kieltolauseessa) mistään', aa: 'di NA-da', ipa: '[dʒi ˈnadɐ]', sl: 'kohteliaisuus', huom: 'vastaus kiitokseen' },
    'boas festas': { fi: 'hyvää joulua ja uutta vuotta!', aa: 'BO-as FES-tas', ipa: '[ˌboɐs ˈfɛstɐs]', sl: 'tervehdys', huom: 'kirjaimellisesti ”hyvät juhlat”; sanotaan jouluna' },
    'boas': { fi: 'hyvät (feminiini monikko)', aa: 'BO-as', ipa: '[ˈboɐs]', sl: 'adjektiivi, feminiini, monikko', huom: 'yksikkö {boa}; maskuliini bons' },
    'festa': { fi: 'juhla', aa: 'FES-ta', ipa: '[ˈfɛstɐ]', sl: 'substantiivi, feminiini', huom: 'festas = juhlat' },
    'festas': { fi: 'juhlat', aa: 'FES-tas', ipa: '[ˈfɛstɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {festa}' },
    'doze euros': { fi: 'kaksitoista euroa', aa: 'DO-zi EU-rus', ipa: '[ˈdozi ˈewɾus]', sl: 'ilmaus' },
    'doze mais seis': { fi: 'kaksitoista plus kuusi', aa: 'DO-zi MAIS SEIS', ipa: '[ˈdozi majs sejs]', sl: 'ilmaus' },
    'um queijo e dois cafés': { fi: 'yksi juusto ja kaksi kahvia', aa: 'Ũ KEI-zhu i DOIS ka-FES', ipa: '[ũ ˈkejʒu i dojs kaˈfɛs]', sl: 'ilmaus' },
    'eu sou do rio': { fi: 'olen Riosta', aa: 'EU SOU du HI-u', ipa: '[ew ˈsow du ˈhiu]', sl: 'ilmaus', huom: 'Rio on poikkeus: sen edessä on artikkeli (o Rio), siksi do Rio; Rio de Janeiron asukasta sanotaan {carioca}' },
    'carioca': { fi: 'Rio de Janeiron asukas', aa: 'ka-ri-O-ka', ipa: '[kaɾiˈɔkɐ]', sl: 'substantiivi, adjektiivi', huom: 'sama sukupuolesta riippumatta' },

    // numerot 11–20
    'onze': { fi: 'yksitoista', aa: 'Õ-zi', ipa: '[ˈõzi]', sl: 'lukusana' },
    'doze': { fi: 'kaksitoista', aa: 'DO-zi', ipa: '[ˈdozi]', sl: 'lukusana' },
    'treze': { fi: 'kolmetoista', aa: 'TRE-zi', ipa: '[ˈtɾezi]', sl: 'lukusana' },
    'catorze': { fi: 'neljätoista', aa: 'ka-TOH-zi', ipa: '[kaˈtohzi]', sl: 'lukusana', huom: 'myös {quatorze}' },
    'quatorze': { fi: 'neljätoista', aa: 'kua-TOH-zi', ipa: '[kwaˈtohzi]', sl: 'lukusana', huom: 'sama kuin {catorze}' },
    'quinze': { fi: 'viisitoista', aa: 'KĨ-zi', ipa: '[ˈkĩzi]', sl: 'lukusana' },
    'dezesseis': { fi: 'kuusitoista', aa: 'de-ze-SEIS', ipa: '[dezeˈsejs]', sl: 'lukusana', huom: 'Portugalin portugalissa dezasseis' },
    'dezessete': { fi: 'seitsemäntoista', aa: 'de-ze-SE-tsi', ipa: '[dezeˈsɛtʃi]', sl: 'lukusana', huom: 'Portugalin portugalissa dezassete' },
    'dezoito': { fi: 'kahdeksantoista', aa: 'de-ZOI-tu', ipa: '[deˈzojtu]', sl: 'lukusana' },
    'dezenove': { fi: 'yhdeksäntoista', aa: 'de-ze-NO-vi', ipa: '[dezeˈnɔvi]', sl: 'lukusana', huom: 'Portugalin portugalissa dezanove' },
    'vinte': { fi: 'kaksikymmentä', aa: 'VĨ-tsi', ipa: '[ˈvĩtʃi]', sl: 'lukusana' },
    'quinze presentes': { fi: 'viisitoista lahjaa', aa: 'KĨ-zi pre-ZẼ-tsis', ipa: '[ˈkĩzi pɾeˈzẽtʃis]', sl: 'ilmaus' },

    // kaupat
    'supermercado': { fi: 'ruokakauppa, supermarket', aa: 'su-peh-meh-KA-du', ipa: '[supehmehˈkadu]', sl: 'substantiivi, maskuliini' },
    'padaria': { fi: 'leipomo', aa: 'pa-da-RI-a', ipa: '[padaˈɾiɐ]', sl: 'substantiivi, feminiini', huom: 'Brasiliassa myös lähikahvila ja pikaruokapaikka' },
    'farmácia': { fi: 'apteekki', aa: 'fah-MA-sja', ipa: '[fahˈmasjɐ]', sl: 'substantiivi, feminiini' },
    'livraria': { fi: 'kirjakauppa', aa: 'li-vra-RI-a', ipa: '[livɾaˈɾiɐ]', sl: 'substantiivi, feminiini', huom: 'ansa: ei ”kirjasto”; kirjasto = biblioteca' },
    'livro': { fi: 'kirja', aa: 'LI-vru', ipa: '[ˈlivɾu]', sl: 'substantiivi, maskuliini' },
    'correio': { fi: 'posti', aa: 'ko-HEI-u', ipa: '[koˈheju]', sl: 'substantiivi, maskuliini' },
    'feira': { fi: 'tori, katumarkkinat; messut', aa: 'FEI-ra', ipa: '[ˈfejɾɐ]', sl: 'substantiivi, feminiini', huom: 'Brasiliassa feira on usein viikoittainen kadun hedelmä- ja vihannestori' },
    'banco': { fi: 'pankki; penkki', aa: 'BÃ-ku', ipa: '[ˈbɐ̃ku]', sl: 'substantiivi, maskuliini' },
    'remédio': { fi: 'lääke', aa: 'he-ME-dju', ipa: '[heˈmɛdʒju]', sl: 'substantiivi, maskuliini' },
    'carta': { fi: 'kirje', aa: 'KAH-ta', ipa: '[ˈkahtɐ]', sl: 'substantiivi, feminiini', huom: 'myös pelikortti; ansa: ruokalista = cardápio' },

    // kielioppi
    'tem': { fi: 'on, löytyy (puhe); hänellä on', aa: 'TẼI', ipa: '[tẽj]', sl: 'verbi {ter}', huom: 'puheessa ”Tem pão?” = onko leipää?; vastaus ”Tem, sim.” tai ”Não tem.”; kirjakielessä {há}' },
    'há queijo': { fi: 'on juustoa', aa: 'A KEI-zhu', ipa: '[a ˈkejʒu]', sl: 'ilmaus' },
    'não há': { fi: 'ei ole, ei löydy', aa: 'NÃU A', ipa: '[nɐ̃w a]', sl: 'ilmaus' },
    'o queijo': { fi: 'juusto', aa: 'u KEI-zhu', ipa: '[u ˈkejʒu]', sl: 'ilmaus' },
    'a cerveja': { fi: 'olut', aa: 'a seh-VE-zha', ipa: '[a sehˈveʒɐ]', sl: 'ilmaus' },
    'um café': { fi: 'yksi kahvi', aa: 'Ũ ka-FE', ipa: '[ũ kaˈfɛ]', sl: 'ilmaus' },
    'uma cerveja': { fi: 'yksi olut', aa: 'U-ma seh-VE-zha', ipa: '[ˈumɐ sehˈveʒɐ]', sl: 'ilmaus' },
    'amigos': { fi: 'ystävät', aa: 'a-MI-gus', ipa: '[aˈmiɡus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {amigo}; naiset {amigas}' },
    'amigas': { fi: 'ystävättäret', aa: 'a-MI-gas', ipa: '[aˈmiɡɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {amiga}' },
    'lojas': { fi: 'kaupat', aa: 'LO-zhas', ipa: '[ˈlɔʒɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {loja}' },
    'queijos': { fi: 'juustot', aa: 'KEI-zhus', ipa: '[ˈkejʒus]', sl: 'substantiivi, maskuliini, monikko' },
    'cervejas': { fi: 'oluet', aa: 'seh-VE-zhas', ipa: '[sehˈveʒɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {cerveja}' },
    'no mercado': { fi: 'kauppahallissa', aa: 'nu meh-KA-du', ipa: '[nu mehˈkadu]', sl: 'ilmaus', huom: '{em} + {o}' },
    'da loja': { fi: 'kaupasta', aa: 'da LO-zha', ipa: '[da ˈlɔʒɐ]', sl: 'ilmaus', huom: '{de} + {a}' },
    'dos amigos': { fi: 'ystävien', aa: 'duz a-MI-gus', ipa: '[duz aˈmiɡus]', sl: 'ilmaus', huom: '{de} + {os}' },
    'das amigas': { fi: 'ystävättärien', aa: 'daz a-MI-gas', ipa: '[daz aˈmiɡɐs]', sl: 'ilmaus', huom: '{de} + {as}' },
    'nos mercados': { fi: 'kauppahalleissa', aa: 'nus meh-KA-dus', ipa: '[nus mehˈkadus]', sl: 'ilmaus', huom: '{em} + {os}' },
    'nas lojas': { fi: 'kaupoissa', aa: 'nas LO-zhas', ipa: '[nas ˈlɔʒɐs]', sl: 'ilmaus', huom: '{em} + {as}' },
    'mercados': { fi: 'torit, kauppahallit', aa: 'meh-KA-dus', ipa: '[mehˈkadus]', sl: 'substantiivi, maskuliini, monikko' },
    'num': { fi: 'eräässä, jossakin (em + um)', aa: 'nũ', ipa: '[nũ]', sl: 'prepositio + artikkeli', huom: '{em} + {um}; feminiini {numa}' },
    'numa': { fi: 'eräässä, jossakin (em + uma)', aa: 'NU-ma', ipa: '[ˈnumɐ]', sl: 'prepositio + artikkeli', huom: '{em} + {uma}' },
    'problema': { fi: 'ongelma', aa: 'pro-BLE-ma', ipa: '[pɾoˈblemɐ]', sl: 'substantiivi, maskuliini', huom: 'a-päätteinen mutta maskuliini: o problema' },
    'mão': { fi: 'käsi', aa: 'MÃU', ipa: '[mɐ̃w]', sl: 'substantiivi, feminiini', huom: 'o-päätteinen mutta feminiini: a mão' },
    'ação': { fi: 'teko, toiminta', aa: 'a-SÃU', ipa: '[aˈsɐ̃w]', sl: 'substantiivi, feminiini' },
    'viagem': { fi: 'matka', aa: 'vi-A-zhẽi', ipa: '[viˈaʒẽj]', sl: 'substantiivi, feminiini' },
    'estudante': { fi: 'opiskelija', aa: 'es-tu-DÃ-tsi', ipa: '[estuˈdɐ̃tʃi]', sl: 'substantiivi, maskuliini ja feminiini', huom: 'sama muoto miehelle ja naiselle: o estudante, a estudante' },
    'o jay é geólogo': { fi: 'Jay on geologi', aa: 'u ZHEI E zhe-O-lo-gu', ipa: '[u ˈʒej ɛ ʒeˈɔloɡu]', sl: 'ilmaus' },
    'uma vendedora': { fi: 'myyjä (nainen)', aa: 'U-ma vẽ-de-DO-ra', ipa: '[ˈumɐ vẽdeˈdoɾɐ]', sl: 'ilmaus' },

    // ääntäminen
    'lã': { fi: 'villa', aa: 'LÃ', ipa: '[lɐ̃]', sl: 'substantiivi, feminiini' },
    'limão': { fi: 'sitruuna', aa: 'li-MÃU', ipa: '[liˈmɐ̃w]', sl: 'substantiivi, maskuliini' },
    'campo': { fi: 'pelto, maaseutu; kenttä', aa: 'KÃ-pu', ipa: '[ˈkɐ̃pu]', sl: 'substantiivi, maskuliini', huom: 'geologille tärkeä sana: trabalho de campo = kenttätyö' },
    'mundo': { fi: 'maailma', aa: 'MŨ-du', ipa: '[ˈmũdu]', sl: 'substantiivi, maskuliini' },
    'santo': { fi: 'pyhä; pyhimys', aa: 'SÃ-tu', ipa: '[ˈsɐ̃tu]', sl: 'adjektiivi, substantiivi', huom: 'São, Santo: São Paulo' },
    'cama': { fi: 'sänky', aa: 'KÃ-ma', ipa: '[ˈkɐ̃mɐ]', sl: 'substantiivi, feminiini' },
    'ano': { fi: 'vuosi', aa: 'Ã-nu', ipa: '[ˈɐ̃nu]', sl: 'substantiivi, maskuliini' }
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kysyä, onko jotakin (<span class="pt">Tem banheiro aqui?</span>) ja mitä se maksaa, ja ymmärrät hinnan lukuihin 11–20 asti.</li>
  <li>Osaat ostaa: <span class="pt">Eu quero um pão.</span> – <span class="pt">Mais alguma coisa?</span> – <span class="pt">Só isso, obrigado.</span></li>
  <li>Osaat valita artikkelin (<span class="pt">o</span>, <span class="pt">a</span>, <span class="pt">os</span>, <span class="pt">as</span>) ja yhdistelmän (<span class="pt">no</span>, <span class="pt">na</span>, <span class="pt">do</span>, <span class="pt">da</span>).</li>
  <li>Osaat lausua nasaalivokaalit: <span class="pt">pão</span>, <span class="pt">bom</span>, <span class="pt">quinze</span>.</li>
</ul>
<p data-paikka="hakaniemen-kauppahalli">Helsinki, Hakaniemen kauppahalli, lauantai joulukuussa. Halli on täynnä ihmisiä. Jay ja Maia ostavat lahjoja Maian perheelle Belo Horizonteen. Maialla on lista. Jaylla on suunnitelma: olutta.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio">
  <h2>Dialogi: Quanto custa?</h2>
  <p class="ohje">Kuuntele ensin koko dialogi ilman suomennoksia. Seuraa hintoja ja lukuja. Jay tekee espanjan vaikutuksesta virheen, kun hän kysyy hintaa: huomaatko missä? Puhu sitten roolileikissä Jayn repliikit ääneen.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-puhu="Helsinque, no mercado de Hakaniemi. Jay e Maia compram presentes de Natal." data-fi="Helsinki, Hakaniemen kauppahallissa. Jay ja Maia ostavat joululahjoja.">Helsinque, no mercado de Hakaniemi. Jay e Maia compram presentes de Natal.</p>
    <p class="s" data-h="maia" data-fi="Äidilleni juustoa. Isälleni kahvia. Andersonille suklaata.">Para a minha mãe, queijo. Para o meu pai, café. Para o Anderson, chocolate.</p>
    <p class="s" data-h="jay" data-fi="Entä minulle? Onko täällä olutta?">E para mim? Há cerveja aqui?</p>
    <p class="s" data-h="maia" data-fi="Jay! Lahjat ovat minun perheelleni.">Jay! Os presentes são para a minha família.</p>
    <p class="s" data-h="maia" data-fi="Listalla on viisitoista lahjaa.">Na lista há quinze presentes.</p>
    <p class="s" data-h="jay" data-fi="Viisitoista? Sinun perheesi on todella iso!">Quinze? A sua família é muito grande!</p>
    <p class="s" data-h="maia" data-fi="Ja ystävätkin ovat mukana.">E os amigos também.</p>
    <p class="s" data-h="jay" data-fi="Selvä. Hei! Paljonko juusto maksaa? (väärin)">Tá bom. Oi! Quanto cuesta o queijo?</p>
    <p class="s" data-h="maia" data-fi="Jay, se on ”custa”, ei ”cuesta”!">Jay, é custa, não cuesta!</p>
    <p class="s" data-h="vendedora" data-fi="Se maksaa kaksitoista euroa. Oletteko brasilialaisia?">Custa doze euros. Vocês são brasileiros?</p>
    <p class="s" data-h="maia" data-fi="Minä olen brasilialainen, Belo Horizontesta. Hän on suomalainen.">Eu sou brasileira, de Belo Horizonte. Ele é finlandês.</p>
    <p class="s" data-h="jay" data-fi="Kaksitoista euroa? Kuinka kallista!">Doze euros? Que caro!</p>
    <p class="s" data-h="vendedora" data-fi="Kuinka kivaa, minasgeraisilainen! Minä olen Riosta. Mutta juusto on todella hyvää.">Que legal, uma mineira! Eu sou do Rio. Mas o queijo é muito bom.</p>
    <p class="s" data-h="maia" data-fi="Sitten yksi juusto ja kaksi kahvia, kiitos.">Então um queijo e dois cafés, por favor.</p>
    <p class="s" data-h="vendedora" data-fi="Yksi juusto ja kaksi kahvia. Kukin kahvi maksaa kolme euroa. Se on kahdeksantoista euroa.">Um queijo e dois cafés. Cada café custa três euros. São dezoito euros.</p>
    <p class="s" data-h="jay" data-fi="Kaksitoista plus kuusi… se on kahdeksantoista. Se on oikein!">Doze mais seis… são dezoito. Está certo!</p>
    <p class="s" data-h="maia" data-fi="Kiitos! Hei hei!">Obrigada! Tchau!</p>
    <p class="s" data-h="vendedora" data-fi="Ei kestä! Hyvää joulua!">De nada! Boas festas!</p>
    <p class="s" data-h="jay" data-fi="Entä minun olueni?">E a minha cerveja?</p>
    <p class="s" data-h="maia" data-fi="Viereisessä kaupassa on suomalaista olutta. Mutta vain yksi!">Na loja ao lado há cerveja finlandesa. Mas só uma!</p>
    <p class="s" data-h="kertoja" data-fi="Jay haluaa halpaa olutta.">O Jay quer cerveja barata.</p>
    <p class="s" data-h="kertoja" data-fi="Hän ostaa kolme… ja suklaan Maialle.">Ele compra três… e um chocolate para a Maia.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="há, caro, barata, de nada, só, quer, aqui">
      <p>Jay: <span class="pt">E para mim?</span> <span class="aukko" data-oikea="Há"></span> <span class="pt">cerveja aqui?</span></p>
      <p>Jay: <span class="pt">Doze euros? Que</span> <span class="aukko" data-oikea="caro"></span>!</p>
      <p>Myyjä: <span class="aukko" data-oikea="De nada"></span><span class="pt">! Boas festas!</span></p>
      <p>Maia: <span class="pt">Na loja ao lado há cerveja finlandesa. Mas</span> <span class="aukko" data-oikea="só"></span> <span class="pt">uma!</span></p>
      <p>Kertoja: <span class="pt">O Jay</span> <span class="aukko" data-oikea="quer"></span> <span class="pt">cerveja barata.</span></p>
    </div>
  </div>
</section>

<!-- O2 Há ja tem → T2 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Há ja tem: onko täällä…?</h2>
  <p><span class="pt">Há</span> ja <span class="pt">tem</span> tarkoittavat ”on, löytyy”, ja molemmat käyvät myös kysymykseen. Jay kysyi dialogissa <span class="pt">Há cerveja aqui?</span>, ja yhtä hyvin voi kysyä <span class="pt">Tem cerveja aqui?</span> Puheessa <span class="pt">tem</span> on paljon yleisempi; <span class="pt">há</span> näkyy kylteissä ja kirjoituksessa. <span class="pt">Há</span> on verbistä <span class="pt">haver</span>, <span class="pt">tem</span> verbistä <span class="pt">ter</span>. Kumpikaan ei muutu monikossa. Espanjan <span class="es-sana" lang="es">hay</span> on portugaliksi <span class="pt">há</span>.</p>
  <ul class="esim">
    <li class="s" data-sanakuva="olut" data-fi="Onko täällä olutta?">Há cerveja aqui?</li>
    <li class="s" data-sanakuva="juusto" data-fi="Täällä on juustoa.">Aqui há queijo.</li>
    <li class="s" data-sanakuva="lahja" data-fi="Listalla on viisitoista lahjaa.">Na lista há quinze presentes.</li>
    <li class="s" data-fi="Täällä ei ole olutta.">Aqui não há cerveja.</li>
    <li class="s" data-fi="Anteeksi, onko täällä vessaa? – On.">Com licença, tem banheiro aqui? – Tem, sim.</li>
    <li class="s" data-fi="Onko täällä apteekkia? – Ei ole.">Tem farmácia aqui? – Não tem.</li>
    <li class="s" data-sanakuva="leipa" data-fi="Onko leipää? – On.">Tem pão? – Tem, sim.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Onko täällä…?</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="tem, há, banheiro, farmácia, pão">
      <p>(vessa) <span class="pt">Desculpa, tem</span> <span class="aukko" data-oikea="banheiro"></span> <span class="pt">no mercado?</span></p>
      <p>(apteekki) <span class="pt">Tem</span> <span class="aukko" data-oikea="farmácia"></span> <span class="pt">em Hakaniemi?</span></p>
      <p>(kyltti, kirjakieli) <span class="pt">Aqui</span> <span class="aukko" data-oikea="há|tem"></span> <span class="pt">cerveja finlandesa.</span></p>
      <p><span class="pt">Tem café? –</span> <span class="aukko" data-oikea="Tem"></span><span class="pt">, sim.</span></p>
    </div>
  </div>
</section>

<!-- O3 Kaupat ja ostokset → T3 -->
<section class="osio">
  <h2>Kaupat: mercado, padaria, farmácia, sacolão</h2>
  <p>Brasiliassa <span class="pt">mercado</span> on tavallinen ruokakauppa, ja myös kauppahalli on <span class="pt">mercado</span>. <span class="pt">Padaria</span> on leipomo ja lähikahvila: aamulla siellä juodaan kahvi ja ostetaan <span class="pt">pão francês</span> (tavallinen sämpylä). <span class="pt">Farmácia</span> on apteekki. Belo Horizontessa hedelmät ja vihannekset ostetaan vihanneskaupasta (<span class="pt">sacolão</span>, Minas). <span class="pt">Comprar</span> on ”ostaa”: <span class="pt">ele compra</span>, <span class="pt">eles compram</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Menen kauppaan ostamaan juustoa.">Vou pro mercado comprar queijo.</li>
    <li class="s" data-fi="Leipomossa on leipää ja kahvia.">Na padaria tem pão e café.</li>
    <li class="s" data-fi="Yksi leipä, kiitos.">Um pão, por favor.</li>
    <li class="s" data-fi="Apteekki on leipomon vieressä.">A farmácia fica ao lado da padaria.</li>
    <li class="s" data-fi="Belo Horizontessa Maia käy vihanneskaupassa.">Em Belo Horizonte, a Maia vai pro sacolão.</li>
    <li class="s" data-fi="Juusto on lahja Maian äidille.">O queijo é um presente para a mãe da Maia.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t03-1" data-alt="Piirros: kauppahallissa Maia ja Jay seisovat selin tiskin edessä. Tiskin takana myyjä kokin hatussa puhuu ja elehtii. Hyllyillä ja tiskillä on leipiä, pullia ja juustoja."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Mihin kauppaan?</h3>
    <p class="ohje">Lue tilanne ja kirjoita puuttuva sana portugaliksi. Kauppojen nimet ovat yllä.</p>
    <div class="aukot">
      <p>Tarvitset aamulla kahvin ja sämpylän: <span class="pt">Vou pra</span> <span class="aukko" data-oikea="padaria"></span>.</p>
      <p>Tarvitset lääkettä: <span class="pt">Vou pra</span> <span class="aukko" data-oikea="farmácia"></span>.</p>
      <p>Maia ostaa hedelmiä Belo Horizontessa: <span class="pt">A Maia vai pro</span> <span class="aukko" data-oikea="sacolão"></span>.</p>
      <p>Jay ostaa olutta ruokakaupasta: <span class="pt">O Jay vai pro</span> <span class="aukko" data-oikea="mercado"></span>.</p>
      <p>Leipomossa (sämpylä): <span class="pt">Bom dia! Eu quero um</span> <span class="aukko" data-oikea="pão"></span> <span class="pt">francês.</span></p>
      <p>(lahja) <span class="pt">O chocolate é um</span> <span class="aukko" data-oikea="presente"></span> <span class="pt">para a Maia.</span></p>
    </div>
  </div>
</section>

<!-- O4 Hinta ja numerot 11–20 → T4 -->
<section class="osio">
  <h2>Paljonko maksaa? Numerot 11–20</h2>
  <p>Luvut 11–15 ovat omia sanojaan; 14 on <span class="pt">catorze</span> tai <span class="pt">quatorze</span>. 16 ja 17: <span class="pt">dez</span> + <span class="pt">e</span> + <span class="pt">seis</span> tai <span class="pt">sete</span>, ja s kirjoitetaan kahdesti (<span class="pt">dezesseis</span>, <span class="pt">dezessete</span>). 18 on <span class="pt">dezoito</span> ja 19 <span class="pt">dezenove</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="11">onze</li>
    <li class="s" data-fi="12">doze</li>
    <li class="s" data-fi="13">treze</li>
    <li class="s" data-fi="14">catorze</li>
    <li class="s" data-fi="15">quinze</li>
    <li class="s" data-fi="16">dezesseis</li>
    <li class="s" data-fi="17">dezessete</li>
    <li class="s" data-fi="18">dezoito</li>
    <li class="s" data-fi="19">dezenove</li>
    <li class="s" data-fi="20">vinte</li>
  </ul>
  <p>Hinta kysytään <span class="pt">Quanto custa…?</span> ja kassalla <span class="pt">Quanto é?</span> Kun et tiedä tavaran nimeä, osoita sitä: <span class="pt">isso</span> (tämä, tuo).</p>
  <ul class="esim">
    <li class="s" data-fi="Paljonko juusto maksaa?">Quanto custa o queijo?</li>
    <li class="s" data-fi="Se maksaa kaksitoista euroa.">Custa doze euros.</li>
    <li class="s" data-fi="Paljonko tuo maksaa? – Viisitoista euroa.">Quanto custa isso? – Custa quinze euros.</li>
    <li class="s" data-fi="Paljonko kaikki on yhteensä?">Quanto é?</li>
    <li class="s" data-fi="Se on kahdeksantoista euroa.">São dezoito euros.</li>
  </ul>
  <p>Kallis on <span class="pt">caro</span> ja halpa <span class="pt">barato</span>; feminiinisanasta sanotaan <span class="pt">cara</span> ja <span class="pt">barata</span> (suvusta seuraavassa osiossa). Minasissa hämmästellään <span class="pt">Nó!</span> (= <span class="pt">nossa</span>, ”voi että!”).</p>
  <ul class="esim">
    <li class="s" data-fi="Kaksitoista euroa? Voi että, kuinka kallista!">Doze euros? Nó, que caro!</li>
    <li class="s" data-fi="Juusto on kallis, mutta olut on halpa.">O queijo é caro, mas a cerveja é barata.</li>
    <li class="s" data-fi="Kahvi on halpa: kolme euroa.">O café é barato: três euros.</li>
  </ul>
  <div class="huomio">
    <p><b>Espanjan ansa:</b> espanjan <span class="es-sana" lang="es">¿Cuánto cuesta?</span> on portugaliksi <span class="pt">Quanto custa?</span> Jay sanoi dialogissa <span class="es-sana" lang="es">cuesta</span>, ja Maia korjasi: <span class="pt">custa</span>.</p>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>4. Hinnat</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita luku sanoin.</p>
    <div class="sanelu" data-puhu="quinze"></div>
    <div class="sanelu" data-puhu="vinte"></div>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(paljonko maksaa?) <span class="aukko" data-oikea="Quanto custa|Quanto é"></span> <span class="pt">o chocolate? – Custa três euros.</span></p>
      <p>(halpa) <span class="pt">O presente é caro, mas o pão é</span> <span class="aukko" data-oikea="barato"></span>.</p>
    </div>
  </div>
</section>

<!-- O5 Suku, luku ja artikkelit → T5 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Suku, luku ja artikkelit</h2>
  <p>Jokainen substantiivi (esineen, ihmisen tai asian nimi) on maskuliini tai feminiini, joten opettele sana artikkelin kanssa: <span class="pt">o queijo</span>, <span class="pt">a cerveja</span>. Pääte -o on yleensä maskuliini ja pääte -a feminiini. Muiden sanojen suku pitää muistaa: <span class="pt">o café</span>, <span class="pt">o pão</span>, <span class="pt">o presente</span>. Myös <span class="pt">o dia</span> (<span class="pt">bom dia</span>) on maskuliini, vaikka se päättyy a:han.</p>
  <p>Monikko: vokaalin perään lisätään -s. Määräinen artikkeli tarkoittaa tiettyä tai jo tuttua asiaa; epämääräinen on sama sana kuin luku yksi (<span class="pt">um</span>, <span class="pt">uma</span>). Puheessa määräinen artikkeli tulee myös nimen eteen: <span class="pt">o Jay</span>, <span class="pt">a Maia</span>. Espanjan <span class="es-sana" lang="es">el, la, los, las</span> ovat portugaliksi <span class="pt">o, a, os, as</span>.</p>
  <table class="taivutus">
    <tr><td></td><td>maskuliini</td><td>feminiini</td></tr>
    <tr><td>määräinen, yksikkö</td><td>o</td><td>a</td></tr>
    <tr><td>määräinen, monikko</td><td>os</td><td>as</td></tr>
    <tr><td>epämääräinen, yksikkö</td><td>um</td><td>uma</td></tr>
  </table>
  <p>Jaksossa 2 näit yhdistelmät <span class="pt">no</span>, <span class="pt">na</span> ja <span class="pt">do</span>. Uusi on <span class="pt">da</span> (<span class="pt">de</span> + <span class="pt">a</span>): <span class="pt">a mãe da Maia</span>. Sama koskee monikkoa:</p>
  <table class="taivutus">
    <tr><td>osat</td><td>yhdistelmä</td></tr>
    <tr><td>em + o / a / os / as</td><td>no / na / nos / nas</td></tr>
    <tr><td>de + o / a / os / as</td><td>do / da / dos / das</td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="juusto – juustot">o queijo – os queijos</li>
    <li class="s" data-fi="olut – oluet">a cerveja – as cervejas</li>
    <li class="s" data-fi="Kauppahallin juustot ovat kalliita.">Os queijos do mercado são caros.</li>
    <li class="s" data-fi="Maia on leipomossa.">A Maia está na padaria.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Artikkeli, yhdistelmä vai monikko?</h3>
    <p class="ohje">Kirjoita puuttuva sana. Kohdissa 1 ja 2 kirjoitat kaksi sanaa: artikkelin ja sanan.</p>
    <div class="aukot">
      <p>(olut) <span class="aukko" data-oikea="A cerveja"></span> <span class="pt">é da Finlândia.</span></p>
      <p>(lahjat) <span class="aukko" data-oikea="Os presentes"></span> <span class="pt">são para o Walker.</span></p>
      <p><span class="pt">Eu quero</span> <span class="aukko" data-oikea="um|o"></span> <span class="pt">pão, por favor.</span></p>
      <p>(eräs leipomo) <span class="pt">Tem</span> <span class="aukko" data-oikea="uma"></span> <span class="pt">padaria aqui?</span></p>
      <p><span class="pt">O Jay está</span> <span class="aukko" data-oikea="na|numa"></span> <span class="pt">farmácia.</span></p>
      <p>(kahvi) <span class="pt">Um queijo e dois</span> <span class="aukko" data-oikea="cafés"></span><span class="pt">, por favor.</span></p>
      <p>(kallis) <span class="pt">O queijo é caro, e a cerveja também é</span> <span class="aukko" data-oikea="cara"></span>.</p>
    </div>
  </div>
</section>

<!-- O6 Ostaminen → T6 -->
<section class="osio">
  <h2>Ostaminen: quero, mais alguma coisa?, só isso</h2>
  <p>Kaupassa riittää <span class="pt">Eu quero</span> (haluan) ja tuote. Verbi <span class="pt">querer</span> (haluta): <span class="pt">eu quero</span>, <span class="pt">você quer</span>, <span class="pt">ele quer</span>. Myyjä kysyy lopuksi <span class="pt">Mais alguma coisa?</span> (jotain muuta?), ja vastaat <span class="pt">Só isso</span> (siinä kaikki). Joulukuussa kuulet joka kaupassa <span class="pt">Feliz Natal!</span></p>
  <p class="ohje">Leipomossa: asiakas ja myyjä. Kuuntele ja toista.</p>
  <p class="s" data-h="cliente" data-fi="Huomenta! Haluaisin leivän, kiitos.">Bom dia! Eu quero um pão, por favor.</p>
  <p class="s" data-h="atendente" data-fi="Jotain muuta?">Mais alguma coisa?</p>
  <p class="s" data-h="cliente" data-fi="Paljonko tuo maksaa?">Quanto custa isso?</p>
  <p class="s" data-h="atendente" data-fi="Kolme euroa.">Custa três euros.</p>
  <p class="s" data-h="cliente" data-fi="Siinä kaikki, kiitos.">Só isso, obrigado.</p>
  <p class="s" data-h="atendente" data-fi="Ole hyvä! Hyvää joulua!">De nada! Feliz Natal!</p>
  <ul class="esim">
    <li class="s" data-fi="Maia haluaa juustoa.">A Maia quer queijo.</li>
    <li class="s" data-fi="Haluan ostaa lahjan.">Eu quero comprar um presente.</li>
    <li class="s" data-fi="Kiitos! – Ei kestä!">Obrigado! – De nada!</li>
    <li class="s" data-fi="Hyvää joulua ja uutta vuotta! – Hyvää joulua!">Boas festas! – Feliz Natal!</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t03-2" data-alt="Piirros: tiskin takana myyjä ojentaa paperipussin, jossa on kaksi pullaa. Maia ojentaa kolikoita, ja Jay hymyilee hänen vieressään."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Eu quero comprar pão.|Quero comprar pão.|Eu quero comprar um pão.|Quero comprar um pão."><p class="fi">Haluan ostaa leipää.</p><p class="s" data-fi="Haluan ostaa leipää.">Eu quero comprar pão.</p></div>
    <div class="kaanna" data-oikea="Quanto custa isso?|Isso custa quanto?|Isso, quanto custa?"><p class="fi">Paljonko tuo maksaa? (Käännä myös maksaa.)</p><p class="s" data-fi="Paljonko tuo maksaa?">Quanto custa isso?</p></div>
    <div class="kaanna" data-oikea="Só isso, obrigado. Feliz Natal!|Só isso, obrigada. Feliz Natal!|Só isso, obrigado. Boas festas!|Só isso, obrigada. Boas festas!"><p class="fi">Siinä kaikki, kiitos. Hyvää joulua!</p><p class="s" data-fi="Siinä kaikki, kiitos. Hyvää joulua!">Só isso, obrigado. Feliz Natal!</p></div>
    <div class="kaanna" data-oikea="Com licença, tem banheiro aqui?|Com licença, aqui tem banheiro?|Com licença, há banheiro aqui?|Com licença, aqui há banheiro?|Com licença, tem um banheiro aqui?|Com licença, há um banheiro aqui?|Com licença, aqui tem um banheiro?|Com licença, aqui há um banheiro?"><p class="fi">Anteeksi, onko täällä vessaa?</p><p class="s" data-fi="Anteeksi, onko täällä vessaa?">Com licença, tem banheiro aqui?</p></div>
  </div>
</section>

<!-- O7 Ääntäminen: nasaalivokaalit → T7 -->
<section class="osio">
  <h2>Ääntäminen: nasaalivokaalit</h2>
  <p>Nasaalivokaalin aikana osa ilmasta kulkee nenän kautta; suomessa niitä ei ole. Usein m tai n ei kuulu, vaan vain vokaali soi nenässä: <span class="pt">bom</span> on nenään soiva ”bõ”.</p>

  <div class="saanto">
    <h3>1. Tilde (ã, õ)</h3>
    <p>Tildemerkki tekee vokaalista aina nasaalin. Yhdistelmissä <b>ão</b>, <b>ãe</b> ja <b>õe</b> toinen osa on lyhyt u tai i.</p>
    <ul class="esim">
      <li class="s">pão</li>
      <li class="s">mãe</li>
      <li class="s">não</li>
    </ul>
  </div>

  <div class="saanto">
    <h3>2. m tai n tavun lopussa</h3>
    <p>Kun vokaalin perässä on m tai n ja sitten konsonantti tai sanan loppu, vokaali on nasaali eikä m tai n kuulu: <span class="pt">quinze</span> on ”KĨ-zi”, ei ”kin-zi”.</p>
    <ul class="esim">
      <li class="s">bom</li>
      <li class="s">sim</li>
      <li class="s">um</li>
      <li class="s">quinze</li>
    </ul>
  </div>

  <div class="saanto">
    <h3>3. Vertaa: suullinen ja nasaalinen</h3>
    <p>Kuuntele pareja. Ensimmäisessä vokaali ei ole nasaali, toisessa on, ja merkitys muuttuu: <span class="pt">sou</span> (olen), <span class="pt">são</span> (ovat).</p>
    <ul class="esim">
      <li class="s">sou</li>
      <li class="s">são</li>
      <li class="s">vou</li>
      <li class="s">vão</li>
      <li class="s">estou</li>
      <li class="s">estão</li>
    </ul>
  </div>

  <div class="huomio">
    <p><b>Suomalaisen sudenkuoppa:</b> älä lausu sanojen <span class="pt">sim</span>, <span class="pt">bom</span> ja <span class="pt">um</span> lopussa m-äännettä huulet kiinni. Anna vokaalin soida nenässä ja lopeta ääni ilman m:ää.</p>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>7. Sanelu: nasaalit</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Não tem pão."></div>
    <div class="sanelu" data-puhu="Um café e um queijo, por favor."></div>
    <div class="sanelu" data-puhu="Mais alguma coisa?"></div>
  </div>
</section>

<!-- O8 Oikea asiakirja: Jayn kuitti → T8 -->
<section class="osio" data-paikka="hakaniemen-kauppahalli">
  <h2>Lue Jayn kuitti</h2>
  <p>Maia sanoi <span class="pt">Mas só uma!</span> Tässä on Jayn kuitti viereisestä kaupasta. Napauta riviä: kuulet tuotteen ja hinnan. <span class="es-sana" lang="es">Cerveza</span> on espanjaa, portugaliksi <span class="pt">cerveja</span>.</p>
  <div class="kuitti" data-kauppa="Loja ao lado · Hakaniemi" data-paiva="13/12 · 11:57" data-loppu="Volte sempre!">
    <p data-hinta="4">cerveja finlandesa</p>
    <p data-hinta="4">cerveja finlandesa</p>
    <p data-hinta="5">cerveza espanhola</p>
    <p data-hinta="3">chocolate</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Vastaa kuitin perusteella</h3>
    <p class="ohje">Kirjoita puuttuva sana. Tieto löytyy kuitista. Kirjoita luvut sanoin.</p>
    <div class="aukot">
      <p><span class="pt">O Jay compra três</span> <span class="aukko" data-oikea="cervejas"></span>.</p>
      <p><span class="pt">Uma cerveja finlandesa custa</span> <span class="aukko" data-oikea="quatro"></span> <span class="pt">euros.</span></p>
      <p><span class="pt">Quanto é? – São</span> <span class="aukko" data-oikea="dezesseis"></span> <span class="pt">euros.</span></p>
      <p><span class="pt">O chocolate custa</span> <span class="aukko" data-oikea="três"></span> <span class="pt">euros.</span></p>
      <p>(Maia näkee kuitin. Minas: ”voi että!”) <span class="aukko" data-oikea="Nó"></span><span class="pt">, Jay! Três cervejas?</span></p>
    </div>
  </div>
</section>

<!-- O9 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen. Avaa malli vasta sen jälkeen. Mallit ovat Jayn vastauksia.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Quanto custa o café?</span></summary>
      <p class="s" data-fi="Se maksaa kolme euroa.">Custa três euros.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Tem banheiro aqui?</span></summary>
      <p class="s" data-fi="On.">Tem, sim.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Mais alguma coisa?</span></summary>
      <p class="s" data-fi="Siinä kaikki, kiitos.">Só isso, obrigado.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você é brasileiro?</span></summary>
      <p class="s" data-fi="En, olen suomalainen.">Não, eu sou finlandês.</p>
    </details>
  </div>
</section>

<section class="osio" data-ei-sivulle data-paikka="sornainen-vaasanaukio">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l03">
      <li>Osaan kysyä, onko jotakin, ja paljonko se maksaa.</li>
      <li>Osaan ostaa: haluan, jotain muuta, siinä kaikki.</li>
      <li>Osaan valita artikkelin ja yhdistelmän (no, na, do, da).</li>
      <li>Osaan luvut 11–20.</li>
    </ul>
  </div>

  <div class="kotitehtava" data-id="l03">
    <h3>Kotitehtävä</h3>
    <div class="dokumentti kalenteri oma" data-tallenna="l03-lista" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">Lista de presentes</span></b><small lang="fi">kenelle, mitä, paljonko</small></div>
      <div class="kal-rivit">
        <label><span class="pt">Para a Marta</span> <input name="mae" placeholder="queijo, doze euros"></label>
        <label><span class="pt">Para o Walker</span> <input name="pai"></label>
        <label><span class="pt">Para o Anderson</span> <input name="x1"></label>
        <label><span class="pt">Para…</span> <input name="x2"></label>
        <label><span class="pt">Para o Jay</span> <input name="eu" placeholder="cerveja? só uma!"></label>
      </div>
    </div>
    <p>Kirjoita lahjalista: kenelle, mitä ja paljonko. Kirjoita sitten kaksi riviä, joissa kysyt hintaa ja myyjä vastaa. Käytä lukuja 11–20. Sano teksti ääneen.</p>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Martalle juustoa. Walkerille kahvia. Andersonille suklaata.">Para a Marta, queijo. Para o Walker, café. Para o Anderson, chocolate.</p>
      <p class="s" data-fi="Paljonko suklaa maksaa?">Quanto custa o chocolate?</p>
      <p class="s" data-fi="Se maksaa neljätoista euroa.">Custa quatorze euros.</p>
      <p class="s" data-fi="Kaksi kahvia ja yksi suklaa: se on kaksikymmentä euroa.">Dois cafés e um chocolate: são vinte euros.</p>
    </details>
  </div>
</section>
`,

  /* Treino (#l03-treino, G7): 30 kohdetta jakson sanoista (há ja tem 4, artikkeli ja yhdistelmä 6, sanelu 6 (luvut 4,
     lauseet há ja quanto custa 2; Tottakain arvio G3), hinnat 5,
     käännös 4, kaupat ja joulu 4, sanelu 1) + kertaus 10 (l02 6, l01 1, l00 3) = 40. Kaikki kirjoitetaan. Lopussa
     teemasanasto ja kulttuurinurkkaus (ylivuotojärjestyksen 1. ja 2. askel). */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 0–2 sanoja; sivun lopussa ovat teemasanasto ja kulttuurinurkkaus.</p>

<section class="osio">
  <h2>Jakso 3: asiointi, artikkelit ja hinnat</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Há ja tem</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="há, tem, aqui, farmácia, padaria">
      <p>(kyltti, kirjakieli) <span class="pt">Aqui</span> <span class="aukko" data-oikea="há|tem"></span> <span class="pt">café e chocolate.</span></p>
      <p>(apteekki) <span class="pt">Com licença, onde tem uma</span> <span class="aukko" data-oikea="farmácia"></span>?</p>
      <p><span class="pt">Tem cerveja? – Não, não</span> <span class="aukko" data-oikea="tem|há"></span>.</p>
      <p>(täällä) <span class="pt">A padaria fica</span> <span class="aukko" data-oikea="aqui"></span><span class="pt">, ao lado do mercado.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Artikkeli ja yhdistelmä</h3>
    <p class="ohje">Kohdissa 1–4 kirjoita määräinen artikkeli (o, a, os tai as). Kohdissa 5–6 kirjoita yhdistelmä (em tai de + artikkeli).</p>
    <div class="aukot">
      <p><span class="aukko" data-oikea="O"></span> <span class="pt">pão é bom.</span></p>
      <p><span class="aukko" data-oikea="A"></span> <span class="pt">padaria fica ao lado.</span></p>
      <p><span class="aukko" data-oikea="Os"></span> <span class="pt">cafés são para a Maia.</span></p>
      <p><span class="aukko" data-oikea="As"></span> <span class="pt">cervejas são do Jay.</span></p>
      <p><span class="pt">A Marta está</span> <span class="aukko" data-oikea="no|num"></span> <span class="pt">sacolão.</span></p>
      <p><span class="pt">O pão</span> <span class="aukko" data-oikea="da"></span> <span class="pt">padaria é barato.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>3. Sanelu: luvut ja hinnat</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita luku sanoin. Kahdessa viimeisessä kohdassa kirjoitat koko lauseen.</p>
    <div class="sanelu" data-puhu="onze"></div>
    <div class="sanelu" data-puhu="treze"></div>
    <div class="sanelu" data-puhu="dezessete"></div>
    <div class="sanelu" data-puhu="dezenove"></div>
    <div class="sanelu" data-puhu="No mercado há quinze queijos."></div>
    <div class="sanelu" data-puhu="Quanto custa o queijo?"></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Hinnat</h3>
    <p class="ohje">Tämä on myyjän kuitti dialogista. Napauta riviä: kuulet tuotteen ja hinnan. Kirjoita sitten puuttuva sana. Suluissa on vihje.</p>
    <div class="kuitti" data-kauppa="Queijos do Rio · Hakaniemi" data-paiva="13/12 · 11:42" data-loppu="Obrigada e boas festas!">
      <p data-hinta="12">queijo da Serra</p>
      <p data-hinta="3">café</p>
      <p data-hinta="3">café</p>
    </div>
    <div class="aukot">
      <p><span class="pt">Quanto custa o queijo da Serra? – Custa</span> <span class="aukko" data-oikea="doze"></span> <span class="pt">euros.</span></p>
      <p>(kallis) <span class="pt">O queijo é</span> <span class="aukko" data-oikea="caro"></span>.</p>
      <p>(halpa) <span class="pt">O café é</span> <span class="aukko" data-oikea="barato"></span>.</p>
      <p>(paljonko maksaa?) <span class="aukko" data-oikea="Quanto custa|Quanto é"></span> <span class="pt">isso?</span></p>
      <p>(Minas: ”voi että!”) <span class="aukko" data-oikea="Nó"></span><span class="pt">, que caro!</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Eu quero queijo.|Quero queijo.|Eu quero um queijo.|Quero um queijo."><p class="fi">Haluan juustoa.</p><p class="s" data-fi="Haluan juustoa.">Eu quero queijo.</p></div>
    <div class="kaanna" data-oikea="Mais alguma coisa?"><p class="fi">Jotain muuta?</p><p class="s" data-fi="Jotain muuta?">Mais alguma coisa?</p></div>
    <div class="kaanna" data-oikea="Só isso.|Só isso, obrigado.|Só isso, obrigada."><p class="fi">Siinä kaikki.</p><p class="s" data-fi="Siinä kaikki.">Só isso.</p></div>
    <div class="kaanna" data-oikea="De nada!"><p class="fi">Ei kestä!</p><p class="s" data-fi="Ei kestä!">De nada!</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Kaupat ja joulu</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="mercado, padaria, sacolão, feliz Natal, farmácia">
      <p>(ruokakauppa) <span class="pt">Hoje a gente compra cerveja no</span> <span class="aukko" data-oikea="mercado"></span>.</p>
      <p>(leipomo) <span class="pt">De manhã, o Jay compra pão na</span> <span class="aukko" data-oikea="padaria"></span>.</p>
      <p>(Minasin vihanneskauppa) <span class="pt">O</span> <span class="aukko" data-oikea="sacolão"></span> <span class="pt">fica ao lado da farmácia.</span></p>
      <p>(joulutervehdys) <span class="aukko" data-oikea="Feliz Natal"></span> <span class="pt">e boas festas!</span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Ääntäminen: verbin pääte -am</h2>
  <p>Verbin monikon pääte -am ääntyy nasaalisesti ”-ãu”. Siitä erottaa monikon: <span class="pt">ele compra</span> (hän ostaa), <span class="pt">eles compram</span> (he ostavat).</p>
  <ul class="esim">
    <li class="s">compra</li>
    <li class="s">compram</li>
  </ul>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>7. Sanelu</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Eles compram queijo e café."></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 0–2</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>8. Jakso 2: kuulumiset ja liikkuminen</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(olen väsynyt) <span class="pt">Eu</span> <span class="aukko" data-oikea="estou|tô"></span> <span class="pt">cansado.</span></p>
      <p>(menemme töihin) <span class="pt">A gente</span> <span class="aukko" data-oikea="vai"></span> <span class="pt">pro trabalho.</span></p>
      <p>(huomenna) <span class="pt">Tchau! Até</span> <span class="aukko" data-oikea="amanhã"></span>!</p>
      <p>(ohi päästessä) <span class="pt">Com</span> <span class="aukko" data-oikea="licença" data-kehys="tiukka"></span>!</p>
      <p><span class="pt">Hoje é sexta. Amanhã é</span> <span class="aukko" data-oikea="sábado"></span>.</p>
      <p>(missä on?) <span class="pt">Onde</span> <span class="aukko" data-oikea="fica|é|está|tá"></span> <span class="pt">Otaniemi?</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>9. Jaksot 0 ja 1</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(en ymmärtänyt) <span class="pt">Desculpa, não</span> <span class="aukko" data-oikea="entendi"></span>.</p>
      <p>(kiitos, kun pyydät) <span class="pt">Um café, por</span> <span class="aukko" data-oikea="favor" data-kehys="tiukka"></span>.</p>
      <p>(klo 15) <span class="pt">Boa</span> <span class="aukko" data-oikea="tarde"></span>!</p>
      <p>(kyllä) <span class="pt">– É caro? –</span> <span class="aukko" data-oikea="Sim"></span><span class="pt">, é caro.</span></p>
    </div>
  </div>
</section>

<!-- Teemasanasto (ylivuotojärjestyksen 2. askel: oppitunnilta Treinoon; kertaa, ei opeta) -->
<section class="osio">
  <h2>Teemasanasto</h2>
  <div class="teema" data-otsikko="Kaupat" data-sanat="mercado,padaria,farmácia,sacolão,banheiro"></div>
  <div class="teema" data-otsikko="Ostettavaa" data-sanat="pão,queijo,café,cerveja,presente"></div>
  <div class="teema" data-otsikko="Asiointi" data-sanat="tem,quanto custa,isso,caro,barato,quero,só isso,mais alguma coisa,de nada,feliz natal"></div>
</section>

<!-- O10 Kulttuuri (ylivuotojärjestyksen 1. askel: oppitunnilta Treinon loppuun luettavaksi) -->
<aside class="kulttuuri" data-paikka="hakaniemen-kauppahalli">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Hakaniemen kauppahalli</h3>
  <figure class="kuva" data-kuva="hakaniemen-kauppahalli"></figure>
  <p>Hakaniemen kauppahalli on Helsingin Hakaniemessä, Hakaniemen torin laidalla. Se avattiin vuonna 1914. Hallissa myydään kalaa, lihaa, juustoa, leipää ja vihanneksia, ja siellä on myös kahviloita. Se on hyvä paikka ostaa suomalaisia tuliaisia ulkomaille.</p>
  <p>Brasiliassa samaa tehtävää hoitavat viikoittainen tori (<span class="pt">feira</span>) ja kauppahalli (<span class="pt">mercado</span>). Belo Horizontessa tunnetuin kauppahalli on Mercado Central.</p>
</aside>
`
});
