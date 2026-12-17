/* Jakso 15: Jouluaatto Maian vanhempien luona. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l15, ”Tottakain arvio l15” ja liite; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l15): opetuslohkot O1–O8, kunkin perässä tehtävä T1–T7 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogin 22 äänitettyä repliikkiä ennallaan; kaksi uutta repliikkiä (Marta, Jay) Jayn
   repliikin ”Que ceia linda!” jälkeen. Käskymuoto: kohtelias (venha) ja puhe (vem); jokainen taivutusaukko kertoo,
   kumpaa kysytään, ja koko lauseen avaimet hyväksyvät molemmat. meia-noite ja seja bem-vindo ovat kuplia, eivät
   opetettuja sanoja: ne eivät ole vastauksissa. Tiukka G3: vem cá -kohteissa vihje ”tänne = cá” (ei aqui-vaihtoehtoja),
   amigo oculto -kohteissa vihje (ei amigo secreto -vaihtoehtoa), fica à vontade -aukoissa tyyli ”puhe”. */
Kurssi.lisaa({
  id: 'l15',
  lyhyt: '15',
  jakso: 'Jakso 15',
  otsikko: 'Koti ja juhla: epäsäännöllinen käskymuoto',
  lahde: 'Aihe: koti, pöytä ja joulu · Kielioppi: käskymuodot (epäsäännölliset) · Ääntäminen: lauseen intonaatio',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, kotona Belo Horizontessa' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, opettelee portugalia' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti, eläkkeellä oleva sosiaalityöntekijä; kerää joulukoristeita' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä, eläkkeellä oleva professori' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli; osaa laskea, kattaa pöydän ja auttaa mielellään' }
  },

  aiheet: ['koti', 'vapaa', 'ruoka', 'tunteet'],
  uudistettu: true,

  /* Jäädytetyt 23 sanaa (UUDISTUS_TREMBAO_SANAT.md l15). */
  sanasto: [
    'vem cá', 'pode deixar', 'fica à vontade', 'cuidado', 'cadeira', 'cama', 'geladeira', 'tomada', 'prato', 'copo',
    'garfo', 'faca', 'colher', 'lavar', 'ceia', 'farofa', 'que delícia', 'satisfeito', 'igualmente', 'amigo oculto',
    'mesa', 'varanda', 'sobremesa'
  ],

  sanat: {
    // uudistus 14.12.2026: jakson uudet avaimet (ei aiemmin kurssissa)
    'vem cá': { fi: 'tule tänne!', aa: 'VẼI KA', ipa: '[ˈvẽj ˈka]', sl: 'ilmaus, käskymuoto (puhe)', huom: 'verbin {vir} puheen käsky + {cá} (tänne); kohteliaasti ”venha cá”' },
    'pode deixar': { fi: 'hoidan sen!; anna olla, minä teen', aa: 'PO-di dei-SHAH', ipa: '[ˈpɔdʒi dejˈʃah]', sl: 'ilmaus', huom: 'vastaus pyyntöön; {poder} + {deixar}' },
    'deixar': { fi: 'jättää; antaa (jonkun tehdä)', aa: 'dei-SHAH', ipa: '[dejˈʃah]', sl: 'verbi, perusmuoto', huom: '”Pode deixar!” = hoidan sen!' },
    'fica à vontade': { fi: 'ole kuin kotonasi!', aa: 'FI-ka a võ-TA-di', ipa: '[ˈfikɐ a võˈtadʒi]', sl: 'ilmaus, käskymuoto (puhe)', huom: 'kohteliaasti ”fique à vontade”, monelle ”{fiquem} à vontade”; {à vontade} = vapaasti, kotoisasti' },
    'cuidado': { fi: 'varo!, varovasti!; varovaisuus', aa: 'kui-DA-du', ipa: '[kujˈdadu]', sl: 'huudahdus; substantiivi, maskuliini', huom: '”Tenha cuidado!” = ole varovainen! ({tenha}, verbi {ter})' },
    'cadeira': { fi: 'tuoli', aa: 'ka-DEI-ra', ipa: '[kaˈdejɾɐ]', sl: 'substantiivi, feminiini', huom: 'espanjan ansa: espanjan cadera = lonkka' },
    'tomada': { fi: 'pistorasia', aa: 'to-MA-da', ipa: '[toˈmadɐ]', sl: 'substantiivi, feminiini', huom: '”Onde tem uma tomada?” = missä on pistorasia?' },
    'faca': { fi: 'veitsi', aa: 'FA-ka', ipa: '[ˈfakɐ]', sl: 'substantiivi, feminiini' },
    'facas': { fi: 'veitset', aa: 'FA-kas', ipa: '[ˈfakɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {faca}' },
    'copos': { fi: 'juomalasit', aa: 'KO-pus', ipa: '[ˈkɔpus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {copo}' },
    'garfos': { fi: 'haarukat', aa: 'GAH-fus', ipa: '[ˈɡahfus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {garfo}' },
    'colheres': { fi: 'lusikat', aa: 'ko-LJE-ris', ipa: '[koˈʎɛɾis]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {colher}' },
    'lavar': { fi: 'pestä', aa: 'la-VAH', ipa: '[laˈvah]', sl: 'verbi, perusmuoto', huom: 'säännöllinen -ar-verbi: eu {lavo}, você {lava}; ”lavar os pratos” = tiskata' },
    'lavo': { fi: 'minä pesen', aa: 'LA-vu', ipa: '[ˈlavu]', sl: 'verbi {lavar}', huom: '”Eu lavo os pratos.” = minä tiskaan' },
    'lava': { fi: 'pesee; pese! (puhekielen käsky)', aa: 'LA-va', ipa: '[ˈlavɐ]', sl: 'verbi {lavar}' },
    'satisfeito': { fi: 'kylläinen, täynnä (ruoasta); tyytyväinen', aa: 'sa-tsis-FEI-tu', ipa: '[satʃisˈfejtu]', sl: 'adjektiivi', huom: '”Tô satisfeito, obrigado.” = olen täynnä, kiitos. Nainen sanoo {satisfeita}' },
    'satisfeita': { fi: 'kylläinen, täynnä (nainen)', aa: 'sa-tsis-FEI-ta', ipa: '[satʃisˈfejtɐ]', sl: 'adjektiivi, feminiini', huom: 'perusmuoto {satisfeito}' },
    'sobremesa': { fi: 'jälkiruoka', aa: 'so-bri-ME-za', ipa: '[sobɾiˈmezɐ]', sl: 'substantiivi, feminiini', huom: 'espanjan ansa: espanjan sobremesa on ruoan jälkeinen jutteluhetki' },
    'noite de natal': { fi: 'jouluaatto, jouluaaton ilta', aa: 'NOI-tsi di na-TAU', ipa: '[ˈnojtʃi dʒi naˈtaw]', sl: 'ilmaus' },
    'já trago': { fi: 'tuon heti!', aa: 'ZHA TRA-gu', ipa: '[ˈʒa ˈtɾaɡu]', sl: 'ilmaus', huom: '{já} = heti; {trago} = minä tuon' },
    'já vou': { fi: 'tulen heti!', aa: 'ZHA VOU', ipa: '[ˈʒa ˈvow]', sl: 'ilmaus', huom: '{já} = heti; {vou} = minä menen' },
    'pronto': { fi: 'valmis', aa: 'PRÕ-tu', ipa: '[ˈpɾõtu]', sl: 'adjektiivi', huom: 'feminiini {pronta}; huudahduksena ”Pronto!” = valmista!' },
    'árvore': { fi: 'puu; (jouluna) joulukuusi', aa: 'AH-vo-ri', ipa: '[ˈahvoɾi]', sl: 'substantiivi, feminiini', huom: '{árvore de natal} = joulukuusi' },
    'cena': { fi: 'kohtaus (elokuvan, näytelmän)', aa: 'SE-na', ipa: '[ˈsenɐ]', sl: 'substantiivi, feminiini', huom: 'espanjan ansa: espanjan cena = illallinen; portugaliksi jouluillallinen on {ceia}' },
    'filme': { fi: 'elokuva', aa: 'FIU-mi', ipa: '[ˈfiwmi]', sl: 'substantiivi, maskuliini' },
    'gentil': { fi: 'kiltti, ystävällinen', aa: 'zhẽ-TSIU', ipa: '[ʒẽˈtʃiw]', sl: 'adjektiivi', huom: 'monikko {gentis}' },
    'um cadim': { fi: 'vähän, pikkuisen (Minas)', aa: 'ũ ka-DĨ', ipa: '[ũ kaˈdʒĩ]', sl: 'ilmaus, puhekieli', huom: 'Minas: sama kuin ”um pouquinho”; ”um cadim de farofa” = vähän farofaa' },
    'cadim': { fi: 'vähän (Minas, ilmauksessa ”um cadim”)', aa: 'ka-DĨ', ipa: '[kaˈdʒĩ]', sl: 'substantiivi, puhekieli', huom: 'Minas: lyhentynyt sanasta ”cadinho”' },
    'bateria': { fi: 'akku; rummut', aa: 'ba-te-RI-a', ipa: '[bateˈɾiɐ]', sl: 'substantiivi, feminiini', huom: '”tá sem bateria” = akku on loppu' },
    'pudim': { fi: 'vanukas (usein karamellivanukas)', aa: 'pu-DĨ', ipa: '[puˈdʒĩ]', sl: 'substantiivi, maskuliini' },
    // vanhan sivun avaimet (kupla säilyy muille sivuille ja Treinon tekstille)
    'toque': { fi: 'soita! (käskymuoto)', aa: 'TO-ki', ipa: '[ˈtɔki]', sl: 'verbi {tocar}, käskymuoto', huom: '”não toque” = älä soita' },
    'dezembro': { fi: 'joulukuu', aa: 'de-ZẼ-bru', ipa: '[deˈzẽbɾu]', sl: 'substantiivi, maskuliini' },
    'cheia': { fi: 'täynnä (feminiinisanan edellä)', aa: 'SHEI-a', ipa: '[ˈʃejɐ]', sl: 'adjektiivi', huom: 'maskuliini ”cheio”' },
    'enfeite': { fi: 'koriste', aa: 'ẽ-FEI-tsi', ipa: '[ẽˈfejtʃi]', sl: 'substantiivi, maskuliini' },
    'enfeites': { fi: 'koristeet', aa: 'ẽ-FEI-tsis', ipa: '[ẽˈfejtʃis]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {enfeite}' },
    'tome': { fi: 'ota! (käskymuoto)', aa: 'TÕ-mi', ipa: '[ˈtõmi]', sl: 'verbi {tomar}, käskymuoto', huom: 'tome cuidado = ole varovainen; puheessa myös {toma}' },
    'traga': { fi: 'tuo! (käskymuoto)', aa: 'TRA-ga', ipa: '[ˈtɾaɡɐ]', sl: 'verbi {trazer}, käskymuoto', huom: 'eu trago → traga' },
    'tragam': { fi: 'tuokaa! (monikko)', aa: 'TRA-gãu', ipa: '[ˈtɾaɡɐ̃w]', sl: 'verbi {trazer}, käskymuoto' },
    'trago': { fi: 'minä tuon', aa: 'TRA-gu', ipa: '[ˈtɾaɡu]', sl: 'verbi {trazer}', huom: '”Já trago!” = tuon heti!' },
    'traz': { fi: 'tuo; tuo! (puhekielen käsky)', aa: 'TRAS', ipa: '[tɾas]', sl: 'verbi {trazer}' },
    'cadeiras': { fi: 'tuolit', aa: 'ka-DEI-ras', ipa: '[kaˈdejɾɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {cadeira}' },
    'varanda': { fi: 'parveke, veranta', aa: 'va-RÃ-da', ipa: '[vaˈɾɐ̃dɐ]', sl: 'substantiivi, feminiini' },
    'ponha': { fi: 'laita! (käskymuoto)', aa: 'PÕ-nja', ipa: '[ˈpõɲɐ]', sl: 'verbi {pôr}, käskymuoto', huom: 'eu ponho → ponha' },
    'ponho': { fi: 'minä laitan', aa: 'PÕ-nju', ipa: '[ˈpõɲu]', sl: 'verbi {pôr}' },
    'põe': { fi: 'laittaa; laita! (puhekieli)', aa: 'PÕI', ipa: '[põj]', sl: 'verbi {pôr}' },
    'prato': { fi: 'lautanen; ruokalaji', aa: 'PRA-tu', ipa: '[ˈpɾatu]', sl: 'substantiivi, maskuliini' },
    'pratos': { fi: 'lautaset', aa: 'PRA-tus', ipa: '[ˈpɾatus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {prato}' },
    'quantos': { fi: 'kuinka monta (maskuliinin monikko)', aa: 'KUÃ-tus', ipa: '[ˈkwɐ̃tus]', sl: 'kysymyssana', huom: 'perusmuoto {quanto}' },
    'conte': { fi: 'laske! kerro! (käskymuoto)', aa: 'KÕ-tsi', ipa: '[ˈkõtʃi]', sl: 'verbi {contar}, käskymuoto' },
    'venha': { fi: 'tule! (käskymuoto)', aa: 'VẼ-nja', ipa: '[ˈvẽɲɐ]', sl: 'verbi {vir}, käskymuoto', huom: 'eu venho → venha. ”Venha cá!” = tule tänne!' },
    'venham': { fi: 'tulkaa! (monikko)', aa: 'VẼ-njãu', ipa: '[ˈvẽɲɐ̃w]', sl: 'verbi {vir}, käskymuoto' },
    'venho': { fi: 'minä tulen', aa: 'VẼ-nju', ipa: '[ˈvẽɲu]', sl: 'verbi {vir}' },
    'ceia': { fi: 'ilta-ateria; jouluillallinen', aa: 'SE-ia', ipa: '[ˈsejɐ]', sl: 'substantiivi, feminiini', huom: 'ei ”cena” (se on kohtaus)' },
    'ceia de natal': { fi: 'jouluillallinen, jouluaaton ateria', aa: 'SE-ia di na-TAU', ipa: '[ˈsejɐ dʒi naˈtaw]', sl: 'ilmaus' },
    'faça': { fi: 'tee! (käskymuoto)', aa: 'FA-sa', ipa: '[ˈfasɐ]', sl: 'verbi {fazer}, käskymuoto', huom: 'eu faço → faça' },
    'façam': { fi: 'tehkää! (monikko)', aa: 'FA-sãu', ipa: '[ˈfasɐ̃w]', sl: 'verbi {fazer}, käskymuoto' },
    'faço': { fi: 'minä teen', aa: 'FA-su', ipa: '[ˈfasu]', sl: 'verbi {fazer}' },
    'salada': { fi: 'salaatti', aa: 'sa-LA-da', ipa: '[saˈladɐ]', sl: 'substantiivi, feminiini' },
    'geólogo': { fi: 'geologi', aa: 'zhe-O-lo-gu', ipa: '[ʒeˈɔloɡu]', sl: 'substantiivi, maskuliini', huom: 'nainen ”geóloga”' },
    'cozinheiro': { fi: 'kokki', aa: 'ko-zĩ-NJEI-ru', ipa: '[kozĩˈɲejɾu]', sl: 'substantiivi, maskuliini', huom: 'nainen ”cozinheira”' },
    'seja': { fi: 'ole! (käskymuoto)', aa: 'SE-zha', ipa: '[ˈseʒɐ]', sl: 'verbi {ser}, käskymuoto', huom: '”Seja bem-vindo!” = tervetuloa!' },
    'sejam': { fi: 'olkaa! (monikko)', aa: 'SE-zhãu', ipa: '[ˈseʒɐ̃w]', sl: 'verbi {ser}, käskymuoto' },
    'trabalha': { fi: 'tekee työtä', aa: 'tra-BA-lja', ipa: '[tɾaˈbaʎɐ]', sl: 'verbi {trabalhar}' },
    'dê': { fi: 'anna! (käskymuoto)', aa: 'DE', ipa: '[de]', sl: 'verbi {dar}, käskymuoto', huom: '”Me dê!” = anna minulle!' },
    'deem': { fi: 'antakaa! (monikko)', aa: 'DE-ẽi', ipa: '[ˈdeẽj]', sl: 'verbi {dar}, käskymuoto' },
    'tenha': { fi: 'käskymuoto verbistä ter: ”tenha cuidado” = ole varovainen', aa: 'TẼ-nja', ipa: '[ˈtẽɲɐ]', sl: 'verbi {ter}, käskymuoto', huom: '”Tenha cuidado!” = ole varovainen!' },
    'pronta': { fi: 'valmis (feminiinisanan edellä)', aa: 'PRÕ-ta', ipa: '[ˈpɾõtɐ]', sl: 'adjektiivi', huom: 'maskuliini {pronto}' },
    'sentem': { fi: 'istukaa! (monikko)', aa: 'SẼ-tẽi', ipa: '[ˈsẽtẽj]', sl: 'verbi {sentar-se}', huom: 'puhekielessä ilman ”se”-sanaa' },
    'fiquem': { fi: 'pysykää! (monikko)', aa: 'FI-kẽi', ipa: '[ˈfikẽj]', sl: 'verbi {ficar}, käskymuoto', huom: '”Fiquem à vontade!” = olkaa kuin kotonanne!' },
    'linda': { fi: 'kaunis (feminiinisanan edellä)', aa: 'LĨ-da', ipa: '[ˈlĩdɐ]', sl: 'adjektiivi', huom: 'maskuliini {lindo}' },
    'meia-noite': { fi: 'keskiyö', aa: 'MEI-a-NOI-tsi', ipa: '[ˈmejaˈnojtʃi]', sl: 'substantiivi, feminiini' },
    'presente': { fi: 'lahja; nykyhetki', aa: 'pre-ZẼ-tsi', ipa: '[pɾeˈzẽtʃi]', sl: 'substantiivi, maskuliini' },
    'presentes': { fi: 'lahjat', aa: 'pre-ZẼ-tsis', ipa: '[pɾeˈzẽtʃis]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {presente}' },
    'vá': { fi: 'mene! (käskymuoto)', aa: 'VA', ipa: '[va]', sl: 'verbi {ir}, käskymuoto', huom: '”Vá à cozinha!” = mene keittiöön!' },
    'vão': { fi: 'he menevät, te menette; menkää!; aikovat (perusmuodon edellä)', aa: 'VÃU', ipa: '[vɐ̃w]', sl: 'verbi {ir}', huom: 'myös monikon käsky' },
    'diga': { fi: 'sano! (käskymuoto)', aa: 'DI-ga', ipa: '[ˈdʒiɡɐ]', sl: 'verbi {dizer}, käskymuoto', huom: 'eu digo → diga' },
    'digam': { fi: 'sanokaa! (monikko)', aa: 'DI-gãu', ipa: '[ˈdʒiɡɐ̃w]', sl: 'verbi {dizer}, käskymuoto' },
    'sirva': { fi: 'tarjoile! (käskymuoto)', aa: 'SIH-va', ipa: '[ˈsihvɐ]', sl: 'verbi {servir}, käskymuoto', huom: 'eu sirvo → sirva' },
    'sirvo': { fi: 'minä tarjoilen', aa: 'SIH-vu', ipa: '[ˈsihvu]', sl: 'verbi {servir}' },
    'sirva-se': { fi: 'ota ruokaa! (käskymuoto + ”itsesi”)', aa: 'SIH-va-si', ipa: '[ˈsihvasi]', sl: 'käskymuoto', huom: 'kohtelias kehotus pöydässä' },
    'sirvam-se': { fi: 'ottakaa ruokaa! (monikko)', aa: 'SIH-vãu-si', ipa: '[ˈsihvɐ̃wsi]', sl: 'käskymuoto', huom: 'kohtelias kehotus pöydässä' },
    'à vontade': { fi: 'kotoisasti, vapaasti', aa: 'a võ-TA-di', ipa: '[a võˈtadʒi]', sl: 'ilmaus', huom: '”Fica à vontade!” = ole kuin kotonasi!' },
    'vontade': { fi: 'tahto, halu', aa: 'võ-TA-di', ipa: '[võˈtadʒi]', sl: 'substantiivi, feminiini' },
    'seja bem-vindo': { fi: 'ole tervetullut (miehelle)', aa: 'SE-zha bẽi-VĨ-du', ipa: '[ˈseʒɐ bẽjˈvĩdu]', sl: 'ilmaus', huom: 'naiselle ”seja bem-vinda”' },
    'igualmente': { fi: 'samoin', aa: 'i-guau-MẼ-tsi', ipa: '[iɡwawˈmẽtʃi]', sl: 'adverbi', huom: 'vastaus toivotukseen: ”Obrigado, igualmente!”' },
    'todos': { fi: 'kaikki (maskuliinin monikko)', aa: 'TO-dus', ipa: '[ˈtodus]', sl: 'pronomini', huom: 'feminiini ”todas”' },
    'ajudem': { fi: 'auttakaa! (monikko)', aa: 'a-ZHU-dẽi', ipa: '[aˈʒudẽj]', sl: 'verbi {ajudar}, käskymuoto' },
    'esqueça': { fi: 'unohda! (käskymuoto)', aa: 'es-KE-sa', ipa: '[esˈkesɐ]', sl: 'verbi {esquecer}, käskymuoto', huom: '”Não esqueça!” = älä unohda!' },
    'gentis': { fi: 'kilttejä (monikko)', aa: 'zhẽ-TSIS', ipa: '[ʒẽˈtʃis]', sl: 'adjektiivi', huom: 'yksikkö {gentil}' },
    'quartos': { fi: 'makuuhuoneet', aa: 'KUAH-tus', ipa: '[ˈkwahtus]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {quarto}' },
    'sofá': { fi: 'sohva', aa: 'so-FA', ipa: '[soˈfa]', sl: 'substantiivi, maskuliini' },
    'tapete': { fi: 'matto', aa: 'ta-PE-tsi', ipa: '[taˈpetʃi]', sl: 'substantiivi, maskuliini' },
    'geladeira': { fi: 'jääkaappi', aa: 'zhe-la-DEI-ra', ipa: '[ʒelaˈdejɾɐ]', sl: 'substantiivi, feminiini' },
    'quadro': { fi: 'taulu, maalaus', aa: 'KUA-dru', ipa: '[ˈkwadɾu]', sl: 'substantiivi, maskuliini' },
    'estante': { fi: 'kirjahylly, hylly', aa: 'es-TÃ-tsi', ipa: '[esˈtɐ̃tʃi]', sl: 'substantiivi, feminiini' },
    'armário': { fi: 'kaappi', aa: 'ah-MA-riu', ipa: '[ahˈmaɾju]', sl: 'substantiivi, maskuliini' },
    'quintal': { fi: 'piha, takapiha', aa: 'kĩ-TAU', ipa: '[kĩˈtaw]', sl: 'substantiivi, maskuliini' },
    'fogão': { fi: 'liesi', aa: 'fo-GÃU', ipa: '[foˈɡɐ̃w]', sl: 'substantiivi, maskuliini' },
    'espelho': { fi: 'peili', aa: 'es-PE-lju', ipa: '[esˈpeʎu]', sl: 'substantiivi, maskuliini' },
    'garfo': { fi: 'haarukka', aa: 'GAH-fu', ipa: '[ˈɡahfu]', sl: 'substantiivi, maskuliini' },
    'colher': { fi: 'lusikka', aa: 'ko-LJEH', ipa: '[koˈʎeh]', sl: 'substantiivi, feminiini' },
    // joulu
    'natal': { fi: 'joulu', aa: 'na-TAU', ipa: '[naˈtaw]', sl: 'substantiivi, maskuliini' },
    'árvore de natal': { fi: 'joulukuusi', aa: 'AH-vo-ri di na-TAU', ipa: '[ˈahvoɾi dʒi naˈtaw]', sl: 'ilmaus' },
    'papai noel': { fi: 'Joulupukki', aa: 'pa-PAI no-EU', ipa: '[paˈpaj noˈɛw]', sl: 'nimi', huom: 'kirjaimellisesti ”isä Noel”' },
    'noel': { fi: 'Noel (joulu, Joulupukin nimessä)', aa: 'no-EU', ipa: '[noˈɛw]', sl: 'nimi' },
    'feliz natal': { fi: 'hyvää joulua', aa: 'fe-LIS na-TAU', ipa: '[feˈlis naˈtaw]', sl: 'tervehdys' },
    'boas festas': { fi: 'hyvää juhlaa, hyvää joulua ja uutta vuotta', aa: 'BO-as FES-tas', ipa: '[ˌboɐs ˈfɛstɐs]', sl: 'tervehdys' },
    'boas': { fi: 'hyviä (feminiinin monikko)', aa: 'BO-as', ipa: '[ˈboɐs]', sl: 'adjektiivi', huom: 'perusmuoto {bom}' },
    'festas': { fi: 'juhlat', aa: 'FES-tas', ipa: '[ˈfɛstɐs]', sl: 'substantiivi, feminiini, monikko', huom: 'yksikkö {festa}' },
    'pisca-pisca': { fi: 'jouluvalot, vilkkuvalot', aa: 'PIS-ka-PIS-ka', ipa: '[ˈpiskaˈpiskɐ]', sl: 'substantiivi, maskuliini' },
    'presépio': { fi: 'seimiasetelma', aa: 'pre-ZE-piu', ipa: '[pɾeˈzɛpju]', sl: 'substantiivi, maskuliini' },
    'peru': { fi: 'kalkkuna', aa: 'pe-RU', ipa: '[peˈɾu]', sl: 'substantiivi, maskuliini' },
    'farofa': { fi: 'farofa (paahdettua maniokkijauhoa)', aa: 'fa-RO-fa', ipa: '[faˈɾɔfɐ]', sl: 'substantiivi, feminiini' },
    'salpicão': { fi: 'salpicão (kanasalaatti)', aa: 'sau-pi-KÃU', ipa: '[sawpiˈkɐ̃w]', sl: 'substantiivi, maskuliini' },
    'rabanada': { fi: 'rabanada (paistettu makea leipä)', aa: 'ha-ba-NA-da', ipa: '[habaˈnadɐ]', sl: 'substantiivi, feminiini' },
    'panetone': { fi: 'panettone (italialainen joululeipä)', aa: 'pa-ne-TO-ni', ipa: '[paneˈtoni]', sl: 'substantiivi, maskuliini' },
    'bacalhau': { fi: 'suolakala, bacalhau (kuivattu turska)', aa: 'ba-ka-LJAU', ipa: '[bakaˈʎaw]', sl: 'substantiivi, maskuliini' },
    'missa': { fi: 'messu', aa: 'MI-sa', ipa: '[ˈmisɐ]', sl: 'substantiivi, feminiini' },
    'missa do galo': { fi: 'keskiyön messu (kukkomessu)', aa: 'MI-sa du GA-lu', ipa: '[ˈmisɐ du ˈɡalu]', sl: 'ilmaus', huom: 'kirjaimellisesti ”kukon messu”' },
    'amigo secreto': { fi: 'salainen ystävä (joulun lahjaleikki)', aa: 'a-MI-gu se-KRE-tu', ipa: '[aˈmiɡu seˈkɾɛtu]', sl: 'ilmaus', huom: 'sama leikki kuin {amigo oculto}; molemmat nimet ovat käytössä koko Brasiliassa' },
    'amigo oculto': { fi: 'salainen ystävä (joulun lahjaleikki)', aa: 'a-MI-gu o-KUU-tu', ipa: '[aˈmiɡu oˈkuwtu]', sl: 'ilmaus', huom: 'jokainen nostaa nimen ja antaa sille henkilölle salaa lahjan; toinen nimi {amigo secreto}' },
    'oculto': { fi: 'salattu, piilotettu', aa: 'o-KUU-tu', ipa: '[oˈkuwtu]', sl: 'adjektiivi' },
    // kielioppi (vanhan sivun sanoja)
    'veja': { fi: 'katso! (käskymuoto)', aa: 'VE-zha', ipa: '[ˈveʒɐ]', sl: 'verbi {ver}, käskymuoto', huom: 'eu vejo → veja' },
    'leia': { fi: 'lue! (käskymuoto)', aa: 'LE-ia', ipa: '[ˈlejɐ]', sl: 'verbi {ler}, käskymuoto', huom: 'eu leio → leia' },
    'ouço': { fi: 'minä kuulen', aa: 'OU-su', ipa: '[ˈowsu]', sl: 'verbi {ouvir}' },
    'ouça': { fi: 'kuuntele! (käskymuoto)', aa: 'OU-sa', ipa: '[ˈowsɐ]', sl: 'verbi {ouvir}, käskymuoto', huom: 'eu ouço → ouça' },
    'peça': { fi: 'pyydä! (käskymuoto)', aa: 'PE-sa', ipa: '[ˈpɛsɐ]', sl: 'verbi {pedir}, käskymuoto', huom: 'eu peço → peça' },
    'esteja': { fi: 'ole! (käskymuoto)', aa: 'es-TE-zha', ipa: '[esˈteʒɐ]', sl: 'verbi {estar}, käskymuoto', huom: 'poikkeus' },
    'saiba': { fi: 'tiedä! (käskymuoto)', aa: 'SAI-ba', ipa: '[ˈsajbɐ]', sl: 'verbi {saber}, käskymuoto', huom: 'poikkeus' },
    'queira': { fi: 'ole hyvä ja… (käskymuoto)', aa: 'KEI-ra', ipa: '[ˈkejɾɐ]', sl: 'verbi {querer}, käskymuoto', huom: 'poikkeus; ”queira entrar” = olkaa hyvä ja astukaa sisään' },
    'cama': { fi: 'sänky', aa: 'KÃ-ma', ipa: '[ˈkɐ̃mɐ]', sl: 'substantiivi, feminiini' },
    'corte': { fi: 'leikkaa! (käskymuoto); myös substantiivi: leikkaus, oikeus', aa: 'KOH-tsi', ipa: '[ˈkohtʃi]', sl: 'verbi {cortar}, käskymuoto', huom: 'eu corto → corte. ”Não corte a mão!” = älä leikkaa kättäsi' },
    'cortar': { fi: 'leikata', aa: 'koh-TAH', ipa: '[kohˈtah]', sl: 'verbi, perusmuoto' },
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat epäsäännölliset käskyt: <span class="pt">faça, traga, venha, seja</span> – ja puheen <span class="pt">vem cá!</span></li>
  <li>Osaat auttaa kattamisessa ja pärjätä vieraana: <span class="pt">copo, garfo, cama, tomada</span>.</li>
  <li>Osaat kehua ruokaa, kieltäytyä ja vastata toivotukseen: <span class="pt">que delícia!, tô satisfeito, igualmente</span>.</li>
</ul>
<p data-paikka="natal-bh">Belo Horizonte, 24. joulukuuta. Maian vanhempien talo on täynnä joulukoristeita, ja kaikki auttavat illallisen valmistelussa. Marta antaa ohjeita, ja Jay saa vihdoin tehtäviä.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Dialogi: A ceia de Natal</h2>
  <p class="ohje">Kuuntele ensin. Jay sekoittaa espanjan sanan: huomaatko minkä? Puhu sitten Jayn repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Belo Horizonte, 24. joulukuuta. Maian vanhempien talo on täynnä koristeita.">Belo Horizonte, 24 de dezembro. A casa dos pais da Maia está cheia de enfeites.</p>
    <p class="s" data-h="marta" data-fi="Kaikki kuulolle! Tänään on jouluaatto. Kaikki auttavat!">Gente, hoje é noite de Natal! Todo mundo ajuda!</p>
    <p class="s" data-h="marta" data-fi="Walker, tuo tuolit parvekkeelta.">Walker, traga as cadeiras da varanda.</p>
    <p class="s" data-h="walker" data-fi="Tuon heti!">Já trago!</p>
    <p class="s" data-h="marta" data-fi="Anderson, laita lautaset pöydälle, ole hyvä.">Anderson, ponha os pratos na mesa, por favor.</p>
    <p class="s" data-h="anderson" data-fi="Minä laitan! Montako lautasta?">Eu ponho! Quantos pratos?</p>
    <p class="s" data-h="marta" data-fi="Kuusi lautasta. Laske rauhassa.">Seis pratos. Conte devagar.</p>
    <p class="s" data-h="anderson" data-fi="Yksi, kaksi, kolme, neljä, viisi, kuusi. Valmis!">Um, dois, três, quatro, cinco, seis. Pronto!</p>
    <p class="s" data-h="maia" data-fi="Jay, tule tänne! Auta minua kuusen koristelussa.">Jay, venha cá! Me ajude com a árvore.</p>
    <p class="s" data-h="jay" data-fi="Tulen heti! Mihin aikaan on jouluillallinen? (virhe: espanjan ”cena”)">Já vou! Que horas é a cena de Natal?</p>
    <p class="s" data-h="marta" data-fi="Cena? Jay, ”cena” on elokuvan kohtaus. Jouluillallinen on ”ceia”!">Cena? Jay, “cena” é cena de filme. O jantar de Natal é a ceia!</p>
    <p class="s" data-h="jay" data-fi="Ai, ceia! Milloin se on?">Ah, a ceia! Quando é?</p>
    <p class="s" data-h="marta" data-fi="Kymmeneltä illalla. Tee ensin salaatti, Jay!">Às dez da noite. Primeiro, faça a salada, Jay!</p>
    <p class="s" data-h="jay" data-fi="Minäkö? Minä olen geologi, en kokki!">Eu? Eu sou geólogo, não cozinheiro!</p>
    <figure class="tarinakuva" data-tarinakuva="t16-1" data-alt="Piirros: Maian vanhempien keittiössä on ikkunan yllä värikäs köynnös ja katossa tuuletin. Maia osoittaa jääkaapin oveen kiinnitettyä listaa, ja Jay katsoo sitä huolestuneena hiki otsalla."></figure>
    <p class="s" data-h="walker" data-fi="Ole ystävällinen, Jay. Tänään kaikki tekevät töitä!">Seja gentil, Jay. Hoje todo mundo trabalha!</p>
    <p class="s" data-h="jay" data-fi="Hyvä on, hyvä on. Anna minulle veitsi!">Tá bom, tá bom. Me dê a faca!</p>
    <p class="s" data-h="maia" data-fi="Älä leikkaa kättäsi, Jay! Ole varovainen.">Não corte a mão, Jay! Tenha cuidado.</p>
    <p class="s" data-h="kertoja" data-fi="Kymmeneltä pöytä on valmis.">Às dez, a mesa está pronta.</p>
    <p class="s" data-h="marta" data-fi="Istukaa, kaikki! Olkaa kuin kotonanne!">Sentem aí, gente! Fiquem à vontade!</p>
    <p class="s" data-h="anderson" data-fi="Hyvää joulua!">Feliz Natal!</p>
    <p class="s" data-h="jay" data-fi="Hyvää joulua, Anderson! Kuinka kaunis illallinen!">Feliz Natal, Anderson! Que ceia linda!</p>
    <p class="s" data-h="marta" data-fi="Jay, syö vielä vähän farofaa! Sitten on jälkiruokaa.">Jay, come mais um cadim de farofa! Depois tem sobremesa.</p>
    <p class="s" data-h="jay" data-fi="Herkullista! Mutta olen täynnä, kiitos.">Que delícia! Mas tô satisfeito, obrigado.</p>
    <p class="s" data-h="walker" data-fi="Ja keskiyöllä avatkaa lahjat!">E à meia-noite, abram os presentes!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="cadeiras, pratos, ceia, faca, cuidado, satisfeito">
      <p>Marta: <span class="pt">Walker, traga as</span> <span class="aukko" data-oikea="cadeiras"></span> <span class="pt">da varanda.</span></p>
      <p>Marta: <span class="pt">Anderson, ponha os</span> <span class="aukko" data-oikea="pratos"></span> <span class="pt">na mesa, por favor.</span></p>
      <p>Marta: <span class="pt">Cena? Jay, “cena” é cena de filme. O jantar de Natal é a</span> <span class="aukko" data-oikea="ceia"></span>!</p>
      <p>Jay: <span class="pt">Tá bom, tá bom. Me dê a</span> <span class="aukko" data-oikea="faca"></span>!</p>
    </div>
  </div>
</section>

<!-- O2 Epäsäännöllinen käskymuoto; puheen vem, traz, põe, dá; monikko -m → T2, T3 -->
<section class="osio" data-paikka="natal-bh">
  <h2>Käskymuoto: faça, traga, venha; puheessa vem, traz</h2>
  <p>Jakson 14 sääntö toimii myös verbeille, joiden <span class="pt">eu</span>-muoto on epäsäännöllinen: <span class="pt">eu faço</span> → <span class="pt">faça</span>. Muut ovat taulukossa; samoin <span class="pt">dizer</span> → <span class="pt">diga</span> (<span class="pt">eu digo</span>) ja <span class="pt">ver</span> → <span class="pt">veja</span> (<span class="pt">eu vejo</span>). Kolmella verbillä on oma muoto: <span class="pt">ser</span> → <span class="pt">seja</span>, <span class="pt">ir</span> → <span class="pt">vá</span>, <span class="pt">dar</span> → <span class="pt">dê</span>. Monelle (<span class="pt">vocês</span>) lisätään -m: <span class="pt">façam, tragam</span>; dialogissa <span class="pt">sentem, fiquem</span> ja <span class="pt">abram</span>.</p>
  <p>Arkipuheessa käsky on usein sama kuin <span class="pt">você</span>-muoto. Marta käyttää kotona kumpaakin: dialogissa <span class="pt">traga, ponha</span>, keittiössä <span class="pt">Vem cá!</span> (Tule tänne!), pöydässä <span class="pt">Come mais!</span> (Syö lisää!). Pyyntö sanotaan usein kysymyksenä: <span class="pt">Me dá um copo?</span> (Annatko lasin?). Perheen kesken kumpikin muoto on oikein. Varoitus on <span class="pt">Cuidado!</span> (Varo!) tai kohteliaasti <span class="pt">Tenha cuidado!</span> Tehtävissä vihje kertoo, kumpaa kysytään: kohtelias (<span class="pt">venha</span>) vai puhe (<span class="pt">vem</span>).</p>
  <p>Espanjan <span class="es-sana" lang="es">usted</span>-käsky on lähes sama (<span class="es-sana" lang="es">haga, traiga, ponga, venga, tenga</span>), mutta <span class="es-sana" lang="es">vaya</span> on <span class="pt">vá</span> ja <span class="es-sana" lang="es">sea</span> on <span class="pt">seja</span>.</p>
  <table class="taivutus">
    <tr><th>verbi</th><th><span class="pt">eu</span>-muoto</th><th>kohtelias käsky</th><th>puhe (<span class="pt">você</span>-muoto)</th></tr>
    <tr><td><span class="pt">fazer</span> (tehdä)</td><td><span class="pt">eu faço</span></td><td><span class="pt">faça</span></td><td><span class="pt">faz</span></td></tr>
    <tr><td><span class="pt">trazer</span> (tuoda)</td><td><span class="pt">eu trago</span></td><td><span class="pt">traga</span></td><td><span class="pt">traz</span></td></tr>
    <tr><td><span class="pt">pôr</span> (laittaa)</td><td><span class="pt">eu ponho</span></td><td><span class="pt">ponha</span></td><td><span class="pt">põe</span></td></tr>
    <tr><td><span class="pt">vir</span> (tulla)</td><td><span class="pt">eu venho</span></td><td><span class="pt">venha</span></td><td><span class="pt">vem</span></td></tr>
    <tr><td><span class="pt">ter</span> (olla jollakin)</td><td><span class="pt">eu tenho</span></td><td><span class="pt">tenha</span></td><td><span class="pt">tem</span></td></tr>
    <tr><td><span class="pt">ser</span> (olla)</td><td><span class="pt">eu sou</span></td><td><span class="pt">seja</span></td><td><span class="pt">seja</span> (sama)</td></tr>
    <tr><td><span class="pt">ir</span> (mennä)</td><td><span class="pt">eu vou</span></td><td><span class="pt">vá</span></td><td><span class="pt">vai</span></td></tr>
    <tr><td><span class="pt">dar</span> (antaa)</td><td><span class="pt">eu dou</span></td><td><span class="pt">dê</span></td><td><span class="pt">dá</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Tee salaatti.">Faça a salada.</li>
    <li class="s" data-sanakuva="poyta" data-fi="Kata pöytä.">Ponha a mesa.</li>
    <li class="s" data-sanakuva="tanne" data-fi="Tule tänne!">Venha cá!</li>
    <li class="s" data-fi="Ole varovainen.">Tenha cuidado.</li>
    <li class="s" data-sanakuva="keittio" data-fi="Mene keittiöön.">Vá à cozinha.</li>
    <li class="s" data-sanakuva="lahja" data-fi="Anna minulle lahja.">Me dê o presente.</li>
    <li class="s" data-sanakuva="tervetuloa" data-fi="Tervetuloa! (miehelle)">Seja bem-vindo!</li>
  </ul>
  <p class="s" data-h="marta" data-fi="Tule tänne, Jay! Annatko minulle lasin?">Vem cá, Jay! Me dá um copo?</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Käskymuoto</h3>
    <p class="ohje">Kirjoita käskymuoto. Suluissa on perusmuoto ja tyyli: kohtelias (<span class="pt">venha</span>) tai puhe (<span class="pt">vem</span>).</p>
    <div class="aukot">
      <p><span class="aukko" data-oikea="Traga"></span> <span class="pt">os copos, por favor.</span> (trazer, kohtelias)</p>
      <p><span class="aukko" data-oikea="Ponha"></span> <span class="pt">a mesa, Anderson.</span> (pôr, kohtelias)</p>
      <p><span class="pt">Jay,</span> <span class="aukko" data-oikea="vem"></span> <span class="pt">cá!</span> (vir, puhe)</p>
      <p><span class="aukko" data-oikea="Seja"></span> <span class="pt">bem-vindo, Jay!</span> (ser, kohtelias)</p>
      <p><span class="aukko" data-oikea="Vá"></span> <span class="pt">à cozinha e traga a farofa.</span> (ir, kohtelias)</p>
      <p><span class="pt">Me</span> <span class="aukko" data-oikea="dá"></span> <span class="pt">uma colher?</span> (dar, puhe)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause. Kohtelias ja puhekielen käsky käyvät kumpikin.</p>
    <div class="kaanna" data-oikea="Venha cá e me ajude!|Vem cá e me ajuda!|Venha cá e me ajuda!|Vem cá e me ajude!|Venha cá, me ajude!|Vem cá, me ajuda!|Venha cá, me ajuda!|Vem cá, me ajude!|Venha cá me ajudar!|Vem cá me ajudar!"><p class="fi">Tule tänne ja auta minua! (tänne = <span class="pt">cá</span>)</p><p class="s" data-fi="Tule tänne ja auta minua!">Venha cá e me ajude!</p></div>
    <div class="kaanna" data-oikea="Tenha cuidado com a faca!|Cuidado com a faca!|Tem cuidado com a faca!|Toma cuidado com a faca!|Tome cuidado com a faca!|Tenha cuidado com essa faca!|Cuidado com essa faca!|Tem cuidado com essa faca!|Toma cuidado com essa faca!|Tome cuidado com essa faca!"><p class="fi">Ole varovainen veitsen kanssa!</p><p class="s" data-fi="Ole varovainen veitsen kanssa!">Tenha cuidado com a faca!</p></div>
    <div class="kaanna" data-oikea="Ponha as cadeiras na varanda.|Põe as cadeiras na varanda."><p class="fi">Laita tuolit parvekkeelle.</p><p class="s" data-fi="Laita tuolit parvekkeelle.">Ponha as cadeiras na varanda.</p></div>
  </div>
</section>

<!-- O3 Pöytä ja tiskit: mesa, prato, copo, garfo, faca, colher; lavar; pode deixar → T4 -->
<section class="osio" data-paikka="natal-bh">
  <h2>Pöytä ja tiskit: prato, copo, garfo, faca, colher</h2>
  <p>Pöydän kattaminen on <span class="pt">pôr a mesa</span>. Pöytään tulee <span class="pt">o prato</span> (lautanen), <span class="pt">o copo</span> (juomalasi), <span class="pt">o garfo</span> (haarukka), <span class="pt">a faca</span> (veitsi) ja <span class="pt">a colher</span> (lusikka). <span class="pt">Lavar</span> on pestä: <span class="pt">eu lavo os pratos</span> (tiskaan). Kun joku pyytää sinulta jotain, lupaa hoitaa asian: <span class="pt">Pode deixar!</span> (Hoidan sen!) Isäntä sanoo saman, kun vieras tarjoutuu auttamaan: ”anna olla, minä teen”.</p>
  <p>Espanjan <span class="es-sana" lang="es">vaso</span> (juomalasi) on portugaliksi <span class="pt">copo</span>; portugalin <span class="pt">vaso</span> on kukkamaljakko.</p>
  <p class="ohje">Ruokapöydän ääressä ennen ceiaa. Kuuntele ja toista.</p>
  <p class="s" data-h="marta" data-fi="Jay, laita lasit pöytään, ole hyvä.">Jay, põe os copos na mesa, por favor.</p>
  <p class="s" data-h="jay" data-fi="Hoidan sen, rouva Marta! Entä haarukat ja lusikat?">Pode deixar, dona Marta! E os garfos e as colheres?</p>
  <p class="s" data-h="marta" data-fi="Ne ovat keittiössä. Entä kuka tiskaa illallisen jälkeen?">Estão na cozinha. E depois da ceia, quem lava os pratos?</p>
  <p class="s" data-h="jay" data-fi="Minä tiskaan! Tänään kaikki tekevät töitä!">Eu lavo! Hoje todo mundo trabalha!</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Pöytä ja tiskit</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="copos, garfos, lavo, colher, faca, cadeira">
      <p>(lasit) <span class="pt">Anderson, ponha os</span> <span class="aukko" data-oikea="copos"></span> <span class="pt">na mesa!</span></p>
      <p>(haarukat) <span class="pt">Cadê os</span> <span class="aukko" data-oikea="garfos"></span><span class="pt">? Estão na cozinha?</span></p>
      <p>(tiskaan; lavar) <span class="pt">Hoje eu</span> <span class="aukko" data-oikea="lavo"></span> <span class="pt">os pratos.</span></p>
      <p>(lusikka) <span class="pt">Me dá uma</span> <span class="aukko" data-oikea="colher"></span> <span class="pt">pra sobremesa?</span></p>
    </div>
  </div>
</section>

<!-- O4 Vieraana: fica à vontade, cama, geladeira, tomada → T5 -->
<section class="osio" data-paikka="natal-bh">
  <h2>Vieraana: fica à vontade, cama, geladeira, tomada</h2>
  <p>Isäntä sanoo vieraalle heti <span class="pt">Fica à vontade!</span> (Ole kuin kotonasi!); kohteliaasti <span class="pt">Fique à vontade!</span> ja monelle <span class="pt">Fiquem à vontade!</span>, kuten Marta dialogissa. Vieras saa yleensä ottaa juotavaa jääkaapista, <span class="pt">a geladeira</span>. Puhelin ladataan pistorasiasta, <span class="pt">a tomada</span>; Brasilian pistorasia on erilainen kuin Suomessa, joten ota adapteri. Vieraan sänky on <span class="pt">a cama</span>.</p>
  <p>Espanjan <span class="es-sana" lang="es">cama</span> on sama, <span class="es-sana" lang="es">nevera</span> on <span class="pt">geladeira</span> ja <span class="es-sana" lang="es">enchufe</span> <span class="pt">tomada</span>.</p>
  <p class="s" data-h="marta" data-fi="Ole kuin kotonasi, Jay! Sänkysi on valmis.">Fica à vontade, Jay! A sua cama tá pronta.</p>
  <p class="s" data-h="marta" data-fi="Jääkaapissa on mehua. Ota!">Tem suco na geladeira. Pega!</p>
  <p class="s" data-h="jay" data-fi="Rouva Marta, missä on pistorasia? Puhelimeni akku on loppu.">Dona Marta, onde tem uma tomada? O meu celular tá sem bateria.</p>
  <p class="s" data-h="marta" data-fi="Tuolla, sängyn vieressä.">Ali, ao lado da cama.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Vieraana</h3>
    <p class="ohje">Kirjoita, mitä sanot, tai puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>Puhelimesi akku on tyhjä. Kysy Martalta, missä on pistorasia: <span class="aukko" data-oikea="Onde tem uma tomada?|Onde tem tomada?|Onde fica a tomada?|Onde é a tomada?|Onde tá a tomada?|Onde está a tomada?|Onde tem uma tomada aqui?|Onde fica uma tomada?|Onde que tem uma tomada?|Onde que tem tomada?|Tem uma tomada aqui?|Tem tomada aqui?|Tem uma tomada?|Tem tomada?|Cadê a tomada?|A tomada fica onde?|A tomada tá onde?|A tomada está onde?|A tomada é onde?"></span></p>
      <p>Marta pyytää: <span class="pt">Jay, traz as cadeiras?</span> Lupaa hoitaa asian: <span class="aukko" data-oikea="Pode deixar!|Pode deixar, eu trago!|Pode deixar, já trago!|Pode deixar, eu trago as cadeiras!|Pode deixar que eu trago!|Tá bom, pode deixar!|Tá, pode deixar!"></span></p>
      <p>(jääkaappi) <span class="pt">A água tá na</span> <span class="aukko" data-oikea="geladeira"></span>.</p>
      <p>(sänky) <span class="pt">Boa noite, gente! Vou pra</span> <span class="aukko" data-oikea="cama"></span>.</p>
      <p>(ole kuin kotonasi; puhe) Marta ovella: <span class="pt">Boa noite, Jay!</span> <span class="aukko" data-oikea="Fica à vontade"></span>!</p>
    </div>
  </div>
</section>

<!-- O5 Ceia ja toivotukset: ceia, farofa, sobremesa, que delícia!, satisfeito, igualmente, amigo oculto; ruokakortti (G8) → T6 -->
<section class="osio" data-paikka="natal-bh">
  <h2>Ceia ja toivotukset: que delícia!, tô satisfeito, igualmente</h2>
  <p>Jouluaaton myöhäinen illallinen on <span class="pt">a ceia de Natal</span> (Jayn espanjan <span class="es-sana" lang="es">cena</span> on portugaliksi kohtaus). Pöydässä on usein <span class="pt">farofa</span>, paahdettua maniokkijauhoa, ja lopuksi <span class="pt">a sobremesa</span> (jälkiruoka). Kehu ruokaa: <span class="pt">Que delícia!</span> (Herkullista!) Isäntä tarjoaa lisää monta kertaa; kun et jaksa, sano <span class="pt">Tô satisfeito, obrigado</span> (nainen: <span class="pt">satisfeita, obrigada</span>). Toivotukseen <span class="pt">Feliz Natal!</span> vastataan <span class="pt">Obrigado, igualmente!</span> (Kiitos, samoin!) Keskiyöllä avataan lahjat, ja moni perhe leikkii <span class="pt">amigo oculto</span> -leikkiä: jokainen nostaa nimen ja antaa sille henkilölle salaa lahjan.</p>
  <p>Espanjan <span class="es-sana" lang="es">sobremesa</span> on ruoan jälkeinen jutteluhetki, mutta portugalin <span class="pt">sobremesa</span> on jälkiruoka.</p>
  <ul class="esim">
    <li class="s" data-fi="Herkullista, rouva Marta!">Que delícia, dona Marta!</li>
    <li class="s" data-fi="Lisää farofaa? – Ei kiitos. Olen täynnä.">Mais farofa? – Não, obrigado. Tô satisfeito.</li>
    <li class="s" data-fi="Keskiyöllä meillä on lahjaleikki.">À meia-noite a gente faz o amigo oculto.</li>
  </ul>
  <p class="s" data-h="anderson" data-fi="Hyvää joulua!">Feliz Natal!</p>
  <p class="s" data-h="jay" data-fi="Kiitos, samoin!">Obrigado, igualmente!</p>

  <p>Pöydällä on kortti: illan ruoat ja ohjelma.</p>
  <div class="dokumentti ficha" lang="pt-BR">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Ceia de Natal</span></span><span class="ficha-otsikko"><span class="pt">24 de dezembro</span></span></div>
    <dl>
      <dt><span class="pt">Às 22 horas</span></dt><dd><span class="pt">salada do Jay, arroz, peru e farofa</span></dd>
      <dt><span class="pt">Sobremesa</span></dt><dd><span class="pt">pudim e panetone</span></dd>
      <dt><span class="pt">Bebidas</span></dt><dd><span class="pt">suco, água e cerveja</span></dd>
      <dt><span class="pt">À meia-noite</span></dt><dd><span class="pt">presentes e amigo oculto</span></dd>
    </dl>
    <p class="ficha-huom"><span class="pt">Fiquem à vontade! Feliz Natal!</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Ruokakortti ja pöytälauseet</h3>
    <p class="ohje">Kohdat 1–3: täydennä kortin avulla. Kohdat 4–6: kirjoita, mitä sanot. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(paahdettu maniokkijauho) <span class="pt">Na ceia tem arroz, peru e</span> <span class="aukko" data-oikea="farofa"></span>.</p>
      <p>(jälkiruoka) <span class="pt">De</span> <span class="aukko" data-oikea="sobremesa"></span> <span class="pt">tem pudim e panetone.</span></p>
      <p>(lahjaleikki; kortin sanoin) <span class="pt">À meia-noite tem presentes e</span> <span class="aukko" data-oikea="amigo oculto"></span>.</p>
      <p>Marta tarjoaa lisää farofaa, mutta olet täynnä. Kieltäydy kohteliaasti: <span class="aukko" data-oikea="Não, obrigado. Tô satisfeito.|Obrigado, tô satisfeito.|Tô satisfeito, obrigado.|Tô satisfeito.|Obrigado, mas tô satisfeito.|Não, tô satisfeito, obrigado.|Não, tô satisfeito.|Que delícia! Mas tô satisfeito, obrigado.|Não, obrigado. Estou satisfeito.|Obrigado, estou satisfeito.|Estou satisfeito, obrigado.|Estou satisfeito.|Obrigado, mas estou satisfeito.|Não, estou satisfeito, obrigado.|Não, estou satisfeito.|Que delícia! Mas estou satisfeito, obrigado.|Não, obrigado. Eu tô satisfeito.|Obrigado, eu tô satisfeito.|Eu tô satisfeito, obrigado.|Eu tô satisfeito.|Obrigado, mas eu tô satisfeito.|Não, eu tô satisfeito, obrigado.|Não, eu tô satisfeito.|Que delícia! Mas eu tô satisfeito, obrigado.|Não, obrigado. Eu estou satisfeito.|Obrigado, eu estou satisfeito.|Eu estou satisfeito, obrigado.|Eu estou satisfeito.|Obrigado, mas eu estou satisfeito.|Não, eu estou satisfeito, obrigado.|Não, eu estou satisfeito.|Que delícia! Mas eu estou satisfeito, obrigado.|Não, obrigada. Tô satisfeita.|Obrigada, tô satisfeita.|Tô satisfeita, obrigada.|Tô satisfeita.|Obrigada, mas tô satisfeita.|Não, tô satisfeita, obrigada.|Não, tô satisfeita.|Que delícia! Mas tô satisfeita, obrigada.|Não, obrigada. Estou satisfeita.|Obrigada, estou satisfeita.|Estou satisfeita, obrigada.|Estou satisfeita.|Obrigada, mas estou satisfeita.|Não, estou satisfeita, obrigada.|Não, estou satisfeita.|Que delícia! Mas estou satisfeita, obrigada.|Não, obrigada. Eu tô satisfeita.|Obrigada, eu tô satisfeita.|Eu tô satisfeita, obrigada.|Eu tô satisfeita.|Obrigada, mas eu tô satisfeita.|Não, eu tô satisfeita, obrigada.|Não, eu tô satisfeita.|Que delícia! Mas eu tô satisfeita, obrigada.|Não, obrigada. Eu estou satisfeita.|Obrigada, eu estou satisfeita.|Eu estou satisfeita, obrigada.|Eu estou satisfeita.|Obrigada, mas eu estou satisfeita.|Não, eu estou satisfeita, obrigada.|Não, eu estou satisfeita.|Que delícia! Mas eu estou satisfeita, obrigada."></span></p>
      <p>Maistat Martan farofaa. Kehu ruokaa: <span class="aukko" data-oikea="Que delícia!|Nossa, que delícia!|Nó, que delícia!|Que delícia de farofa!|Nossa, que delícia de farofa!|Nó, que delícia de farofa!" data-lahes="Que gostoso!|Nossa, que gostoso!|Nó, que gostoso!|Que bom!|Tá gostoso!|Está gostoso!|Tá uma delícia!|Está uma delícia!" data-kohde="que delícia"></span></p>
      <p>Anderson sanoo: <span class="pt">Feliz Natal!</span> Vastaa: kiitos, samoin. <span class="aukko" data-oikea="Obrigado, igualmente!|Obrigada, igualmente!|Igualmente!|Igualmente, obrigado!|Igualmente, obrigada!|Feliz Natal! Igualmente!|Igualmente! Feliz Natal!|Obrigado, igualmente! Feliz Natal!|Obrigada, igualmente! Feliz Natal!"></span></p>
    </div>
  </div>
</section>

<!-- O6 Ääntäminen: lauseen intonaatio → T7 -->
<section class="osio">
  <h2>Ääntäminen: lauseen intonaatio</h2>
  <p>Sama lause voi olla väite, kysymys tai huudahdus; ero kuuluu sävelessä. Väitteessä ääni laskee lopussa, kyllä/ei-kysymyksessä se nousee viimeisellä painollisella tavulla, ja huudahdus on voimakas. Luettelossa ääni nousee jokaisen osan jälkeen ja laskee viimeisen jälkeen.</p>
  <p>Kuten espanjassa, kyllä/ei-kysymys erotetaan väitteestä vain sävelellä: <span class="es-sana" lang="es">¿Viene?</span> = <span class="pt">Ele vem?</span></p>
  <div class="saanto">
    <h3>1. Väite laskee, kysymys nousee</h3>
    <ul class="esim">
      <li class="s" data-fi="Hän tulee.">Ele vem.</li>
      <li class="s" data-fi="Tuleeko hän?">Ele vem?</li>
      <li class="s" data-fi="Hän tulee!">Ele vem!</li>
      <li class="s" data-fi="Onko illallinen valmis?">A ceia tá pronta?</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>2. Luettelo: nouse, nouse, laske</h3>
    <ul class="esim">
      <li class="s" data-fi="Riisiä, papuja ja farofaa.">Arroz, feijão e farofa.</li>
    </ul>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-loppu="tarkka" data-ei-sivulle>
    <h3>7. Kuuntele ja kirjoita</h3>
    <p class="ohje">Kuuntele ja kirjoita lause. Kuuletko, onko se kysymys? Kirjoita kysymyksen loppuun kysymysmerkki.</p>
    <div class="sanelu" data-puhu="Os copos estão na geladeira?"></div>
    <div class="sanelu" data-puhu="Põe os pratos, os garfos e as facas na mesa."></div>
  </div>
</section>

<!-- O7 Puhu -->
<section class="osio" data-paikka="natal-bh">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Pöydässä</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen. Avaa malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que se come na ceia de Natal?</span></summary>
      <p class="s" data-h="jay" data-fi="Jouluillallisella syödään riisiä, kalkkunaa ja farofaa.">Na ceia se come arroz, peru e farofa.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Mais farofa?</span></summary>
      <p class="s" data-h="jay" data-fi="Ei kiitos. Olen täynnä.">Não, obrigado. Tô satisfeito.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Feliz Natal!</span></summary>
      <p class="s" data-h="jay" data-fi="Kiitos, samoin!">Obrigado, igualmente!</p>
    </details>
  </div>
</section>

<!-- O8 Kulttuuri (kaksi virkettä; pitkä teksti Treinossa) ja loppu -->
<aside class="kulttuuri" data-paikka="natal-bh">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Brasilialainen joulu</h3>
  <figure class="kuva" data-kuva="natal-bh"></figure>
  <p>Brasiliassa joulu on keskikesällä, ja tärkein ilta on jouluaatto: perhe syö myöhäisen illallisen, <span class="pt">ceia de Natal</span>, jossa on usein kalkkunaa, riisiä ja farofaa, ja lahjat avataan keskiyöllä. Moni käy keskiyön messussa, <span class="pt">Missa do Galo</span>, ja perheissä vaihdetaan lahjoja <span class="pt">amigo oculto</span> -leikissä, jota sanotaan myös <span class="pt">amigo secreto</span>.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="natal-bh">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l15">
      <li>Osaan epäsäännölliset käskyt: kohtelias <span class="pt">faça, traga, venha</span> ja puheen <span class="pt">faz, traz, vem</span>.</li>
      <li>Osaan kattaa pöydän ja tiskata: <span class="pt">prato, copo, garfo, faca, colher, lavar</span>.</li>
      <li>Osaan olla vieraana: <span class="pt">Fica à vontade!</span>, <span class="pt">Pode deixar!</span>, <span class="pt">Onde tem uma tomada?</span></li>
      <li>Osaan kehua ruokaa, kieltäytyä ja vastata toivotukseen: <span class="pt">Que delícia!</span>, <span class="pt">Tô satisfeito.</span>, <span class="pt">Igualmente!</span></li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l15-treino, G7): 30 kohdetta jakson sanoista (käskymuoto 6, koti ja pöytä 6 (sanapankki), ceia ja
     pöytälauseet 6, vieraana ja kehotukset 5, käännös 7) + kertaus 10 (l14 6, l12 3, l08 1) = 40. Kaikki kirjoitetaan.
     Tottakain arvio l15: Tr25 vihje ”tänne = cá” ilman aqui-vaihtoehtoja, Tr18 vihje (ei amigo secreto), Tr20 tyyli
     ”puhe” (fica à vontade pakottuu), Tr26, Tr27, Tr29 ja Tr30 lisämuunnelmat. Ei arvioitu: Martan tehtävälista (alussa),
     teemasanasto, kotitehtävä ja kulttuuri (lopussa). */
  treino: `
<p class="ohje">Alussa on Martan tehtävälista. Harjoitusten jälkeen kerrataan jaksojen 14, 12 ja 8 sanoja, ja sivun lopussa ovat teemasanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio" data-paikka="bh-bairro">
  <h2>Martan tehtävälista</h2>
  <p class="ohje">Marta kiinnitti jääkaapin oveen listan. Napauta käskyä, niin Marta sanoo sen. Kun tehtävä on tehty, rastita se. Kun kaikki tehtävät on tehty, ilta voi alkaa.</p>
  <div class="tehtavalista" data-h="marta" data-otsikko="Ceia de Natal: lista da Marta" data-valmis="Feliz Natal, gente! A ceia está pronta!">
    <p data-kenelle="walker" data-fi="Walker, tuo tuolit parvekkeelta!">Walker, traga as cadeiras da varanda!</p>
    <p data-kenelle="anderson" data-fi="Anderson, laita kuusi lautasta pöydälle!">Anderson, ponha seis pratos na mesa!</p>
    <p data-kenelle="maia" data-fi="Maia, tule auttamaan minua kuusen koristelussa!">Maia, venha me ajudar com a árvore!</p>
    <p data-kenelle="jay" data-fi="Jay, tee salaatti!">Jay, faça a salada!</p>
    <p data-kenelle="jay" data-fi="Jay, ole varovainen veitsen kanssa!">Jay, tenha cuidado com a faca!</p>
    <p data-kenelle="walker" data-fi="Walker, älä soita huuliharppua nyt!">Walker, não toque gaita agora!</p>
  </div>
</section>

<section class="osio" data-paikka="natal-bh">
  <h2>Jakso 15: käskyt, koti ja ceia</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Käskymuoto</h3>
    <p class="ohje">Kirjoita käskymuoto. Suluissa on perusmuoto ja tyyli: kohtelias (<span class="pt">venha</span>) tai puhe (<span class="pt">vem</span>).</p>
    <div class="aukot">
      <p><span class="aukko" data-oikea="Faça"></span> <span class="pt">a salada, Jay!</span> (fazer, kohtelias)</p>
      <p><span class="pt">Não</span> <span class="aukko" data-oikea="diga"></span> <span class="pt">isso!</span> (dizer, kohtelias)</p>
      <p><span class="aukko" data-oikea="Veja"></span> <span class="pt">o presente, Anderson!</span> (ver, kohtelias)</p>
      <p>(ole varovainen; ter, kohtelias) <span class="aukko" data-oikea="Tenha cuidado"></span> <span class="pt">com o café quente!</span></p>
      <p><span class="pt">Gente,</span> <span class="aukko" data-oikea="abram"></span> <span class="pt">os presentes!</span> (abrir, monikko)</p>
      <p><span class="aukko" data-oikea="Traz"></span> <span class="pt">a farofa, Jay!</span> (trazer, puhe)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>2. Koti ja pöytä</h3>
    <p class="ohje">Kirjoita sana sanapankista. Suluissa on vihje. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="cadeira, cama, geladeira, tomada, copo, mesa, garfo, colher">
      <p>(tuoli) <span class="pt">Tem mais uma</span> <span class="aukko" data-oikea="cadeira"></span> <span class="pt">na varanda?</span></p>
      <p>(sänky) <span class="pt">A</span> <span class="aukko" data-oikea="cama"></span> <span class="pt">tá pronta, Jay.</span></p>
      <p>(jääkaappi) <span class="pt">Tem água na</span> <span class="aukko" data-oikea="geladeira"></span>?</p>
      <p>(pistorasia) <span class="pt">Tem uma</span> <span class="aukko" data-oikea="tomada"></span> <span class="pt">ao lado do sofá?</span></p>
      <p>(lasi) <span class="pt">Me dá um</span> <span class="aukko" data-oikea="copo"></span> <span class="pt">de água?</span></p>
      <p>(pöytä) <span class="pt">Os pratos estão na</span> <span class="aukko" data-oikea="mesa"></span>.</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Ceia ja pöytälauseet</h3>
    <p class="ohje">Kirjoita sana tai ilmaus. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(jouluillallinen) <span class="pt">A</span> <span class="aukko" data-oikea="ceia"></span> <span class="pt">é às dez da noite.</span></p>
      <p>(paahdettu maniokkijauho) <span class="pt">Come mais um cadim de</span> <span class="aukko" data-oikea="farofa"></span>!</p>
      <p>(jälkiruoka) <span class="pt">Tem pudim de</span> <span class="aukko" data-oikea="sobremesa"></span>.</p>
      <p>(herkullista!) <span class="pt">Nó,</span> <span class="aukko" data-oikea="que delícia"></span>!</p>
      <p>(täynnä; Maia puhuu) <span class="pt">Não, obrigada. Tô</span> <span class="aukko" data-oikea="satisfeita"></span>.</p>
      <p>(lahjaleikki; Martan kortin sanoin) <span class="pt">Quem é o seu</span> <span class="aukko" data-oikea="amigo oculto"></span>?</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Vieraana ja kehotukset</h3>
    <p class="ohje">Kirjoita sana tai ilmaus. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(hoidan sen) – <span class="pt">Jay, lava os copos?</span> – <span class="aukko" data-oikea="Pode deixar"></span>!</p>
      <p>(ole kuin kotonasi; puhe) <span class="aukko" data-oikea="Fica à vontade"></span><span class="pt">, Jay!</span></p>
      <p>(varo!) <span class="aukko" data-oikea="Cuidado"></span><span class="pt">! A faca!</span></p>
      <p>(lavar; minä) <span class="pt">Eu</span> <span class="aukko" data-oikea="lavo"></span> <span class="pt">os copos.</span></p>
      <p>(lavar; me) <span class="pt">A gente</span> <span class="aukko" data-oikea="lava"></span> <span class="pt">os pratos depois.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause. Käskyssä kohtelias ja puhekielen muoto käyvät kumpikin.</p>
    <div class="kaanna" data-oikea="O Walker tá na varanda.|O Walker está na varanda.|Ele tá na varanda.|Ele está na varanda."><p class="fi">Walker on parvekkeella.</p><p class="s" data-fi="Walker on parvekkeella.">O Walker tá na varanda.</p></div>
    <div class="kaanna" data-oikea="Venha cá!|Vem cá!"><p class="fi">Tule tänne! (tänne = <span class="pt">cá</span>)</p><p class="s" data-fi="Tule tänne!">Venha cá!</p></div>
    <div class="kaanna" data-oikea="Obrigado, igualmente!|Obrigada, igualmente!|Igualmente, obrigado!|Igualmente, obrigada!"><p class="fi">Kiitos, samoin! (vastaus toivotukseen)</p><p class="s" data-fi="Kiitos, samoin!">Obrigado, igualmente!</p></div>
    <div class="kaanna" data-oikea="Não vá à cozinha!|Não vai à cozinha!|Não vá na cozinha!|Não vai na cozinha!|Não vá pra cozinha!|Não vai pra cozinha!|Não vá para a cozinha!|Não vai para a cozinha!"><p class="fi">Älä mene keittiöön!</p><p class="s" data-fi="Älä mene keittiöön!">Não vá à cozinha!</p></div>
    <div class="kaanna" data-oikea="Me dê uma colher.|Me dá uma colher.|Me dê a colher.|Me dá a colher."><p class="fi">Anna minulle lusikka.</p><p class="s" data-fi="Anna minulle lusikka.">Me dê uma colher.</p></div>
    <div class="kaanna" data-oikea="Que delícia! Mas tô satisfeito.|Que delícia! Mas estou satisfeito.|Que delícia! Mas eu tô satisfeito.|Que delícia! Mas eu estou satisfeito.|Que delícia! Mas tô satisfeita.|Que delícia! Mas estou satisfeita.|Que delícia! Mas eu tô satisfeita.|Que delícia! Mas eu estou satisfeita." data-lahes="Que gostoso! Mas tô satisfeito.|Que gostoso! Mas estou satisfeito.|Que gostoso! Mas eu tô satisfeito.|Que gostoso! Mas eu estou satisfeito.|Que gostoso! Mas tô satisfeita.|Que gostoso! Mas estou satisfeita.|Que gostoso! Mas eu tô satisfeita.|Que gostoso! Mas eu estou satisfeita.|Tá gostoso! Mas tô satisfeito.|Tá gostoso! Mas estou satisfeito.|Tá gostoso! Mas eu tô satisfeito.|Tá gostoso! Mas eu estou satisfeito.|Tá gostoso! Mas tô satisfeita.|Tá gostoso! Mas estou satisfeita.|Tá gostoso! Mas eu tô satisfeita.|Tá gostoso! Mas eu estou satisfeita.|Está uma delícia! Mas tô satisfeito.|Está uma delícia! Mas estou satisfeito.|Está uma delícia! Mas eu tô satisfeito.|Está uma delícia! Mas eu estou satisfeito.|Está uma delícia! Mas tô satisfeita.|Está uma delícia! Mas estou satisfeita.|Está uma delícia! Mas eu tô satisfeita.|Está uma delícia! Mas eu estou satisfeita.|Tá uma delícia! Mas tô satisfeito.|Tá uma delícia! Mas estou satisfeito.|Tá uma delícia! Mas eu tô satisfeito.|Tá uma delícia! Mas eu estou satisfeito.|Tá uma delícia! Mas tô satisfeita.|Tá uma delícia! Mas estou satisfeita.|Tá uma delícia! Mas eu tô satisfeita.|Tá uma delícia! Mas eu estou satisfeita." data-kohde="Que delícia!"><p class="fi">Herkullista! Mutta olen täynnä.</p><p class="s" data-fi="Herkullista! Mutta olen täynnä.">Que delícia! Mas tô satisfeito.</p></div>
    <div class="kaanna" data-oikea="Onde fica a tomada?|Onde tem tomada?|Onde tem uma tomada?|Onde é a tomada?|Onde está a tomada?|Onde tá a tomada?|Cadê a tomada?|A tomada fica onde?|A tomada tá onde?|A tomada está onde?|A tomada é onde?"><p class="fi">Missä pistorasia on?</p><p class="s" data-fi="Missä pistorasia on?">Onde fica a tomada?</p></div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 14, 12 ja 8</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Tien kysyminen (jakso 14)</h3>
    <p class="ohje">Kirjoita oikea muoto tai sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p><span class="aukko" data-oikea="Vire"></span> <span class="pt">à direita na esquina.</span> (virar, kohtelias)</p>
      <p>(korttelia) <span class="pt">Siga em frente dois</span> <span class="aukko" data-oikea="quarteirões"></span>.</p>
      <p>(bussipysäkki) <span class="pt">Onde fica o</span> <span class="aukko" data-oikea="ponto de ônibus"></span>?</p>
      <p>(eksyksissä; Jay) <span class="pt">Estou</span> <span class="aukko" data-oikea="perdido"></span><span class="pt">. Pode me ajudar?</span></p>
      <p>(se on ihan tuossa; kolme sanaa) <span class="pt">A farmácia?</span> <span class="aukko" data-oikea="É logo ali|Fica logo ali"></span>!</p>
      <p>(jäädä pois) <span class="pt">Moço, eu vou</span> <span class="aukko" data-oikea="descer"></span> <span class="pt">aqui.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Vaatteet ja asunto (jaksot 12 ja 8)</h3>
    <p class="ohje">Kirjoita oikea muoto tai sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(punainen) <span class="pt">Uma camiseta</span> <span class="aukko" data-oikea="vermelha"></span><span class="pt">, por favor.</span></p>
      <p>(sinua) <span class="pt">Eu</span> <span class="aukko" data-oikea="te"></span> <span class="pt">ajudo, dona Marta!</span></p>
      <p>(vaihtaa) <span class="pt">Posso</span> <span class="aukko" data-oikea="trocar"></span> <span class="pt">esta calça?</span></p>
      <p>(asua) <span class="pt">Onde você</span> <span class="aukko" data-oikea="mora"></span><span class="pt">, Jay?</span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: koti ja ceia</h2>
  <div class="teema" data-otsikko="Koti ja ceia" data-sanat="vem cá,pode deixar,fica à vontade,cuidado,cadeira,cama,geladeira,tomada,prato,copo,garfo,faca,colher,lavar,ceia,farofa,que delícia,satisfeito,igualmente,amigo oculto,mesa,varanda,sobremesa"></div>
</section>

<section class="osio" data-paikka="natal-bh">
  <div class="kotitehtava" data-id="l15">
    <h3>Kotitehtävä</h3>
    <p>Sinä isännöit joulua. Kirjoita perheellesi 5–6 käskyä: käytä ainakin kolmea epäsäännöllistä käskymuotoa (<span class="pt">faça, traga, venha, ponha, seja</span>) ja yhtä kieltoa. Lopeta joulutervehdykseen ja lue käskyt ääneen. Kentissä on malli; se tallentuu tähän selaimeen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l15-lista" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">A minha lista de Natal</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Para…</span> <input name="kasky1" placeholder="Mãe, traga a farofa!"></label>
        <label><span class="pt">Para…</span> <input name="kasky2" placeholder="Pai, ponha os copos na mesa!"></label>
        <label><span class="pt">Para…</span> <input name="kasky3" placeholder="Venha cá e me ajude!"></label>
        <label><span class="pt">Não…</span> <input name="kielto" placeholder="Não abra os presentes agora!"></label>
        <label><span class="pt">No fim</span> <input name="toivotus" placeholder="Feliz Natal e boas festas!"></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Walker, tuo tuolit parvekkeelta.">Walker, traga as cadeiras da varanda.</p>
      <p class="s" data-fi="Anderson, kata pöytä, ole hyvä.">Anderson, ponha a mesa, por favor.</p>
      <p class="s" data-fi="Kaikki, tulkaa keittiöön ja auttakaa minua.">Gente, venham à cozinha e me ajudem.</p>
      <p class="s" data-fi="Älä avaa lahjoja nyt!">Não abra os presentes agora!</p>
      <p class="s" data-fi="Olkaa kuin kotonanne!">Fiquem à vontade!</p>
      <p class="s" data-fi="Hyvää joulua!">Feliz Natal!</p>
    </details>
  </div>
</section>

<!-- Kulttuuri (pitkä teksti; oppitunnilla kaksi virkettä) -->
<aside class="kulttuuri" data-paikka="natal-bh">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Brasilialainen joulu</h3>
  <figure class="kuva" data-kuva="natal-bh"></figure>
  <p>Brasiliassa joulu on keskikesällä ja Minas Geraisissa sadekauden aikaan. Lämpötila on usein yli 25 astetta, ja Joulupukki (<span class="pt">Papai Noel</span>) kuvataan kevyissä vaatteissa. Silti koristeet ovat tuttuja: kuusi, vilkkuvalot (<span class="pt">pisca-pisca</span>), kuusenkoristeet ja seimiasetelma (<span class="pt">presépio</span>). Marta, Maian äiti, kerää joulukoristeita, ja heidän talonsa on jouluksi täynnä niitä.</p>
  <p>Tärkein ilta on jouluaatto, 24. joulukuuta. Perhe kokoontuu myöhäiselle illalliselle, jota sanotaan <span class="pt">ceia de Natal</span>. Pöydässä on usein kalkkunaa (<span class="pt">peru</span>), kinkkua tai porsaanlihaa, riisiä, salaattia ja <span class="pt">farofa</span>, joka on paahdettua maniokkijauhoa. Jälkiruoaksi syödään usein <span class="pt">rabanada</span> (eräänlainen ranskalainen paahtoleipä, joka on paistettu ja sokeroitu) ja italialaista <span class="pt">panetone</span>-leipää. Moni perhe syö myös <span class="pt">bacalhau</span>-kuivakalaa, kuten Portugalissa.</p>
  <p>Lahjat avataan usein keskiyöllä. Monet käyvät keskiyön messussa, jota sanotaan <span class="pt">Missa do Galo</span> eli kukkomessu. Perheissä ja työpaikoilla vaihdetaan lahjoja leikissä, jonka nimi on <span class="pt">amigo oculto</span> tai <span class="pt">amigo secreto</span>; molemmat nimet ovat käytössä. Joulutervehdys on <span class="pt">Feliz Natal!</span> tai <span class="pt">Boas festas!</span></p>
</aside>
`
});
