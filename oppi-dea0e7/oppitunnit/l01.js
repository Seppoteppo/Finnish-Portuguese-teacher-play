/* Jakso 1: Videopuhelu Belo Horizonteen. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l01; sanat docs/UUDISTUS_TREMBAO_SANAT.md, l01): opetuslohkot
   O1–O11, kunkin perässä tehtävä T1–T9 (kaikki kirjoitettavia), Treino-sivu kentässä treino. Dialogin 18 äänitettyä
   repliikkiä ennallaan; uudet repliikit Walkerin ”Sou de Belo Horizonte…” -repliikin jälkeen. */
Kurssi.lisaa({
  id: 'l01',
  lyhyt: '1',
  jakso: 'Jakso 1',
  otsikko: 'Esittäytyminen: ser ja persoonapronominit',
  lahde: 'Aihe: esittäytyminen, kotipaikka, kun et ymmärrä, numerot 0–10 · Kielioppi: ser, persoonapronominit, você / o senhor / a senhora · Ääntäminen: sanapaino',
  aiheet: ['tervehdys', 'ihmiset', 'numerot', 'paikka', 'viestinta'],
  uudistettu: true,
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, Jayn tyttöystävä' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, opettelee portugalia' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti, eläkkeellä oleva sosiaalityöntekijä' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä, eläkkeellä oleva professori' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli' }
  },

  /* Jäädytetyt 25 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l01 + koordinaattorin korjaus 14.12.: brasileiro takaisin, nós pois).
     Avain = rivin pääsana; rivin muut muodot (vocês, ocê, ela/eles/elas, a senhora, seu, finlandesa, brasileira) ovat
     sanat-kentässä omina merkintöinään. */
  sanasto: [
    'ser', 'eu', 'você', 'cê', 'ele', 'a gente', 'o senhor', 'dona', 'como você se chama', 'muito prazer',
    'de onde você é', 'finlandês', 'brasileiro', 'português', 'mãe', 'pai', 'desculpa', 'não entendi', 'pode repetir',
    'devagar', 'uai', 'que legal', 'nome', 'não sei', 'como?'
  ],

  sanat: {
    // jakson uudet sanat (ääntämys sama kuin aiemmassa määritelmässä, jos sana on jo l00:ssa)
    'ser': { fi: 'olla (kuka, mikä, mistä kotoisin, kansalaisuus)', aa: 'SEH', ipa: '[seh]', sl: 'verbi, perusmuoto', huom: 'epäsäännöllinen: eu {sou}, você {é}, a gente {é}, {nós} {somos}, {vocês} {são}' },
    'eu': { fi: 'minä', aa: 'EU', ipa: '[ew]', sl: 'persoonapronomini' },
    'você': { fi: 'sinä', aa: 'vo-SE', ipa: '[voˈse]', sl: 'persoonapronomini', huom: 'Brasilian tavallinen sinä-sana; verbi on hän-muodossa: você é; monikko {vocês}; puheessa usein {cê}' },
    'cê': { fi: 'sinä (puhekieltä, = {você})', aa: 'SE', ipa: '[se]', sl: 'persoonapronomini, puhekieli', huom: 'Minas: puhekieltä, = você. Kuulet tämän Belo Horizontessa lähes joka lauseessa: Cê entendeu? = Ymmärsitkö? Kirjoituksessa {você}. Minasissa myös {ocê}.' },
    'ocê': { fi: 'sinä (Minasin puhekieltä, = {você})', aa: 'o-SE', ipa: '[oˈse]', sl: 'persoonapronomini, puhekieli', huom: 'Minas: puhekieltä, = você. Selvästi Minas Geraisin puhetta; lyhyempi {cê} on yleinen koko Brasiliassa.' },
    'ele': { fi: 'hän (mies); se (maskuliinisana)', aa: 'E-li', ipa: '[ˈeli]', sl: 'persoonapronomini', huom: 'nainen {ela}; monikko {eles}' },
    'a gente': { fi: 'me (puhekieli)', aa: 'a ZHẼ-tsi', ipa: '[a ˈʒẽtʃi]', sl: 'persoonapronomini, puhekieli', huom: 'verbi on hän-muodossa: a gente é = me olemme; kirjakielessä {nós}' },
    'como você se chama': { fi: 'mikä sinun nimesi on?', aa: 'KO-mu vo-SE si SHÃ-ma', ipa: '[ˈkomu voˈse si ˈʃɐ̃mɐ]', sl: 'kysymys', huom: 'vastaus: {eu me chamo} Jay tai {eu sou} o Jay; kirjaimellisesti ”miten sinä kutsut itseäsi?”' },
    'como ela se chama': { fi: 'mikä hänen (naisen) nimensä on?', aa: 'KO-mu E-la si SHÃ-ma', ipa: '[ˈkomu ˈɛlɐ si ˈʃɐ̃mɐ]', sl: 'kysymys', huom: 'vastaus: Ela {se chama} Maia.' },
    'se chama': { fi: 'on nimeltään', aa: 'si SHÃ-ma', ipa: '[si ˈʃɐ̃mɐ]', sl: 'ilmaus', huom: 'ela se chama Maia = hänen nimensä on Maia; verbi {chamar}' },
    'muito prazer': { fi: 'hauska tutustua', aa: 'MŨI-tu pra-ZEH', ipa: '[ˈmũjtu pɾaˈzeh]', sl: 'kohteliaisuus', huom: 'kirjaimellisesti ”paljon iloa”; sanotaan, kun tutustutaan' },
    'de onde você é': { fi: 'mistä sinä olet (kotoisin)?', aa: 'di Õ-di vo-SE E', ipa: '[dʒi ˈõdʒi voˈse ˈɛ]', sl: 'kysymys', huom: 'puheessa myös {você é de onde}; vastaus: Sou da Finlândia.' },
    'mãe': { fi: 'äiti', aa: 'MÃI', ipa: '[mɐ̃j]', sl: 'substantiivi, feminiini', huom: 'a mãe da Maia = Maian äiti' },
    'pai': { fi: 'isä', aa: 'PAI', ipa: '[paj]', sl: 'substantiivi, maskuliini', huom: 'o pai da Maia = Maian isä' },
    'não entendi': { fi: 'en ymmärtänyt', aa: 'NÃU ẽ-tẽ-DI', ipa: '[nɐ̃w ẽtẽˈdʒi]', sl: 'ilmaus', huom: '{entendi} = ymmärsin; tavallisin tapa sanoa, ettet ymmärtänyt juuri kuulemaasi' },
    'entendi': { fi: 'ymmärsin', aa: 'ẽ-tẽ-DI', ipa: '[ẽtẽˈdʒi]', sl: 'verbi', huom: 'perusmuoto {entender}' },
    'entendeu': { fi: 'ymmärsit; ymmärsi', aa: 'ẽ-tẽ-DEU', ipa: '[ẽtẽˈdew]', sl: 'verbi', huom: 'perusmuoto {entender}' },
    'cê entendeu': { fi: 'ymmärsitkö?', aa: 'SE ẽ-tẽ-DEU', ipa: '[se ẽtẽˈdew]', sl: 'kysymys, puhekieli', huom: 'Minas: {cê} = você; vakiokysymys, kun joku on selittänyt jotain' },
    'pode repetir': { fi: 'voitko toistaa?', aa: 'PO-di he-pe-TSIH', ipa: '[ˈpɔdʒi hepeˈtʃih]', sl: 'kysymys', huom: '{pode} = voit, voitte + {repetir} = toistaa; kohteliaasti: Pode repetir, por favor?' },
    'pode': { fi: 'voi, voit, voitte; saa', aa: 'PO-di', ipa: '[ˈpɔdʒi]', sl: 'verbi {poder}', huom: 'perusmuoto {poder}; Pode repetir? = Voitko toistaa?' },
    'repetir': { fi: 'toistaa', aa: 'he-pe-TSIH', ipa: '[hepeˈtʃih]', sl: 'verbi, perusmuoto' },
    'devagar': { fi: 'hitaasti', aa: 'de-va-GAH', ipa: '[devaˈɡah]', sl: 'adverbi', huom: 'Mais devagar, por favor = hitaammin, kiitos' },
    'mais devagar': { fi: 'hitaammin', aa: 'MAIZ de-va-GAH', ipa: '[majz devaˈɡah]', sl: 'ilmaus', huom: '{mais} = enemmän + {devagar} = hitaasti' },
    'uai': { fi: 'no!, häh?, no mutta!; no tottakai! (hämmästys tai itsestäänselvyys)', aa: 'UAI', ipa: '[waj]', sl: 'huudahdus, puhekieli', huom: 'Minas: Minas Geraisin tunnussana, puhekieltä. Sinun ei tarvitse sanoa sitä, mutta kuulet sen joka päivä.' },
    'que legal': { fi: 'kiva!, siistiä!', aa: 'KI le-GAU', ipa: '[ki leˈɡaw]', sl: 'huudahdus', huom: 'reaktio, kun joku kertoo jotain: Sou de Belo Horizonte. – Que legal!' },
    'nome': { fi: 'nimi', aa: 'NO-mi', ipa: '[ˈnomi]', sl: 'substantiivi, maskuliini', huom: 'lomakkeissa Nome = nimi; sukunimi on {sobrenome}' },
    'não sei': { fi: 'en tiedä', aa: 'NÃU SEI', ipa: '[nɐ̃w ˈsej]', sl: 'ilmaus', huom: '{sei} = tiedän, perusmuoto {saber}' },
    'como?': { fi: 'anteeksi, mitä? (kun et kuullut tai ymmärtänyt)', aa: 'KO-mu', ipa: '[ˈkomu]', sl: 'kysymys', huom: 'lyhyt ja kohtelias pyyntö toistaa; muuten {como} = miten; kuten' },
    'como': { fi: 'kuten (vertailussa); miten (kysymyksessä)', aa: 'KO-mu', ipa: '[ˈkomu]', sl: 'vertailusana, kysymyssana', huom: 'como a Maia = kuten Maia; yksinään kysymyksenä Como? = anteeksi, mitä?' },
    'meia': { fi: 'kuusi (puhelinnumerossa); muuten: puoli', aa: 'MEI-a', ipa: '[ˈmejɐ]', sl: 'lukusana, puhekieli', huom: 'puhelinnumerossa 6 luetaan usein meia (”puoli tusinaa”), jotta {seis} ja {três} eivät sekoitu' },
    'segredo': { fi: 'salaisuus', aa: 'se-GRE-du', ipa: '[seˈɡɾedu]', sl: 'substantiivi, maskuliini' },

    'português': { fi: 'portugalilainen (mies); portugali (kieli)', aa: 'poh-tu-GES', ipa: '[pohtuˈɡes]', sl: 'adjektiivi, substantiivi, maskuliini', huom: 'nainen {portuguesa}; a Maia fala português = Maia puhuu portugalia' },
    // dialogi
    'horizonte': { fi: 'horisontti', aa: 'o-ri-ZÕ-tsi', ipa: '[oɾiˈzõtʃi]', sl: 'substantiivi, maskuliini', huom: 'alun h on äänetön; Belo Horizonte = kaunis horisontti' },
    'este': { fi: 'tämä (tässä lähellä)', aa: 'ES-tsi', ipa: '[ˈestʃi]', sl: 'osoittava pronomini', huom: 'Brasilian puheessa myös {esse}' },
    'este é': { fi: 'tämä on, tässä on (kun esittelet jonkun)', aa: 'ES-tsi E', ipa: '[ˈestʃi ɛ]', sl: 'ilmaus', huom: '{este} = tämä + {é} = on' },
    'que bom ver você': { fi: 'kiva nähdä sinua', aa: 'KI BÕ VEH vo-SE', ipa: '[ki ˈbõ veh voˈse]', sl: 'ilmaus', huom: 'kirjaimellisesti ”kuinka hyvä nähdä sinut”' },
    'dona': { fi: 'rouva (arkinen kohteliaisuussana naisen etunimen edessä)', aa: 'DÕ-na', ipa: '[ˈdõnɐ]', sl: 'arvonimi, feminiini', huom: 'dona Marta; miehelle {seu}: seu Walker' },
    'seu': { fi: 'sinun; hänen; (miehen etunimen edessä) herra: seu Walker', aa: 'SEU', ipa: '[sew]', sl: 'omistuspronomini, arvonimi', huom: 'nimen edessä arkinen kohteliaisuussana iäkkäämmälle miehelle, naiselle {dona}' },
    'fala': { fi: 'puhuu, puhut; sanoo, sanot; puhu!, sano!', aa: 'FA-la', ipa: '[ˈfalɐ]', sl: 'verbi', huom: 'perusmuoto {falar}; aqui a gente fala você = täällä sanotaan você' },
    'falam': { fi: 'puhuvat, puhutte', aa: 'FA-lãu', ipa: '[ˈfalɐ̃w]', sl: 'verbi', huom: 'perusmuoto {falar}; päätteen -am ääntämys on nasaalinen' },
    'o senhor': { fi: 'te, herra (kohtelias sinä, mies)', aa: 'u se-NJOH', ipa: '[u seˈɲoh]', sl: 'kohtelias puhuttelu', huom: 'verbi kuten {ele}: o senhor é; naiselle {a senhora}' },
    'a senhora': { fi: 'te, rouva (kohtelias sinä, nainen)', aa: 'a se-NJO-ra', ipa: '[a seˈɲoɾɐ]', sl: 'kohtelias puhuttelu', huom: 'verbi kuten {ela}: a senhora é; miehelle {o senhor}' },
    'senhor': { fi: 'herra; isäntä', aa: 'se-NJOH', ipa: '[seˈɲoh]', sl: 'substantiivi, maskuliini', huom: 'naiselle {senhora}' },
    'senhora': { fi: 'rouva, nainen (kohtelias)', aa: 'se-NJO-ra', ipa: '[seˈɲoɾɐ]', sl: 'substantiivi, feminiini', huom: 'miehelle {senhor}' },
    'desculpa': { fi: 'anteeksi', aa: 'dis-KUU-pa', ipa: '[dʒisˈkuwpɐ]', sl: 'kohteliaisuus', huom: 'perusmuoto {desculpar}; kohteliaampi {desculpe}' },
    'desculpar': { fi: 'antaa anteeksi; pyytää anteeksi', aa: 'dis-kuu-PAH', ipa: '[dʒiskuwˈpah]', sl: 'verbi, perusmuoto' },
    'mineiro': { fi: 'minasgeraisilainen (mies)', aa: 'mi-NEI-ru', ipa: '[miˈnejɾu]', sl: 'adjektiivi, substantiivi, maskuliini', huom: 'Minas Geraisin osavaltiosta; naiselle {mineira}' },
    'mineira': { fi: 'minasgeraisilainen (nainen)', aa: 'mi-NEI-ra', ipa: '[miˈnejɾɐ]', sl: 'adjektiivi, substantiivi, feminiini', huom: 'miehelle {mineiro}; Belo Horizonte on Minas Geraisin osavaltion pääkaupunki' },
    'sou': { fi: '(minä) olen', aa: 'SOU', ipa: '[sow]', sl: 'verbi {ser}', huom: 'eu sou' },
    'sei': { fi: '(minä) tiedän; osaan', aa: 'SEI', ipa: '[sej]', sl: 'verbi', huom: 'perusmuoto {saber}; ”Sei, sim!” = Osaan kyllä!' },
    'sabe': { fi: 'tietää, tiedät; osaa, osaat', aa: 'SA-bi', ipa: '[ˈsabi]', sl: 'verbi', huom: 'perusmuoto {saber}' },
    'contar': { fi: 'laskea; kertoa', aa: 'kõ-TAH', ipa: '[kõˈtah]', sl: 'verbi, perusmuoto', huom: 'contar até dez = laskea kymmeneen' },
    'em português': { fi: 'portugaliksi', aa: 'ẽi poh-tu-GES', ipa: '[ẽj pohtuˈɡes]', sl: 'ilmaus' },
    'o meu pai': { fi: 'isäni', aa: 'u MEU PAI', ipa: '[u ˈmew paj]', sl: 'ilmaus', huom: 'omistussanan edessä on usein artikkeli' },
    'e': { fi: 'ja; kysymyksen alussa: entä', aa: 'i', ipa: '[i]', sl: 'konjunktio', huom: 'E você? = Entä sinä?; espanjaksi y' },
    'meu amigo': { fi: 'ystäväni, minun ystäväni', aa: 'MEU a-MI-gu', ipa: '[mew aˈmiɡu]', sl: 'ilmaus', huom: '{meu} = minun + {amigo} = ystävä' },
    'de belo horizonte': { fi: 'Belo Horizontesta', aa: 'di BE-lu o-ri-ZÕ-tsi', ipa: '[dʒi ˈbɛlu oɾiˈzõtʃi]', sl: 'ilmaus', huom: 'kaupungin nimen edessä ei ole artikkelia' },
    'aqui': { fi: 'täällä, tässä', aa: 'a-KI', ipa: '[aˈki]', sl: 'adverbi', huom: 'Brasiliassa ”aqui a gente fala…” = täällä sanotaan…' },

    // henkilöpronominit ja olla-verbi
    'ela': { fi: 'hän (nainen); se', aa: 'E-la', ipa: '[ˈɛlɐ]', sl: 'persoonapronomini', huom: 'mies {ele}; ela-sanan e on avoin, lähellä suomen ä:tä; ele-sanan e on suljettu' },
    'nós': { fi: 'me', aa: 'NOS', ipa: '[nɔs]', sl: 'persoonapronomini', huom: 'puhekielessä usein {a gente}' },
    'vocês': { fi: 'te', aa: 'vo-SES', ipa: '[voˈses]', sl: 'persoonapronomini, monikko', huom: 'yksikkö {você}' },
    'eles': { fi: 'he (miehet tai sekaryhmä)', aa: 'E-lis', ipa: '[ˈelis]', sl: 'persoonapronomini, monikko', huom: 'yksikkö {ele}; vain naisia: {elas}' },
    'elas': { fi: 'he (vain naisia)', aa: 'E-las', ipa: '[ˈɛlɐs]', sl: 'persoonapronomini, monikko', huom: 'yksikkö {ela}; jos joukossa on yksikin mies: {eles}' },
    'somos': { fi: '(me) olemme', aa: 'SO-mus', ipa: '[ˈsomus]', sl: 'verbi {ser}', huom: 'nós somos' },
    'são': { fi: '(he, te) ovat, olette', aa: 'SÃU', ipa: '[sɐ̃w]', sl: 'verbi {ser}', huom: 'vocês são, eles são; ão on nasaalinen; älä sekoita sanaan {sou} (minä olen)' },
    'eu e a maia': { fi: 'minä ja Maia', aa: 'EU i a MAI-a', ipa: '[ew i a ˈmaja]', sl: 'ilmaus', huom: 'me = {nós}' },
    'finlandês': { fi: 'suomalainen (mies tai maskuliinisana); suomen kieli', aa: 'fĩ-lã-DES', ipa: '[fĩlɐ̃ˈdes]', sl: 'adjektiivi, substantiivi, maskuliini', huom: 'naiselle {finlandesa}; ei isoa alkukirjainta' },
    'finlandesa': { fi: 'suomalainen (nainen)', aa: 'fĩ-lã-DE-za', ipa: '[fĩlɐ̃ˈdezɐ]', sl: 'adjektiivi, substantiivi, feminiini', huom: 'perusmuoto {finlandês}; pääte -ês muuttuu muotoon -esa, ja hattu putoaa' },
    'brasileiro': { fi: 'brasilialainen (mies)', aa: 'bra-zi-LEI-ru', ipa: '[bɾaziˈlejɾu]', sl: 'adjektiivi, substantiivi, maskuliini', huom: 'naiselle {brasileira}' },
    'brasileira': { fi: 'brasilialainen (nainen)', aa: 'bra-zi-LEI-ra', ipa: '[bɾaziˈlejɾɐ]', sl: 'adjektiivi, substantiivi, feminiini', huom: 'perusmuoto {brasileiro}; -o muuttuu a:ksi' },
    'portuguesa': { fi: 'portugalilainen (nainen)', aa: 'poh-tu-GE-za', ipa: '[pohtuˈɡezɐ]', sl: 'adjektiivi, substantiivi, feminiini', huom: 'miehelle {português}' },
    'geólogo': { fi: 'geologi (mies)', aa: 'zhe-O-lo-gu', ipa: '[ʒeˈɔloɡu]', sl: 'substantiivi, maskuliini', huom: 'naiselle {geóloga}' },
    'geóloga': { fi: 'geologi (nainen)', aa: 'zhe-O-lo-ga', ipa: '[ʒeˈɔloɡɐ]', sl: 'substantiivi, feminiini', huom: 'miehelle {geólogo}' },
    'brasileiros': { fi: 'brasilialaiset (miehet tai sekaryhmä)', aa: 'bra-zi-LEI-rus', ipa: '[bɾaziˈlejɾus]', sl: 'adjektiivi, substantiivi, maskuliini, monikko', huom: 'yksikkö {brasileiro}' },
    'brasileiras': { fi: 'brasilialaiset (naiset)', aa: 'bra-zi-LEI-ras', ipa: '[bɾaziˈlejɾɐs]', sl: 'adjektiivi, substantiivi, feminiini, monikko', huom: 'yksikkö {brasileira}' },
    'amiga': { fi: 'ystävä (nainen)', aa: 'a-MI-ga', ipa: '[aˈmiɡɐ]', sl: 'substantiivi, feminiini', huom: 'mies {amigo}' },
    'geólogos': { fi: 'geologit (miehet tai sekaryhmä)', aa: 'zhe-O-lo-gus', ipa: '[ʒeˈɔloɡus]', sl: 'substantiivi, maskuliini, monikko' },
    'ele é': { fi: 'hän on', aa: 'E-li E', ipa: '[ˈeli ɛ]', sl: 'ilmaus' },
    'eu sou da finlândia': { fi: 'olen Suomesta', aa: 'EU SOU da fĩ-LÃ-dja', ipa: '[ew ˈsow da fĩˈlɐ̃dʒjɐ]', sl: 'ilmaus' },
    'do brasil': { fi: 'Brasiliasta', aa: 'du bra-ZIU', ipa: '[du bɾaˈziw]', sl: 'ilmaus', huom: '{do} = {de} + {o}; Brasil-sanan edessä on artikkeli' },
    'do': { fi: '-sta, -stä; -n (omistus) (maskuliinisanan edellä)', aa: 'du', ipa: '[du]', sl: 'prepositio + artikkeli', huom: '{de} + {o}; o carro do Jay = Jayn auto' },
    'usted': { kieli: 'es', fi: 'espanjan kohtelias sinä', aa: 'us-TED', ipa: '[usˈted]', sl: 'espanjaa' },

    // numerot
    'zero': { fi: 'nolla', aa: 'ZE-ru', ipa: '[ˈzɛɾu]', sl: 'lukusana; substantiivina maskuliini: o zero' },
    'uma': { fi: 'yksi; eräs (feminiinisanan edellä)', aa: 'Ũ-ma', ipa: '[ˈũmɐ]', sl: 'lukusana, artikkeli, feminiini', huom: 'maskuliini {um}' },
    'duas': { fi: 'kaksi (feminiinisanan edellä)', aa: 'DU-as', ipa: '[ˈduɐs]', sl: 'lukusana, feminiini', huom: 'maskuliini {dois}' },
    'quatro': { fi: 'neljä', aa: 'KUA-tru', ipa: '[ˈkwatɾu]', sl: 'lukusana' },
    'cinco': { fi: 'viisi', aa: 'SĨ-ku', ipa: '[ˈsĩku]', sl: 'lukusana' },
    'seis': { fi: 'kuusi', aa: 'SEIS', ipa: '[sejs]', sl: 'lukusana', huom: 'Riossa SEISH; puhelinnumerossa usein {meia}' },
    'sete': { fi: 'seitsemän', aa: 'SE-tsi', ipa: '[ˈsɛtʃi]', sl: 'lukusana' },
    'oito': { fi: 'kahdeksan', aa: 'OI-tu', ipa: '[ˈojtu]', sl: 'lukusana' },
    'nove': { fi: 'yhdeksän', aa: 'NO-vi', ipa: '[ˈnɔvi]', sl: 'lukusana' },
    'dez': { fi: 'kymmenen', aa: 'DES', ipa: '[dɛs]', sl: 'lukusana', huom: 'Riossa DEISH' },
    'o número': { fi: 'numero', aa: 'u NU-me-ru', ipa: '[u ˈnumeɾu]', sl: 'ilmaus' },

    // ääntäminen ja esimerkit
    'falar': { fi: 'puhua; (puhekieli) sanoa', aa: 'fa-LAH', ipa: '[faˈlah]', sl: 'verbi, perusmuoto', huom: 'loppu -r: paino viimeisellä tavulla' },
    'número': { fi: 'numero, luku', aa: 'NU-me-ru', ipa: '[ˈnumeɾu]', sl: 'substantiivi, maskuliini', huom: 'paino kolmanneksi viimeisellä tavulla, siksi aksentti' },
    'sábado': { fi: 'lauantai', aa: 'SA-ba-du', ipa: '[ˈsabadu]', sl: 'substantiivi, maskuliini', huom: 'paino kolmanneksi viimeisellä tavulla, siksi aksentti' },
    'maçã': { fi: 'omena', aa: 'ma-SÃ', ipa: '[maˈsɐ̃]', sl: 'substantiivi, feminiini', huom: 'ç = s; ã-päätteinen sana: paino viimeisellä tavulla' },
    'paulo': { fi: 'Paulo (miehen nimi)', aa: 'PAU-lu', ipa: '[ˈpawlu]', sl: 'etunimi' },
    'rapaz': { fi: 'poika, nuori mies', aa: 'ha-PAS', ipa: '[haˈpas]', sl: 'substantiivi, maskuliini', huom: 'loppu -z: paino viimeisellä tavulla' },
    'jovem': { fi: 'nuori', aa: 'ZHO-vẽi', ipa: '[ˈʒovẽj]', sl: 'adjektiivi, substantiivi', huom: 'loppu -em: paino toiseksi viimeisellä tavulla' },

    // ficha (lomake: lukutehtävä ja kotitehtävä)
    'ficha': { fi: 'lomake, kortti', aa: 'FI-sha', ipa: '[ˈfiʃɐ]', sl: 'substantiivi, feminiini' },
    'aluno': { fi: 'oppilas, opiskelija (mies)', aa: 'a-LU-nu', ipa: '[aˈlunu]', sl: 'substantiivi, maskuliini', huom: 'nainen: aluna' },
    'ficha do aluno': { fi: 'oppilaan tietolomake', aa: 'FI-sha du a-LU-nu', ipa: '[ˈfiʃɐ du aˈlunu]', sl: 'ilmaus', huom: '{ficha} + {do} + {aluno}' },
    'idade': { fi: 'ikä', aa: 'i-DA-di', ipa: '[iˈdadʒi]', sl: 'substantiivi, feminiini' },
    'escola': { fi: 'koulu', aa: 'is-KO-la', ipa: '[isˈkɔlɐ]', sl: 'substantiivi, feminiini' },
    'inglês': { fi: 'englanti (kieli); englantilainen (mies)', aa: 'ĩ-GLES', ipa: '[ĩˈɡles]', sl: 'substantiivi tai adjektiivi, maskuliini' },
    'com': { fi: 'kanssa; -lla, -llä (välineellä)', aa: 'kõ', ipa: '[kõ]', sl: 'prepositio', huom: 'falar com = puhua jonkun kanssa' },
    'nacionalidade': { fi: 'kansalaisuus', aa: 'na-sio-na-li-DA-di', ipa: '[nasjonaliˈdadʒi]', sl: 'substantiivi, feminiini' },
    'idioma': { fi: 'kieli (puhuttu kieli)', aa: 'i-di-O-ma', ipa: '[idʒiˈomɐ]', sl: 'substantiivi, maskuliini', huom: 'maskuliini, vaikka loppuu a:han: o idioma' },
    'idiomas': { fi: 'kielet', aa: 'i-di-O-mas', ipa: '[idʒiˈomɐs]', sl: 'monikko sanasta {idioma}' },

    // kulttuuri
    'apelido': { fi: 'lempinimi', aa: 'a-pe-LI-du', ipa: '[apeˈlidu]', sl: 'substantiivi, maskuliini', huom: 'ansa: espanjaksi apellido on sukunimi' },
    'sobrenome': { fi: 'sukunimi', aa: 'so-bri-NO-mi', ipa: '[sobɾiˈnomi]', sl: 'substantiivi, maskuliini' }
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat esittäytyä, kysyä toisen nimeä ja kertoa, mistä olet.</li>
  <li>Osaat taivuttaa verbin <span class="pt">ser</span> (olla) kaikissa persoonissa.</li>
  <li>Osaat puhutella oikein: <span class="pt">você</span>, <span class="pt">o senhor</span>, <span class="pt">a senhora</span>, <span class="pt">dona</span> Marta, <span class="pt">seu</span> Walker.</li>
  <li>Osaat pyytää toistoa, kun et ymmärrä, ja laskea nollasta kymmeneen.</li>
</ul>
<p data-paikka="kallio-hameentie-ilta">Helsinki, Sörnäinen, sateinen lokakuun ilta. Jay ja Maia istuvat sohvalla. Kohta Maian perhe soittaa videopuhelun Belo Horizontesta, ja Jay tapaa Maian vanhemmat ensimmäistä kertaa. Jay on harjoitellut koko viikon.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Dialogi: Muito prazer!</h2>
  <p class="ohje">Kuuntele dialogi ensin ilman suomennoksia. Jay tekee virheen: huomaatko missä? Puhu sitten roolileikissä Jayn repliikit ääneen.</p>
  <div class="videopuhelu" data-dialogi="l01-dialogi" data-soittaja="Família da Maia" data-heidan="marta,walker,anderson" data-meidan="jay,maia"
       data-heidan-tausta="belo-horizonte-panoraama" data-meidan-tausta="kallio-hameentie-ilta"
       data-heidan-aika="Belo Horizonte · 14:00" data-meidan-aika="Helsinque · 20:00"></div>
  <p class="ohje">Helsingissä on ilta (<span class="pt">boa noite</span>), Belo Horizontessa iltapäivä (<span class="pt">boa tarde</span>).</p>
  <div class="kpl" id="l01-dialogi" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Helsinki, ilta. Jay ja Maia puhuvat Maian perheen kanssa.">Helsinque, de noite. Jay e Maia falam com a família da Maia.</p>
    <p class="s" data-h="maia" data-fi="Hei, äiti! Hei, isä! Tässä on Jay.">Oi, mãe! Oi, pai! Este é o Jay.</p>
    <p class="s" data-h="marta" data-fi="Hei, Jay! Kiva nähdä sinua!">Oi, Jay! Que bom ver você!</p>
    <p class="s" data-h="jay" data-fi="Hauska tutustua, rouva Marta! Nimeni on Jay.">Muito prazer, dona Marta! Eu me chamo Jay.</p>
    <p class="s" data-h="marta" data-fi="Hauska tutustua, Jay! Minä olen Maian äiti.">Muito prazer, Jay! Eu sou a mãe da Maia.</p>
    <p class="s" data-h="walker" data-fi="Ja minä olen Walker, Maian isä. Mistä sinä olet kotoisin, Jay?">E eu sou o Walker, o pai da Maia. Você é de onde, Jay?</p>
    <p class="s" data-h="jay" data-hairio="tu → você" data-fi="Hauska tutustua, herra Walker! Olen Suomesta. Entä sinä?">Muito prazer, seu Walker! Eu sou da Finlândia. E tu?</p>
    <p class="s" data-h="maia" data-fi="Jay! Täällä sanotaan ”você”, ei ”tu”. Ja isälleni sanotaan ”o senhor”.">Jay! Aqui a gente fala você, não tu. E com o meu pai: o senhor.</p>
    <p class="s" data-h="jay" data-fi="Anteeksi! Mistä te olette kotoisin?">Desculpa! E o senhor é de onde?</p>
    <p class="s" data-h="walker" data-fi="Olen Belo Horizontesta. Olen minasgeraisilainen, kuten Maia.">Sou de Belo Horizonte. Sou mineiro, como a Maia.</p>
    <p class="s" data-h="jay" data-fi="Anteeksi, en ymmärtänyt. Voitteko toistaa? Hitaammin, kiitos.">Desculpa, não entendi. Pode repetir? Mais devagar, por favor.</p>
    <p class="s" data-h="walker" data-fi="(hitaasti) No! Belo… Horizonte. Ymmärsitkö?">Uai! Belo… Horizonte. Cê entendeu?</p>
    <p class="s" data-h="anderson" data-fi="Hei, Jay! Minä olen Anderson. Oletko sinä ystäväni?">Oi, Jay! Eu sou o Anderson. Você é meu amigo?</p>
    <p class="s" data-h="jay" data-fi="Olen kyllä! Hauska tutustua, Anderson!">Sou, sim! Muito prazer, Anderson!</p>
    <p class="s" data-h="marta" data-fi="Jay, osaatko laskea portugaliksi?">Jay, você sabe contar em português?</p>
    <p class="s" data-h="jay" data-fi="Osaan kyllä! Yksi, kaksi, kolme, neljä, viisi, kuusi, seitsemän, kahdeksan, yhdeksän, kymmenen!">Sei, sim! Um, dois, três, quatro, cinco, seis, sete, oito, nove, dez!</p>
    <p class="s" data-h="anderson" data-fi="Hienoa, Jay!">Muito bem, Jay!</p>
    <p class="s" data-h="walker" data-fi="Hienoa, Jay! Hei hei ja nähdään pian!">Muito bem, Jay! Tchau e até logo!</p>
    <p class="s" data-h="jay" data-fi="Hei hei, rouva Marta! Hei hei, herra Walker! Hei hei, Anderson!">Tchau, dona Marta! Tchau, seu Walker! Tchau, Anderson!</p>
    <p class="s" data-h="kertoja" data-fi="Jay hymyilee. Maia myös.">Jay sorri. A Maia também.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="muito prazer, mãe, pai, desculpa, devagar, uai, que legal">
      <p>Jay: <span class="aukko" data-oikea="Muito prazer"></span><span class="pt">, dona Marta! Eu me chamo Jay.</span></p>
      <p>Marta: <span class="pt">Muito prazer, Jay! Eu sou a</span> <span class="aukko" data-oikea="mãe"></span> <span class="pt">da Maia.</span></p>
      <p>Walker: <span class="pt">E eu sou o Walker, o</span> <span class="aukko" data-oikea="pai"></span> <span class="pt">da Maia.</span></p>
      <p>Jay: <span class="aukko" data-oikea="Desculpa"></span><span class="pt">! E o senhor é de onde?</span></p>
      <p>Jay: <span class="pt">Desculpa, não entendi. Pode repetir? Mais</span> <span class="aukko" data-oikea="devagar"></span><span class="pt">, por favor.</span></p>
      <p>Walker: <span class="aukko" data-oikea="Uai"></span><span class="pt">! Belo… Horizonte. Cê entendeu?</span></p>
    </div>
  </div>
</section>

<!-- O2 Esittäytyminen → T2 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Esittäytyminen: nimi, muito prazer, que legal</h2>
  <p>Nimeä kysytään <span class="pt">Como você se chama?</span> Vastaus on <span class="pt">Eu me chamo Jay.</span> tai lyhyemmin <span class="pt">Eu sou o Jay.</span> Nimen edessä on puheessa usein artikkeli: <span class="pt">o Jay</span>, <span class="pt">a Maia</span>. Kun tutustut, sano <span class="pt">Muito prazer!</span> Kun toinen kertoo jotain kivaa, sano <span class="pt">Que legal!</span> (”Kiva!”).</p>
  <p class="ohje">Maia esittää ihmistä, jonka Jay tapaa juhlissa Belo Horizontessa.</p>
  <p class="s" data-h="maia" data-fi="Hei! Mikä sinun nimesi on?">Oi! Como você se chama?</p>
  <p class="s" data-h="jay" data-fi="Olen Jay. Olen Suomesta.">Eu sou o Jay. Sou da Finlândia.</p>
  <p class="s" data-h="maia" data-fi="Suomesta? Kiva! Minun nimeni on Maia.">Da Finlândia? Que legal! Eu me chamo Maia.</p>
  <p class="s" data-h="jay" data-fi="Hauska tutustua, Maia!">Muito prazer, Maia!</p>
  <p>Pikkusana <span class="pt">e</span> on ”ja”. Kysymyksen alussa se on ”entä”: Jay kysyi dialogissa <span class="pt">E tu?</span>, mutta Brasiliassa kysytään <span class="pt">E você?</span></p>
  <ul class="esim">
    <li class="s" data-fi="Olen Jay. Entä sinä?">Eu sou o Jay. E você?</li>
  </ul>
  <p>Sana <span class="pt">nome</span> (nimi) on lomakkeissa, ja sen kuulee vastaanotossa:</p>
  <ul class="esim">
    <li class="s" data-fi="Nimi, kiitos? (vastaanotossa)">Nome, por favor?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Esittäydy</h3>
    <p class="ohje">Kirjoita ensimmäiseen kohtaan koko kysymys. Muihin kohtiin tulee sana tai ilmaus sanapankista; yksi jää yli.</p>
    <div class="aukot" data-pankki="nome, muito prazer, que legal, desculpa">
      <p>Kysy nimeä: – <span class="pt">Oi!</span> <span class="aukko" data-oikea="Como você se chama?|Como cê se chama?|Você se chama como?|Cê se chama como?"></span> – <span class="pt">Eu sou o Jay. Sou da Finlândia.</span></p>
      <p>– <span class="pt">Da Finlândia?</span> <span class="aukko" data-oikea="Que legal"></span>!</p>
      <p>– <span class="aukko" data-oikea="Muito prazer"></span><span class="pt">, Jay!</span></p>
      <p>Vastaanotossa: – <span class="aukko" data-oikea="Nome"></span><span class="pt">, por favor?</span> – Jay.</p>
    </div>
  </div>
</section>

<!-- O3 Persoonapronominit ja ser → T3 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Persoonapronominit ja verbi ser</h2>
  <p>Suomen ”hän” ei kerro sukupuolta, mutta portugaliksi pitää valita: <span class="pt">ele</span> on mies, <span class="pt">ela</span> nainen. Monikossa <span class="pt">eles</span> on miehet tai sekaryhmä, <span class="pt">elas</span> vain naiset.</p>
  <p><span class="pt">Ser</span> (olla) on perusmuoto eli sanakirjamuoto. Sillä kerrotaan, kuka tai mikä joku on: nimi, kotipaikka, kansalaisuus, ammatti.</p>
  <table class="taivutus">
    <tr><td>minä olen</td><td>eu sou</td></tr>
    <tr><td>sinä olet</td><td>você é</td></tr>
    <tr><td>hän on (mies)</td><td>ele é</td></tr>
    <tr><td>hän on (nainen)</td><td>ela é</td></tr>
    <tr><td>me olemme</td><td>nós somos</td></tr>
    <tr><td>me olemme (puhekieli)</td><td>a gente é</td></tr>
    <tr><td>te olette</td><td>vocês são</td></tr>
    <tr><td>he ovat (miehet tai sekaryhmä)</td><td>eles são</td></tr>
    <tr><td>he ovat (vain naisia)</td><td>elas são</td></tr>
  </table>
  <div class="muista">
    <p><b>Muista:</b> <span class="pt">você</span> ja <span class="pt">a gente</span> saavat hän-muodon: <span class="pt">você é</span>, <span class="pt">a gente é</span>. <span class="pt">A gente</span> (me) on puhekieltä ja tavallisempi kuin <span class="pt">nós</span>. <span class="pt">Vocês</span> (te) saa saman muodon kuin he: <span class="pt">vocês são</span>. Pronominin voi jättää pois: <span class="pt">Sou da Finlândia.</span></p>
  </div>
  <p>Belo Horizontessa <span class="pt">você</span> on puheessa usein <span class="pt">cê</span> (myös <span class="pt">ocê</span>): <span class="pt">Cê entendeu?</span> = Ymmärsitkö? Puhuessa voit käyttää sitä itsekin; kirjoita <span class="pt">você</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Minä olen Suomesta.">Eu sou da Finlândia.</li>
    <li class="s" data-fi="Hän (Maia) on brasilialainen.">Ela é brasileira.</li>
    <li class="s" data-fi="Hän (Jay) on suomalainen.">Ele é finlandês.</li>
    <li class="s" data-fi="Me olemme geologeja. (Minä ja Maia.)">Eu e a Maia somos geólogos.</li>
    <li class="s" data-fi="Mistä te olette?">Vocês são de onde?</li>
    <li class="s" data-fi="He ovat Belo Horizontesta.">Eles são de Belo Horizonte.</li>
    <li class="s" data-fi="He (Marta ja Maia) ovat brasilialaisia.">Elas são brasileiras.</li>
    <li class="s" data-fi="Me (Jay ja hänen äitinsä Purjo) olemme Suomesta.">A gente é da Finlândia.</li>
    <li class="s" data-fi="Mistä sinä olet? (puhekieltä, Minas)">Cê é de onde?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Verbi ser oikeassa muodossa</h3>
    <p class="ohje">Kirjoita verbin <span class="pt">ser</span> oikea muoto. Katso, kuka lauseessa on tekijä.</p>
    <div class="aukot" data-pankki="sou, é, somos, são">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="sou"></span> <span class="pt">o Jay.</span></p>
      <p><span class="pt">Ela</span> <span class="aukko" data-oikea="é"></span> <span class="pt">a mãe da Maia.</span></p>
      <p><span class="pt">Ele</span> <span class="aukko" data-oikea="é"></span> <span class="pt">de Belo Horizonte.</span></p>
      <p><span class="pt">A gente</span> <span class="aukko" data-oikea="é"></span> <span class="pt">da Finlândia.</span></p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="somos"></span> <span class="pt">geólogos.</span></p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="são"></span> <span class="pt">brasileiros?</span></p>
      <p><span class="pt">A Marta e a Maia? Elas</span> <span class="aukko" data-oikea="são"></span> <span class="pt">de Belo Horizonte.</span></p>
      <p><span class="pt">Cê</span> <span class="aukko" data-oikea="é"></span> <span class="pt">finlandês?</span></p>
    </div>
  </div>
</section>

<!-- O4 Mistä olet ja kansalaisuus → T4 -->
<section class="osio">
  <h2>Mistä olet? Kotipaikka ja kansalaisuus</h2>
  <p>”Mistä sinä olet?” on <span class="pt">De onde você é?</span> Puheessa myös <span class="pt">Você é de onde?</span>, kuten Walker kysyi. Vastaus on <span class="pt">ser de</span> + paikka. Kaupungin nimen edessä ei ole artikkelia (<span class="pt">de Helsinque</span>), maan nimen edessä yleensä on: <span class="pt">da Finlândia</span>, <span class="pt">do Brasil</span>.</p>
  <p>Kansalaisuuden sana taipuu suvun mukaan: miehestä <span class="pt">finlandês</span>, naisesta <span class="pt">finlandesa</span> (pääte <b>-ês</b> muuttuu muotoon <b>-esa</b>, ja hattu putoaa). Loppu-o vaihtuu a:ksi: <span class="pt">brasileiro</span>, <span class="pt">brasileira</span>. Kansalaisuus kirjoitetaan pienellä. <span class="pt">Português</span> on myös portugalin kieli.</p>
  <p>Kyllä–ei-kysymyksessä ääni nousee lopussa. Vastaa toistamalla verbi: <span class="pt">Você é brasileiro? Sou, sim.</span> Kielto <span class="pt">não</span> tulee verbin eteen.</p>
  <ul class="esim">
    <li class="s" data-fi="Mistä sinä olet?">De onde você é?</li>
    <li class="s" data-fi="Olen Helsingistä.">Eu sou de Helsinque.</li>
    <li class="s" data-sanakuva="suomalainen" data-fi="Purjo (Jayn äiti) on suomalainen.">A Purjo é finlandesa.</li>
    <li class="s" data-sanakuva="brasilialainen" data-fi="Maia on brasilialainen.">A Maia é brasileira.</li>
    <li class="s" data-fi="Minä en ole brasilialainen.">Eu não sou brasileiro.</li>
    <li class="s" data-sanakuva="suomalainen" data-fi="Ei, minä olen suomalainen.">Não, eu sou finlandês.</li>
    <li class="s" data-fi="Maia puhuu portugalia.">A Maia fala português.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Kun suomen lauseessa on pronomini (minä, sinä, me), kirjoita se myös portugaliksi. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Eu sou da Finlândia."><p class="fi">Minä olen Suomesta.</p><p class="s" data-fi="Olen Suomesta.">Eu sou da Finlândia.</p></div>
    <div class="kaanna" data-oikea="A Maia é brasileira.|Maia é brasileira.|Ela é brasileira."><p class="fi">Maia on brasilialainen.</p><p class="s" data-fi="Maia on brasilialainen.">A Maia é brasileira.</p></div>
    <div class="kaanna" data-oikea="De onde você é?|Você é de onde?|De onde cê é?|Cê é de onde?"><p class="fi">Mistä sinä olet?</p><p class="s" data-fi="Mistä sinä olet?">De onde você é?</p></div>
    <div class="kaanna" data-oikea="A gente é da Finlândia."><p class="fi">Me olemme Suomesta. (puhekieltä)</p><p class="s" data-fi="Me olemme Suomesta.">A gente é da Finlândia.</p></div>
  </div>
</section>

<!-- O5 Você, o senhor, a senhora; dona ja seu → T5 -->
<section class="osio">
  <h2>Você, o senhor, a senhora; dona ja seu</h2>
  <p>Brasiliassa tavallinen ”sinä” on <span class="pt">você</span>. Sanaa <span class="pt">tu</span> kuulee Belo Horizontessa harvoin, siksi Maia korjasi Jayta. Vanhemmalle tai tuntemattomalle sanotaan kohteliaasti <span class="pt">o senhor</span> (mies) tai <span class="pt">a senhora</span> (nainen). Ne ovat teitittelyä, mutta tarkoittavat aina yhtä ihmistä. Verbi on hän-muodossa: <span class="pt">o senhor é</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Te olette minasgeraisilainen. (iäkkäälle miehelle)">O senhor é mineiro.</li>
    <li class="s" data-fi="Te olette brasilialainen. (iäkkäälle naiselle)">A senhora é brasileira.</li>
  </ul>
  <p>Vanhempaa ihmistä puhutellaan myös etunimellä, jonka edessä on <span class="pt">dona</span> (naiselle) tai <span class="pt">seu</span> (miehelle): naapuria, myyjää ja puolison vanhempia.</p>
  <p><span class="ryhma" data-hahmot="marta,walker"></span></p>
  <ul class="esim">
    <li class="s" data-fi="Hyvää huomenta, rouva Marta!">Bom dia, dona Marta!</li>
    <li class="s" data-fi="Hyvää päivää, herra Walker!">Boa tarde, seu Walker!</li>
  </ul>
  <div class="muista">
    <p><b>Espanjasta:</b> <span class="es-sana" lang="es">tú</span> on portugaliksi <span class="pt">você</span>, ja <span class="es-sana" lang="es">usted</span> on <span class="pt">o senhor</span> tai <span class="pt">a senhora</span>.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Miten puhuttelet?</h3>
    <p class="ohje">Kirjoita oikea puhuttelusana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="você, vocês, o senhor, a senhora, dona, seu">
      <p>Jay puhuu Andersonille, uudelle ystävälleen: <span class="aukko" data-oikea="Você"></span> <span class="pt">é de Belo Horizonte?</span></p>
      <p>Jay puhuu Walkerille, Maian isälle: <span class="aukko" data-oikea="O senhor"></span> <span class="pt">é de Belo Horizonte?</span></p>
      <p>Jay puhuu Martalle, Maian äidille: <span class="aukko" data-oikea="A senhora"></span> <span class="pt">é mineira?</span></p>
      <p>Jay tervehtii Martaa: <span class="pt">Bom dia,</span> <span class="aukko" data-oikea="dona"></span> <span class="pt">Marta!</span></p>
      <p>Jay hyvästelee Walkerin: <span class="pt">Tchau,</span> <span class="aukko" data-oikea="seu"></span> <span class="pt">Walker!</span></p>
    </div>
  </div>
</section>

<!-- O6 Kun et ymmärrä → T6 -->
<section class="osio">
  <h2>Kun et ymmärrä</h2>
  <p>Maian perhe puhuu nopeasti. <span class="pt">Não entendi</span> on ”en ymmärtänyt”, <span class="pt">Pode repetir?</span> ”voitko toistaa?” ja <span class="pt">Mais devagar, por favor</span> ”hitaammin, kiitos”. Lyhin pyyntö on <span class="pt">Como?</span> (”Anteeksi, mitä?”). Jos et tiedä, sano <span class="pt">Não sei</span>.</p>
  <p><span class="pt">Uai</span> on Minas Geraisin huudahdus: hämmästys (”No mutta!”) tai itsestäänselvyys (”No tottakai!”). Sitä ei tarvitse sanoa itse, mutta kuulet sen Belo Horizontessa joka päivä.</p>
  <ul class="esim">
    <li class="s" data-fi="Anteeksi, mitä? En ymmärtänyt.">Como? Não entendi.</li>
    <li class="s" data-fi="Voitko toistaa? Hitaammin, kiitos.">Pode repetir? Mais devagar, por favor.</li>
    <li class="s" data-fi="Anteeksi, en tiedä.">Desculpa, não sei.</li>
    <li class="s" data-fi="No mutta, oletko sinä suomalainen?">Uai, cê é finlandês?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>6. Sanelu: kun et ymmärrä</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Como? Não entendi."></div>
    <div class="sanelu" data-puhu="Pode repetir? Mais devagar, por favor."></div>
    <div class="sanelu" data-puhu="Desculpa, não sei."></div>
    <div class="sanelu" data-puhu="Uai, cê é finlandês?"></div>
  </div>
</section>

<!-- O7 Numerot 0–10 → T7 -->
<section class="osio">
  <h2>Numerot 0–10</h2>
  <p>Kuuntele ja toista.</p>
  <ul class="esim">
    <li class="s" data-fi="nolla">zero</li>
    <li class="s" data-fi="yksi">um</li>
    <li class="s" data-fi="kaksi">dois</li>
    <li class="s" data-fi="kolme">três</li>
    <li class="s" data-fi="neljä">quatro</li>
    <li class="s" data-fi="viisi">cinco</li>
    <li class="s" data-fi="kuusi">seis</li>
    <li class="s" data-fi="seitsemän">sete</li>
    <li class="s" data-fi="kahdeksan">oito</li>
    <li class="s" data-fi="yhdeksän">nove</li>
    <li class="s" data-fi="kymmenen">dez</li>
  </ul>
  <div class="muista">
    <p><b>Puhelinnumero</b> luetaan numero kerrallaan: <span class="pt">quatro, zero, cinco</span>. Kuusi on puhelinnumerossa usein <span class="pt">meia</span>, jotta <span class="pt">seis</span> ja <span class="pt">três</span> eivät sekoitu.</p>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>7. Kuuntele ja kirjoita numerot</h3>
    <p class="ohje">Maia lukee Jayn puhelinnumeron Martalle. Paina ▶, kuuntele ja näppäile numero.</p>
    <div class="nappaimisto" data-h="maia" data-numero="40 765 4321" data-puhu="Quatro, zero. Sete, meia, cinco. Quatro, três, dois, um." data-nimet="zero,um,dois,três,quatro,cinco,seis,sete,oito,nove"></div>
    <p class="ohje">Kuuntele ja kirjoita numerot sanoina niin kuin kuulet ne (puhelinnumerossa 6 on <span class="pt">meia</span>).</p>
    <div class="sanelu" data-puhu="sete"></div>
    <div class="sanelu" data-puhu="Nove, oito, meia, dois."></div>
  </div>
</section>

<!-- O8 Ääntäminen: sanapaino → T8 -->
<section class="osio">
  <h2>Ääntäminen: sanapaino</h2>
  <p>Suomessa paino on aina ensimmäisellä tavulla, portugalin kielessä se riippuu sanan lopusta. Ääntämisohjeessa painollinen tavu on isoin kirjaimin.</p>
  <div class="saanto">
    <h3>1. Loppu -a, -e, -o, -as, -es, -os, -am, -em: toiseksi viimeinen tavu</h3>
    <ul class="esim">
      <li class="s">casa</li>
      <li class="s">obrigado</li>
      <li class="s">falam</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>2. Loppu i, u, l, r, z, ã, ão: viimeinen tavu</h3>
    <ul class="esim">
      <li class="s">Brasil</li>
      <li class="s">senhor</li>
      <li class="s">aqui</li>
    </ul>
  </div>
  <p>3. Aksentti tai tilde näyttää painollisen tavun: <span class="pt">você</span>, <span class="pt">número</span>.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Kirjoita painollinen tavu</h3>
    <p class="ohje">Kirjoita tavu, jolla paino on. Lisää harjoitusta on Treino-sivulla.</p>
    <div class="aukot">
      <p><span class="pt">brasileiro</span> (bra · si · lei · ro) → <span class="aukko" data-oikea="lei"></span></p>
      <p><span class="pt">senhor</span> (se · nhor) → <span class="aukko" data-oikea="nhor"></span></p>
      <p><span class="pt">número</span> (nú · me · ro) → <span class="aukko" data-oikea="nú"></span></p>
    </div>
  </div>
</section>

<!-- O9 Oikea asiakirja: Maian lomake → T9 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Lue Maian lomake</h2>
  <p>Maia täyttää mallin vuoksi ensin oman korttinsa. Napauta sanaa, niin näet sen merkityksen.</p>
  <div class="dokumentti ficha" lang="pt-BR">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Escola da Maia</span></span><span class="ficha-otsikko"><span class="pt">Ficha da professora</span></span></div>
    <div class="ficha-foto" data-hahmo="maia"></div>
    <dl>
      <dt><span class="pt">Nome</span></dt><dd>Maia</dd>
      <dt><span class="pt">Apelido</span></dt><dd>Mai</dd>
      <dt><span class="pt">Idade</span></dt><dd><span class="pt">segredo!</span></dd>
      <dt><span class="pt">Cidade</span></dt><dd><span class="pt">Belo Horizonte, Brasil</span></dd>
      <dt><span class="pt">Profissão</span></dt><dd><span class="pt">geóloga</span></dd>
      <dt><span class="pt">Fala</span></dt><dd><span class="pt">português, inglês, finlandês (um pouco)</span></dd>
    </dl>
    <p class="ficha-huom"><span class="pt">Uai, sou eu!</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>9. Vastaa lomakkeen perusteella</h3>
    <p class="ohje">Vastaa portugaliksi lyhyellä lauseella. Tieto löytyy lomakkeesta. Kahdessa viimeisessä kerro myös kansalaisuus ja kieli.</p>
    <div class="aukot">
      <p><span class="pt">Como ela se chama?</span> <span class="aukko" data-oikea="Ela se chama Maia.|Ela é a Maia.|É a Maia.|Se chama Maia.|A Maia.|Maia.|O nome dela é Maia."></span></p>
      <p><span class="pt">De onde ela é?</span> <span class="aukko" data-oikea="Ela é de Belo Horizonte.|É de Belo Horizonte.|De Belo Horizonte.|Ela é do Brasil.|É do Brasil.|Do Brasil.|Ela é de Belo Horizonte, Brasil.|É de Belo Horizonte, Brasil.|De Belo Horizonte, Brasil.|Ela é de Belo Horizonte, do Brasil.|Belo Horizonte.|De BH.|BH."></span></p>
      <p><span class="pt">Ela é finlandesa?</span> <span class="aukko" data-oikea="Não, ela é brasileira.|Não, é brasileira.|Ela é brasileira.|É brasileira.|Não, ela não é finlandesa, é brasileira.|Não, ela não é finlandesa. Ela é brasileira."></span></p>
      <p>Lomakkeen kielistä ensimmäinen: <span class="pt">A Maia fala</span> <span class="aukko" data-oikea="português"></span><span class="pt">, inglês e finlandês.</span></p>
    </div>
  </div>
</section>

<!-- O10 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen. Mallit ovat Jayn vastauksia.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Como você se chama?</span></summary>
      <p class="s" data-puhu="Eu me chamo Jay." data-fi="Nimeni on … (oma nimesi).">Eu me chamo Jay.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">De onde você é?</span></summary>
      <p class="s" data-fi="Olen Suomesta, Helsingistä.">Eu sou da Finlândia, de Helsinque.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você é brasileiro?</span></summary>
      <p class="s" data-fi="En ole. Olen suomalainen.">Não, eu sou finlandês.</p>
    </details>
  </div>
</section>

<section class="osio" data-ei-sivulle data-paikka="sornainen-vaasanaukio">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l01">
      <li>Osaan esittäytyä ja kertoa, mistä olen.</li>
      <li>Osaan taivuttaa olla-verbiä.</li>
      <li>Osaan sinutella ja teititellä oikein.</li>
      <li>Osaan pyytää toistoa, kun en ymmärrä.</li>
    </ul>
  </div>

  <div class="kotitehtava" data-id="l01">
    <h3>Kotitehtävä</h3>
    <p>Täytä oma lomake samoilla kohdilla kuin Maian kortissa. Se tallentuu tähän selaimeen. Kirjoita sitten alle kolme lausetta itsestäsi ja sano ne ääneen.</p>
    <div class="dokumentti ficha oma" data-tallenna="l01-ficha" lang="pt-BR">
      <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Escola da Maia</span></span><span class="ficha-otsikko"><span class="pt">Ficha do aluno</span></span></div>
      <div class="ficha-foto tyhja">sua foto</div>
      <dl>
        <dt><span class="pt">Nome</span></dt><dd><input name="nome" aria-label="Nome (nimi)"></dd>
        <dt><span class="pt">Apelido</span></dt><dd><input name="apelido" aria-label="Apelido (lempinimi)"></dd>
        <dt><span class="pt">Idade</span></dt><dd><input name="idade" aria-label="Idade (ikä)"></dd>
        <dt><span class="pt">Cidade</span></dt><dd><input name="cidade" aria-label="Cidade (kaupunki)"></dd>
        <dt><span class="pt">Profissão</span></dt><dd><input name="profissao" aria-label="Profissão (ammatti)"></dd>
        <dt><span class="pt">Fala</span></dt><dd><input name="fala" aria-label="Fala (puhuu: kielet)"></dd>
      </dl>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p>Lomake: <span class="pt">Nome: Jay · Apelido: – · Idade: segredo! · Cidade: Helsinque · Profissão: geólogo · Fala: finlandês, português (um pouco)</span></p>
      <p class="s" data-puhu="Eu me chamo Jay." data-fi="Nimeni on … (oma nimesi).">Eu me chamo …</p>
      <p class="s" data-fi="Olen Suomesta, Helsingistä.">Eu sou da Finlândia, de Helsinque.</p>
      <p class="s" data-fi="Hyvää päivää, rouva Marta! Hauska tutustua.">Boa tarde, dona Marta! Muito prazer.</p>
    </details>
  </div>
</section>
`,

  /* Treino (#l01-treino, G7): 26 kohdetta jakson sanoista (pronominit kuvin 5, esittäytyminen ja puhuttelu 4, ser 8,
     käännös 4, mitä sanot 5), kertaus l00 10, diftongi ja paino 4 = 40. Kaikki kirjoitetaan. */
  treino: `
<p class="ohje">Lopussa kerrataan jakson 0 tervehdyksiä ja harjoitellaan sanapainoa.</p>

<section class="osio">
  <h2>Jakso 1: esittäytyminen ja ser</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Kuka? Kirjoita pronomini</h3>
    <p class="ohje">Katso kuvaa ja kirjoita sanapankista oikea sana. Jos ryhmässä on yksikin mies, sana on <span class="pt">eles</span>.</p>
    <div class="aukot" data-pankki="ele, ela, eles, elas, a gente, nós">
      <p><span class="ryhma" data-hahmot="walker"></span> <span class="aukko" data-oikea="Ele"></span> <span class="pt">é o pai da Maia.</span></p>
      <p><span class="ryhma" data-hahmot="marta,maia"></span> <span class="aukko" data-oikea="Elas"></span> <span class="pt">são de Belo Horizonte.</span></p>
      <p><span class="ryhma" data-hahmot="jay,maia"></span> <span class="aukko" data-oikea="Eles"></span> <span class="pt">são geólogos.</span></p>
      <p><span class="ryhma" data-hahmot="jay"></span> Jay puhuu itsestään ja äidistään Purjosta (puhekieltä): <span class="aukko" data-oikea="A gente"></span> <span class="pt">é da Finlândia.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Esittäydy ja puhuttele</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="nome, que legal, dona, seu, o senhor, português">
      <p>Vastaanotossa: – <span class="aukko" data-oikea="Nome"></span><span class="pt">, por favor?</span> – Jay.</p>
      <p>– <span class="pt">Eu sou de Belo Horizonte.</span> – <span class="pt">De Belo Horizonte?</span> <span class="aukko" data-oikea="Que legal"></span>!</p>
      <p><span class="pt">Bom dia,</span> <span class="aukko" data-oikea="dona"></span> <span class="pt">Marta!</span></p>
      <p><span class="pt">Boa tarde,</span> <span class="aukko" data-oikea="seu"></span> <span class="pt">Walker!</span></p>
      <p><span class="pt">A Maia é brasileira. Ela fala</span> <span class="aukko" data-oikea="português"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Verbi ser</h3>
    <p class="ohje">Kirjoita verbin <span class="pt">ser</span> oikea muoto. Tekijä on aina lauseessa.</p>
    <div class="aukot" data-pankki="sou, é, somos, são">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="sou"></span> <span class="pt">de Helsinque.</span></p>
      <p><span class="pt">A senhora</span> <span class="aukko" data-oikea="é"></span> <span class="pt">a mãe da Maia?</span></p>
      <p><span class="pt">O senhor</span> <span class="aukko" data-oikea="é"></span> <span class="pt">de onde?</span></p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="somos"></span> <span class="pt">da Finlândia.</span></p>
      <p><span class="pt">A gente</span> <span class="aukko" data-oikea="é"></span> <span class="pt">de Helsinque.</span></p>
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="são"></span> <span class="pt">brasileiros?</span></p>
      <p><span class="pt">A Marta e o Walker</span> <span class="aukko" data-oikea="são"></span> <span class="pt">de Belo Horizonte.</span></p>
      <p><span class="pt">Cê</span> <span class="aukko" data-oikea="é"></span> <span class="pt">brasileiro?</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause. Kun suomen lauseessa on pronomini (minä, sinä), kirjoita se myös portugaliksi.</p>
    <div class="kaanna" data-oikea="Eu sou finlandês.|Eu sou finlandesa."><p class="fi">Minä olen suomalainen.</p><p class="s" data-fi="Minä olen suomalainen.">Eu sou finlandês.</p></div>
    <div class="kaanna" data-oikea="A Purjo é finlandesa.|Purjo é finlandesa.|Ela é finlandesa.|A mãe do Jay é finlandesa."><p class="fi">Purjo (Jayn äiti) on suomalainen.</p><p class="s" data-fi="Purjo (Jayn äiti) on suomalainen.">A Purjo é finlandesa.</p></div>
    <div class="kaanna" data-oikea="A mãe e o pai da Maia são de Belo Horizonte.|O pai e a mãe da Maia são de Belo Horizonte.|A mãe e o pai da Maia são de BH.|O pai e a mãe da Maia são de BH."><p class="fi">Maian äiti ja isä ovat Belo Horizontesta. (Käännä myös äiti ja isä.)</p><p class="s" data-fi="Maian äiti ja isä ovat Belo Horizontesta.">A mãe e o pai da Maia são de Belo Horizonte.</p></div>
    <div class="kaanna" data-oikea="Cê é de onde?|De onde cê é?|Ocê é de onde?|De onde ocê é?|De onde você é?|Você é de onde?"><p class="fi">Mistä sinä olet? (puhekieltä, kuten Minasissa)</p><p class="s" data-fi="Mistä sinä olet? (puhekieltä, Minas)">Cê é de onde?</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Mitä sanot?</h3>
    <p class="ohje">Lue tilanne ja kirjoita, mitä sanot portugaliksi.</p>
    <div class="aukot">
      <p>Haluat tietää uuden tuttavan nimen. Kysy: <span class="aukko" data-oikea="Como você se chama?|Como cê se chama?|Oi, como você se chama?|Olá, como você se chama?|Oi, como cê se chama?|Você se chama como?|Cê se chama como?"></span></p>
      <p>Kysy Andersonilta, mistä hän on (yleiskielellä, sinä-sana mukaan): <span class="aukko" data-oikea="De onde você é?|Você é de onde?|Anderson, de onde você é?|Anderson, você é de onde?|E você, de onde é?"></span></p>
      <p>Et kuullut, mitä Marta sanoi. Kysy lyhyesti ja sano, ettet ymmärtänyt: <span class="aukko" data-oikea="Como? Não entendi.|Como? Eu não entendi.|Desculpa, não entendi.|Não entendi.|Como? Desculpa, não entendi.|Desculpa, como? Não entendi.|Como? Não entendi, desculpa."></span></p>
      <p>Pyydä Walkeria kohteliaasti toistamaan: <span class="aukko" data-oikea="O senhor pode repetir, por favor?|O senhor pode repetir?|Pode repetir, por favor?|Pode repetir?|Seu Walker, pode repetir, por favor?|Seu Walker, pode repetir?|Pode repetir, seu Walker?|O senhor pode repetir, seu Walker?|Desculpa, o senhor pode repetir, por favor?|Desculpa, pode repetir, por favor?|Desculpa, pode repetir?|Por favor, pode repetir?|O senhor pode repetir mais devagar, por favor?|Pode repetir mais devagar, por favor?|Desculpe, pode repetir?|Desculpe, pode repetir, por favor?|Desculpe, o senhor pode repetir?|Desculpe, o senhor pode repetir, por favor?|Desculpe, seu Walker, pode repetir?"></span></p>
      <p>Anderson kysyy jotain, mitä et tiedä. Pyydä anteeksi ja sano, ettet tiedä: <span class="aukko" data-oikea="Desculpa, não sei.|Desculpa, eu não sei.|Desculpe, não sei.|Desculpe, eu não sei.|Não sei.|Eu não sei.|Não sei, desculpa."></span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jakso 0</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Tervehdi oikeaan aikaan</h3>
    <p class="ohje">Kirjoita tervehdys sanapankista.</p>
    <div class="aukot" data-pankki="bom dia, boa tarde, boa noite, oi, tchau">
      <p>Kello 8 aamulla hississä: <span class="aukko" data-oikea="Bom dia"></span><span class="pt">, dona Marta!</span></p>
      <p>Kello 15 kaupassa: <span class="aukko" data-oikea="Boa tarde"></span>!</p>
      <p>Kello 21 naapurin ovella: <span class="aukko" data-oikea="Boa noite"></span><span class="pt">, seu Walker!</span></p>
      <p>Lähtiessä: <span class="aukko" data-oikea="Tchau"></span><span class="pt">, Anderson! Até logo!</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Kiitos, kyllä ja ei</h3>
    <p class="ohje">Kirjoita sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="obrigado, obrigada, sim, não, tudo bem, por favor">
      <p>Jay kiittää Martaa: <span class="aukko" data-oikea="Obrigado"></span><span class="pt">, dona Marta!</span></p>
      <p>Maia kiittää Jayta: <span class="aukko" data-oikea="Obrigada"></span><span class="pt">, Jay!</span></p>
      <p>– <span class="pt">Você é finlandês?</span> – <span class="aukko" data-oikea="Sim"></span><span class="pt">, sou finlandês.</span></p>
      <p>– <span class="pt">Você é brasileiro?</span> – <span class="aukko" data-oikea="Não"></span><span class="pt">, sou finlandês.</span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Ääntäminen: diftongi ja paino</h2>
  <p>Diftongi on kaksi vokaalia samassa tavussa: au, ei, eu, oi, ui. Kun päätät painon, diftongi on yksi tavu. Siksi <span class="pt">Paulo</span> on PAU-lu ja <span class="pt">brasileiro</span> on bra-zi-LEI-ru. Muista myös oppitunnin säännöt: loppu r, l tai i vie painon viimeiselle tavulle, ja aksentti tai tilde näyttää painollisen tavun.</p>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>8. Kirjoita painollinen tavu</h3>
    <p class="ohje">Kirjoita tavu, jolla paino on. Aksentin saa jättää pois.</p>
    <div class="aukot">
      <p><span class="pt">Paulo</span> → <span class="aukko" data-oikea="pau"></span></p>
      <p><span class="pt">muito</span> → <span class="aukko" data-oikea="mui"></span></p>
      <p><span class="pt">você</span> (vo · cê) → <span class="aukko" data-oikea="cê"></span></p>
      <p><span class="pt">português</span> (por · tu · guês) → <span class="aukko" data-oikea="guês"></span></p>
    </div>
  </div>
</section>

<!-- O11 Kulttuuri (koordinaattori 14.12.: oppitunnilta Treinon loppuun luettavaksi) -->
<aside class="kulttuuri" data-paikka="mercado-central-entrada">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Brasilialaiset nimet ja lempinimet</h3>
  <figure class="kuva" data-kuva="mercado-central-entrada">
    <span class="huuto" data-x="22" data-y="30" data-aani="mies" data-vaihto="7" data-fi="José">Zé!</span>
    <span class="huuto" data-x="47" data-y="13" data-aani="mies" data-vaihto="7" data-fi="Francisco">Chico!</span>
    <span class="huuto" data-x="76" data-y="24" data-aani="nainen" data-vaihto="5" data-fi="Marta das Graças">Gracinha!</span>
    <span class="huuto" data-x="12" data-y="48" data-aani="nainen" data-vaihto="5" data-fi="Ana">Aninha!</span>
    <span class="huuto" data-x="60" data-y="40" data-aani="mies" data-vaihto="7" data-fi="Sebastião">Tião!</span>
    <span class="huuto" data-x="88" data-y="47" data-aani="mies" data-vaihto="7" data-fi="Pedro">Pedrinho!</span>
  </figure>
  <p>Brasiliassa ihmisellä on usein kaksi etunimeä ja kaksi sukunimeä, mutta arjessa käytetään yleensä vain etunimeä, myös työpaikalla. Sukunimi on <span class="pt">sobrenome</span>.</p>
  <p>Lempinimi eli <span class="pt">apelido</span> on hyvin yleinen. Nimi lyhenee (José on Zé, Francisco on Chico), tai pääte -inho tai -inha tekee siitä lempeän: Pedro on Pedrinho, Ana on Aninha. Huomaa espanjan ansa: <span class="es-sana" lang="es">apellido</span> on espanjaksi sukunimi, mutta <span class="pt">apelido</span> on lempinimi.</p>
</aside>
`
});
