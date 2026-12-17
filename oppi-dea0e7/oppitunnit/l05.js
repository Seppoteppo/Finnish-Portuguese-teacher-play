/* Jakso 5: Jay esittelee perheensä. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l05 ja ”Tottakain arvio l02–l05 ja pääistunnon päätökset”;
   sanat docs/UUDISTUS_TREMBAO_SANAT.md, l05): opetuslohkot O1–O10, kunkin perässä tehtävä T1–T9 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogin 21 äänitettyä repliikkiä ennallaan; kaksi uutta repliikkiä (Walker, Jay, XTTS)
   Jayn repliikin ”É, sim. Ele sempre está no carro.” jälkeen. Kulttuuriosio Treinon loppuun (ylivuotojärjestys 1). */
Kurssi.lisaa({
  id: 'l05',
  lyhyt: '5',
  jakso: 'Jakso 5',
  otsikko: 'Perhe ja omistaminen: ter ja omistussanat',
  lahde: 'Aihe: perhe, suku ja puoliso · Kielioppi: ter, omistussanat, este / esse · Ääntäminen: kysymyksen intonaatio',
  aiheet: ['ihmiset', 'tunteet', 'numerot', 'ominaisuus'],
  uudistettu: true,
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, esittelee perheensä' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, Jayn tyttöystävä' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti, eläkkeellä oleva sosiaalityöntekijä' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä, eläkkeellä oleva professori' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli' },
    purjo: { nimi: 'Purjo', tyyppi: 'nainen', vaihto: 4, kuvaus: 'Jayn äiti, ei osaa portugalia, mutta on opetellut muutaman sanan' },
    kouvonen: { nimi: 'Kouvonen', tyyppi: 'mies', vaihto: 6, kuvaus: 'Jayn veli, ajaa autoa, ei osaa portugalia' }
  },

  /* Jäädytetyt 25 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l05). Avain = rivin pääsana; rivin muut muodot (minha, meus,
     minhas, sua, dela, nossa, esta, essa, filha, filhos, irmã, irmãos, avó, vô, vó, tia, prima, namorada, casada, amiga)
     ovat sanat-kentässä omina merkintöinään. ter lasketaan l03:ssa; sen taivutus on tässä kielioppia. */
  sanasto: [
    'quantos anos você tem', 'meu', 'seu', 'dele', 'nosso', 'este', 'esse', 'família', 'filho', 'irmão',
    'avô', 'tio', 'primo', 'marido', 'mulher', 'namorado', 'casado', 'amigo', 'sinto muito', 'agora',
    'celular', 'trem', 'sô', 'carro', 'valeu'
  ],

  sanat: {
    // jakson uudet sanat (rivin muut muodot alempana)
    'família': { fi: 'perhe', aa: 'fa-MI-lja', ipa: '[faˈmiʎɐ]', sl: 'substantiivi, feminiini', huom: 'a família da Maia = Maian perhe; espanjaksi familia' },
    'esse': { fi: 'tuo; (puheessa myös) tämä', aa: 'E-si', ipa: '[ˈesi]', sl: 'osoittava pronomini', huom: 'feminiini {essa}; Belo Horizonten puheessa korvaa usein sanan {este}' },
    'amigo': { fi: 'ystävä (mies)', aa: 'a-MI-gu', ipa: '[aˈmiɡu]', sl: 'substantiivi, maskuliini', huom: 'nainen {amiga}; sama sana kuin espanjassa' },
    'casado': { fi: 'naimisissa (mies)', aa: 'ka-ZA-du', ipa: '[kaˈzadu]', sl: 'adjektiivi, maskuliini', huom: 'naiselle {casada}; Você é casado? = Oletko naimisissa?' },
    'casada': { fi: 'naimisissa (nainen)', aa: 'ka-ZA-da', ipa: '[kaˈzadɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {casado}' },
    'casado com': { fi: 'naimisissa jonkun kanssa', aa: 'ka-ZA-du kõ', ipa: '[kaˈzadu kõ]', sl: 'ilmaus', huom: '{casado} + {com}' },
    'trem': { fi: 'juttu, kapine (mikä tahansa esine)', aa: 'TRẼI', ipa: '[tɾẽj]', sl: 'substantiivi, maskuliini, puhekieli', huom: 'Minas: Minasin tunnetuin sana, puhekieltä; auttaa, kun et tiedä esineen nimeä. Huom: muualla Brasiliassa myös ”juna”.' },
    'sô': { fi: 'kuule, hei (puhuttelu)', aa: 'SO', ipa: '[so]', sl: 'puhuttelusana, puhekieli', huom: 'Minas: puhuttelu, yleensä miehelle; tuttavallinen. Uai, sô! = No kuule!' },
    'valeu': { fi: 'kiitti! (rento kiitos)', aa: 'va-LEU', ipa: '[vaˈlew]', sl: 'kohteliaisuus, puhekieli', huom: 'kaverille, kuljettajalle, tarjoilijalle; neutraali kiitos on {obrigado} tai {obrigada}' },
    'vô': { fi: 'ukki, vaari (puhekieli, = {avô})', aa: 'VO', ipa: '[vo]', sl: 'substantiivi, maskuliini, puhekieli', huom: 'suljettu o; mummi on {vó}' },
    'vó': { fi: 'mummi (puhekieli, = {avó})', aa: 'VO', ipa: '[vɔ]', sl: 'substantiivi, feminiini, puhekieli', huom: 'avoin o; ukki on {vô}' },
    'tios': { fi: 'sedät, enot; setä ja täti', aa: 'TSI-us', ipa: '[ˈtʃius]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {tio}' },
    'tias': { fi: 'tädit', aa: 'TSI-as', ipa: '[ˈtʃiɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {tia}' },
    'primos': { fi: 'serkut (miehet tai sekaryhmä)', aa: 'PRI-mus', ipa: '[ˈpɾimus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {primo}' },
    'primas': { fi: 'serkut (naiset)', aa: 'PRI-mas', ipa: '[ˈpɾimɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {prima}' },
    'agora não': { fi: 'ei nyt', aa: 'a-GO-ra NÃU', ipa: '[aˈɡɔɾɐ nɐ̃w]', sl: 'ilmaus', huom: '{agora} = nyt + {não} = ei' },
    'tô no carro': { fi: 'olen autossa (puhekieli)', aa: 'TO nu KA-hu', ipa: '[to nu ˈkahu]', sl: 'ilmaus, puhekieli', huom: 'tô = {estou} puhekielessä; {no} {carro} = autossa' },
    'que trem é esse': { fi: 'mikä kapine tuo on?', aa: 'KI TRẼI E E-si', ipa: '[ki tɾẽj ɛ ˈesi]', sl: 'kysymys, puhekieli', huom: 'Minas: {que} = mikä, {trem} = kapine, {esse} = tuo' },
    'a mulher dele': { fi: 'hänen vaimonsa', aa: 'a mu-LJEH DE-li', ipa: '[a muˈʎɛh ˈdeli]', sl: 'ilmaus', huom: '{mulher} = vaimo + {dele} = hänen' },

    'mulher': { fi: 'vaimo; nainen', aa: 'mu-LJEH', ipa: '[muˈʎɛh]', sl: 'substantiivi, feminiini', huom: 'a minha mulher = vaimoni; muodollisempi sana on {esposa}' },
    // dialogi
    'videochamada': { fi: 'videopuhelu', aa: 'vi-di-o-sha-MA-da', ipa: '[vidʒioʃaˈmadɐ]', sl: 'substantiivi, feminiini' },
    'videochamada de natal': { fi: 'joulun videopuhelu', aa: 'vi-di-o-sha-MA-da di na-TAU', ipa: '[vidʒioʃaˈmadɐ dʒi naˈtaw]', sl: 'ilmaus' },
    'mostra': { fi: 'näyttää, esittelee', aa: 'MOS-tra', ipa: '[ˈmɔstɾɐ]', sl: 'verbi', huom: 'perusmuoto {mostrar}' },
    'mostrar': { fi: 'näyttää', aa: 'mos-TRAH', ipa: '[mosˈtɾah]', sl: 'verbi, perusmuoto' },
    'dele': { fi: 'hänen (miehen); sen (esineen)', aa: 'DE-li', ipa: '[ˈdeli]', sl: 'omistuspronomini', huom: '{de} + {ele}; tulee omistetun sanan jälkeen: o carro dele; naisen {dela}' },
    'dela': { fi: 'hänen (naisen); sen (feminiinisanan)', aa: 'DE-la', ipa: '[ˈdɛlɐ]', sl: 'omistuspronomini', huom: '{de} + {ela}; tulee omistetun sanan jälkeen: a família dela; miehen {dele}' },
    'deles': { fi: 'heidän (miesten tai sekaryhmän)', aa: 'DE-lis', ipa: '[ˈdelis]', sl: 'omistuspronomini', huom: '{de} + {eles}' },
    'delas': { fi: 'heidän (naisten)', aa: 'DE-las', ipa: '[ˈdɛlɐs]', sl: 'omistuspronomini', huom: '{de} + {elas}' },
    'a família dele': { fi: 'hänen perheensä', aa: 'a fa-MI-lja DE-li', ipa: '[a faˈmiʎɐ ˈdeli]', sl: 'ilmaus' },
    'esta': { fi: 'tämä (feminiini)', aa: 'ES-ta', ipa: '[ˈɛstɐ]', sl: 'osoittava pronomini', huom: 'perusmuoto {este}; avoin e' },
    'estes': { fi: 'nämä (maskuliini)', aa: 'ES-tsis', ipa: '[ˈestʃis]', sl: 'osoittava pronomini', huom: 'yksikkö {este}' },
    'estas': { fi: 'nämä (feminiini)', aa: 'ES-tas', ipa: '[ˈɛstɐs]', sl: 'osoittava pronomini', huom: 'yksikkö {esta}' },
    'essa': { fi: 'tuo (feminiini)', aa: 'E-sa', ipa: '[ˈɛsɐ]', sl: 'osoittava pronomini', huom: 'perusmuoto {esse}' },
    'esses': { fi: 'nuo (maskuliini)', aa: 'E-sis', ipa: '[ˈesis]', sl: 'osoittava pronomini', huom: 'yksikkö {esse}' },
    'essas': { fi: 'nuo (feminiini)', aa: 'E-sas', ipa: '[ˈɛsɐs]', sl: 'osoittava pronomini', huom: 'yksikkö {essa}' },
    'isto': { fi: 'tämä (neutri, asia)', aa: 'IS-tu', ipa: '[ˈistu]', sl: 'osoittava pronomini', huom: 'ei sukua; puheessa yleensä isso' },
    'esta é meu mãe': { fi: '(väärin) tämä on minun äitini', aa: 'ES-ta E MEU MÃI', ipa: '[ˈɛstɐ ɛ ˈmew mɐ̃j]', sl: 'virhe', huom: 'oikein: esta é a minha mãe' },
    'esta é': { fi: 'tämä on (feminiini; maskuliini este é)', aa: 'ES-ta E', ipa: '[ˈɛstɐ ɛ]', sl: 'ilmaus' },
    'este é': { fi: 'tämä on (maskuliini; feminiini esta é)', aa: 'ES-tsi E', ipa: '[ˈestʃi ɛ]', sl: 'ilmaus' },
    'meu mãe': { fi: '(väärin) minun äitini', aa: 'MEU MÃI', ipa: '[ˈmew mɐ̃j]', sl: 'virhe', huom: 'mãe on feminiini, joten oikein {minha} mãe. Espanjan mi madre on sukuneutraali' },
    'minha mãe': { fi: 'äitini', aa: 'MĨ-nja MÃI', ipa: '[ˈmĩɲɐ mɐ̃j]', sl: 'ilmaus' },
    'o meu irmão': { fi: 'veljeni', aa: 'u MEU ih-MÃU', ipa: '[u ˈmew ihˈmɐ̃w]', sl: 'ilmaus' },
    'feminino': { fi: 'feminiini, naisellinen', aa: 'fe-mi-NI-nu', ipa: '[femiˈninu]', sl: 'adjektiivi', huom: 'maskuliini = masculino' },
    'masculino': { fi: 'maskuliini, miehinen', aa: 'mas-ku-LI-nu', ipa: '[maskuˈlinu]', sl: 'adjektiivi', huom: 'feminiini = {feminino}' },
    'mãe é feminino': { fi: 'mãe on feminiini', aa: 'MÃI E fe-mi-NI-nu', ipa: '[mɐ̃j ɛ femiˈninu]', sl: 'ilmaus' },
    'celular': { fi: 'kännykkä, matkapuhelin; (puheessa) puhelinnumero', aa: 'se-lu-LAH', ipa: '[seluˈlah]', sl: 'substantiivi, maskuliini', huom: 'Qual é o seu celular? = Mikä on numerosi?; Portugalissa telemóvel' },
    'o celular': { fi: 'kännykkä', aa: 'u se-lu-LAH', ipa: '[u seluˈlah]', sl: 'ilmaus' },
    'na mão': { fi: 'kädessä', aa: 'na MÃU', ipa: '[na mɐ̃w]', sl: 'ilmaus' },
    'simpático': { fi: 'ystävällinen, mukava', aa: 'sĩ-PA-tsi-ku', ipa: '[sĩˈpatʃiku]', sl: 'adjektiivi, maskuliini', huom: 'naiselle {simpática}' },
    'simpática': { fi: 'ystävällinen, mukava (nainen)', aa: 'sĩ-PA-tsi-ka', ipa: '[sĩˈpatʃikɐ]', sl: 'adjektiivi, feminiini', huom: 'miehelle {simpático}' },
    'simpáticos': { fi: 'ystävälliset, mukavat', aa: 'sĩ-PA-tsi-kus', ipa: '[sĩˈpatʃikus]', sl: 'adjektiivi, maskuliini, monikko', huom: 'yksikkö {simpático}' },
    'que simpáticos': { fi: 'kuinka mukavia!', aa: 'KI sĩ-PA-tsi-kus', ipa: '[ki sĩˈpatʃikus]', sl: 'huudahdus' },
    'liga o rádio': { fi: 'laittaa radion päälle', aa: 'LI-ga u HA-di-u', ipa: '[ˈliɡɐ u ˈhadʒiu]', sl: 'ilmaus' },
    'liga': { fi: 'kytkee päälle; soittaa', aa: 'LI-ga', ipa: '[ˈliɡɐ]', sl: 'verbi', huom: 'perusmuoto {ligar}' },
    'rádio': { fi: 'radio', aa: 'HA-di-u', ipa: '[ˈhadʒiu]', sl: 'substantiivi, maskuliini', huom: 'aksentti: paino kolmanneksi viimeisellä tavulla' },
    'tenho': { fi: 'minulla on (eu tenho)', aa: 'TẼ-nju', ipa: '[ˈtẽɲu]', sl: 'verbi {ter}', huom: 'eu tenho; espanjan tengo' },
    'temos': { fi: '(me) meillä on', aa: 'TẼ-mus', ipa: '[ˈtẽmus]', sl: 'verbi {ter}', huom: 'nós temos' },
    'têm': { fi: 'heillä on; teillä on', aa: 'TẼI', ipa: '[tẽj]', sl: 'verbi {ter}', huom: 'vocês têm, eles têm; kirjoitetaan sirkumfleksilla, ääntyy samoin kuin {tem}' },
    'ter': { fi: 'olla jollakin, omistaa; (puhekieli) olla olemassa, löytyä; (ikä) olla X-vuotias', aa: 'TEH', ipa: '[teh]', sl: 'verbi, perusmuoto', huom: 'muodot: {tenho}, {tem}, {temos}, {têm}' },
    'você tem': { fi: 'sinulla on', aa: 'vo-SE TẼI', ipa: '[voˈse tẽj]', sl: 'ilmaus' },
    'você tem outros irmãos': { fi: 'onko sinulla muita sisaruksia?', aa: 'vo-SE TẼI O-trus ih-MÃUS', ipa: '[voˈse tẽj ˈotɾus ihˈmɐ̃ws]', sl: 'kysymys' },
    'eu só tenho um irmão': { fi: 'minulla on vain yksi veli', aa: 'EU SO TẼ-nju Ũ ih-MÃU', ipa: '[ew sɔ ˈtẽɲu ũ ihˈmɐ̃w]', sl: 'lause' },
    'só tenho': { fi: 'minulla on vain', aa: 'SO TẼ-nju', ipa: '[sɔ ˈtẽɲu]', sl: 'ilmaus' },
    'um irmão': { fi: 'yksi veli', aa: 'Ũ ih-MÃU', ipa: '[ũ ihˈmɐ̃w]', sl: 'ilmaus' },
    'uma irmã': { fi: 'yksi sisko', aa: 'U-ma ih-MÃ', ipa: '[ˈumɐ ihˈmɐ̃]', sl: 'ilmaus' },
    'outros': { fi: 'muut, toiset (maskuliini monikko)', aa: 'O-trus', ipa: '[ˈotɾus]', sl: 'pronomini', huom: 'yksikkö {outro}' },
    'morreu': { fi: 'kuoli', aa: 'mo-HEU', ipa: '[moˈhew]', sl: 'verbi', huom: 'perusmuoto {morrer}' },
    'morrer': { fi: 'kuolla', aa: 'mo-HEH', ipa: '[moˈheh]', sl: 'verbi, perusmuoto' },
    'sinto muito': { fi: 'otan osaa; olen pahoillani', aa: 'SĨ-tu MŨI-tu', ipa: '[ˈsĩtu ˈmũjtu]', sl: 'kohteliaisuus', huom: 'kirjaimellisesti ”tunnen paljon”; sanotaan, kun kuulee huonon uutisen; espanjaksi siento mucho' },
    'sinto': { fi: '(minä) tunnen', aa: 'SĨ-tu', ipa: '[ˈsĩtu]', sl: 'verbi', huom: 'perusmuoto {sentir}' },
    'filhos': { fi: 'lapset; pojat', aa: 'FI-ljus', ipa: '[ˈfiʎus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {filho}; tytär {filha}' },
    'quantos filhos': { fi: 'kuinka monta lasta', aa: 'KUÃ-tus FI-ljus', ipa: '[ˈkwɐ̃tus ˈfiʎus]', sl: 'ilmaus' },
    'quantos': { fi: 'kuinka monta (maskuliini)', aa: 'KUÃ-tus', ipa: '[ˈkwɐ̃tus]', sl: 'kysymyssana', huom: 'feminiini {quantas}' },
    'quantas': { fi: 'kuinka monta (feminiini)', aa: 'KUÃ-tas', ipa: '[ˈkwɐ̃tɐs]', sl: 'kysymyssana', huom: 'maskuliini {quantos}' },
    'dois filhos': { fi: 'kaksi lasta', aa: 'DOIS FI-ljus', ipa: '[dojs ˈfiʎus]', sl: 'ilmaus' },
    'a senhora tem': { fi: 'teillä on', aa: 'a se-NJO-ra TẼI', ipa: '[a seˈɲoɾɐ tẽj]', sl: 'ilmaus' },
    'o melhor irmão': { fi: 'paras veli', aa: 'u me-LJOH ih-MÃU', ipa: '[u meˈʎɔh ihˈmɐ̃w]', sl: 'ilmaus' },
    'do mundo': { fi: 'maailman', aa: 'du MŨ-du', ipa: '[du ˈmũdu]', sl: 'ilmaus' },
    'maior': { fi: 'suurempi; suurin', aa: 'ma-IOH', ipa: '[maˈjɔh]', sl: 'adjektiivi', huom: 'sama muoto miehelle ja naiselle' },
    'a nossa família': { fi: 'meidän perheemme', aa: 'a NO-sa fa-MI-lja', ipa: '[a ˈnɔsɐ faˈmiʎɐ]', sl: 'ilmaus' },
    'nossa': { fi: 'meidän (feminiinisanan edellä); myös huudahdus: vau!', aa: 'NO-sa', ipa: '[ˈnɔsɐ]', sl: 'omistuspronomini, huudahdus', huom: 'perusmuoto {nosso}; huudahduksena Nossa! = vau (puhekieltä)' },
    'nosso': { fi: 'meidän (maskuliinisanan edellä)', aa: 'NO-su', ipa: '[ˈnɔsu]', sl: 'omistuspronomini', huom: 'feminiini {nossa}' },
    'nossos': { fi: 'meidän (maskuliini monikko)', aa: 'NO-sus', ipa: '[ˈnɔsus]', sl: 'omistuspronomini', huom: 'yksikkö {nosso}' },
    'nossas': { fi: 'meidän (feminiini monikko)', aa: 'NO-sas', ipa: '[ˈnɔsɐs]', sl: 'omistuspronomini', huom: 'perusmuoto {nosso}; yksikkö {nossa}' },
    'esse carro': { fi: 'tuo auto', aa: 'E-si KA-hu', ipa: '[ˈesi ˈkahu]', sl: 'ilmaus' },
    'esse carro é dele': { fi: 'tuo auto on hänen', aa: 'E-si KA-hu E DE-li', ipa: '[ˈesi ˈkahu ɛ ˈdeli]', sl: 'lause' },
    'é dele': { fi: 'se on hänen', aa: 'E DE-li', ipa: '[ɛ ˈdeli]', sl: 'ilmaus' },
    'ele sempre está': { fi: 'hän on aina', aa: 'E-li SẼ-pri es-TA', ipa: '[ˈeli ˈsẽpɾi esˈta]', sl: 'ilmaus' },
    'sempre': { fi: 'aina', aa: 'SẼ-pri', ipa: '[ˈsẽpɾi]', sl: 'adverbi' },
    'no carro': { fi: 'autossa', aa: 'nu KA-hu', ipa: '[nu ˈkahu]', sl: 'ilmaus' },
    'está no carro': { fi: 'on autossa', aa: 'es-TA nu KA-hu', ipa: '[esˈta nu ˈkahu]', sl: 'ilmaus' },

    // perhe
    'a família': { fi: 'perhe', aa: 'a fa-MI-lja', ipa: '[a faˈmiʎɐ]', sl: 'ilmaus' },
    'o pai': { fi: 'isä', aa: 'u PAI', ipa: '[u paj]', sl: 'ilmaus' },
    'pequena': { fi: 'pieni (feminiini)', aa: 'pe-KẼ-na', ipa: '[peˈkẽnɐ]', sl: 'adjektiivi, feminiini', huom: 'maskuliini pequeno' },
    'mães': { fi: 'äidit', aa: 'MÃIS', ipa: '[mɐ̃js]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {mãe}; dia das mães = äitienpäivä' },
    'pais': { fi: 'vanhemmat; isät', aa: 'PAIS', ipa: '[pajs]', sl: 'substantiivi, maskuliini, monikko', huom: 'os pais = vanhemmat (isä ja äiti); espanjan padres' },
    'os pais': { fi: 'vanhemmat', aa: 'us PAIS', ipa: '[us pajs]', sl: 'ilmaus' },
    'irmão': { fi: 'veli', aa: 'ih-MÃU', ipa: '[ihˈmɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'sisko {irmã}; monikko {irmãos} = sisarukset tai veljekset' },
    'irmã': { fi: 'sisko', aa: 'ih-MÃ', ipa: '[ihˈmɐ̃]', sl: 'substantiivi, feminiini', huom: 'perusmuoto {irmão} (veli); monikko {irmãs}' },
    'irmãos': { fi: 'sisarukset; veljekset', aa: 'ih-MÃUS', ipa: '[ihˈmɐ̃ws]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {irmão}; nais- ja sekaryhmästä silti maskuliini' },
    'filha': { fi: 'tytär', aa: 'FI-lja', ipa: '[ˈfiʎɐ]', sl: 'substantiivi, feminiini', huom: 'perusmuoto {filho} (poika)' },
    'avós': { fi: 'isovanhemmat', aa: 'a-VOS', ipa: '[aˈvɔs]', sl: 'substantiivi, monikko', huom: 'yksikkö {avó} (isoäiti) ja {avô} (isoisä)' },
    'vovó': { fi: 'mummo (hellittelynimi)', aa: 'vo-VO', ipa: '[voˈvɔ]', sl: 'substantiivi, feminiini', huom: 'isoisä {vovô}' },
    'vovô': { fi: 'ukki (hellittelynimi)', aa: 'vo-VO', ipa: '[voˈvo]', sl: 'substantiivi, maskuliini', huom: 'isoäiti {vovó}' },
    'tio': { fi: 'setä, eno', aa: 'TSI-u', ipa: '[ˈtʃiu]', sl: 'substantiivi, maskuliini', huom: 'täti {tia}; lapset sanovat tio myös vanhempiensa ystävälle' },
    'primo': { fi: 'serkku (mies)', aa: 'PRI-mu', ipa: '[ˈpɾimu]', sl: 'substantiivi, maskuliini', huom: 'nainen {prima}' },
    'prima': { fi: 'serkku (nainen)', aa: 'PRI-ma', ipa: '[ˈpɾimɐ]', sl: 'substantiivi, feminiini', huom: 'perusmuoto {primo}' },
    'marido': { fi: 'aviomies', aa: 'ma-RI-du', ipa: '[maˈɾidu]', sl: 'substantiivi, maskuliini', huom: 'o meu marido = mieheni; vaimo on {mulher}' },
    'esposa': { fi: 'aviovaimo', aa: 'es-PO-za', ipa: '[esˈpozɐ]', sl: 'substantiivi, feminiini', huom: 'muodollisempi kuin {mulher}; espanjassa esposa' },
    'namorado': { fi: 'poikaystävä', aa: 'na-mo-RA-du', ipa: '[namoˈɾadu]', sl: 'substantiivi, maskuliini', huom: 'tyttöystävä {namorada}' },
    'namorada': { fi: 'tyttöystävä', aa: 'na-mo-RA-da', ipa: '[namoˈɾadɐ]', sl: 'substantiivi, feminiini', huom: 'perusmuoto {namorado} (poikaystävä)' },
    'sobrinho': { fi: 'veljenpoika, sisarenpoika', aa: 'so-BRĨ-nju', ipa: '[soˈbɾĩɲu]', sl: 'substantiivi, maskuliini', huom: 'tyttö {sobrinha}' },
    'sobrinha': { fi: 'veljentytär, sisarentytär', aa: 'so-BRĨ-nja', ipa: '[soˈbɾĩɲɐ]', sl: 'substantiivi, feminiini', huom: 'poika {sobrinho}' },
    'neto': { fi: 'pojanpoika, tyttärenpoika', aa: 'NE-tu', ipa: '[ˈnɛtu]', sl: 'substantiivi, maskuliini', huom: 'tyttö {neta}' },
    'neta': { fi: 'pojantytär, tyttärentytär', aa: 'NE-ta', ipa: '[ˈnɛtɐ]', sl: 'substantiivi, feminiini', huom: 'poika {neto}' },
    'padre': { fi: 'pappi', aa: 'PA-dri', ipa: '[ˈpadɾi]', sl: 'substantiivi, maskuliini', huom: 'ansa: espanjan padre = isä, portugalin padre = katolinen pappi' },

    // anos
    'anos': { fi: 'vuotta', aa: 'Ã-nus', ipa: '[ˈɐ̃nus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {ano}; ikä sanotaan verbillä {ter}: tenho trinta anos' },
    'quantos anos': { fi: 'kuinka monta vuotta; kuinka vanha', aa: 'KUÃ-tus Ã-nus', ipa: '[ˈkwɐ̃tus ˈɐ̃nus]', sl: 'kysymys' },
    'quantos anos você tem': { fi: 'kuinka vanha sinä olet?', aa: 'KUÃ-tus Ã-nus vo-SE TẼI', ipa: '[ˈkwɐ̃tus ˈɐ̃nus voˈse tẽj]', sl: 'kysymys', huom: 'kirjaimellisesti ”montako vuotta sinulla on?”; vastaus: Tenho trinta anos.' },
    'o anderson tem': { fi: 'Andersonilla on', aa: 'u ã-DRE TẼI', ipa: '[u ɐ̃ˈdɾɛ tẽj]', sl: 'ilmaus' },
    'quarenta e cinco anos': { fi: 'neljäkymmentäviisi vuotta', aa: 'kua-RẼ-ta i SĨ-ku Ã-nus', ipa: '[kwaˈɾẽtɐ i ˈsĩku ˈɐ̃nus]', sl: 'ilmaus' },

    // omistussanat ja esimerkit
    'meus': { fi: 'minun (maskuliini monikko)', aa: 'MEUS', ipa: '[mews]', sl: 'omistuspronomini', huom: 'yksikkö {meu}' },
    'minhas': { fi: 'minun (feminiini monikko)', aa: 'MĨ-njas', ipa: '[ˈmĩɲɐs]', sl: 'omistuspronomini', huom: 'perusmuoto {meu}; yksikkö {minha}' },
    'seu': { fi: 'sinun (maskuliinisanan edellä); miehen etunimen edessä ”herra”', aa: 'SEU', ipa: '[sew]', sl: 'omistuspronomini', huom: 'feminiini {sua}, monikko {seus}; seu Walker = herra Walker' },
    'seus': { fi: 'sinun (maskuliini monikko)', aa: 'SEUS', ipa: '[sews]', sl: 'omistuspronomini', huom: 'yksikkö {seu}' },
    'sua': { fi: 'sinun (feminiinisanan edellä)', aa: 'SU-a', ipa: '[ˈsuɐ]', sl: 'omistuspronomini', huom: 'perusmuoto {seu}' },
    'suas': { fi: 'sinun (feminiini monikko)', aa: 'SU-as', ipa: '[ˈsuɐs]', sl: 'omistuspronomini', huom: 'yksikkö {sua}' },
    'a sua mãe': { fi: 'sinun äitisi', aa: 'a SU-a MÃI', ipa: '[a ˈsuɐ mɐ̃j]', sl: 'ilmaus' },
    'a mãe dele': { fi: 'hänen äitinsä', aa: 'a MÃI DE-li', ipa: '[a mɐ̃j ˈdeli]', sl: 'ilmaus' },
    'a mãe dela': { fi: 'hänen äitinsä (naisen)', aa: 'a MÃI DE-la', ipa: '[a mɐ̃j ˈdɛlɐ]', sl: 'ilmaus' },
    'o irmão dele': { fi: 'hänen veljensä', aa: 'u ih-MÃU DE-li', ipa: '[u ihˈmɐ̃w ˈdeli]', sl: 'ilmaus' },
    'a casa deles': { fi: 'heidän talonsa', aa: 'a KA-za DE-lis', ipa: '[a ˈkazɐ ˈdelis]', sl: 'ilmaus' },
    'os meus irmãos': { fi: 'sisarukseni', aa: 'us MEUS ih-MÃUS', ipa: '[us mews ihˈmɐ̃ws]', sl: 'ilmaus' },
    'as minhas irmãs': { fi: 'siskoni', aa: 'az MĨ-njas ih-MÃS', ipa: '[as ˈmĩɲɐs ihˈmɐ̃s]', sl: 'ilmaus' },
    'irmãs': { fi: 'siskot', aa: 'ih-MÃS', ipa: '[ihˈmɐ̃s]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {irmã}' },
    'o nosso carro': { fi: 'meidän automme', aa: 'u NO-su KA-hu', ipa: '[u ˈnɔsu ˈkahu]', sl: 'ilmaus' },
    'a nossa casa': { fi: 'meidän kotimme', aa: 'a NO-sa KA-za', ipa: '[a ˈnɔsɐ ˈkazɐ]', sl: 'ilmaus' },
    'minha prima': { fi: 'serkkuni', aa: 'MĨ-nja PRI-ma', ipa: '[ˈmĩɲɐ ˈpɾimɐ]', sl: 'ilmaus' },
    'meu primo': { fi: 'serkkuni (mies)', aa: 'MEU PRI-mu', ipa: '[ˈmew ˈpɾimu]', sl: 'ilmaus' },
    'esse livro': { fi: 'tuo kirja', aa: 'E-si LI-vru', ipa: '[ˈesi ˈlivɾu]', sl: 'ilmaus' },
    'essa casa': { fi: 'tuo talo', aa: 'E-sa KA-za', ipa: '[ˈɛsɐ ˈkazɐ]', sl: 'ilmaus' },
    'este livro': { fi: 'tämä kirja', aa: 'ES-tsi LI-vru', ipa: '[ˈestʃi ˈlivɾu]', sl: 'ilmaus' },
    'esta casa': { fi: 'tämä talo', aa: 'ES-ta KA-za', ipa: '[ˈɛstɐ ˈkazɐ]', sl: 'ilmaus' },
    'isso é': { fi: 'se on', aa: 'I-su E', ipa: '[ˈisu ɛ]', sl: 'ilmaus' },
    'o que é isso': { fi: 'mikä tuo on?', aa: 'u KI E I-su', ipa: '[u ki ɛ ˈisu]', sl: 'kysymys' },
    'aposentado': { fi: 'eläkkeellä oleva (mies)', aa: 'a-po-zẽ-TA-du', ipa: '[apozẽˈtadu]', sl: 'adjektiivi, maskuliini', huom: 'naiselle {aposentada}' },
    'aposentada': { fi: 'eläkkeellä oleva (nainen)', aa: 'a-po-zẽ-TA-da', ipa: '[apozẽˈtadɐ]', sl: 'adjektiivi, feminiini', huom: 'miehelle {aposentado}' },

    // Martan lahjalista
    'tintas': { fi: 'maalit, värit (maalaamiseen)', aa: 'TSĨ-tas', ipa: '[ˈtʃĩtɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö tinta' },
    'pra pintar': { fi: 'maalaamiseen, maalaamista varten', aa: 'pra pĩ-TAH', ipa: '[pɾa pĩˈtah]', sl: 'ilmaus, puhekieli', huom: 'pra = {para} puhekielessä; {pintar} = maalata' },
    'dvd': { fi: 'DVD-levy', aa: 'de-ve-DE', ipa: '[deveˈde]', sl: 'substantiivi, maskuliini' },
    'café de minas': { fi: 'Minasin kahvi', aa: 'ka-FE di MI-nas', ipa: '[kaˈfɛ dʒi ˈminɐs]', sl: 'ilmaus', huom: 'Minas Gerais on kuuluisa kahvistaan' },
    'pro carro': { fi: 'autoon, autoa varten', aa: 'pru KA-hu', ipa: '[pɾu ˈkahu]', sl: 'ilmaus, puhekieli', huom: 'pro = {para} + {o} puhekielessä; kirjakielessä para o carro' },

    // intonaatio
    'você tem irmãos': { fi: 'onko sinulla sisaruksia?', aa: 'vo-SE TẼI ih-MÃUS', ipa: '[voˈse tẽj ihˈmɐ̃ws]', sl: 'kysymys' },
    'quantos irmãos você tem': { fi: 'kuinka monta sisarusta sinulla on?', aa: 'KUÃ-tus ih-MÃUS vo-SE TẼI', ipa: '[ˈkwɐ̃tus ihˈmɐ̃ws voˈse tẽj]', sl: 'kysymys' },
    'tem, sim': { fi: 'on kyllä', aa: 'TẼI SĨ', ipa: '[tẽj sĩ]', sl: 'vastaus' },

    // kulttuuri
    'dia das mães': { fi: 'äitienpäivä', aa: 'DI-a das MÃIS', ipa: '[ˈdʒiɐ das mɐ̃js]', sl: 'ilmaus', huom: 'Brasiliassa toukokuun toinen sunnuntai' },
    'dia dos pais': { fi: 'isänpäivä', aa: 'DI-a dus PAIS', ipa: '[ˈdʒiɐ dus pajs]', sl: 'ilmaus', huom: 'Brasiliassa elokuun toinen sunnuntai' },
    'padrinho': { fi: 'kummisetä', aa: 'pa-DRĨ-nju', ipa: '[paˈdɾĩɲu]', sl: 'substantiivi, maskuliini', huom: 'kummitäti {madrinha}' },
    'madrinha': { fi: 'kummitäti', aa: 'ma-DRĨ-nja', ipa: '[maˈdɾĩɲɐ]', sl: 'substantiivi, feminiini', huom: 'kummisetä {padrinho}' },
    'almoço': { fi: 'lounas', aa: 'au-MO-su', ipa: '[awˈmosu]', sl: 'substantiivi, maskuliini' },
    'almoço de domingo': { fi: 'sunnuntailounas', aa: 'au-MO-su di do-MĨ-gu', ipa: '[awˈmosu dʒi doˈmĩɡu]', sl: 'ilmaus' }
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat esitellä perheesi.</li>
  <li>Osaat taivuttaa verbin <span class="pt">ter</span> ja kertoa ikäsi.</li>
  <li>Osaat omistussanat ja sanat <span class="pt">este</span> ja <span class="pt">esse</span>.</li>
  <li>Osaat kiittää rennosti ja ottaa osaa.</li>
</ul>
<p data-paikka="kallio-hameentie-ilta">Helsinki, jouluviikon ilta. Jay esittelee videopuhelussa oman perheensä Maian perheelle. Äiti Purjo ja veli Kouvonen eivät puhu portugalia, mutta Jay on opettanut heille muutaman sanan.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Dialogi: A minha família</h2>
  <p class="ohje">Kuuntele ensin ilman suomennoksia. Jay tekee omistussanassa virheen: huomaatko sen? Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Helsinki, jouluviikon videopuhelu. Jay esittelee perheensä Maian perheelle.">Helsinque, videochamada de Natal. Jay mostra a família dele para a família da Maia.</p>
    <p class="s" data-h="jay" data-fi="Hei, rouva Marta! Hei, herra Walker! Tässä on äitini, Purjo. (väärin)">Oi, dona Marta! Oi, seu Walker! Esta é meu mãe, a Purjo.</p>
    <p class="s" data-h="maia" data-fi="Minha mãe, Jay! Mãe on feminiini: minha mãe, ei meu mãe.">Minha mãe, Jay! Mãe é feminino: minha mãe, não meu mãe.</p>
    <p class="s" data-h="jay" data-fi="Ai niin! Tässä on äitini, Purjo, ja tässä on veljeni, Kouvonen.">Ah, é! Esta é a minha mãe, a Purjo, e este é o meu irmão, o Kouvonen.</p>
    <p class="s" data-h="purjo" data-fi="Hyvää päivää! Mitä kuuluu? Kiitos! (opeteltuja sanoja)">Bom dia! Tudo bem? Obrigada!</p>
    <p class="s" data-h="kouvonen" data-fi="Hei! Kaikki hyvin! Kiitos! (opeteltuja sanoja)">Oi! Tudo bem! Obrigado!</p>
    <p class="s" data-h="kertoja" data-fi="Kouvonen on autossa ja puhuu puhelimeen, puhelin kädessä.">O Kouvonen está no carro e fala com o celular na mão.</p>
    <p class="s" data-h="marta" data-fi="Kuinka mukavia! Hauska tutustua, Purjo! Hauska tutustua, Kouvonen!">Que simpáticos! Muito prazer, Purjo! Muito prazer, Kouvonen!</p>
    <p class="s" data-h="walker" data-fi="Jay, onko sinulla muita sisaruksia?">Jay, você tem outros irmãos?</p>
    <p class="s" data-h="jay" data-fi="Ei, minulla on vain yksi veli. Isäni Pertti kuoli.">Não, eu só tenho um irmão. O meu pai, o Pertti, morreu.</p>
    <p class="s" data-h="marta" data-fi="Otan osaa, Jay.">Sinto muito, Jay.</p>
    <p class="s" data-h="jay" data-fi="Kiitos, rouva Marta. Mutta minulla on äiti, veli ja Maia!">Obrigado, dona Marta. Mas eu tenho uma mãe, um irmão e a Maia!</p>
    <p class="s" data-h="jay" data-fi="Entä te, rouva Marta? Montako lasta teillä on?">E a senhora, dona Marta? Quantos filhos a senhora tem?</p>
    <p class="s" data-h="marta" data-fi="Minulla on kaksi lasta: Maia ja Anderson.">Eu tenho dois filhos: a Maia e o Anderson.</p>
    <p class="s" data-h="anderson" data-fi="Minulla on sisko. Hän on Maia!">Eu tenho uma irmã. Ela é a Maia!</p>
    <p class="s" data-h="maia" data-fi="Ja minulla on veli. Anderson on maailman paras veli!">E eu tenho um irmão. O Anderson é o melhor irmão do mundo!</p>
    <p class="s" data-h="walker" data-fi="Nyt meidän perheemme on isompi, Jay.">Agora a nossa família é maior, Jay.</p>
    <p class="s" data-h="jay" data-fi="Meidän perheemme? Kiitos, herra Walker.">A nossa família? Obrigado, seu Walker.</p>
    <p class="s" data-h="walker" data-fi="Onko tuo auto hänen?">Esse carro é dele?</p>
    <p class="s" data-h="jay" data-fi="On kyllä. Hän on aina autossa.">É, sim. Ele sempre está no carro.</p>
    <p class="s" data-h="walker" data-fi="No kuule! Onko hän naimisissa tuon kapineen kanssa?">Uai, sô! Ele é casado com esse trem?</p>
    <p class="s" data-h="jay" data-fi="On! Auto on hänen vaimonsa.">É! O carro é a mulher dele.</p>
    <p class="s" data-h="kertoja" data-fi="Kouvonen hymyilee ja laittaa radion päälle.">O Kouvonen sorri e liga o rádio.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Dialogin sanat</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="celular, sinto muito, família, sô, filhos, mulher">
      <p><span class="pt">O Kouvonen tem o</span> <span class="aukko" data-oikea="celular"></span> <span class="pt">na mão.</span></p>
      <p>Marta: <span class="aukko" data-oikea="Sinto muito"></span><span class="pt">, Jay.</span></p>
      <p><span class="pt">A Purjo e o Kouvonen são a</span> <span class="aukko" data-oikea="família"></span> <span class="pt">do Jay.</span></p>
      <p>Walker: <span class="pt">Uai,</span> <span class="aukko" data-oikea="sô"></span><span class="pt">! Ele é casado com esse trem?</span></p>
    </div>
  </div>
</section>

<!-- O2 Verbi ter ja ikä → T2 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Verbi ter ja ikä</h2>
  <p><span class="pt">Ter</span> on ”olla jollakin”. Suomessa omistaja saa -lla-päätteen, portugalissa omistaja on lauseen tekijä: <span class="pt">eu tenho</span> = minulla on. Jakson 3 kysymys <span class="pt">Tem queijo?</span> on saman verbin muoto.</p>
  <table class="taivutus">
    <tr><td>minulla on</td><td>eu tenho</td></tr>
    <tr><td>sinulla, hänellä on; meillä on (puhekieli)</td><td>você, ele, ela, a gente tem</td></tr>
    <tr><td>meillä on</td><td>nós temos</td></tr>
    <tr><td>teillä, heillä on</td><td>vocês, eles, elas têm</td></tr>
  </table>
  <p><span class="pt">Tem</span> ja <span class="pt">têm</span> ääntyvät samoin; monikon hattu näkyy vain kirjoituksessa. Ikä kerrotaan ter-verbillä (”minulla on 30 vuotta”), ei olla-verbillä. <span class="pt">Ano</span> on vuosi.</p>
  <ul class="esim">
    <li class="s" data-fi="Onko sinulla sisaruksia?">Você tem irmãos?</li>
    <li class="s" data-fi="Heillä on kaksi lasta.">Eles têm dois filhos.</li>
    <li class="s" data-fi="Minulla ei ole lapsia.">Eu não tenho filhos.</li>
    <li class="s" data-fi="Kuinka vanha olet? – Olen 30-vuotias.">Quantos anos você tem? – Tenho trinta anos.</li>
    <li class="s" data-fi="Anderson on 45-vuotias.">O Anderson tem quarenta e cinco anos.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Verbi ter oikeassa muodossa</h3>
    <p class="ohje">Kirjoita verbin <span class="pt">ter</span> oikea muoto. Katso, kuka lauseessa on tekijä.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="tenho"></span> <span class="pt">uma irmã.</span></p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="temos"></span> <span class="pt">um carro.</span></p>
      <p><span class="pt">A Marta e o Walker</span> <span class="aukko" data-oikea="têm"></span> <span class="pt">dois filhos.</span></p>
      <p><span class="pt">Quantos anos você</span> <span class="aukko" data-oikea="tem"></span>?</p>
    </div>
  </div>
</section>

<!-- O3 Perhe ja suku → T3 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Perhe ja suku</h2>
  <p>Perhesanat ovat pareja: maskuliini loppuu yleensä o:hon, feminiini a:han (<span class="pt">filho</span> – <span class="pt">filha</span>, <span class="pt">tio</span> – <span class="pt">tia</span>, <span class="pt">primo</span> – <span class="pt">prima</span>, <span class="pt">irmão</span> – <span class="pt">irmã</span>). Isoisä on <span class="pt">avô</span> (suljettu o), isoäiti <span class="pt">avó</span> (avoin o); puheessa <span class="pt">vô</span> ja <span class="pt">vó</span>. Maskuliinin monikko tarkoittaa molempia: <span class="pt">os filhos</span> = lapset, <span class="pt">os irmãos</span> = sisarukset, <span class="pt">os avós</span> = isovanhemmat.</p>
  <ul class="esim">
    <li class="s" data-sanakuva="tytar" data-fi="Maia on Martan tytär.">A Maia é a filha da Marta.</li>
    <li class="s" data-sanakuva="poika" data-fi="Anderson on Martan poika.">O Anderson é o filho da Marta.</li>
    <li class="s" data-sanakuva="vaari" data-fi="Isoisäni on 90-vuotias.">O meu avô tem noventa anos.</li>
    <li class="s" data-sanakuva="mummo" data-fi="Mummi, mitä kuuluu?">Vó, tudo bem?</li>
    <li class="s" data-fi="Minulla on kaksi setää ja yksi täti.">Eu tenho dois tios e uma tia.</li>
    <li class="s" data-fi="Serkkuni (nainen) on brasilialainen. Serkkuni (mies) on suomalainen.">A minha prima é brasileira. O meu primo é finlandês.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Kuka on kuka?</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suomenkielinen vihje on sulkeissa. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="filhos, irmã, avó, tio, prima, primo">
      <p><span class="pt">A Marta tem dois</span> <span class="aukko" data-oikea="filhos"></span><span class="pt">: a Maia e o Anderson.</span> (lapset)</p>
      <p><span class="pt">O Anderson tem uma</span> <span class="aukko" data-oikea="irmã"></span><span class="pt">: a Maia.</span> (sisko)</p>
      <p><span class="pt">O meu avô e a minha</span> <span class="aukko" data-oikea="avó"></span> <span class="pt">têm noventa anos.</span> (isoäiti)</p>
      <p><span class="pt">O irmão do meu pai é o meu</span> <span class="aukko" data-oikea="tio"></span>. (setä)</p>
      <p><span class="pt">A filha da minha tia é a minha</span> <span class="aukko" data-oikea="prima"></span>. (serkku)</p>
    </div>
  </div>
</section>

<!-- O4 Omistussanat → T4 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Omistussanat: minun, sinun, meidän, hänen</h2>
  <p>Omistussana taipuu sen mukaan, <b>mitä omistetaan</b>, ei omistajan mukaan: äiti on feminiini, siksi Jaykin sanoo <span class="pt">a minha mãe</span>. Artikkeli on valinnainen: <span class="pt">minha mãe</span> = <span class="pt">a minha mãe</span>.</p>
  <table class="taivutus">
    <tr><td></td><td>maskuliini</td><td>feminiini</td></tr>
    <tr><td>minun</td><td>meu</td><td>minha</td></tr>
    <tr><td>minun (monta omistettua)</td><td>meus</td><td>minhas</td></tr>
    <tr><td>sinun</td><td>seu</td><td>sua</td></tr>
    <tr><td>meidän</td><td>nosso</td><td>nossa</td></tr>
  </table>
  <p>Etunimen edessä <span class="pt">seu</span> on ”herra”: <span class="pt">seu Walker</span>.</p>
  <p>”Hänen” tulee omistetun sanan jälkeen: <span class="pt">dele</span>, kun omistaja on mies, <span class="pt">dela</span>, kun nainen.</p>
  <ul class="esim">
    <li class="s" data-fi="Tässä on äitini.">Esta é a minha mãe.</li>
    <li class="s" data-fi="Sisarukseni ovat Helsingissä.">Os meus irmãos estão em Helsinque.</li>
    <li class="s" data-fi="Mistä perheesi on kotoisin?">A sua família é de onde?</li>
    <li class="s" data-fi="Onko veljelläsi auto?">O seu irmão tem carro?</li>
    <li class="s" data-fi="Automme on tässä.">O nosso carro está aqui.</li>
    <li class="s" data-fi="Hänen (Jayn) äitinsä on Purjo.">A mãe dele é a Purjo.</li>
    <li class="s" data-fi="Hänen (Maian) veljensä on Anderson.">O irmão dela é o Anderson.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t05-1" data-alt="Piirros: Purjo kaataa kahvia pannusta. Maia ja Jay hymyilevät pöydän ääressä. Pöydällä on kahvikupit, pullaa ja pieni Suomen lippu, ja seinällä on perhekuvia."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Kenen?</h3>
    <p class="ohje">Kirjoita omistussana. Sulkeissa on omistaja. Valitse suku ja luku omistetun sanan mukaan; <span class="pt">dele</span> ja <span class="pt">dela</span> valitaan omistajan mukaan.</p>
    <div class="aukot">
      <p><span class="pt">A</span> <span class="aukko" data-oikea="minha"></span> <span class="pt">avó tem noventa anos.</span> (minun)</p>
      <p><span class="pt">Os</span> <span class="aukko" data-oikea="meus"></span> <span class="pt">filhos estão em casa.</span> (minun)</p>
      <p><span class="pt">A</span> <span class="aukko" data-oikea="sua"></span> <span class="pt">mãe é de onde?</span> (sinun)</p>
      <p><span class="pt">O</span> <span class="aukko" data-oikea="nosso"></span> <span class="pt">café é de Minas.</span> (meidän)</p>
      <p><span class="pt">O carro</span> <span class="aukko" data-oikea="dele"></span> <span class="pt">é muito caro.</span> (hänen: Kouvosen)</p>
      <p><span class="pt">A família</span> <span class="aukko" data-oikea="dela"></span> <span class="pt">é de Belo Horizonte.</span> (hänen: Maian)</p>
    </div>
  </div>
</section>

<!-- O5 Este ja esse → T5 -->
<section class="osio">
  <h2>Este ja esse: tämä ja tuo</h2>
  <p><span class="pt">Este</span> on ”tämä” (lähellä minua), <span class="pt">esse</span> ”tuo” (lähellä sinua); feminiinit <span class="pt">esta</span> ja <span class="pt">essa</span>, monikot <span class="pt">estes</span> ja <span class="pt">esses</span>. Puheessa <span class="pt">esse</span> korvaa usein myös sanan <span class="pt">este</span>. Sääntö: ”tämä” on <span class="pt">este</span> tai <span class="pt">esse</span>, ”tuo” on aina <span class="pt">esse</span>; valitse suku oikein. <span class="pt">Isso</span> (jakso 3) on asia, jolla ei ole sukua.</p>
  <ul class="esim">
    <li class="s" data-fi="Tässä on veljeni.">Este é o meu irmão.</li>
    <li class="s" data-fi="Tässä on isoäitini.">Esta é a minha avó.</li>
    <li class="s" data-fi="Tuo auto on hänen.">Esse carro é dele.</li>
    <li class="s" data-fi="Tuo on Maia, tyttöystäväni.">Essa é a Maia, a minha namorada.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t05-2" data-alt="Piirros: pöydällä palaa kynttilä. Purjo näyttää Maialle kehystettyä kuvaa Pertistä, jolla on valkoinen takki ja stetoskooppi. Jay katsoo heidän takaansa."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Este vai esse?</h3>
    <p class="ohje">Kirjoita oikea sana. ”Tämä” on <span class="pt">este</span> tai <span class="pt">esse</span> (kirjakielessä aina <span class="pt">este</span>), ”tuo” on <span class="pt">esse</span>. Vihje kertoo myös suvun.</p>
    <div class="aukot">
      <p><span class="aukko" data-oikea="Este|Esse"></span> <span class="pt">é o meu pai.</span> (tämä, mies)</p>
      <p><span class="aukko" data-oikea="Esta"></span> <span class="pt">é a minha tia.</span> (tämä, nainen; kirjakieli)</p>
      <p><span class="aukko" data-oikea="Esse"></span> <span class="pt">celular é dela?</span> (tuo; o celular)</p>
    </div>
  </div>
</section>

<!-- O6 Puoliso, seurustelu ja ystävät → T6 -->
<section class="osio">
  <h2>Puoliso, seurustelu ja ystävät</h2>
  <p>Aviomies on <span class="pt">marido</span>. <span class="pt">Mulher</span> on ”nainen”, ja puheessa myös ”vaimo”: <span class="pt">a minha mulher</span> = vaimoni. <span class="pt">Esposa</span> on muodollisempi. Seurustelukumppani on <span class="pt">namorado</span> tai <span class="pt">namorada</span>. Naimisissa oleva on <span class="pt">casado</span> tai <span class="pt">casada</span>, ”jonkun kanssa” on <span class="pt">com</span>. Ystävä on <span class="pt">amigo</span> tai <span class="pt">amiga</span>.</p>
  <p>Brasiliassa kysytään pian: <span class="pt">Você é casado? Tem filhos?</span> Lyhyt vastaus riittää.</p>
  <ul class="esim">
    <li class="s" data-fi="Jay on Maian poikaystävä.">O Jay é o namorado da Maia.</li>
    <li class="s" data-fi="Marta on naimisissa Walkerin kanssa.">A Marta é casada com o Walker.</li>
    <li class="s" data-fi="Marta on Walkerin vaimo.">A Marta é a mulher do Walker.</li>
    <li class="s" data-fi="Oletko naimisissa? – En. Minulla on tyttöystävä.">Você é casado? – Não. Tenho namorada.</li>
    <li class="s" data-fi="Jay on Andersonin ystävä.">O Jay é amigo do Anderson.</li>
    <li class="s" data-fi="Minulla on brasilialainen ystävä (nainen).">Eu tenho uma amiga brasileira.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Você é casado?|Cê é casado?|É casado?"><p class="fi">Oletko naimisissa? (miehelle)</p><p class="s" data-fi="Oletko naimisissa? (miehelle)">Você é casado?</p></div>
    <div class="kaanna" data-oikea="O Jay é o namorado da Maia.|O Jay é namorado da Maia.|Ele é o namorado da Maia.|Ele é namorado da Maia."><p class="fi">Jay on Maian poikaystävä.</p><p class="s" data-fi="Jay on Maian poikaystävä.">O Jay é o namorado da Maia.</p></div>
    <div class="kaanna" data-oikea="O Walker é o marido da Marta.|O Walker é marido da Marta.|Ele é o marido da Marta.|Ele é marido da Marta."><p class="fi">Walker on Martan aviomies.</p><p class="s" data-fi="Walker on Martan aviomies.">O Walker é o marido da Marta.</p></div>
    <div class="kaanna" data-oikea="Eu tenho uma amiga em Belo Horizonte.|Tenho uma amiga em Belo Horizonte.|Eu tenho uma amiga em BH.|Tenho uma amiga em BH."><p class="fi">Minulla on ystävä (nainen) Belo Horizontessa.</p><p class="s" data-fi="Minulla on ystävä (nainen) Belo Horizontessa.">Eu tenho uma amiga em Belo Horizonte.</p></div>
  </div>
</section>

<!-- O7 Valeu, sinto muito ja Minasin puhe → T7 -->
<section class="osio">
  <h2>Valeu, sinto muito ja Minasin puhe</h2>
  <p><span class="pt">Valeu!</span> on rento kiitos kaverille, kuljettajalle tai tarjoilijalle; <span class="pt">obrigado</span> ja <span class="pt">obrigada</span> sopivat aina. <span class="pt">Sinto muito</span> on ”otan osaa” tai ”olen pahoillani”. <span class="pt">Agora</span> on ”nyt”; ”ei nyt” on <span class="pt">agora não</span>, tässä järjestyksessä.</p>
  <p>Minasin puhetta: <span class="pt">sô</span> on tuttavallinen puhuttelu, yleensä miehelle (”kuule”). <span class="pt">Trem</span> on mikä tahansa juttu tai kapine; muualla Brasiliassa myös ”juna”.</p>
  <ul class="esim">
    <li class="s" data-fi="Kiitti, kaveri!">Valeu, sô!</li>
    <li class="s" data-fi="Otan osaa. / Olen pahoillani.">Sinto muito.</li>
    <li class="s" data-fi="No kuule! Mikä kapine tuo on?">Uai, sô! Que trem é esse?</li>
    <li class="s" data-fi="Tuo kapine on hänen kännykkänsä.">Esse trem é o celular dele.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Mitä sanot?</h3>
    <p class="ohje">Lue tilanne ja kirjoita, mitä sanot portugaliksi.</p>
    <div class="aukot">
      <p>Kuljettaja auttaa laukuissa. Kiitä rennosti: <span class="aukko" data-oikea="Valeu!|Valeu, sô!"></span></p>
      <p>Ystäväsi isä on kuollut. Mitä sanot? <span class="aukko" data-oikea="Sinto muito."></span></p>
      <p>Kysy Minasin tapaan (<span class="pt">uai</span>, <span class="pt">trem</span>): onko tuo kapine Kouvosen? <span class="aukko" data-oikea="Uai, esse trem é dele?|Uai, sô, esse trem é dele?|Uai, esse trem é do Kouvonen?|Uai, sô, esse trem é do Kouvonen?|Esse trem é dele?|Esse trem é do Kouvonen?|Sô, esse trem é dele?|Sô, esse trem é do Kouvonen?"></span></p>
      <p>Sano Kouvosen puolesta: ei nyt, olen autossa. <span class="aukko" data-oikea="Agora não, tô no carro.|Agora não, estou no carro.|Agora não, sô! Tô no carro.|Agora não, sô! Estou no carro.|Agora não, eu tô no carro.|Agora não, eu estou no carro."></span></p>
    </div>
  </div>
</section>

<!-- O8 Oikea asiakirja: Martan joululahjalista → T8 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Lue Martan lahjalista</h2>
  <p>Puhelun jälkeen Marta lähettää Maialle kuvan joululahjalistastaan. Lista on Martan: <span class="pt">o meu marido</span> on Martan mies.</p>
  <div class="dokumentti ficha" lang="pt-BR">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Presentes de Natal</span></span><span class="ficha-otsikko"><span class="pt">lista da Marta</span></span></div>
    <div class="ficha-foto" data-hahmo="marta"></div>
    <dl>
      <dt><span class="pt">Walker, o meu marido</span></dt><dd><span class="pt">uma gaita nova</span></dd>
      <dt><span class="pt">Maia, a minha filha</span></dt><dd><span class="pt">tintas pra pintar</span></dd>
      <dt><span class="pt">Anderson, o meu filho (45 anos)</span></dt><dd><span class="pt">o DVD do Rei Leão</span></dd>
      <dt><span class="pt">Jay, o namorado da Maia</span></dt><dd><span class="pt">café de Minas</span></dd>
      <dt><span class="pt">Purjo, a mãe do Jay</span></dt><dd><span class="pt">café de Minas também</span></dd>
      <dt><span class="pt">Kouvonen, o irmão do Jay</span></dt><dd><span class="pt">um trem pro carro, uai!</span></dd>
    </dl>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Vastaa listan perusteella</h3>
    <p class="ohje">Vastaa portugaliksi lyhyellä lauseella. Tieto löytyy listasta.</p>
    <div class="aukot">
      <p><span class="pt">Quem é o Walker para a Marta?</span> <span class="aukko" data-oikea="É o marido da Marta.|O marido da Marta.|É o marido dela.|O marido dela.|Ele é o marido da Marta.|Ele é o marido dela.|O Walker é o marido da Marta.|É marido da Marta.|Ele é marido da Marta.|O marido.|Marido.|É o marido.|Ele é o marido.|É marido dela.|O Walker é o marido dela."></span></p>
      <p><span class="pt">Quantos anos o Anderson tem?</span> <span class="aukko" data-oikea="Ele tem quarenta e cinco anos.|Tem quarenta e cinco anos.|Quarenta e cinco anos.|O Anderson tem quarenta e cinco anos.|Quarenta e cinco.|Ele tem 45 anos.|Tem 45 anos.|45 anos.|O Anderson tem 45 anos.|45|Ele tem quarenta e cinco.|Tem quarenta e cinco.|O Anderson tem quarenta e cinco.|Ele tem 45.|Tem 45.|O Anderson tem 45."></span></p>
      <p><span class="pt">A Maia é a filha ou a irmã da Marta?</span> <span class="aukko" data-oikea="É a filha dela.|É a filha da Marta.|A filha.|A filha dela.|A filha da Marta.|É a filha.|Ela é a filha da Marta.|Ela é a filha dela.|Ela é a filha.|É filha dela.|É filha da Marta.|Ela é filha da Marta.|Filha.|É filha.|Ela é filha.|Ela é filha dela."></span></p>
      <p>Mikä on Kouvosen lahja? Kirjoita listan sanoin: <span class="aukko" data-oikea="um trem pro carro|um trem para o carro|Um trem pro carro, uai!|Um trem para o carro, uai!|É um trem pro carro.|É um trem para o carro.|É um trem pro carro, uai!|É um trem para o carro, uai!"></span></p>
    </div>
  </div>
</section>

<!-- O9 Ääntäminen: kysymyksen intonaatio → T9 -->
<section class="osio">
  <h2>Ääntäminen: kysymyksen intonaatio</h2>
  <p>Suomessa kysymyksen tunnistaa -ko- tai -kö-päätteestä. Portugalissa kyllä–ei-kysymyksen sanat ovat samat kuin väitteessä; ero kuuluu vain sävelkulussa.</p>
  <div class="saanto">
    <h3>1. Kyllä–ei-kysymys: ääni nousee lopussa</h3>
    <ul class="esim">
      <li class="s">Você tem irmãos?</li>
      <li class="s">Esta é a sua irmã?</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>2. Väite: ääni laskee lopussa</h3>
    <ul class="esim">
      <li class="s">Eu tenho um irmão.</li>
      <li class="s">Esta é a minha irmã.</li>
    </ul>
  </div>
  <p>Lyhyt <span class="pt">né?</span> lauseen lopussa (”eikö niin?”) nostaa äänen. Kirjoita kysymysmerkki: vain se erottaa kirjoitetun kysymyksen väitteestä.</p>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle data-loppu="tarkka">
    <h3>9. Sanelu: kysymys vai väite?</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause. Laita loppuun ? tai . sen mukaan, nouseeko ääni vai laskeeko se.</p>
    <div class="sanelu" data-puhu="O seu irmão tem carro?"></div>
    <div class="sanelu" data-puhu="Esse carro é dele?"></div>
    <div class="sanelu" data-puhu="Esta é a minha avó."></div>
  </div>
</section>

<!-- O10 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você tem irmãos?</span></summary>
      <p class="s" data-fi="On kyllä. Minulla on yksi veli.">Tenho, sim. Eu tenho um irmão.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Quantos anos você tem?</span></summary>
      <p class="s" data-puhu="Eu tenho trinta anos." data-fi="Olen … -vuotias (oma ikäsi).">Eu tenho … anos.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você é casado?</span></summary>
      <p class="s" data-fi="En. Minulla on tyttöystävä.">Não. Eu tenho namorada.</p>
    </details>
  </div>
</section>

<section class="osio" data-ei-sivulle data-paikka="sornainen-vaasanaukio">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l05">
      <li>Osaan esitellä perheeni.</li>
      <li>Osaan kertoa ikäni.</li>
      <li>Osaan valita omistussanan oikein.</li>
      <li>Osaan kiittää rennosti ja ottaa osaa.</li>
    </ul>
  </div>

  <div class="kotitehtava" data-id="l05">
    <h3>Kotitehtävä</h3>
    <p>Kirjoita kuusi lausetta omasta perheestäsi: keitä siihen kuuluu (<span class="pt">Eu tenho…</span>) ja kuinka vanha joku on (<span class="pt">… tem … anos</span>). Käytä ainakin kahta omistussanaa ja sanaa <span class="pt">este</span> tai <span class="pt">esta</span>.</p>
    <details class="malli"><summary>Mallivastaus (Jay)</summary>
      <p class="s" data-fi="Minulla on äiti ja veli.">Eu tenho uma mãe e um irmão.</p>
      <p class="s" data-fi="Tässä on äitini. Hänen nimensä on Purjo.">Esta é a minha mãe. O nome dela é Purjo.</p>
      <p class="s" data-fi="Tässä on veljeni. Hänen nimensä on Kouvonen.">Este é o meu irmão. O nome dele é Kouvonen.</p>
      <p class="s" data-fi="Hänen (Maian) perheensä on Belo Horizontessa.">A família dela está em Belo Horizonte.</p>
    </details>
  </div>
</section>
`,

  /* Treino (#l05-treino, G7): 30 kohdetta jakson sanoista (ter 5, ikä 2, omistus ja osoitus 7, sanapankit 4 + 5,
     mitä sanot 5, sanelu 2) ja kertaus 10 (l04 ja l02) = 40. Kaikki kirjoitetaan. Oppitunnilta tänne (ylivuotojärjestys
     1–4 ja G6): sukupuu, teemasanasto, intonaation sääntö 3, sanelu ”A Marta é a mulher do Walker.”, T5:n ”Essa é a
     Marta…” ja kulttuuriosio. */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 4 ja 2 sanoja.</p>

<section class="osio">
  <h2>Jakso 5: perhe, ter ja omistussanat</h2>
  <h3>Sukupuu: kuka on kuka?</h3>
  <p class="ohje">Napauta henkilöä: kuulet, miten Jay (tai Maia) esittelee hänet. Vaihda puhujaa ylhäältä: omistussana muuttuu. Jaylle Purjo on <span class="pt">a minha mãe</span>, Maialle <span class="pt">a mãe do Jay</span>.</p>
  <div class="sukupuu" data-nakokulmat="jay,maia">
    <div class="sp-rivi">
      <div class="sp-perhe">
        <span data-hahmo="pertti" data-nimi="Pertti" data-suku="m" data-jay="o meu pai|isäni" data-maia="o pai do Jay|Jayn isä" data-kuollut></span>
        <span data-hahmo="purjo" data-nimi="Purjo" data-suku="f" data-jay="a minha mãe|äitini" data-maia="a mãe do Jay|Jayn äiti"></span>
      </div>
      <div class="sp-perhe">
        <span data-hahmo="walker" data-nimi="Walker" data-suku="m" data-jay="o pai da Maia|Maian isä" data-maia="o meu pai|isäni"></span>
        <span data-hahmo="marta" data-nimi="Marta" data-suku="f" data-jay="a mãe da Maia|Maian äiti" data-maia="a minha mãe|äitini"></span>
      </div>
    </div>
    <div class="sp-rivi">
      <div class="sp-perhe">
        <span data-hahmo="kouvonen" data-nimi="Kouvonen" data-suku="m" data-jay="o meu irmão|veljeni" data-maia="o irmão do Jay|Jayn veli"></span>
        <span data-hahmo="jay" data-nimi="Jay" data-suku="m" data-jay="|" data-maia="o meu namorado|poikaystäväni"></span>
      </div>
      <div class="sp-perhe">
        <span data-hahmo="maia" data-nimi="Maia" data-suku="f" data-jay="a minha namorada|tyttöystäväni" data-maia="|"></span>
        <span data-hahmo="anderson" data-nimi="Anderson" data-suku="m" data-jay="o irmão da Maia|Maian veli" data-maia="o meu irmão|veljeni"></span>
      </div>
    </div>
  </div>
  <div class="teema" data-otsikko="Perhe (kertaus)" data-sanat="família,mãe,pai,irmão,irmã,filho,filha,avô,avó,tio,tia,primo,prima,marido,mulher,namorado,namorada"></div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Verbi ter</h3>
    <p class="ohje">Kirjoita verbin <span class="pt">ter</span> oikea muoto. Tekijä on aina lauseessa.</p>
    <div class="aukot">
      <p><span class="pt">Vocês</span> <span class="aukko" data-oikea="têm"></span> <span class="pt">filhos?</span></p>
      <p><span class="pt">A gente</span> <span class="aukko" data-oikea="tem"></span> <span class="pt">um amigo em Belo Horizonte.</span></p>
      <p><span class="pt">Eu não</span> <span class="aukko" data-oikea="tenho"></span> <span class="pt">irmãos.</span></p>
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="temos"></span> <span class="pt">dois primos em Belo Horizonte.</span></p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="tem"></span> <span class="pt">um irmão.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Ikä: käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="Quantos anos você tem?|Quantos anos cê tem?|Você tem quantos anos?|Cê tem quantos anos?"><p class="fi">Kuinka vanha olet?</p><p class="s" data-fi="Kuinka vanha olet?">Quantos anos você tem?</p></div>
    <div class="kaanna" data-oikea="Eu tenho trinta anos.|Tenho trinta anos.|Eu tenho 30 anos.|Tenho 30 anos."><p class="fi">Olen 30-vuotias.</p><p class="s" data-fi="Olen 30-vuotias.">Eu tenho trinta anos.</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Kenen? Tämä vai tuo?</h3>
    <p class="ohje">Kirjoita omistussana tai <span class="pt">este</span> / <span class="pt">esse</span>. Sulkeissa on omistaja tai vihje. ”Tämä” on <span class="pt">este</span> tai <span class="pt">esse</span>, ”tuo” on <span class="pt">esse</span>.</p>
    <div class="aukot">
      <p><span class="pt">O</span> <span class="aukko" data-oikea="seu"></span> <span class="pt">irmão está no carro?</span> (sinun)</p>
      <p><span class="pt">A</span> <span class="aukko" data-oikea="nossa"></span> <span class="pt">família é de Belo Horizonte.</span> (meidän)</p>
      <p><span class="pt">As</span> <span class="aukko" data-oikea="minhas"></span> <span class="pt">tias são brasileiras.</span> (minun)</p>
      <p><span class="pt">O celular</span> <span class="aukko" data-oikea="dele"></span> <span class="pt">está no carro.</span> (hänen: Kouvosen)</p>
      <p><span class="pt">A mãe</span> <span class="aukko" data-oikea="dela"></span> <span class="pt">é a Marta.</span> (hänen: Maian)</p>
      <p><span class="aukko" data-oikea="Este|Esse"></span> <span class="pt">é o meu primo.</span> (tämä)</p>
      <p><span class="aukko" data-oikea="Essa"></span> <span class="pt">é a Marta, a mãe da Maia.</span> (tuo, nainen)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Suku</h3>
    <p class="ohje">Kirjoita sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="avô, tia, primo, família, irmã">
      <p><span class="pt">O pai da minha mãe é o meu</span> <span class="aukko" data-oikea="avô"></span>.</p>
      <p><span class="pt">A irmã do meu pai é a minha</span> <span class="aukko" data-oikea="tia"></span>.</p>
      <p><span class="pt">O filho do meu tio é o meu</span> <span class="aukko" data-oikea="primo"></span>.</p>
      <p><span class="pt">A</span> <span class="aukko" data-oikea="família"></span> <span class="pt">da Maia está em Belo Horizonte.</span> (perhe)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Puoliso, ystävä ja kännykkä</h3>
    <p class="ohje">Kirjoita sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="casada, amigo, namorado, mulher, celular, marido">
      <p><span class="pt">A Marta é</span> <span class="aukko" data-oikea="casada"></span> <span class="pt">com o Walker.</span></p>
      <p><span class="pt">O Jay é o</span> <span class="aukko" data-oikea="namorado"></span> <span class="pt">da Maia.</span> (poikaystävä)</p>
      <p><span class="pt">O Jay é</span> <span class="aukko" data-oikea="amigo"></span> <span class="pt">do Anderson.</span> (ystävä)</p>
      <p><span class="pt">O Walker é casado. A Marta é a</span> <span class="aukko" data-oikea="mulher"></span> <span class="pt">dele.</span> (vaimo)</p>
      <p><span class="pt">O</span> <span class="aukko" data-oikea="celular"></span> <span class="pt">está na mão dele.</span> (kännykkä)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Täydennä keskustelu</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus. Vihje on sulkeissa.</p>
    <div class="aukot">
      <p>– <span class="pt">Aqui está o seu café, Jay.</span> – <span class="aukko" data-oikea="Valeu"></span><span class="pt">, sô!</span> (rento kiitos)</p>
      <p>– <span class="pt">O meu pai morreu.</span> – <span class="aukko" data-oikea="Sinto muito"></span>. (osanotto)</p>
      <p>– <span class="aukko" data-oikea="Uai, sô"></span><span class="pt">! Que trem é esse?</span> (”No kuule!”)</p>
      <p>– <span class="pt">Jay, cê pode falar?</span> – <span class="aukko" data-oikea="Agora não"></span><span class="pt">, tô no trabalho.</span> (ei nyt)</p>
      <p>– <span class="pt">A Maia é</span> <span class="aukko" data-oikea="casada"></span><span class="pt">?</span> – <span class="pt">Não, ela tem namorado.</span> (naimisissa)</p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Ääntäminen: kysymyssana alussa</h2>
  <div class="saanto">
    <h3>Kysymyssanalla alkava kysymys: ääni laskee</h3>
    <ul class="esim">
      <li class="s">Quantos anos você tem?</li>
      <li class="s">Quantos irmãos você tem?</li>
    </ul>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-loppu="tarkka">
    <h3>7. Sanelu: kysymys vai väite?</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause. Laita loppuun ? tai . (kysymyssanalla alkava kysymys saa ?-merkin, vaikka ääni laskee).</p>
    <div class="sanelu" data-puhu="Quantos filhos a senhora tem?"></div>
    <div class="sanelu" data-puhu="A Marta é a mulher do Walker."></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 4 ja 2</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>8. Kahvilassa</h3>
    <p class="ohje">Kirjoita puuttuva sana. Sulkeissa on perusmuoto tai vihje.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="falo"></span> <span class="pt">um pouco de português.</span> (falar)</p>
      <p><span class="pt">Moço, a</span> <span class="aukko" data-oikea="conta"></span><span class="pt">, por favor.</span> (lasku)</p>
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="gosta"></span> <span class="pt">de café?</span> (gostar)</p>
      <p><span class="pt">Um cafezinho custa cinco</span> <span class="aukko" data-oikea="reais"></span>. (Brasilian raha)</p>
    </div>
    <div class="kaanna" data-oikea="Eu pago com cartão.|Pago com cartão.|Eu pago no cartão.|Pago no cartão.|Pago com o cartão.|Eu pago com o cartão."><p class="fi">Maksan kortilla.</p><p class="s" data-fi="Maksan kortilla.">Eu pago com cartão.</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>9. Missä, minne ja milloin</h3>
    <p class="ohje">Kirjoita puuttuva sana. Sulkeissa on perusmuoto tai vihje.</p>
    <div class="aukot">
      <p><span class="pt">Em Belo Horizonte a gente</span> <span class="aukko" data-oikea="vai"></span> <span class="pt">comer pão de queijo.</span> (ir)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="tô|estou"></span> <span class="pt">cansado.</span> (estar, puhekieli)</p>
      <p><span class="pt">Onde</span> <span class="aukko" data-oikea="fica|é|está|tá"></span> <span class="pt">o metrô?</span> (sijaita)</p>
      <p><span class="pt">Vou</span> <span class="aukko" data-oikea="pra"></span> <span class="pt">casa.</span> (minne?, puhekieli)</p>
      <p><span class="pt">Até</span> <span class="aukko" data-oikea="amanhã"></span>! (huomenna)</p>
    </div>
  </div>
</section>

<!-- O11 Kulttuuri (ylivuotojärjestys 1: oppitunnilta Treinon loppuun luettavaksi) -->
<aside class="kulttuuri" data-paikka="belo-horizonte-panoraama">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Brasilialainen perhe</h3>
  <p><span class="ryhma" data-hahmot="walker,marta,anderson,maia,jay"></span></p>
  <p>Brasiliassa perheeseen kuuluvat usein myös isovanhemmat, tädit, sedät ja serkut. Monessa perheessä viikon tärkein tapahtuma on yhteinen sunnuntailounas, <span class="pt">almoço de domingo</span>, johon koko suku kokoontuu. Isovanhempia kutsutaan puheessa <span class="pt">vô</span> ja <span class="pt">vó</span>.</p>
  <p>Lapset sanovat <span class="pt">tio</span> ja <span class="pt">tia</span> myös vanhempiensa ystäville ja naapureille, vaikka nämä eivät ole sukua. Kummisetä on <span class="pt">padrinho</span> ja kummitäti <span class="pt">madrinha</span>.</p>
</aside>
`
});
