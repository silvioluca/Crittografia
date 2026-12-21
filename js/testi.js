/* Generato da costruisci-testi.py. Correggere testi/tappe.json, non questo file. */
const TESTI = {
 "testo-definizione": {
  "epoca": "Definizione",
  "titolo": "Che cos’è la crittografia",
  "testo_md": "La parola unisce due termini greci: *kryptós*, nascosto, e *gráphein*, scrivere. La crittografia trasforma un messaggio in modo che solo chi conosce un’informazione segreta, la **chiave**, possa rileggerlo.\n\nChi scrive parte dal **testo in chiaro** e lo **cifra**. Chi riceve il **testo cifrato** lo **decifra** con la chiave. Chi lo intercetta senza chiave prova a **decrittarlo**: è il lavoro della **crittoanalisi**. La storia che segue è una gara tra chi inventa cifrari e chi li rompe.\n\nDue mosse tornano sempre: **trasposizione**, le lettere cambiano posto; **sostituzione**, le lettere cambiano identità.",
  "esempio_md": "**Esempio.** Regola: ogni lettera diventa la successiva. La chiave è 1. In chiaro `sole`, cifrato `TPMF`.",
  "fonte_md": "**Fonte.** Dispensa MATH 2027, p. 3.",
  "convenzione_md": "**Convenzione del sito.** Testo in chiaro minuscolo, testo cifrato MAIUSCOLO. Alfabeto di 26 lettere numerate da a = 0 a z = 25. Spazi e accenti si tolgono prima di cifrare."
 },
 "atbash": {
  "epoca": "Antichità",
  "titolo": "Atbash",
  "data": "VI secolo a.C. circa",
  "luogo": "Giudea e Babilonia",
  "testo_md": "Gli scribi ebrei scambiavano la prima lettera dell’alfabeto con l’ultima, la seconda con la penultima e così via. Nel libro di Geremia il nome *Sheshach* si legge, con questa regola, *Babele*. Non c’è chiave: chi conosce il trucco legge tutto.",
  "esempio_md": "**Esempio.** Con il nostro alfabeto a diventa Z, b diventa Y. In chiaro `mare`, cifrato `NZIV`. Applicando la stessa regola a `NZIV` si torna a `mare`.",
  "attenzione_md": "**Attenzione.** La data è una stima degli studiosi. Forse era un gioco di scrittura più che un segreto.",
  "fonte_md": "**Fonti.** [Noegel, Jewish Bible Quarterly, 1996](https://faculty.washington.edu/snoegel/PDFs/articles/Noegel%2015%20-%20JBQ%201996a.pdf); [Atbash](https://en.wikipedia.org/wiki/Atbash)."
 },
 "testo-scitala": {
  "epoca": "Antichità",
  "titolo": "La scitala",
  "data": "V-IV secolo a.C.",
  "luogo": "Sparta",
  "testo_md": "Una striscia di pelle si avvolge a spirale su un bastone. Si scrive lungo il bastone, poi si srotola: le lettere restano le stesse, ma in ordine sparso. Per leggere serve un bastone dello stesso diametro. È un cifrario a **trasposizione**, e il diametro è la chiave.\n\nPunto debole: i diametri possibili sono pochi. Basta provarli.",
  "esempio_md": "**Esempio.** In chiaro `la nave arriva oggi`, 16 lettere. Scritto su 4 righe:\n\n```\nl a n a\nv e a r\nr i v a\no g g i\n```\n\nLetto per colonne: `LVROAEIGNAVGARAI`. Riscrivendolo in 4 colonne da 4 lettere torna il messaggio.",
  "attenzione_md": "**Attenzione.** Plutarco descrive la scitala secoli dopo i fatti. Alcuni storici pensano che fosse un semplice supporto per messaggi, non un cifrario.",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 4-5; [Antigone Journal](https://antigonejournal.com/2021/06/deciphering-spartan-scytale/); [Scytale](https://en.wikipedia.org/wiki/Scytale)."
 },
 "polibio": {
  "epoca": "Antichità",
  "titolo": "La scacchiera di Polibio",
  "data": "II secolo a.C.",
  "luogo": "Grecia",
  "testo_md": "Lo storico Polibio descrive un telegrafo di fuoco. Le lettere stanno in cinque gruppi da cinque. Ogni lettera diventa due numeri: quante torce alzare a sinistra per il gruppo, quante a destra per la posizione. Polibio attribuisce l’idea a Cleosseno e Democleto e dice di averla perfezionata.\n\nPer la prima volta le lettere diventano numeri: la crittografia moderna farà lo stesso.",
  "esempio_md": "**Esempio.** Tabella 5 × 5 con i e j nella stessa casella. In chiaro `faro`, cifrato `21 11 42 34`: f è nella riga 2, colonna 1.\n\n```\n    1 2 3 4 5\n1   a b c d e\n2   f g h i k\n3   l m n o p\n4   q r s t u\n5   v w x y z\n```",
  "attenzione_md": "**Attenzione.** Nasce per comunicare a distanza, non per nascondere.",
  "fonte_md": "**Fonte.** [Polibio, Storie, X, 45-47](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/10*.html)."
 },
 "testo-cesare": {
  "epoca": "Antichità",
  "titolo": "Il cifrario di Cesare",
  "data": "I secolo a.C.",
  "luogo": "Roma e Gallia",
  "testo_md": "Svetonio racconta che Giulio Cesare, nelle lettere riservate, scriveva D al posto di A e spostava così tutto l’alfabeto di tre posti. È un cifrario a **sostituzione**. In numeri: x diventa x + 3, e dopo la z si ricomincia dalla a.\n\nPunto debole: gli spostamenti utili sono solo 25. Si provano tutti in pochi minuti.",
  "esempio_md": "**Esempio.** Chiave 3. In chiaro `la nave arriva`, cifrato `ODQDYHDUULYD`. Per decifrare si torna indietro di 3.",
  "curiosità_md": "**Curiosità.** In Gallia Cesare scrisse una lettera in caratteri greci perché il nemico non la capisse. È un espediente diverso dallo spostamento.",
  "approfondimento_md": "**Approfondimento.** Cesare è la funzione x ↦ x + k (mod 26). Si può generalizzare: x ↦ ax + b (mod 26), il **cifrario affine**. Si decifra solo se a ha un inverso modulo 26, cioè se è coprimo con 26. I valori buoni sono 12, quindi le chiavi sono 12 × 26 = 312. Con a = 3 e b = 5, `mare` diventa `PFER`. L’inverso di 3 è 9, perché 27 ≡ 1: si decifra con y ↦ 9(y − 5). Con a = 13 invece ogni lettera pari finisce su A se b = 0, e il messaggio è perso.",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 10 e 43; [Svetonio, Vita di Cesare, 56](https://lexundria.com/suet_jul/56.6); [Cesare, Guerra gallica, V, 48](https://fgh.perseids.org/read/latinLit/phi0448/phi001/perseus-eng2/5.45-5.48)."
 },
 "testo-frequenze": {
  "epoca": "Medioevo e Rinascimento",
  "titolo": "Al-Kindi e il conteggio delle frequenze",
  "data": "850 circa",
  "luogo": "Baghdad",
  "testo_md": "Con un alfabeto cifrante mescolato a caso le chiavi possibili sono 26!, circa 4 × 10²⁶. Provarle tutte è impossibile. Il filosofo al-Kindi trova un’altra strada: in ogni lingua alcune lettere compaiono più spesso. Se la e diventa sempre lo stesso segno, quel segno sarà tra i più frequenti.\n\nSi contano i segni del testo cifrato, si confrontano con le frequenze della lingua, si prova e si corregge. In italiano le lettere più comuni sono e, a, i, o.",
  "esempio_md": "**Esempio.** Alfabeto cifrante costruito con la parola BUSSOLA, senza lettere ripetute:\n\n```\nchiaro   a b c d e f g h i j k l m n o p q r s t u v w x y z\ncifrante B U S O L A C D E F G H I J K M N P Q R T V W X Y Z\n```\n\nTesto cifrato, 112 lettere:\n\n`QL HB QRLQQB HLRRLPB VELJL QLIMPL QKQRERTERB OBHHK QRLQQK QLCJK HL HLRRLPL MET APLNTLJRE PLQRBJK HL MET APLNTLJRE L EH QLCPLRK QE VLOL`\n\nLa L compare 25 volte, più di ogni altra: è la e. Soluzione: `se la stessa lettera viene sempre sostituita dallo stesso segno le lettere più frequenti restano le più frequenti e il segreto si vede`.",
  "attenzione_md": "**Attenzione.** Il metodo vuole testi lunghi. Qui, dopo la e, le più frequenti sono s e t, non a e i. Il trattato di al-Kindi è stato ritrovato nel Novecento e pubblicato nel 1987.",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 13-16; [Muslim Heritage](https://muslimheritage.com/arab-origins-of-cryptology/); [MacTutor, St Andrews](https://mathshistory.st-andrews.ac.uk/Strick/al-kindi.pdf); [frequenze dell’italiano](https://sttmedia.com/characterfrequency-italian)."
 },
 "testo-alberti": {
  "epoca": "Medioevo e Rinascimento",
  "titolo": "Leon Battista Alberti e il disco cifrante",
  "data": "1466-1467 circa",
  "luogo": "Roma",
  "testo_md": "Alberti, architetto e umanista, scrive il *De componendis cifris*. Propone due dischi con lo stesso centro. Quello esterno, fisso, porta 20 lettere maiuscole e i numeri da 1 a 4. Quello interno, mobile, porta 24 segni mescolati.\n\nL’idea nuova: girare il disco **durante** il messaggio. Ogni giro cambia alfabeto, quindi la stessa lettera viene cifrata in modi diversi. È la prima cifratura **polialfabetica** conosciuta in Occidente, e indebolisce il conteggio delle frequenze.",
  "esempio_md": "**Esempio.** Il segno g del disco interno è l’indice.\n\n```\nesterno  A B C D E F G I L M N O P Q R S T V X Z 1 2 3 4\ninterno  g k l n p r t u z & x y s o m q i h f d b a c e\n```\n\nCon g sotto A, `ROMA` diventa `my&g`. Girando fino a portare g sotto Q, `ROMA` diventa `kcby`.",
  "attenzione_md": "**Attenzione.** Alberti usa le maiuscole per il chiaro e le minuscole per il cifrato, al contrario del resto del sito. Le fonti oscillano di qualche anno sulla data.",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 11 e 17; [Alberti cipher](https://en.wikipedia.org/wiki/Alberti_cipher); [History of Information](https://historyofinformation.com/detail.php?id=3161)."
 },
 "tritemio": {
  "epoca": "Medioevo e Rinascimento",
  "titolo": "Tritemio e la tavola quadrata",
  "data": "scritto nel 1508, stampato nel 1518",
  "luogo": "Germania",
  "testo_md": "L’abate Johannes Trithemius mette in una tavola tutti gli alfabeti spostati: 26 righe, una per ogni spostamento. È la *tabula recta*. La prima lettera usa la prima riga, la seconda la seconda riga, e così via.\n\nLa *Polygraphia* è considerata il primo libro a stampa sulla crittografia. Punto debole: non c’è chiave. Chi conosce il metodo legge.",
  "esempio_md": "**Esempio.** Spostamenti 0, 1, 2, 3… In chiaro `messaggio`, cifrato `MFUVELMPW`. Le due s diventano U e V.",
  "attenzione_md": "**Attenzione.** Esempio con il nostro alfabeto di 26 lettere.",
  "fonte_md": "**Fonti.** [Tabula recta](https://en.wikipedia.org/wiki/Tabula_recta); [Università di Magonza](https://www.staff.uni-mainz.de/pommeren/Cryptology/Classic/2_Polyalph/Renaissance.html); [Vigenère cipher](https://en.wikipedia.org/wiki/Vigenere_cipher)."
 },
 "cardano": {
  "epoca": "Medioevo e Rinascimento",
  "titolo": "La griglia di Cardano",
  "data": "1550",
  "luogo": "Italia",
  "testo_md": "Il matematico Girolamo Cardano propone un cartoncino con alcune finestre. Si scrive il messaggio nelle finestre, si toglie il cartoncino e si riempie il resto con una lettera innocente. Chi ha un cartoncino uguale lo appoggia e legge.\n\nQui il messaggio non è cifrato: è nascosto. Questa tecnica si chiama **steganografia**.",
  "esempio_md": "**Esempio.** Lettera: «Ieri due **partite** a carte, poi tutti a letto presto: io mi sveglio sempre **all’alba**.» Le finestre scoprono la parola 3 e la parola 15: `partite all'alba`.",
  "fonte_md": "**Fonti.** [Cardan grille](https://en.wikipedia.org/wiki/Cardan_grille); [Guinness World Records](https://www.guinnessworldrecords.com/world-records/first-use-of-a-cardan-grille)."
 },
 "bellaso": {
  "epoca": "Medioevo e Rinascimento",
  "titolo": "Bellaso e la parola chiave",
  "data": "1553",
  "luogo": "Italia",
  "testo_md": "Giovan Battista Bellaso aggiunge il pezzo che mancava a Tritemio: una parola segreta, il **contrassegno**, scritta sopra il messaggio e ripetuta fino alla fine. Ogni lettera della parola dice quale alfabeto usare. Cambiare chiave diventa facile: basta cambiare parola.",
  "esempio_md": "**Esempio.** Chiave NAVE, tavola di Tritemio.\n\n```\nchiave   N A V E N A V E N A V E\nchiaro   t e r r a i n v i s t a\ncifrato  G E M V N I I Z V S O E\n```\n\nLa prima colonna: t = 19, N = 13, 19 + 13 = 32, meno 26 fa 6, cioè G.",
  "attenzione_md": "**Attenzione.** L’esempio usa la tavola di 26 alfabeti. Bellaso ne usava una sua, più piccola.",
  "fonte_md": "**Fonti.** [Giovan Battista Bellaso](https://en.wikipedia.org/wiki/Giovan_Battista_Bellaso); [Università di Magonza](https://www.staff.uni-mainz.de/pommeren/Cryptology/Classic/2_Polyalph/Renaissance.html)."
 },
 "testo-vigenere": {
  "epoca": "Medioevo e Rinascimento",
  "titolo": "La griglia di Vigenère",
  "data": "1586",
  "luogo": "Francia",
  "testo_md": "La tavola con parola chiave ripetuta porta il nome del diplomatico Blaise de Vigenère, ma l’idea è di Bellaso. L’errore nasce nell’Ottocento. Vigenère nel 1586 pubblica una versione più robusta, l’**autochiave**: dopo la prima lettera segreta, la chiave continua con il messaggio stesso e non si ripete.\n\nCome si usa la griglia: riga della lettera in chiaro, colonna della lettera della chiave, all’incrocio la lettera cifrata.",
  "esempio_md": "**Esempio con chiave ripetuta.** Chiave MAPPA, in chiaro `rosa`, cifrato `DOHP`.\n\n**Esempio con autochiave.** Lettera segreta N.\n\n```\nchiave   N T E R R A I N V I S T\nchiaro   t e r r a i n v i s t a\ncifrato  G X V I R I V I D A L T\n```",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 17-18; [Vigenère cipher](https://en.wikipedia.org/wiki/Vigenere_cipher)."
 },
 "maria-stuarda": {
  "epoca": "Medioevo e Rinascimento",
  "titolo": "Maria Stuarda: un cifrario che costa la vita",
  "data": "1586-1587",
  "luogo": "Inghilterra",
  "testo_md": "Maria Stuarda, prigioniera, scrive in cifra ad Anthony Babington, che progetta di uccidere Elisabetta I. Usa un **nomenclatore**: segni per le lettere, segni per intere parole e segni nulli per confondere. Thomas Phelippes, al servizio di Francis Walsingham, intercetta e decifra tutto. Aggiunge perfino un poscritto falso per farsi dare i nomi dei congiurati.\n\nLa lettera del 17 luglio 1586 diventa la prova al processo. Maria è decapitata l’8 febbraio 1587. Un cifrario debole è peggio di nessun cifrario: fa scrivere cose che non si direbbero.",
  "esempio_md": "**Esempio inventato per il sito.** Lettere: a = 10, b = 11 … z = 35. Parole: regina = 50, domani = 51. Nullo: 99. In chiaro `la regina parte domani`, cifrato `21 10 99 50 25 10 99 27 29 14 51`.",
  "fonte_md": "**Fonti.** [NSA, To Catch a Queen](https://www.nsa.gov/Portals/70/documents/news-features/declassified-documents/crypto-almanac-50th/to-catch-a-queen.pdf); [Babington Plot](https://en.wikipedia.org/wiki/Babington_Plot)."
 },
 "playfair": {
  "epoca": "Ottocento",
  "titolo": "Il cifrario Playfair",
  "data": "1854",
  "luogo": "Londra",
  "testo_md": "Lo inventa Charles Wheatstone, ma prende il nome da Lord Playfair, che lo fa conoscere. Cifra le lettere **a coppie**. Le coppie possibili sono centinaia, quindi contare le singole lettere non basta più. L’esercito britannico lo usa dalla guerra boera alla Seconda guerra mondiale.\n\nRegole: stessa riga, si prende la lettera a destra; stessa colonna, quella sotto; altrimenti si formano gli angoli di un rettangolo e ogni lettera va all’angolo opposto della sua riga. Tra due lettere uguali si mette una x. Se alla fine resta una lettera sola, si aggiunge una x.",
  "esempio_md": "**Esempio.** Chiave VAPORE, i e j insieme.\n\n```\nV A P O R\nE B C D F\nG H I K L\nM N Q S T\nU W X Y Z\n```\n\nIn chiaro `nebbia`, coppie `ne bx bi ax`, cifrato `MB CW CH PW`.",
  "fonte_md": "**Fonte.** [Playfair cipher](https://en.wikipedia.org/wiki/Playfair_cipher)."
 },
 "babbage-kasiski": {
  "epoca": "Ottocento",
  "titolo": "Babbage e Kasiski rompono Vigenère",
  "data": "1854 e 1863",
  "luogo": "Londra e Prussia",
  "testo_md": "Per tre secoli la chiave ripetuta sembra sicura. Nel 1854 Charles Babbage risolve la sfida di un dentista, John Thwaites, convinto di avere un cifrario nuovo. Babbage non pubblica il metodo. Lo fa nel 1863 l’ufficiale prussiano Friedrich Kasiski, che ci arriva da solo.\n\nLa crepa è la ripetizione. Se due parti uguali del testo cadono sotto la stessa parte di chiave, anche il cifrato si ripete. La distanza tra le ripetizioni è un multiplo della lunghezza della chiave. Trovata la lunghezza, si divide il testo in gruppi e si torna a contare le frequenze.",
  "esempio_md": "**Esempio.** Chiave ROTA.\n\n```\nchiaro   l a n a v e p a r t e e l a n a v e t o r n a\ncifrato  C O G A M S I A I H X E C O G A M S M O I B T\n```\n\n`COGAMS` compare in posizione 1 e in posizione 13. Distanza 12: la chiave può avere 2, 3, 4, 6 o 12 lettere. Qui sono 4.",
  "attenzione_md": "**Attenzione.** Ripetizioni corte possono essere casuali. Servono più indizi.",
  "approfondimento_md": "**Approfondimento.** Nel 1922 William Friedman trova un controllo statistico, l’[indice di coincidenza](https://en.wikipedia.org/wiki/Index_of_coincidence): la probabilità che due lettere prese a caso nel testo siano uguali. Se la lettera i compare nᵢ volte su N, vale la somma di nᵢ(nᵢ − 1), divisa per N(N − 1). In italiano è circa 0,075, in un testo casuale 1/26 ≈ 0,038. Una sostituzione semplice non lo cambia, Vigenère lo abbassa. Si divide il testo in colonne per ogni lunghezza provata: quella giusta fa risalire l’indice.",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 19-20; [Vigenère cipher](https://en.wikipedia.org/wiki/Vigenere_cipher); [Franksen, 1993](https://ideas.repec.org/a/eee/matcom/v35y1993i4p327-367.html)."
 },
 "testo-griglia": {
  "epoca": "Ottocento",
  "titolo": "La griglia girevole con celle trasparenti",
  "data": "1881, in uso già nel 1745",
  "luogo": "Paesi Bassi, Austria, Francia",
  "testo_md": "Un quadrato di cartone ha alcune finestre. Si scrive nelle finestre, si gira il cartone di un quarto e si continua. Dopo quattro posizioni il foglio è pieno e le lettere sono mescolate. È una **trasposizione**, come la scitala.\n\nLa griglia è valida solo se ogni casella viene scoperta **una e una sola volta** nelle quattro posizioni. Il barone austriaco Fleissner la descrive nel manuale del 1881. Jules Verne la mette al centro del romanzo *Mathias Sandorf*, nel 1885.",
  "esempio_md": "**Esempio.** Griglia 4 × 4, finestre in A1, C1, D2, C3, rotazione in senso orario. In chiaro `la griglia gira ora`, 16 lettere.\n\n```\n    A B C D\n1   L A A I\n2   O A R G\n3   G G R L\n4   A I I R\n```\n\nCifrato, letto per righe: `LAAIOARGGGRLAIIR`. La prima posizione scopre l, a, g, r.",
  "attenzione_md": "**Attenzione.** È diversa dalla griglia di Cardano: quella nasconde un testo, questa mescola le lettere.",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 6-9; [Grille](<https://en.wikipedia.org/wiki/Grille_(cryptography)>); [Schmeh su Mathias Sandorf](https://scienceblogs.de/klausis-krypto-kolumne/2017/12/04/the-turning-grille-message-described-in-jules-vernes-novel-mathias-sandorf/)."
 },
 "kerckhoffs": {
  "epoca": "Ottocento",
  "titolo": "Il principio di Kerckhoffs",
  "data": "1883",
  "luogo": "Parigi",
  "testo_md": "Auguste Kerckhoffs pubblica *La cryptographie militaire*. La sua regola più famosa: il metodo può anche cadere in mano al nemico, il sistema deve restare sicuro. L’unico segreto è la chiave.\n\nVale ancora oggi. Gli algoritmi che proteggono telefoni e banche sono pubblici, così migliaia di esperti possono cercarne i difetti.",
  "esempio_md": "**Esempio.** Metodo noto, chiave ignota: quante prove servono al massimo?\n\n| Cifrario | Chiavi possibili |\n| --- | --- |\n| Cesare | 25 |\n| Vigenère, chiave di 5 lettere | 26⁵ = 11.881.376 |\n| Alfabeto mescolato | 26! ≈ 4 × 10²⁶ |\n| AES a 128 bit | 2¹²⁸ ≈ 3,4 × 10³⁸ |\n\nTante chiavi non bastano: l’alfabeto mescolato cade lo stesso, con le frequenze.",
  "fonte_md": "**Fonte.** [Kerckhoffs, Journal des sciences militaires, gennaio e febbraio 1883](https://www.petitcolas.net/kerckhoffs)."
 },
 "zimmermann": {
  "epoca": "Le guerre mondiali",
  "titolo": "Il telegramma Zimmermann",
  "data": "gennaio-marzo 1917",
  "luogo": "Berlino, Londra, Washington",
  "testo_md": "Il 16 gennaio 1917 il ministro tedesco Arthur Zimmermann propone al Messico un’alleanza contro gli Stati Uniti, con la promessa di Texas, New Mexico e Arizona. Il telegramma è in **codice**: numeri al posto di parole. A Londra i crittoanalisti della Room 40 lo intercettano e lo decifrano.\n\nIl testo esce sui giornali americani il 1º marzo. Il 6 aprile gli Stati Uniti entrano in guerra. Il telegramma non è l’unica causa, ma pesa molto.",
  "esempio_md": "**Esempio inventato per il sito.** Un cifrario lavora sulle lettere, un codice sulle parole. Libro dei codici: proponiamo = 310, alleanza = 742, Messico = 905. Messaggio: `310 742 905`. Chi ruba o ricostruisce il libro legge tutto.",
  "fonte_md": "**Fonti.** [US National Archives](https://www.archives.gov/milestone-documents/zimmermann-telegram); [Prologue Magazine](https://www.archives.gov/publications/prologue/2016/winter/zimmermann-telegram.html); [governo britannico](https://history.blog.gov.uk/2017/01/16/the-zimmermann-telegram-and-room-40)."
 },
 "vernam": {
  "epoca": "Le guerre mondiali",
  "titolo": "Vernam e la chiave usa e getta",
  "data": "1917, brevetto 1919",
  "luogo": "Stati Uniti",
  "testo_md": "Gilbert Vernam automatizza la cifratura delle telescriventi. Ogni lettera è una fila di bit, e si combina con i bit di un nastro chiave: uguali danno 0, diversi danno 1. È l’operazione **XOR**. Ripetendola con la stessa chiave si torna al messaggio.\n\nJoseph Mauborgne capisce che la chiave deve essere casuale. Se è anche lunga quanto il messaggio, segreta e usata **una volta sola**, il cifrario è perfetto. Il problema diventa consegnare tutte quelle chiavi.",
  "esempio_md": "**Esempio.** Lettere scritte come numeri a 5 bit, a = 00000. In chiaro `si`.\n\n```\nchiaro   10010 01000\nchiave   01101 11010\ncifrato  11111 10010\n```\n\nCifrato XOR chiave ridà `10010 01000`, cioè `si`.",
  "attenzione_md": "**Attenzione.** Un’idea simile era già stata descritta da Frank Miller nel 1882. Le telescriventi usavano un altro codice a 5 bit.",
  "fonte_md": "**Fonti.** [One-time pad](https://en.wikipedia.org/wiki/One-time_pad); [Gilbert Vernam](https://en.wikipedia.org/wiki/Gilbert_Vernam)."
 },
 "testo-enigma": {
  "epoca": "Le guerre mondiali",
  "titolo": "La macchina Enigma",
  "data": "brevetto 1918, uso militare dal 1926",
  "luogo": "Germania",
  "testo_md": "Arthur Scherbius costruisce una macchina che cambia alfabeto a ogni tasto. La corrente attraversa un pannello di spinotti, tre rotori, un riflettore e torna indietro fino a una lampadina. A ogni battuta un rotore avanza, quindi la stessa lettera dà risultati diversi.\n\nCon tre rotori scelti fra cinque e dieci cavi sul pannello, gli assetti sono circa 159 miliardi di miliardi. Il riflettore permette di cifrare e decifrare con lo stesso assetto, ma lascia una crepa: **nessuna lettera può diventare sé stessa**.",
  "esempio_md": "**Esempio.** Rotori I, II, III, riflettore B, anelli su A, posizione AAA, nessuno spinotto. Premendo cinque volte a si accendono `BDZGO`. In chiaro `mare`, cifrato `DDXW`. Rimessa la macchina su AAA, `DDXW` ridà `mare`.",
  "approfondimento_md": "**Approfondimento.** Il conto degli assetti:\n\n- Rotori: 5 × 4 × 3 = 60 scelte ordinate.\n- Posizioni: 26³ = 17.576.\n- Dieci cavi: 26! / (6! × 10! × 2¹⁰) = 150.738.274.937.250. Restano 6 lettere libere, l’ordine dei cavi e il verso non contano.\n\nProdotto: 158.962.555.217.826.360.000. Quasi tutto viene dal pannello, che però è una sostituzione fissa: per questo Rejewski e Turing cercano modi per aggirarlo.",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 21; [Enigma machine](https://en.wikipedia.org/wiki/Enigma_machine)."
 },
 "rejewski": {
  "epoca": "Le guerre mondiali",
  "titolo": "Rejewski e i matematici polacchi",
  "data": "dicembre 1932 - luglio 1939",
  "luogo": "Varsavia",
  "testo_md": "Il primo a violare l’Enigma militare è Marian Rejewski, matematico di 27 anni. Alla fine del 1932, con documenti ottenuti dai francesi e la teoria delle permutazioni, ricostruisce i cablaggi dei rotori senza aver visto la macchina militare. Con Jerzy Różycki e Henryk Zygalski trova poi le chiavi del giorno. Nel 1938 costruiscono la *bomba*, che cerca gli assetti in automatico.\n\nIl 25 luglio 1939, vicino a Varsavia, consegnano tutto a francesi e britannici. Cinque settimane dopo la Polonia è invasa.",
  "esempio_md": "**Esempio.** Gli operatori scrivevano due volte la chiave di tre lettere. La prima e la quarta lettera cifrate venivano quindi dalla stessa lettera, e questo legame forma dei cicli. In un modello con rotori I, II, III su AAA i cicli sono lunghi 9, 9, 4, 4. Con sei cavi sul pannello (AM FI NV PS TU WZ) restano 9, 9, 4, 4. Gli spinotti cambiano le lettere, non le lunghezze: Rejewski può ignorarli e cercare solo i rotori.",
  "fonte_md": "**Fonti.** [Marian Rejewski](https://en.wikipedia.org/wiki/Marian_Rejewski); [Archivio polacco](https://aw.gov.pl/en/history/enigma-decryption/183,Enigma-decryption.pdf)."
 },
 "turing": {
  "epoca": "Le guerre mondiali",
  "titolo": "Turing e Bletchley Park",
  "data": "1939-1945",
  "luogo": "Bletchley Park, Inghilterra",
  "testo_md": "I tedeschi cambiano procedure e i metodi polacchi non bastano più. Alan Turing progetta una nuova macchina, la *Bombe*, migliorata da Gordon Welchman. La prima, *Victory*, arriva il 18 marzo 1940.\n\nIl metodo parte da una parola probabile, il **crib**: per esempio un termine dei bollettini meteo. Si fa scorrere sotto il testo cifrato e si scartano le posizioni in cui una lettera coinciderebbe con sé stessa. La macchina prova gli assetti rimasti.",
  "esempio_md": "**Esempio.** Cifrato `GSWUVPQTLVPRBTZPDPHJXK`, crib `previsione`. Le posizioni possibili sono 13. In quattro, la 2, la 6, la 7 e la 11, almeno una lettera coincide: impossibili. Ne restano 9. Quella giusta è la 5: il testo è `oggi previsione del tempo`.",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 21; [Bombe](https://en.wikipedia.org/wiki/Bombe)."
 },
 "eulero": {
  "epoca": "Strumenti matematici",
  "titolo": "Eulero e le potenze che tornano a 1",
  "data": "1763",
  "luogo": "Berlino e San Pietroburgo",
  "testo_md": "Leonhard Euler studia i resti delle potenze. Chiama in causa i numeri minori di n e **coprimi** con n, cioè senza divisori comuni oltre 1. Quanti sono si indica oggi con φ(n).\n\n**Teorema di Eulero.** Se a e n sono coprimi, allora a elevato a φ(n) dà resto 1 diviso n.\n\nPer un primo p vale φ(p) = p − 1. Per due primi diversi vale φ(pq) = (p − 1)(q − 1). Due secoli dopo, RSA nasce da qui.",
  "esempio_md": "**Esempio.** Modulo 10 i coprimi sono 1, 3, 7, 9, quindi φ(10) = 4. Infatti 7⁴ = 2401 dà resto 1. Allora la cifra finale di 7²⁰²⁶ è facile: 2026 = 4 × 506 + 2, quindi resta 7² = 49. La cifra è 9.",
  "approfondimento_md": "**Approfondimento.** Perché è vero? Si moltiplicano tutti i coprimi per a. Con a = 7, modulo 10: 1, 3, 7, 9 diventano 7, 1, 9, 3. Sono gli stessi numeri in altro ordine, quindi il prodotto P non cambia. Ma ogni fattore ha guadagnato un a, quindi a^φ(n) · P ≡ P (mod n). P è coprimo con n, si semplifica, e resta a^φ(n) ≡ 1 (mod n).",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 46-49; [Euler’s theorem](https://en.wikipedia.org/wiki/Euler%27s_theorem)."
 },
 "gauss": {
  "epoca": "Strumenti matematici",
  "titolo": "Gauss, le congruenze e l’inverso",
  "data": "1801",
  "luogo": "Germania",
  "testo_md": "Nelle *Disquisitiones Arithmeticae* Carl Friedrich Gauss dà forma moderna all’aritmetica dei resti. Due numeri sono **congruenti** modulo n se la loro differenza è un multiplo di n. Si scrive a ≡ b (mod n). Somme e prodotti funzionano come al solito, riducendo al resto.\n\nLa divisione no: serve l’**inverso**. L’inverso di a è il numero b per cui ab ≡ 1 (mod n). Esiste solo se a e n sono coprimi.",
  "esempio_md": "**Esempio.** Inverso di 7 modulo 120, con l’algoritmo di Euclide:\n\n1. 120 = 17 × 7 + 1.\n2. Quindi 1 = 120 − 17 × 7.\n3. Modulo 120 resta 1 ≡ −17 × 7. L’inverso è −17, cioè 103.\n4. Controllo: 7 × 103 = 721 = 6 × 120 + 1.",
  "approfondimento_md": "**Approfondimento.** Se a e n hanno un divisore comune d > 1, ogni multiplo di a ha resto divisibile per d. Il resto 1 non può uscire, quindi l’inverso non esiste. Se sono coprimi, l’identità di Bézout dà due interi x e y con ax + ny = 1: modulo n, x è l’inverso di a.",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 23-45; [Modular arithmetic](https://en.wikipedia.org/wiki/Modular_arithmetic)."
 },
 "shannon": {
  "epoca": "L’età digitale",
  "titolo": "Shannon e il segreto perfetto",
  "data": "1949",
  "luogo": "Stati Uniti",
  "testo_md": "Claude Shannon trasforma la crittografia da arte a scienza. Dimostra che la chiave usa e getta è inviolabile, e che ogni cifrario perfetto ha bisogno di una chiave casuale lunga almeno quanto il messaggio. Per i cifrari pratici indica due principi: **confusione**, legame complicato tra chiave e cifrato, e **diffusione**, ogni lettera in chiaro influenza molte lettere cifrate.",
  "esempio_md": "**Esempio.** Cifrato `DXFH`. Con la chiave QXKD si legge `nave`, con la chiave PGNT si legge `orso`. Per ogni parola di 4 lettere esiste una chiave che la produce. Chi intercetta non può scegliere.",
  "approfondimento_md": "**Approfondimento.** Segreto perfetto significa P(M | C) = P(M): vedere il cifrato C non cambia la probabilità di nessun messaggio M. Perché servono tante chiavi? Fissato C, ogni chiave lo decifra in un solo messaggio. Se le chiavi sono meno dei messaggi, qualche messaggio non esce mai: chi intercetta può escluderlo, e ha imparato qualcosa. Quindi le chiavi devono essere almeno quante i messaggi.",
  "fonte_md": "**Fonti.** [Communication Theory of Secrecy Systems](https://en.wikipedia.org/wiki/Communication_Theory_of_Secrecy_Systems); [One-time pad](https://en.wikipedia.org/wiki/One-time_pad)."
 },
 "diffie-hellman": {
  "epoca": "L’età digitale",
  "titolo": "Diffie e Hellman: accordarsi in pubblico",
  "data": "novembre 1976",
  "luogo": "Stanford, Stati Uniti",
  "testo_md": "Da Sparta a Enigma il problema è lo stesso: la chiave va consegnata in segreto. Whitfield Diffie e Martin Hellman mostrano come due persone possano crearne una parlando davanti a tutti. Usano l’**aritmetica dell’orologio**: si calcola e si tiene solo il resto della divisione. Elevare a potenza è facile, tornare indietro con numeri enormi è difficilissimo.",
  "esempio_md": "**Esempio.** Numeri pubblici: 23 e 5.\n\n1. Anna sceglie in segreto 4 e invia 5⁴ mod 23 = 4.\n2. Bruno sceglie in segreto 3 e invia 5³ mod 23 = 10.\n3. Anna calcola 10⁴ mod 23 = 18. Bruno calcola 4³ mod 23 = 18.\n\nLa chiave comune è 18, e nessuno l’ha mai trasmessa.",
  "attenzione_md": "**Attenzione.** Nei servizi segreti britannici Malcolm Williamson aveva trovato un metodo simile nel 1974. È rimasto segreto fino al 1997.",
  "approfondimento_md": "**Approfondimento.** Funziona perché (gᵃ)ᵇ = gᵃᵇ = (gᵇ)ᵃ, anche modulo p. Chi ascolta conosce p, g, gᵃ e gᵇ. Per ricavare a deve risolvere gᵃ ≡ A (mod p): è il **logaritmo discreto**. Nell’esempio basta provare le potenze di 5 modulo 23: 5, 2, 10, 4, e alla quarta si trova a = 4. Con primi di migliaia di bit nessuno conosce un metodo veloce su computer classici. Manca una cosa: sapere con chi si parla. Un intruso in mezzo può accordarsi con entrambi, perciò nella pratica si aggiungono firme digitali.",
  "fonte_md": "**Fonti.** [Diffie e Hellman, New Directions in Cryptography](https://ee.stanford.edu/~hellman/publications/24.pdf); [Schneier, 1998](https://www.schneier.com/essays/archives/1998/04/the_secret_story_of.html)."
 },
 "des": {
  "epoca": "L’età digitale",
  "titolo": "DES, il primo standard pubblico",
  "data": "1977",
  "luogo": "Stati Uniti",
  "testo_md": "Le banche e gli uffici hanno bisogno di un cifrario comune. Il governo americano adotta il DES, nato in IBM. Lavora su blocchi di 64 bit, li mescola per 16 giri e usa una chiave di 56 bit. L’algoritmo è pubblico, come voleva Kerckhoffs.\n\nLa chiave però è corta, e i critici lo dicono subito. Nel 1998 una macchina da meno di 250.000 dollari la trova in 56 ore. Lo standard è ritirato nel 2005.",
  "esempio_md": "**Esempio.** Le chiavi sono 2⁵⁶ = 72.057.594.037.927.936. A 90 miliardi di prove al secondo servono circa 9,3 giorni per provarle tutte, 4,6 in media.",
  "fonte_md": "**Fonti.** [FIPS 46, 1977](https://nvlpubs.nist.gov/nistpubs/Legacy/FIPS/fipspub46.pdf); [storia del DES, NIST](https://nvlpubs.nist.gov/nistpubs/sp958-lide/html/250-253.html); [EFF DES cracker](https://en.wikipedia.org/wiki/EFF_DES_cracker); [ritiro, NIST](https://www.nist.gov/news-events/news/2005/06/nist-withdraws-outdated-data-encryption-standard)."
 },
 "rsa": {
  "epoca": "L’età digitale",
  "titolo": "RSA, la chiave che si può pubblicare",
  "data": "1977, articolo nel 1978",
  "luogo": "MIT, Stati Uniti",
  "testo_md": "Ron Rivest, Adi Shamir e Leonard Adleman usano **due chiavi**. Quella pubblica chiude, quella privata apre. Chiunque può scrivere a Bruno, solo Bruno legge.\n\nLa sicurezza sta in una domanda: moltiplicare due numeri primi è facile, ma risalire ai due primi dal prodotto? Con numeri piccoli si fa a mente. Con i 2048 bit usati oggi, ricavare la chiave privata da quella pubblica è in pratica impossibile per chi non conosce i due primi.",
  "esempio_md": "**Esempio.**\n\n1. Bruno sceglie p = 3 e q = 11. Calcola n = 33 e (3 − 1) × (11 − 1) = 20.\n2. Sceglie e = 3 e trova d = 7, perché 3 × 7 = 21 dà resto 1 diviso 20.\n3. Pubblica 33 e 3. Tiene segreto 7.\n4. Anna invia la lettera e, cioè 4: 4³ = 64, mod 33 = 31.\n5. Bruno calcola 31⁷ mod 33 = 4: è la e.",
  "attenzione_md": "**Attenzione.** Clifford Cocks, nei servizi britannici, aveva descritto un sistema simile nel 1973, segreto fino al 1997. Il numero RSA più grande fattorizzato in pubblico al 2020 ha 829 bit.",
  "approfondimento_md": "**Approfondimento: perché funziona.** Si sceglie d inverso di e modulo φ(n), quindi ed = 1 + kφ(n) per un intero k. Decifrare dà:\n\nMᵉᵈ = M · (M^φ(n))ᵏ ≡ M · 1ᵏ = M (mod n)\n\nIl passaggio centrale è il teorema di Eulero, valido se M e n sono coprimi. Se M è multiplo di p, il risultato vale lo stesso: modulo p entrambi i lati sono 0, modulo q si usa il teorema con q, e insieme danno l’uguaglianza modulo n = pq.\n\n**Esempio più grande.** Con p = 11 e q = 13 si ha n = 143 e φ(n) = 120. Si prende e = 7, il cui inverso è d = 103. Per M = 4: 4⁷ = 16.384 ≡ 82 (mod 143). Per tornare indietro si calcola 82¹⁰³ a quadrati successivi: 103 = 64 + 32 + 4 + 2 + 1. Le potenze 82¹, 82², 82⁴, 82³², 82⁶⁴ danno resti 82, 3, 9, 3, 9. Il loro prodotto è ≡ 4: messaggio ritrovato.\n\n**Dove sta la sicurezza.** Chi conosce φ(n) trova d con Euclide in un attimo. Ma per avere φ(n) bisogna, in sostanza, fattorizzare n. Nella pratica al messaggio si aggiunge anche una parte casuale: la versione qui sopra cifra lo stesso M sempre nello stesso modo.",
  "fonte_md": "**Fonti.** Dispensa MATH 2027, p. 51-55; [RSA cryptosystem](https://en.wikipedia.org/wiki/RSA_cryptosystem)."
 },
 "curve-ellittiche": {
  "epoca": "L’età digitale",
  "titolo": "Curve ellittiche",
  "data": "1985",
  "luogo": "Stati Uniti",
  "testo_md": "Neal Koblitz e Victor Miller, ognuno per conto suo, propongono di sostituire le potenze con i punti di una curva. Si parte da un punto G e lo si somma a sé stesso tante volte. Andare avanti è facile, scoprire quante volte è difficilissimo.\n\nIl vantaggio è la misura: una chiave di 256 bit protegge circa come una RSA di 3072 bit. Perfetto per telefoni e carte. L’uso si diffonde dal 2004.",
  "esempio_md": "**Esempio.** Curva y² = x³ + 2x + 2, resti modulo 17, punto G = (5, 1).\n\n1. Anna sceglie 3 e invia 3G = (10, 6).\n2. Bruno sceglie 7 e invia 7G = (0, 6).\n3. Anna calcola 3 volte (0, 6), Bruno 7 volte (10, 6). Entrambi ottengono (6, 3).",
  "approfondimento_md": "**Approfondimento.** Per raddoppiare un punto (x, y) si prende la tangente alla curva y² = x³ + ax + b. Pendenza: λ = (3x² + a) / 2y. Nuovo punto: x’ = λ² − 2x, y’ = λ(x − x’) − y. Le divisioni sono prodotti per l’inverso.\n\nPer G = (5, 1), modulo 17: 3 × 25 + 2 = 77 ≡ 9, l’inverso di 2 è 9, quindi λ = 81 ≡ 13. Allora x’ = 169 − 10 = 159 ≡ 6 e y’ = 13 × (5 − 6) − 1 = −14 ≡ 3. Dunque 2G = (6, 3). Qui 19G è lo zero della somma, quindi 3 × 7 = 21 volte G equivale a 2G: ecco la chiave comune dell’esempio.",
  "fonte_md": "**Fonte.** [Elliptic-curve cryptography](https://en.wikipedia.org/wiki/Elliptic-curve_cryptography)."
 },
 "aes": {
  "epoca": "L’età digitale",
  "titolo": "AES, lo standard di oggi",
  "data": "26 novembre 2001",
  "luogo": "Belgio e Stati Uniti",
  "testo_md": "Per sostituire il DES gli Stati Uniti aprono una gara mondiale. Quindici candidati, discussi in pubblico. Vince Rijndael, dei belgi Joan Daemen e Vincent Rijmen. AES lavora su blocchi di 128 bit con chiavi di 128, 192 o 256 bit.\n\nÈ simmetrico e veloce. Spesso lavora in coppia: un metodo a chiave pubblica concorda la chiave, AES cifra i dati.",
  "esempio_md": "**Esempio.** La diffusione di Shannon in azione. Chiave `000102030405060708090a0b0c0d0e0f`, due blocchi diversi per un solo bit:\n\n```\n00112233445566778899aabbccddeeff  →  69c4e0d86a7b0430d8cdb78070b4c55a\n00112233445566778899aabbccddeefe  →  c32d9c183e5b132e3e43fd740aa1290f\n```\n\nCambia un bit in ingresso, ne cambiano 62 su 128 in uscita.",
  "fonte_md": "**Fonti.** [Sviluppo di AES, NIST](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development); [FIPS 197](https://csrc.nist.gov/pubs/fips/197/final-%281%29)."
 },
 "post-quantistica": {
  "epoca": "L’età digitale",
  "titolo": "Crittografia post-quantistica",
  "data": "13 agosto 2024",
  "luogo": "collaborazione mondiale",
  "testo_md": "Nel 1994 Peter Shor scopre un algoritmo che, su un computer quantistico abbastanza grande, romperebbe RSA, Diffie-Hellman e curve ellittiche. Una macchina così oggi non esiste. Ma chi registra messaggi adesso potrebbe leggerli domani.\n\nNel 2024 il NIST pubblica i primi tre standard pensati per resistere: FIPS 203 per concordare chiavi, FIPS 204 e FIPS 205 per le firme digitali. Altri sono in preparazione. I primi due si basano sui **reticoli**: equazioni con piccoli errori aggiunti apposta.",
  "esempio_md": "**Esempio giocattolo.** Tutto modulo 23. Il segreto è (4, 9). Bruno pubblica tre righe, ognuna con un errore di 1 in più o in meno:\n\n```\n2 × 4 + 7 × 9 + 1 = 72  →   3\n5 × 4 + 3 × 9 − 1 = 46  →   0\n8 × 4 + 1 × 9 + 1 = 42  →  19\n```\n\nAnna vuole inviare il bit 1. Somma la prima e la terza riga, (10, 8) e 22, poi aggiunge 11, circa metà di 23. Invia (10, 8) e 10. Bruno calcola 10 − (10 × 4 + 8 × 9) = −102, che modulo 23 fa 13. È vicino a 11 e lontano da 0: il bit è 1.",
  "attenzione_md": "**Attenzione.** Tre righe e numeri piccoli si rompono a mano. Gli standard usano centinaia di dimensioni.",
  "fonte_md": "**Fonti.** [Standard post-quantistici del NIST](https://en.wikipedia.org/wiki/NIST_Post-Quantum_Cryptography_Standardization); [stato a ottobre 2026](https://qdaycountdown.com/trackers/nist-post-quantum-standards/); [algoritmo di Shor](https://en.wikipedia.org/wiki/Shor%27s_algorithm)."
 }
};
