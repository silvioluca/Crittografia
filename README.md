# Storia della crittografia

Sito statico: HTML, CSS e JavaScript. Nessun server, nessuna libreria, nessuna richiesta a siti esterni. Si apre anche con doppio clic su `index.html`.

- `index.html`: pagina
- `css/stile.css`: struttura comune e aspetto di ogni epoca
- `js/tappe.js`: le nove tappe illustrate e l'ordine delle schede
- `js/testi.js`: testi, generati da `strumenti/tappe.json`
- `js/disegni.js`: illustrazioni
- `js/interattivi/`: scitala, Cesare, frequenze, Alberti, Vigenère, griglia, Enigma, RSA
- `font/`: caratteri, licenza SIL Open Font License 1.1

Cambiare un testo: modificare `strumenti/tappe.json`, poi `python3 strumenti/costruisci-testi.py strumenti/tappe.json` dalla cartella del sito.

GitHub Pages: Settings, Pages, "Deploy from a branch", ramo principale, cartella `/ (root)`.
