/* Parti comuni agli interattivi. Caricare prima degli altri file.
   Script classico, senza moduli: funziona anche aprendo la pagina da disco. */
(() => {
  const ALFABETO = 'abcdefghijklmnopqrstuvwxyz'; // a=0 ... z=25
  const mod = (n, m) => ((n % m) + m) % m;
  /* Minuscole, senza accenti. Spazi, cifre e punteggiatura restano. */
  const pulisci = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const soloLettere = t => pulisci(t).replace(/[^a-z]/g, '');
  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

  /* Ogni colore passa da una variabile --cr-*, che la pagina ospite puo impostare.
     Senza variabili valgono testo e carattere della pagina. */
  const STILE = `
:host{display:block;container-type:inline-size;font:inherit;color:var(--cr-inchiostro,inherit);
 --acc:var(--cr-accento,light-dark(#a3341a,#f3a07f));--su-acc:var(--cr-su-accento,light-dark(#fff,#24110a));
 --mat:var(--cr-materiale,#ecd9b0);--mat2:var(--cr-materiale-scuro,#8b5a34);--su-mat:var(--cr-su-materiale,#2a1c10);
 --riga:var(--cr-linea,color-mix(in srgb,currentColor 32%,transparent));--velo:var(--cr-fondo,color-mix(in srgb,currentColor 7%,transparent));
 --raggio:var(--cr-raggio,6px);--mono:var(--cr-font-lettere,ui-monospace,"Cascadia Mono",Menlo,Consolas,monospace)}
:host([hidden]),[hidden]{display:none!important}
*{box-sizing:border-box;min-width:0}
.w{display:grid;gap:16px}
.r{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:end}
.c{display:grid;gap:4px;flex:1 1 200px}
label,.t{font-size:.9em;font-weight:600}
p{margin:0;max-width:68ch}
.nota{font-size:.9em}
input,select,textarea,button{font:inherit;font-size:max(16px,1em);color:inherit}
input[type=text],input[type=number],select,textarea{width:100%;min-height:44px;padding:8px 10px;background:var(--velo);border:1px solid var(--riga);border-radius:var(--raggio)}
option{color:#1b1b1b;background:#fff}
textarea{resize:vertical;min-height:72px;line-height:1.4}
input[type=range]{width:100%;height:44px;margin:0;accent-color:var(--acc);cursor:pointer}
input[type=checkbox]{width:20px;height:20px;margin:0;accent-color:var(--acc)}
.sp{display:inline-flex;gap:10px;align-items:center;min-height:44px;font-weight:400;font-size:1em;cursor:pointer}
button{min-height:44px;min-width:44px;padding:8px 14px;background:transparent;border:1px solid var(--riga);border-radius:var(--raggio);cursor:pointer}
button:hover{background:var(--velo)}
button:disabled{opacity:.45;cursor:default}
button.p,button[aria-pressed=true]{background:var(--acc);color:var(--su-acc);border-color:var(--acc)}
:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.modi{display:inline-flex}.modi button{border-radius:0}.modi button+button{border-left:0}
.modi button:first-child{border-radius:var(--raggio) 0 0 var(--raggio)}.modi button:last-child{border-radius:0 var(--raggio) var(--raggio) 0}
.es{display:grid;gap:4px}
.es output{display:block;padding:10px 12px;min-height:46px;background:var(--velo);border-radius:var(--raggio);font-family:var(--mono);font-size:1.1em;overflow-wrap:anywhere;white-space:pre-wrap}
.sc{overflow-x:auto;max-width:100%}
svg{display:block;max-width:100%}svg text{font-family:var(--mono);text-anchor:middle;dominant-baseline:central;user-select:none;-webkit-user-select:none}
.ok{font-weight:600}.ko{font-weight:600;color:var(--acc)}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}`;

  class Interattivo extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const s = this.attachShadow({ mode: 'open' });
      s.innerHTML = `<style>${STILE}${this.stile || ''}</style><div class="w">${this.html()}</div>`;
      this.avvia();
    }
    $(q) { return this.shadowRoot.querySelector(q); }
    $$(q) { return [...this.shadowRoot.querySelectorAll(q)]; }
    su(q, ev, f) { this.$$(q).forEach(e => e.addEventListener(ev, f)); }
    attr(n, d) { return this.hasAttribute(n) ? this.getAttribute(n) : d; }
    /* Pulsanti Cifra / Decifra. this.modo vale 'cifra' o 'decifra'. */
    htmlModi() {
      return `<div class="modi" role="group" aria-label="Operazione"><button type="button" data-modo="cifra">Cifra</button><button type="button" data-modo="decifra">Decifra</button></div>`;
    }
    impostaModo(m) {
      this.modo = m;
      this.$$('[data-modo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.modo === m));
    }
    avviaModi(f) {
      this.impostaModo(this.attr('modo', 'cifra') === 'decifra' ? 'decifra' : 'cifra');
      this.su('[data-modo]', 'click', e => { this.impostaModo(e.currentTarget.dataset.modo); f(); });
    }
    /* Risultato con copia e scambio (il risultato diventa il nuovo testo da lavorare). */
    htmlEsito(scambio = true) {
      return `<div class="es"><span class="t" id="esT">Risultato</span><output id="es" aria-labelledby="esT"></output></div>
<div class="r"><button type="button" id="copia">Copia</button>${scambio ? '<button type="button" id="scambia">Usa il risultato e inverti</button>' : ''}</div>`;
    }
    avviaEsito(scambia) {
      const b = this.$('#copia');
      b.onclick = async () => {
        try { await navigator.clipboard.writeText(this.$('#es').textContent); b.textContent = 'Copiato'; }
        catch { getSelection().selectAllChildren(this.$('#es')); b.textContent = 'Testo selezionato'; }
        setTimeout(() => { b.textContent = 'Copia'; }, 1500);
      };
      if (scambia) this.$('#scambia').onclick = () => {
        const t = this.$('#es').textContent;
        this.impostaModo(this.modo === 'cifra' ? 'decifra' : 'cifra');
        scambia(t);
      };
    }
  }
  const registra = (nome, classe) => customElements.get(nome) || customElements.define(nome, classe);
  window.Crittografia = Object.assign(window.Crittografia || {}, { ALFABETO, mod, pulisci, soloLettere, esc, Interattivo, registra });
})();
