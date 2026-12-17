/* Kertaus 6–10: Kuusamosta Confinsiin. Oma materiaali, ei kirjan tekstiä.
   Ääntämisohjeet (aa = suomalaisin kirjaimin, ipa = kansainvälinen) noudattavat Belo Horizonten ääntämystä.
   Merkinnöissä {sana} on linkki toiseen sanaston sanaan.
   Uudistus 14.12.2026 (docs/UUDISTUS_TREMBAO_TUNNIT.md, k02, ja sen sitova ”Tottakain arvio k02”): 0 uutta sanaa
   (sanasto: []); kaikki vastaukset ovat l00–l10:n jäädytettyjä sanoja. Säilyvät XTTS-repliikit ennallaan: kertojan
   tiivistelmä 6, Andersonin videopuhelu 10 ja dialogi ”Em Confins” 22, nyt yhtenä kohtauksena, T1 molempien jälkeen.
   Kortit B1–B5 (O-teksti, uusi esimerkki, tehtävät), Confinsin bussikyltti (G8) ja loppukoe (ei pelielementtejä, G12).
   Ei Treino-sivua.
   Tottakain toteutusarvio (16.12.): 4.5 uusi lause ”Cadê a minha passagem?” (l10:n esimerkin kopion tilalle; uusi kertojan
   repliikki); 2.4 tuottaa dizer-muodon (ohje antaa vain perusmuodon; como fala / como é lähes-vastauksina); puhelun kello
   19:05 (kohtaus alkaa ”sete da noite”); ohje: yhteys pätkii puhelussa; 2.3 ”tenho sede” lähes-vastauksena; kotitehtävän
   malli ”Oi, dona Marta!” (uusi Jayn repliikki); 4.6, 6.2, loppukokeen 1 ja 4 lisämuunnelmat. */
Kurssi.lisaa({
  id: 'k02',
  lyhyt: 'K2',
  jakso: 'Kertaus 6–10',
  otsikko: 'Kertaus 6–10: ser vai estar, epäsäännölliset verbit',
  lahde: 'Kertaus: jaksot 6–10 · ser/estar, fazer/ler/ouvir/saber, preferir/ver/pedir, poder/dizer/dar, vir/trazer/pôr, monikko, kysymyssanat, kellonajat',
  hahmot: {
    kertoja: { nimi: 'Kertoja', tyyppi: 'kertoja' },
    maia: { nimi: 'Maia', tyyppi: 'nainen', vaihto: 0, kuvaus: 'brasilialainen geologi, tulee kotiin' },
    jay: { nimi: 'Jay', tyyppi: 'mies', vaihto: 0, kuvaus: 'suomalainen geologi, ensimmäistä kertaa Brasiliassa' },
    marta: { nimi: 'Marta', tyyppi: 'nainen', vaihto: 1, kuvaus: 'Maian äiti, eläkkeellä oleva sosiaalityöntekijä' },
    walker: { nimi: 'Walker', tyyppi: 'mies', vaihto: 1, kuvaus: 'Maian isä, eläkkeellä oleva professori' },
    anderson: { nimi: 'Anderson', tyyppi: 'mies', vaihto: 2, kuvaus: 'Maian veli, jakaa postia ja rakastaa Leijonakuningasta' }
  },

  aiheet: ['tervehdys', 'ihmiset', 'aika', 'liike'],
  uudistettu: true,

  /* Kertaus ei opeta uusia sanoja (G1). */
  sanasto: [],

  sanat: {
    'hace': { kieli: 'es', fi: 'tekee; (säästä) on (espanjaa!)', aa: 'A-se', ipa: '[ˈaθe]', sl: 'espanjan sana', huom: 'portugaliksi {faz}: ”faz frio”' },
    'frío': { kieli: 'es', fi: 'kylmä (espanjaa!)', aa: 'FRI-o', ipa: '[ˈfɾio]', sl: 'espanjan sana', huom: 'portugaliksi {frio}' },
    'mucho': { kieli: 'es', fi: 'paljon (espanjaa!)', aa: 'MU-tso', ipa: '[ˈmutʃo]', sl: 'espanjan sana', huom: 'portugaliksi {muito}' },
    'chegam': { fi: 'saapuvat; saavutte', aa: 'SHE-gãu', ipa: '[ˈʃeɡɐ̃w]', sl: 'verbi {chegar}', huom: '”vocês chegam” = te saavutte' },
  // <SANAT>
    'saudade': { fi: 'ikävä, kaipuu (kuinka ikävä onkaan!)', aa: 'sau-DA-di', ipa: '[sawˈdadʒi]', sl: 'substantiivi, feminiini', huom: 'tunnettu portugalin sana, ei suoraa suomennosta' },
    'saída': { fi: 'uloskäynti, lähtö', aa: 'sa-I-da', ipa: '[saˈidɐ]', sl: 'substantiivi, feminiini' },
    'trabalham': { fi: '(he) työskentelevät', aa: 'tra-BA-ljãu', ipa: '[tɾaˈbaʎɐ̃w]', sl: 'verbi {trabalhar}' },
    'esperam': { fi: '(he) odottavat', aa: 'es-PE-rãu', ipa: '[esˈpɛɾɐ̃w]', sl: 'verbi {esperar}' },
    'filha': { fi: 'tytär', aa: 'FI-lja', ipa: '[ˈfiʎɐ]', sl: 'substantiivi, feminiini', huom: 'poika {filho}' },
    'cansados': { fi: 'väsyneet', aa: 'kã-SA-dus', ipa: '[kɐ̃ˈsadus]', sl: 'adjektiivi, monikko', huom: 'yksikkö {cansado}' },
    'queijo': { fi: 'juusto', aa: 'KEI-zhu', ipa: '[ˈkejʒu]', sl: 'substantiivi, maskuliini' },
    'pão de queijo': { fi: 'juustoleipä (minas geraisilainen herkku)', aa: 'PÃU di KEI-zhu', ipa: '[ˈpɐ̃w dʒi ˈkejʒu]', sl: 'ruoka', huom: 'pieni, pehmeä juustolla tehty leipä' },
    'cartas': { fi: 'kirjeet', aa: 'KAH-tas', ipa: '[ˈkahtɐs]', sl: 'substantiivi, feminiini monikko', huom: 'yksikkö carta' },
    'rei': { fi: 'kuningas', aa: 'HEI', ipa: '[hej]', sl: 'substantiivi, maskuliini' },
    'leão': { fi: 'leijona', aa: 'le-ÃU', ipa: '[leˈɐ̃w]', sl: 'substantiivi, maskuliini' },
    'o rei leão': { fi: 'Leijonakuningas (elokuva)', aa: 'u HEI le-ÃU', ipa: '[u hej leˈɐ̃w]', sl: 'elokuvan nimi', huom: 'kirjaimellisesti ”kuningas leijona”' },
    'elas': { fi: 'he (naiset)', aa: 'E-las', ipa: '[ˈɛlɐs]', sl: 'persoonapronomini', huom: 'mies {eles}' },
    'custam': { fi: '(he) maksavat', aa: 'KUS-tãu', ipa: '[ˈkustɐ̃w]', sl: 'verbi {custar}' },
    'gostar': { fi: 'pitää jostakin', aa: 'gos-TAH', ipa: '[ɡosˈtah]', sl: 'verbi, perusmuoto', huom: 'gostar de + substantiivi; ANSA! Älä sano ”me gosta”' },
    'gostar de': { fi: 'pitää jostakin', aa: 'gos-TAH di', ipa: '[ɡosˈtah dʒi]', sl: 'ilmaus', huom: 'eu gosto do Brasil = pidän Brasiliasta; ei ”me gosta”' }
  // </SANAT>
  },

  html: `
<ul class="tavoitteet">
  <li>Kertaat jaksot 6–10 uusissa lauseissa: <span class="pt">ser</span> vai <span class="pt">estar</span>, olotilat, gerundi ja epäsäännölliset minä-muodot.</li>
  <li>Osoitat paikkoja ja kerrot asunnosta, säästä ja kellonajoista.</li>
  <li>Luet Confinsin bussikyltin ja kysyt lipun hintaa.</li>
  <li>Kirjoitat kaikki vastaukset itse. Lopussa on loppukoe.</li>
</ul>
<p data-paikka="confins">Confins, 20. joulukuuta, ilta. Jay on ensimmäistä kertaa Brasiliassa. Tämä kertaus kokoaa jaksot 6–10.</p>

<section class="osio" data-paikka="helsinki-vantaa">
  <h2>Tarina tähän asti</h2>
  <p class="ohje">Kertoja kertoo jaksot 6–10 lyhyesti portugaliksi. Kuuntele ensin ilman suomennoksia ja avaa ne sitten.</p>
  <div class="kpl" data-nimi="Kuuntele tiivistelmä">
    <p class="s" data-paikka="kuusamo" data-h="kertoja" data-fi="Kuusamossa Jay ja Maia työskentelevät kivien kanssa. Illalla sauna on nautinnollinen.">Em Kuusamo, Jay e Maia trabalham com pedras. À noite, a sauna é gostosa.</p>
    <p class="s" data-paikka="otaniemi-aalto" data-h="kertoja" data-fi="RRC:llä Maia piirtää ja Jay unelmoi sohvasta. Hän tarvitsee tuhat euroa kuukaudessa.">No RRC, a Maia desenha e o Jay sonha com o sofá. Ele precisa de mil euros por mês.</p>
    <p class="s" data-paikka="helsingin-kaupunginosat" data-h="kertoja" data-fi="Purjo etsii asuntoa. Hän pitää parempana paikkaa, joka on lähellä kaikkea.">A Purjo procura um apartamento. Ela prefere um lugar perto de tudo.</p>
    <p class="s" data-paikka="helsinki-lumi" data-h="kertoja" data-fi="Marraskuussa Jay pakkaa matkalaukkua. Joulukuussa Brasiliassa on kesä.">Em novembro, Jay prepara a mala. Em dezembro, no Brasil, é verão.</p>
    <p class="s" data-paikka="helsinki-vantaa" data-h="kertoja" data-fi="Kouvonen ajaa Jayn ja Maian lentokentälle. Hän ajaa hyvin nopeasti.">O Kouvonen leva Jay e Maia ao aeroporto. Ele dirige muito rápido.</p>
    <p class="s" data-paikka="confins" data-h="kertoja" data-fi="Kone saapuu Confinsiin illalla kello seitsemän.">O avião chega a Confins às sete da noite.</p>
  </div>
</section>

<!-- Osa A: videopuhelu ja ”Em Confins” yhtenä kohtauksena → T1 (Tottakain arvio k02) -->
<section class="osio" data-paikka="confins">
  <h2>Confinsissa: puhelu ja saapuminen</h2>
  <p class="ohje">Jay ja Maia odottavat matkalaukkuja Confinsissa. Ensin Anderson soittaa kotoa, sitten Maian vanhemmat tulevat uloskäynnille. Kuuntele ensin ilman suomennoksia. Jay tekee kaksi espanjan vaikuttamaa virhettä; puhelussa yhteys pätkii, kun hän puhuu espanjaa. Löydätkö virheet?</p>
  <div class="videopuhelu" data-dialogi="k02-puhelu" data-soittaja="Anderson" data-heidan="anderson" data-meidan="jay,maia"
       data-heidan-tausta="bh-bairro" data-meidan-tausta="confins"
       data-heidan-aika="Belo Horizonte · 19:05" data-meidan-aika="Confins · 19:05"></div>
  <div class="kpl" id="k02-puhelu" data-nimi="Kuuntele puhelu">
    <p class="s" data-h="anderson" data-fi="Hei Maia! Hei Jay! Missä te olette?">Oi, Maia! Oi, Jay! Vocês estão onde?</p>
    <p class="s" data-h="maia" data-fi="Hei Anderson! Olemme Confinsissa. Täällä on kuuma!">Oi, Anderson! A gente está em Confins. Faz calor aqui!</p>
    <p class="s" data-h="anderson" data-fi="Minä olen kotona. Katson Leijonakuningasta!">Eu estou em casa. Estou vendo O Rei Leão!</p>
    <p class="s" data-h="jay" data-fi="Hei Anderson! Hauska tutustua! Minä olen Jay.">Oi, Anderson! Muito prazer! Eu sou o Jay.</p>
    <p class="s" data-h="anderson" data-fi="Jay! Oletko suomalainen? Onko Suomessa kylmä?">Jay! Você é finlandês? Na Finlândia faz frio?</p>
    <p class="s" data-h="jay" data-hairio="hace → faz" data-fi="On tosi kylmä! (väärin: espanjaa)">¡Hace mucho frío!</p>
    <p class="s" data-h="maia" data-fi="Faz frio, Jay! Ei hace. Helsingissä on nyt lunta.">Faz frio, Jay! Não hace. Em Helsinque agora tem neve.</p>
    <p class="s" data-h="anderson" data-fi="Lunta! Mihin aikaan te tulette kotiin?">Neve! Que horas vocês chegam em casa?</p>
    <p class="s" data-h="maia" data-fi="Yhdeksältä. Voitko panna kolme lautasta lisää pöytään?">Às nove. Você pode pôr mais três pratos na mesa?</p>
    <p class="s" data-h="anderson" data-fi="Voin! Minä panen lautaset. Hei hei!">Posso! Eu ponho os pratos. Tchau, tchau!</p>
  </div>

  <h3>Uloskäynnillä: Em Confins</h3>
  <div class="kpl" data-nimi="Kuuntele dialogi">
    <p class="s" data-h="kertoja" data-fi="Confins, seitsemän illalla. On kuuma.">Confins, sete da noite. Faz calor.</p>
    <p class="s" data-h="kertoja" data-fi="Lentokentän uloskäynnillä Maian vanhemmat odottavat.">Na saída do aeroporto, os pais da Maia esperam.</p>
    <p class="s" data-h="maia" data-fi="Äiti! Isä! Kuinka ikävä minulla on ollut!">Mãe! Pai! Que saudade!</p>
    <p class="s" data-h="marta" data-fi="Maia! Tyttäreni! Olet tänään todella kaunis.">Maia! Minha filha! Você está muito bonita.</p>
    <p class="s" data-h="maia" data-fi="Tämä on Jay. Jay, tämä on äitini Marta ja tämä on isäni Walker.">Este é o Jay. Jay, esta é a minha mãe, Marta, e este é o meu pai, Walker.</p>
    <p class="s" data-h="jay" data-fi="Hauska tutustua! Minulle ”me gosta” Brasilia kovasti! (väärin espanjaksi)">Muito prazer! Me gosta muito o Brasil!</p>
    <p class="s" data-h="maia" data-fi="Jay, portugaliksi sanotaan ”minä pidän jostakin”: eu gosto de.">Jay, em português a gente diz: “eu gosto de”.</p>
    <p class="s" data-h="jay" data-fi="Minä pidän Brasiliasta! Puhun vähän portugalia.">Eu gosto do Brasil! Eu falo um pouco de português.</p>
    <p class="s" data-h="walker" data-fi="Mistä sinä olet kotoisin, Jay?">Você é de onde, Jay?</p>
    <p class="s" data-h="jay" data-fi="Olen suomalainen, Helsingistä. Olen geologi.">Eu sou finlandês, de Helsinque. Eu sou geólogo.</p>
    <p class="s" data-h="marta" data-fi="Geologi, kuten Maia! Oletteko väsyneitä?">Geólogo, como a Maia! Vocês estão cansados?</p>
    <p class="s" data-h="jay" data-fi="Olen väsynyt mutta onnellinen. Täällä kello on seitsemän illalla, mutta Suomessa on keskiyö!">Estou cansado, mas estou feliz. Aqui são sete da noite, mas na Finlândia é meia-noite!</p>
    <p class="s" data-h="marta" data-fi="Voit panna laukut autoon. Tuo valkoinen auto tuolla on Walkerin.">Você pode pôr as malas no carro. Aquele carro branco lá é do Walker.</p>
    <p class="s" data-h="jay" data-fi="Minä panen laukut autoon.">Eu ponho as malas no carro.</p>
    <p class="s" data-h="marta" data-fi="Tässä, Jay. Tuon sinulle juustoleipää.">Aqui, Jay. Eu trago pão de queijo para você.</p>
    <p class="s" data-h="jay" data-fi="Kiitos kaikesta! Kuinka herkullista!">Obrigado por tudo! Que gostoso!</p>
    <p class="s" data-h="walker" data-fi="Kotona Anderson odottaa. Hän katsoo Leijonakuningasta joka päivä.">Em casa, o Anderson espera. Ele vê o Rei Leão todos os dias.</p>
    <p class="s" data-h="jay" data-fi="Kuka Anderson on?">Quem é o Anderson?</p>
    <p class="s" data-h="maia" data-fi="Veljeni. Hän on hyvin sympaattinen ja vie kirjeet kaupunginosan taloihin.">O meu irmão. Ele é muito simpático e leva as cartas para as casas do bairro.</p>
    <p class="s" data-h="jay" data-fi="Kiva! Milloin me olemme kotona?">Que legal! Quando a gente chega em casa?</p>
    <p class="s" data-h="walker" data-fi="Tunnin kuluttua. Talossa on kolme makuuhuonetta ja iso olohuone.">Em uma hora. A casa tem três quartos e uma sala grande.</p>
    <p class="s" data-paikka="belo-horizonte-panoraama" data-h="kertoja" data-fi="Auto kulkee lämpimän yön läpi. Jay katsoo ikkunasta ja näkee Belo Horizonten.">O carro vai pela noite quente. Jay olha pela janela e vê Belo Horizonte.</p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>1. Mitä puhelussa sanottiin?</h3>
    <p class="ohje">Kirjoita puuttuva sana muistista. Jos et muista, kuuntele puhelu uudelleen. Verbin perusmuoto on sulkeissa; kellonaika sanoin.</p>
    <div class="aukot">
      <p><span class="pt">O Anderson tá em casa. Ele tá</span> <span class="aukko" data-oikea="vendo"></span> <span class="pt">O Rei Leão.</span> (<span class="pt">ver</span>)</p>
      <p><span class="pt">Na Finlândia, em dezembro, faz frio e tem</span> <span class="aukko" data-oikea="neve"></span>.</p>
      <p><span class="pt">A Maia e o Jay chegam em casa às</span> <span class="aukko" data-oikea="nove|nove da noite"></span>.</p>
    </div>
  </div>
</section>

<!-- B1 Kortti 1: ser vai estar, olotilat, kieliapu (l06, l09, l10) → tehtävä 2 -->
<section class="osio" data-paikka="confins">
  <h2>Kortti 1: ser vai estar, ja miltä tuntuu?</h2>
  <p><span class="pt">Ser</span> kertoo, mitä joku on aina: kansalaisuus, ammatti, ominaisuus (<span class="pt">O Jay é finlandês.</span>). <span class="pt">Estar</span> kertoo, missä joku on tai miltä nyt tuntuu (<span class="pt">Hoje ele está no Brasil.</span>). Olotila sanotaan <span class="pt">estar com</span>: <span class="pt">tô com fome</span>, <span class="pt">sede</span>, <span class="pt">frio</span>, <span class="pt">calor</span>. Adjektiivi taipuu: <span class="pt">cansado</span>, <span class="pt">cansada</span>, <span class="pt">cansados</span>. Kun sana puuttuu, kysy <span class="pt">Como se diz…?</span> tai <span class="pt">O que significa…?</span> Espanjan ansa: <span class="pt">esquisito</span> on outo; herkullinen on <span class="pt">gostoso</span>. Minasissa ihmetellään <span class="pt">Nó!</span> (= <span class="pt">Nossa!</span>).</p>
  <ul class="esim">
    <li class="s" data-fi="Voi että, joulukuussa BH:ssa meillä on kuuma ja jano.">Nó, em dezembro, em BH, a gente tá com calor e com sede.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>2. Ser, estar ja estar com</h3>
    <p class="ohje">Kirjoita puuttuva sana. Sulkeissa on perusmuoto tai vihje.</p>
    <div class="aukot">
      <p><span class="pt">O Jay</span> <span class="aukko" data-oikea="é"></span> <span class="pt">finlandês, mas hoje ele</span> <span class="aukko" data-oikea="está|tá"></span> <span class="pt">no Brasil.</span> (<span class="pt">ser</span>; <span class="pt">estar</span>)</p>
      <p><span class="pt">Faz trinta graus. Eu tô com</span> <span class="aukko" data-oikea="calor"></span>. (kuuma olo)</p>
    </div>
    <p class="ohje">Kirjoita koko lause portugaliksi ja paina Tarkista. Malli näyttää yhden oikean vastauksen.</p>
    <div class="kaanna" data-oikea="A comida tá gostosa, mas eu tô com sede.|A comida tá gostosa, mas tô com sede.|A comida tá gostosa, mas eu estou com sede.|A comida tá gostosa, mas estou com sede.|A comida está gostosa, mas eu tô com sede.|A comida está gostosa, mas tô com sede.|A comida está gostosa, mas eu estou com sede.|A comida está gostosa, mas estou com sede.|A comida é gostosa, mas eu tô com sede.|A comida é gostosa, mas tô com sede.|A comida é gostosa, mas eu estou com sede.|A comida é gostosa, mas estou com sede." data-lahes="A comida tá gostosa, mas eu tenho sede.|A comida tá gostosa, mas tenho sede.|A comida está gostosa, mas eu tenho sede.|A comida está gostosa, mas tenho sede.|A comida é gostosa, mas eu tenho sede.|A comida é gostosa, mas tenho sede." data-kohde="estar com sede (tô com sede)"><p class="fi">Ruoka on herkullista, mutta minulla on jano.</p><p class="s" data-fi="Ruoka on herkullista, mutta minulla on jano.">A comida tá gostosa, mas eu tô com sede.</p></div>
    <div class="kaanna" data-oikea="Como se diz chave em inglês?|Como é que se diz chave em inglês?|Chave, como se diz em inglês?|Como se diz avain em inglês?|Como que se diz chave em inglês?|Chave, como é que se diz em inglês?" data-lahes="Como é chave em inglês?|Como fala chave em inglês?|Como se fala chave em inglês?|Como é que se fala chave em inglês?|Como que fala chave em inglês?|Chave, como se fala em inglês?|Chave, como fala em inglês?|O que é chave em inglês?" data-kohde="como se diz (dizer)"><p class="fi">Haluat sanoa sanan <span class="pt">chave</span> (avain) englanniksi. Kysy Maialta portugaliksi, miten se sanotaan englanniksi. Käytä verbiä <span class="pt">dizer</span> (sanoa).</p><p class="s" data-fi="Miten chave sanotaan englanniksi?">Como se diz chave em inglês?</p></div>
  </div>
</section>

<!-- B2 Kortti 2: gerundi ja minä-muodot (l07, l08, l09) → tehtävä 3 -->
<section class="osio" data-paikka="confins">
  <h2>Kortti 2: mitä teet juuri nyt?</h2>
  <p>Mitä tapahtuu juuri nyt: <span class="pt">estar</span> + gerundi: <span class="pt">tô lendo</span>, <span class="pt">tá chovendo</span>, <span class="pt">tá vendo</span>. Gerundi tehdään perusmuodosta: -ar → -ando, -er → -endo, -ir → -indo. Epäsäännölliset minä-muodot: <span class="pt">faço</span> (<span class="pt">fazer</span>), <span class="pt">leio</span> (<span class="pt">ler</span>), <span class="pt">ouço</span> (<span class="pt">ouvir</span>), <span class="pt">sei</span> (<span class="pt">saber</span>), <span class="pt">vejo</span> (<span class="pt">ver</span>), <span class="pt">peço</span> (<span class="pt">pedir</span>), <span class="pt">prefiro</span> (<span class="pt">preferir</span>). Ammattia kysytään <span class="pt">O que você faz?</span></p>
  <ul class="esim">
    <li class="s" data-fi="Kotona Anderson katsoo Leijonakuningasta.">Em casa, o Anderson tá vendo O Rei Leão.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>3. Gerundi ja minä-muodot</h3>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">Nossa, tá</span> <span class="aukko" data-oikea="chovendo"></span><span class="pt">! Cadê o meu guarda-chuva?</span> (<span class="pt">chover</span>)</p>
      <p><span class="pt">Eu não</span> <span class="aukko" data-oikea="sei"></span> <span class="pt">onde fica o centro.</span> (<span class="pt">saber</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="prefiro"></span> <span class="pt">o quarto grande, perto da cozinha.</span> (<span class="pt">preferir</span>)</p>
      <p><span class="pt">Eu</span> <span class="aukko" data-oikea="leio"></span> <span class="pt">um pouco de português, mas não falo bem.</span> (<span class="pt">ler</span>)</p>
      <p><span class="pt">Desculpa, eu não</span> <span class="aukko" data-oikea="ouço"></span> <span class="pt">bem. Pode repetir?</span> (<span class="pt">ouvir</span>)</p>
    </div>
    <p class="ohje">Käännä portugaliksi. Kirjoita kysymys ja vastaus samalle riville.</p>
    <div class="kaanna" data-oikea="O que você faz? – Eu sou professor e também estudo português.|O que você faz? – Eu sou professor e eu também estudo português.|O que você faz? – Eu sou professor. Eu também estudo português.|O que você faz? – Eu sou professor e eu estudo português também.|O que você faz? – Eu sou professora e eu também estudo português.|O que você faz? – Eu sou professora. Eu também estudo português.|O que você faz? – Eu sou professora e eu estudo português também.|O que você faz? – Sou professor e eu também estudo português.|O que você faz? – Sou professor. Eu também estudo português.|O que você faz? – Sou professor e eu estudo português também.|O que você faz? – Sou professora e eu também estudo português.|O que você faz? – Sou professora. Eu também estudo português.|O que você faz? – Sou professora e eu estudo português também.|O que cê faz? – Eu sou professor e eu também estudo português.|O que cê faz? – Eu sou professor. Eu também estudo português.|O que cê faz? – Eu sou professor e eu estudo português também.|O que cê faz? – Eu sou professora e eu também estudo português.|O que cê faz? – Eu sou professora. Eu também estudo português.|O que cê faz? – Eu sou professora e eu estudo português também.|O que cê faz? – Sou professor e eu também estudo português.|O que cê faz? – Sou professor. Eu também estudo português.|O que cê faz? – Sou professor e eu estudo português também.|O que cê faz? – Sou professora e eu também estudo português.|O que cê faz? – Sou professora. Eu também estudo português.|O que cê faz? – Sou professora e eu estudo português também.|O que você faz? - Eu sou professor e eu também estudo português.|O que você faz? - Eu sou professor. Eu também estudo português.|O que você faz? - Eu sou professor e eu estudo português também.|O que você faz? - Eu sou professora e eu também estudo português.|O que você faz? - Eu sou professora. Eu também estudo português.|O que você faz? - Eu sou professora e eu estudo português também.|O que você faz? - Sou professor e eu também estudo português.|O que você faz? - Sou professor. Eu também estudo português.|O que você faz? - Sou professor e eu estudo português também.|O que você faz? - Sou professora e eu também estudo português.|O que você faz? - Sou professora. Eu também estudo português.|O que você faz? - Sou professora e eu estudo português também.|O que cê faz? - Eu sou professor e eu também estudo português.|O que cê faz? - Eu sou professor. Eu também estudo português.|O que cê faz? - Eu sou professor e eu estudo português também.|O que cê faz? - Eu sou professora e eu também estudo português.|O que cê faz? - Eu sou professora. Eu também estudo português.|O que cê faz? - Eu sou professora e eu estudo português também.|O que cê faz? - Sou professor e eu também estudo português.|O que cê faz? - Sou professor. Eu também estudo português.|O que cê faz? - Sou professor e eu estudo português também.|O que cê faz? - Sou professora e eu também estudo português.|O que cê faz? - Sou professora. Eu também estudo português.|O que cê faz? - Sou professora e eu estudo português também.|O que você faz? – Eu sou professor e estudo português também.|O que você faz? – Eu sou professor. Também estudo português.|O que você faz? – Eu sou professor e também tô estudando português.|O que você faz? – Eu sou professor e também estou estudando português.|O que você faz? – Eu sou professora e também estudo português.|O que você faz? – Eu sou professora e estudo português também.|O que você faz? – Eu sou professora. Também estudo português.|O que você faz? – Eu sou professora e também tô estudando português.|O que você faz? – Eu sou professora e também estou estudando português.|O que você faz? – Sou professor e também estudo português.|O que você faz? – Sou professor e estudo português também.|O que você faz? – Sou professor. Também estudo português.|O que você faz? – Sou professor e também tô estudando português.|O que você faz? – Sou professor e também estou estudando português.|O que você faz? – Sou professora e também estudo português.|O que você faz? – Sou professora e estudo português também.|O que você faz? – Sou professora. Também estudo português.|O que você faz? – Sou professora e também tô estudando português.|O que você faz? – Sou professora e também estou estudando português.|O que cê faz? – Eu sou professor e também estudo português.|O que cê faz? – Eu sou professor e estudo português também.|O que cê faz? – Eu sou professor. Também estudo português.|O que cê faz? – Eu sou professor e também tô estudando português.|O que cê faz? – Eu sou professor e também estou estudando português.|O que cê faz? – Eu sou professora e também estudo português.|O que cê faz? – Eu sou professora e estudo português também.|O que cê faz? – Eu sou professora. Também estudo português.|O que cê faz? – Eu sou professora e também tô estudando português.|O que cê faz? – Eu sou professora e também estou estudando português.|O que cê faz? – Sou professor e também estudo português.|O que cê faz? – Sou professor e estudo português também.|O que cê faz? – Sou professor. Também estudo português.|O que cê faz? – Sou professor e também tô estudando português.|O que cê faz? – Sou professor e também estou estudando português.|O que cê faz? – Sou professora e também estudo português.|O que cê faz? – Sou professora e estudo português também.|O que cê faz? – Sou professora. Também estudo português.|O que cê faz? – Sou professora e também tô estudando português.|O que cê faz? – Sou professora e também estou estudando português.|O que você faz? - Eu sou professor e também estudo português.|O que você faz? - Eu sou professor e estudo português também.|O que você faz? - Eu sou professor. Também estudo português.|O que você faz? - Eu sou professor e também tô estudando português.|O que você faz? - Eu sou professor e também estou estudando português.|O que você faz? - Eu sou professora e também estudo português.|O que você faz? - Eu sou professora e estudo português também.|O que você faz? - Eu sou professora. Também estudo português.|O que você faz? - Eu sou professora e também tô estudando português.|O que você faz? - Eu sou professora e também estou estudando português.|O que você faz? - Sou professor e também estudo português.|O que você faz? - Sou professor e estudo português também.|O que você faz? - Sou professor. Também estudo português.|O que você faz? - Sou professor e também tô estudando português.|O que você faz? - Sou professor e também estou estudando português.|O que você faz? - Sou professora e também estudo português.|O que você faz? - Sou professora e estudo português também.|O que você faz? - Sou professora. Também estudo português.|O que você faz? - Sou professora e também tô estudando português.|O que você faz? - Sou professora e também estou estudando português.|O que cê faz? - Eu sou professor e também estudo português.|O que cê faz? - Eu sou professor e estudo português também.|O que cê faz? - Eu sou professor. Também estudo português.|O que cê faz? - Eu sou professor e também tô estudando português.|O que cê faz? - Eu sou professor e também estou estudando português.|O que cê faz? - Eu sou professora e também estudo português.|O que cê faz? - Eu sou professora e estudo português também.|O que cê faz? - Eu sou professora. Também estudo português.|O que cê faz? - Eu sou professora e também tô estudando português.|O que cê faz? - Eu sou professora e também estou estudando português.|O que cê faz? - Sou professor e também estudo português.|O que cê faz? - Sou professor e estudo português também.|O que cê faz? - Sou professor. Também estudo português.|O que cê faz? - Sou professor e também tô estudando português.|O que cê faz? - Sou professor e também estou estudando português.|O que cê faz? - Sou professora e também estudo português.|O que cê faz? - Sou professora e estudo português também.|O que cê faz? - Sou professora. Também estudo português.|O que cê faz? - Sou professora e também tô estudando português.|O que cê faz? - Sou professora e também estou estudando português."><p class="fi">Mitä teet työksesi? – Olen opettaja, ja opiskelen myös portugalia.</p><p class="s" data-fi="Mitä teet työksesi? – Olen opettaja, ja opiskelen myös portugalia.">O que você faz? – Eu sou professor e também estudo português.</p></div>
  </div>
</section>

<!-- B3 Kortti 3: asunto ja osoittaminen (l08, l06, l10) → tehtävä 4 -->
<section class="osio" data-paikka="confins">
  <h2>Kortti 3: asunto ja osoittaminen</h2>
  <p><span class="pt">Este</span> = tämä (lähellä minua), <span class="pt">esse</span> = tuo (lähellä sinua), <span class="pt">aquele</span> = tuo tuolla (kaukana). Puheessa <span class="pt">esse</span> korvaa usein myös sanan <span class="pt">este</span>. Paikat: <span class="pt">aqui</span> (täällä), <span class="pt">aí</span> (siinä, sinun luonasi), <span class="pt">ali</span> (tuolla, näkyvissä) ja <span class="pt">lá</span> (tuolla, siellä kaukana). <span class="pt">Cadê…?</span> on puheen ”missä on…?”. <span class="pt">Morar</span> = asua: <span class="pt">moro</span>, <span class="pt">mora</span>, <span class="pt">moramos</span>, <span class="pt">moram</span>. Kerros on <span class="pt">andar</span>: <span class="pt">no terceiro andar</span>. <span class="pt">Perto</span> = lähellä, <span class="pt">longe</span> = kaukana.</p>
  <ul class="esim">
    <li class="s" data-fi="Tämä huone on pieni, mutta tuo tuolla on iso.">Este quarto é pequeno, mas aquele lá é grande.</li>
  </ul>
  <figure class="tarinakuva" data-tarinakuva="t08-1" data-alt="Piirros: asuntonäyttö valoisassa asunnossa, ikkunasta näkyy kerrostaloja. Välittäjä heilauttaa kättä ja pitää punaista kansiota, Purjo hymyilee pyöreiden silmälasiensa takaa, Maia seisoo vieressä ja Jay kurkistaa ovelta."></figure>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>4. Asunto ja osoittaminen</h3>
    <p class="ohje">Kirjoita puuttuva sana sanapankista. Kolme sanaa jää yli.</p>
    <div class="aukot" data-pankki="este, aquele, aqui, aí, lá, longe">
      <p><span class="pt">Tá vendo</span> <span class="aukko" data-oikea="aquele"></span> <span class="pt">prédio lá, longe? É o centro.</span></p>
      <p><span class="pt">– Jay, cadê a minha mala? – Tá</span> <span class="aukko" data-oikea="aí"></span><span class="pt">, perto de você!</span></p>
      <p><span class="pt">– Na Finlândia faz frio? – Nó,</span> <span class="aukko" data-oikea="lá"></span> <span class="pt">faz muito frio!</span></p>
    </div>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa.</p>
    <div class="aukot">
      <p><span class="pt">– Onde vocês</span> <span class="aukko" data-oikea="moram"></span><span class="pt">? – Em Sörnäinen, em Helsinque.</span> (<span class="pt">morar</span>)</p>
    </div>
    <p class="ohje">Kirjoita koko lause portugaliksi ja paina Tarkista.</p>
    <div class="kaanna" data-oikea="Cadê a minha passagem?|Cadê minha passagem?|Cadê a passagem?|Uai, cadê a minha passagem?|Uai, cadê minha passagem?|Uai, cadê a passagem?|Cadê a minha passagem, uai?|Cadê minha passagem, uai?|Cadê a passagem, uai?" data-lahes="Onde está a minha passagem?|Onde está minha passagem?|Onde está a passagem?|Onde tá a minha passagem?|Onde tá minha passagem?|Onde tá a passagem?|A minha passagem está onde?|A minha passagem tá onde?|Minha passagem tá onde?" data-kohde="cadê"><p class="fi">Lentokentällä et löydä lippuasi. Kysy Maialta puhekielen sanalla (”missä on…?”).</p><p class="s" data-fi="Missä lippuni on?">Cadê a minha passagem?</p></div>
    <div class="kaanna" data-oikea="Eu moro no terceiro andar. O aluguel é dois mil reais por mês.|Eu moro no terceiro andar. O aluguel é 2000 reais por mês.|Eu moro no terceiro andar. O aluguel é 2.000 reais por mês.|Eu moro no terceiro andar. O aluguel é de dois mil reais por mês.|Eu moro no terceiro andar. O aluguel é de 2000 reais por mês.|Eu moro no terceiro andar. O aluguel é de 2.000 reais por mês.|Eu moro no terceiro andar. O aluguel custa dois mil reais por mês.|Eu moro no terceiro andar. O aluguel custa 2000 reais por mês.|Eu moro no terceiro andar. O aluguel custa 2.000 reais por mês.|Moro no terceiro andar. O aluguel é dois mil reais por mês.|Moro no terceiro andar. O aluguel é 2000 reais por mês.|Moro no terceiro andar. O aluguel é 2.000 reais por mês.|Moro no terceiro andar. O aluguel é de dois mil reais por mês.|Moro no terceiro andar. O aluguel é de 2000 reais por mês.|Moro no terceiro andar. O aluguel é de 2.000 reais por mês.|Moro no terceiro andar. O aluguel custa dois mil reais por mês.|Moro no terceiro andar. O aluguel custa 2000 reais por mês.|Moro no terceiro andar. O aluguel custa 2.000 reais por mês.|Eu moro no terceiro andar, e o aluguel é dois mil reais por mês.|Eu moro no terceiro andar, e o aluguel é 2000 reais por mês.|Eu moro no terceiro andar, e o aluguel é 2.000 reais por mês.|Eu moro no terceiro andar, e o aluguel é de dois mil reais por mês.|Eu moro no terceiro andar, e o aluguel é de 2000 reais por mês.|Eu moro no terceiro andar, e o aluguel é de 2.000 reais por mês.|Eu moro no terceiro andar, e o aluguel custa dois mil reais por mês.|Eu moro no terceiro andar, e o aluguel custa 2000 reais por mês.|Eu moro no terceiro andar, e o aluguel custa 2.000 reais por mês.|Moro no terceiro andar, e o aluguel é dois mil reais por mês.|Moro no terceiro andar, e o aluguel é 2000 reais por mês.|Moro no terceiro andar, e o aluguel é 2.000 reais por mês.|Moro no terceiro andar, e o aluguel é de dois mil reais por mês.|Moro no terceiro andar, e o aluguel é de 2000 reais por mês.|Moro no terceiro andar, e o aluguel é de 2.000 reais por mês.|Moro no terceiro andar, e o aluguel custa dois mil reais por mês.|Moro no terceiro andar, e o aluguel custa 2000 reais por mês.|Moro no terceiro andar, e o aluguel custa 2.000 reais por mês.|Eu moro no terceiro andar, e o aluguel é 2 mil reais por mês.|Eu moro no terceiro andar, e o aluguel é de 2 mil reais por mês.|Eu moro no terceiro andar, e o aluguel custa 2 mil reais por mês.|Moro no terceiro andar, e o aluguel é 2 mil reais por mês.|Moro no terceiro andar, e o aluguel é de 2 mil reais por mês.|Moro no terceiro andar, e o aluguel custa 2 mil reais por mês.|Eu moro no terceiro andar. O aluguel é 2 mil reais por mês.|Eu moro no terceiro andar. O aluguel é de 2 mil reais por mês.|Eu moro no terceiro andar. O aluguel custa 2 mil reais por mês.|Moro no terceiro andar. O aluguel é 2 mil reais por mês.|Moro no terceiro andar. O aluguel é de 2 mil reais por mês.|Moro no terceiro andar. O aluguel custa 2 mil reais por mês."><p class="fi">Asun kolmannessa (<span class="pt">terceiro</span>) kerroksessa. Vuokra on kaksituhatta realia kuukaudessa.</p><p class="s" data-fi="Asun kolmannessa kerroksessa. Vuokra on kaksituhatta realia kuukaudessa.">Eu moro no terceiro andar. O aluguel é dois mil reais por mês.</p></div>
    <p class="ohje">Sanelu: paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="O banheiro é ali, perto da cozinha."></div>
  </div>
</section>

<!-- B4 Kortti 4: sää, poder, dar ja monikko (l09, l06, l10) → tehtävä 5 (oppija 14.12.: päivämäärä ja B4.3 pois pituuden vuoksi) -->
<section class="osio" data-paikka="confins">
  <h2>Kortti 4: sää, poder, dar ja monikko</h2>
  <p>Sää: <span class="pt">Como tá o tempo?</span> <span class="pt">Faz calor, faz frio, faz sol, tá chovendo, faz vinte e oito graus.</span> <span class="pt">Poder</span>: <span class="pt">posso</span>, <span class="pt">pode</span> (saanko, voitko); <span class="pt">dá pra…?</span> = onnistuuko, <span class="pt">não dá</span> = ei onnistu. <span class="pt">Dizer</span>: <span class="pt">digo</span>, <span class="pt">diz</span>. <span class="pt">Dar</span>: <span class="pt">dou</span>, <span class="pt">dá</span>. Monikko: <span class="pt">mala → malas</span>, <span class="pt">mês → meses</span>, <span class="pt">real → reais</span>, <span class="pt">pão → pães</span>.</p>
  <ul class="esim">
    <li class="s" data-fi="Heinäkuussa BH:ssa on talvi, mutta ei ole kovin kylmä.">Em julho, em BH, é inverno, mas não faz muito frio.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>5. Monikko, dar ja poder</h3>
    <p class="ohje">Kirjoita puuttuva sana. Sulkeissa on perusmuoto.</p>
    <div class="aukot">
      <p><span class="pt">Moça, três</span> <span class="aukko" data-oikea="pães"></span> <span class="pt">de queijo e um café, por favor.</span> (<span class="pt">pão</span>, monikko)</p>
      <p><span class="pt">A Maia</span> <span class="aukko" data-oikea="dá"></span> <span class="pt">a senha do wi-fi pro Jay.</span> (<span class="pt">dar</span>)</p>
    </div>
    <p class="ohje">Kirjoita koko lause portugaliksi ja paina Tarkista.</p>
    <div class="kaanna" data-oikea="Posso pôr a mala aqui?|Eu posso pôr a mala aqui?|Posso pôr a minha mala aqui?|Eu posso pôr a minha mala aqui?|Posso pôr minha mala aqui?|Eu posso pôr minha mala aqui?"><p class="fi">Kysy Martalta (<span class="pt">poder</span>): saanko panna matkalaukun tähän?</p><p class="s" data-fi="Saanko panna matkalaukun tähän?">Posso pôr a mala aqui?</p></div>
  </div>
</section>

<!-- Oikea asiakirja (G8): Confinsin bussikyltti → tehtävä 6 -->
<section class="osio" data-paikka="confins">
  <h2>Confinsin bussikyltti</h2>
  <p>Confinsin uloskäynnin vieressä on kyltti. Maian vanhemmat tulivat autolla, mutta moni ottaa bussin. Lue kyltti.</p>
  <div class="dokumentti ficha" lang="pt-BR">
    <div class="ficha-yla"><span class="ficha-koulu"><span class="pt">Ônibus</span></span><span class="ficha-otsikko"><span class="pt">Aeroporto → Centro</span></span></div>
    <dl>
      <dt><span class="pt">Sai às</span></dt><dd><span class="pt">19:00 · 19:30 · 20:00 · 21:00</span></dd>
      <dt><span class="pt">Passagem</span></dt><dd><span class="pt">30 reais</span></dd>
    </dl>
    <p class="ficha-huom"><span class="pt">Chega no centro em uma hora. Cartão ou dinheiro.</span></p>
  </div>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>6. Vastaa kyltin perusteella</h3>
    <p class="ohje">Kirjoita vastaus portugaliksi ja paina Tarkista. Kirjoita kellonaika sanoin.</p>
    <div class="kaanna" data-oikea="Às sete e meia.|Sete e meia.|Sete e meia da noite.|Às sete e trinta.|Às dezenove e trinta.|Sai às sete e meia.|Sai às sete e trinta.|Sai às dezenove e trinta.|O ônibus sai às sete e meia.|O ônibus sai às sete e trinta.|O ônibus sai às dezenove e trinta.|É às sete e meia.|É às sete e trinta.|É às dezenove e trinta.|Às sete e meia da noite.|Às sete e trinta da noite.|Sai às sete e meia da noite.|Sai às sete e trinta da noite.|O ônibus sai às sete e meia da noite.|O ônibus sai às sete e trinta da noite."><p class="fi">Kello on 19.10. Mihin aikaan seuraava bussi lähtee?</p><p class="s" data-fi="Puoli kahdeksalta.">Às sete e meia.</p></div>
    <div class="kaanna" data-oikea="Quanto custa a passagem pro centro?|Quanto custa a passagem para o centro?|Quanto custa a passagem até o centro?|Quanto custa a passagem?|Quanto é a passagem pro centro?|Quanto é a passagem para o centro?|Quanto é a passagem até o centro?|Quanto é a passagem?|Quanto custa a passagem de ônibus pro centro?|Quanto custa a passagem do ônibus pro centro?|Quanto é a passagem de ônibus pro centro?|Quanto é a passagem do ônibus pro centro?|Quanto custa a passagem de ônibus até o centro?|Quanto custa a passagem do ônibus até o centro?|Quanto custa a passagem de ônibus?|Quanto custa a passagem do ônibus?"><p class="fi">Kysy kuljettajalta, paljonko lippu keskustaan maksaa.</p><p class="s" data-fi="Paljonko lippu keskustaan maksaa?">Quanto custa a passagem pro centro?</p></div>
  </div>
</section>

<!-- B5 Kortti 5: matkalla, vir, trazer, pôr ja kysymyssanat (l10, l07, l09) → tehtävä 7 -->
<section class="osio" data-paikka="confins">
  <h2>Kortti 5: matkalla</h2>
  <p><span class="pt">Vir</span> = tulla: <span class="pt">venho</span>, <span class="pt">vem</span>, <span class="pt">vêm</span>. <span class="pt">Trazer</span> = tuoda: <span class="pt">trago</span>, <span class="pt">traz</span>. <span class="pt">Pôr</span> = panna: <span class="pt">ponho</span>, <span class="pt">põe</span> (ei <span class="es-sana" lang="es">pongo</span>!). Kysymyssanat: <span class="pt">quem</span> (kuka), <span class="pt">quando</span> (milloin), <span class="pt">por que</span> (miksi); vastaus on <span class="pt">porque</span> (koska). Kellonaika: <span class="pt">Que horas são? São sete e meia.</span> <span class="pt">A que horas…? Às nove.</span> <span class="pt">Precisar de</span> = tarvita, <span class="pt">esperar</span> = odottaa, <span class="pt">pegar</span> = ottaa (kulkuneuvo).</p>
  <ul class="esim">
    <li class="s" data-fi="Mihin aikaan lento saapuu? – Seitsemältä illalla.">A que horas chega o voo? – Às sete da noite.</li>
  </ul>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>7. Matkalla</h3>
    <p class="ohje">Kirjoita kysymyssana tai <span class="pt">porque</span> sanapankista. Kolme sanaa jää yli.</p>
    <div class="aukot" data-pankki="quem, quando, por que, porque, qual, onde">
      <p>– <span class="aukko" data-oikea="Quando"></span> <span class="pt">vocês chegam em casa? – Hoje à noite.</span></p>
      <p>– <span class="aukko" data-oikea="Por que"></span> <span class="pt">você tá feliz, Jay? –</span> <span class="aukko" data-oikea="Porque"></span> <span class="pt">agora eu tô no Brasil!</span></p>
    </div>
    <p class="ohje">Kirjoita verbin oikea muoto. Perusmuoto on sulkeissa. Huomaa hattu: <span class="pt">vem</span> = hän tulee, <span class="pt">vêm</span> = he tulevat (monikko). Ilman hattua vastaus hyväksytään, mutta saat vihjeen oikeasta muodosta.</p>
    <div class="aukot">
      <p><span class="pt">– Onde eu</span> <span class="aukko" data-oikea="ponho"></span> <span class="pt">o casaco? – Põe aqui, no sofá.</span> (<span class="pt">pôr</span>)</p>
      <p><span class="pt">A Maia e o Jay</span> <span class="aukko" data-oikea="vêm"></span> <span class="pt">da Finlândia.</span> (<span class="pt">vir</span>, monikko)</p>
    </div>
    <p class="ohje">Käännä portugaliksi. Kirjoita kellonaika sanoin ilmauksella <span class="pt">e meia</span>, ja kysymys ja vastaus samalle riville.</p>
    <div class="kaanna" data-oikea="Que horas são? – São sete e meia.|Que horas são? – Sete e meia.|Que horas são? – São sete e meia da noite.|Que horas são? – São sete e meia da manhã.|Que horas são? – Sete e meia da noite.|Que horas são? - São sete e meia.|Que horas são? - Sete e meia.|Que horas são? - São sete e meia da noite.|Que horas são? - São sete e meia da manhã.|Que horas são? - Sete e meia da noite."><p class="fi">Paljonko kello on? – Puoli kahdeksan.</p><p class="s" data-fi="Paljonko kello on? – Puoli kahdeksan.">Que horas são? – São sete e meia.</p></div>
    <p class="ohje">Sanelu: paina ▶, kuuntele ja kirjoita lause.</p>
    <div class="sanelu" data-puhu="A gente precisa pegar o ônibus pro centro ao meio-dia."></div>
  </div>
</section>

<!-- Loppukoe (G12: tavallinen otsikko, ei pisteitä, ei ajastinta) -->
<section class="osio" data-paikka="belo-horizonte-panoraama">
  <h2>Loppukoe</h2>
  <p>Kotimatkalla autossa Marta ja Walker kysyvät Jaylta. Vastaa ensin Jayn puolesta, ja tee sitten käännökset ja sanelu. Tehtävät sekoittavat jaksot 6–10.</p>

  <div class="tehtava" data-tyyppi="kirjoitus" data-ei-sivulle>
    <h3>Loppukoe</h3>
    <p class="ohje">Vastaa kysymyksiin koko lauseella. Sulkeissa on, mitä Jay sanoo.</p>
    <div class="aukot">
      <p>Walker: <span class="pt">Jay, o que você tá fazendo agora?</span> (katselen Belo Horizontea) <span class="aukko" data-oikea="Tô vendo Belo Horizonte.|Tô vendo Belo Horizonte agora.|Tô vendo BH.|Tô vendo BH agora.|Eu tô vendo Belo Horizonte.|Eu tô vendo Belo Horizonte agora.|Eu tô vendo BH.|Eu tô vendo BH agora.|Estou vendo Belo Horizonte.|Estou vendo Belo Horizonte agora.|Estou vendo BH.|Estou vendo BH agora.|Eu estou vendo Belo Horizonte.|Eu estou vendo Belo Horizonte agora.|Eu estou vendo BH.|Eu estou vendo BH agora.|Agora eu tô vendo Belo Horizonte.|Agora tô vendo Belo Horizonte.|Agora eu estou vendo Belo Horizonte.|Agora estou vendo Belo Horizonte.|Agora eu tô vendo BH.|Agora tô vendo BH.|Agora estou vendo BH.|Agora eu estou vendo BH."></span></p>
      <p>Marta: <span class="pt">E quem tá esperando a gente em casa?</span> (Anderson odottaa) <span class="aukko" data-oikea="O Anderson tá esperando.|O Anderson tá esperando a gente em casa.|O Anderson está esperando a gente em casa.|O Anderson espera em casa.|O Anderson espera a gente em casa.|O Anderson está esperando.|O Anderson tá esperando a gente.|O Anderson está esperando a gente.|O Anderson espera.|O Anderson espera a gente.|O Anderson tá esperando em casa.|O Anderson está esperando em casa."></span></p>
    </div>
    <p class="ohje">Käännä portugaliksi. Kirjoita kysymys ja vastaus samalle riville.</p>
    <div class="kaanna" data-oikea="Quem traz o pão de queijo? – A Marta traz.|Quem traz pão de queijo? – A Marta traz.|Quem traz pão de queijo? – A Marta.|Quem traz pão de queijo? – É a Marta.|Quem traz pães de queijo? – A Marta traz.|Quem traz pães de queijo? – A Marta.|Quem traz pães de queijo? – É a Marta.|Quem vai trazer pão de queijo? – A Marta traz.|Quem vai trazer pão de queijo? – A Marta.|Quem vai trazer pão de queijo? – É a Marta.|Quem vai trazer pães de queijo? – A Marta traz.|Quem vai trazer pães de queijo? – A Marta.|Quem vai trazer pães de queijo? – É a Marta.|Quem traz pão de queijo? - A Marta traz.|Quem traz pão de queijo? - A Marta.|Quem traz pão de queijo? - É a Marta.|Quem traz pães de queijo? - A Marta traz.|Quem traz pães de queijo? - A Marta.|Quem traz pães de queijo? - É a Marta.|Quem vai trazer pão de queijo? - A Marta traz.|Quem vai trazer pão de queijo? - A Marta.|Quem vai trazer pão de queijo? - É a Marta.|Quem vai trazer pães de queijo? - A Marta traz.|Quem vai trazer pães de queijo? - A Marta.|Quem vai trazer pães de queijo? - É a Marta.|Quem traz o pão de queijo? – A Marta.|Quem traz o pão de queijo? – É a Marta.|Quem traz os pães de queijo? – A Marta traz.|Quem traz os pães de queijo? – A Marta.|Quem traz os pães de queijo? – É a Marta.|Quem vai trazer o pão de queijo? – A Marta traz.|Quem vai trazer o pão de queijo? – A Marta.|Quem vai trazer o pão de queijo? – É a Marta.|Quem vai trazer os pães de queijo? – A Marta traz.|Quem vai trazer os pães de queijo? – A Marta.|Quem vai trazer os pães de queijo? – É a Marta.|Quem traz o pão de queijo? - A Marta traz.|Quem traz o pão de queijo? - A Marta.|Quem traz o pão de queijo? - É a Marta.|Quem traz os pães de queijo? - A Marta traz.|Quem traz os pães de queijo? - A Marta.|Quem traz os pães de queijo? - É a Marta.|Quem vai trazer o pão de queijo? - A Marta traz.|Quem vai trazer o pão de queijo? - A Marta.|Quem vai trazer o pão de queijo? - É a Marta.|Quem vai trazer os pães de queijo? - A Marta traz.|Quem vai trazer os pães de queijo? - A Marta.|Quem vai trazer os pães de queijo? - É a Marta."><p class="fi">Kuka tuo juustoleipää? – Marta tuo.</p><p class="s" data-fi="Kuka tuo juustoleipää? – Marta tuo.">Quem traz o pão de queijo? – A Marta traz.</p></div>
    <div class="kaanna" data-oikea="Em dezembro é verão, e hoje faz vinte e oito graus.|Em dezembro é verão, e hoje está fazendo vinte e oito graus.|Em dezembro é verão, e hoje está fazendo 28 graus.|Dezembro é verão, e hoje está fazendo vinte e oito graus.|Dezembro é verão, e hoje está fazendo 28 graus.|Em dezembro é verão, e hoje faz 28 graus.|Em dezembro é verão, e hoje tá fazendo vinte e oito graus.|Em dezembro é verão, e hoje tá fazendo 28 graus.|Em dezembro é verão, e hoje tá vinte e oito graus.|Em dezembro é verão, e hoje tá 28 graus.|Em dezembro é verão, e hoje são vinte e oito graus.|Em dezembro é verão, e hoje são 28 graus.|Em dezembro é verão, e hoje está vinte e oito graus.|Em dezembro é verão, e hoje está 28 graus.|Dezembro é verão, e hoje faz vinte e oito graus.|Dezembro é verão, e hoje faz 28 graus.|Dezembro é verão, e hoje tá fazendo vinte e oito graus.|Dezembro é verão, e hoje tá fazendo 28 graus.|Dezembro é verão, e hoje tá vinte e oito graus.|Dezembro é verão, e hoje tá 28 graus.|Dezembro é verão, e hoje são vinte e oito graus.|Dezembro é verão, e hoje são 28 graus.|Dezembro é verão, e hoje está vinte e oito graus.|Dezembro é verão, e hoje está 28 graus.|É verão em dezembro, e hoje faz vinte e oito graus.|É verão em dezembro, e hoje faz 28 graus.|É verão em dezembro, e hoje está fazendo vinte e oito graus.|É verão em dezembro, e hoje está fazendo 28 graus.|É verão em dezembro, e hoje tá fazendo vinte e oito graus.|É verão em dezembro, e hoje tá fazendo 28 graus.|É verão em dezembro, e hoje tá vinte e oito graus.|É verão em dezembro, e hoje tá 28 graus.|É verão em dezembro, e hoje são vinte e oito graus.|É verão em dezembro, e hoje são 28 graus.|É verão em dezembro, e hoje está vinte e oito graus.|É verão em dezembro, e hoje está 28 graus.|Em dezembro é verão. Hoje faz vinte e oito graus.|Em dezembro é verão. Hoje faz 28 graus.|Em dezembro é verão. Hoje está fazendo vinte e oito graus.|Em dezembro é verão. Hoje está fazendo 28 graus.|Em dezembro é verão. Hoje tá fazendo vinte e oito graus.|Em dezembro é verão. Hoje tá fazendo 28 graus.|Em dezembro é verão. Hoje tá vinte e oito graus.|Em dezembro é verão. Hoje tá 28 graus.|Em dezembro é verão. Hoje são vinte e oito graus.|Em dezembro é verão. Hoje são 28 graus.|Em dezembro é verão. Hoje está vinte e oito graus.|Em dezembro é verão. Hoje está 28 graus.|É verão em dezembro. Hoje faz vinte e oito graus.|É verão em dezembro. Hoje faz 28 graus.|É verão em dezembro. Hoje está fazendo vinte e oito graus.|É verão em dezembro. Hoje está fazendo 28 graus.|É verão em dezembro. Hoje tá fazendo vinte e oito graus.|É verão em dezembro. Hoje tá fazendo 28 graus.|É verão em dezembro. Hoje tá vinte e oito graus.|É verão em dezembro. Hoje tá 28 graus.|É verão em dezembro. Hoje são vinte e oito graus.|É verão em dezembro. Hoje são 28 graus.|É verão em dezembro. Hoje está vinte e oito graus.|É verão em dezembro. Hoje está 28 graus.|Dezembro é verão. Hoje faz vinte e oito graus.|Dezembro é verão. Hoje faz 28 graus.|Dezembro é verão. Hoje está fazendo vinte e oito graus.|Dezembro é verão. Hoje está fazendo 28 graus.|Dezembro é verão. Hoje tá fazendo vinte e oito graus.|Dezembro é verão. Hoje tá fazendo 28 graus.|Dezembro é verão. Hoje tá vinte e oito graus.|Dezembro é verão. Hoje tá 28 graus.|Dezembro é verão. Hoje são vinte e oito graus.|Dezembro é verão. Hoje são 28 graus.|Dezembro é verão. Hoje está vinte e oito graus.|Dezembro é verão. Hoje está 28 graus."><p class="fi">Joulukuussa on kesä, ja tänään on 28 astetta.</p><p class="s" data-fi="Joulukuussa on kesä, ja tänään on kaksikymmentäkahdeksan astetta.">Em dezembro é verão, e hoje faz vinte e oito graus.</p></div>
    <p class="ohje">Sanelu: paina ▶, kuuntele ja kirjoita lauseet.</p>
    <div class="sanelu" data-puhu="Por que você não pede um suco? Tá muito quente!"></div>
  </div>
</section>

<section class="osio">
  <h2>Puhu</h2>
  <div class="tehtava" data-tyyppi="keskustelu" data-ei-sivulle>
    <h3>Vastaa ääneen</h3>
    <p class="ohje">Vastaa jokaiseen kysymykseen ääneen omilla tiedoillasi. Avaa malli vasta sen jälkeen. Mallit ovat Jayn vastauksia.</p>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Você tá com fome?</span></summary>
      <p class="s" data-h="jay" data-fi="Kyllä! Minulla on nälkä ja jano.">Tô, sim! Tô com fome e com sede.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Como tá o tempo hoje?</span></summary>
      <p class="s" data-h="jay" data-fi="On kylmä ja sataa.">Faz frio e tá chovendo.</p>
    </details>
    <details class="vastaus">
      <summary lang="pt-BR"><span class="pt">Que horas são agora?</span></summary>
      <p class="s" data-h="jay" data-fi="Kello on kolme iltapäivällä.">São três da tarde.</p>
    </details>
  </div>
</section>

<section class="osio" data-paikka="confins">
  <h2>Kotitehtävä</h2>
  <div class="kotitehtava" data-id="k02">
    <p>Täytä saapumiskortti itsestäsi (se tallentuu tähän selaimeen). Kirjoita sitten Martalle, Maian äidille, neljä lausetta: kuka olet (<span class="pt">ser</span>), mistä olet ja mitä kieliä puhut, mihin aikaan lentosi saapuu ja miltä sinusta tuntuu (<span class="pt">estar</span>). Sano viesti sitten ääneen.</p>
    <div class="dokumentti kalenteri oma" data-tallenna="k02-saapuminen" lang="pt-BR">
      <div class="kal-yla"><b><span class="pt">Chegada ao Brasil</span></b></div>
      <div class="kal-rivit">
        <label><span class="pt">Nome</span> <input name="nimi" placeholder="Jay"></label>
        <label><span class="pt">Nacionalidade</span> <input name="kansalaisuus" placeholder="finlandês"></label>
        <label><span class="pt">Profissão</span> <input name="ammatti" placeholder="geólogo"></label>
        <label><span class="pt">Endereço no Brasil</span> <input name="osoite" placeholder="Belo Horizonte"></label>
        <label><span class="pt">Como você está?</span> <input name="olo" placeholder="Tô cansado, mas tô feliz."></label>
      </div>
    </div>
    <details class="malli"><summary>Mallivastaus</summary>
      <p class="s" data-h="jay" data-fi="Hei, rouva Marta! Olen Jay, Maian poikaystävä.">Oi, dona Marta! Eu sou o Jay, o namorado da Maia.</p>
      <p class="s" data-h="jay" data-fi="Olen suomalainen ja puhun vähän portugalia.">Eu sou finlandês e falo um pouco de português.</p>
      <p class="s" data-h="jay" data-fi="Lentoni saapuu Confinsiin seitsemältä illalla.">O meu voo chega a Confins às sete da noite.</p>
      <p class="s" data-h="jay" data-fi="Olen väsynyt, mutta olen hyvin onnellinen!">Tô cansado, mas tô muito feliz!</p>
    </details>
  </div>
</section>

<section class="osio" data-ei-sivulle>
  <h2>Itsearvio</h2>
  <p>Arvioi, kuinka hyvin osaat. Valinta tallentuu tähän selaimeen. Palaa jaksoon, jos vastaus on ”En vielä”.</p>
  <ul class="itsearvio" data-id="k02">
    <li>Jakso 6: <span class="pt">ser</span> vai <span class="pt">estar</span>, <span class="pt">estar com</span> ja adjektiivit.</li>
    <li>Jakso 7: ammatit, gerundi ja verbit <span class="pt">fazer</span>, <span class="pt">ler</span>, <span class="pt">ouvir</span>, <span class="pt">saber</span>.</li>
    <li>Jakso 8: asunto, <span class="pt">este</span>, <span class="pt">esse</span>, <span class="pt">aquele</span> ja verbit <span class="pt">preferir</span>, <span class="pt">ver</span>, <span class="pt">pedir</span>.</li>
    <li>Jakso 9: sää, kuukaudet, monikko ja verbit <span class="pt">poder</span>, <span class="pt">dizer</span>, <span class="pt">dar</span>.</li>
    <li>Jakso 10: kellonajat, kulkuneuvot, verbit <span class="pt">vir</span>, <span class="pt">trazer</span>, <span class="pt">pôr</span> ja kysymyssanat.</li>
  </ul>
</section>
`
});
