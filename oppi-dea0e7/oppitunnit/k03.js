/* Kertaus 11–15. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet noudattavat Belo Horizonten ääntämystä. {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, k03, ”Tottakain arvio k03” ja liite): 0 uutta sanaa
   (sanasto: []), kaikki vastaukset l00–l15:n jäädytetyistä sanoista. Säilyvät XTTS-rivit ennallaan: kertojan yhteenveto 8,
   dialogi ”Um presente para a Purjo” 18, Mirelan TV-mainos 6. Kertauslaatikot 1–5 (O-teksti, esimerkki, tehtävä), Jayn
   kortti Purjolle (G8), mainos, Loppukoe, Puhu, kotitehtävä ja itsearvio. Tottakain arvio: lähes kopiot B4.2, B2.1, X.3 ja
   X.4 uusilla lauseilla; kassa (laatikko 1) ja tien kysyminen (laatikko 4) harjoitellaan; uai näkyy laatikon 5
   esimerkissä; muunnelmat ”Ela é maior” (D.1) ja ”Onde tá a tomada?” (B5.4); ”vihje, ei hyväksytty” = data-lahes
   (como → quanto, então → depois, pra você também → igualmente, vem aqui → cá); X.2:n vihje ”se-passiivi” ja kaikki
   se-muodot samassa järjestyksessä. Walkerin seuraa ei nimetä. Sanelut arvioidaan aina tiukasti. T1.1 kysyy dialogin
   vertailua (mais cara), koska portin G5 ei hyväksy lukusanoja (dez, cinco) sanapankkiin.
   Oppija-lukija 14.12.: lisää muunnelmia (2.4, 7.1, 7.2, 4.5, 5.3); 5.2 kysyy taulukosta puuttuvaa monikkoa (façam) ja
   5.1:n atravessar puuttuu laatikosta; 4.1–4.2 ja 8.1–8.2 ratkeavat ilman suomen vihjettä; ohje jokaisen ryhmän edessä;
   laatikon 4 käskyt taulukossa; 9.1 viittaa mainokseen. 2.5 ja 3.4 jäävät: aceitar, sacola ja mostrar pakottuvat vain
   niissä.
   Tottakain toteutusarvio 16.12.: 3.1 ”lembro do caminho” (ei l13:n wi-fi-lause), 3.2 ”calça branca” (ei l12:n camiseta verde),
   atravessar taulukkoon, uusi käsky descer (desce|desça), turistin neuvo ”três quarteirões … na esquina … à esquerda”
   (ei l14:n kahden kohteen liitos; esquerda ja esquina tuotetaan); muunnelmat: katselen vain, calça em outra cor,
   bermuda pra mim, eksyksissä, kortti, satisfeito, tomada. sentir-se, sentar-se ja subir jäävät O-tekstiin (G6 ~50 min). */
Kurssi.lisaa({
  id: 'k03',
  lyhyt: 'K3',
  jakso: 'Kertaus 11–15',
  otsikko: 'Kertaus 11–15: vertailu, pronominit, refleksiivit, käskymuoto',
  lahde: 'Kertaa: vertailu, tori ja kassa · vaatteet ja objektipronominit · päivärutiini ja refleksiiviverbit · tien kysyminen ja käskymuodot · koti ja joulu',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, kotona Belo Horizontessa' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, opettelee portugalia' },
    mateus: { nimi: 'Mateus', tyyppi: 'mies', vaihto: 3, kuvaus: 'Maian lapsuudenystävä ja sovelluskuljettaja' },
    mirela: { nimi: 'Mirela', tyyppi: 'nainen', vaihto: 3, kuvaus: 'Maian ystävä, pitää ravintolaa Mercado Centralin lähellä' }
  },

  aiheet: ['ruoka', 'kaupunki', 'koti', 'toiminta'],
  uudistettu: true,

  /* Kertaus ei opeta uusia sanoja (G1). */
  sanasto: [],

  sanat: {
    // yhteenveto ja dialogi
    'passam': { fi: 'viettävät (aikaa); kulkevat', aa: 'PA-sãu', ipa: '[ˈpasɐ̃w]', sl: 'verbi {passar}', huom: '”passar o Natal” = viettää joulu' },
    'conversa': { fi: 'juttelee; keskustelu', aa: 'kõ-VEH-sa', ipa: '[kõˈvɛhsɐ]', sl: 'verbi {conversar}; substantiivi, feminiini' },
    'perde': { fi: 'menettää; hukkaa', aa: 'PEH-di', ipa: '[ˈpɛhdʒi]', sl: 'verbi {perder}', huom: '”o Jay se perde” = Jay eksyy' },
    'aprende': { fi: 'oppii', aa: 'a-PRẼ-di', ipa: '[aˈpɾẽdʒi]', sl: 'verbi {aprender}' },
    'prepara': { fi: 'valmistelee', aa: 'pre-PA-ra', ipa: '[pɾeˈpaɾɐ]', sl: 'verbi {preparar}' },
    'promete': { fi: 'lupaa', aa: 'pro-ME-tsi', ipa: '[pɾoˈmɛtʃi]', sl: 'verbi {prometer}' },
    'acredita': { fi: 'uskoo', aa: 'a-kre-DI-ta', ipa: '[akɾeˈdʒitɐ]', sl: 'verbi {acreditar}', huom: '”não acredita” = ei usko' },
    'procuram': { fi: 'he etsivät', aa: 'pro-KU-rãu', ipa: '[pɾoˈkuɾɐ̃w]', sl: 'verbi {procurar}' },
    'explica': { fi: 'selittää', aa: 'es-PLI-ka', ipa: '[esˈplikɐ]', sl: 'verbi {explicar}' },
    'compram': { fi: 'he ostavat', aa: 'KÕ-prãu', ipa: '[ˈkõpɾɐ̃w]', sl: 'verbi {comprar}' },
    'acho': { fi: 'minä luulen, minusta', aa: 'A-shu', ipa: '[ˈaʃu]', sl: 'verbi {achar}', huom: '”Eu acho que…” = minusta…' },
    'liga': { fi: 'soittaa; kytkee', aa: 'LI-ga', ipa: '[ˈliɡɐ]', sl: 'verbi {ligar}', huom: '”ela me liga” = hän soittaa minulle' },
    'compre': { fi: 'osta! (käskymuoto)', aa: 'KÕ-pri', ipa: '[ˈkõpɾi]', sl: 'verbi {comprar}, käskymuoto', huom: 'eu compro → compre' },
    'cento': { fi: 'sata (lukujen edessä: sata…)', aa: 'SẼ-tu', ipa: '[ˈsẽtu]', sl: 'lukusana', huom: '”cento e vinte” = sata kaksikymmentä; pelkkä sata on {cem}' },
    'cem': { fi: 'sata', aa: 'SẼI', ipa: '[sẽj]', sl: 'lukusana' },
    'mucho': { kieli: 'es', fi: 'paljon (espanjaa!)', aa: 'MU-tso', ipa: '[ˈmutʃo]', sl: 'espanjan sana', huom: 'portugaliksi {muito}' },
    'neurótica': { fi: 'neuroottinen (feminiinisanan edellä)', aa: 'neu-RO-tsi-ka', ipa: '[newˈɾɔtʃikɐ]', sl: 'adjektiivi', huom: 'maskuliini ”neurótico”' },
    'motorista': { fi: 'kuljettaja, autoilija', aa: 'mo-to-RIS-ta', ipa: '[motoˈɾistɐ]', sl: 'substantiivi, maskuliini ja feminiini' },
    'panela': { fi: 'pannu, kattila', aa: 'pa-NE-la', ipa: '[paˈnɛlɐ]', sl: 'substantiivi, feminiini', huom: '”panela de pedra” = kivipannu' },
    'artesanato': { fi: 'käsityö, käsityötuotteet', aa: 'ah-te-za-NA-tu', ipa: '[ahtezaˈnatu]', sl: 'substantiivi, maskuliini' },
    'bons': { fi: 'hyviä (maskuliinin monikko)', aa: 'BÕS', ipa: '[bõs]', sl: 'adjektiivi', huom: 'yksikkö {bom}' },
    'tapetes': { fi: 'matot', aa: 'ta-PE-tsis', ipa: '[taˈpetʃis]', sl: 'substantiivi, maskuliini, monikko', huom: 'yksikkö {tapete}' },
    // vanhan sivun ilmaukset (kupla säilyy muille sivuille)
    'mais caro': { fi: 'kalliimpi', aa: 'mais KA-ru', ipa: '[majs ˈkaɾu]', sl: 'ilmaus' },
    'o mais barato': { fi: 'halvin', aa: 'u maiz ba-RA-tu', ipa: '[u majz baˈɾatu]', sl: 'ilmaus' },
    'tão bom quanto': { fi: 'yhtä hyvä kuin', aa: 'tãu bõ KUÃ-tu', ipa: '[tɐ̃w bõ ˈkwɐ̃tu]', sl: 'ilmaus' },
    'se vende': { fi: 'myydään', aa: 'si VẼ-di', ipa: '[si ˈvẽdʒi]', sl: 'ilmaus', huom: '{se}-passiivi' },
    'me ajuda': { fi: 'auttaa minua', aa: 'mi a-ZHU-da', ipa: '[mi aˈʒudɐ]', sl: 'ilmaus' },
    'eu gosto de': { fi: 'minä pidän jostakin', aa: 'EU GOS-tu di', ipa: '[ew ˈɡostu dʒi]', sl: 'ilmaus', huom: 'ei ”me gosta”' },
    'me levanto': { fi: 'minä nousen', aa: 'mi le-VÃ-tu', ipa: '[mi leˈvɐ̃tu]', sl: 'ilmaus' },
    'se deita': { fi: 'menee nukkumaan', aa: 'si DEI-ta', ipa: '[si ˈdejtɐ]', sl: 'ilmaus' },
    'vire à direita': { fi: 'käänny oikealle', aa: 'VI-ri a di-REI-ta', ipa: '[ˈviɾi a dʒiˈɾejtɐ]', sl: 'ilmaus' },
    'siga em frente': { fi: 'jatka suoraan eteenpäin', aa: 'SI-ga ẽi FRẼ-tsi', ipa: '[ˈsiɡɐ ẽj ˈfɾẽtʃi]', sl: 'ilmaus' },
    'tenha cuidado': { fi: 'ole varovainen', aa: 'TẼ-nja kui-DA-du', ipa: '[ˈtẽɲɐ kujˈdadu]', sl: 'ilmaus' },
    // uudistus 14.12.2026: kertauslaatikon 4 monikon käsky
    'virem': { fi: 'kääntykää! (käskymuoto, monikko)', aa: 'VI-rẽi', ipa: '[ˈviɾẽj]', sl: 'verbi {virar}, käskymuoto', huom: 'monelle (vocês): {vire} + -m' },
  },

  html: `
<ul class="tavoitteet">
  <li>Kertaat jaksot 11–15: vertailu (<span class="pt">mais … do que, melhor</span>), <span class="pt">se</span>-passiivi, <span class="pt">me, te, ele, ela</span>, refleksiiviverbit ja käskymuoto.</li>
  <li>Pärjäät vaatekaupassa ja kassalla, kysyt tietä ja neuvot sitä.</li>
  <li>Olet vieraana joulupöydässä: <span class="pt">Fica à vontade!</span>, <span class="pt">Tô satisfeito.</span>, <span class="pt">Igualmente!</span></li>
  <li>Teet loppukokeen ja arvioit itse, mitä kannattaa vielä kerrata.</li>
</ul>
<p data-paikka="natal-bh">Joulu on ohi. Jay, Maia ja Mateus etsivät lahjaa Jayn äidille. Tämä kertaus kokoaa jaksot 11–15.</p>

<section class="osio" data-paikka="natal-bh">
  <h2>Tarina tähän asti</h2>
  <p class="ohje">Kuuntele kertojan yhteenveto ensin ilman suomennoksia. Avaa sitten suomennokset ja tarkista.</p>
  <div class="kpl" data-nimi="Kuuntele yhteenveto">
    <p class="s" data-h="kertoja" data-fi="Belo Horizonte, joulukuu. Jay ja Maia viettävät joulun Maian perheen kanssa.">Belo Horizonte, dezembro. Jay e Maia passam o Natal com a família da Maia.</p>
    <p class="s" data-paikka="mercado-central" data-h="kertoja" data-fi="Mercado Centralissa Marta ostaa juustoa ja maitokaramellia. Siellä myydään kaikkea.">No Mercado Central, a Marta compra queijo e doce de leite. Lá se vende de tudo.</p>
    <p class="s" data-h="kertoja" data-fi="Jay tapaa Mirelan ja sanoo ”pero”. Portugaliksi se on ”mas”!">O Jay conhece a Mirela e diz “pero”. Em português é “mas”!</p>
    <p class="s" data-paikka="savassi" data-h="kertoja" data-fi="Savassissa Marina auttaa Jayta ostamaan kesävaatteita. Bermuda ei ole ”larga”, vaan pitkä!">Na Savassi, a Marina ajuda o Jay a comprar roupa de verão. A bermuda não é larga: é comprida!</p>
    <p class="s" data-paikka="bh-bairro" data-h="kertoja" data-fi="Kotona Walker tekee pilatesta, Anderson jakaa kirjeet ja Marta juttelee naapureiden kanssa.">Em casa, o Walker faz pilates, o Anderson entrega as cartas e a Marta conversa com os vizinhos.</p>
    <p class="s" data-paikka="praca-da-liberdade" data-h="kertoja" data-fi="Keskustassa Jay eksyy. Mateus sanoo: ”Käänny oikealle ja jatka suoraan.”">No centro, o Jay se perde. O Mateus diz: “Vire à direita e siga em frente.”</p>
    <p class="s" data-paikka="natal-bh" data-h="kertoja" data-fi="Jouluyönä kaikki auttavat: ”Tuo, laita, tee!” Jay oppii, ettei ”cena” ole ”ceia”.">Na noite de Natal, todo mundo ajuda: “Traga, ponha, faça!” O Jay aprende que “cena” não é “ceia”.</p>
    <p class="s" data-h="kertoja" data-fi="Nyt katu valmistelee juhlaa. Walker aikoo soittaa huuliharppua. Jay lupaa: ”Juon vähän.” Maia ei usko.">Agora a rua prepara uma festa. O Walker vai tocar gaita. O Jay promete: “Vou beber pouco.” A Maia não acredita.</p>
  </div>
</section>

<section class="osio" data-paikka="savassi">
  <h2>Dialogi: Um presente para a Purjo</h2>
  <p class="ohje">Kuuntele ensin. Roolileikissä valitse rooli ja puhu sen repliikit.</p>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="26. joulukuuta. Jay, Maia ja Mateus etsivät lahjaa Purjolle, Jayn äidille.">26 de dezembro. Jay, Maia e Mateus procuram um presente para a Purjo, a mãe do Jay.</p>
    <p class="s" data-h="kertoja" data-fi="Hän saa pian uuden asunnon Helsingissä.">Ela vai ter um apartamento novo em Helsinque.</p>
    <p class="s" data-h="mateus" data-fi="Huomenta! Minä nousen viideltä, joten olen jo valmis. Mennään!">Bom dia! Eu me levanto às cinco, então já estou pronto. Vamos!</p>
    <p class="s" data-h="jay" data-fi="Viideltäkö? Minä nousen kymmeneltä! Mistä me ostamme lahjan?">Às cinco? Eu me levanto às dez! Onde a gente compra o presente?</p>
    <p class="s" data-h="maia" data-fi="Savassissa myydään erittäin hyvää käsityötä. Mateus, käänny oikealle seuraavalla kadulla.">Na Savassi se vende artesanato muito bom. Mateus, vire à direita na próxima rua.</p>
    <p class="s" data-h="mateus" data-fi="Tiedän reitin, Maia. Mutta kuulen sinut kyllä.">Eu conheço o caminho, Maia. Mas eu te ouço.</p>
    <p class="s" data-h="kertoja" data-fi="Kauppa on pieni, mutta siellä on kaikkea: pöytiä, tuoleja, mattoja ja tauluja.">A loja é pequena, mas tem de tudo: mesa, cadeira, tapete e quadro.</p>
    <p class="s" data-h="jay" data-fi="Katso tätä kivipannua! Minä olen geologi, ja minä pidän kivestä.">Olha esta panela de pedra! Eu sou geólogo, eu gosto de pedra.</p>
    <p class="s" data-h="maia" data-fi="Mutta se on kalliimpi kuin matto. Ja matto on kauniimpi.">Mas ela é mais cara do que o tapete. E o tapete é mais bonito.</p>
    <p class="s" data-h="jay" data-fi="Tämä matto on mucho kallis! (virhe)">Este tapete é mucho caro!</p>
    <p class="s" data-h="maia" data-fi="Muito, Jay. ”Muito caro”. Entä pannu? Paljonko se maksaa?">Muito, Jay. “Muito caro”. E a panela? Quanto custa?</p>
    <p class="s" data-h="jay" data-fi="Sata kaksikymmentä realia.">Cento e vinte reais.</p>
    <p class="s" data-h="mateus" data-fi="Minusta pannu on parempi. Purjo laittaa ruokaa, eikö niin?">Eu acho a panela melhor. A Purjo cozinha, né?</p>
    <p class="s" data-h="jay" data-fi="Joka päivä! Mutta hän on neuroottinen: jos on ongelma, hän soittaa minulle kuudelta aamulla.">Todo dia! Mas ela é neurótica: se tem um problema, ela me liga às seis da manhã.</p>
    <p class="s" data-h="maia" data-fi="Osta siis pannu, Jay. Äläkä unohda kirjoittaa korttia!">Então compre a panela, Jay. E não esqueça de escrever o cartão!</p>
    <p class="s" data-h="jay" data-fi="Hyvä on. Mateus, autatko minua viemään sen?">Tá bom. Mateus, você me ajuda a levar?</p>
    <p class="s" data-h="mateus" data-fi="Autan kyllä. Laita pannu autoon. Ajan hitaasti, en riko mitään!">Ajudo, sim. Ponha a panela no carro. Eu dirijo devagar, não vou quebrar nada!</p>
    <p class="s" data-h="jay" data-fi="Kiitos! Sinä olet Belo Horizonten paras kuljettaja!">Obrigado! Você é o melhor motorista de Belo Horizonte!</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Mitä dialogissa tapahtui?</h3>
    <p class="ohje">Kirjoita sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="cara, barata, melhor, maior">
      <p><span class="pt">A panela é mais</span> <span class="aukko" data-oikea="cara"></span> <span class="pt">do que o tapete.</span></p>
      <p>(paras) <span class="pt">Pro Jay, o Mateus é o</span> <span class="aukko" data-oikea="melhor"></span> <span class="pt">motorista de Belo Horizonte.</span></p>
    </div>
  </div>
</section>

<!-- Kertauslaatikko 1: vertailu, vaatekauppa ja kassa (l11, l12) -->
<section class="osio" data-paikka="savassi">
  <h2>Kertauslaatikko 1: vertailu, vaatekauppa ja kassa</h2>
  <p>Vertailu: <span class="pt">mais caro do que</span> (kalliimpi kuin), <span class="pt">menos caro do que</span> (vähemmän kallis kuin), <span class="pt">tão caro quanto</span> (yhtä kallis kuin). Neljällä adjektiivilla on oma muoto: <span class="pt">bom → melhor</span>, <span class="pt">ruim → pior</span>, <span class="pt">grande → maior</span>, <span class="pt">pequeno → menor</span>; <span class="pt">o melhor de BH</span> = BH:n paras.</p>
  <p>Vaatekaupassa: <span class="pt">Tô só olhando</span> (katselen vain), <span class="pt">Tem maior?</span>, <span class="pt">Tem menor?</span>, <span class="pt">Tem outra cor?</span> Myyjä sanoo: <span class="pt">Fica bem em você.</span> Värit taipuvat kuten muut adjektiivit: <span class="pt">preto, preta</span>; <span class="pt">vermelho, vermelha</span>; <span class="pt">azul</span> ja <span class="pt">verde</span> eivät muutu.</p>
  <p>Kassalla (<span class="pt">o caixa</span>) kysy: <span class="pt">Aceita cartão?</span> Kassa kysyy <span class="pt">CPF na nota?</span> ja <span class="pt">Quer sacola?</span>; vastaa <span class="pt">Não, obrigado</span> tai <span class="pt">Não preciso</span> (en tarvitse). Luottokortilla kysytään vielä <span class="pt">À vista ou parcelado?</span> (kertamaksu vai osamaksu?).</p>
  <p class="s" data-h="kertoja" data-fi="Tämä sininen t-paita on halvempi kuin tuo musta.">Esta camiseta azul é mais barata do que aquela preta.</p>
  <figure class="tarinakuva" data-tarinakuva="t12-2" data-alt="Piirros: vaatekaupan sovituskopissa Jay katsoo peiliin, ja hänellä on keltainen lippis, sininen paita ja mustat shortsit. Maia nostaa kätensä iloisena."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Vertailu, vaatekauppa ja kassa</h3>
    <p class="ohje">Kirjoita sana sanapankista. Kolme sanaa jää yli.</p>
    <div class="aukot" data-pankki="mais, menos, tão, quanto, maior, menor">
      <p><span class="pt">Essa calça tá apertada. Tem</span> <span class="aukko" data-oikea="maior"></span>?</p>
      <p>(yhtä … kuin) <span class="pt">A camiseta é</span> <span class="aukko" data-oikea="tão"></span> <span class="pt">cara</span> <span class="aukko" data-oikea="quanto" data-lahes="como" data-kohde="quanto"></span> <span class="pt">a bermuda.</span></p>
    </div>
    <p class="ohje">Kirjoita, mitä sanot.</p>
    <div class="aukot">
      <p>Myyjä tulee luoksesi. Sano, että katselet vain, kiitos. (Olet mies.) <span class="aukko" data-oikea="Tô só olhando, obrigado.|Estou só olhando, obrigado.|Eu tô só olhando, obrigado.|Eu estou só olhando, obrigado.|Obrigado, tô só olhando.|Obrigado, estou só olhando.|Obrigado, eu tô só olhando.|Obrigado, eu estou só olhando.|Não, obrigado, tô só olhando.|Não, obrigado, estou só olhando.|Não, obrigado, eu tô só olhando.|Não, obrigado, eu estou só olhando.|Só tô olhando, obrigado.|Só estou olhando, obrigado.|Obrigado, só tô olhando.|Obrigado, só estou olhando.|Tô só olhando, valeu.|Estou só olhando, valeu.|Eu só tô olhando, obrigado.|Eu só estou olhando, obrigado.|Não, obrigado, só tô olhando.|Não, obrigado, só estou olhando.|Obrigado, eu só tô olhando.|Obrigado, eu só estou olhando."></span></p>
    </div>
    <p class="ohje">Käännä portugaliksi.</p>
    <div class="kaanna" data-oikea="Tem essa calça em outra cor? Eu quero uma branca.|Tem essa calça em outra cor? Quero uma branca.|Tem essa calça em outra cor? Eu quero a branca.|Tem essa calça em outra cor? Quero a branca.|Tem essa calça em outra cor? Eu quero branca.|Tem essa calça em outra cor? Quero branca.|Tem essa calça em outra cor? Eu queria uma branca.|Tem essa calça em outra cor? Queria uma branca.|Tem essa calça em outra cor? Eu quero uma calça branca.|Tem essa calça em outra cor? Quero uma calça branca.|Tem essa calça de outra cor? Eu quero uma branca.|Tem essa calça de outra cor? Quero uma branca.|Tem essa calça de outra cor? Eu quero a branca.|Tem essa calça de outra cor? Quero a branca.|Tem essa calça de outra cor? Eu quero branca.|Tem essa calça de outra cor? Quero branca.|Tem essa calça de outra cor? Eu queria uma branca.|Tem essa calça de outra cor? Queria uma branca.|Tem essa calça de outra cor? Eu quero uma calça branca.|Tem essa calça de outra cor? Quero uma calça branca.|Tem esta calça em outra cor? Eu quero uma branca.|Tem esta calça em outra cor? Quero uma branca.|Tem esta calça em outra cor? Eu quero a branca.|Tem esta calça em outra cor? Quero a branca.|Tem esta calça em outra cor? Eu quero branca.|Tem esta calça em outra cor? Quero branca.|Tem esta calça em outra cor? Eu queria uma branca.|Tem esta calça em outra cor? Queria uma branca.|Tem esta calça em outra cor? Eu quero uma calça branca.|Tem esta calça em outra cor? Quero uma calça branca.|Tem esta calça de outra cor? Eu quero uma branca.|Tem esta calça de outra cor? Quero uma branca.|Tem esta calça de outra cor? Eu quero a branca.|Tem esta calça de outra cor? Quero a branca.|Tem esta calça de outra cor? Eu quero branca.|Tem esta calça de outra cor? Quero branca.|Tem esta calça de outra cor? Eu queria uma branca.|Tem esta calça de outra cor? Queria uma branca.|Tem esta calça de outra cor? Eu quero uma calça branca.|Tem esta calça de outra cor? Quero uma calça branca.|Tem essas calças em outra cor? Eu quero umas brancas.|Tem essas calças em outra cor? Quero umas brancas.|Tem essas calças de outra cor? Eu quero umas brancas.|Tem essas calças de outra cor? Quero umas brancas.|Tem estas calças em outra cor? Eu quero umas brancas.|Tem estas calças em outra cor? Quero umas brancas.|Tem estas calças de outra cor? Eu quero umas brancas.|Tem estas calças de outra cor? Quero umas brancas.|Tem outra cor? Eu quero uma branca.|Tem outra cor? Quero uma branca.|Tem outra cor? Eu quero a branca.|Tem outra cor? Quero a branca.|Tem outra cor? Eu quero branca.|Tem outra cor? Quero branca.|Tem outra cor? Eu queria uma branca.|Tem outra cor? Queria uma branca.|Tem outra cor? Eu quero uma calça branca.|Tem outra cor? Quero uma calça branca.|Tem em outra cor? Eu quero uma branca.|Tem em outra cor? Quero uma branca.|Tem em outra cor? Eu quero a branca.|Tem em outra cor? Quero a branca.|Tem em outra cor? Eu quero branca.|Tem em outra cor? Quero branca.|Tem em outra cor? Eu queria uma branca.|Tem em outra cor? Queria uma branca.|Tem em outra cor? Eu quero uma calça branca.|Tem em outra cor? Quero uma calça branca.|Tem de outra cor? Eu quero uma branca.|Tem de outra cor? Quero uma branca.|Tem de outra cor? Eu quero a branca.|Tem de outra cor? Quero a branca.|Tem de outra cor? Eu quero branca.|Tem de outra cor? Quero branca.|Tem de outra cor? Eu queria uma branca.|Tem de outra cor? Queria uma branca.|Tem de outra cor? Eu quero uma calça branca.|Tem de outra cor? Quero uma calça branca.|Vocês têm essa calça em outra cor? Eu quero uma branca.|Vocês têm essa calça em outra cor? Quero uma branca.|Tem essa calça em outra cor? Eu queria a branca.|Tem essa calça em outra cor? Quero a calça branca.|Tem essa calça em outra cor? Eu quero a calça branca."><p class="fi">Onko näitä housuja toisen värisinä? Haluan valkoiset.</p><p class="s" data-fi="Onko näitä housuja toisen värisinä? Haluan valkoiset.">Tem essa calça em outra cor? Eu quero uma branca.</p></div>
    <div class="kaanna" data-oikea="Aceita cartão? Eu não preciso de sacola.|Aceita cartão? Eu não preciso de sacola, obrigado.|Aceita cartão? Eu não preciso de sacola, obrigada.|Aceita cartão? Eu não preciso de uma sacola.|Aceita cartão? Eu não preciso de uma sacola, obrigado.|Aceita cartão? Eu não preciso de uma sacola, obrigada.|Aceita cartão? Não preciso de sacola.|Aceita cartão? Não preciso de sacola, obrigado.|Aceita cartão? Não preciso de sacola, obrigada.|Aceita cartão? Não preciso de uma sacola.|Aceita cartão? Não preciso de uma sacola, obrigado.|Aceita cartão? Não preciso de uma sacola, obrigada.|Aceita cartão aqui? Eu não preciso de sacola.|Aceita cartão aqui? Eu não preciso de sacola, obrigado.|Aceita cartão aqui? Eu não preciso de sacola, obrigada.|Aceita cartão aqui? Eu não preciso de uma sacola.|Aceita cartão aqui? Eu não preciso de uma sacola, obrigado.|Aceita cartão aqui? Eu não preciso de uma sacola, obrigada.|Aceita cartão aqui? Não preciso de sacola.|Aceita cartão aqui? Não preciso de sacola, obrigado.|Aceita cartão aqui? Não preciso de sacola, obrigada.|Aceita cartão aqui? Não preciso de uma sacola.|Aceita cartão aqui? Não preciso de uma sacola, obrigado.|Aceita cartão aqui? Não preciso de uma sacola, obrigada.|Aqui aceita cartão? Eu não preciso de sacola.|Aqui aceita cartão? Eu não preciso de sacola, obrigado.|Aqui aceita cartão? Eu não preciso de sacola, obrigada.|Aqui aceita cartão? Eu não preciso de uma sacola.|Aqui aceita cartão? Eu não preciso de uma sacola, obrigado.|Aqui aceita cartão? Eu não preciso de uma sacola, obrigada.|Aqui aceita cartão? Não preciso de sacola.|Aqui aceita cartão? Não preciso de sacola, obrigado.|Aqui aceita cartão? Não preciso de sacola, obrigada.|Aqui aceita cartão? Não preciso de uma sacola.|Aqui aceita cartão? Não preciso de uma sacola, obrigado.|Aqui aceita cartão? Não preciso de uma sacola, obrigada.|Vocês aceitam cartão? Eu não preciso de sacola.|Vocês aceitam cartão? Eu não preciso de sacola, obrigado.|Vocês aceitam cartão? Eu não preciso de sacola, obrigada.|Vocês aceitam cartão? Eu não preciso de uma sacola.|Vocês aceitam cartão? Eu não preciso de uma sacola, obrigado.|Vocês aceitam cartão? Eu não preciso de uma sacola, obrigada.|Vocês aceitam cartão? Não preciso de sacola.|Vocês aceitam cartão? Não preciso de sacola, obrigado.|Vocês aceitam cartão? Não preciso de sacola, obrigada.|Vocês aceitam cartão? Não preciso de uma sacola.|Vocês aceitam cartão? Não preciso de uma sacola, obrigado.|Vocês aceitam cartão? Não preciso de uma sacola, obrigada.|Aceitam cartão? Eu não preciso de sacola.|Aceitam cartão? Eu não preciso de sacola, obrigado.|Aceitam cartão? Eu não preciso de sacola, obrigada.|Aceitam cartão? Eu não preciso de uma sacola.|Aceitam cartão? Eu não preciso de uma sacola, obrigado.|Aceitam cartão? Eu não preciso de uma sacola, obrigada.|Aceitam cartão? Não preciso de sacola.|Aceitam cartão? Não preciso de sacola, obrigado.|Aceitam cartão? Não preciso de sacola, obrigada.|Aceitam cartão? Não preciso de uma sacola.|Aceitam cartão? Não preciso de uma sacola, obrigado.|Aceitam cartão? Não preciso de uma sacola, obrigada.|Você aceita cartão? Eu não preciso de sacola.|Você aceita cartão? Eu não preciso de sacola, obrigado.|Você aceita cartão? Eu não preciso de sacola, obrigada.|Você aceita cartão? Eu não preciso de uma sacola.|Você aceita cartão? Eu não preciso de uma sacola, obrigado.|Você aceita cartão? Eu não preciso de uma sacola, obrigada.|Você aceita cartão? Não preciso de sacola.|Você aceita cartão? Não preciso de sacola, obrigado.|Você aceita cartão? Não preciso de sacola, obrigada.|Você aceita cartão? Não preciso de uma sacola.|Você aceita cartão? Não preciso de uma sacola, obrigado.|Você aceita cartão? Não preciso de uma sacola, obrigada.|Cê aceita cartão? Eu não preciso de sacola.|Cê aceita cartão? Eu não preciso de sacola, obrigado.|Cê aceita cartão? Eu não preciso de sacola, obrigada.|Cê aceita cartão? Eu não preciso de uma sacola.|Cê aceita cartão? Eu não preciso de uma sacola, obrigado.|Cê aceita cartão? Eu não preciso de uma sacola, obrigada.|Cê aceita cartão? Não preciso de sacola.|Cê aceita cartão? Não preciso de sacola, obrigado.|Cê aceita cartão? Não preciso de sacola, obrigada.|Cê aceita cartão? Não preciso de uma sacola.|Cê aceita cartão? Não preciso de uma sacola, obrigado.|Cê aceita cartão? Não preciso de uma sacola, obrigada."><p class="fi">(kassalla) Käykö kortti? En tarvitse pussia.</p><p class="s" data-fi="Käykö kortti? En tarvitse pussia.">Aceita cartão? Eu não preciso de sacola.</p></div>
  </div>
</section>

<!-- Kertauslaatikko 2: me, te, se (l12, l13) -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Kertauslaatikko 2: me, te, se – kuka tekee kenelle?</h2>
  <p>Objektipronomini tulee verbin eteen: <span class="pt">A Marina me ajuda</span> (auttaa minua), <span class="pt">Eu te ajudo</span> (autan sinua). Puheessa hänet tai sen sanotaan <span class="pt">ele</span> tai <span class="pt">ela</span> verbin jälkeen: <span class="pt">Vou levar ela.</span> Refleksiiviverbissä tekijä tekee itselleen: <span class="pt">eu me levanto</span>, <span class="pt">você se levanta</span>, <span class="pt">ele se levanta</span>, <span class="pt">a gente se levanta</span>. Samoin <span class="pt">eu me sinto bem</span>, <span class="pt">eu me lembro de você</span>, <span class="pt">eu me sento</span>. Kielteisessä lauseessa <span class="pt">não</span> tulee ensin: <span class="pt">Eu não me lembro.</span></p>
  <p class="s" data-h="kertoja" data-fi="Marina auttaa minua, ja minulla on hyvä olo.">A Marina me ajuda, e eu me sinto bem.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Me, te, se, ele, ela</h3>
    <p class="ohje">Kirjoita sana sanapankista. Yksi sana jää yli.</p>
    <div class="aukot" data-pankki="me, te, se, ele, ela">
      <p><span class="pt">Eu não</span> <span class="aukko" data-oikea="me"></span> <span class="pt">lembro do caminho. Você</span> <span class="aukko" data-oikea="se"></span> <span class="pt">lembra?</span></p>
      <p><span class="pt">Essa calça branca serve e é barata. Vou levar</span> <span class="aukko" data-oikea="ela"></span>.</p>
      <p><span class="pt">Jay, cê tá perdido? Eu</span> <span class="aukko" data-oikea="te"></span> <span class="pt">ajudo!</span></p>
    </div>
    <p class="ohje">Käännä portugaliksi.</p>
    <div class="kaanna" data-oikea="Pode me mostrar aquela bermuda azul?|Pode me mostrar essa bermuda azul?|Você pode me mostrar aquela bermuda azul?|Você pode me mostrar essa bermuda azul?|Cê pode me mostrar aquela bermuda azul?|Cê pode me mostrar essa bermuda azul?|Me mostra aquela bermuda azul?|Me mostra essa bermuda azul?|Você me mostra aquela bermuda azul?|Você me mostra essa bermuda azul?|Cê me mostra aquela bermuda azul?|Cê me mostra essa bermuda azul?|Pode mostrar aquela bermuda azul pra mim?|Você pode mostrar aquela bermuda azul pra mim?"><p class="fi">Voitko näyttää minulle tuon sinisen bermudan?</p><p class="s" data-fi="Voitko näyttää minulle tuon sinisen bermudan?">Pode me mostrar aquela bermuda azul?</p></div>
  </div>
</section>

<!-- Kertauslaatikko 3: päivä ja jalkapallo (l13) -->
<section class="osio" data-paikka="bh-bairro">
  <h2>Kertauslaatikko 3: päivä ja jalkapallo</h2>
  <p>Päivän sanat: <span class="pt">acordar</span> (herätä; ei muistaa!), <span class="pt">levantar-se</span>, <span class="pt">tomar banho</span>, <span class="pt">café da manhã</span>, <span class="pt">almoço</span>, <span class="pt">jantar</span>, <span class="pt">dormir</span>. Järjestys: <span class="pt">primeiro</span> … <span class="pt">depois</span> (ensin … sen jälkeen). Kuinka usein: <span class="pt">sempre</span> (aina), <span class="pt">todo dia</span> (joka päivä), <span class="pt">às vezes</span> (joskus), <span class="pt">nunca</span> (ei koskaan). <span class="pt">Todo mundo</span> = kaikki ihmiset, ja verbi on yksikössä: <span class="pt">todo mundo se levanta</span>. Jalkapallo: <span class="pt">Pra que time você torce?</span> – <span class="pt">Eu torço pro Cruzeiro.</span> <span class="pt">O jogo começa às quatro.</span> <span class="pt">Gol!</span></p>
  <p class="s" data-h="kertoja" data-fi="Käyn aina suihkussa aamulla ja joskus illalla.">Eu sempre tomo banho de manhã, e às vezes à noite.</p>
  <figure class="tarinakuva" data-tarinakuva="t13-1" data-alt="Piirros: aamu Maian vanhempien keittiössä. Maia istuu pöydän ääressä ja ottaa juustoleivän lautaselta, ja hänen edessään höyryää kahvikuppi. Jay haukottelee ovella silmät kiinni. Seinällä on kello, ja ikkunan takana näkyy kaksi ihmistä."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Päivä ja jalkapallo</h3>
    <p class="ohje">Kirjoita sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="sempre, nunca, às vezes, cedo">
      <p><span class="pt">O Jay dorme até as dez todo dia: ele</span> <span class="aukko" data-oikea="nunca"></span> <span class="pt">acorda cedo.</span></p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="sempre"></span> <span class="pt">janto às oito: todo dia, às oito!</span></p>
    </div>
    <p class="ohje">Kirjoita verbin oikea muoto tai vastaus.</p>
    <div class="aukot">
      <p><span class="pt">A que horas</span> <span class="aukko" data-oikea="começa"></span> <span class="pt">o jogo do Atlético?</span> (começar)</p>
      <p><span class="pt">Pra que time você torce?</span> Vastaa: kannatan Atléticoa. <span class="aukko" data-oikea="Eu torço pro Atlético.|Eu torço pro Galo.|Eu torço para o Atlético.|Eu torço para o Galo.|Eu torço pelo Atlético.|Eu torço pelo Galo.|Torço pro Atlético.|Torço pro Galo.|Torço para o Atlético.|Torço para o Galo.|Torço pelo Atlético.|Torço pelo Galo."></span></p>
    </div>
    <p class="ohje">Käännä portugaliksi.</p>
    <div class="kaanna" data-oikea="Todo dia eu tomo banho e depois tomo café da manhã.|Todo dia eu tomo banho e depois eu tomo café da manhã.|Todo dia eu tomo banho e depois tomo o café da manhã.|Todo dia eu tomo banho e depois eu tomo o café da manhã.|Todo dia eu tomo banho, depois tomo café da manhã.|Todo dia eu tomo banho, depois eu tomo café da manhã.|Todo dia eu tomo banho, depois tomo o café da manhã.|Todo dia eu tomo banho, depois eu tomo o café da manhã.|Todo dia tomo banho e depois tomo café da manhã.|Todo dia tomo banho e depois eu tomo café da manhã.|Todo dia tomo banho e depois tomo o café da manhã.|Todo dia tomo banho e depois eu tomo o café da manhã.|Todo dia tomo banho, depois tomo café da manhã.|Todo dia tomo banho, depois eu tomo café da manhã.|Todo dia tomo banho, depois tomo o café da manhã.|Todo dia tomo banho, depois eu tomo o café da manhã.|Eu tomo banho todo dia e depois tomo café da manhã.|Eu tomo banho todo dia e depois eu tomo café da manhã.|Eu tomo banho todo dia e depois tomo o café da manhã.|Eu tomo banho todo dia e depois eu tomo o café da manhã.|Eu tomo banho todo dia, depois tomo café da manhã.|Eu tomo banho todo dia, depois eu tomo café da manhã.|Eu tomo banho todo dia, depois tomo o café da manhã.|Eu tomo banho todo dia, depois eu tomo o café da manhã.|Todo dia eu tomo banho e depois tomo café.|Todo dia eu tomo banho e depois eu tomo café.|Todo dia eu tomo banho, depois tomo café.|Todo dia eu tomo banho, depois eu tomo café.|Todo dia tomo banho e depois tomo café.|Todo dia tomo banho e depois eu tomo café.|Todo dia tomo banho, depois tomo café.|Todo dia tomo banho, depois eu tomo café.|Eu tomo banho todo dia e depois tomo café.|Eu tomo banho todo dia e depois eu tomo café.|Eu tomo banho todo dia, depois tomo café.|Eu tomo banho todo dia, depois eu tomo café.|Todo dia primeiro eu tomo banho e depois tomo café da manhã.|Todo dia primeiro eu tomo banho e depois eu tomo café da manhã.|Todo dia primeiro eu tomo banho e depois tomo o café da manhã.|Todo dia primeiro eu tomo banho e depois eu tomo o café da manhã.|Todo dia primeiro eu tomo banho e depois tomo café.|Todo dia primeiro eu tomo banho e depois eu tomo café.|Todo dia primeiro eu tomo banho, depois tomo café da manhã.|Todo dia primeiro eu tomo banho, depois eu tomo café da manhã.|Todo dia primeiro eu tomo banho, depois tomo o café da manhã.|Todo dia primeiro eu tomo banho, depois eu tomo o café da manhã.|Todo dia primeiro eu tomo banho, depois tomo café.|Todo dia primeiro eu tomo banho, depois eu tomo café.|Todo dia eu primeiro tomo banho e depois tomo café da manhã.|Todo dia eu primeiro tomo banho e depois eu tomo café da manhã.|Todo dia eu primeiro tomo banho e depois tomo o café da manhã.|Todo dia eu primeiro tomo banho e depois eu tomo o café da manhã.|Todo dia eu primeiro tomo banho e depois tomo café.|Todo dia eu primeiro tomo banho e depois eu tomo café.|Todo dia eu primeiro tomo banho, depois tomo café da manhã.|Todo dia eu primeiro tomo banho, depois eu tomo café da manhã.|Todo dia eu primeiro tomo banho, depois tomo o café da manhã.|Todo dia eu primeiro tomo banho, depois eu tomo o café da manhã.|Todo dia eu primeiro tomo banho, depois tomo café.|Todo dia eu primeiro tomo banho, depois eu tomo café.|Todo dia primeiro tomo banho e depois tomo café da manhã.|Todo dia primeiro tomo banho e depois eu tomo café da manhã.|Todo dia primeiro tomo banho e depois tomo o café da manhã.|Todo dia primeiro tomo banho e depois eu tomo o café da manhã.|Todo dia primeiro tomo banho e depois tomo café.|Todo dia primeiro tomo banho e depois eu tomo café.|Todo dia primeiro tomo banho, depois tomo café da manhã.|Todo dia primeiro tomo banho, depois eu tomo café da manhã.|Todo dia primeiro tomo banho, depois tomo o café da manhã.|Todo dia primeiro tomo banho, depois eu tomo o café da manhã.|Todo dia primeiro tomo banho, depois tomo café.|Todo dia primeiro tomo banho, depois eu tomo café." data-lahes="Todo dia eu tomo banho e então tomo café da manhã.|Todo dia eu tomo banho e então eu tomo café da manhã.|Todo dia eu tomo banho e então tomo o café da manhã.|Todo dia eu tomo banho e então eu tomo o café da manhã.|Todo dia eu tomo banho e então tomo café.|Todo dia eu tomo banho e então eu tomo café.|Todo dia eu tomo banho, então tomo café da manhã.|Todo dia eu tomo banho, então eu tomo café da manhã.|Todo dia eu tomo banho, então tomo o café da manhã.|Todo dia eu tomo banho, então eu tomo o café da manhã.|Todo dia eu tomo banho, então tomo café.|Todo dia eu tomo banho, então eu tomo café.|Todo dia tomo banho e então tomo café da manhã.|Todo dia tomo banho e então eu tomo café da manhã.|Todo dia tomo banho e então tomo o café da manhã.|Todo dia tomo banho e então eu tomo o café da manhã.|Todo dia tomo banho e então tomo café.|Todo dia tomo banho e então eu tomo café.|Todo dia tomo banho, então tomo café da manhã.|Todo dia tomo banho, então eu tomo café da manhã.|Todo dia tomo banho, então tomo o café da manhã.|Todo dia tomo banho, então eu tomo o café da manhã.|Todo dia tomo banho, então tomo café.|Todo dia tomo banho, então eu tomo café.|Eu tomo banho todo dia e então tomo café da manhã.|Eu tomo banho todo dia e então eu tomo café da manhã.|Eu tomo banho todo dia e então tomo o café da manhã.|Eu tomo banho todo dia e então eu tomo o café da manhã.|Eu tomo banho todo dia e então tomo café.|Eu tomo banho todo dia e então eu tomo café.|Eu tomo banho todo dia, então tomo café da manhã.|Eu tomo banho todo dia, então eu tomo café da manhã.|Eu tomo banho todo dia, então tomo o café da manhã.|Eu tomo banho todo dia, então eu tomo o café da manhã.|Eu tomo banho todo dia, então tomo café.|Eu tomo banho todo dia, então eu tomo café.|Todo dia primeiro eu tomo banho e então tomo café da manhã.|Todo dia primeiro eu tomo banho e então eu tomo café da manhã.|Todo dia primeiro eu tomo banho e então tomo o café da manhã.|Todo dia primeiro eu tomo banho e então eu tomo o café da manhã.|Todo dia primeiro eu tomo banho e então tomo café.|Todo dia primeiro eu tomo banho e então eu tomo café.|Todo dia primeiro eu tomo banho, então tomo café da manhã.|Todo dia primeiro eu tomo banho, então eu tomo café da manhã.|Todo dia primeiro eu tomo banho, então tomo o café da manhã.|Todo dia primeiro eu tomo banho, então eu tomo o café da manhã.|Todo dia primeiro eu tomo banho, então tomo café.|Todo dia primeiro eu tomo banho, então eu tomo café.|Todo dia eu primeiro tomo banho e então tomo café da manhã.|Todo dia eu primeiro tomo banho e então eu tomo café da manhã.|Todo dia eu primeiro tomo banho e então tomo o café da manhã.|Todo dia eu primeiro tomo banho e então eu tomo o café da manhã.|Todo dia eu primeiro tomo banho e então tomo café.|Todo dia eu primeiro tomo banho e então eu tomo café.|Todo dia eu primeiro tomo banho, então tomo café da manhã.|Todo dia eu primeiro tomo banho, então eu tomo café da manhã.|Todo dia eu primeiro tomo banho, então tomo o café da manhã.|Todo dia eu primeiro tomo banho, então eu tomo o café da manhã.|Todo dia eu primeiro tomo banho, então tomo café.|Todo dia eu primeiro tomo banho, então eu tomo café.|Todo dia primeiro tomo banho e então tomo café da manhã.|Todo dia primeiro tomo banho e então eu tomo café da manhã.|Todo dia primeiro tomo banho e então tomo o café da manhã.|Todo dia primeiro tomo banho e então eu tomo o café da manhã.|Todo dia primeiro tomo banho e então tomo café.|Todo dia primeiro tomo banho e então eu tomo café.|Todo dia primeiro tomo banho, então tomo café da manhã.|Todo dia primeiro tomo banho, então eu tomo café da manhã.|Todo dia primeiro tomo banho, então tomo o café da manhã.|Todo dia primeiro tomo banho, então eu tomo o café da manhã.|Todo dia primeiro tomo banho, então tomo café.|Todo dia primeiro tomo banho, então eu tomo café." data-kohde="depois"><p class="fi">Joka päivä käyn suihkussa ja sitten syön aamiaista.</p><p class="s" data-fi="Joka päivä käyn suihkussa ja sitten syön aamiaista.">Todo dia eu tomo banho e depois tomo café da manhã.</p></div>
  </div>
</section>

<!-- Kertauslaatikko 4: tien kysyminen ja käskyt (l14, l15) -->
<section class="osio" data-paikka="praca-da-liberdade">
  <h2>Kertauslaatikko 4: tien kysyminen ja käskyt</h2>
  <p>Kysy tietä: <span class="pt">Com licença!</span> <span class="pt">Estou perdido</span> (nainen: <span class="pt">perdida</span>). <span class="pt">Onde fica…?</span> <span class="pt">Como eu chego no…?</span> (miten pääsen…?) Vastaus voi olla <span class="pt">É logo ali!</span> (se on ihan tuossa). Suunnat: <span class="pt">à direita, à esquerda, em frente, na esquina, dois quarteirões, no sinal</span>.</p>
  <p>Kohtelias käsky tehdään minä-muodosta; puheessa käsky on usein sama kuin hän-muoto. Monelle lisätään -m: <span class="pt">vire → virem</span>. Kiellossa <span class="pt">não</span> tulee ensin: <span class="pt">Não vire!</span> <span class="pt">Cuidado!</span> = varo!</p>
  <table class="taivutus">
    <tr><th>verbi</th><th><span class="pt">eu</span>-muoto</th><th>kohtelias käsky</th><th>puhe</th></tr>
    <tr><td><span class="pt">virar</span> (kääntyä)</td><td><span class="pt">eu viro</span></td><td><span class="pt">vire</span></td><td><span class="pt">vira</span></td></tr>
    <tr><td><span class="pt">atravessar</span> (ylittää)</td><td><span class="pt">eu atravesso</span></td><td><span class="pt">atravesse</span></td><td><span class="pt">atravessa</span></td></tr>
    <tr><td><span class="pt">seguir</span> (jatkaa)</td><td><span class="pt">eu sigo</span></td><td><span class="pt">siga</span></td><td><span class="pt">segue</span></td></tr>
    <tr><td><span class="pt">subir</span> (nousta)</td><td><span class="pt">eu subo</span></td><td><span class="pt">suba</span></td><td><span class="pt">sobe</span></td></tr>
    <tr><td><span class="pt">fazer</span> (tehdä)</td><td><span class="pt">eu faço</span></td><td><span class="pt">faça</span></td><td><span class="pt">faz</span></td></tr>
    <tr><td><span class="pt">trazer</span> (tuoda)</td><td><span class="pt">eu trago</span></td><td><span class="pt">traga</span></td><td><span class="pt">traz</span></td></tr>
    <tr><td><span class="pt">pôr</span> (laittaa)</td><td><span class="pt">eu ponho</span></td><td><span class="pt">ponha</span></td><td><span class="pt">põe</span></td></tr>
    <tr><td><span class="pt">vir</span> (tulla)</td><td><span class="pt">eu venho</span></td><td><span class="pt">venha</span></td><td><span class="pt">vem</span> (<span class="pt">vem cá!</span>)</td></tr>
  </table>
  <p class="s" data-h="kertoja" data-fi="Mene katua ylös aukiolle asti ja käänny vasemmalle.">Sobe a rua até a praça e vira à esquerda.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Käskyt ja tie</h3>
    <p class="ohje">Kirjoita käskymuoto. Suluissa on perusmuoto.</p>
    <div class="aukot">
      <p>(atravessar) <span class="pt">No sinal vermelho, não</span> <span class="aukko" data-oikea="atravesse|atravessa|atravessem"></span>!</p>
      <p><span class="pt">Gente,</span> <span class="aukko" data-oikea="façam"></span> <span class="pt">o café, por favor!</span> (fazer, monelle)</p>
      <p>(descer) <span class="pt">Jay,</span> <span class="aukko" data-oikea="desce|desça"></span> <span class="pt">aqui! É o nosso ponto.</span></p>
    </div>
    <p class="ohje">Kirjoita, mitä sanot.</p>
    <div class="aukot">
      <p>Turisti kysyy tietä. Neuvo: jatka suoraan kolme korttelia ja käänny kulmassa vasemmalle. <span class="aukko" data-oikea="Segue em frente três quarteirões e, na esquina, vira à esquerda.|Segue em frente três quarteirões e depois, na esquina, vira à esquerda.|Segue em frente três quarteirões e vira à esquerda na esquina.|Segue em frente três quarteirões e depois vira à esquerda na esquina.|Segue em frente três quarteirões, depois vira à esquerda na esquina.|Segue em frente por três quarteirões e, na esquina, vira à esquerda.|Segue em frente por três quarteirões e depois, na esquina, vira à esquerda.|Segue em frente por três quarteirões e vira à esquerda na esquina.|Segue em frente por três quarteirões e depois vira à esquerda na esquina.|Segue em frente por três quarteirões, depois vira à esquerda na esquina.|Segue três quarteirões em frente e, na esquina, vira à esquerda.|Segue três quarteirões em frente e depois, na esquina, vira à esquerda.|Segue três quarteirões em frente e vira à esquerda na esquina.|Segue três quarteirões em frente e depois vira à esquerda na esquina.|Segue três quarteirões em frente, depois vira à esquerda na esquina.|Segue em frente três quarteirões e, na esquina, vire à esquerda.|Segue em frente três quarteirões e depois, na esquina, vire à esquerda.|Segue em frente três quarteirões e vire à esquerda na esquina.|Segue em frente três quarteirões e depois vire à esquerda na esquina.|Segue em frente três quarteirões, depois vire à esquerda na esquina.|Segue em frente por três quarteirões e, na esquina, vire à esquerda.|Segue em frente por três quarteirões e depois, na esquina, vire à esquerda.|Segue em frente por três quarteirões e vire à esquerda na esquina.|Segue em frente por três quarteirões e depois vire à esquerda na esquina.|Segue em frente por três quarteirões, depois vire à esquerda na esquina.|Segue três quarteirões em frente e, na esquina, vire à esquerda.|Segue três quarteirões em frente e depois, na esquina, vire à esquerda.|Segue três quarteirões em frente e vire à esquerda na esquina.|Segue três quarteirões em frente e depois vire à esquerda na esquina.|Segue três quarteirões em frente, depois vire à esquerda na esquina.|Siga em frente três quarteirões e, na esquina, vire à esquerda.|Siga em frente três quarteirões e depois, na esquina, vire à esquerda.|Siga em frente três quarteirões e vire à esquerda na esquina.|Siga em frente três quarteirões e depois vire à esquerda na esquina.|Siga em frente três quarteirões, depois vire à esquerda na esquina.|Siga em frente por três quarteirões e, na esquina, vire à esquerda.|Siga em frente por três quarteirões e depois, na esquina, vire à esquerda.|Siga em frente por três quarteirões e vire à esquerda na esquina.|Siga em frente por três quarteirões e depois vire à esquerda na esquina.|Siga em frente por três quarteirões, depois vire à esquerda na esquina.|Siga três quarteirões em frente e, na esquina, vire à esquerda.|Siga três quarteirões em frente e depois, na esquina, vire à esquerda.|Siga três quarteirões em frente e vire à esquerda na esquina.|Siga três quarteirões em frente e depois vire à esquerda na esquina.|Siga três quarteirões em frente, depois vire à esquerda na esquina.|Siga em frente três quarteirões e, na esquina, vira à esquerda.|Siga em frente três quarteirões e depois, na esquina, vira à esquerda.|Siga em frente três quarteirões e vira à esquerda na esquina.|Siga em frente três quarteirões e depois vira à esquerda na esquina.|Siga em frente três quarteirões, depois vira à esquerda na esquina.|Siga em frente por três quarteirões e, na esquina, vira à esquerda.|Siga em frente por três quarteirões e depois, na esquina, vira à esquerda.|Siga em frente por três quarteirões e vira à esquerda na esquina.|Siga em frente por três quarteirões e depois vira à esquerda na esquina.|Siga em frente por três quarteirões, depois vira à esquerda na esquina.|Siga três quarteirões em frente e, na esquina, vira à esquerda.|Siga três quarteirões em frente e depois, na esquina, vira à esquerda.|Siga três quarteirões em frente e vira à esquerda na esquina.|Siga três quarteirões em frente e depois vira à esquerda na esquina.|Siga três quarteirões em frente, depois vira à esquerda na esquina.|Você segue em frente três quarteirões e, na esquina, vira à esquerda.|Você segue em frente três quarteirões e depois, na esquina, vira à esquerda.|Você segue em frente três quarteirões e vira à esquerda na esquina.|Você segue em frente três quarteirões e depois vira à esquerda na esquina.|Você segue em frente três quarteirões, depois vira à esquerda na esquina.|Você segue em frente por três quarteirões e, na esquina, vira à esquerda.|Você segue em frente por três quarteirões e depois, na esquina, vira à esquerda.|Você segue em frente por três quarteirões e vira à esquerda na esquina.|Você segue em frente por três quarteirões e depois vira à esquerda na esquina.|Você segue em frente por três quarteirões, depois vira à esquerda na esquina.|Você segue três quarteirões em frente e, na esquina, vira à esquerda.|Você segue três quarteirões em frente e depois, na esquina, vira à esquerda.|Você segue três quarteirões em frente e vira à esquerda na esquina.|Você segue três quarteirões em frente e depois vira à esquerda na esquina.|Você segue três quarteirões em frente, depois vira à esquerda na esquina.|Você segue em frente três quarteirões e, na esquina, você vira à esquerda.|Você segue em frente três quarteirões e depois, na esquina, você vira à esquerda.|Você segue em frente três quarteirões e você vira à esquerda na esquina.|Você segue em frente três quarteirões e depois você vira à esquerda na esquina.|Você segue em frente três quarteirões, depois você vira à esquerda na esquina.|Você segue em frente por três quarteirões e, na esquina, você vira à esquerda.|Você segue em frente por três quarteirões e depois, na esquina, você vira à esquerda.|Você segue em frente por três quarteirões e você vira à esquerda na esquina.|Você segue em frente por três quarteirões e depois você vira à esquerda na esquina.|Você segue em frente por três quarteirões, depois você vira à esquerda na esquina.|Você segue três quarteirões em frente e, na esquina, você vira à esquerda.|Você segue três quarteirões em frente e depois, na esquina, você vira à esquerda.|Você segue três quarteirões em frente e você vira à esquerda na esquina.|Você segue três quarteirões em frente e depois você vira à esquerda na esquina.|Você segue três quarteirões em frente, depois você vira à esquerda na esquina.|Segue em frente 3 quarteirões e, na esquina, vira à esquerda.|Segue em frente 3 quarteirões e depois, na esquina, vira à esquerda.|Segue em frente 3 quarteirões e vira à esquerda na esquina.|Segue em frente 3 quarteirões e depois vira à esquerda na esquina.|Segue em frente 3 quarteirões, depois vira à esquerda na esquina.|Segue em frente por 3 quarteirões e, na esquina, vira à esquerda.|Segue em frente por 3 quarteirões e depois, na esquina, vira à esquerda.|Segue em frente por 3 quarteirões e vira à esquerda na esquina.|Segue em frente por 3 quarteirões e depois vira à esquerda na esquina.|Segue em frente por 3 quarteirões, depois vira à esquerda na esquina.|Segue 3 quarteirões em frente e, na esquina, vira à esquerda.|Segue 3 quarteirões em frente e depois, na esquina, vira à esquerda.|Segue 3 quarteirões em frente e vira à esquerda na esquina.|Segue 3 quarteirões em frente e depois vira à esquerda na esquina.|Segue 3 quarteirões em frente, depois vira à esquerda na esquina.|Segue em frente 3 quarteirões e, na esquina, vire à esquerda.|Segue em frente 3 quarteirões e depois, na esquina, vire à esquerda.|Segue em frente 3 quarteirões e vire à esquerda na esquina.|Segue em frente 3 quarteirões e depois vire à esquerda na esquina.|Segue em frente 3 quarteirões, depois vire à esquerda na esquina.|Segue em frente por 3 quarteirões e, na esquina, vire à esquerda.|Segue em frente por 3 quarteirões e depois, na esquina, vire à esquerda.|Segue em frente por 3 quarteirões e vire à esquerda na esquina.|Segue em frente por 3 quarteirões e depois vire à esquerda na esquina.|Segue em frente por 3 quarteirões, depois vire à esquerda na esquina.|Segue 3 quarteirões em frente e, na esquina, vire à esquerda.|Segue 3 quarteirões em frente e depois, na esquina, vire à esquerda.|Segue 3 quarteirões em frente e vire à esquerda na esquina.|Segue 3 quarteirões em frente e depois vire à esquerda na esquina.|Segue 3 quarteirões em frente, depois vire à esquerda na esquina.|Siga em frente 3 quarteirões e, na esquina, vire à esquerda.|Siga em frente 3 quarteirões e depois, na esquina, vire à esquerda.|Siga em frente 3 quarteirões e vire à esquerda na esquina.|Siga em frente 3 quarteirões e depois vire à esquerda na esquina.|Siga em frente 3 quarteirões, depois vire à esquerda na esquina.|Siga em frente por 3 quarteirões e, na esquina, vire à esquerda.|Siga em frente por 3 quarteirões e depois, na esquina, vire à esquerda.|Siga em frente por 3 quarteirões e vire à esquerda na esquina.|Siga em frente por 3 quarteirões e depois vire à esquerda na esquina.|Siga em frente por 3 quarteirões, depois vire à esquerda na esquina.|Siga 3 quarteirões em frente e, na esquina, vire à esquerda.|Siga 3 quarteirões em frente e depois, na esquina, vire à esquerda.|Siga 3 quarteirões em frente e vire à esquerda na esquina.|Siga 3 quarteirões em frente e depois vire à esquerda na esquina.|Siga 3 quarteirões em frente, depois vire à esquerda na esquina.|Siga em frente 3 quarteirões e, na esquina, vira à esquerda.|Siga em frente 3 quarteirões e depois, na esquina, vira à esquerda.|Siga em frente 3 quarteirões e vira à esquerda na esquina.|Siga em frente 3 quarteirões e depois vira à esquerda na esquina.|Siga em frente 3 quarteirões, depois vira à esquerda na esquina.|Siga em frente por 3 quarteirões e, na esquina, vira à esquerda.|Siga em frente por 3 quarteirões e depois, na esquina, vira à esquerda.|Siga em frente por 3 quarteirões e vira à esquerda na esquina.|Siga em frente por 3 quarteirões e depois vira à esquerda na esquina.|Siga em frente por 3 quarteirões, depois vira à esquerda na esquina.|Siga 3 quarteirões em frente e, na esquina, vira à esquerda.|Siga 3 quarteirões em frente e depois, na esquina, vira à esquerda.|Siga 3 quarteirões em frente e vira à esquerda na esquina.|Siga 3 quarteirões em frente e depois vira à esquerda na esquina.|Siga 3 quarteirões em frente, depois vira à esquerda na esquina.|Você segue em frente 3 quarteirões e, na esquina, vira à esquerda.|Você segue em frente 3 quarteirões e depois, na esquina, vira à esquerda.|Você segue em frente 3 quarteirões e vira à esquerda na esquina.|Você segue em frente 3 quarteirões e depois vira à esquerda na esquina.|Você segue em frente 3 quarteirões, depois vira à esquerda na esquina.|Você segue em frente por 3 quarteirões e, na esquina, vira à esquerda.|Você segue em frente por 3 quarteirões e depois, na esquina, vira à esquerda.|Você segue em frente por 3 quarteirões e vira à esquerda na esquina.|Você segue em frente por 3 quarteirões e depois vira à esquerda na esquina.|Você segue em frente por 3 quarteirões, depois vira à esquerda na esquina.|Você segue 3 quarteirões em frente e, na esquina, vira à esquerda.|Você segue 3 quarteirões em frente e depois, na esquina, vira à esquerda.|Você segue 3 quarteirões em frente e vira à esquerda na esquina.|Você segue 3 quarteirões em frente e depois vira à esquerda na esquina.|Você segue 3 quarteirões em frente, depois vira à esquerda na esquina.|Você segue em frente 3 quarteirões e, na esquina, você vira à esquerda.|Você segue em frente 3 quarteirões e depois, na esquina, você vira à esquerda.|Você segue em frente 3 quarteirões e você vira à esquerda na esquina.|Você segue em frente 3 quarteirões e depois você vira à esquerda na esquina.|Você segue em frente 3 quarteirões, depois você vira à esquerda na esquina.|Você segue em frente por 3 quarteirões e, na esquina, você vira à esquerda.|Você segue em frente por 3 quarteirões e depois, na esquina, você vira à esquerda.|Você segue em frente por 3 quarteirões e você vira à esquerda na esquina.|Você segue em frente por 3 quarteirões e depois você vira à esquerda na esquina.|Você segue em frente por 3 quarteirões, depois você vira à esquerda na esquina.|Você segue 3 quarteirões em frente e, na esquina, você vira à esquerda.|Você segue 3 quarteirões em frente e depois, na esquina, você vira à esquerda.|Você segue 3 quarteirões em frente e você vira à esquerda na esquina.|Você segue 3 quarteirões em frente e depois você vira à esquerda na esquina.|Você segue 3 quarteirões em frente, depois você vira à esquerda na esquina."></span></p>
      <p>Olet eksyksissä keskustassa. Sano ohikulkijalle, että olet eksyksissä, ja kysy, miten pääset Mercado Centraliin. <span class="aukko" data-oikea="Estou perdido. Como eu chego no Mercado Central?|Estou perdido. Como chego no Mercado Central?|Estou perdido. Como eu chego ao Mercado Central?|Estou perdido. Como chego ao Mercado Central?|Estou perdido. Como eu chego até o Mercado Central?|Estou perdido. Como chego até o Mercado Central?|Estou perdida. Como eu chego no Mercado Central?|Estou perdida. Como chego no Mercado Central?|Estou perdida. Como eu chego ao Mercado Central?|Estou perdida. Como chego ao Mercado Central?|Estou perdida. Como eu chego até o Mercado Central?|Estou perdida. Como chego até o Mercado Central?|Tô perdido. Como eu chego no Mercado Central?|Tô perdido. Como chego no Mercado Central?|Tô perdido. Como eu chego ao Mercado Central?|Tô perdido. Como chego ao Mercado Central?|Tô perdido. Como eu chego até o Mercado Central?|Tô perdido. Como chego até o Mercado Central?|Tô perdida. Como eu chego no Mercado Central?|Tô perdida. Como chego no Mercado Central?|Tô perdida. Como eu chego ao Mercado Central?|Tô perdida. Como chego ao Mercado Central?|Tô perdida. Como eu chego até o Mercado Central?|Tô perdida. Como chego até o Mercado Central?|Eu estou perdido. Como eu chego no Mercado Central?|Eu estou perdido. Como chego no Mercado Central?|Eu estou perdido. Como eu chego ao Mercado Central?|Eu estou perdido. Como chego ao Mercado Central?|Eu estou perdido. Como eu chego até o Mercado Central?|Eu estou perdido. Como chego até o Mercado Central?|Eu estou perdida. Como eu chego no Mercado Central?|Eu estou perdida. Como chego no Mercado Central?|Eu estou perdida. Como eu chego ao Mercado Central?|Eu estou perdida. Como chego ao Mercado Central?|Eu estou perdida. Como eu chego até o Mercado Central?|Eu estou perdida. Como chego até o Mercado Central?|Eu tô perdido. Como eu chego no Mercado Central?|Eu tô perdido. Como chego no Mercado Central?|Eu tô perdido. Como eu chego ao Mercado Central?|Eu tô perdido. Como chego ao Mercado Central?|Eu tô perdido. Como eu chego até o Mercado Central?|Eu tô perdido. Como chego até o Mercado Central?|Eu tô perdida. Como eu chego no Mercado Central?|Eu tô perdida. Como chego no Mercado Central?|Eu tô perdida. Como eu chego ao Mercado Central?|Eu tô perdida. Como chego ao Mercado Central?|Eu tô perdida. Como eu chego até o Mercado Central?|Eu tô perdida. Como chego até o Mercado Central?|Estou perdido. Pode me ajudar? Como eu chego no Mercado Central?|Estou perdida. Pode me ajudar? Como eu chego no Mercado Central?|Tô perdido. Pode me ajudar? Como eu chego no Mercado Central?|Tô perdida. Pode me ajudar? Como eu chego no Mercado Central?|Estou perdido. Como eu faço pra chegar no Mercado Central?|Estou perdida. Como eu faço pra chegar no Mercado Central?|Tô perdido. Como eu faço pra chegar no Mercado Central?|Tô perdida. Como eu faço pra chegar no Mercado Central?"></span></p>
    </div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>6. Kuuntele ja kirjoita</h3>
    <p class="ohje">Kuuntele ja kirjoita lause. Ensimmäinen on ohikulkijan vastaus kysymykseesi.</p>
    <div class="sanelu" data-puhu="O Mercado Central? É logo ali, depois da praça."></div>
    <div class="sanelu" data-puhu="Cuidado, Jay! Põe a faca na mesa, por favor."></div>
  </div>
</section>

<!-- Asiakirja (G8): Jayn kortti Purjolle -->
<section class="osio" data-paikka="natal-bh">
  <h2>Jayn kortti Purjolle</h2>
  <p>Jay kirjoitti kortin, kuten Maia käski. Lue kortti ja vastaa kysymyksiin.</p>
  <div class="dokumentti ficha" lang="pt-BR">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Cartão de Natal</span></span><span class="ficha-otsikko"><span class="pt">Para a minha mãe</span></span></div>
    <p><span class="pt">Oi, mãe! Feliz Natal!</span></p>
    <p><span class="pt">Esta panela é de pedra, de Minas.</span></p>
    <p><span class="pt">Ela é maior do que a sua, e é mais bonita.</span></p>
    <p><span class="pt">Usa ela todo dia!</span></p>
    <p><span class="pt">Pode deixar: eu levo ela pra Finlândia.</span></p>
    <p class="ficha-huom"><span class="pt">Tchau, mãe! O seu filho, Jay.</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Vastaa kortin perusteella</h3>
    <p class="ohje">Vastaa portugaliksi lyhyellä lauseella. Tieto löytyy kortista.</p>
    <div class="aukot">
      <p>Onko lahja isompi vai pienempi kuin Purjon oma? <span class="aukko" data-oikea="É maior.|Ele é maior.|Ela é maior.|Maior.|A panela é maior.|O presente é maior.|É maior do que a dela.|É maior que a dela.|Ela é maior do que a dela.|Ela é maior que a dela.|A panela é maior do que a dela.|A panela é maior que a dela.|É maior do que a sua.|É maior do que a da Purjo.|É maior que a sua.|É maior que a da Purjo.|Ela é maior do que a sua.|Ela é maior do que a da Purjo.|Ela é maior que a sua.|Ela é maior que a da Purjo.|A panela é maior do que a sua.|A panela é maior do que a da Purjo.|A panela é maior que a sua.|A panela é maior que a da Purjo.|O presente é maior do que a dela.|O presente é maior do que a sua.|O presente é maior do que a da Purjo.|O presente é maior que a dela.|O presente é maior que a sua.|O presente é maior que a da Purjo.|Maior do que a dela.|Maior que a dela.|É maior do que a panela dela.|É maior que a panela dela."></span></p>
      <p>Kuka vie lahjan Suomeen? <span class="aukko" data-oikea="O Jay leva o presente.|O Jay leva.|O Jay leva pra Finlândia.|O Jay leva para a Finlândia.|O Jay leva o presente pra Finlândia.|O Jay leva o presente para a Finlândia.|O Jay leva a panela.|O Jay leva a panela pra Finlândia.|O Jay leva a panela para a Finlândia.|O Jay leva ele.|O Jay leva ele pra Finlândia.|O Jay leva ele para a Finlândia.|O Jay leva ela.|O Jay leva ela pra Finlândia.|O Jay leva ela para a Finlândia.|Ele leva.|Ele leva pra Finlândia.|Ele leva para a Finlândia.|Ele leva o presente.|Ele leva o presente pra Finlândia.|Ele leva o presente para a Finlândia.|Ele leva a panela.|Ele leva a panela pra Finlândia.|Ele leva a panela para a Finlândia.|Ele leva ele.|Ele leva ele pra Finlândia.|Ele leva ele para a Finlândia.|Ele leva ela.|Ele leva ela pra Finlândia.|Ele leva ela para a Finlândia.|O Jay.|É o Jay.|O Jay vai levar.|O Jay vai levar pra Finlândia.|O Jay vai levar para a Finlândia.|O Jay vai levar o presente.|O Jay vai levar o presente pra Finlândia.|O Jay vai levar o presente para a Finlândia.|O Jay vai levar a panela.|O Jay vai levar a panela pra Finlândia.|O Jay vai levar a panela para a Finlândia.|O Jay vai levar ele.|O Jay vai levar ele pra Finlândia.|O Jay vai levar ele para a Finlândia.|O Jay vai levar ela.|O Jay vai levar ela pra Finlândia.|O Jay vai levar ela para a Finlândia.|Ele vai levar.|Ele vai levar pra Finlândia.|Ele vai levar para a Finlândia.|Ele vai levar o presente.|Ele vai levar o presente pra Finlândia.|Ele vai levar o presente para a Finlândia.|Ele vai levar a panela.|Ele vai levar a panela pra Finlândia.|Ele vai levar a panela para a Finlândia.|Ele vai levar ele.|Ele vai levar ele pra Finlândia.|Ele vai levar ele para a Finlândia.|Ele vai levar ela.|Ele vai levar ela pra Finlândia.|Ele vai levar ela para a Finlândia."></span></p>
    </div>
  </div>
</section>

<!-- Kertauslaatikko 5: joulupöydässä ja vieraana (l15) -->
<section class="osio" data-paikka="natal-bh">
  <h2>Kertauslaatikko 5: joulupöydässä ja vieraana</h2>
  <p>Isäntä sanoo: <span class="pt">Fica à vontade!</span> (ole kuin kotonasi), <span class="pt">Senta aí!</span>, <span class="pt">Vem cá!</span> Vastaa: <span class="pt">Obrigado!</span> Minasissa lause alkaa usein sanalla <span class="pt">uai</span> (jakso 1), kuten esimerkissä alla. Kun ruoka on hyvää: <span class="pt">Que delícia!</span> Kun et jaksa enää: <span class="pt">Tô satisfeito, obrigado.</span> Toivotukseen <span class="pt">Feliz Natal!</span> vastataan <span class="pt">Igualmente!</span> (samoin). <span class="pt">Pode deixar</span> = hoidan sen. Pöydässä: <span class="pt">prato, copo, garfo, faca, colher</span>; keittiössä <span class="pt">geladeira</span>; huoneessa <span class="pt">cama</span> ja <span class="pt">tomada</span>.</p>
  <p class="s" data-h="kertoja" data-fi="No, ole kuin kotonasi! Istu siihen, illallinen on pöydässä.">Uai, fica à vontade! Senta aí, a ceia tá na mesa.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>8. Joulupöydässä ja vieraana</h3>
    <p class="ohje">Kirjoita sana sanapankista. Kaksi sanaa jää yli.</p>
    <div class="aukot" data-pankki="garfo, colher, copo, geladeira">
      <p><span class="pt">O queijo de Minas fica na</span> <span class="aukko" data-oikea="geladeira"></span>.</p>
      <p><span class="pt">Na mesa tem prato e faca. Cadê o</span> <span class="aukko" data-oikea="garfo"></span> <span class="pt">pra comer o arroz?</span></p>
    </div>
    <p class="ohje">Kirjoita, mitä sanot.</p>
    <div class="aukot">
      <p>Isäntä tarjoaa lisää. Kiitä ja sano, että olet kylläinen. (Olet mies.) <span class="aukko" data-oikea="Obrigado, tô satisfeito.|Obrigado, estou satisfeito.|Obrigado, eu tô satisfeito.|Obrigado, eu estou satisfeito.|Tô satisfeito, obrigado.|Estou satisfeito, obrigado.|Eu tô satisfeito, obrigado.|Eu estou satisfeito, obrigado.|Não, obrigado, tô satisfeito.|Não, obrigado, estou satisfeito.|Não, obrigado, eu tô satisfeito.|Não, obrigado, eu estou satisfeito.|Obrigado, mas tô satisfeito.|Obrigado, mas estou satisfeito.|Obrigado, mas eu tô satisfeito.|Obrigado, mas eu estou satisfeito.|Tô satisfeito, valeu.|Estou satisfeito, valeu."></span></p>
      <p>Joku toivottaa sinulle hyvää joulua. Vastaa: samoin. <span class="aukko" data-oikea="Igualmente!|Igualmente, obrigado!|Igualmente, obrigada!|Obrigado, igualmente!|Obrigada, igualmente!|Igualmente! Feliz Natal!|Feliz Natal! Igualmente!|Obrigado, igualmente! Feliz Natal!|Obrigada, igualmente! Feliz Natal!" data-lahes="Pra você também!|Para você também!|Obrigado, pra você também!|Obrigada, pra você também!|Obrigado, para você também!|Obrigada, para você também!|Pra você também, obrigado!|Pra você também, obrigada!|Feliz Natal pra você também!|Feliz Natal para você também!|Você também!|Obrigado, você também!|Obrigada, você também!" data-kohde="igualmente"></span></p>
      <p>Kysy, missä on pistorasia. <span class="aukko" data-oikea="Onde tem tomada?|Onde tem uma tomada?|Onde fica a tomada?|Onde tá a tomada?|Onde está a tomada?|Onde é a tomada?|Cadê a tomada?|Onde tem tomada aqui?|Onde tem uma tomada aqui?|Onde fica uma tomada?|Onde que tem tomada?|Onde que tem uma tomada?|Tem tomada aqui?|Tem uma tomada aqui?|A tomada fica onde?|A tomada tá onde?|A tomada está onde?|A tomada é onde?|Onde que fica a tomada?|Onde que tá a tomada?"></span></p>
    </div>
  </div>
</section>

<section class="osio" data-paikka="mercado-central">
  <h2>Televisio: o anúncio da Mirela</h2>
  <p class="ohje">Illalla televisiossa on tuttu kasvo. Kuuntele mainos ilman tekstitystä ja tee sitten loppukoe.</p>
  <div class="tv" data-h="mirela" data-kanava="TV Minas · Intervalo comercial" data-nauha="Restaurante da Mirela · perto do Mercado Central · Feijão tropeiro R$ 25 · Pão de queijo R$ 2 · Chope R$ 5">
    <div data-kortti="Feijão tropeiro" data-saa="🍲" data-lampo="R$ 25"></div>
    <div data-kortti="Pão de queijo" data-saa="🧀" data-lampo="R$ 2"></div>
    <div data-kortti="Chope" data-saa="🍺" data-lampo="R$ 5"></div>
    <p data-fi="Onko nälkä? Tule Mirelan ravintolaan!">Está com fome? Venha ao Restaurante da Mirela!</p>
    <p data-kortti="Feijão tropeiro" data-fi="Täällä syödään Belo Horizonten paras feijão tropeiro!">Aqui se come o melhor feijão tropeiro de Belo Horizonte!</p>
    <p data-kortti="Pão de queijo" data-fi="Meidän juustoleipämme on herkullisempaa kuin isoäitisi!">O nosso pão de queijo é mais gostoso do que o da sua avó!</p>
    <p data-kortti="Pão de queijo" data-fi="Ja se on halvempaa kuin ostoskeskuksessa: vain kaksi realia!">E é mais barato do que no shopping: só dois reais!</p>
    <p data-kortti="Chope" data-fi="Keskiviikkona tuoppi maksaa vain viisi realia.">Na quarta-feira, o chope custa só cinco reais.</p>
    <p data-fi="Tuo perhe! Tuo ystävät! Mirelan ravintola, Mercado Centralin lähellä.">Traga a família! Traga os amigos! Restaurante da Mirela, perto do Mercado Central.</p>
  </div>
</section>

<section class="osio" data-paikka="mercado-central">
  <h2>Loppukoe</h2>
  <p class="ohje">Viimeinen koe sekoittaa jaksot 11–15. Kirjoita kokonaiset lauseet.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>9. Käännä portugaliksi</h3>
    <div class="kaanna" data-oikea="O feijão tropeiro é mais caro do que o pão de queijo, mas é o melhor de BH.|O feijão tropeiro é mais caro do que o pão de queijo, mas é o melhor de Belo Horizonte.|O feijão tropeiro é mais caro do que o pão de queijo, mas ele é o melhor de BH.|O feijão tropeiro é mais caro do que o pão de queijo, mas ele é o melhor de Belo Horizonte.|O feijão tropeiro é mais caro do que o pão de queijo, mas é o melhor feijão tropeiro de BH.|O feijão tropeiro é mais caro do que o pão de queijo, mas é o melhor feijão tropeiro de Belo Horizonte.|O feijão tropeiro é mais caro do que pão de queijo, mas é o melhor de BH.|O feijão tropeiro é mais caro do que pão de queijo, mas é o melhor de Belo Horizonte.|O feijão tropeiro é mais caro do que pão de queijo, mas ele é o melhor de BH.|O feijão tropeiro é mais caro do que pão de queijo, mas ele é o melhor de Belo Horizonte.|O feijão tropeiro é mais caro do que pão de queijo, mas é o melhor feijão tropeiro de BH.|O feijão tropeiro é mais caro do que pão de queijo, mas é o melhor feijão tropeiro de Belo Horizonte.|O feijão tropeiro é mais caro que o pão de queijo, mas é o melhor de BH.|O feijão tropeiro é mais caro que o pão de queijo, mas é o melhor de Belo Horizonte.|O feijão tropeiro é mais caro que o pão de queijo, mas ele é o melhor de BH.|O feijão tropeiro é mais caro que o pão de queijo, mas ele é o melhor de Belo Horizonte.|O feijão tropeiro é mais caro que o pão de queijo, mas é o melhor feijão tropeiro de BH.|O feijão tropeiro é mais caro que o pão de queijo, mas é o melhor feijão tropeiro de Belo Horizonte.|O feijão tropeiro é mais caro que pão de queijo, mas é o melhor de BH.|O feijão tropeiro é mais caro que pão de queijo, mas é o melhor de Belo Horizonte.|O feijão tropeiro é mais caro que pão de queijo, mas ele é o melhor de BH.|O feijão tropeiro é mais caro que pão de queijo, mas ele é o melhor de Belo Horizonte.|O feijão tropeiro é mais caro que pão de queijo, mas é o melhor feijão tropeiro de BH.|O feijão tropeiro é mais caro que pão de queijo, mas é o melhor feijão tropeiro de Belo Horizonte.|Feijão tropeiro é mais caro do que o pão de queijo, mas é o melhor de BH.|Feijão tropeiro é mais caro do que o pão de queijo, mas é o melhor de Belo Horizonte.|Feijão tropeiro é mais caro do que o pão de queijo, mas ele é o melhor de BH.|Feijão tropeiro é mais caro do que o pão de queijo, mas ele é o melhor de Belo Horizonte.|Feijão tropeiro é mais caro do que o pão de queijo, mas é o melhor feijão tropeiro de BH.|Feijão tropeiro é mais caro do que o pão de queijo, mas é o melhor feijão tropeiro de Belo Horizonte.|Feijão tropeiro é mais caro do que pão de queijo, mas é o melhor de BH.|Feijão tropeiro é mais caro do que pão de queijo, mas é o melhor de Belo Horizonte.|Feijão tropeiro é mais caro do que pão de queijo, mas ele é o melhor de BH.|Feijão tropeiro é mais caro do que pão de queijo, mas ele é o melhor de Belo Horizonte.|Feijão tropeiro é mais caro do que pão de queijo, mas é o melhor feijão tropeiro de BH.|Feijão tropeiro é mais caro do que pão de queijo, mas é o melhor feijão tropeiro de Belo Horizonte.|Feijão tropeiro é mais caro que o pão de queijo, mas é o melhor de BH.|Feijão tropeiro é mais caro que o pão de queijo, mas é o melhor de Belo Horizonte.|Feijão tropeiro é mais caro que o pão de queijo, mas ele é o melhor de BH.|Feijão tropeiro é mais caro que o pão de queijo, mas ele é o melhor de Belo Horizonte.|Feijão tropeiro é mais caro que o pão de queijo, mas é o melhor feijão tropeiro de BH.|Feijão tropeiro é mais caro que o pão de queijo, mas é o melhor feijão tropeiro de Belo Horizonte.|Feijão tropeiro é mais caro que pão de queijo, mas é o melhor de BH.|Feijão tropeiro é mais caro que pão de queijo, mas é o melhor de Belo Horizonte.|Feijão tropeiro é mais caro que pão de queijo, mas ele é o melhor de BH.|Feijão tropeiro é mais caro que pão de queijo, mas ele é o melhor de Belo Horizonte.|Feijão tropeiro é mais caro que pão de queijo, mas é o melhor feijão tropeiro de BH.|Feijão tropeiro é mais caro que pão de queijo, mas é o melhor feijão tropeiro de Belo Horizonte."><p class="fi">Mirelan mainoksesta: feijão tropeiro on kalliimpaa kuin juustopulla, mutta se on Belo Horizonten parasta.</p><p class="s" data-fi="Feijão tropeiro on kalliimpaa kuin juustopulla, mutta se on Belo Horizonten parasta.">O feijão tropeiro é mais caro do que o pão de queijo, mas é o melhor de BH.</p></div>
    <div class="kaanna" data-oikea="No Mercado Central se vende queijo, café e carne.|No Mercado Central se vendem queijo, café e carne.|No Mercado Central vende-se queijo, café e carne.|No Mercado Central vendem-se queijo, café e carne.|Se vende queijo, café e carne no Mercado Central.|Se vendem queijo, café e carne no Mercado Central.|Vende-se queijo, café e carne no Mercado Central.|Vendem-se queijo, café e carne no Mercado Central."><p class="fi">Mercado Centralissa myydään juustoa, kahvia ja lihaa. (Käytä <span class="pt">se</span>-passiivia.)</p><p class="s" data-fi="Mercado Centralissa myydään juustoa, kahvia ja lihaa.">No Mercado Central se vende queijo, café e carne.</p></div>
  </div>

  <div class="tehtava" data-tyyppi="kuuntelu" data-ei-sivulle>
    <h3>10. Kuuntele ja kirjoita</h3>
    <p class="ohje">Kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="Amanhã eu me levanto cedo, porque o ônibus sai às seis."></div>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>11. Pyydä</h3>
    <div class="aukot">
      <p>Pyydä Jayta: tule tänne ja laita olut jääkaappiin! <span class="aukko" data-oikea="Vem cá e põe a cerveja na geladeira!|Vem cá e ponha a cerveja na geladeira!|Vem cá, põe a cerveja na geladeira!|Vem cá, ponha a cerveja na geladeira!|Venha cá e põe a cerveja na geladeira!|Venha cá e ponha a cerveja na geladeira!|Venha cá, põe a cerveja na geladeira!|Venha cá, ponha a cerveja na geladeira!" data-lahes="Vem aqui e põe a cerveja na geladeira!|Vem aqui e ponha a cerveja na geladeira!|Vem aqui, põe a cerveja na geladeira!|Vem aqui, ponha a cerveja na geladeira!|Venha aqui e põe a cerveja na geladeira!|Venha aqui e ponha a cerveja na geladeira!|Venha aqui, põe a cerveja na geladeira!|Venha aqui, ponha a cerveja na geladeira!" data-kohde="cá"></span></p>
    </div>
  </div>
</section>

<section class="osio" data-paikka="natal-bh">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>12. Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen. Avaa malli vasta sen jälkeen.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">A que horas você se levanta?</span></summary>
      <p class="s" data-h="jay" data-fi="Kymmeneltä! Minä tykkään nukkua.">Às dez! Eu gosto de dormir.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Que cor você prefere?</span></summary>
      <p class="s" data-h="jay" data-fi="Minä pidän eniten sinisestä.">Eu prefiro azul.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">O que tem na ceia de Natal?</span></summary>
      <p class="s" data-h="jay" data-fi="Riisiä, farofaa ja kanaa.">Tem arroz, farofa e frango.</p>
    </details>
  </div>
</section>

<section class="osio" data-ei-sivulle>
  <h2>Harjoitukset</h2>

  <div class="kotitehtava" data-id="k03">
    <h3>Kotitehtävä</h3>
    <p>Kirjoita mainos omalle kahvilalle tai kaupalle. Kentissä on malli; se tallentuu tähän selaimeen. Kirjoita sitten Jayn nimissä viesti Purjolle (4 lausetta): käytä vertailua, refleksiiviverbiä ja käskyä. Sano viesti lopuksi ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="k03-mainos" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">O meu anúncio</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Nome</span> <input name="nimi" placeholder="Café do Jay"></label>
        <label><span class="pt">Aqui se…</span> <input name="passiivi" placeholder="Aqui se vende o melhor café de Helsinque!"></label>
        <label><span class="pt">Mais… do que…</span> <input name="vertailu" placeholder="O nosso café é mais barato do que o do mercado."></label>
        <label><span class="pt">Vem! / Traz!</span> <input name="kasky" placeholder="Vem hoje! Traz os amigos!"></label>
        <label><span class="pt">Onde fica?</span> <input name="paikka" placeholder="Fica perto do centro."></label>
      </div>
    </div>
    <details class="malli"><summary>Malli: viesti Purjolle</summary>
      <p class="s" data-h="jay" data-fi="Hei, äiti! Hyvää joulua!">Oi, mãe! Feliz Natal!</p>
      <p class="s" data-h="jay" data-fi="Täällä on kuuma, ja Maian perhe nousee aikaisin.">Aqui faz calor, e a família da Maia se levanta cedo.</p>
      <p class="s" data-h="jay" data-fi="Minasin juusto on parempaa kuin Suomen juusto!">O queijo de Minas é melhor do que o queijo da Finlândia!</p>
      <p class="s" data-h="jay" data-fi="Hei hei, äiti! Varo pakkasta!">Tchau, mãe! Tenha cuidado com o frio!</p>
    </details>
  </div>

  <div class="tehtava" data-tyyppi="keskustelu">
    <h3>Itsearvio</h3>
    <p class="ohje">Merkitse jokaisesta kohdasta, kuinka hyvin osaat. Arvio tallentuu tähän selaimeen. Kertaa ne jaksot, joissa vastasit ”En vielä” tai ”Vähän”.</p>
    <ul class="itsearvio" data-id="k03">
      <li>Jakso 11: osaan vertailla (<span class="pt">melhor, pior, maior, menor</span>), sanoa <span class="pt">se vende</span> ja maksaa kassalla.</li>
      <li>Jakso 12: osaan vaatteet ja värit sekä <span class="pt">me, te, ele, ela</span>.</li>
      <li>Jakso 13: osaan kertoa päivästäni refleksiiviverbeillä, kertoa kuinka usein ja puhua jalkapallosta.</li>
      <li>Jakso 14: osaan kysyä tietä ja neuvoa sitä säännöllisellä käskyllä.</li>
      <li>Jakso 15: osaan epäsäännölliset käskyt ja kohteliaat vastaukset kotona ja juhlassa.</li>
    </ul>
  </div>
</section>
`
});
