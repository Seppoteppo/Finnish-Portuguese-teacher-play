/* Jakso 2: Työmatka metrolla Otaniemeen. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l02, sekä Tottakain arvio ja pääistunnon päätökset; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l02): opetuslohkot O1–O9, kunkin perässä tehtävä T1–T8 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogin 18 äänitettyä repliikkiä ennallaan (Maian ja Jayn Cartesia-otot, kertojan XTTS);
   kaksi uutta kertojan repliikkiä Maian ”Fica em Espoo…” -repliikin jälkeen. Uudet rivit vain kertojalle tai neutraaleille
   rooleille (metrokohtaus O4), jotta Maia ja Jay eivät saa toista ääntä. */
Kurssi.lisaa({
  id: 'l02',
  lyhyt: '2',
  jakso: 'Jakso 2',
  otsikko: 'Kuulumiset ja liikkuminen: estar ja ir',
  lahde: 'Aihe: kuulumiset, liikkuminen, viikonpäivät, hyvästely · Kielioppi: estar, ir, em / de / a / para, onde / aonde / de onde · Ääntäminen: vokaalit',
  aiheet: ['tervehdys', 'aika', 'liike', 'paikka', 'kysymys'],
  uudistettu: true,
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi ja taiteilija' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, väsynyt maanantaisin' },
    passageiro: { nimi: 'Mies metrossa', tyyppi: 'mies', vaihto: 7, kuvaus: 'matkustaja aamumetrossa' },
    passageira: { nimi: 'Nainen metrossa', tyyppi: 'nainen', vaihto: 5, kuvaus: 'matkustaja aamumetrossa' }
  },

  /* Jäädytetyt 25 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l02): 22 sanaa + viikonpäivät lohkona (7 avainta = 3 sanaa).
     Avain = rivin pääsana. estar, ir, onde, em, de, a, para, bem, bão, de manhã, até, casa ja trabalho on määritelty jo
     l00:ssa (ei lisätä uudelleen); rivien muut muodot (tô, tá, tamo, pra, pro, sai, volta, volto, cansada) ovat
     sanat-kentässä tai aiemmin. */
  sanasto: [
    'estar', 'ir', 'onde', 'onde fica', 'em', 'de', 'a', 'para', 'bem', 'bão', 'cansado', 'mal', 'hoje', 'amanhã',
    'de manhã', 'até', 'casa', 'trabalho', 'com licença', 'sair', 'voltar', 'ao lado de',
    'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado', 'domingo'
  ],

  sanat: {
    // jakson uudet sanat ja niiden muodot (estar, ir, em, de, a, para, bem, bão, de manhã, até, casa, trabalho: l00)
    'sair': { fi: 'lähteä, mennä ulos; (kulkuneuvosta) jäädä pois', aa: 'sa-IH', ipa: '[saˈih]', sl: 'verbi, perusmuoto', huom: 'ele {sai} = hän lähtee; {vou sair} = lähden (nyt), aion lähteä; sair de casa = lähteä kotoa' },
    'vou sair': { fi: 'lähden (nyt); aion lähteä; (metrossa) jään pois', aa: 'VOU sa-IH', ipa: '[vow saˈih]', sl: 'ilmaus', huom: '{vou} + perusmuoto {sair}: vou + perusmuoto kertoo, mitä aiot tehdä' },
    'voltar': { fi: 'palata, tulla takaisin', aa: 'vou-TAH', ipa: '[vowˈtah]', sl: 'verbi, perusmuoto', huom: 'ele {volta} = hän palaa; eu {volto} = palaan; voltar pra casa = palata kotiin' },
    'volta': { fi: 'palaa, palaat', aa: 'VOU-ta', ipa: '[ˈvɔwtɐ]', sl: 'verbi {voltar}', huom: 'perusmuoto {voltar}; o-kirjain on avoin; Ela volta pra casa = hän palaa kotiin' },
    'volto': { fi: '(minä) palaan', aa: 'VOU-tu', ipa: '[ˈvowtu]', sl: 'verbi {voltar}', huom: 'perusmuoto {voltar}; Volto amanhã = palaan huomenna' },
    'com licença': { fi: 'anteeksi (kun pyydät tilaa: ohi, ulos, ovesta); saanko', aa: 'kõ li-SẼ-sa', ipa: '[kõ liˈsẽsɐ]', sl: 'kohteliaisuus', huom: 'kirjaimellisesti ”luvalla”; kun teit virheen tai törmäsit, sano {desculpa}' },
    'licença': { fi: 'lupa', aa: 'li-SẼ-sa', ipa: '[liˈsẽsɐ]', sl: 'substantiivi, feminiini', huom: '{com licença} = anteeksi (ohi päästessä)' },
    'tô': { fi: '(minä) olen (puhekieltä, = {estou})', aa: 'TO', ipa: '[to]', sl: 'verbi {estar}, puhekieli', huom: 'perusmuoto {estar}; Tô bem = voin hyvin; Tô cansado = olen väsynyt' },
    'tá': { fi: 'on, olet (puhekieltä, = {está})', aa: 'TA', ipa: '[ta]', sl: 'verbi {estar}, puhekieli', huom: 'perusmuoto {estar}; Onde cê tá? = Missä olet?; {tá bom} = selvä' },
    'tamo': { fi: '(me) olemme (puhekieltä, = {estamos})', aa: 'TÃ-mu', ipa: '[ˈtɐ̃mu]', sl: 'verbi {estar}, puhekieli', huom: 'perusmuoto {estar}; puheessa tavallisempi on a gente {tá}' },
    'tô bão': { fi: 'voin hyvin, hyvää kuuluu (Minas)', aa: 'TO BÃU', ipa: '[to ˈbɐ̃w]', sl: 'ilmaus, puhekieli', huom: 'Minas: {tô} = olen + {bão} = hyvä; yleiskielessä tô bem' },
    'tá bão': { fi: 'selvä, okei; hyvä on (Minas)', aa: 'TA BÃU', ipa: '[ta ˈbɐ̃w]', sl: 'ilmaus, puhekieli', huom: 'Minas: = {tá bom}; Vamos? – Tá bão! = Mennäänkö? – Selvä!' },
    'tá bom': { fi: 'selvä, okei; hyvä on', aa: 'TA BÕ', ipa: '[ta ˈbõ]', sl: 'ilmaus, puhekieli', huom: '{tá} = on + {bom} = hyvä; Minasissa {tá bão}' },
    'pra': { fi: '-lle, -hin, luo (puhekieltä, = {para})', aa: 'pra', ipa: '[pɾa]', sl: 'prepositio, puhekieli', huom: 'lyhyt muoto, perusmuoto {para}; Vou pra casa = menen kotiin' },
    'pro': { fi: '-lle, -hin (= {para} + {o}, puhekieltä)', aa: 'pru', ipa: '[pɾu]', sl: 'prepositio + artikkeli, puhekieli', huom: '{pra} + {o}, perusmuoto {para}; Vou pro trabalho = menen töihin' },
    'em casa': { fi: 'kotona', aa: 'ẽi KA-za', ipa: '[ẽj ˈkazɐ]', sl: 'ilmaus', huom: '{em} + {casa}; sanan casa edessä ei ole pikkusanaa: em casa, pra casa' },
    'pra casa': { fi: 'kotiin', aa: 'pra KA-za', ipa: '[pɾa ˈkazɐ]', sl: 'ilmaus, puhekieli', huom: '= {para casa}' },
    'pro trabalho': { fi: 'töihin', aa: 'pru tra-BA-lju', ipa: '[pɾu tɾaˈbaʎu]', sl: 'ilmaus, puhekieli', huom: '{pro} = {para} + {o}' },
    'do trabalho': { fi: 'töistä', aa: 'du tra-BA-lju', ipa: '[du tɾaˈbaʎu]', sl: 'ilmaus', huom: '{do} = {de} + {o}' },
    'bar': { fi: 'baari, kapakka', aa: 'BAH', ipa: '[bah]', sl: 'substantiivi, maskuliini', huom: 'o bar; ir pro bar = mennä baariin' },
    'então': { fi: 'siis, sitten; no niin', aa: 'ẽ-TÃU', ipa: '[ẽˈtɐ̃w]', sl: 'adverbi', huom: 'Até amanhã, então = nähdään siis huomenna' },
    'depois de': { fi: '(jonkin) jälkeen', aa: 'de-POIZ di', ipa: '[deˈpojz dʒi]', sl: 'ilmaus', huom: 'o dia depois de hoje = tämän päivän jälkeinen päivä eli huominen' },
    'mais': { fi: 'enemmän, lisää; (adjektiivin tai adverbin edellä) -mpi', aa: 'MAIS', ipa: '[majs]', sl: 'adverbi', huom: '{mais devagar} = hitaammin; espanjaksi más' },

    // dialogi
    'segunda-feira': { fi: 'maanantai', aa: 'se-GŨ-da-FEI-ra', ipa: '[seˈɡũdɐ ˈfejɾɐ]', sl: 'substantiivi, feminiini', huom: 'puheessa usein vain {segunda}' },
    'na estação de metrô': { fi: 'metroasemalla', aa: 'na es-ta-SÃU di me-TRO', ipa: '[na estaˈsɐ̃w dʒi meˈtɾo]', sl: 'ilmaus' },
    'metrô': { fi: 'metro', aa: 'me-TRO', ipa: '[meˈtɾo]', sl: 'substantiivi, maskuliini', huom: 'Brasiliassa paino on lopussa: me-TRÔ; Portugalissa (maassa) metro, paino alussa' },
    'estação': { fi: 'asema; vuodenaika', aa: 'es-ta-SÃU', ipa: '[estaˈsɐ̃w]', sl: 'substantiivi, feminiini', huom: 'na estação = asemalla' },
    'cansado': { fi: 'väsynyt (mies)', aa: 'kã-SA-du', ipa: '[kɐ̃ˈsadu]', sl: 'adjektiivi, maskuliini', huom: 'naisesta {cansada}; Tô cansado = olen väsynyt' },
    'cansada': { fi: 'väsynyt (nainen)', aa: 'kã-SA-da', ipa: '[kɐ̃ˈsadɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {cansado}; nainen sanoo: Tô cansada' },
    'estou': { fi: '(minä) olen (sijainti, tila)', aa: 'es-TOU', ipa: '[esˈtow]', sl: 'verbi {estar}', huom: 'eu estou; puhekielessä usein {tô}' },
    'está': { fi: 'on, olet (sijainti, tila)', aa: 'es-TA', ipa: '[esˈta]', sl: 'verbi {estar}', huom: 'ele está, você está; puhekielessä usein {tá}' },
    'estamos': { fi: '(me) olemme (sijainti, tila)', aa: 'es-TÃ-mus', ipa: '[esˈtɐ̃mus]', sl: 'verbi {estar}', huom: 'nós estamos; puhekielessä a gente {tá}' },
    'como você está': { fi: 'mitä sinulle kuuluu?', aa: 'KO-mu vo-SE es-TA', ipa: '[ˈkomu voˈse esˈta]', sl: 'kysymys', huom: 'kirjaimellisesti ”miten sinä olet?”' },
    'estou bem': { fi: 'minulle kuuluu hyvää, voin hyvin', aa: 'es-TOU BẼI', ipa: '[esˈtow bẽj]', sl: 'ilmaus', huom: 'puheessa {tô} bem' },
    'mas': { fi: 'mutta', aa: 'MAS', ipa: '[mas]', sl: 'konjunktio', huom: 'espanjan pero = portugalin mas' },
    'segunda': { fi: 'maanantai (puhekieli); toinen (feminiini)', aa: 'se-GŨ-da', ipa: '[seˈɡũdɐ]', sl: 'substantiivi, feminiini', huom: 'lyhyt muoto sanasta {segunda-feira}' },
    'terça-feira': { fi: 'tiistai', aa: 'TEH-sa-FEI-ra', ipa: '[ˈtehsɐ ˈfejɾɐ]', sl: 'substantiivi, feminiini', huom: 'puheessa {terça}' },
    'terça': { fi: 'tiistai (puhekieli); alkuaan ”kolmas” (vrt. segunda = toinen)', aa: 'TEH-sa', ipa: '[ˈtehsɐ]', sl: 'substantiivi, feminiini', huom: 'lyhyt muoto sanasta {terça-feira}' },
    'quarta-feira': { fi: 'keskiviikko', aa: 'KUAH-ta-FEI-ra', ipa: '[ˈkwahtɐ ˈfejɾɐ]', sl: 'substantiivi, feminiini', huom: 'puheessa {quarta}' },
    'quarta': { fi: 'keskiviikko (puhekieli); neljäs (feminiini)', aa: 'KUAH-ta', ipa: '[ˈkwahtɐ]', sl: 'substantiivi, feminiini', huom: 'lyhyt muoto sanasta {quarta-feira}' },
    'quinta-feira': { fi: 'torstai', aa: 'KĨ-ta-FEI-ra', ipa: '[ˈkĩtɐ ˈfejɾɐ]', sl: 'substantiivi, feminiini', huom: 'puheessa {quinta}' },
    'quinta': { fi: 'torstai (puhekieli); viides (feminiini)', aa: 'KĨ-ta', ipa: '[ˈkĩtɐ]', sl: 'substantiivi, feminiini', huom: 'lyhyt muoto sanasta {quinta-feira}' },
    'sexta-feira': { fi: 'perjantai', aa: 'SES-ta-FEI-ra', ipa: '[ˈsestɐ ˈfejɾɐ]', sl: 'substantiivi, feminiini', huom: 'puheessa {sexta}' },
    'sexta': { fi: 'perjantai (puhekieli); kuudes (feminiini)', aa: 'SES-ta', ipa: '[ˈsestɐ]', sl: 'substantiivi, feminiini', huom: 'lyhyt muoto sanasta {sexta-feira}' },
    'sábado': { fi: 'lauantai', aa: 'SA-ba-du', ipa: '[ˈsabadu]', sl: 'substantiivi, maskuliini', huom: 'no sábado = lauantaina; paino kolmanneksi viimeisellä tavulla, siksi aksentti' },
    'domingo': { fi: 'sunnuntai', aa: 'do-MĨ-gu', ipa: '[doˈmĩɡu]', sl: 'substantiivi, maskuliini', huom: 'no domingo = sunnuntaina' },
    'da semana': { fi: 'viikon', aa: 'da se-MÃ-na', ipa: '[da seˈmɐ̃nɐ]', sl: 'ilmaus', huom: '{de} + {a} = {da}' },
    'pior': { fi: 'huonompi; huonoin', aa: 'pi-OH', ipa: '[piˈɔh]', sl: 'adjektiivi', huom: 'vastakohta {melhor}' },
    'melhor': { fi: 'parempi; paras', aa: 'me-LJOH', ipa: '[meˈʎɔh]', sl: 'adjektiivi', huom: 'vastakohta {pior}' },
    'qual': { fi: 'mikä, kumpi', aa: 'KUAU', ipa: '[ˈkwaw]', sl: 'kysymyssana', huom: 'usein ennen sanaa é: Qual é o melhor dia? = Mikä on paras päivä?' },
    'sofá': { fi: 'sohva', aa: 'so-FA', ipa: '[soˈfa]', sl: 'substantiivi, maskuliini', huom: 'maskuliini, vaikka päättyy a-vokaaliin: o sofá' },
    'o dia do sofá': { fi: 'sohvan päivä', aa: 'u DI-a du so-FA', ipa: '[u ˈdʒiɐ du soˈfa]', sl: 'ilmaus' },
    'vamos': { fi: 'mennään!; (me) menemme; aiomme; tehdään! (perusmuodon edellä)', aa: 'VÃ-mus', ipa: '[ˈvɐ̃mus]', sl: 'verbi {ir}', huom: 'nós vamos; ”Vamos!” = Mennään!' },
    'vou': { fi: '(minä) menen; (minä) aion (perusmuodon edellä)', aa: 'VOU', ipa: '[vow]', sl: 'verbi {ir}', huom: 'eu vou' },
    'vão': { fi: '(he, te) menevät, menette; aikovat, aiotte (perusmuodon edellä)', aa: 'VÃU', ipa: '[vɐ̃w]', sl: 'verbi {ir}', huom: 'vocês vão, eles vão' },
    'aonde': { fi: 'mihin, minne (liike)', aa: 'a-Õ-di', ipa: '[aˈõdʒi]', sl: 'kysymyssana', huom: '{a} + {onde}; liikeverbin kanssa: Aonde você vai? Puheessa usein vain {onde}' },
    'aonde nós vamos': { fi: 'minne me menemme?', aa: 'a-Õ-di NOS VÃ-mus', ipa: '[aˈõdʒi nɔs ˈvɐ̃mus]', sl: 'kysymys', huom: '{aonde} = minne + {nós} = me + {vamos} = menemme; puheessa myös: Aonde a gente vai?' },
    'hoje': { fi: 'tänään', aa: 'O-zhi', ipa: '[ˈoʒi]', sl: 'adverbi' },
    'para a sauna': { fi: 'saunaan', aa: 'PA-ra a SAU-na', ipa: '[ˈpaɾɐ a ˈsawnɐ]', sl: 'ilmaus', huom: 'puheessa pra sauna' },
    'sauna': { fi: 'sauna', aa: 'SAU-na', ipa: '[ˈsawnɐ]', sl: 'substantiivi, feminiini', huom: 'suomalainen sana, tunnetaan Brasiliassakin' },
    'no': { fi: '-ssa, -ssä (maskuliinisanan edellä)', aa: 'nu', ipa: '[nu]', sl: 'prepositio + artikkeli', huom: '{em} + {o}: no trabalho = töissä' },
    'no trabalho': { fi: 'töissä', aa: 'nu tra-BA-lju', ipa: '[nu tɾaˈbaʎu]', sl: 'ilmaus' },
    'rrc': { fi: 'RRC (Rocks Research Center, Kivien tutkimuskeskus)', aa: 'E-hi E-hi SE', ipa: '[ˈɛhi ˈɛhi ˈse]', sl: 'lyhenne', huom: 'portugaliksi kirjaimet luetaan nimillään' },
    'é verdade': { fi: 'se on totta; niinpä', aa: 'E veh-DA-di', ipa: '[ɛ vehˈdadʒi]', sl: 'ilmaus' },
    'verdade': { fi: 'totuus; ({de} verdade) oikea, todellinen; oikeasti', aa: 'veh-DA-di', ipa: '[vehˈdadʒi]', sl: 'substantiivi, feminiini' },
    'onde fica': { fi: 'missä … on (sijaitsee)?', aa: 'Õ-di FI-ka', ipa: '[ˈõdʒi ˈfikɐ]', sl: 'kysymys', huom: 'paikan kysyminen: Onde fica o RRC? – Fica em Espoo.' },
    'fica': { fi: 'jää; sijaitsee; on (jossakin)', aa: 'FI-ka', ipa: '[ˈfikɐ]', sl: 'verbi', huom: 'perusmuoto {ficar}; ”onde fica…?” = missä on…?' },
    'ao lado de': { fi: 'vieressä, -n vieressä', aa: 'au LA-du di', ipa: '[aw ˈladu dʒi]', sl: 'ilmaus', huom: 'kiinteä ilmaus: Espoo fica ao lado de Helsinque = Espoo on Helsingin vieressä' },
    'lado': { fi: 'puoli; kylki', aa: 'LA-du', ipa: '[ˈladu]', sl: 'substantiivi, maskuliini' },
    'sörnäinen': { kieli: 'fi', fi: 'Sörnäinen (Helsingin kaupunginosa)', aa: 'SÖR-nä-i-nen', ipa: '[ˈsørnæinen]', sl: 'paikannimi', huom: 'suomalainen nimi sanotaan niin kuin suomeksi' },
    'espoo': { kieli: 'fi', fi: 'Espoo', aa: 'ES-poo', ipa: '[ˈespoː]', sl: 'kaupungin nimi', huom: 'suomalainen nimi' },
    'otaniemi': { kieli: 'fi', fi: 'Otaniemi (Espoon kaupunginosa)', aa: 'O-ta-nie-mi', ipa: '[ˈotɑniemi]', sl: 'paikannimi', huom: 'suomalainen nimi sanotaan niin kuin suomeksi' },
    'de noite': { fi: 'illalla, yöllä', aa: 'di NOI-tsi', ipa: '[dʒi ˈnojtʃi]', sl: 'ilmaus', huom: 'vrt. {de manhã} = aamulla; sama kuin {à noite}' },
    'ateliê': { fi: 'ateljee, taiteilijan työtila', aa: 'a-te-li-E', ipa: '[ateliˈe]', sl: 'substantiivi, maskuliini' },
    'para o ateliê': { fi: 'ateljeehen', aa: 'PA-ra u a-te-li-E', ipa: '[ˈpaɾɐ u ateliˈe]', sl: 'ilmaus' },
    'para casa': { fi: 'kotiin', aa: 'PA-ra KA-za', ipa: '[ˈpaɾɐ ˈkazɐ]', sl: 'ilmaus', huom: 'puheessa {pra casa}' },
    'até amanhã': { fi: 'huomiseen!, nähdään huomenna', aa: 'a-TE a-mã-NJÃ', ipa: '[aˈtɛ amɐ̃ˈɲɐ̃]', sl: 'hyvästely', huom: 'ansa: ”até manhã” ei toimi' },
    'amanhã': { fi: 'huomenna', aa: 'a-mã-NJÃ', ipa: '[amɐ̃ˈɲɐ̃]', sl: 'adverbi', huom: 'ansa: espanjaksi mañana on sekä aamu että huomenna; portugaliksi {manhã} = aamu ja amanhã = huomenna' },
    'até manhã': { fi: '(väärin) nähdään aamulla', aa: 'a-TE ma-NJÃ', ipa: '[aˈtɛ maˈɲɐ̃]', sl: 'virhe', huom: 'Jayn espanjalähtöinen virhe: oikein {até amanhã}' },
    'é sexta': { fi: 'on perjantai', aa: 'E SES-ta', ipa: '[ɛ ˈsestɐ]', sl: 'ilmaus' },
    'eu gosto da semana': { fi: 'pidän viikosta', aa: 'EU GOS-tu da se-MÃ-na', ipa: '[ew ˈɡostu da seˈmɐ̃nɐ]', sl: 'ilmaus', huom: 'eu gosto de … = pidän jostakin; {da} = {de} + {a}' },

    // kuulumiset ja hyvästit (sanat säilyvät muiden oppituntien kuplia varten)
    'como vai': { fi: 'mitä kuuluu?', aa: 'KO-mu VAI', ipa: '[ˈkomu vaj]', sl: 'kysymys', huom: 'kirjaimellisesti ”miten menee?”' },
    'tudo bom': { fi: 'kaikki hyvin; mitä kuuluu? (kysymyksenä)', aa: 'TU-du BÕ', ipa: '[ˈtudu bõ]', sl: 'ilmaus', huom: 'tavallinen vastaus kysymykseen {tudo bem}' },
    'tudo ótimo': { fi: 'kaikki loistavasti', aa: 'TU-du O-tsi-mu', ipa: '[ˈtudu ˈɔtʃimu]', sl: 'ilmaus' },
    'ótimo': { fi: 'loistava, erinomainen', aa: 'O-tsi-mu', ipa: '[ˈɔtʃimu]', sl: 'adjektiivi', huom: 'paino kolmanneksi viimeisellä tavulla, siksi aksentti' },
    'mais ou menos': { fi: 'siinä keskivaiheilla; noin, suunnilleen; sinne päin', aa: 'MAIS ou ME-nus', ipa: '[majs ow ˈmenus]', sl: 'ilmaus', huom: 'vastaus kysymykseen mitä kuuluu' },
    'mal': { fi: 'huonosti; (tô mal) voin huonosti, minulla on huono olo', aa: 'MAU', ipa: '[maw]', sl: 'adverbi', huom: 'vastakohta {bem}; Hoje eu tô mal = tänään minulla on huono olo' },
    'até segunda': { fi: 'nähdään maanantaina', aa: 'a-TE se-GŨ-da', ipa: '[aˈtɛ seˈɡũdɐ]', sl: 'hyvästely' },
    'bom fim de semana': { fi: 'hyvää viikonloppua', aa: 'BÕ FĨ di se-MÃ-na', ipa: '[ˈbõ ˈfĩ dʒi seˈmɐ̃nɐ]', sl: 'hyvästely' },
    'fim de semana': { fi: 'viikonloppu', aa: 'FĨ di se-MÃ-na', ipa: '[ˈfĩ dʒi seˈmɐ̃nɐ]', sl: 'substantiivi, maskuliini', huom: 'o fim de semana' },
    'até mais': { fi: 'nähdään, moi moi', aa: 'a-TE MAIS', ipa: '[aˈtɛ majs]', sl: 'hyvästely', huom: 'arkinen' },
    'que dia é hoje': { fi: 'mikä päivä on tänään?', aa: 'KI DI-a E O-zhi', ipa: '[ki ˈdʒiɐ ɛ ˈoʒi]', sl: 'kysymys' },
    'hoje é segunda': { fi: 'tänään on maanantai', aa: 'O-zhi E se-GŨ-da', ipa: '[ˈoʒi ɛ seˈɡũdɐ]', sl: 'ilmaus' },
    'dia da semana': { fi: 'viikonpäivä; viikon päivä', aa: 'DI-a da se-MÃ-na', ipa: '[ˈdʒiɐ da seˈmɐ̃nɐ]', sl: 'ilmaus' },

    // kielioppi
    'à': { fi: '-lle, -hon (feminiinisanan edellä)', aa: 'a', ipa: '[a]', sl: 'prepositio + artikkeli', huom: 'kiinteässä ilmauksessa à noite = illalla (= {de noite}); aksenttia kutsutaan nimellä crase' },
    'laboratório': { fi: 'laboratorio', aa: 'la-bo-ra-TO-rju', ipa: '[laboɾaˈtɔɾju]', sl: 'substantiivi, maskuliini' },
    'escritório': { fi: 'toimisto', aa: 'es-kri-TO-rju', ipa: '[eskɾiˈtɔɾju]', sl: 'substantiivi, maskuliini', huom: 'ansa: espanjassa escritorio on kirjoituspöytä' },

    // ääntäminen
    'avó': { fi: 'isoäiti', aa: 'a-VO', ipa: '[aˈvɔ]', sl: 'substantiivi, feminiini', huom: 'avoin o; isoisä on {avô} (suljettu o)' },
    'avô': { fi: 'isoisä', aa: 'a-VO', ipa: '[aˈvo]', sl: 'substantiivi, maskuliini', huom: 'suljettu o; isoäiti on {avó} (avoin o)' },
    'mesa': { fi: 'pöytä', aa: 'ME-za', ipa: '[ˈmezɐ]', sl: 'substantiivi, feminiini' },
    'todo': { fi: 'koko; jokainen', aa: 'TO-du', ipa: '[ˈtodu]', sl: 'adjektiivi, pronomini' },
    'lua': { fi: 'kuu', aa: 'LU-a', ipa: '[ˈluɐ]', sl: 'substantiivi, feminiini' },
    'pé': { fi: 'jalka (jalkaterä); (mäen, puun) juuri', aa: 'PE', ipa: '[pɛ]', sl: 'substantiivi, maskuliini' },
    'só': { fi: 'vain', aa: 'SO', ipa: '[sɔ]', sl: 'adverbi' }
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kertoa kuulumisesi: <span class="pt">Tô bem.</span> <span class="pt">Tô cansado.</span> Minasissa <span class="pt">Tô bão!</span></li>
  <li>Osaat sanoa, missä olet ja minne menet: verbit <span class="pt">estar</span>, <span class="pt">ir</span>, <span class="pt">sair</span> ja <span class="pt">voltar</span>.</li>
  <li>Osaat kysyä, missä jokin on (<span class="pt">Onde fica…?</span>), ja pyytää metrossa tilaa (<span class="pt">Com licença!</span>).</li>
  <li>Osaat viikonpäivät ja hyvästellä: <span class="pt">Até amanhã!</span> <span class="pt">Até segunda!</span></li>
</ul>
<p data-paikka="sornainen-metroasema">Helsinki, maanantaiaamu kello 7.40. Jay ja Maia seisovat Sörnäisten metroasemalla. He lähtevät töihin Kivien tutkimuskeskukseen (Rocks Research Center, RRC) Otaniemeen, Espooseen. Jay ei ole aamuihminen.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio">
  <h2>Dialogi: Vamos!</h2>
  <p class="ohje">Kuuntele koko dialogi ensin ilman suomennoksia. Kuuletko sanan <span class="pt">domingo</span> (sunnuntai)? Jay tekee espanjasta tulevan virheen hyvästellessään: kuuntele loppu tarkasti. Puhu sitten roolileikissä Jayn repliikit ääneen.</p>
  <div class="metro" data-dialogi="l02-dialogi" data-linja="M1" data-asemat="Sörnäinen|Hakaniemi|Helsingin yliopisto|Rautatientori|Kamppi|Ruoholahti|Lauttasaari|Koivusaari|Keilaniemi|Aalto-yliopisto"></div>
  <div class="kpl" id="l02-dialogi" data-nimi="Kuuntele dialogi">
    <p class="s" data-paikka="sornainen-metroasema" data-asema="Sörnäinen" data-h="kertoja" data-puhu="Helsinque, segunda-feira de manhã. Jay e Maia estão na estação de metrô, em Sornainen." data-fi="Helsinki, maanantaiaamu. Jay ja Maia ovat Sörnäisten metroasemalla.">Helsinque, segunda-feira de manhã. Jay e Maia estão na estação de metrô, em Sörnäinen.</p>
    <figure class="tarinakuva" data-tarinakuva="t02-1" data-alt="Piirros: Sörnäisten metroasemalla oranssin metron ovet ovat auki. Maia ja Jay kävelevät selin kohti ovea. Seinällä on oranssi M-kyltti ja kello."></figure>
    <p class="s" data-h="maia" data-fi="Huomenta, Jay! Mitä sinulle kuuluu?">Bom dia, Jay! Como você está?</p>
    <p class="s" data-h="jay" data-fi="Huomenta. Hyvää, mutta olen väsynyt. Maanantai on viikon huonoin päivä.">Bom dia. Estou bem, mas estou cansado. Segunda-feira é o pior dia da semana.</p>
    <p class="s" data-h="maia" data-fi="Ja mikä on paras päivä?">E qual é o melhor dia?</p>
    <p class="s" data-h="jay" data-fi="Sunnuntai! Sunnuntai on sohvan päivä.">Domingo! O domingo é o dia do sofá.</p>
    <p class="s" data-asema="Sörnäinen" data-h="maia" data-fi="Jay! Metro on tässä. Mennään!">Jay! O metrô está aqui. Vamos!</p>
    <p class="s" data-paikka="otaniemi-aalto" data-h="kertoja" data-fi="Metro menee Otaniemeen, Espooseen.">O metrô vai para Otaniemi, em Espoo.</p>
    <p class="s" data-h="jay" data-fi="Maia, minne me menemme tänään? Saunaanko?">Maia, aonde nós vamos hoje? Para a sauna?</p>
    <p class="s" data-h="maia" data-puhu="Não, Jay. A gente vai para o trabalho, no érre érre cê." data-fi="Ei, Jay. Me menemme töihin RRC:lle.">Não, Jay. A gente vai para o trabalho, no RRC.</p>
    <p class="s" data-h="jay" data-fi="Ai niin, totta! Missä Otaniemi on?">Ah, é verdade! E onde fica Otaniemi?</p>
    <p class="s" data-asema="Aalto-yliopisto" data-h="maia" data-fi="Se on Espoossa, Helsingin vieressä.">Fica em Espoo, ao lado de Helsinque.</p>
    <p class="s" data-h="kertoja" data-fi="Tiistaina ja keskiviikkona Jay lähtee aamulla.">Terça e quarta, o Jay sai de manhã.</p>
    <p class="s" data-h="kertoja" data-fi="Maia lähtee töistä. Hän palaa kotiin.">A Maia sai do trabalho. Ela volta pra casa.</p>
    <p class="s" data-paikka="kallio-hameentie-ilta" data-h="kertoja" data-fi="Torstai-ilta. Maia menee ateljeehen ja Jay kotiin.">Quinta-feira, de noite. Maia vai para o ateliê e Jay vai para casa.</p>
    <p class="s" data-h="maia" data-fi="Hei hei, Jay! Nähdään huomenna!">Tchau, Jay! Até amanhã!</p>
    <p class="s" data-h="jay" data-fi="Hei hei, Maia! Nähdään aamulla! (väärin)">Tchau, Maia! Até manhã!</p>
    <p class="s" data-h="maia" data-fi="Amanhã, Jay! Manhã on aamu. Amanhã on päivä tämän päivän jälkeen.">Amanhã, Jay! Manhã é de manhã. Amanhã é o dia depois de hoje.</p>
    <p class="s" data-h="jay" data-fi="Ai, anteeksi! Nähdään huomenna siis. Hyvää yötä!">Ah, desculpa! Até amanhã, então. Boa noite!</p>
    <p class="s" data-h="maia" data-fi="Hyvää yötä! Huomenna on perjantai.">Boa noite! Amanhã é sexta.</p>
    <p class="s" data-h="jay" data-fi="Perjantai, lauantai ja sunnuntai: pidän viikosta!">Sexta, sábado e domingo: eu gosto da semana!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="cansado, cansada, aonde, onde fica, ao lado de, volta">
      <p>Jay: <span class="pt">Bom dia. Estou bem, mas estou</span> <span class="aukko" data-oikea="cansado"></span>.</p>
      <p>Jay: <span class="pt">Maia,</span> <span class="aukko" data-oikea="aonde|onde|pra onde|para onde"></span> <span class="pt">nós vamos hoje? Para a sauna?</span></p>
      <p>Jay: <span class="pt">Ah, é verdade! E</span> <span class="aukko" data-oikea="onde fica"></span> <span class="pt">Otaniemi?</span></p>
      <p>Maia: <span class="pt">Fica em Espoo,</span> <span class="aukko" data-oikea="ao lado de"></span> <span class="pt">Helsinque.</span></p>
      <p>Kertoja: <span class="pt">A Maia sai do trabalho. Ela</span> <span class="aukko" data-oikea="volta"></span> <span class="pt">pra casa.</span></p>
    </div>
  </div>
</section>

<!-- O2 Kuulumiset → T2 -->
<section class="osio" data-paikka="sornainen-metroasema">
  <h2>Kuulumiset: tô bem, tô bão, tô mal</h2>
  <p>Kysymykseen <span class="pt">Tudo bem?</span> vastataan puheessa sanalla <span class="pt">tô</span> (= <span class="pt">estou</span>, olen): <span class="pt">tô bem</span> = voin hyvin, <span class="pt">tô mal</span> = voin huonosti. Samoin <span class="pt">tá</span> on <span class="pt">está</span> (on). Väsynyt on <span class="pt">cansado</span> mieheltä ja <span class="pt">cansada</span> naiselta, kuten <span class="pt">obrigado</span> ja <span class="pt">obrigada</span>.</p>
  <p>Minasissa sanotaan <span class="pt">tô bão</span>: <span class="pt">bão</span> on Minasin puheessa <span class="pt">bom</span> (hyvä), ja <span class="pt">Tá bão!</span> on ”selvä, okei”. Kurssin nimi Trem Bão tulee tästä.</p>
  <p><span class="pt">Mas</span> on ”mutta”, kuten Jayn repliikissä: <span class="pt">Estou bem, mas estou cansado.</span> Verbin jälkeen <span class="pt">bem</span> on ”hyvin, kunnolla”: <span class="pt">Não entendi bem.</span> = En ymmärtänyt kunnolla.</p>
  <ul class="esim">
    <li class="s" data-fi="Mitä kuuluu? – Hyvää, kiitos. Entä sinulle?">Tudo bem? – Tô bem, obrigado. E você?</li>
    <li class="s" data-fi="Hyvää tietysti! Entä sinulle? (Minas)">Tô bão, uai! E cê?</li>
    <li class="s" data-fi="Tänään minulla on huono olo.">Hoje eu tô mal.</li>
    <li class="s" data-fi="Olen väsynyt. Maanantai on huonoin päivä!">Tô cansado. Segunda é o pior dia!</li>
    <li class="s" data-fi="Maia on väsynyt.">A Maia tá cansada.</li>
    <li class="s" data-fi="Mennäänkö? – Selvä! (Minas)">Vamos? – Tá bão!</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Miten voit?</h3>
    <p class="ohje">Lue tilanne ja kirjoita sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="bem, bão, mal, cansado, cansada">
      <p>Voit hyvin ja vastaat yleiskielellä: – <span class="pt">Tudo bem?</span> – <span class="pt">Tô</span> <span class="aukko" data-oikea="bem"></span><span class="pt">, obrigado.</span></p>
      <p>Minasin tapaan, ”hyvää tietysti!”: – <span class="pt">Tô</span> <span class="aukko" data-oikea="bão"></span><span class="pt">, uai!</span></p>
      <p>Sinulla on huono olo: – <span class="pt">Tudo bem?</span> – <span class="pt">Não, tô</span> <span class="aukko" data-oikea="mal"></span>.</p>
      <p>Maia on väsynyt: <span class="pt">A Maia tá</span> <span class="aukko" data-oikea="cansada"></span>.</p>
    </div>
  </div>
</section>

<!-- O3 Verbi estar → T3 -->
<section class="osio" data-paikka="sornainen-metroasema">
  <h2>Verbi estar: missä ja millainen juuri nyt</h2>
  <p>Jaksossa 1 opit verbin <span class="pt">ser</span>: se kertoo, kuka tai mikä joku on ja mistä hän on kotoisin. Verbi <span class="pt">estar</span> kertoo, <b>missä</b> joku on ja <b>millainen</b> hän on juuri nyt: väsynyt, kotona, metrossa.</p>
  <table class="taivutus">
    <tr><td>minä olen</td><td>eu estou</td></tr>
    <tr><td>sinä olet</td><td>você está</td></tr>
    <tr><td>hän on</td><td>ele está / ela está</td></tr>
    <tr><td>me olemme</td><td>nós estamos / a gente está</td></tr>
    <tr><td>te olette</td><td>vocês estão</td></tr>
    <tr><td>he ovat</td><td>eles estão / elas estão</td></tr>
  </table>
  <div class="muista">
    <p><b>Muista:</b> puheessa <span class="pt">estou</span> on <span class="pt">tô</span>, <span class="pt">está</span> on <span class="pt">tá</span> ja <span class="pt">estamos</span> on <span class="pt">tamo</span>. <span class="pt">Tá bom!</span> on ”selvä!”, Minasissa <span class="pt">Tá bão!</span> Espanjan <span class="es-sana" lang="es">estoy, está, estamos</span> ovat lähes samat.</p>
  </div>
  <ul class="esim">
    <li class="s" data-fi="Minä olen Helsingissä.">Eu estou em Helsinque.</li>
    <li class="s" data-fi="Jay on väsynyt.">O Jay está cansado.</li>
    <li class="s" data-fi="Metro on tässä.">O metrô está aqui.</li>
    <li class="s" data-fi="Me olemme Sörnäisissä.">Nós estamos em Sörnäinen.</li>
    <li class="s" data-fi="He ovat töissä.">Eles estão no trabalho.</li>
    <li class="s" data-fi="Missä olet? – Olen kotona.">Onde cê tá? – Tô em casa.</li>
    <li class="s" data-fi="Olemme metrossa.">A gente tá no metrô.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Verbi estar oikeassa muodossa</h3>
    <p class="ohje">Kirjoita verbin <span class="pt">estar</span> oikea muoto. Katso, kuka lauseessa on tekijä. Puheen lyhyt muoto (<span class="pt">tô</span>, <span class="pt">tá</span>) käy myös.</p>
    <div class="aukot" data-pankki="estou, está, estamos, estão">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="estou|tô"></span> <span class="pt">cansado hoje.</span></p>
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="está|tá"></span> <span class="pt">bem?</span></p>
      <p><span class="pt">Onde cê</span> <span class="aukko" data-oikea="tá|está"></span>?</p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="estamos|tamo"></span> <span class="pt">na estação.</span></p>
      <p><span class="pt">A gente</span> <span class="aukko" data-oikea="está|tá"></span> <span class="pt">em casa.</span></p>
      <p><span class="pt">O Jay e a Maia</span> <span class="aukko" data-oikea="estão"></span> <span class="pt">em Espoo.</span></p>
    </div>
  </div>
</section>

<!-- O4 Verbi ir ja liikkuminen: pra, sair, voltar, com licença → T4 -->
<section class="osio" data-paikka="otaniemi-aalto">
  <h2>Verbi ir ja liikkuminen: pra, sair, voltar, com licença</h2>
  <p><span class="pt">Ir</span> (mennä) on epäsäännöllinen. Suunta kerrotaan sanalla <span class="pt">para</span>, puheessa <span class="pt">pra</span>; <span class="pt">para o</span> on puheessa <span class="pt">pro</span>: <span class="pt">Vou pra casa. Vou pro trabalho.</span> <span class="pt">Vamos!</span> = Mennään!</p>
  <table class="taivutus">
    <tr><td>minä menen</td><td>eu vou</td></tr>
    <tr><td>sinä menet</td><td>você vai</td></tr>
    <tr><td>hän menee</td><td>ele vai / ela vai</td></tr>
    <tr><td>me menemme</td><td>nós vamos / a gente vai</td></tr>
    <tr><td>te menette</td><td>vocês vão</td></tr>
    <tr><td>he menevät</td><td>eles vão / elas vão</td></tr>
  </table>
  <p><span class="pt">Sair</span> on ”lähteä, mennä ulos” ja metrossa ”jäädä pois”: <span class="pt">sair de casa</span> = lähteä kotoa, <span class="pt">de manhã</span> = aamulla. <span class="pt">Voltar</span> on ”palata”. Muodot: <span class="pt">sai</span> (lähtee), <span class="pt">volta</span> (palaa), <span class="pt">volto</span> (palaan).</p>
  <div class="muista">
    <p><b>Muista:</b> <span class="pt">vou</span> + perusmuoto kertoo, mitä aiot tehdä: <span class="pt">Vou sair.</span> = Lähden nyt, aion lähteä.</p>
  </div>
  <ul class="esim">
    <li class="s" data-fi="Minä menen töihin.">Eu vou para o trabalho.</li>
    <li class="s" data-fi="Metro menee Otaniemeen.">O metrô vai para Otaniemi.</li>
    <li class="s" data-fi="Me menemme kotiin.">A gente vai para casa.</li>
    <li class="s" data-fi="He menevät kotiin.">Eles vão para casa.</li>
    <li class="s" data-fi="Hei hei! Menen kotiin.">Tchau! Vou pra casa.</li>
    <li class="s" data-fi="Lähden nyt. Palaan huomenna.">Vou sair. Volto amanhã.</li>
    <li class="s" data-fi="Jay jää pois metrosta Otaniemessä.">O Jay sai do metrô em Otaniemi.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t02-2" data-alt="Piirros: Maia ja Jay istuvat metrossa. Maia osoittaa ikkunan yllä olevaa linjakarttaa, jossa yksi asema on merkitty keltaisella."></figure>
  <p>Kun pyydät tilaa (ohi, ulos, ovesta), sano <span class="pt">com licença</span>. <span class="pt">Desculpa</span> (jakso 1) on anteeksipyyntö, kun teit virheen tai törmäsit. Aamumetro on täynnä, ja Ruoholahdessa mies haluaa ulos:</p>
  <p class="s" data-h="passageiro" data-fi="Anteeksi! Anteeksi, jään tästä pois!">Com licença! Com licença, eu vou sair!</p>
  <p class="s" data-h="passageira" data-fi="Ai, anteeksi! (Nainen seisoi oven edessä.)">Ah, desculpa!</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Eu vou pra casa.|Vou pra casa.|Eu vou para casa.|Vou para casa."><p class="fi">Menen kotiin.</p><p class="s" data-fi="Menen kotiin.">Eu vou pra casa.</p></div>
    <div class="kaanna" data-oikea="A gente vai pro trabalho.|A gente vai para o trabalho.|Nós vamos pro trabalho.|Nós vamos para o trabalho.|Vamos pro trabalho.|Vamos para o trabalho.|Vamos ao trabalho.|A gente vai ao trabalho.|Nós vamos ao trabalho."><p class="fi">Me menemme töihin.</p><p class="s" data-fi="Me menemme töihin.">A gente vai pro trabalho.</p></div>
    <div class="kaanna" data-kehys="tiukka" data-oikea="Com licença, eu vou sair!|Com licença, vou sair!|Com licença! Com licença, eu vou sair!|Com licença! Com licença, vou sair!"><p class="fi">Anteeksi, jään pois! (Olet metrossa ja pyydät tilaa.)</p><p class="s" data-fi="Anteeksi, jään pois!">Com licença, eu vou sair!</p></div>
    <div class="kaanna" data-oikea="O Jay sai de casa de manhã.|De manhã, o Jay sai de casa.|O Jay sai de manhã de casa.|Ele sai de casa de manhã.|De manhã, ele sai de casa."><p class="fi">Jay lähtee kotoa aamulla.</p><p class="s" data-fi="Jay lähtee kotoa aamulla.">O Jay sai de casa de manhã.</p></div>
  </div>
</section>

<!-- O5 Missä, minne, mistä: em, para / a, de ja onde, aonde, de onde → T5 -->
<section class="osio" data-paikka="otaniemi-aalto">
  <h2>Missä, minne, mistä: em, para, a, de</h2>
  <p>Prepositio tekee saman kuin suomen sijapääte. Kysymys ja vastaus kulkevat pareittain: <span class="pt">onde?</span> (missä?) – <span class="pt">em</span> (-ssa, -lla); <span class="pt">aonde?</span> (minne?) – <span class="pt">pra</span> tai <span class="pt">a</span> (-lle, -hin); <span class="pt">de onde?</span> (mistä?) – <span class="pt">de</span> (-sta, -lta).</p>
  <p>Pikkusana <span class="pt">o</span> tai <span class="pt">a</span> (kuten <span class="pt">o Jay</span>, <span class="pt">a Maia</span>) sulautuu sanoihin <span class="pt">em</span> ja <span class="pt">de</span>: <span class="pt">no trabalho</span> (töissä), <span class="pt">na estação</span> (asemalla), <span class="pt">do trabalho</span> (töistä). Opettele ne kokonaisina. Kaupungin nimen ja sanan <span class="pt">casa</span> edessä pikkusanaa ei ole: <span class="pt">em Espoo</span>, <span class="pt">em casa</span>.</p>
  <table class="taivutus">
    <tr><td>em + o = no</td><td>no metrô</td></tr>
    <tr><td>em + a = na</td><td>na estação</td></tr>
    <tr><td>de + o = do</td><td>do trabalho</td></tr>
  </table>
  <p>Kaksi kiinteää ilmausta opitaan sellaisinaan: <span class="pt">ao lado de</span> = vieressä ja <span class="pt">à noite</span> = illalla (sama kuin <span class="pt">de noite</span>).</p>
  <ul class="esim">
    <li class="s" data-fi="Missä olet? – Olen töissä.">Onde você está? – Estou no trabalho.</li>
    <li class="s" data-fi="Minne menet? – Menen kotiin.">Aonde você vai? – Vou pra casa.</li>
    <li class="s" data-fi="Mistä olet kotoisin? – Belo Horizontesta.">Você é de onde? – Sou de Belo Horizonte.</li>
    <li class="s" data-fi="Maia on asemalla.">A Maia está na estação.</li>
    <li class="s" data-fi="Hän palaa töistä.">Ele volta do trabalho.</li>
    <li class="s" data-fi="Ateljee on kodin vieressä.">O ateliê fica ao lado de casa.</li>
    <li class="s" data-fi="Illalla olemme kotona. (à noite = de noite)">À noite, a gente tá em casa.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Missä, minne vai mistä?</h3>
    <p class="ohje">Kirjoita sana tai ilmaus sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="aonde, onde fica, no, na, do, à">
      <p>Minne? <span class="aukko" data-oikea="Aonde|Onde|Pra onde|Para onde"></span> <span class="pt">você vai? – Pro trabalho.</span></p>
      <p>Missä on? <span class="aukko" data-oikea="Onde fica|Onde é|Onde está|Onde tá"></span> <span class="pt">o RRC? – Em Espoo.</span></p>
      <p><span class="pt">A Maia está</span> <span class="aukko" data-oikea="no"></span> <span class="pt">ateliê.</span></p>
      <p><span class="pt">O Jay volta</span> <span class="aukko" data-oikea="do"></span> <span class="pt">bar de noite.</span></p>
      <p><span class="aukko" data-oikea="À|De"></span> <span class="pt">noite, o Jay tá no sofá.</span></p>
    </div>
  </div>
</section>

<!-- O6 Viikonpäivät, tänään ja huomenna, hyvästely → T6 -->
<section class="osio" data-paikka="kallio-hameentie-ilta">
  <h2>Viikonpäivät, tänään ja huomenna, hyvästely</h2>
  <p>Brasiliassa viikko alkaa sunnuntaista, ja arkipäivät on numeroitu. Maanantai on ”toinen päivä”, <span class="pt">segunda-feira</span>, ja sitten tulevat <span class="pt">terça-feira</span>, <span class="pt">quarta-feira</span>, <span class="pt">quinta-feira</span> ja <span class="pt">sexta-feira</span>. Puheessa <span class="pt">-feira</span> jää yleensä pois: <span class="pt">segunda</span>, <span class="pt">terça</span>. Lauantai on <span class="pt">sábado</span> ja sunnuntai <span class="pt">domingo</span>. Päivät kirjoitetaan pienellä. ”Maanantaina” on <span class="pt">na segunda</span>, ”lauantaina” <span class="pt">no sábado</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="maanantai">segunda-feira</li>
    <li class="s" data-fi="tiistai">terça-feira</li>
    <li class="s" data-fi="keskiviikko">quarta-feira</li>
    <li class="s" data-fi="torstai">quinta-feira</li>
    <li class="s" data-fi="perjantai">sexta-feira</li>
    <li class="s" data-fi="lauantai">sábado</li>
    <li class="s" data-fi="sunnuntai">domingo</li>
  </ul>
  <p><span class="pt">Hoje</span> on ”tänään”, <span class="pt">amanhã</span> ”huomenna” ja <span class="pt">de manhã</span> ”aamulla”. Hyvästellessä sanotaan <span class="pt">até</span> (nähdään) ja aika: <span class="pt">Até amanhã!</span></p>
  <div class="huomio">
    <p><b>Espanjan ansa:</b> espanjan <span class="es-sana" lang="es">mañana</span> on sekä aamu että huomenna. Portugaliksi <span class="pt">manhã</span> on aamu ja <span class="pt">amanhã</span> huomenna. Siksi Jay ei voi sanoa <span class="pt">até manhã</span>, vaan <span class="pt">até amanhã</span>.</p>
  </div>
  <ul class="esim">
    <li class="s" data-fi="Mikä päivä on tänään?">Que dia é hoje?</li>
    <li class="s" data-sanakuva="tanaan" data-fi="Tänään on maanantai.">Hoje é segunda.</li>
    <li class="s" data-sanakuva="huomenna" data-fi="Huomenna on tiistai.">Amanhã é terça.</li>
    <li class="s" data-fi="Keskiviikkona Jay lähtee töistä ja menee saunaan.">Na quarta, o Jay sai do trabalho e vai pra sauna.</li>
    <li class="s" data-sanakuva="lauantai" data-fi="Lauantaina menemme kauppahalliin.">No sábado, a gente vai pro mercado.</li>
    <li class="s" data-sanakuva="sohva" data-fi="Sunnuntaina Jay on sohvalla.">No domingo, o Jay tá no sofá.</li>
    <li class="s" data-sanakuva="aamu" data-fi="Huomenna aamulla menen töihin.">Amanhã de manhã eu vou pro trabalho.</li>
    <li class="s" data-fi="Nähdään pian!">Até logo!</li>
    <li class="s" data-fi="Nähdään huomenna!">Até amanhã!</li>
    <li class="s" data-fi="Nähdään maanantaina!">Até segunda!</li>
  </ul>
  <p><b>Que tai qual?</b> Päivää kysytään <span class="pt">Que dia é hoje?</span> (Mikä päivä tänään on?). Dialogissa Maia kysyy <span class="pt">Qual é o melhor dia?</span> (Mikä on paras päivä?): <span class="pt">qual</span> tulee usein ennen sanaa <span class="pt">é</span>.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Mikä päivä huomenna on?</h3>
    <p class="ohje">Kirjoita puuttuva sana. Sanapankkia ei ole.</p>
    <div class="aukot">
      <p><span class="pt">Hoje é quarta. Amanhã é</span> <span class="aukko" data-oikea="quinta|quinta-feira"></span>.</p>
      <p><span class="pt">Hoje é terça. Amanhã é</span> <span class="aukko" data-oikea="quarta|quarta-feira"></span>.</p>
      <p><span class="pt">Hoje é domingo. Amanhã é</span> <span class="aukko" data-oikea="segunda|segunda-feira"></span>.</p>
      <p>Torstai-ilta, nähdään huomenna: <span class="pt">Tchau! Até</span> <span class="aukko" data-oikea="amanhã"></span>!</p>
    </div>
  </div>
</section>

<!-- O7 Ääntäminen: vokaalit → T7 -->
<section class="osio">
  <h2>Ääntäminen: vokaalit</h2>
  <p>Portugalissa e ja o voivat olla suljettuja tai avoimia. Terävä aksentti (é, ó) merkitsee avointa vokaalia, sirkumfleksi (ê, ô) suljettua. Vokaalit a, i ja u ovat melkein kuin suomessa.</p>

  <div class="saanto">
    <h3>1. Suljettu ja avoin e</h3>
    <p>Suljettu e on kuin suomen e. Avoin e on lähellä suomen ä:tä.</p>
    <ul class="esim">
      <li class="s">você</li>
      <li class="s">ele</li>
      <li class="s">mesa</li>
      <li class="s">café</li>
      <li class="s">ela</li>
      <li class="s">pé</li>
    </ul>
  </div>

  <div class="saanto">
    <h3>2. Suljettu ja avoin o</h3>
    <p>Muistisääntö: <span class="pt">avô</span> (isoisä) on suljettu o, <span class="pt">avó</span> (isoäiti) avoin o.</p>
    <ul class="esim">
      <li class="s">avô</li>
      <li class="s">como</li>
      <li class="s">todo</li>
      <li class="s">avó</li>
      <li class="s">só</li>
      <li class="s">sol</li>
    </ul>
  </div>

  <div class="huomio">
    <p><b>Suomalaisen sudenkuoppa:</b> portugalissa vokaalin pituutta ei merkitä, mutta painollinen tavu on hieman pidempi kuin muut. Älä tuplaa vokaaleja: <span class="pt">sábado</span> ei ole ”saabadoo”.</p>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>7. Sanelu</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Você está em casa?"></div>
    <div class="sanelu" data-puhu="Até sexta!"></div>
    <div class="sanelu" data-puhu="Hoje é sábado."></div>
  </div>
</section>

<!-- O8 Oikea asiakirja: Jayn viikko → T8 -->
<section class="osio" data-paikka="sornainen-metroasema">
  <h2>Lue Jayn viikko</h2>
  <p>Maia piirsi Jayn viikon. Napauta sanaa, niin näet sen merkityksen.</p>
  <div class="dokumentti kalenteri" lang="pt-BR">
    <div class="kal-yla"><b><span class="pt">A semana do Jay</span></b><small><span class="pt">desenho da Maia</span></small></div>
    <div class="kal-paivat">
      <div class="kal-paiva"><b><span class="pt">segunda</span></b><span class="kal-kuva" aria-hidden="true">🏢</span><small><span class="pt">trabalho (RRC, Otaniemi)</span></small></div>
      <div class="kal-paiva"><b><span class="pt">terça</span></b><span class="kal-kuva" aria-hidden="true">🪨</span><small><span class="pt">trabalho</span></small></div>
      <div class="kal-paiva"><b><span class="pt">quarta</span></b><span class="kal-kuva" aria-hidden="true">♨️</span><small><span class="pt">trabalho, sauna</span></small></div>
      <div class="kal-paiva"><b><span class="pt">quinta</span></b><span class="kal-kuva" aria-hidden="true">🏠</span><small><span class="pt">casa (a Maia: ateliê)</span></small></div>
      <div class="kal-paiva"><b><span class="pt">sexta</span></b><span class="kal-kuva" aria-hidden="true">🍺</span><small><span class="pt">bar, Kallio</span></small></div>
      <div class="kal-paiva"><b><span class="pt">sábado</span></b><span class="kal-kuva" aria-hidden="true">🛒</span><small><span class="pt">mercado de Hakaniemi</span></small></div>
      <div class="kal-paiva kal-paras"><b><span class="pt">domingo</span></b><span class="kal-kuva" aria-hidden="true">🛋️</span><small><span class="pt">sofá!</span></small></div>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Vastaa kalenterin perusteella</h3>
    <p class="ohje">Katso kalenteria ja kirjoita puuttuva sana.</p>
    <div class="aukot">
      <p><span class="pt">Na quarta de noite, o Jay vai</span> <span class="aukko" data-oikea="pra|para a|à"></span> <span class="pt">sauna.</span></p>
      <p><span class="pt">Que dia o Jay vai pro bar? – Na</span> <span class="aukko" data-oikea="sexta|sexta-feira"></span>.</p>
      <p><span class="pt">Que dia a Maia vai pro ateliê? – Na</span> <span class="aukko" data-oikea="quinta|quinta-feira"></span>.</p>
      <p><span class="pt">No sábado, o Jay e a Maia vão</span> <span class="aukko" data-oikea="pro|para o|ao"></span> <span class="pt">mercado.</span></p>
      <p><span class="pt">O melhor dia do Jay é o</span> <span class="aukko" data-oikea="domingo"></span>.</p>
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
      <summary lang="pt-BR"><span class="pt">Tudo bem?</span></summary>
      <p class="s" data-fi="Hyvää, kiitos. Entä sinulle?">Tô bem, obrigado. E você?</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Aonde você vai amanhã?</span></summary>
      <p class="s" data-fi="Huomenna menen töihin.">Amanhã eu vou pro trabalho.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Onde cê tá?</span></summary>
      <p class="s" data-fi="Olen kotona.">Tô em casa.</p>
    </details>
  </div>
</section>

<section class="osio" data-ei-sivulle data-paikka="kallio-hameentie-ilta">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l02">
      <li>Osaan kertoa kuulumiseni.</li>
      <li>Osaan sanoa, missä olen ja minne menen.</li>
      <li>Osaan kysyä, missä jokin on, ja pyytää tilaa metrossa.</li>
      <li>Osaan viikonpäivät ja osaan hyvästellä.</li>
    </ul>
  </div>

  <div class="kotitehtava" data-id="l02">
    <h3>Kotitehtävä</h3>
    <p>Kirjoita kalenteriin oman viikkosi päivistä ainakin viisi lausetta: missä olet ja minne menet. Kalenteri tallentuu tähän selaimeen. Sano lauseet sitten ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l02-viikko" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">Semana</span></b><small lang="fi">kirjoita ainakin viiteen päivään yksi lause</small></div>
      <div class="kal-rivit">
        <label><span class="pt">segunda</span> <input name="segunda" placeholder="Na segunda eu vou pro…"></label>
        <label><span class="pt">terça</span> <input name="terca" placeholder="Na terça eu tô…"></label>
        <label><span class="pt">quarta</span> <input name="quarta"></label>
        <label><span class="pt">quinta</span> <input name="quinta"></label>
        <label><span class="pt">sexta</span> <input name="sexta"></label>
        <label><span class="pt">sábado</span> <input name="sabado"></label>
        <label><span class="pt">domingo</span> <input name="domingo"></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Maanantaina menen töihin.">Na segunda eu vou pro trabalho.</p>
      <p class="s" data-fi="Tiistaina olen väsynyt.">Na terça eu tô cansado.</p>
      <p class="s" data-fi="Keskiviikkona menen saunaan.">Na quarta eu vou pra sauna.</p>
      <p class="s" data-fi="Sunnuntaina olen sohvalla.">No domingo eu tô no sofá.</p>
    </details>
  </div>
</section>
`,

  /* Treino (#l02-treino, G7): 30 kohdetta jakson sanoista (estar 4, ser tai estar 4, ir 4, käännös 4, paikkasanat 4,
     kuulumiset 4, sanelu 3, aika ja hyvästely 3), kertaus 10 (jakso 1: 4 + 3, jakso 0: 3) = 40. Kaikki
     kirjoitetaan. Lopussa luettavaksi kaksi vokaalisääntöä (a, i, u; painottomat vokaalit), vertailu espanjaan ja kulttuurinurkkaus (ylivuoto, G6). */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 0 ja 1 sanoja, ja luettavana on kaksi vokaalisääntöä, vertailu espanjaan ja kulttuurinurkkaus.</p>

<section class="osio">
  <h2>Jakso 2: estar, ir ja paikat</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Verbi estar</h3>
    <p class="ohje">Kirjoita verbin <span class="pt">estar</span> oikea muoto. Puheen lyhyt muoto käy myös. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="estou, está, estamos, estão, é">
      <p><span class="pt">Hoje eu</span> <span class="aukko" data-oikea="estou|tô"></span> <span class="pt">mal.</span></p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="está|tá"></span> <span class="pt">no ateliê.</span></p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="estamos|tamo"></span> <span class="pt">no bar, em Kallio.</span></p>
      <p><span class="pt">A Marta e o Walker</span> <span class="aukko" data-oikea="estão"></span> <span class="pt">em Belo Horizonte.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Ser tai estar?</h3>
    <p class="ohje"><span class="pt">Ser</span> kertoo, kuka tai mikä joku on ja mistä hän on kotoisin. <span class="pt">Estar</span> kertoo, missä joku on tai millainen hän on juuri nyt. Kirjoita oikea muoto.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="sou"></span> <span class="pt">finlandês.</span></p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="estou|tô"></span> <span class="pt">em Helsinque.</span></p>
      <p><span class="pt">O Jay</span> <span class="aukko" data-oikea="está|tá"></span> <span class="pt">cansado hoje.</span></p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="é"></span> <span class="pt">de Belo Horizonte.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Verbi ir</h3>
    <p class="ohje">Kirjoita verbin <span class="pt">ir</span> oikea muoto. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="vou, vai, vamos, vão, sou">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="vou"></span> <span class="pt">pra casa.</span></p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="vai"></span> <span class="pt">pro ateliê.</span></p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="vamos"></span> <span class="pt">pro trabalho.</span></p>
      <p><span class="pt">Eles</span> <span class="aukko" data-oikea="vão"></span> <span class="pt">pra sauna.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="A Maia volta do trabalho de noite.|De noite, a Maia volta do trabalho.|A Maia volta do trabalho à noite.|À noite, a Maia volta do trabalho.|A Maia volta de noite do trabalho.|A Maia volta à noite do trabalho."><p class="fi">Maia palaa töistä illalla.</p><p class="s" data-fi="Maia palaa töistä illalla.">A Maia volta do trabalho de noite.</p></div>
    <div class="kaanna" data-oikea="Volto amanhã.|Eu volto amanhã.|Amanhã eu volto.|Amanhã volto."><p class="fi">Palaan huomenna.</p><p class="s" data-fi="Palaan huomenna.">Volto amanhã.</p></div>
    <div class="kaanna" data-kehys="tiukka" data-oikea="Com licença!|Com licença, por favor!|Por favor, com licença!|Com licença, eu vou sair!|Com licença, vou sair!|Com licença! Com licença, eu vou sair!"><p class="fi">Anteeksi! (pyydät tilaa ovella)</p><p class="s" data-fi="Anteeksi!">Com licença!</p></div>
    <div class="kaanna" data-oikea="Onde fica Otaniemi?|Otaniemi fica onde?|Onde é Otaniemi?|Onde está Otaniemi?|Onde tá Otaniemi?|Otaniemi é onde?|Otaniemi está onde?|Otaniemi tá onde?"><p class="fi">Missä Otaniemi on?</p><p class="s" data-fi="Missä Otaniemi on?">Onde fica Otaniemi?</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Missä ja minne?</h3>
    <p class="ohje">Kirjoita sana tai ilmaus sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="em, na, ao lado de, pra, aonde">
      <p><span class="pt">Eu estou</span> <span class="aukko" data-oikea="em"></span> <span class="pt">Helsinque.</span></p>
      <p><span class="pt">A Maia está</span> <span class="aukko" data-oikea="na"></span> <span class="pt">estação.</span></p>
      <p><span class="pt">Espoo fica</span> <span class="aukko" data-oikea="ao lado de"></span> <span class="pt">Helsinque.</span></p>
      <p><span class="pt">Eu vou</span> <span class="aukko" data-oikea="pra|para"></span> <span class="pt">casa.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Kuulumiset</h3>
    <p class="ohje">Kirjoita sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="bem, bão, mal, cansado, cansada">
      <p>Et ymmärtänyt kunnolla: <span class="pt">Desculpa, não entendi</span> <span class="aukko" data-oikea="bem"></span><span class="pt">. Pode repetir?</span></p>
      <p>Minasin tapaan, ”selvä!”: – <span class="pt">Vamos?</span> – <span class="pt">Tá</span> <span class="aukko" data-oikea="bão"></span>!</p>
      <p>Sinulla on huono olo, ja Maia kysyy: – <span class="pt">Como você está?</span> – <span class="pt">Tô</span> <span class="aukko" data-oikea="mal"></span><span class="pt">, Maia.</span></p>
      <p>Jay on väsynyt: <span class="pt">O Jay tá</span> <span class="aukko" data-oikea="cansado"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>7. Kuuntele ja kirjoita</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita, mitä kuulit.</p>
    <div class="sanelu" data-puhu="terça-feira"></div>
    <div class="sanelu" data-puhu="domingo"></div>
    <div class="sanelu" data-puhu="Onde fica Otaniemi?"></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>8. Tänään, aamulla, nähdään</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus.</p>
    <div class="aukot">
      <p>Tänään: <span class="aukko" data-oikea="Hoje"></span> <span class="pt">é sábado.</span></p>
      <p>Aamulla: <span class="pt">Amanhã</span> <span class="aukko" data-oikea="de manhã"></span> <span class="pt">a gente vai pro trabalho.</span></p>
      <p>Perjantaina hyvästellessä: <span class="pt">Tchau!</span> <span class="aukko" data-oikea="Até"></span> <span class="pt">segunda!</span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 0 ja 1</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>9. Esittäytyminen</h3>
    <p class="ohje">Kirjoita sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="sou, prazer, onde, chama, nome">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="sou"></span> <span class="pt">da Finlândia.</span></p>
      <p><span class="pt">Muito</span> <span class="aukko" data-oikea="prazer"></span>!</p>
      <p><span class="pt">De</span> <span class="aukko" data-oikea="onde"></span> <span class="pt">você é?</span></p>
      <p><span class="pt">Como você se</span> <span class="aukko" data-oikea="chama"></span>?</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>10. Kun et ymmärrä, ja kohtelias puhuttelu</h3>
    <p class="ohje">Kirjoita sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="entendi, devagar, senhor, dona">
      <p><span class="pt">Não</span> <span class="aukko" data-oikea="entendi"></span><span class="pt">. Pode repetir?</span></p>
      <p><span class="pt">Mais</span> <span class="aukko" data-oikea="devagar"></span><span class="pt">, por favor.</span></p>
      <p>Kohteliaasti Walkerille: <span class="pt">O</span> <span class="aukko" data-oikea="senhor" data-kehys="tiukka"></span> <span class="pt">é de Belo Horizonte?</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>11. Tervehdi ja kiitä</h3>
    <p class="ohje">Kirjoita sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="noite, obrigada, obrigado, bom, boa">
      <p>Kello 20: <span class="pt">Boa</span> <span class="aukko" data-oikea="noite"></span>!</p>
      <p>Maia kiittää: <span class="aukko" data-oikea="Obrigada"></span>!</p>
      <p>Kello 9: <span class="aukko" data-oikea="Bom"></span> <span class="pt">dia!</span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Ääntäminen: vokaalit</h2>
  <div class="saanto">
    <h3>a, i ja u ovat melkein kuin suomessa</h3>
    <p>Painollinen a on kuin suomen a, ja i ja u ovat kuin suomen i ja u. Vältä ö- ja y-äänteitä, joita portugalissa ei ole.</p>
    <ul class="esim">
      <li class="s">casa</li>
      <li class="s">aqui</li>
      <li class="s">lua</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>Painottomat vokaalit ovat heikkoja</h3>
    <p>Sanan lopussa painoton a on lyhyt ja heikko, o kuulostaa u:lta ja e i:ltä. Lausu loppu lyhyesti, mutta älä jätä sitä pois.</p>
    <ul class="esim">
      <li class="s">sábado</li>
      <li class="s">domingo</li>
      <li class="s">cansada</li>
      <li class="s">semana</li>
    </ul>
  </div>
</section>

<section class="osio">
  <h2>Vertailu espanjaan</h2>
  <p><b>Estar:</b> espanjan <span class="es-sana" lang="es">estoy, está, estamos, están</span> ovat lähes samat. Portugalin <span class="pt">estou</span> päättyy -ou (es-TOU), ja monikko on nasaalinen <span class="pt">estão</span>, ei <span class="es-sana" lang="es">están</span>.</p>
  <p><b>Ir:</b> espanjan <span class="es-sana" lang="es">voy, va, vamos, van</span> ja portugalin <span class="pt">vou, vai, vamos, vão</span> ovat samaa sukua, ja <span class="pt">vamos</span> on sama sana. Espanjan <span class="es-sana" lang="es">adónde</span> on <span class="pt">aonde</span>.</p>
  <p><b>Viikonpäivät:</b> <span class="pt">sábado</span> ja <span class="pt">domingo</span> ovat samat, muut eri: <span class="es-sana" lang="es">lunes</span> on <span class="pt">segunda</span>, <span class="es-sana" lang="es">martes</span> <span class="pt">terça</span>, <span class="es-sana" lang="es">miércoles</span> <span class="pt">quarta</span>, <span class="es-sana" lang="es">jueves</span> <span class="pt">quinta</span> ja <span class="es-sana" lang="es">viernes</span> <span class="pt">sexta</span>.</p>
</section>

<!-- O10 Kulttuuri (ylivuoto G6, kuten l01: oppitunnilta Treinon loppuun luettavaksi) -->
<aside class="kulttuuri" data-paikka="otaniemi-aalto">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Sörnäinen ja Otaniemi</h3>
  <figure class="kuva" data-kuva="otaniemi-aalto"></figure>
  <p>Jay ja Maia asuvat Sörnäisissä, aivan Kallion ja Hakaniemen vieressä. Alue oli pitkään satama- ja teollisuusaluetta. Helsingin metro avattiin vuonna 1982, ja sitä sanotaan maailman pohjoisimmaksi metroksi. Länsimetro jatkaa Espooseen vuodesta 2017, joten Sörnäisistä pääsee suoraan Otaniemeen. Otaniemen asema on nimeltään Aalto-yliopisto.</p>
  <p>Otaniemessä on Aalto-yliopiston pääkampus. Arkkitehti Alvar Aalto suunnitteli kampuksen asemakaavan ja monta sen rakennuksista. Tarinassa siellä on myös Kivien tutkimuskeskus, jossa Jay ja Maia työskentelevät.</p>
</aside>
`
});
