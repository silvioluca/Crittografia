/* RSA con numeri piccoli, passo per passo – elemento <rsa-passo-passo>.
   Uso:  <script src="rsa.js" defer></script>  <rsa-passo-passo></rsa-passo-passo>
   Stile: carattere e colore del testo sono ereditati; il resto si cambia con le stesse
   variabili --ci-* di enigma.js. Nessuna dipendenza, nessun server.
   Solo didattica: niente riempimento casuale e numeri minuscoli. Non usarlo per segreti veri. */
(function (root) {
  "use strict";

  /* ---------- Aritmetica (con p, q < 1000 i prodotti stanno negli interi esatti di JS) ---------- */
  const MAX = 997;
  const primo = x => { if (!Number.isInteger(x) || x < 2) return false; for (let i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; };
  const mcd = (a, b) => b ? mcd(b, a % b) : a;
  // Euclide esteso: righe r = s·phi + t·e, fino al resto 1. L'ultima t è l'inverso di e.
  function euclide(phi, e) {
    const righe = [{ r: phi, t: 0 }, { r: e, t: 1 }];
    while (righe.at(-1).r > 1) {
      const a = righe.at(-2), b = righe.at(-1), q = Math.floor(a.r / b.r);
      if (a.r % b.r === 0) return { righe, d: null };
      righe.push({ q, r: a.r - q * b.r, t: a.t - q * b.t });
    }
    return { righe, d: ((righe.at(-1).t % phi) + phi) % phi };
  }
  // Potenza modulare con quadrati ripetuti; tiene traccia dei passaggi.
  function potenza(base, esp, mod) {
    let ris = 1 % mod, quad = base % mod, e = esp, k = 1; const passi = [];
    while (e > 0) {
      const usa = e % 2 === 1; if (usa) ris = ris * quad % mod;
      passi.push({ k, quad, usa, ris });
      quad = quad * quad % mod; e = Math.floor(e / 2); k *= 2;
    }
    return { ris, passi };
  }
  function chiavi(p, q, e) {
    const n = p * q, phi = (p - 1) * (q - 1);
    return { p, q, n, phi, e, d: mcd(e, phi) === 1 ? euclide(phi, e).d : null };
  }
  function fattorizza(n) { let prove = 0; for (let i = 2; i * i <= n; i++) { prove++; if (n % i === 0) return { p: i, q: n / i, prove }; } return { p: n, q: 1, prove }; }

  const api = { primo, mcd, euclide, potenza, chiavi, fattorizza };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (!root.customElements) return;
  root.RsaPiccola = api;

  /* ---------- Interfaccia ---------- */
  const PRIMI = Array.from({ length: MAX + 1 }, (_, i) => i).filter(primo);
  const PASSI = ["Due primi", "Modulo", "Chiave pubblica", "Chiave privata", "Cifrare", "Decifrare", "La spia"];
  const num = x => x.toLocaleString("it-IT");
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const vedi = c => c === " " ? "spazio" : esc(c);
  const sup = (b, e) => `${b}<sup>${e}</sup>`;

  const CSS = `
:host{
  --_accento:var(--ci-accento,#b4451f);     /* pubblico */
  --_accento2:var(--ci-accento-2,#1f6f7a);  /* segreto */
  --_su-accento:var(--ci-su-accento,#fff);
  --_bordo:var(--ci-bordo,color-mix(in srgb,currentColor 28%,transparent));
  --_velo:var(--ci-velo,color-mix(in srgb,currentColor 6%,transparent));
  --_raggio:var(--ci-raggio,6px);
  --_mono:var(--ci-mono,ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace);
  display:block;container-type:inline-size;font-size:1rem;line-height:1.5}
*{box-sizing:border-box;min-width:0}
h3{font:inherit;font-weight:700;font-size:1.35em;line-height:1.2;margin:0 0 .5em}
p{margin:0 0 .8em;max-width:68ch}
button,input{font:inherit;color:inherit;background:transparent;border:1px solid var(--_bordo);border-radius:var(--_raggio);min-height:44px;padding:.35em .8em}
input{background:var(--_velo);font-family:var(--_mono);width:100%}
button{cursor:pointer}button:hover{background:var(--_velo)}button:disabled{opacity:.45;cursor:default}
:focus-visible{outline:3px solid var(--_accento2);outline-offset:2px}
.forte{background:var(--_accento);border-color:var(--_accento);color:var(--_su-accento)}.forte:hover{background:var(--_accento);filter:brightness(1.1)}
nav{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:1em}
nav button{font-size:.9em}nav button[aria-current]{background:currentColor}nav button[aria-current] span{filter:invert(1) grayscale(1) contrast(9)}
.quadro{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:1.4em}
.quadro>div{border:2px solid var(--_accento);border-radius:var(--_raggio);padding:.5em .8em}.quadro>div+div{border-color:var(--_accento2)}
.quadro small{display:block;font-size:.88em}.quadro b{font-family:var(--_mono);font-size:1.1em;display:inline-block;margin-right:.9em}
.corpo{min-height:300px}
.riga{display:flex;flex-wrap:wrap;gap:12px;align-items:end;margin-bottom:1em}
label>span{display:block;font-size:.9em;margin-bottom:.2em}.riga label{width:120px}.riga label.largo{width:min(100%,340px)}
.conto{font-family:var(--_mono);font-size:1.1em;border-left:0;background:var(--_velo);border-radius:var(--_raggio);padding:.7em .9em;margin:0 0 1em;overflow-wrap:anywhere;max-width:none}
.err{font-weight:700;color:var(--ci-errore,var(--_accento))}
.scorri{overflow-x:auto;margin-bottom:1em}
table{border-collapse:collapse;font-family:var(--_mono);width:100%;max-width:620px}
th,td{text-align:right;padding:.4em .6em;border-bottom:1px solid var(--_bordo);white-space:nowrap}th{font-family:inherit;font-size:.88em}
th:first-child,td:first-child{text-align:left}td button{min-height:36px;width:100%;text-align:left}
tr.si td{font-weight:700}
.scelte{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:1em}.scelte button{font-family:var(--_mono);min-width:48px}.scelte button[aria-pressed=true]{background:var(--_accento);border-color:var(--_accento);color:var(--_su-accento)}
sup{font-size:.7em;line-height:0}
.piedi{display:flex;justify-content:space-between;gap:10px;margin-top:1.2em}
input[type=range]{padding:0;border:0;background:none;accent-color:var(--_accento);max-width:620px;display:block}
.tempo{font-size:1.5em;font-weight:700;line-height:1.25;margin:.3em 0 .6em}
details{margin-bottom:1em}summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center}summary::before{content:"+";width:1.2em}details[open]>summary::before{content:"–"}
hr{border:0;border-top:1px solid var(--_bordo);margin:1.6em 0}
@container(max-width:480px){th,td{padding:.4em .35em;font-size:.88em}}`;

  class RsaPassoPasso extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const s = this.attachShadow({ mode: "open" });
      this.$ = q => s.querySelector(q);
      this.p = 19; this.q = 37; this.e = 5; this.testo = this.getAttribute("testo") || "CIAO";
      this.passo = 0; this.aperta = 0; this.spiato = false; this.cifre = 50;
      s.innerHTML = `<style>${CSS}</style><nav aria-label="Passi">${PASSI.map((t, i) => `<button data-vai="${i}"><span>${i + 1}. ${t}</span></button>`).join("")}</nav>
        <div class="quadro" aria-live="polite"></div><div class="corpo"></div>
        <div class="piedi"><button data-vai="-">Indietro</button><button class="forte" data-vai="+">Avanti</button></div>`;
      s.addEventListener("click", ev => this.clic(ev));
      s.addEventListener("input", ev => this.scrivi(ev.target));
      this.mostra();
    }
    errore() {
      const { p, q } = this;
      for (const x of [p, q]) {
        if (!Number.isInteger(x) || x < 2 || x > MAX) return `Scegli numeri interi fra 2 e ${MAX}.`;
        if (!primo(x)) return `${x} non è primo: è divisibile per ${fattorizza(x).p}.`;
      }
      if (p === q) return "I due primi devono essere diversi.";
      if (p * q < 128) return `n = ${p * q} è troppo piccolo: per trasmettere le lettere serve almeno 128.`;
      return "";
    }
    // e più piccoli ammessi: coprimi con φ e diversi dal proprio inverso (altrimenti d = e)
    candidati() {
      const phi = (this.p - 1) * (this.q - 1), v = [];
      for (let e = 3; e < phi && v.length < 12; e += 2) if (mcd(e, phi) === 1 && euclide(phi, e).d !== e) v.push(e);
      return v;
    }
    aggiustaE() { const phi = (this.p - 1) * (this.q - 1); if (!(this.e > 1 && this.e < phi && mcd(this.e, phi) === 1)) this.e = this.candidati()[0]; }
    lettere() {
      const k = chiavi(this.p, this.q, this.e);
      return [...this.testo].map(c => { const M = c.codePointAt(0), C = M < k.n ? potenza(M, k.e, k.n).ris : null; return { c, M, C, R: C === null ? null : potenza(C, k.d, k.n).ris }; });
    }

    clic(ev) {
      const b = ev.target.closest("button"); if (!b) return; const d = b.dataset;
      if (d.vai) {
        this.passo = d.vai === "+" ? this.passo + 1 : d.vai === "-" ? this.passo - 1 : +d.vai;
        this.aperta = 0; this.mostra(); return;
      }
      if (d.caso !== undefined) {
        const v = PRIMI.filter(x => x > 12 && x < 100); this.p = v[Math.floor(Math.random() * v.length)];
        do this.q = v[Math.floor(Math.random() * v.length)]; while (this.q === this.p);
        this.aggiustaE(); this.spiato = false;
      }
      if (d.e) { this.e = +d.e; this.spiato = false; }
      if (d.apri) this.aperta = +d.apri;
      if (d.spia !== undefined) this.spiato = true;
      const chiave = ["e", "apri", "caso", "spia"].find(k => k in d), val = d[chiave];
      this.mostra(); this.$(`[data-${chiave}="${val}"]`)?.focus();
    }
    scrivi(el) {
      if (el.id === "p" || el.id === "q") {
        this[el.id] = el.value === "" ? NaN : Number(el.value); this.spiato = false;
        if (!this.errore()) this.aggiustaE();
        this.cornice(); this.$(".esito").innerHTML = this.esitoPrimi();
      } else if (el.id === "testo") { this.testo = el.value; this.aperta = 0; this.$(".tab").innerHTML = this.tabCifra(); }
      else if (el.id === "cifre") { this.cifre = +el.value; this.$(".stima").innerHTML = this.stima(); }
    }

    cornice() {
      const err = this.errore(), k = chiavi(this.p, this.q, this.e), i = this.passo, s = this.shadowRoot;
      s.querySelectorAll("nav button").forEach((b, j) => { b.disabled = !!err && j > 0; if (j === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      this.$('[data-vai="-"]').disabled = i === 0;
      this.$('[data-vai="+"]').disabled = !!err || i === PASSI.length - 1;
      const v = (da, nome, x) => i >= da && !err ? `<b>${nome} = ${x}</b>` : `<b>${nome} = ?</b>`;
      this.$(".quadro").innerHTML = `<div><small>Pubblico: lo vedono tutti</small>${v(1, "n", k.n)}${v(2, "e", k.e)}</div>
        <div><small>Segreto: resta a chi riceve</small>${v(0, "p", k.p)}${v(0, "q", k.q)}${v(1, "φ", k.phi)}${v(3, "d", k.d)}</div>`;
    }
    mostra() { this.cornice(); this.$(".corpo").innerHTML = this["passo" + this.passo](chiavi(this.p, this.q, this.e)); }

    esitoPrimi() { const e = this.errore(); return e ? `<p class="err" role="alert">${e}</p>` : `<p>${this.p} e ${this.q} sono primi e diversi. Si può andare avanti.</p>`; }
    passo0() {
      return `<h3>Chi riceve sceglie due numeri primi</h3>
        <p>Nei cifrari antichi mittente e destinatario condividono la stessa chiave e devono prima trovare un modo sicuro per scambiarsela. RSA, pubblicato nel 1977 da Rivest, Shamir e Adleman, usa due chiavi: una pubblica per chiudere, una privata per aprire. Le prepara chi riceve.</p>
        <div class="riga"><label><span>Primo p</span><input id="p" type="number" min="2" max="${MAX}" value="${this.p || ""}"></label>
        <label><span>Primo q</span><input id="q" type="number" min="2" max="${MAX}" value="${this.q || ""}"></label><button data-caso="">Scegli a caso</button></div>
        <div class="esito">${this.esitoPrimi()}</div>`;
    }
    passo1(k) {
      let a = 2; while (mcd(a, k.n) > 1) a++;
      return `<h3>Li moltiplica e conta i numeri utili</h3>
        <p class="conto">n = p · q = ${k.p} · ${k.q} = <b>${k.n}</b></p>
        <p>n è il modulo: tutti i calcoli sul messaggio tengono solo il resto della divisione per ${k.n}.</p>
        <p class="conto">φ(n) = (p − 1) · (q − 1) = ${k.p - 1} · ${k.q - 1} = <b>${k.phi}</b></p>
        <p>φ(n), la funzione di Eulero, conta i numeri minori di n che non hanno divisori in comune con n. Conoscendo p e q si trova con una moltiplicazione. Conoscendo solo n, bisogna prima scomporlo.</p>
        <h3>Il teorema di Eulero</h3>
        <p>Se a e n non hanno divisori in comune, allora ${sup("a", "φ(n)")} ≡ 1 (mod n). Il segno ≡ si legge «congruo»: i due numeri danno lo stesso resto.</p>
        <p class="conto">${sup(a, k.phi)} mod ${k.n} = ${potenza(a, k.phi, k.n).ris}</p>
        <details><summary>Perché è vero</summary>
          <p>Prendi i φ(n) numeri minori di n e primi con n, e moltiplicali tutti per a. Modulo n ritrovi gli stessi numeri in un altro ordine: a è invertibile, quindi due prodotti diversi non possono coincidere.</p>
          <p>Il prodotto P di tutta la lista perciò non cambia: ${sup("a", "φ(n)")} · P ≡ P (mod n). Anche P è invertibile, si semplifica, e resta 1.</p></details>
        <p>Le potenze modulo n girano quindi in cerchio: aggiungere all’esponente un multiplo di φ(n) equivale a moltiplicare per 1.</p>`;
    }
    passo2(k) {
      return `<h3>Sceglie l’esponente pubblico e</h3>
        <p>e deve essere primo con φ(n) = ${k.phi}, cioè non avere divisori in comune con esso oltre a 1. Altrimenti la cifratura non si potrebbe invertire. Eccone alcuni che vanno bene:</p>
        <div class="scelte">${[...new Set([...this.candidati(), k.e])].map(e => `<button data-e="${e}" aria-pressed="${e === k.e}">${e}</button>`).join("")}</div>
        <p class="conto">MCD(${k.e}, ${k.phi}) = 1</p>
        <p>La coppia <b>n = ${k.n}, e = ${k.e}</b> è la chiave pubblica. Si può stampare sul giornale.</p>`;
    }
    passo3(k) {
      const { righe } = euclide(k.phi, k.e), t = righe.at(-1).t;
      return `<h3>Calcola l’esponente privato d</h3>
        <p>d è l’inverso di e modulo φ(n): il numero che, moltiplicato per ${k.e}, dà resto 1 nella divisione per ${k.phi}. Esiste, ed è unico modulo φ(n), proprio perché MCD(e, φ(n)) = 1: l’identità di Bézout garantisce due interi con e · d + φ(n) · h = 1. L’algoritmo di Euclide esteso li trova: in ogni riga il resto è congruo a «volte e» · ${k.e} modulo ${k.phi}.</p>
        <div class="scorri"><table><thead><tr><th>Quoziente</th><th>Resto</th><th>Volte e</th></tr></thead><tbody>${righe.map((r, i) => `<tr class="${i === righe.length - 1 ? "si" : ""}"><td>${r.q ?? "–"}</td><td>${r.r}</td><td>${r.t}</td></tr>`).join("")}</tbody></table></div>
        <p>Il resto 1 dice che l’inverso è ${t}${t < 0 ? `. È negativo, quindi si aggiunge ${k.phi}: d = ${k.d}` : ""}.</p>
        <p class="conto">e · d = ${k.e} · ${k.d} = ${k.e * k.d} = ${(k.e * k.d - 1) / k.phi} · ${k.phi} + 1</p>
        <p>Ora p, q e φ non servono più. Si possono cancellare, ma non rivelare: da ciascuno di loro si risale a d.</p>`;
    }
    tabCifra() {
      const v = this.lettere(), no = v.find(x => x.C === null), k = chiavi(this.p, this.q, this.e);
      if (!v.length) return `<p>Scrivi almeno una lettera.</p>`;
      if (no) return `<p class="err" role="alert">Il carattere «${vedi(no.c)}» vale ${no.M}, ma ogni numero da cifrare deve essere minore di n = ${k.n}. Toglilo, oppure scegli primi più grandi.</p>`;
      const x = v[this.aperta] || v[0];
      return `<div class="scorri"><table><thead><tr><th>Lettera</th><th>M</th><th>M<sup>e</sup> mod n</th></tr></thead><tbody>${v.map((r, i) => `<tr class="${r === x ? "si" : ""}"><td><button data-apri="${i}" aria-label="Mostra i conti per ${vedi(r.c)}">${vedi(r.c)}</button></td><td>${r.M}</td><td>${r.C}</td></tr>`).join("")}</tbody></table></div>
        <p>Parte questo messaggio:</p><p class="conto inviato">${v.map(r => r.C).join(" ")}</p>${this.conti(x.M, k.e, k.n, `la lettera «${vedi(x.c)}»`)}`;
    }
    conti(base, esp, mod, chi) {
      const { ris, passi } = potenza(base, esp, mod), us = passi.filter(x => x.usa);
      return `<p>Ecco i conti per ${chi}. Non serve calcolare ${sup(base, esp)} per intero: si eleva più volte al quadrato, tenendo ogni volta solo il resto, e si moltiplicano le righe in grassetto (${esp} = ${us.map(x => x.k).join(" + ")}).</p>
        <div class="scorri"><table><thead><tr><th>Potenza</th><th>Resto</th><th>Prodotto finora</th></tr></thead><tbody>${passi.map(x => `<tr class="${x.usa ? "si" : ""}"><td>${sup(base, x.k)}</td><td>${x.quad}</td><td>${x.usa ? x.ris : ""}</td></tr>`).join("")}</tbody></table></div>
        <p class="conto">${sup(base, esp)} mod ${mod} = <b>${ris}</b></p>`;
    }
    passo4(k) {
      return `<h3>Chi scrive cifra con la chiave pubblica</h3>
        <p>Trasforma ogni lettera in un numero M, qui il suo codice Unicode (per le lettere semplici coincide con l’ASCII). Poi lo eleva a e = ${k.e} e tiene il resto modulo ${k.n}. Tocca una lettera per vedere i suoi conti.</p>
        <div class="riga"><label class="largo"><span>Messaggio (al massimo 20 caratteri)</span><input id="testo" maxlength="20" autocomplete="off" value="${esc(this.testo)}"></label></div>
        <div class="tab">${this.tabCifra()}</div>`;
    }
    passo5(k) {
      const v = this.lettere(), x = v[this.aperta] || v[0];
      if (!x || v.some(r => r.C === null)) return `<h3>Chi riceve decifra con la chiave privata</h3><p class="err">Il messaggio non è cifrabile. Torna al passo 5 e correggilo.</p>`;
      return `<h3>Chi riceve decifra con la chiave privata</h3>
        <p>Eleva ogni numero ricevuto a d = ${k.d}, sempre modulo ${k.n}. Ricompare M.</p>
        <div class="scorri"><table><thead><tr><th>Ricevuto C</th><th>C<sup>d</sup> mod n</th><th>Lettera</th></tr></thead><tbody>${v.map((r, i) => `<tr class="${r === x ? "si" : ""}"><td><button data-apri="${i}" aria-label="Mostra i conti per ${r.C}">${r.C}</button></td><td>${r.R}</td><td>${vedi(String.fromCodePoint(r.R))}</td></tr>`).join("")}</tbody></table></div>
        <p>Il messaggio in chiaro:</p><p class="conto chiaro">${esc(v.map(r => String.fromCodePoint(r.R)).join(""))}</p>
        ${this.conti(x.C, k.d, k.n, `il numero ${x.C}`)}
        <h3>Perché funziona</h3>
        <p>Per costruzione e · d = 1 + h · φ(n), qui con h = ${(k.e * k.d - 1) / k.phi}. Se M è primo con n, basta il teorema di Eulero:</p>
        <p class="conto">C<sup>d</sup> ≡ (M<sup>e</sup>)<sup>d</sup> = M<sup>1 + h·φ(n)</sup> = M · (M<sup>φ(n)</sup>)<sup>h</sup> ≡ M · 1<sup>h</sup> = M (mod n)</p>
        <details><summary>E se M ha un divisore in comune con n?</summary>
          <p>Il teorema di Eulero non si applica, ma RSA funziona lo stesso. Si ragiona separatamente modulo p e modulo q.</p>
          <p>Se p divide M, allora M<sup>ed</sup> e M danno entrambi resto 0 modulo p. Se p non divide M, il teorema di Eulero modulo p dice che M<sup>p−1</sup> ≡ 1. L’esponente ed è 1 più un multiplo di p − 1, quindi M<sup>ed</sup> ≡ M (mod p).</p>
          <p>Lo stesso vale per q. La differenza M<sup>ed</sup> − M è dunque divisibile sia per p sia per q, che sono primi diversi, e perciò per n.</p></details>`;
    }
    stima() {
      // divisioni ≈ √n, a un miliardo di miliardi (10^18) al secondo
      const c = this.cifre, l = c / 2 - 18, anni = l - Math.log10(31557600);
      const t = l < 0 ? "meno di un secondo" : l < 3.5 ? `circa ${num(Math.round(10 ** l))} ${l === 0 ? "secondo" : "secondi"}`
        : anni < 0 ? `circa ${num(Math.max(1, Math.round(10 ** l / 86400)))} giorni` : anni < 6 ? `circa ${num(Math.round(10 ** anni))} anni`
        : `circa 10<sup>${Math.round(anni)}</sup> anni`;
      return `<p>n di <b>${c} cifre</b>${c >= 617 ? ", come nelle chiavi da 2048 bit" : ""}</p><p class="tempo">${t}</p>${anni > 10.2 ? "<p>L’universo ha circa 1,4 · 10<sup>10</sup> anni.</p>" : ""}`;
    }
    passo6(k) {
      const f = fattorizza(k.n);
      return `<h3>La spia conosce n ed e. Può trovare d?</h3>
        <p>Sì, se riesce a scomporre n. Con ${k.n} basta provare i divisori uno dopo l’altro.</p>
        <p><button class="forte" data-spia="">Prova a scomporre ${k.n}</button></p>
        <div aria-live="polite">${this.spiato ? `<p class="conto">Dopo ${f.prove} ${f.prove === 1 ? "divisione" : "divisioni"}: ${k.n} = ${f.p} · ${f.q}<br>φ = ${f.p - 1} · ${f.q - 1} = ${k.phi}<br>d = inverso di ${k.e} modulo ${k.phi} = <b>${k.d}</b></p><p>Chiave violata. Con numeri così piccoli RSA non protegge nulla.</p>` : ""}</div>
        <hr><h3>E con numeri grandi?</h3>
        <p>Moltiplicare due primi enormi richiede un attimo. Tornare indietro no. Sposta il cursore: ecco quanto durerebbe provare tutti i divisori, facendone un miliardo di miliardi al secondo.</p>
        <label><span>Cifre di n</span><input id="cifre" type="range" min="6" max="617" value="${this.cifre}"></label>
        <div class="stima">${this.stima()}</div>
        <p>Esistono metodi molto più furbi, ma non bastano. Il record pubblico è RSA-896, un numero di 270 cifre scomposto nel settembre 2026 con molte schede grafiche in parallelo. Le chiavi comuni hanno almeno 617 cifre, e la fatica cresce molto più in fretta delle cifre.</p>
        <p>Per questo, con numeri abbastanza grandi, ricavare la chiave privata da quella pubblica è <b>in pratica impossibile</b>. Non è impossibile in teoria: d è determinato da n ed e, solo che nessuno conosce un modo di calcolarlo in tempi utili. Nessuno ha nemmeno dimostrato che non esista. Un grande computer quantistico potrebbe riuscirci, e per questo si stanno già adottando cifrari nuovi.</p>
        <hr><h3>Che cosa manca a questo modello</h3>
        <p>Qui ogni lettera è cifrata da sola, quindi lettere uguali danno numeri uguali e basterebbe contare le frequenze. L’RSA vero aggiunge dati casuali a ogni messaggio, e di solito protegge solo una chiave breve, usata poi da un cifrario simmetrico veloce.</p>`;
    }
  }
  customElements.define("rsa-passo-passo", RsaPassoPasso);
})(typeof globalThis !== "undefined" ? globalThis : this);
