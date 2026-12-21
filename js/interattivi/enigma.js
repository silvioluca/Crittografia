/* Simulatore Enigma I (Wehrmacht, 3 rotori) – elemento <enigma-simulatore>.
   Uso:  <script src="enigma.js" defer></script>  <enigma-simulatore testo="ENIGMA"></enigma-simulatore>
   Stile: carattere e colore del testo sono ereditati dalla pagina; il resto si cambia con le
   variabili --ci-* elencate all'inizio di CSS. Nessuna dipendenza, nessun server. */
(function (root) {
  "use strict";

  /* ---------- Logica della macchina (senza interfaccia, provabile da sola) ---------- */
  const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const n = c => AZ.indexOf(c), L = i => AZ[mod(i)];
  function mod(i) { return ((i % 26) + 26) % 26; }

  // Cablaggi: contatto destro A..Z -> contatto sinistro. "tacca": lettera in finestra
  // che, al tasto successivo, fa avanzare il rotore alla sua sinistra.
  const ROTORI = {
    I:   { fili: "EKMFLGDQVZNTOWYHXUSPAIBRCJ", tacca: "Q" },
    II:  { fili: "AJDKSIRUXBLHWTMCQGZNPYFVOE", tacca: "E" },
    III: { fili: "BDFHJLCPRTXVZNYEIWGAKMUSQO", tacca: "V" },
    IV:  { fili: "ESOVPZJAYQUIRHXLNFTGKDCMWB", tacca: "J" },
    V:   { fili: "VZBRGITYUPSDNHLXAWMJQOFECK", tacca: "Z" }
  };
  const RIFLETTORI = {
    A: "EJMZALYXVBWFCRQUONTSPIKHGD",
    B: "YRUHQSLDPXNGOKMIEBFZCWVJAT",
    C: "FVPJIAOYEDRZXWGCTKUQSBNMHL"
  };

  const pulisci = t => t.normalize("NFD").toUpperCase().replace(/[^A-Z]/g, "");

  class Enigma {
    // Ordine sempre come si guarda la macchina: sinistro, centrale, destro.
    constructor({ rotori = ["I", "II", "III"], riflettore = "B", anelli = "AAA", posizione = "AAA", spinotti = "" } = {}) {
      this.rotori = [...rotori];
      this.riflettore = riflettore;
      this.anelli = [...anelli].map(n);
      this.pos = [...posizione].map(n);
      this.spine = [...AZ].map((_, i) => i);
      for (const c of spinotti.split(/\s+/).filter(Boolean)) this.collega(n(c[0]), n(c[1]));
    }
    get finestra() { return this.pos.map(L).join(""); }
    collega(a, b) {
      this.scollega(a); this.scollega(b);
      this.spine[a] = b; this.spine[b] = a;
    }
    scollega(a) { const b = this.spine[a]; this.spine[a] = a; this.spine[b] = b; }
    coppie() { return this.spine.flatMap((b, a) => a < b ? [L(a) + L(b)] : []); }

    // I rotori si muovono PRIMA che passi la corrente. Il centrale avanza quando il destro è
    // sulla tacca, ma anche quando è lui stesso sulla propria: è il doppio passo.
    avanza() {
      const inTacca = i => L(this.pos[i]) === ROTORI[this.rotori[i]].tacca;
      const centrale = inTacca(1), destro = inTacca(2);
      const mossi = [centrale, centrale || destro, true];
      mossi.forEach((m, i) => { if (m) this.pos[i] = mod(this.pos[i] + 1); });
      return { mossi, doppio: centrale };
    }
    scarto(i) { return this.pos[i] - this.anelli[i]; }
    // Percorso a rotori fermi: righe (0-25) toccate dal segnale, in ordine.
    percorso(tasto) {
      const righe = [tasto, this.spine[tasto]];
      let x = righe[1];
      const va = i => { const s = this.scarto(i); x = mod(n(ROTORI[this.rotori[i]].fili[mod(x + s)]) - s); righe.push(x); };
      const torna = i => { const s = this.scarto(i); x = mod(ROTORI[this.rotori[i]].fili.indexOf(L(x + s)) - s); righe.push(x); };
      va(2); va(1); va(0);
      x = n(RIFLETTORI[this.riflettore][x]); righe.push(x);
      torna(0); torna(1); torna(2);
      righe.push(this.spine[x]);
      return righe; // [tasto, spine, R, M, L, riflettore, L, M, R, lampada]
    }
    premi(lettera) {
      const passo = this.avanza(), righe = this.percorso(n(lettera));
      return { entra: lettera, esce: L(righe[9]), righe, ...passo };
    }
    cifra(testo) { return [...pulisci(testo)].map(c => this.premi(c).esce).join(""); }
  }

  const api = { Enigma, ROTORI, RIFLETTORI };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (!root.customElements) return;
  root.EnigmaSim = api;

  /* ---------- Interfaccia ---------- */
  const TASTI = ["QWERTZUIO", "ASDFGHJK", "PYXCVBNML"];
  const NOMI = ["sinistro", "centrale", "destro"];
  const ESEMPI = [
    { nome: "Prova di base", rotori: ["I", "II", "III"], riflettore: "B", anelli: "AAA", posizione: "AAA", spinotti: "", testo: "AAAAA",
      nota: "Cinque volte la stessa lettera: escono cinque lettere diverse, BDZGO." },
    { nome: "Il doppio passo", rotori: ["I", "II", "III"], riflettore: "B", anelli: "AAA", posizione: "ADU", spinotti: "", testo: "AAAA",
      nota: "Batti una lettera alla volta e guarda le finestre: ADU, ADV, AEW, BFX, BFY. Il rotore centrale scatta due volte di seguito." },
    { nome: "Messaggio di prova del 1930", rotori: ["II", "I", "III"], riflettore: "A", anelli: "XMV", posizione: "ABL", spinotti: "AM FI NV PS TU WZ",
      testo: "GCDSEAHUGWTQGRKVLFGXUCALXVYMIGMMNMFDXTGNVHVRMMEVOUYFZSLRHDRRXFJWCFHUHMUNZEFRDISIKBGPMYVXUZ",
      nota: "In chiaro parla di una colonna di fanteria nemica avvistata tra Bärwalde e Neustadt. La X fa da punto, la Q sta per CH." },
    { nome: "Messaggio militare del 1941", rotori: ["II", "IV", "V"], riflettore: "B", anelli: "BUL", posizione: "BLA", spinotti: "AV BS CG DL FU HZ IN KM OW RX",
      testo: "EDPUDNRGYSZRCXNUYTPOMRMBOFKTBZREZKMLXLVEFGUEY",
      nota: "Comincia con AUFKLXABTEILUNG, cioè reparto esplorante. Il nome del luogo è ripetuto per evitare errori." }
  ];

  const CSS = `
:host{
  --_avanti:var(--ci-accento,#b4451f);      /* segnale all'andata */
  --_ritorno:var(--ci-accento-2,#1f6f7a);   /* segnale al ritorno */
  --_su-accento:var(--ci-su-accento,#fff);  /* testo sopra i due accenti */
  --_lampada:var(--ci-lampada,#ffd45c);
  --_bordo:var(--ci-bordo,color-mix(in srgb,currentColor 28%,transparent));
  --_velo:var(--ci-velo,color-mix(in srgb,currentColor 6%,transparent));
  --_raggio:var(--ci-raggio,6px);
  --_mono:var(--ci-mono,ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace);
  display:block;container-type:inline-size;font-size:1rem;line-height:1.5}
*{box-sizing:border-box;min-width:0}
h3{font:inherit;font-weight:700;font-size:1.15em;margin:0 0 .5em}
p{margin:0 0 .7em;max-width:68ch}
button,select,textarea{font:inherit;color:inherit;background:transparent;border:1px solid var(--_bordo);border-radius:var(--_raggio);min-height:44px;padding:.35em .8em}
select{background:var(--_velo);width:100%}option{color:#111;background:#fff}
button{cursor:pointer}button:hover{background:var(--_velo)}button:disabled{opacity:.45;cursor:default}
:focus-visible{outline:3px solid var(--_ritorno);outline-offset:2px}
.forte{background:var(--_avanti);border-color:var(--_avanti);color:var(--_su-accento)}.forte:hover{background:var(--_avanti);filter:brightness(1.1)}
section{margin-bottom:1.8em}
.rotori{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:520px}
.rotore{border:1px solid var(--_bordo);border-radius:var(--_raggio);padding:8px;text-align:center;background:var(--_velo)}
.rotore>small{display:block;font-size:.85em}
.fin{font-family:var(--_mono);line-height:1.25;margin:2px 0}
.fin span{display:block;opacity:.55}.fin b{display:block;font-size:1.9em;border:1px solid var(--_bordo);border-radius:4px;margin:2px auto;width:1.7em}
.fin.mosso b{border-color:var(--_avanti);box-shadow:0 0 0 2px var(--_avanti)}
.pm{display:flex;gap:6px}.pm button{flex:1;padding:0}
.riga{display:flex;flex-wrap:wrap;gap:10px;align-items:end}
.passo{min-height:3em;margin:.7em 0 0}
.tastiera{display:grid;gap:6px;max-width:520px}
.tastiera>div{display:flex;justify-content:center;gap:clamp(3px,1cqw,8px)}
.tastiera>div>*{flex:0 1 48px;aspect-ratio:1;min-height:0;padding:0;border-radius:50%;display:grid;place-content:center;font-weight:700}
.lampade>div>span{border:1px solid var(--_bordo);opacity:.75}
.lampade .accesa{background:var(--_lampada);color:#241a00;opacity:1;border-color:#241a00;box-shadow:0 0 18px var(--_lampada)}
.lampade{margin-bottom:14px}
.tasti button.giu{background:var(--_avanti);color:var(--_su-accento)}
.spine>div>button{border-radius:var(--_raggio);line-height:1.1;font-weight:400}
.spine button i{display:block;font-style:normal;font-size:.8em;font-weight:700}
.spine button.usata{background:var(--_velo);border-color:currentColor}.spine button.scelta{background:var(--_ritorno);color:var(--_su-accento)}
svg{display:block;width:100%;overflow:visible}
svg text{fill:currentColor;font:11px var(--_mono);text-anchor:middle;dominant-baseline:central}
svg .testa{font-size:13px;font-weight:600;font-family:inherit}
svg rect{fill:var(--_velo);stroke:var(--_bordo)}
.filo{fill:none;stroke:currentColor;opacity:.17}
.and,.rit{fill:none;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.and{stroke:var(--_avanti)}.rit{stroke:var(--_ritorno)}
circle.a{fill:var(--_avanti)}circle.r{fill:var(--_ritorno)}svg text.su{fill:var(--_su-accento);font-weight:700}
.anima{stroke-dasharray:1;animation:corri .45s linear both}.rit.anima{animation-delay:.45s}
@keyframes corri{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){.anima{animation:none}}
ol.tappe{list-style:none;padding:0;margin:.9em 0;display:flex;flex-wrap:wrap;gap:6px}
.tappe li{border:1px solid var(--_bordo);border-radius:var(--_raggio);padding:.2em .6em;font-size:.9em}
.tappe b{font-family:var(--_mono)}.tappe .a{border-color:var(--_avanti)}.tappe .r{border-color:var(--_ritorno)}
.nastro{font-family:var(--_mono);overflow-wrap:anywhere;margin:0 0 .5em}
dl{margin:0 0 1em}dt{font-size:.9em}dd{margin:0 0 .4em;font-family:var(--_mono);font-size:1.1em;overflow-wrap:anywhere;min-height:1.5em}
textarea{width:100%;min-height:76px;display:block;margin:.3em 0 .7em;font-family:var(--_mono);resize:vertical}
label{display:block}label>span{display:block;font-size:.9em;margin-bottom:.2em}
.imposta{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin-bottom:1.2em}
details{border-top:1px solid var(--_bordo);padding:.4em 0}summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center}summary::before{content:"+";width:1.2em}details[open]>summary::before{content:"–"}
.due{display:grid;gap:0 36px}@container(min-width:900px){.due{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}`;

  const opz = (voci, scelta) => voci.map(v => `<option${v === scelta ? " selected" : ""}>${v}</option>`).join("");
  const griglia = (cls, f) => `<div class="tastiera ${cls}">${TASTI.map(r => `<div>${[...r].map(f).join("")}</div>`).join("")}</div>`;

  const HTML = `<style>${CSS}</style>
<div class="due"><div>
<section aria-label="Rotori">
  <h3>Rotori</h3>
  <div class="rotori">${[0, 1, 2].map(i => `<div class="rotore"><small>${NOMI[i]} <b data-tipo="${i}"></b></small>
    <div class="fin" data-fin="${i}"><span></span><b></b><span></span></div>
    <div class="pm"><button data-gira="${i},-1" aria-label="Rotore ${NOMI[i]} indietro">−</button><button data-gira="${i},1" aria-label="Rotore ${NOMI[i]} avanti">+</button></div></div>`).join("")}</div>
  <p class="passo" aria-live="polite"></p>
</section>
<section class="macchina">
  <h3>Lampade</h3>
  ${griglia("lampade", c => `<span data-lampada="${c}">${c}</span>`)}
  <h3>Tastiera</h3>
  ${griglia("tasti", c => `<button data-tasto="${c}">${c}</button>`)}
</section>
</div><div>
<section>
  <h3>Testo</h3>
  <dl aria-live="polite"><dt>Battuto</dt><dd class="in"></dd><dt>Letto sulle lampade</dt><dd class="out"></dd></dl>
  <div class="riga"><button data-fa="annulla">Annulla l’ultima</button><button data-fa="inizio">Riporta all’inizio</button><button data-fa="decifra">Decifra il risultato</button></div>
</section>
<section>
  <label><span>Testo da battere (solo le lettere A-Z; gli accenti cadono)</span><textarea id="coda" spellcheck="false" autocapitalize="characters"></textarea></label>
  <div class="riga"><button class="forte" data-fa="una">Batti una lettera</button><button data-fa="tutte">Batti tutto</button></div>
</section>
<section>
  <label><span>Carica un esempio</span><select id="esempio"><option value="">Scegli…</option>${ESEMPI.map((e, i) => `<option value="${i}">${e.nome}</option>`).join("")}</select></label>
  <p class="nota" aria-live="polite" style="margin-top:.6em"></p>
</section>
</div></div>
<section>
  <h3>Il percorso del segnale</h3>
  <p>La corrente entra da destra, attraversa spinotti e rotori, rimbalza sul riflettore e torna indietro per un’altra strada.</p>
  <svg role="img" aria-label="Schema del percorso del segnale; le stesse tappe sono elencate sotto"></svg>
  <ol class="tappe"></ol>
</section>
<section>
  <h3>Pannello a spinotti</h3>
  <p>Tocca due lettere per scambiarle. Tocca una lettera già collegata per staccarla.</p>
  ${griglia("spine", c => `<button data-spina="${c}"></button>`)}
  <p class="coppie" aria-live="polite" style="margin-top:.7em"></p>
</section>
<section>
  <h3>Impostazioni interne</h3>
  <div class="imposta">${[0, 1, 2].map(i => `<label><span>Rotore ${NOMI[i]}</span><select id="tipo${i}" data-sceltatipo="${i}">${opz(Object.keys(ROTORI))}</select></label>`).join("")}
  ${[0, 1, 2].map(i => `<label><span>Anello ${NOMI[i]}</span><select id="anello${i}" data-anello="${i}">${opz([...AZ])}</select></label>`).join("")}
  <label><span>Riflettore</span><select id="riflettore">${opz(Object.keys(RIFLETTORI))}</select></label></div>
  <p>Ogni modifica a rotori, anelli o spinotti fissa un nuovo inizio e svuota il testo.</p>
</section>
<section>
  <details open><summary>Come funziona</summary>
    <p>Premi un tasto: prima scatta il rotore destro, poi passa la corrente e si accende una lampada. Il rotore si è mosso, quindi il circuito è cambiato, e la stessa lettera la volta dopo diventa un’altra.</p>
    <p>Il riflettore rimanda il segnale lungo un filo diverso. Per questo chi riceve usa la stessa macchina, con le stesse impostazioni, e ribattendo il testo cifrato ritrova quello in chiaro. Per lo stesso motivo nessuna lettera può mai diventare sé stessa: una comodità che si rivelò un punto debole.</p>
    <p>Con tre rotori scelti fra cinque e dieci cavi le regolazioni di partenza sono circa 159 miliardi di miliardi. Quasi tutte vengono dal pannello a spinotti.</p></details>
  <details><summary>Il doppio passo</summary>
    <p>Ogni rotore ha una tacca. Quando il destro ci arriva, al tasto successivo trascina il centrale. Se però è il centrale a trovarsi sulla propria tacca, al tasto dopo scatta di nuovo insieme al sinistro. Muove quindi due volte di fila, e il ciclo completo si accorcia da 17.576 a 16.900 posizioni.</p></details>
  <details open><summary>Chi la violò: prima i polacchi, poi Bletchley Park</summary>
    <p>Alla fine del 1932 il matematico polacco Marian Rejewski ricostruì i cablaggi interni della macchina militare senza averla mai vista. Usò la teoria delle permutazioni e alcune chiavi procurate dai servizi francesi. Con Jerzy Różycki e Henryk Zygalski trovò i metodi per ricavare le chiavi del giorno; nel 1938 arrivò la «bomba», una macchina che le cercava da sola.</p>
    <p>Il 25 luglio 1939, poche settimane prima dell’invasione, i polacchi consegnarono tutto a francesi e britannici. Da lì partì il lavoro di Bletchley Park, dove Alan Turing progettò una nuova macchina, la «bombe», perfezionata da Gordon Welchman.</p></details>
</section>`;

  class EnigmaSimulatore extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const s = this.attachShadow({ mode: "open" });
      s.innerHTML = HTML;
      this.$ = q => s.querySelector(q); this.$$ = q => [...s.querySelectorAll(q)];
      this.m = new Enigma(); this.scelta = null;
      this.azzera();
      s.addEventListener("click", e => this.clic(e));
      s.addEventListener("change", e => this.cambio(e.target));
      // Tastiera fisica: solo quando il fuoco è già su un tasto della macchina.
      this.$(".macchina").addEventListener("keydown", e => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
        if (/^[a-z]$/i.test(e.key)) { e.preventDefault(); this.batti(e.key.toUpperCase()); }
        else if (e.key === "Backspace") { e.preventDefault(); this.annulla(); }
      });
      this.oss = new ResizeObserver(() => this.schema(false));
      this.oss.observe(this.$("svg"));
      const t = pulisci(this.getAttribute("testo") || "");
      if (t) this.battiTutto(t); else this.mostra();
    }
    azzera() { this.inizio = [...this.m.pos]; this.storia = []; }
    batti(c, disegna = true) {
      const prima = [...this.m.pos];
      this.storia.push({ prima, ...this.m.premi(c) });
      if (disegna) this.mostra(true);
    }
    battiTutto(t) { for (const c of t) this.batti(c, false); this.mostra(true); }
    annulla() { const u = this.storia.pop(); if (u) { this.m.pos = u.prima; this.mostra(); } }
    ricomincia() { this.m.pos = [...this.inizio]; this.storia = []; }

    clic(e) {
      const b = e.target.closest("button"); if (!b) return;
      const d = b.dataset, coda = this.$("#coda");
      if (d.tasto) this.batti(d.tasto);
      else if (d.gira) {
        const [i, v] = d.gira.split(",").map(Number);
        this.m.pos[i] = mod(this.m.pos[i] + v); this.azzera(); this.mostra();
      } else if (d.spina) this.spina(n(d.spina));
      else if (d.fa === "annulla") this.annulla();
      else if (d.fa === "inizio") { this.ricomincia(); this.mostra(); }
      else if (d.fa === "decifra") { const t = this.uscita(); this.ricomincia(); this.battiTutto(t); }
      else {
        const t = pulisci(coda.value); if (!t) { coda.focus(); return; }
        if (d.fa === "una") { coda.value = t.slice(1); this.batti(t[0]); }
        else { coda.value = ""; this.battiTutto(t); }
      }
    }
    spina(i) {
      if (this.m.spine[i] !== i) { this.m.scollega(i); this.scelta = null; this.azzera(); }
      else if (this.scelta === null) this.scelta = i;
      else if (this.scelta === i) this.scelta = null;
      else { this.m.collega(this.scelta, i); this.scelta = null; this.azzera(); }
      this.mostra();
    }
    cambio(el) {
      const d = el.dataset, m = this.m;
      if (d.sceltatipo) {
        const i = +d.sceltatipo, gia = m.rotori.indexOf(el.value);
        if (gia >= 0) m.rotori[gia] = m.rotori[i]; // lo stesso rotore non può stare in due posti
        m.rotori[i] = el.value;
      } else if (d.anello) m.anelli[+d.anello] = n(el.value);
      else if (el.id === "riflettore") m.riflettore = el.value;
      else if (el.id === "esempio" && el.value !== "") {
        const x = ESEMPI[el.value];
        this.m = new Enigma(x); this.scelta = null;
        this.$("#coda").value = x.testo; this.$(".nota").textContent = x.nota;
      } else return;
      this.azzera(); this.mostra();
    }
    uscita() { return this.storia.map(x => x.esce).join(""); }

    mostra(anima = false) {
      const m = this.m, u = this.storia.at(-1), a5 = t => t.replace(/(.{5})(?=.)/g, "$1 ");
      this.$$("[data-fin]").forEach((f, i) => {
        const [su, c, giu] = f.children;
        su.textContent = L(m.pos[i] - 1); c.textContent = L(m.pos[i]); giu.textContent = L(m.pos[i] + 1);
        f.classList.toggle("mosso", !!u && u.mossi[i]);
        this.$(`[data-tipo="${i}"]`).textContent = m.rotori[i];
        this.$(`#tipo${i}`).value = m.rotori[i]; this.$(`#anello${i}`).value = L(m.anelli[i]);
      });
      this.$("#riflettore").value = m.riflettore;
      this.$(".passo").textContent = !u ? "Finestre pronte. Premi un tasto."
        : u.doppio ? "Doppio passo: il rotore centrale era sulla sua tacca, quindi sono scattati tutti e tre."
        : u.mossi[1] ? "Il destro era sulla tacca e ha trascinato il centrale."
        : "È scattato solo il rotore destro.";
      this.$$("[data-lampada]").forEach(x => x.classList.toggle("accesa", !!u && x.dataset.lampada === u.esce));
      this.$$("[data-tasto]").forEach(x => x.classList.toggle("giu", !!u && x.dataset.tasto === u.entra));
      this.$(".in").textContent = a5(this.storia.map(x => x.entra).join(""));
      this.$(".out").textContent = a5(this.uscita());
      for (const f of ["annulla", "inizio", "decifra"]) this.$(`[data-fa="${f}"]`).disabled = !u;
      this.$$("[data-spina]").forEach(b => {
        const i = n(b.dataset.spina), j = m.spine[i];
        b.innerHTML = j === i ? L(i) : `${L(i)}<i>${L(j)}</i>`;
        b.className = j !== i ? "usata" : this.scelta === i ? "scelta" : "";
        b.setAttribute("aria-label", j !== i ? `${L(i)} collegata a ${L(j)}, stacca` : `Collega ${L(i)}`);
        b.setAttribute("aria-pressed", String(this.scelta === i));
      });
      const cp = m.coppie();
      this.$(".coppie").textContent = this.scelta !== null ? `Ora scegli la lettera da scambiare con ${L(this.scelta)}.`
        : cp.length ? `Cavi inseriti: ${cp.length} (${cp.join(" ")}). In guerra se ne usavano di solito dieci.` : "Nessun cavo inserito.";
      this.tappe(u); this.schema(anima);
    }
    tappe(u) {
      const el = this.$(".tappe"); if (!u) { el.innerHTML = ""; return; }
      const r = u.righe, m = this.m, c = (i, riga) => L(riga + m.scarto(i));
      const v = [["", "Tasto", L(r[0])], ["a", "Spinotti", `${L(r[0])}→${L(r[1])}`],
        ...[2, 1, 0].map((i, k) => ["a", `Rotore ${m.rotori[i]}`, `${c(i, r[k + 1])}→${c(i, r[k + 2])}`]),
        ["", "Riflettore", `${L(r[4])}→${L(r[5])}`],
        ...[0, 1, 2].map((i, k) => ["r", `Rotore ${m.rotori[i]}`, `${c(i, r[k + 5])}→${c(i, r[k + 6])}`]),
        ["r", "Spinotti", `${L(r[8])}→${L(r[9])}`], ["", "Lampada", L(r[9])]];
      el.innerHTML = v.map(([k, t, x]) => `<li class="${k}">${t} <b>${x}</b></li>`).join("");
    }
    schema(anima) {
      const svg = this.$("svg"), W = Math.round(svg.clientWidth); if (!W) return;
      const m = this.m, u = this.storia.at(-1), rh = 17, top = 26, H = top + 26 * rh + 4;
      const g = W < 520 ? 7 : 22, tasti = 20, bw = (W - tasti - 5 * g) / 5, lt = 10; // lt: centro delle lettere dal bordo
      const X = i => i * (bw + g), Y = r => top + r * rh + rh / 2;
      const testo = (x, y, t, c = "") => `<text x="${x}" y="${y}" class="${c}">${t}</text>`;
      // colonne: 0 riflettore, 1-3 rotori, 4 spinotti
      const stretta = W < 520, nomi = [stretta ? `Rif. ${m.riflettore}` : `Riflettore ${m.riflettore}`, ...m.rotori.map(r => stretta ? r : `Rotore ${r}`), stretta ? "Spin." : "Spinotti"];
      const scarti = [0, m.scarto(0), m.scarto(1), m.scarto(2), 0];
      const sin = i => X(i) + 2 * lt, des = i => X(i) + bw - 2 * lt;
      const arco = (a, b) => { const x = des(0), p = x - Math.max(10, (x - X(0) - 6) * Math.abs(a - b) / 25) * 1.3; return `M${x} ${Y(a)}C${p} ${Y(a)} ${p} ${Y(b)} ${x} ${Y(b)}`; };
      let s = "", fili = "";
      nomi.forEach((nome, i) => {
        s += `<rect x="${X(i)}" y="${top - 2}" width="${bw}" height="${26 * rh + 4}" rx="4"/>` + testo(X(i) + bw / 2, 10, nome, "testa");
        for (let r = 0; r < 26; r++) {
          const c = L(r + scarti[i]);
          s += testo(X(i) + bw - lt, Y(r), c); if (i) s += testo(X(i) + lt, Y(r), c);
          if (!i) { const o = n(RIFLETTORI[m.riflettore][r]); if (o > r) fili += arco(r, o); }
          else { const o = i === 4 ? m.spine[r] : mod(n(ROTORI[m.rotori[i - 1]].fili[mod(r + scarti[i])]) - scarti[i]); fili += `M${des(i)} ${Y(r)}L${sin(i)} ${Y(o)}`; }
        }
      });
      for (let r = 0; r < 26; r++) s += testo(W - 8, Y(r), AZ[r]);
      s += `<path class="filo" d="${fili}"/>`;
      if (u) {
        const r = u.righe, col = [4, 3, 2, 1], an = anima ? " anima" : "";
        let a = `M${W - 8} ${Y(r[0])}`, b = `M${des(0)} ${Y(r[5])}`, seg = "";
        const punto = (x, riga, c, k) => { seg += `<circle class="${k}" cx="${x}" cy="${Y(riga)}" r="8"/>` + testo(x, Y(riga), c, "su"); };
        punto(W - 8, r[0], L(r[0]), "a"); punto(W - 8, r[9], L(r[9]), "r");
        col.forEach((i, k) => {
          a += `L${des(i)} ${Y(r[k])}L${sin(i)} ${Y(r[k + 1])}`;
          punto(X(i) + bw - lt, r[k], L(r[k] + scarti[i]), "a"); punto(X(i) + lt, r[k + 1], L(r[k + 1] + scarti[i]), "a");
        });
        a += `L${des(0)} ${Y(r[4])}` + arco(r[4], r[5]).replace(/^M\S+ [^C]+/, "");
        [1, 2, 3, 4].forEach((i, k) => {
          b += `L${sin(i)} ${Y(r[k + 5])}L${des(i)} ${Y(r[k + 6])}`;
          punto(X(i) + lt, r[k + 5], L(r[k + 5] + scarti[i]), "r"); punto(X(i) + bw - lt, r[k + 6], L(r[k + 6] + scarti[i]), "r");
        });
        b += `L${W - 8} ${Y(r[9])}`;
        punto(X(0) + bw - lt, r[4], L(r[4]), "a"); punto(X(0) + bw - lt, r[5], L(r[5]), "r");
        s += `<path class="and${an}" pathLength="1" d="${a}"/><path class="rit${an}" pathLength="1" d="${b}"/>` + seg;
      }
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.height = H + "px"; svg.innerHTML = s;
    }
  }
  customElements.define("enigma-simulatore", EnigmaSimulatore);
})(typeof globalThis !== "undefined" ? globalThis : this);
