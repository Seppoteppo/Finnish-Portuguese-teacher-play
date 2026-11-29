/* Tottakai: oppitunnin t20 sanat (kesä Suomessa: Purjon asunto, tulkkaus, mökki Korppoossa, juhannus, sauna, Hanko;
   passiivi ja konditionaali). Sopimus: tottakai/sanasto/README.md. Yksi tietue riviä kohden, tiukka JSON.
   Passiivi tulee tietueen pass-kentästä (taivutuskone ei arvaa sitä): jokaisella tämän tiedoston verbillä on pass.
   Aiempien oppituntien verbeistä, joita oppitunti käyttää passiivissa, pass on jo olemassa (mennä, olla, puhua, ajaa,
   juhlia, tanssia, laulaa, katsoa). Konditionaali (kond.*) tulee koneelta.
   Jo leksikossa ja käytetään sellaisenaan: mökki, sauna, järvi (t06), kesä, sataa, vasta (t09), asunto, olohuone,
   parveke, kellari, seinä, taulu, possu, onnellinen, vaaleanpunainen (t08), kääntää (t15), juhla (t16), joka (t17),
   ranta, kerta, jälkeen, aika, olut, jos (gramatica/treeni). Puhekieli vain Na rua -laatikossa: oisin (mä, sä, sit,
   okei ja ois ovat jo leksikossa). taitaa on 23.10.2026 alkaen t19.js:ssä (ensimmäinen käyttö t19, portti O2).
   nopeammin: -mmin-rivit poistettu oppitunnin tekstistä 24.10.2026 (SWAPS R6); tietue jää, koska peli ajo-t20 (assets/pomo.js)
   käyttää sanaa yhä.
   pyöreä, moottori ja senkin possu: pyöreän talon kohtaus siirtyi 24.10.2026 k04:n osaan B (omistaja, kysymys 1), joten
   sanat näkyvät nyt vasta k04:ssä; tietueet ja o: t20 jäävät tänne (k04 tulee t20:n jälkeen, portti O2 täyttyy).
   Materiaalivaihe 8.11.2026 (lukitut dialogit): oranssi ja Futuro-talo poistettu (eivät esiinny missään oppitunnissa;
   k04:n Futuro-ruutu käyttää vain portugalia, katselmointi S3_lessons_t20-k04:52). pystyä ja joten kantaa aineisto
   (tulkkaus, tehtävä 8, kotitehtävä), koska lukitut dialogit eivät niitä käytä. tarpeeksi jää (ydinsana). */
Sanasto.lisaa('t20', [
{"id":"juhannus","l":"substantiivi","pt":["juhannus, a festa do meio do verão (fim de junho)"],"t":{"gen":"juhannuksen","part":"juhannusta","ill":"juhannukseen","mpart":"juhannuksia"},"paikka":"aika","aikasana":true,"huom":"juhannuksena = no juhannus; é sempre num sábado entre 20 e 26 de junho","o":"t20"},
{"id":"juhannusaatto","l":"substantiivi","pt":["véspera do juhannus (a sexta-feira)"],"t":{"gen":"juhannusaaton","part":"juhannusaattoa","ill":"juhannusaattoon","mpart":"juhannusaattoja"},"paikka":"aika","aikasana":true,"yhd":["juhannus","aatto"],"huom":"juhannusaattona = na véspera do juhannus","o":"t20"},
{"id":"juhannusyö","l":"substantiivi","pt":["a noite do juhannus"],"t":{"gen":"juhannusyön","part":"juhannusyötä","ill":"juhannusyöhön","mpart":"juhannusöitä"},"paikka":"aika","aikasana":true,"yhd":["juhannus","yö"],"huom":"juhannusyönä = na noite do juhannus","o":"t20"},
{"id":"kesämökki","l":"substantiivi","pt":["casa de campo de verão"],"t":{"gen":"kesämökin","part":"kesämökkiä","ill":"kesämökkiin","mpart":"kesämökkejä"},"paikka":"sisa","yhd":["kesä","mökki"],"huom":"na fala, quase sempre só mökki; vai-se mökille, fica-se mökillä","o":"t20"},
{"id":"saunoa","l":"verbi","pt":["fazer sauna, tomar sauna"],"t":{"tyyppi":1,"p1s":"saunon","p3s":"saunoo","p3p":"saunovat","i3s":"saunoi","pass":"saunotaan"},"huom":"Suomessa saunotaan = na Finlândia se faz sauna","o":"t20"},
{"id":"uida","l":"verbi","pt":["nadar"],"t":{"tyyppi":2,"p1s":"uin","p3s":"ui","p3p":"uivat","i3s":"ui","pass":"uidaan"},"huom":"o presente e o passado têm a mesma forma: ui = nada, nadou","o":"t20"},
{"id":"kalastaa","l":"verbi","pt":["pescar"],"t":{"tyyppi":1,"p1s":"kalastan","p3s":"kalastaa","p3p":"kalastavat","i3s":"kalasti","pass":"kalastetaan"},"huom":"de kala (peixe)","o":"t20"},
{"id":"grillata","l":"verbi","pt":["grelhar, assar na grelha"],"t":{"tyyppi":4,"p1s":"grillaan","p3s":"grillaa","p3p":"grillaavat","i3s":"grillasi","pass":"grillataan"},"huom":"grillata makkaraa = assar linguiça na grelha","o":"t20"},
{"id":"heittää","l":"verbi","pt":["jogar, atirar"],"t":{"tyyppi":1,"p1s":"heitän","p3s":"heittää","p3p":"heittävät","i3s":"heitti","pass":"heitetään"},"huom":"heittää löylyä = jogar água nas pedras quentes da sauna","o":"t20"},
{"id":"polttaa","l":"verbi","pt":["queimar, acender (uma fogueira)","fumar"],"t":{"tyyppi":1,"p1s":"poltan","p3s":"polttaa","p3p":"polttavat","i3s":"poltti","pass":"poltetaan"},"o":"t20"},
{"id":"viettää","l":"verbi","pt":["passar (o tempo), comemorar"],"t":{"tyyppi":1,"p1s":"vietän","p3s":"viettää","p3p":"viettävät","i3s":"vietti","pass":"vietetään"},"huom":"viettää juhannusta mökillä = passar o juhannus na casa de campo","o":"t20"},
{"id":"tulkata","l":"verbi","pt":["interpretar (traduzir falando)"],"t":{"tyyppi":4,"p1s":"tulkkaan","p3s":"tulkkaa","p3p":"tulkkaavat","i3s":"tulkkasi","pass":"tulkataan"},"huom":"kääntää = traduzir um texto; tulkata = traduzir uma conversa","o":"t20"},
{"id":"tulkki","l":"substantiivi","pt":["intérprete"],"t":{"gen":"tulkin","part":"tulkkia","ill":"tulkkiin","mpart":"tulkkeja"},"paikka":"ulko","o":"t20"},
{"id":"löyly","l":"substantiivi","pt":["vapor da sauna (da água jogada nas pedras)"],"t":{"gen":"löylyn","part":"löylyä","ill":"löylyyn","mpart":"löylyjä"},"paikka":"sisa","huom":"heittää löylyä = jogar água nas pedras; o calor úmido que sobe também é löyly","o":"t20"},
{"id":"vihta","l":"substantiivi","pt":["feixe de galhos de bétula (para a sauna)"],"t":{"gen":"vihdan","part":"vihtaa","ill":"vihtaan","mpart":"vihtoja"},"paikka":"ulko","huom":"no leste da Finlândia o mesmo feixe tem outro nome","o":"t20"},
{"id":"meri","l":"substantiivi","pt":["mar"],"t":{"gen":"meren","part":"merta","ill":"mereen","mpart":"meriä"},"paikka":"sisa","huom":"uida meressä = nadar no mar; merellä = no mar (de barco)","o":"t20"},
{"id":"laituri","l":"substantiivi","pt":["píer, trapiche de madeira"],"t":{"gen":"laiturin","part":"laituria","ill":"laituriin","mpart":"laitureita"},"paikka":"ulko","o":"t20"},
{"id":"vene","l":"substantiivi","pt":["barco"],"t":{"gen":"veneen","part":"venettä","ill":"veneeseen","mpart":"veneitä"},"paikka":"sisa","o":"t20"},
{"id":"kokko","l":"substantiivi","pt":["fogueira (de juhannus)"],"t":{"gen":"kokon","part":"kokkoa","ill":"kokkoon","mpart":"kokkoja"},"paikka":"ulko","o":"t20"},
{"id":"saari","l":"substantiivi","pt":["ilha"],"t":{"gen":"saaren","part":"saarta","ill":"saareen","mpart":"saaria"},"paikka":"ulko","huom":"saarella = na ilha","o":"t20"},
{"id":"ruotsi","l":"substantiivi","pt":["sueco, a língua sueca"],"t":{"gen":"ruotsin","part":"ruotsia","ill":"ruotsiin","mpart":null},"paikka":"kieli","huom":"o país, com maiúscula, é Ruotsi (Suécia); o sueco é a segunda língua oficial da Finlândia","o":"t20"},
{"id":"Korppoo","l":"paikka","pt":["Korppoo, no arquipélago do sudoeste da Finlândia"],"t":{"gen":"Korppoon","part":"Korppoota","ill":"Korppooseen"},"paikka":"sisa","huom":"em sueco, Korpo","o":"t20"},
{"id":"Hanko","l":"paikka","pt":["Hanko, a cidade mais ao sul da Finlândia continental"],"t":{"gen":"Hangon","part":"Hankoa","ill":"Hankoon"},"paikka":"sisa","huom":"em sueco, Hangö","o":"t20"},
{"id":"uutinen","l":"substantiivi","pt":["notícia"],"t":{"gen":"uutisen","part":"uutista","ill":"uutiseen","mpart":"uutisia"},"paikka":"sisa","huom":"uutiset = as notícias, o noticiário","o":"t20"},
{"id":"sisään","l":"taipumaton","pt":["para dentro"],"huom":"Tulkaa sisään! = entrem!","o":"t20"},
{"id":"oisin","l":"puhe","pt":["eu seria, eu estaria (jos mä oisin = se eu fosse)"],"kirja":"olisin","o":"t20"},
{"id":"pystyä","l":"verbi","pt":["conseguir, ser capaz"],"t":{"tyyppi":1,"p1s":"pystyn","p3s":"pystyy","p3p":"pystyvät","i3s":"pystyi"},"huom":"Hän pystyy siihen. = ele consegue (isso)","o":"t20"},
{"id":"ikinä","l":"taipumaton","pt":["nunca (só com negação: en ikinä = nunca)"],"huom":"= koskaan, mas só em frases negativas: Ei ikinä! = nunca! Na pergunta, use koskaan.","o":"t20"},
{"id":"joten","l":"taipumaton","pt":["então, por isso"],"o":"t20"},
{"id":"tarpeeksi","l":"taipumaton","pt":["o bastante, suficiente"],"huom":"tarpeeksi lihaa = carne suficiente (com partitivo)","o":"t20"},
{"id":"poliisi","l":"substantiivi","pt":["polícia, policial"],"t":{"gen":"poliisin","part":"poliisia","ill":"poliisiin","mpart":"poliiseja"},"paikka":"ulko","huom":"Poliisi! = a polícia! O carro da polícia finlandesa é branco e azul.","o":"t20"},
{"id":"nopeammin","l":"taipumaton","pt":["mais rápido, mais depressa"],"huom":"comparativo de nopeasti: -mmin = mais … (hitaasti → hitaammin, mais devagar). Aja nopeammin! = dirija mais rápido!","o":"t20"},
{"id":"kääntyä ympäri","l":"rakenne","pt":["dar meia-volta, virar para trás"],"osat":["kääntyä","ympäri"],"lemmat":["kääntyä","ympäri"],"kaava":"Käänny ympäri! = dê meia-volta! (ympäri sozinho, sem genitivo antes)","o":"t20"},
{"id":"päiväsakko","l":"substantiivi","pt":["multa-dia (multa calculada pela renda de quem paga)"],"t":{"gen":"päiväsakon","part":"päiväsakkoa","ill":"päiväsakkoon","mpart":"päiväsakkoja"},"paikka":"sisa","yhd":["päivä","sakko"],"huom":"quase sempre no plural: päiväsakot","o":"t20"},
{"id":"pyöreä","l":"adjektiivi","pt":["redondo, redonda"],"t":{"gen":"pyöreän","part":"pyöreää","ill":"pyöreään","mpart":"pyöreitä"},"vert":["pyöreämpi","pyörein"],"o":"t20"},
{"id":"senkin possu","l":"ilmaus","pt":["seu porquinho!"],"osat":["senkin","possu"],"tyyppi":"idiomi","huom":"Senkin …! = “seu …!”, de brincadeira ou bravo; guarde inteiro","o":"t20"}
]);
