/* Jakso 9: Matkavalmistelut, sää ja vuodenajat. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet (aa = suomalaisin kirjaimin, ipa = kansainvälinen) noudattavat Belo Horizonten ääntämystä.
   Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, l09, ja sen ”Tottakain arvio l09”; sanat
   docs/UUDISTUS_TREMBAO_SANAT.md, l09): opetuslohkot O1–O10, kunkin perässä tehtävä T1–T9 (kaikki kirjoitettavia),
   Treino-sivu kentässä treino. Dialogin 22 äänitettyä repliikkiä ennallaan (XTTS); kaksi uutta repliikkiä (Jay, Maia)
   Maian ”…no dia vinte de dezembro.” -repliikin jälkeen. TV-lähetys (O5) ennallaan, uutisnauha pois. */
Kurssi.lisaa({
  id: 'l09',
  lyhyt: '9',
  jakso: 'Jakso 9',
  otsikko: 'Sää ja ajankohdat: monikko ja poder',
  lahde: 'Aihe: kuukaudet ja päivämäärä, sää, vuodenajat ja vaatteet · Kielioppi: poder, dizer, dar; dá pra…?; monikko (-es, -ns, -is, -ões) · Ääntäminen: s',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, pakkaa matkalaukkua' },
    apresentadora: { nimi: 'Juontaja', tyyppi: 'nainen', vaihto: 5, kuvaus: 'TV Minasin sääjuontaja' }
  },

  aiheet: ['aika', 'luonto', 'ominaisuus', 'toiminta'],
  uudistettu: true,

  /* Jäädytetyt 23 uutta sanaa (UUDISTUS_TREMBAO_SANAT.md l09): 20 sanaa + kuukaudet lohkona (12 avainta = 3 sanaa).
     Avain = rivin pääsana: grau = grau(s), ano novo = Ano Novo / Réveillon, dá pra = dá pra…? / não dá. Rivien muut
     muodot (graus, réveillon, não dá, posso, pode, digo, diz, dou, dá …) ovat sanat-kentässä tai aiemmin. */
  sanasto: [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
    'verão', 'inverno', 'calor', 'quente', 'chuva', 'chover', 'sol', 'guarda-chuva', 'neve', 'tempo',
    'poder', 'dizer', 'dar', 'dá pra', 'roupa', 'que vem', 'casaco', 'bermuda', 'grau', 'ano novo'
  ],

  sanat: {
    'nevar': { fi: 'sataa lunta', aa: 'ne-VAH', ipa: '[neˈvah]', sl: 'verbi, perusmuoto' },
    'nevando': { fi: 'sataa lunta (juuri nyt)', aa: 'ne-VÃ-du', ipa: '[neˈvɐ̃du]', sl: 'verbi {nevar}, gerundi', huom: 'está nevando = sataa lunta' },
    'tempo': { fi: 'sää; aika', aa: 'TẼ-pu', ipa: '[ˈtẽpu]', sl: 'substantiivi, maskuliini', huom: 'como está o tempo? = millainen sää on?' },
  // <SANAT>
    // jakson uudet sanat ja ilmaukset (uudistus 14.12.2026)
    'poder': { fi: 'voida; saada (lupa)', aa: 'po-DEH', ipa: '[poˈdeh]', sl: 'verbi, perusmuoto', huom: 'epäsäännöllinen: eu {posso}, você {pode}, nós {podemos}, eles {podem}; Posso…? = Saanko…?; Não pode = ei saa' },
    'dizer': { fi: 'sanoa', aa: 'di-ZEH', ipa: '[dʒiˈzeh]', sl: 'verbi, perusmuoto', huom: 'epäsäännöllinen: eu {digo}, você {diz}, eles {dizem}' },
    'dar': { fi: 'antaa', aa: 'DAH', ipa: '[dah]', sl: 'verbi, perusmuoto', huom: 'epäsäännöllinen: eu {dou}, você {dá}, nós {damos}, eles {dão}; vrt. {dá pra}' },
    'dá pra': { fi: 'onnistuuko…?, voiko…? (puhekieltä)', aa: 'DA pra', ipa: '[ˈda pɾa]', sl: 'ilmaus, puhekieli', huom: 'Dá pra pagar com cartão? = Voiko maksaa kortilla? Vastaus Dá! tai {não dá}; kirjakielessä dá para' },
    'não dá': { fi: 'ei onnistu, ei käy', aa: 'NÃU DA', ipa: '[nɐ̃w ˈda]', sl: 'ilmaus, puhekieli', huom: 'Hoje não dá = tänään ei onnistu; kysymys {dá pra}' },
    'guarda-chuva': { fi: 'sateenvarjo', aa: 'guah-da-SHU-va', ipa: '[ɡwahdɐˈʃuvɐ]', sl: 'substantiivi, maskuliini', huom: '{guarda} = suojaa + {chuva} = sade; monikko {guarda-chuvas}' },
    'guarda-chuvas': { fi: 'sateenvarjot', aa: 'guah-da-SHU-vas', ipa: '[ɡwahdɐˈʃuvɐs]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {guarda-chuva}' },
    'guarda': { fi: 'suojaa, vartioi; vartija', aa: 'GUAH-da', ipa: '[ˈɡwahdɐ]', sl: 'verbi; substantiivi', huom: '{guarda-chuva} = sateenvarjo (”suojaa sateelta”)' },
    'roupa': { fi: 'vaate; vaatteet', aa: 'HOU-pa', ipa: '[ˈhowpɐ]', sl: 'substantiivi, feminiini', huom: 'roupa leve = kevyet vaatteet; monikko {roupas}' },
    'leve': { fi: 'kevyt', aa: 'LE-vi', ipa: '[ˈlɛvi]', sl: 'adjektiivi', huom: 'sama muoto miehelle ja naiselle; monikko {leves}' },
    'que vem': { fi: 'ensi (seuraava)', aa: 'ki VẼI', ipa: '[ki ˈvẽj]', sl: 'ilmaus', huom: 'kirjaimellisesti ”joka tulee”: o {mês que vem} = ensi kuu, o {ano que vem} = ensi vuosi' },
    'mês que vem': { fi: 'ensi kuu; ensi kuussa', aa: 'MES ki VẼI', ipa: '[ˈmes ki ˈvẽj]', sl: 'ilmaus', huom: 'no mês que vem = ensi kuussa; {mês} + {que vem}' },
    'ano que vem': { fi: 'ensi vuosi; ensi vuonna', aa: 'Ã-nu ki VẼI', ipa: '[ˈɐ̃nu ki ˈvẽj]', sl: 'ilmaus', huom: '{ano} + {que vem}' },
    'ano novo': { fi: 'uusivuosi', aa: 'Ã-nu NO-vu', ipa: '[ˈɐ̃nu ˈnovu]', sl: 'substantiivi, maskuliini', huom: 'o Ano Novo = 1.1.; uudenvuodenaatto on {réveillon}; {feliz ano novo} = hyvää uutta vuotta' },
    'ano-novo': { fi: 'uusivuosi (juhla)', aa: 'Ã-nu NO-vu', ipa: '[ˈɐ̃nu ˈnovu]', sl: 'substantiivi, maskuliini', huom: 'sanakirjan kirjoitusasu juhlan nimelle (Ano-Novo); perusmuoto {ano novo}, arkitekstissä usein erillään' },
    'feliz ano novo': { fi: 'hyvää uutta vuotta!', aa: 'fe-LIZ Ã-nu NO-vu', ipa: '[feˈliz ˈɐ̃nu ˈnovu]', sl: 'tervehdys', huom: '{feliz} + {ano novo}' },
    'réveillon': { fi: 'uudenvuodenaatto ja sen juhla', aa: 'he-ve-JÕ', ipa: '[heveˈjõ]', sl: 'substantiivi, maskuliini', huom: 'ranskasta; o Réveillon = 31.12. illan juhla; uusivuosi on {ano novo}' },
    'viajar': { fi: 'matkustaa', aa: 'vi-a-ZHAH', ipa: '[viaˈʒah]', sl: 'verbi, perusmuoto', huom: 'a gente {viaja} = matkustamme' },
    'previsão': { fi: 'ennuste', aa: 'pre-vi-ZÃU', ipa: '[pɾeviˈzɐ̃w]', sl: 'substantiivi, feminiini' },
    'previsão do tempo': { fi: 'sääennuste', aa: 'pre-vi-ZÃU du TẼ-pu', ipa: '[pɾeviˈzɐ̃w du ˈtẽpu]', sl: 'ilmaus', huom: '{previsão} = ennuste + {tempo} = sää' },
    'menos': { fi: 'vähemmän; (lämpötilasta) miinus', aa: 'ME-nus', ipa: '[ˈmenus]', sl: 'adverbi', huom: 'menos cinco graus = miinus viisi astetta' },
    'que loucura': { fi: 'mikä hulluus!', aa: 'ki lou-KU-ra', ipa: '[ki lowˈkuɾɐ]', sl: 'huudahdus', huom: '{loucura} = hulluus' },
    'loucura': { fi: 'hulluus', aa: 'lou-KU-ra', ipa: '[lowˈkuɾɐ]', sl: 'substantiivi, feminiini' },
    'para quê': { fi: 'mitä varten?, mihin sitä?', aa: 'pa-ra KE', ipa: '[paɾɐ ˈke]', sl: 'kysymys', huom: 'lauseen lopussa {quê} saa hatun' },
    'que bom': { fi: 'kiva!, hyvä!', aa: 'ki BÕ', ipa: '[ki ˈbõ]', sl: 'huudahdus' },
    'que calor': { fi: 'mikä helle!, onpa kuuma!', aa: 'ki ka-LOH', ipa: '[ki kaˈloh]', sl: 'huudahdus', huom: 'Minasissa usein Nó, que calor!' },
    'época das chuvas': { fi: 'sadekausi', aa: 'E-po-ka das SHU-vas', ipa: '[ˈɛpokɐ das ˈʃuvɐs]', sl: 'ilmaus', huom: 'Belo Horizontessa lokakuusta maaliskuuhun' },
    'boa ideia': { fi: 'hyvä idea!', aa: 'BO-a i-DEI-a', ipa: '[ˈboɐ iˈdejɐ]', sl: 'huudahdus', huom: '{ideia} = idea' },
    'ideia': { fi: 'idea, ajatus', aa: 'i-DEI-a', ipa: '[iˈdejɐ]', sl: 'substantiivi, feminiini' },
    'ainda': { fi: 'vielä', aa: 'a-Ĩ-da', ipa: '[aˈĩdɐ]', sl: 'adverbi' },
    'lá fora': { fi: 'ulkona', aa: 'LA FO-ra', ipa: '[ˈla ˈfɔɾɐ]', sl: 'ilmaus' },
    'já': { fi: 'jo; heti', aa: 'ZHA', ipa: '[ʒa]', sl: 'adverbi' },
    'está escuro': { fi: 'on pimeää', aa: 'es-TA es-KU-ru', ipa: '[esˈta esˈkuɾu]', sl: 'ilmaus' },
    'ficam': { fi: 'jäävät; ovat (jossakin)', aa: 'FI-kãu', ipa: '[ˈfikɐ̃w]', sl: 'verbi', huom: 'perusmuoto {ficar}' },
    'trens': { fi: 'kamppeet, jutut (puhekieltä); junat', aa: 'TRẼIS', ipa: '[tɾẽjs]', sl: 'substantiivi, maskuliini monikko, puhekieli', huom: 'Minas: yksikkö {trem}; Que trens são esses? = Mitä kamppeita nuo ovat?' },
    'cartões': { fi: 'kortit', aa: 'kah-TÕIS', ipa: '[kahˈtõjs]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {cartão}' },
    'pães de queijo': { fi: 'juustopullat', aa: 'PÃIZ di KEI-zhu', ipa: '[ˈpɐ̃jz dʒi ˈkejʒu]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {pão de queijo}' },
    'bermudas': { fi: 'shortsit (monta paria)', aa: 'beh-MU-das', ipa: '[behˈmudɐs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö {bermuda}' },
    'celulares': { fi: 'kännykät', aa: 'se-lu-LA-ris', ipa: '[seluˈlaɾis]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {celular}' },
    'sacolões': { fi: 'hedelmä- ja vihanneskaupat', aa: 'sa-ko-LÕIS', ipa: '[sakoˈlõjs]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {sacolão}' },
    'professores': { fi: 'opettajat', aa: 'pro-fe-SO-ris', ipa: '[pɾofeˈsoɾis]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {professor}' },
    'aluguéis': { fi: 'vuokrat', aa: 'a-lu-GEIS', ipa: '[aluˈɡɛjs]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {aluguel}' },
    // kuukaudet
    'janeiro': { fi: 'tammikuu', aa: 'zha-NEI-ru', ipa: '[ʒaˈnejɾu]', sl: 'substantiivi, maskuliini', huom: 'kuukaudet kirjoitetaan pienellä' },
    'fevereiro': { fi: 'helmikuu', aa: 'fe-ve-REI-ru', ipa: '[feveˈɾejɾu]', sl: 'substantiivi, maskuliini' },
    'março': { fi: 'maaliskuu', aa: 'MAH-su', ipa: '[ˈmahsu]', sl: 'substantiivi, maskuliini' },
    'abril': { fi: 'huhtikuu', aa: 'a-BRIU', ipa: '[aˈbɾiw]', sl: 'substantiivi, maskuliini' },
    'maio': { fi: 'toukokuu', aa: 'MAI-u', ipa: '[ˈmaju]', sl: 'substantiivi, maskuliini' },
    'junho': { fi: 'kesäkuu', aa: 'ZHŨ-nju', ipa: '[ˈʒũɲu]', sl: 'substantiivi, maskuliini' },
    'julho': { fi: 'heinäkuu', aa: 'ZHU-lju', ipa: '[ˈʒuʎu]', sl: 'substantiivi, maskuliini' },
    'agosto': { fi: 'elokuu', aa: 'a-GOS-tu', ipa: '[aˈɡostu]', sl: 'substantiivi, maskuliini' },
    'setembro': { fi: 'syyskuu', aa: 'se-TẼ-bru', ipa: '[seˈtẽbɾu]', sl: 'substantiivi, maskuliini' },
    'outubro': { fi: 'lokakuu', aa: 'ou-TU-bru', ipa: '[owˈtubɾu]', sl: 'substantiivi, maskuliini' },
    'novembro': { fi: 'marraskuu', aa: 'no-VẼ-bru', ipa: '[noˈvẽbɾu]', sl: 'substantiivi, maskuliini' },
    'dezembro': { fi: 'joulukuu', aa: 'de-ZẼ-bru', ipa: '[deˈzẽbɾu]', sl: 'substantiivi, maskuliini' },
    // vuodenajat ja sää
    'primavera': { fi: 'kevät', aa: 'pri-ma-VE-ra', ipa: '[pɾimaˈvɛɾɐ]', sl: 'substantiivi, feminiini' },
    'verão': { fi: 'kesä', aa: 've-RÃU', ipa: '[veˈɾɐ̃w]', sl: 'substantiivi, maskuliini', huom: 'espanjaksi verano' },
    'outono': { fi: 'syksy', aa: 'ou-TO-nu', ipa: '[owˈtonu]', sl: 'substantiivi, maskuliini', huom: 'espanjaksi otoño' },
    'inverno': { fi: 'talvi', aa: 'ĩ-VEH-nu', ipa: '[ĩˈvɛhnu]', sl: 'substantiivi, maskuliini', huom: 'espanjaksi invierno' },
    'calor': { fi: 'kuumuus, helle', aa: 'ka-LOH', ipa: '[kaˈloh]', sl: 'substantiivi, maskuliini', huom: 'faz calor = on kuuma (säästä); tô com calor = minulla on kuuma' },
    'chuva': { fi: 'sade', aa: 'SHU-va', ipa: '[ˈʃuvɐ]', sl: 'substantiivi, feminiini', huom: 'verbi {chover}' },
    'chuvas': { fi: 'sateet', aa: 'SHU-vas', ipa: '[ˈʃuvɐs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö {chuva}' },
    'chover': { fi: 'sataa (vettä)', aa: 'sho-VEH', ipa: '[ʃoˈveh]', sl: 'verbi, perusmuoto' },
    'chove': { fi: 'sataa', aa: 'SHO-vi', ipa: '[ˈʃɔvi]', sl: 'verbi {chover}', huom: 'vain hän-muoto' },
    'chovendo': { fi: 'satamassa', aa: 'sho-VẼ-du', ipa: '[ʃoˈvẽdu]', sl: 'gerúndio, verbi {chover}', huom: 'está chovendo = nyt sataa' },
    'nublado': { fi: 'pilvinen', aa: 'nu-BLA-du', ipa: '[nuˈbladu]', sl: 'adjektiivi' },
    'seco': { fi: 'kuiva', aa: 'SE-ku', ipa: '[ˈseku]', sl: 'adjektiivi' },
    'neve': { fi: 'lumi', aa: 'NE-vi', ipa: '[ˈnɛvi]', sl: 'substantiivi, feminiini', huom: 'tem neve = on lunta; sataa lunta = {nevar}' },
    'nuvem': { fi: 'pilvi', aa: 'NU-vẽi', ipa: '[ˈnuvẽj]', sl: 'substantiivi, feminiini' },
    'grau': { fi: 'aste', aa: 'GRAU', ipa: '[ɡɾaw]', sl: 'substantiivi, maskuliini' },
    'graus': { fi: 'astetta, asteet', aa: 'GRAUS', ipa: '[ɡɾaws]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {grau}' },
    'faz calor': { fi: 'on kuuma', aa: 'FAS ka-LOH', ipa: '[fas kaˈloh]', sl: 'ilmaus', huom: 'kirjaimellisesti ”tekee kuumaa”' },
    'faz frio': { fi: 'on kylmä', aa: 'FAS FRIU', ipa: '[fas fɾiw]', sl: 'ilmaus' },
    'faz sol': { fi: 'on aurinkoista', aa: 'FAS SOU', ipa: '[fas sɔw]', sl: 'ilmaus' },
    'faz vento': { fi: 'tuulee', aa: 'FAZ VẼ-tu', ipa: '[faz ˈvẽtu]', sl: 'ilmaus' },
    'tem sol': { fi: 'aurinko paistaa', aa: 'TẼI SOU', ipa: '[tẽj sɔw]', sl: 'ilmaus' },
    'está nublado': { fi: 'on pilvistä', aa: 'es-TA nu-BLA-du', ipa: '[esˈta nuˈbladu]', sl: 'ilmaus' },
    'está chovendo': { fi: 'nyt sataa', aa: 'es-TA sho-VẼ-du', ipa: '[esˈta ʃoˈvẽdu]', sl: 'ilmaus' },
    'vento': { fi: 'tuuli', aa: 'VẼ-tu', ipa: '[ˈvẽtu]', sl: 'substantiivi, maskuliini' },
    // järjestysluvut
    'primeiro': { fi: 'ensimmäinen', aa: 'pri-MEI-ru', ipa: '[pɾiˈmejɾu]', sl: 'järjestysluku', huom: 'nainen {primeira}' },
    'primeira': { fi: 'ensimmäinen (feminiini)', aa: 'pri-MEI-ra', ipa: '[pɾiˈmejɾɐ]', sl: 'järjestysluku' },
    'segundo': { fi: 'toinen', aa: 'se-GŨ-du', ipa: '[seˈɡũdu]', sl: 'järjestysluku', huom: 'myös ”sekunti”; nainen {segunda}' },
    'segunda': { fi: 'toinen (feminiini)', aa: 'se-GŨ-da', ipa: '[seˈɡũdɐ]', sl: 'järjestysluku' },
    'terceiro': { fi: 'kolmas', aa: 'teh-SEI-ru', ipa: '[tehˈsejɾu]', sl: 'järjestysluku' },
    'terceira': { fi: 'kolmas (feminiini)', aa: 'teh-SEI-ra', ipa: '[tehˈsejɾɐ]', sl: 'järjestysluku' },
    'quarta': { fi: 'neljäs (feminiini)', aa: 'KUAH-ta', ipa: '[ˈkwahtɐ]', sl: 'järjestysluku', huom: '{quarto} = neljäs ja makuuhuone' },
    'quinto': { fi: 'viides', aa: 'KĨ-tu', ipa: '[ˈkĩtu]', sl: 'järjestysluku' },
    'quinta': { fi: 'viides (feminiini)', aa: 'KĨ-ta', ipa: '[ˈkĩtɐ]', sl: 'järjestysluku' },
    'sexto': { fi: 'kuudes', aa: 'SES-tu', ipa: '[ˈsestu]', sl: 'järjestysluku' },
    'sexta': { fi: 'kuudes (feminiini)', aa: 'SES-ta', ipa: '[ˈsestɐ]', sl: 'järjestysluku' },
    'sétimo': { fi: 'seitsemäs', aa: 'SE-tsi-mu', ipa: '[ˈsɛtʃimu]', sl: 'järjestysluku' },
    'sétima': { fi: 'seitsemäs (feminiini)', aa: 'SE-tsi-ma', ipa: '[ˈsɛtʃimɐ]', sl: 'järjestysluku' },
    'oitavo': { fi: 'kahdeksas', aa: 'oi-TA-vu', ipa: '[ojˈtavu]', sl: 'järjestysluku' },
    'oitava': { fi: 'kahdeksas (feminiini)', aa: 'oi-TA-va', ipa: '[ojˈtavɐ]', sl: 'järjestysluku' },
    'nono': { fi: 'yhdeksäs', aa: 'NO-nu', ipa: '[ˈnonu]', sl: 'järjestysluku' },
    'nona': { fi: 'yhdeksäs (feminiini)', aa: 'NO-na', ipa: '[ˈnonɐ]', sl: 'järjestysluku' },
    'décimo': { fi: 'kymmenes', aa: 'DE-si-mu', ipa: '[ˈdɛsimu]', sl: 'järjestysluku' },
    'décima': { fi: 'kymmenes (feminiini)', aa: 'DE-si-ma', ipa: '[ˈdɛsimɐ]', sl: 'järjestysluku' },
    'sexta-feira': { fi: 'perjantai', aa: 'SES-ta-FEI-ra', ipa: '[ˈsestɐ ˈfejɾɐ]', sl: 'substantiivi, feminiini' },
    'quinze': { fi: 'viisitoista', aa: 'KĨ-zi', ipa: '[ˈkĩzi]', sl: 'lukusana' },
    'doze': { fi: 'kaksitoista', aa: 'DO-zi', ipa: '[ˈdozi]', sl: 'lukusana' },
    'duas': { fi: 'kaksi (feminiinisanan edellä)', aa: 'DU-as', ipa: '[ˈduɐs]', sl: 'lukusana', huom: 'maskuliini {dois}' },
    'muitos': { fi: 'monta, paljon (maskuliini monikko)', aa: 'MŨI-tus', ipa: '[ˈmũjtus]', sl: 'pronomini' },
    // verbit
    'posso': { fi: '(minä) voin; saan', aa: 'PO-su', ipa: '[ˈpɔsu]', sl: 'verbi {poder}', huom: 'espanjassa puedo' },
    'pode': { fi: 'voi, voit; saa, saat', aa: 'PO-di', ipa: '[ˈpɔdʒi]', sl: 'verbi {poder}', huom: 'voisitko…? = você pode…?' },
    'podemos': { fi: '(me) voimme', aa: 'po-DE-mus', ipa: '[poˈdemus]', sl: 'verbi {poder}' },
    'podem': { fi: '(he) voivat', aa: 'PO-dẽi', ipa: '[ˈpɔdẽj]', sl: 'verbi {poder}' },
    'digo': { fi: '(minä) sanon', aa: 'DI-gu', ipa: '[ˈdʒiɡu]', sl: 'verbi {dizer}' },
    'dizemos': { fi: '(me) sanomme', aa: 'di-ZE-mus', ipa: '[dʒiˈzemus]', sl: 'verbi {dizer}' },
    'dizem': { fi: '(he) sanovat', aa: 'DI-zẽi', ipa: '[ˈdʒizẽj]', sl: 'verbi {dizer}' },
    'dou': { fi: '(minä) annan', aa: 'DOU', ipa: '[dow]', sl: 'verbi {dar}' },
    'dá': { fi: 'antaa; annat', aa: 'DA', ipa: '[da]', sl: 'verbi {dar}', huom: 'vrt. {da} = {de} + {a}; {dá pra} = onnistuuko' },
    'damos': { fi: '(me) annamme', aa: 'DÃ-mus', ipa: '[ˈdɐ̃mus]', sl: 'verbi {dar}' },
    'dão': { fi: '(he) antavat', aa: 'DÃU', ipa: '[dɐ̃w]', sl: 'verbi {dar}' },
    'prepara': { fi: 'valmistelee; valmistelet', aa: 'pre-PA-ra', ipa: '[pɾeˈpaɾɐ]', sl: 'verbi {preparar}' },
    'viaja': { fi: 'matkustaa; matkustat', aa: 'vi-A-zha', ipa: '[viˈaʒɐ]', sl: 'verbi {viajar}' },
    'compro': { fi: '(minä) ostan', aa: 'KÕ-pru', ipa: '[ˈkõpɾu]', sl: 'verbi {comprar}' },
    'fecha': { fi: 'sulkee; suljet', aa: 'FE-sha', ipa: '[ˈfɛʃɐ]', sl: 'verbi {fechar}' },
    'comem': { fi: '(he) syövät', aa: 'KO-mẽi', ipa: '[ˈkomẽj]', sl: 'verbi {comer}' },
    'abrem': { fi: '(he) avaavat', aa: 'A-brẽi', ipa: '[ˈabɾẽj]', sl: 'verbi {abrir}' },
    // vaatteet, muut
    'casaco': { fi: 'takki', aa: 'ka-ZA-ku', ipa: '[kaˈzaku]', sl: 'substantiivi, maskuliini', huom: 'monikko {casacos}' },
    'casacos': { fi: 'takit', aa: 'ka-ZA-kus', ipa: '[kaˈzakus]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {casaco}' },
    'bermuda': { fi: 'shortsit', aa: 'beh-MU-da', ipa: '[behˈmudɐ]', sl: 'substantiivi, feminiini', huom: 'yksikössä: uma bermuda = yhdet shortsit' },
    'camisas': { fi: 'paidat', aa: 'ka-MI-zas', ipa: '[kaˈmizɐs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö camisa' },
    'roupas': { fi: 'vaatteet', aa: 'HOU-pas', ipa: '[ˈhowpɐs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö {roupa}' },
    'leves': { fi: 'kevyet', aa: 'LE-vis', ipa: '[ˈlɛvis]', sl: 'adjektiivi, monikko', huom: 'yksikkö {leve}' },
    'grandes': { fi: 'isot', aa: 'GRÃ-dis', ipa: '[ˈɡɾɐ̃dʒis]', sl: 'adjektiivi, monikko', huom: 'yksikkö {grande}' },
    'fora': { fi: 'ulkona', aa: 'FO-ra', ipa: '[ˈfɔɾɐ]', sl: 'adverbi', huom: 'lá fora = ulkona' },
    'favorita': { fi: 'lempi- (feminiini)', aa: 'fa-vo-RI-ta', ipa: '[favoˈɾitɐ]', sl: 'adjektiivi', huom: 'maskuliini {favorito}' },
    'mala': { fi: 'matkalaukku', aa: 'MA-la', ipa: '[ˈmalɐ]', sl: 'substantiivi, feminiini' },
    'amanhã': { fi: 'huomenna', aa: 'a-mã-NJÃ', ipa: '[amɐ̃ˈɲɐ̃]', sl: 'adverbi', huom: 'ANSA! Espanjan mañana = aamu ja huomenna. Portugaliksi huomenna = {amanhã}, aamu = {manhã}' },
    'manhã': { fi: 'aamu', aa: 'mã-NJÃ', ipa: '[mɐ̃ˈɲɐ̃]', sl: 'substantiivi, feminiini', huom: 'huomenna on {amanhã}!' },
    'papai noel': { fi: 'joulupukki', aa: 'pa-PAI no-EU', ipa: '[paˈpaj noˈɛw]', sl: 'nimi', huom: 'kirjaimellisesti ”isä Noel”' },
    // monikot
    'casas': { fi: 'talot, kodit', aa: 'KA-zas', ipa: '[ˈkazɐs]', sl: 'substantiivi, feminiini monikko' },
    'mães': { fi: 'äidit', aa: 'MÃIS', ipa: '[mɐ̃js]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö {mãe}' },
    'mulheres': { fi: 'naiset', aa: 'mu-LJE-ris', ipa: '[muˈʎɛɾis]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö mulher' },
    'vezes': { fi: 'kertaa', aa: 'VE-zis', ipa: '[ˈvezis]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö {vez}' },
    'homens': { fi: 'miehet', aa: 'O-mẽis', ipa: '[ˈomẽjs]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {homem}' },
    'viagens': { fi: 'matkat', aa: 'vi-A-zhẽis', ipa: '[viˈaʒẽjs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö viagem' },
    'animais': { fi: 'eläimet', aa: 'a-ni-MAIS', ipa: '[aniˈmajs]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö animal' },
    'hotéis': { fi: 'hotellit', aa: 'o-TEIS', ipa: '[oˈtɛjs]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {hotel}' },
    'azuis': { fi: 'siniset', aa: 'a-ZUIS', ipa: '[aˈzujs]', sl: 'adjektiivi, monikko', huom: 'yksikkö {azul}' },
    'aviões': { fi: 'lentokoneet', aa: 'a-vi-ÕIS', ipa: '[aviˈõjs]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö avião' },
    'estações': { fi: 'asemat; vuodenajat', aa: 'es-ta-SÕIS', ipa: '[estaˈsõjs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö estação' },
    'pães': { fi: 'leivät', aa: 'PÃIS', ipa: '[pɐ̃js]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {pão}' },
    'mãos': { fi: 'kädet', aa: 'MÃUS', ipa: '[mɐ̃ws]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö mão' },
    'irmãos': { fi: 'veljet; sisarukset', aa: 'ih-MÃUS', ipa: '[ihˈmɐ̃ws]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {irmão}' },
    'países': { fi: 'maat', aa: 'pa-I-zis', ipa: '[paˈizis]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {país}' },
    'meses': { fi: 'kuukaudet', aa: 'ME-zis', ipa: '[ˈmezis]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {mês}' },
    'lápis': { fi: 'lyijykynä, lyijykynät', aa: 'LA-pis', ipa: '[ˈlapis]', sl: 'substantiivi, maskuliini', huom: 'monikko sama' },
    'ônibus': { fi: 'linja-auto', aa: 'O-ni-bus', ipa: '[ˈonibus]', sl: 'substantiivi, maskuliini', huom: 'monikko sama' },
    'amigos': { fi: 'ystävät', aa: 'a-MI-gus', ipa: '[aˈmiɡus]', sl: 'substantiivi, maskuliini monikko', huom: 'yksikkö {amigo}' },
    'as': { fi: 'määräinen artikkeli (feminiini monikko)', aa: 'as', ipa: '[as]', sl: 'artikkeli', huom: 'yksikkö {a}' },
    'uns': { fi: 'jotkut, muutamat (maskuliini)', aa: 'ũs', ipa: '[ũs]', sl: 'artikkeli, monikko', huom: 'yksikkö {um}' },
    'umas': { fi: 'jotkut, muutamat (feminiini)', aa: 'U-mas', ipa: '[ˈumɐs]', sl: 'artikkeli, monikko', huom: 'yksikkö {uma}' },
    'das': { fi: '-sta (feminiini monikko); jonkun (feminiini monikko)', aa: 'das', ipa: '[das]', sl: 'prepositio + artikkeli', huom: '{de} + {as}' },
    'nos': { fi: '-ssa (maskuliini monikko)', aa: 'nus', ipa: '[nus]', sl: 'prepositio + artikkeli', huom: '{em} + {os}' },
    'nas': { fi: '-ssa (feminiini monikko)', aa: 'nas', ipa: '[nas]', sl: 'prepositio + artikkeli', huom: '{em} + {as}' },
    'dos': { fi: '-sta (maskuliini monikko)', aa: 'dus', ipa: '[dus]', sl: 'prepositio + artikkeli', huom: '{de} + {os}' },
    'eles': { fi: 'he (miehet tai sekaryhmä)', aa: 'E-lis', ipa: '[ˈelis]', sl: 'persoonapronomini', huom: 'nainen elas' },
    'noel': { fi: 'Noel (joulupukin nimessä)', aa: 'no-EU', ipa: '[noˈɛw]', sl: 'nimi', huom: '{papai noel} = joulupukki' }
  // </SANAT>
  },

  html: `
<ul class="tavoitteet">
  <li>Osaat kuukaudet ja päivämäärän ja sanot ”ensi kuussa”.</li>
  <li>Osaat puhua säästä ja vaatteista: <span class="pt">faz calor</span>, <span class="pt">chove</span>, <span class="pt">tem neve</span>.</li>
  <li>Osaat verbit <span class="pt">poder</span>, <span class="pt">dizer</span> ja <span class="pt">dar</span>, kysymyksen <span class="pt">dá pra…?</span> ja monikon.</li>
</ul>
<p data-paikka="helsinki-lumi">Helsinki, Sörnäinen, marraskuu. Ulkona on pimeää ja kylmää. Jay pakkaa matkalaukkua Brasiliaan ja saa kuulla, että joulu Belo Horizontessa on kesällä.</p>

<!-- O1 Dialogi → T1 -->
<section class="osio">
  <h2>Dialogi: Verão no Natal?</h2>
  <p class="ohje">Kuuntele ensin ilman suomennoksia. Jay tekee virheen, joka tulee espanjasta. Löydätkö sen? Sitten roolileikki: puhu Jayn osuudet.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Helsinki, marraskuu. On kylmä ja pimeää.">Helsinque, novembro. Faz frio e está escuro.</p>
    <figure class="tarinakuva" data-tarinakuva="t09-1" data-alt="Piirros: kotona Sörnäisissä on iltapäivä, mutta ikkunan takana on jo pimeää ja ikkunalla palaa kynttiläkaari. Maia osoittaa ikkunaa ihmeissään, Jay istuu sohvalla ja hymyilee."></figure>
    <p class="s" data-h="kertoja" data-fi="Jay pakkaa matkalaukkua Brasiliaan.">Jay prepara a mala para o Brasil.</p>
    <p class="s" data-h="jay" data-fi="Maia, voinko ottaa mukaan ison takkini?">Maia, posso levar o meu casaco grande?</p>
    <p class="s" data-h="maia" data-fi="Mihin sitä? Joulukuussa Brasiliassa on kesä!">Para quê? Em dezembro, no Brasil, é verão!</p>
    <p class="s" data-h="jay" data-fi="Kesä jouluna? Mikä hulluus!">Verão no Natal? Que loucura!</p>
    <p class="s" data-h="maia" data-fi="Kyllä. Belo Horizontessa on kuuma ja sataa paljon.">Sim. Em Belo Horizonte faz calor e chove muito.</p>
    <p class="s" data-h="jay" data-fi="Montako astetta siellä on?">Quantos graus faz lá?</p>
    <p class="s" data-h="maia" data-fi="Noin kaksikymmentäkahdeksan astetta.">Mais ou menos vinte e oito graus.</p>
    <p class="s" data-h="jay" data-fi="Kaksikymmentäkahdeksan! Täällä on tänään kaksi astetta.">Vinte e oito! Hoje aqui faz dois graus.</p>
    <p class="s" data-h="maia" data-fi="Sitten tarvitset kevyitä vaatteita, et takkeja.">Então você precisa de roupas leves, não de casacos.</p>
    <p class="s" data-h="jay" data-fi="Minulla on vain kolme paitaa ja shortsit.">Eu só tenho três camisas e uma bermuda.</p>
    <p class="s" data-h="maia" data-fi="Voit ostaa lisää siellä. Me matkustamme kahdentenakymmenentenä joulukuuta.">Você pode comprar mais lá. A gente viaja no dia vinte de dezembro.</p>
    <p class="s" data-h="jay" data-fi="Kahdentenakymmenentenä? Sehän on ensi kuussa!">Dia vinte? Então é no mês que vem!</p>
    <p class="s" data-h="maia" data-fi="Niin! Ja uusivuosi on BH:ssa, minun perheeni kanssa.">É! E o Ano Novo é em BH, com a minha família.</p>
    <p class="s" data-h="jay" data-fi="Sitten aamulla ostan kevyitä vaatteita. (Jay tarkoittaa: huomenna)">Então manhã eu compro roupas leves.</p>
    <p class="s" data-h="maia" data-fi="Amanhã! ”Manhã” on aamu. ”Amanhã” on huominen päivä.">Amanhã! “Manhã” é de manhã. “Amanhã” é o dia depois de hoje.</p>
    <p class="s" data-h="jay" data-fi="Amanhã, amanhã. Entä talvi? Onko siellä hyvin kylmä?">Amanhã, amanhã. E o inverno? Faz muito frio lá?</p>
    <p class="s" data-h="maia" data-fi="Ei. Heinäkuussa on talvi, mutta on kuivaa ja vähän kylmää.">Não. Em julho é inverno, mas é seco e faz pouco frio.</p>
    <p class="s" data-h="jay" data-fi="Kiva! Entä milloin on sadekausi Belo Horizontessa?">Que bom! E quando é a época das chuvas em Belo Horizonte?</p>
    <p class="s" data-h="maia" data-fi="Lokakuusta maaliskuuhun. Joulukuussa sataa joka päivä.">De outubro a março. Em dezembro chove todo dia.</p>
    <p class="s" data-h="jay" data-fi="Selvä. Annan ison takin Kouvoselle.">Tudo bem. Eu dou o casaco grande para o Kouvonen.</p>
    <p class="s" data-h="maia" data-fi="Hyvä idea! Ja sinä sanot hänelle ”hyvää joulua”.">Boa ideia! E você diz “Feliz Natal” para ele.</p>
    <p class="s" data-h="jay" data-fi="Hyvää joulua, Kouvonen! Ja nyt on marraskuu.">Feliz Natal, Kouvonen! E ainda é novembro.</p>
    <p class="s" data-h="kertoja" data-fi="Jay sulkee laukun. Ulkona on pimeää ja kylmä. Mutta Belo Horizontessa on jo kesä.">Jay fecha a mala. Lá fora está escuro e faz frio. Mas em Belo Horizonte já é verão.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Täydennä dialogi</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="verão, calor, que vem, dou, inverno, frio">
      <p>Maia: <span class="pt">Para quê? Em dezembro, no Brasil, é</span> <span class="aukko" data-oikea="verão"></span>!</p>
      <p>Maia: <span class="pt">Sim. Em Belo Horizonte faz</span> <span class="aukko" data-oikea="calor"></span> <span class="pt">e chove muito.</span></p>
      <p>Jay: <span class="pt">Dia vinte? Então é no mês</span> <span class="aukko" data-oikea="que vem"></span>!</p>
      <p>Jay: <span class="pt">Tudo bem. Eu</span> <span class="aukko" data-oikea="dou"></span> <span class="pt">o casaco grande para o Kouvonen.</span></p>
    </div>
  </div>
</section>

<!-- O2 Kuukaudet, päivämäärä ja ’ensi’ (lohko) → T2 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Kuukaudet, päivämäärä ja ”ensi”</h2>
  <p>Kuukaudet kirjoitetaan pienellä, ja ne ovat lähes samat kuin espanjassa: <span class="pt">janeiro, fevereiro, março, abril, maio, junho, julho, agosto, setembro, outubro, novembro, dezembro</span>. ”Joulukuussa” on <span class="pt">em dezembro</span>. Päivämäärä on <span class="pt">dia</span> + luku + <span class="pt">de</span> + kuukausi: <span class="pt">no dia vinte de dezembro</span>. Kuun ensimmäinen päivä on <span class="pt">primeiro</span>: <span class="pt">primeiro de janeiro</span>. <span class="pt">Que vem</span> on ”ensi”: <span class="pt">o mês que vem</span>, <span class="pt">o ano que vem</span>. Uusivuosi on <span class="pt">o Ano Novo</span>; uudenvuodenaatto ja sen juhla on <span class="pt">o Réveillon</span>.</p>
  <div class="teema" data-otsikko="Kuukaudet (pienellä alkukirjaimella)" data-sanat="janeiro,fevereiro,março,abril,maio,junho,julho,agosto,setembro,outubro,novembro,dezembro"></div>
  <p>Muut järjestysluvut (<span class="pt">segundo</span>, <span class="pt">terceiro</span>…) ovat taulukkona Treino-sivulla.</p>
  <ul class="esim">
    <li class="s" data-fi="Joulu on 25. joulukuuta.">O Natal é no dia vinte e cinco de dezembro.</li>
    <li class="s" data-fi="Uusivuosi on 1. tammikuuta.">O Ano Novo é no dia primeiro de janeiro.</li>
    <li class="s" data-fi="Hyvää uutta vuotta!">Feliz Ano Novo!</li>
    <li class="s" data-fi="Uudenvuodenaatto on 31. joulukuuta.">O Réveillon é no dia trinta e um de dezembro.</li>
    <li class="s" data-fi="Matkustamme ensi kuussa.">A gente viaja no mês que vem.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Kuukausi ja juhla</h3>
    <p class="ohje">Kirjoita puuttuva sana tai ilmaus. Suluissa on vihje.</p>
    <div class="aukot">
      <p>(25.12.) <span class="pt">O Natal é no dia vinte e cinco de</span> <span class="aukko" data-oikea="dezembro"></span>.</p>
      <p>(1.1., uusivuosi) <span class="pt">O</span> <span class="aukko" data-oikea="Ano Novo|Ano-Novo"></span> <span class="pt">é no dia primeiro de janeiro.</span></p>
      <p>(heinäkuu) <span class="pt">Em</span> <span class="aukko" data-oikea="julho"></span> <span class="pt">é inverno em BH.</span></p>
      <p>(uudenvuodenaatto) <span class="pt">No</span> <span class="aukko" data-oikea="Réveillon"></span><span class="pt">, a gente tá em BH com a família da Maia.</span></p>
    </div>
  </div>
</section>

<!-- O3 Sää: como tá o tempo? → T3 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Sää: como tá o tempo?</h2>
  <p><span class="pt">Tempo</span> on sekä aika että sää: <span class="pt">Como tá o tempo?</span> = Millainen sää on? Säästä sanotaan <span class="pt">faz</span> (verbistä <span class="pt">fazer</span>): <span class="pt">faz calor</span>, <span class="pt">faz frio</span>, <span class="pt">faz sol</span>, <span class="pt">faz vinte graus</span> (on 20 astetta). Sade on <span class="pt">a chuva</span>, sataa on <span class="pt">chover</span>: <span class="pt">chove</span>, ja juuri nyt <span class="pt">tá chovendo</span>. Lumi on <span class="pt">a neve</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Millainen sää tänään on?">Como tá o tempo hoje?</li>
    <li class="s" data-sanakuva="aurinko" data-fi="Aurinko paistaa, ja on 30 astetta.">Faz sol e faz trinta graus.</li>
    <li class="s" data-sanakuva="sataa" data-fi="Nyt sataa.">Está chovendo agora.</li>
    <li class="s" data-sanakuva="sateenvarjo" data-fi="Joulukuussa BH:ssa sataa paljon.">Em dezembro tem muita chuva em BH.</li>
    <li class="s" data-sanakuva="lumi" data-fi="Helsingissä on talvella lunta.">Em Helsinque tem neve no inverno.</li>
  </ul>
  <p><span class="pt">Quente</span> on kuuma asiasta: <span class="pt">o dia tá quente</span>. Ihmisestä sanotaan <span class="pt">tô com calor</span>, kuten <span class="pt">tô com frio</span>, ei <span class="pt">estou quente</span>. Minasissa helle saa huudahduksen <span class="pt">nó</span>.</p>
  <ul class="esim">
    <li class="s" data-h="maia" data-fi="Voi että, mikä helle! Minulla on kuuma.">Nó, que calor! Tô com calor.</li>
    <li class="s" data-fi="Suihkun vesi on kuumaa.">A água do chuveiro tá quente.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Sää</h3>
    <p class="ohje">Kirjoita sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="tempo, sol, quente, frio, calor">
      <p>(sää) <span class="pt">Como tá o</span> <span class="aukko" data-oikea="tempo"></span> <span class="pt">em BH?</span></p>
      <p>(aurinkoista) <span class="pt">No Rio faz</span> <span class="aukko" data-oikea="sol"></span> <span class="pt">e trinta e cinco graus.</span></p>
      <p>(kuuma) <span class="pt">O dia tá</span> <span class="aukko" data-oikea="quente"></span> <span class="pt">hoje: trinta graus!</span></p>
    </div>
  </div>
</section>

<!-- O4 Vuodenajat ja vaatteet → T4 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Vuodenajat ja vaatteet</h2>
  <p>Belo Horizontessa kesä (<span class="pt">o verão</span>) on joulukuusta maaliskuuhun: kuuma ja sateinen. Talvi (<span class="pt">o inverno</span>) on kesäkuusta syyskuuhun: kuiva, ja aamut ovat viileitä. Kevättä ja syksyä (<span class="pt">primavera</span>, <span class="pt">outono</span>) BH:ssa tuskin huomaa; siellä puhutaan sadekaudesta ja kuivasta kaudesta. <span class="pt">Roupa</span> on vaate tai vaatteet. Matkalaukkuun: <span class="pt">bermuda</span> (shortsit) ja <span class="pt">guarda-chuva</span> (sateenvarjo: <span class="pt">guarda</span> = suojaa, <span class="pt">chuva</span> = sade). <span class="pt">Casaco</span> (takki) jää Suomeen.</p>
  <ul class="esim">
    <li class="s" data-fi="Kesällä BH:ssa on kuuma ja sataa.">No verão, em BH, faz calor e chove.</li>
    <li class="s" data-fi="Talvella Suomessa on kylmä.">No inverno faz frio na Finlândia.</li>
    <li class="s" data-sanakuva="shortsit" data-fi="Joulukuussa tarvitaan kevyitä vaatteita ja shortsit.">Em dezembro, a gente precisa de roupa leve e bermuda.</li>
    <li class="s" data-sanakuva="sateenvarjo" data-fi="Joulukuussa BH:ssa tarvitsen sateenvarjon.">Em dezembro, em BH, eu preciso de guarda-chuva.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t09-2" data-alt="Piirros: eteisessä Maia nauraa aurinkolasit päässä, villasukat käsissä kuin hanskat ja keltainen sateenvarjo käsivarrella. Jay pitelee punaista pipoa avoimen vaatekaapin vieressä."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="Em julho é inverno no Brasil.|Em julho, no Brasil, é inverno.|No Brasil, em julho, é inverno.|No Brasil é inverno em julho.|É inverno no Brasil em julho.|É inverno em julho no Brasil."><p class="fi">Heinäkuussa Brasiliassa on talvi.</p><p class="s" data-fi="Heinäkuussa Brasiliassa on talvi.">Em julho é inverno no Brasil.</p></div>
    <div class="kaanna" data-oikea="Tá chovendo. Cadê o guarda-chuva?|Está chovendo. Cadê o guarda-chuva?|Chove. Cadê o guarda-chuva?|Tá chovendo. Onde tá o guarda-chuva?|Tá chovendo. Onde está o guarda-chuva?|Está chovendo. Onde tá o guarda-chuva?|Está chovendo. Onde está o guarda-chuva?|Chove. Onde tá o guarda-chuva?|Chove. Onde está o guarda-chuva?"><p class="fi">Sataa. Missä sateenvarjo on? (puhekieltä)</p><p class="s" data-fi="Sataa. Missä sateenvarjo on?">Tá chovendo. Cadê o guarda-chuva?</p></div>
    <div class="kaanna" data-oikea="Eu preciso de bermuda, não de casaco.|Eu preciso de bermuda, não de um casaco.|Eu preciso de bermuda, não de casacos.|Eu preciso de bermuda e não de casaco.|Eu preciso de bermuda e não de um casaco.|Eu preciso de bermuda e não de casacos.|Eu preciso de bermuda, não preciso de casaco.|Eu preciso de bermuda, não preciso de um casaco.|Eu preciso de bermuda, não preciso de casacos.|Eu preciso de uma bermuda, não de casaco.|Eu preciso de uma bermuda, não de um casaco.|Eu preciso de uma bermuda, não de casacos.|Eu preciso de uma bermuda e não de casaco.|Eu preciso de uma bermuda e não de um casaco.|Eu preciso de uma bermuda e não de casacos.|Eu preciso de uma bermuda, não preciso de casaco.|Eu preciso de uma bermuda, não preciso de um casaco.|Eu preciso de uma bermuda, não preciso de casacos.|Eu preciso de bermudas, não de casaco.|Eu preciso de bermudas, não de um casaco.|Eu preciso de bermudas, não de casacos.|Eu preciso de bermudas e não de casaco.|Eu preciso de bermudas e não de um casaco.|Eu preciso de bermudas e não de casacos.|Eu preciso de bermudas, não preciso de casaco.|Eu preciso de bermudas, não preciso de um casaco.|Eu preciso de bermudas, não preciso de casacos.|Preciso de bermuda, não de casaco.|Preciso de bermuda, não de um casaco.|Preciso de bermuda, não de casacos.|Preciso de bermuda e não de casaco.|Preciso de bermuda e não de um casaco.|Preciso de bermuda e não de casacos.|Preciso de bermuda, não preciso de casaco.|Preciso de bermuda, não preciso de um casaco.|Preciso de bermuda, não preciso de casacos.|Preciso de uma bermuda, não de casaco.|Preciso de uma bermuda, não de um casaco.|Preciso de uma bermuda, não de casacos.|Preciso de uma bermuda e não de casaco.|Preciso de uma bermuda e não de um casaco.|Preciso de uma bermuda e não de casacos.|Preciso de uma bermuda, não preciso de casaco.|Preciso de uma bermuda, não preciso de um casaco.|Preciso de uma bermuda, não preciso de casacos.|Preciso de bermudas, não de casaco.|Preciso de bermudas, não de um casaco.|Preciso de bermudas, não de casacos.|Preciso de bermudas e não de casaco.|Preciso de bermudas e não de um casaco.|Preciso de bermudas e não de casacos.|Preciso de bermudas, não preciso de casaco.|Preciso de bermudas, não preciso de um casaco.|Preciso de bermudas, não preciso de casacos."><p class="fi">Tarvitsen shortsit, en takkia.</p><p class="s" data-fi="Tarvitsen shortsit, en takkia.">Eu preciso de bermuda, não de casaco.</p></div>
  </div>
</section>

<!-- O5 Oikea asiakirja (G8): TV Minas, previsão do tempo → T5 -->
<section class="osio" data-paikka="bh-sade">
  <h2>Televisio: previsão do tempo</h2>
  <p class="ohje">Illalla Maia katsoo netistä Belo Horizonten paikallisuutisten sääennusteen. Paina <b>Katso lähetys</b> ja katso se ensin ilman tekstitystä. Kytke tekstitys ja suomennos tarvittaessa.</p>
  <div class="tv" data-h="apresentadora" data-kanava="TV Minas · Previsão do tempo">
    <div data-kortti="Belo Horizonte" data-saa="⛈️" data-lampo="28 °C"></div>
    <div data-kortti="Rio de Janeiro" data-saa="☀️" data-lampo="35 °C"></div>
    <div data-kortti="Helsinque" data-saa="❄️" data-lampo="−5 °C"></div>
    <p data-fi="Hyvää iltaa! Tässä on sääennuste.">Boa noite! Esta é a previsão do tempo.</p>
    <p data-kortti="Belo Horizonte" data-fi="Belo Horizontessa on huomenna kuuma: kaksikymmentäkahdeksan astetta. Iltapäivällä sataa paljon.">Em Belo Horizonte, amanhã faz calor: vinte e oito graus. À tarde chove muito.</p>
    <p data-kortti="Rio de Janeiro" data-fi="Rio de Janeirossa paistaa aurinko ja on kolmekymmentäviisi astetta.">No Rio de Janeiro faz sol e trinta e cinco graus.</p>
    <p data-kortti="Helsinque" data-fi="Ja Helsingissä, Suomessa, on hyvin kylmä: miinus viisi astetta. Sataa lunta!">E em Helsinque, na Finlândia, faz muito frio: menos cinco graus. Está nevando!</p>
    <p data-fi="Joulukuussa Brasiliassa on kesä. Hyvää yötä ja nähdään huomenna!">Em dezembro é verão no Brasil. Boa noite e até amanhã!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Vastaa sääennusteen perusteella</h3>
    <p class="ohje">Vastaa portugaliksi. Ensimmäiseen kirjoita luku ja sana <span class="pt">graus</span>. Muihin kirjoita puuttuva sana tai luku. Luvun saa kirjoittaa sanoin tai numeroin.</p>
    <div class="aukot">
      <p><span class="pt">Quantos graus faz amanhã em Belo Horizonte?</span> <span class="aukko" data-oikea="Faz vinte e oito graus.|Faz 28 graus.|Vinte e oito graus.|28 graus.|Amanhã faz vinte e oito graus.|Amanhã faz 28 graus.|Faz vinte e oito graus amanhã.|Faz 28 graus amanhã.|Em Belo Horizonte faz vinte e oito graus.|Em Belo Horizonte faz 28 graus.|Em BH faz vinte e oito graus.|Em BH faz 28 graus.|Amanhã em Belo Horizonte faz vinte e oito graus.|Amanhã em Belo Horizonte faz 28 graus.|Amanhã em BH faz vinte e oito graus.|Amanhã em BH faz 28 graus.|Em Belo Horizonte amanhã faz vinte e oito graus.|Em Belo Horizonte amanhã faz 28 graus.|Em BH amanhã faz vinte e oito graus.|Em BH amanhã faz 28 graus.|São vinte e oito graus.|São 28 graus.|Amanhã são vinte e oito graus.|Amanhã são 28 graus.|Vai fazer vinte e oito graus.|Vai fazer 28 graus.|Amanhã vai fazer vinte e oito graus.|Amanhã vai fazer 28 graus.|Faz vinte e oito graus em Belo Horizonte.|Faz vinte e oito graus amanhã em Belo Horizonte.|Faz vinte e oito graus em Belo Horizonte amanhã.|Amanhã faz vinte e oito graus em Belo Horizonte.|Faz vinte e oito graus em BH.|Faz vinte e oito graus amanhã em BH.|Faz vinte e oito graus em BH amanhã.|Amanhã faz vinte e oito graus em BH.|Faz 28 graus em Belo Horizonte.|Faz 28 graus amanhã em Belo Horizonte.|Faz 28 graus em Belo Horizonte amanhã.|Amanhã faz 28 graus em Belo Horizonte.|Faz 28 graus em BH.|Faz 28 graus amanhã em BH.|Faz 28 graus em BH amanhã.|Amanhã faz 28 graus em BH."></span></p>
      <p><span class="pt">Amanhã em BH: calor e</span> <span class="aukko" data-oikea="chuva"></span> <span class="pt">à tarde.</span> (sade)</p>
      <p><span class="pt">Em Helsinque faz menos cinco graus e tem</span> <span class="aukko" data-oikea="neve"></span>.</p>
      <p><span class="pt">No Rio de Janeiro faz sol e</span> <span class="aukko" data-oikea="trinta e cinco|35"></span> <span class="pt">graus.</span></p>
    </div>
  </div>
</section>

<!-- O6 Poder, dizer, dar; dá pra…? ja não dá → T6, T7 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Verbit poder, dizer ja dar; dá pra…?</h2>
  <p>Kolmen epäsäännöllisen verbin minä-muoto on erikoinen. <span class="pt">Poder</span> on voida ja saada lupa: <span class="pt">Posso…?</span> (Saanko…?), <span class="pt">Pode…?</span> (Voitko…?), <span class="pt">Não pode</span> (ei saa, kylteissä). <span class="pt">Dizer</span> on sanoa; jakson 6 <span class="pt">Como se diz…?</span> saa nyt verbinsä. <span class="pt">Dar</span> on antaa: <span class="pt">eu dou</span>, <span class="pt">você dá</span>. Arkipuheen tavallisin mahdollisuuskysymys on <span class="pt">Dá pra…?</span> (Onnistuuko…? Voiko…?). Vastaus on <span class="pt">Dá!</span> tai <span class="pt">Não dá</span>. Aksentti erottaa sanat <span class="pt">dá</span> (antaa) ja <span class="pt">da</span> (<span class="pt">de</span> + <span class="pt">a</span>).</p>
  <table class="taivutus">
    <tr><th></th><th>poder (voida)</th><th>dizer (sanoa)</th><th>dar (antaa)</th></tr>
    <tr><td>eu</td><td><span class="pt">posso</span></td><td><span class="pt">digo</span></td><td><span class="pt">dou</span></td></tr>
    <tr><td>você, ele, ela, a gente</td><td><span class="pt">pode</span></td><td><span class="pt">diz</span></td><td><span class="pt">dá</span></td></tr>
    <tr><td>nós</td><td><span class="pt">podemos</span></td><td><span class="pt">dizemos</span></td><td><span class="pt">damos</span></td></tr>
    <tr><td>vocês, eles, elas</td><td><span class="pt">podem</span></td><td><span class="pt">dizem</span></td><td><span class="pt">dão</span></td></tr>
  </table>
  <div class="muista">
    <p><b>Espanjasta:</b> <span class="es-sana" lang="es">puedo</span> → <span class="pt">posso</span>, <span class="es-sana" lang="es">digo</span> = <span class="pt">digo</span>, <span class="es-sana" lang="es">doy</span> → <span class="pt">dou</span>.</p>
  </div>
  <ul class="esim">
    <li class="s" data-fi="Maia sanoo: hyvää joulua.">A Maia diz: feliz Natal.</li>
    <li class="s" data-fi="Annan takin Kouvoselle.">Eu dou o casaco para o Kouvonen.</li>
    <li class="s" data-fi="Voiko maksaa kortilla? – Voi.">Dá pra pagar com cartão? – Dá, sim.</li>
    <li class="s" data-fi="Tänään ei onnistu: sataa.">Hoje não dá: tá chovendo.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Poder, dizer, dar</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="posso"></span> <span class="pt">levar o casaco?</span> (<span class="pt">poder</span>)</p>
      <p><span class="pt">Você</span> <span class="aukko" data-oikea="pode"></span> <span class="pt">repetir, por favor?</span> (<span class="pt">poder</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="digo"></span> <span class="pt">“bom dia” para a Marta.</span> (<span class="pt">dizer</span>)</p>
      <p><span class="pt">A Marta</span> <span class="aukko" data-oikea="dá"></span> <span class="pt">um café para o Jay.</span> (<span class="pt">dar</span>)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Mitä sanot?</h3>
    <p class="ohje">Lue tilanne ja kirjoita, mitä sanot portugaliksi. Viimeisessä kirjoita myyjän vastaus.</p>
    <div class="aukot">
      <p>Sataa, eikä sinulla ole sateenvarjoa. Kysy kaupassa arkikielellä (<span class="pt">dá pra…?</span>), voiko täältä ostaa sateenvarjon: <span class="aukko" data-oikea="Dá pra comprar guarda-chuva aqui?|Dá pra comprar um guarda-chuva aqui?|Aqui dá pra comprar guarda-chuva?|Aqui dá pra comprar um guarda-chuva?|Dá pra comprar guarda-chuva?|Dá pra comprar um guarda-chuva?|Dá para comprar guarda-chuva aqui?|Dá para comprar um guarda-chuva aqui?|Aqui dá para comprar guarda-chuva?|Aqui dá para comprar um guarda-chuva?"></span></p>
      <p>Ystävä pyytää sinua saunaan tänään. Vastaa: tänään ei onnistu (<span class="pt">não dá</span>). <span class="aukko" data-oikea="Hoje não dá.|Não dá hoje.|Hoje não dá, não.|Não dá, hoje não.|Hoje não dá, valeu.|Hoje não dá, obrigado.|Hoje não dá, obrigada."></span></p>
      <p>Kassalla: <span class="pt">– Moço, dá pra pagar com cartão?</span> – <span class="aukko" data-oikea="Não dá|Não dá, não|Não, não dá"></span><span class="pt">. Só dinheiro.</span> (ei onnistu)</p>
    </div>
  </div>
</section>

<!-- O7 Monikko → T8 -->
<section class="osio" data-paikka="sornainen-vaasanaukio">
  <h2>Monikko</h2>
  <p>Perussääntö on tuttu: vokaalin perään tulee -s (<span class="pt">a casa</span>, <span class="pt">as casas</span>). Konsonanttiin loppuva sana saa muun päätteen. -r ja -z saavat -es. Samoin -es tulee, kun sana loppuu painolliseen tavuun + s (<span class="pt">mês</span>, <span class="pt">português</span>). -m muuttuu -ns:ksi. -l muuttuu -is:ksi, ja -el muuttuu -éis:ksi. -ão muuttuu useimmiten -ões:ksi, mutta muutamassa sanassa -ães:ksi tai -ãos:ksi.</p>
  <table class="taivutus">
    <tr><th>yksikön loppu</th><th>monikon pääte</th><th>yksikkö</th><th>monikko</th></tr>
    <tr><td>vokaali</td><td>+ -s</td><td><span class="pt">casa</span></td><td><span class="pt">casas</span></td></tr>
    <tr><td>-r, -z, painollinen tavu + s</td><td>+ -es</td><td><span class="pt">mulher</span>, <span class="pt">mês</span></td><td><span class="pt">mulheres</span>, <span class="pt">meses</span></td></tr>
    <tr><td>-m</td><td>-ns</td><td><span class="pt">trem</span></td><td><span class="pt">trens</span></td></tr>
    <tr><td>-l</td><td>-is (-el: -éis)</td><td><span class="pt">real</span></td><td><span class="pt">reais</span></td></tr>
    <tr><td>-ão</td><td>-ões; muutamassa -ães, -ãos</td><td><span class="pt">cartão</span>, <span class="pt">pão</span>, <span class="pt">irmão</span></td><td><span class="pt">cartões</span>, <span class="pt">pães</span>, <span class="pt">irmãos</span></td></tr>
  </table>
  <p>Koko ryhmä taipuu: artikkeli, substantiivi ja adjektiivi (<span class="pt">os casacos grandes</span>). Myös verbi saa monikon: <span class="pt">eles falam</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Isot takit jäävät Suomeen.">Os casacos grandes ficam na Finlândia.</li>
    <li class="s" data-fi="Kaksi juustopullaa, kiitos.">Dois pães de queijo, por favor.</li>
    <li class="s" data-fi="No, mitä kamppeita nuo ovat? (Minas)">Uai, que trens são esses?</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Kirjoita monikko</h3>
    <p class="ohje">Kirjoita sanan monikko. Pääte on taulukossa.</p>
    <div class="aukot">
      <p><span class="pt">um guarda-chuva → dois</span> <span class="aukko" data-oikea="guarda-chuvas"></span></p>
      <p><span class="pt">um celular → dois</span> <span class="aukko" data-oikea="celulares"></span></p>
      <p><span class="pt">um sacolão → dois</span> <span class="aukko" data-oikea="sacolões"></span></p>
    </div>
  </div>
</section>

<!-- O8 Ääntäminen: s → T9 -->
<section class="osio">
  <h2>Ääntäminen: s</h2>
  <p>Kirjain s äännetään kolmella tavalla sen mukaan, mitä sen ympärillä on.</p>
  <div class="saanto">
    <h3>1. s on s: sanan alussa, ss ja konsonantin jälkeen</h3>
    <ul class="esim">
      <li class="s">sol</li>
      <li class="s">setembro</li>
      <li class="s">sim</li>
      <li class="s">posso</li>
    </ul>
  </div>
  <div class="saanto">
    <h3>2. s on z: kahden vokaalin välissä</h3>
    <ul class="esim">
      <li class="s">casa</li>
      <li class="s">casaco</li>
      <li class="s">Brasil</li>
    </ul>
  </div>
  <div class="huomio">
    <p><b>Espanjasta:</b> espanjassa s on aina s, mutta portugalissa s kahden vokaalin välissä on z: <span class="pt">casa</span> on ”KA-za”, ei ”KA-sa”.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>9. Kuulet z:n, kirjoitat s:n</h3>
    <p class="ohje">Ääntämisohje näyttää, miltä sana kuulostaa. Kirjoita sana portugaliksi. Suluissa on merkitys.</p>
    <div class="aukot">
      <p>pre-ZẼ-tsi (lahja) → <span class="aukko" data-oikea="presente"></span></p>
      <p>I-su (se, tuo) → <span class="aukko" data-oikea="isso"></span></p>
      <p>bra-zi-LEI-ru (brasilialainen) → <span class="aukko" data-oikea="brasileiro"></span></p>
    </div>
  </div>

  <div class="saanto">
    <h3>3. Tavun lopun s: Belo Horizontessa s</h3>
    <p>Tavun ja sanan lopun s on BH:ssa tavallinen s, Riossa sh. Vokaalin ja soinnillisen konsonantin (b, d, g, l, m, n, v) edellä se on z: <span class="pt">os amigos</span>, <span class="pt">dois graus</span>.</p>
    <ul class="esim">
      <li class="s">graus</li>
      <li class="s">três</li>
      <li class="s">mês</li>
      <li class="s">dois graus</li>
    </ul>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>10. Sanelu: s</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Em setembro faz sol."></div>
    <div class="sanelu" data-puhu="Esta roupa é quente."></div>
  </div>
</section>

<!-- O9 Puhu -->
<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen. Mallit ovat esimerkkivastauksia.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Como tá o tempo hoje?</span></summary>
      <p class="s" data-fi="Tänään on kylmä ja sataa.">Hoje faz frio e chove.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Que dia é hoje?</span></summary>
      <p class="s" data-fi="Tänään on viidestoista syyskuuta.">Hoje é dia quinze de setembro.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Em dezembro faz calor ou frio na Finlândia?</span></summary>
      <p class="s" data-fi="On kylmä. On lunta.">Faz frio. Tem neve.</p>
    </details>
  </div>
</section>

<!-- O10 Kulttuuri ja loppu (pitkä kulttuuriteksti, teemasanasto, järjestysluvut ja kotitehtävä Treinossa) -->
<aside class="kulttuuri" data-paikka="bh-sade">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Joulu on kesää</h3>
  <figure class="kuva" data-kuva="bh-sade"></figure>
  <p>Belo Horizontessa on sadekausi lokakuusta maaliskuuhun ja kuiva kausi huhtikuusta syyskuuhun; kesäpäivä on usein 28–30 astetta, ja iltapäivällä tulee kova kuuro. Joulua vietetään silti joulukuusen ja joulupukin (<span class="pt">Papai Noel</span>) kanssa, keskellä kesää.</p>
</aside>

<section class="osio" data-ei-sivulle data-paikka="sornainen-vaasanaukio">
  <h2>Harjoitukset</h2>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <ul class="itsearvio" data-id="l09">
      <li>Osaan kuukaudet ja sanon päivämäärän.</li>
      <li>Osaan puhua säästä.</li>
      <li>Osaan verbit <span class="pt">poder</span>, <span class="pt">dizer</span> ja <span class="pt">dar</span> ja kysymyksen <span class="pt">dá pra…?</span></li>
      <li>Osaan muodostaa monikon.</li>
    </ul>
  </div>
</section>
`,

  /* Treino (#l09-treino, G7): 30 kohdetta jakson sanoista (poder/dizer/dar 6, kuukaudet 2 sanelua + 5 aukkoa, sää ja
     vaatteet 7, käännökset 5, mitä sanot 3, monikko 2) + kertaus 10 (l08 6, l06 3, l02 1) = 40. Kaikki kirjoitetaan.
     Tottakain arvio: vihjeet Tr16 (lumi) ja Tr18 (vaatteet), Tr30 vaihdettu (ei toista O4:n esimerkkiä), vastausmuunnelmat
     Tr21–Tr27. Oppija-lukija 14.12.: Tr23 kesällä (verão; sivun T5.4 kysyy nyt Rion lämpötilaa), monikot sanoilla, jotka
     eivät ole O7:n taulukossa. Lopussa luettavaksi järjestysluvut, teemasanasto, kotitehtävä ja kulttuuri (ylivuodon 1. askel). */
  treino: `
<p class="ohje">Lopussa kerrataan jaksojen 8, 6 ja 2 sanoja; sivun lopussa on luettavaksi järjestysluvut, sääsanasto, kotitehtävä ja kulttuuri.</p>

<section class="osio">
  <h2>Jakso 9: verbit, kuukaudet, sää ja monikko</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>1. Poder, dizer, dar</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Nós</span> <span class="aukko" data-oikea="podemos"></span> <span class="pt">pagar com cartão?</span> (<span class="pt">poder</span>)</p>
      <p><span class="pt">Eles</span> <span class="aukko" data-oikea="podem"></span> <span class="pt">viajar em dezembro.</span> (<span class="pt">poder</span>)</p>
      <p><span class="pt">Como se</span> <span class="aukko" data-oikea="diz"></span> ”sateenvarjo” <span class="pt">em português?</span> (<span class="pt">dizer</span>)</p>
      <p><span class="pt">Em Minas, eles</span> <span class="aukko" data-oikea="dizem"></span> <span class="pt">“uai”.</span> (<span class="pt">dizer</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="dou"></span> <span class="pt">um presente pro Anderson.</span> (<span class="pt">dar</span>)</p>
      <p><span class="pt">Eles</span> <span class="aukko" data-oikea="dão"></span> <span class="pt">presentes no Natal.</span> (<span class="pt">dar</span>)</p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu">
    <h3>2. Sanelu: kuukaudet</h3>
    <p class="ohje">Paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Em janeiro e fevereiro faz calor."></div>
    <div class="sanelu" data-puhu="De outubro a março chove muito."></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>3. Kuukaudet</h3>
    <p class="ohje">Kirjoita puuttuva kuukausi. Suluissa on vihje.</p>
    <div class="aukot">
      <p><span class="pt">março,</span> <span class="aukko" data-oikea="abril"></span><span class="pt">, maio</span></p>
      <p><span class="pt">maio,</span> <span class="aukko" data-oikea="junho"></span><span class="pt">, julho</span></p>
      <p><span class="pt">julho,</span> <span class="aukko" data-oikea="agosto"></span><span class="pt">, setembro</span></p>
      <p>(toukokuu) <span class="pt">Hoje é dia primeiro de</span> <span class="aukko" data-oikea="maio"></span>.</p>
      <p>(marraskuu) <span class="pt">Helsinque,</span> <span class="aukko" data-oikea="novembro"></span><span class="pt">: faz frio e está escuro.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>4. Sää ja vaatteet</h3>
    <p class="ohje">Kirjoita sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="inverno, chuva, neve, tempo, roupa, casaco, bermuda, sede">
      <p><span class="pt">No</span> <span class="aukko" data-oikea="inverno"></span><span class="pt">, em BH, faz pouco frio.</span></p>
      <p><span class="pt">Dezembro é o mês da</span> <span class="aukko" data-oikea="chuva"></span> <span class="pt">em BH.</span></p>
      <p><span class="pt">Tem</span> <span class="aukko" data-oikea="neve"></span> <span class="pt">em Helsinque? – Tem, sim.</span> (lumi)</p>
      <p><span class="pt">Como tá o</span> <span class="aukko" data-oikea="tempo"></span> <span class="pt">hoje?</span></p>
      <p><span class="pt">A minha</span> <span class="aukko" data-oikea="roupa"></span> <span class="pt">de verão tá na mala.</span> (vaatteet)</p>
      <p><span class="pt">O</span> <span class="aukko" data-oikea="casaco"></span> <span class="pt">grande fica na Finlândia.</span></p>
      <p><span class="pt">Pro Brasil: uma</span> <span class="aukko" data-oikea="bermuda"></span> <span class="pt">e roupa leve.</span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>5. Käännä portugaliksi</h3>
    <p class="ohje">Kirjoita koko lause.</p>
    <div class="kaanna" data-oikea="O Natal é no mês que vem.|O Natal é mês que vem.|Natal é no mês que vem.|Natal é mês que vem.|No mês que vem é Natal.|No mês que vem é o Natal.|Mês que vem é Natal.|É Natal no mês que vem."><p class="fi">Joulu on ensi kuussa.</p><p class="s" data-fi="Joulu on ensi kuussa.">O Natal é no mês que vem.</p></div>
    <div class="kaanna" data-oikea="No verão faz trinta graus.|Faz trinta graus no verão.|No verão tá trinta graus.|Tá trinta graus no verão.|No verão está trinta graus.|Está trinta graus no verão.|No verão são trinta graus.|São trinta graus no verão.|No verão faz 30 graus.|Faz 30 graus no verão.|No verão tá 30 graus.|Tá 30 graus no verão.|No verão está 30 graus.|Está 30 graus no verão.|No verão são 30 graus.|São 30 graus no verão."><p class="fi">Kesällä on 30 astetta.</p><p class="s" data-fi="Kesällä on kolmekymmentä astetta.">No verão faz trinta graus.</p></div>
    <div class="kaanna" data-oikea="Tô com calor.|Estou com calor.|Eu tô com calor.|Eu estou com calor."><p class="fi">Minulla on kuuma.</p><p class="s" data-fi="Minulla on kuuma.">Tô com calor.</p></div>
    <div class="kaanna" data-oikea="Amanhã vai chover.|Vai chover amanhã.|Amanhã chove.|Chove amanhã.|Amanhã tem chuva.|Tem chuva amanhã.|Amanhã vai ter chuva.|Vai ter chuva amanhã."><p class="fi">Huomenna sataa.</p><p class="s" data-fi="Huomenna sataa.">Amanhã vai chover.</p></div>
    <div class="kaanna" data-oikea="No inverno eu preciso de casaco.|No inverno preciso de casaco.|No inverno eu preciso de um casaco.|No inverno preciso de um casaco.|Eu preciso de casaco no inverno.|Preciso de casaco no inverno.|Eu preciso de um casaco no inverno.|Preciso de um casaco no inverno."><p class="fi">Talvella tarvitsen takin.</p><p class="s" data-fi="Talvella tarvitsen takin.">No inverno eu preciso de casaco.</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>6. Mitä sanot?</h3>
    <p class="ohje">Kirjoita, mitä sanot portugaliksi.</p>
    <div class="kaanna" data-oikea="Nó, que calor!|Nó, que calor, uai!|Nó, que calor, sô!|Uai, que calor!|Que calor, uai!|Nossa, que calor!"><p class="fi">Mikä helle! (Minasin tapaan: <span class="pt">nó</span>)</p><p class="s" data-fi="Voi että, mikä helle!">Nó, que calor!</p></div>
    <div class="kaanna" data-oikea="Dá pra pagar com dinheiro?|Dá pra pagar com dinheiro aqui?|Aqui dá pra pagar com dinheiro?|Dá pra pagar em dinheiro?|Dá pra pagar em dinheiro aqui?|Aqui dá pra pagar em dinheiro?|Dá pra pagar no dinheiro?|Dá pra pagar no dinheiro aqui?|Aqui dá pra pagar no dinheiro?|Dá para pagar com dinheiro?|Dá para pagar com dinheiro aqui?|Aqui dá para pagar com dinheiro?|Dá para pagar em dinheiro?|Dá para pagar em dinheiro aqui?|Aqui dá para pagar em dinheiro?|Dá para pagar no dinheiro?|Dá para pagar no dinheiro aqui?|Aqui dá para pagar no dinheiro?"><p class="fi">Kysy kassalla: voiko maksaa käteisellä? (<span class="pt">dá pra</span>)</p><p class="s" data-fi="Voiko maksaa käteisellä?">Dá pra pagar com dinheiro?</p></div>
    <div class="kaanna" data-oikea="Feliz Ano Novo!|Feliz Ano-Novo!"><p class="fi">Toivota hyvää uutta vuotta.</p><p class="s" data-fi="Hyvää uutta vuotta!">Feliz Ano Novo!</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>7. Monikko</h3>
    <p class="ohje">Kirjoita sanan monikko.</p>
    <div class="aukot">
      <p><span class="pt">um professor → dois</span> <span class="aukko" data-oikea="professores"></span></p>
      <p><span class="pt">um aluguel → dois</span> <span class="aukko" data-oikea="aluguéis"></span></p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Kertaus: jaksot 8, 6 ja 2</h2>

  <div class="tehtava" data-tyyppi="kirjoitus">
    <h3>8. Kertaa</h3>
    <p class="ohje">Kirjoita puuttuva sana. Suluissa on vihje.</p>
    <div class="aukot">
      <p><span class="pt">Cadê a</span> <span class="aukko" data-oikea="chave"></span><span class="pt">?</span> (avain)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="prefiro"></span> <span class="pt">este apartamento.</span> (<span class="pt">preferir</span>)</p>
      <p><span class="pt">Qual é a</span> <span class="aukko" data-oikea="senha"></span> <span class="pt">do wi-fi?</span> (salasana)</p>
      <p><span class="pt">Onde você</span> <span class="aukko" data-oikea="mora"></span><span class="pt">?</span> (<span class="pt">morar</span>)</p>
      <p>(tuo tuolla) <span class="aukko" data-oikea="Aquele"></span> <span class="pt">prédio lá é grande.</span></p>
      <p><span class="pt">A farmácia é</span> <span class="aukko" data-oikea="longe"></span><span class="pt">? – Não, é aqui perto.</span> (kaukana)</p>
      <p><span class="pt">Tô com</span> <span class="aukko" data-oikea="fome"></span><span class="pt">. Quero comer.</span> (nälkä)</p>
      <p><span class="pt">Tô com</span> <span class="aukko" data-oikea="sede"></span><span class="pt">. Quero água.</span> (jano)</p>
      <p><span class="pt">Você pode me</span> <span class="aukko" data-oikea="ajudar"></span><span class="pt">?</span> (auttaa)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="tô|estou"></span> <span class="pt">cansado hoje.</span> (<span class="pt">estar</span>, puhekieli)</p>
    </div>
  </div>
</section>

<section class="osio">
  <h2>Luettavaksi: järjestysluvut</h2>
  <p>Järjestysluku mukautuu sukuun: <span class="pt">o primeiro dia</span>, <span class="pt">a primeira vez</span>. Kuukauden ensimmäinen päivä on <span class="pt">primeiro</span>; muut päivät sanotaan perusluvuilla.</p>
  <table class="taivutus">
    <tr><th>luku</th><th>maskuliini</th><th>feminiini</th></tr>
    <tr><td>1.</td><td><span class="pt">primeiro</span></td><td><span class="pt">primeira</span></td></tr>
    <tr><td>2.</td><td><span class="pt">segundo</span></td><td><span class="pt">segunda</span></td></tr>
    <tr><td>3.</td><td><span class="pt">terceiro</span></td><td><span class="pt">terceira</span></td></tr>
    <tr><td>4.</td><td><span class="pt">quarto</span></td><td><span class="pt">quarta</span></td></tr>
    <tr><td>5.</td><td><span class="pt">quinto</span></td><td><span class="pt">quinta</span></td></tr>
    <tr><td>6.</td><td><span class="pt">sexto</span></td><td><span class="pt">sexta</span></td></tr>
    <tr><td>7.</td><td><span class="pt">sétimo</span></td><td><span class="pt">sétima</span></td></tr>
    <tr><td>8.</td><td><span class="pt">oitavo</span></td><td><span class="pt">oitava</span></td></tr>
    <tr><td>9.</td><td><span class="pt">nono</span></td><td><span class="pt">nona</span></td></tr>
    <tr><td>10.</td><td><span class="pt">décimo</span></td><td><span class="pt">décima</span></td></tr>
  </table>
  <ul class="esim">
    <li class="s" data-fi="Tämä on ensimmäinen kerta.">Esta é a primeira vez.</li>
    <li class="s" data-fi="Kolmas päivä.">O terceiro dia.</li>
  </ul>
  <div class="muista">
    <p><b>Muista:</b> <span class="pt">quarto</span> on sekä makuuhuone että neljäs. <span class="pt">Sexta</span> on ”kuudes” (feminiini), ja <span class="pt">sexta-feira</span> on perjantai.</p>
  </div>
</section>

<section class="osio">
  <h2>Teemasanasto: sää ja vaatteet</h2>
  <div class="teema" data-otsikko="Sää ja vaatteet" data-sanat="verão,inverno,calor,quente,chuva,chover,sol,neve,tempo,grau,roupa,casaco,bermuda,guarda-chuva"></div>
</section>

<section class="osio">
  <h2>Kotitehtävä: oma sääennuste</h2>
  <div class="kotitehtava" data-id="l09">
    <h3>Kotitehtävä</h3>
    <p>Tee oma sääennuste kotikaupungillesi: kirjoita lomakkeelle tämän päivän sää, lämpötila ja huominen sää (se tallentuu tähän selaimeen). Lue ennuste sitten ääneen kuin juontaja.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="l09-saa" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">Previsão do tempo</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Hoje</span> <input name="hoje" placeholder="Hoje em Helsinque faz frio."></label>
        <label><span class="pt">Graus</span> <input name="graus" placeholder="Faz menos dois graus."></label>
        <label><span class="pt">Amanhã</span> <input name="amanha" placeholder="Amanhã chove."></label>
        <label><span lang="fi">Lopetus</span> <input name="loppu" placeholder="Boa noite e até amanhã!"></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-fi="Tänään sataa ja on viisi astetta.">Hoje chove e faz cinco graus.</p>
      <p class="s" data-fi="Joulukuussa Suomessa on talvi, ja on hyvin kylmä.">Em dezembro, na Finlândia, é inverno e faz muito frio.</p>
      <p class="s" data-fi="Brasiliassa en tarvitse takkeja!">No Brasil, eu não preciso de casacos!</p>
    </details>
  </div>
</section>

<aside class="kulttuuri" data-paikka="bh-sade">
  <p class="yla">Tiesitkö, että…? · Você sabia que…?</p>
  <h3>Brasilian vuodenajat</h3>
  <p>Suurin osa Brasiliasta on eteläisellä pallonpuoliskolla, joten vuodenajat ovat päinvastaiset kuin Suomessa: kesä on joulukuusta maaliskuuhun ja talvi kesäkuusta syyskuuhun. Pohjois-Brasiliassa, lähellä päiväntasaajaa, ei ole selviä vuodenaikoja, vaan sadekausi ja kuiva kausi.</p>
  <p>Belo Horizonte on noin 850 metrin korkeudessa, ja talven aamut voivat olla viileitä. Jouluna on silti joulukuusi, koristeet ja jouluaaton illallinen. Jay saa siis kokea joulun, jossa ei tarvita takkia eikä lapasia.</p>
</aside>
`
});
