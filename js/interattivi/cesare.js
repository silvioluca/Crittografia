/* <cr-cesare testo="..." chiave="3" modo="cifra|decifra"> */
(() => {
  const { ALFABETO, mod, pulisci, esc, Interattivo, registra } = Crittografia;
  const trasla = (t, k) => pulisci(t).replace(/[a-z]/g, l => ALFABETO[mod(ALFABETO.indexOf(l) + k, 26)]);
  const cifra = (t, k) => trasla(t, k).toUpperCase(), decifra = (t, k) => trasla(t, -k);
  Crittografia.cesare = { cifra, decifra };

  registra('cr-cesare', class extends Interattivo {
    get stile() { return `
#al{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:6px 0;font-family:var(--mono);text-align:center}
@container (min-width:620px){#al{grid-template-columns:repeat(26,minmax(0,1fr))}}
#al span{display:block;line-height:32px;background:var(--mat);color:var(--su-mat)}
#al span+span{background:var(--mat2);color:#fff;font-weight:600}
#al .u span{box-shadow:inset 0 -3px var(--acc)}
#ch{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center}
#tu{display:grid;gap:2px;margin:0;padding:0;list-style:none}
#tu button{display:grid;grid-template-columns:2.4em minmax(0,1fr);width:100%;min-height:40px;text-align:left;border:0;padding:6px 10px;font-family:var(--mono);overflow-wrap:anywhere}
summary{min-height:44px;padding:10px 0;font-weight:600;cursor:pointer}`; }
    html() { return `${this.htmlModi()}
<div class="c"><label for="t" id="lt"></label><textarea id="t" maxlength="600" spellcheck="false" autocapitalize="off"></textarea></div>
<div class="c"><label for="k">Chiave, cioè posti di spostamento: <span id="kv"></span></label><div id="ch"><button type="button" id="me" aria-label="Chiave meno uno">−</button><input type="range" id="k" min="0" max="25" step="1"><button type="button" id="pi" aria-label="Chiave più uno">+</button></div></div>
<div id="al" role="img"></div>${this.htmlEsito()}
<details id="de"><summary>Prova tutte le chiavi sul messaggio cifrato</summary><p class="nota">Tocca la riga che si legge: la chiave viene impostata.</p><ol id="tu"></ol></details>`; }
    avvia() {
      this.$('#t').value = this.attr('testo', 'il ponte sul fiume è pronto');
      this.k = mod(+this.attr('chiave', 3), 26);
      this.avviaModi(() => this.tutto());
      this.avviaEsito(t => { this.$('#t').value = t; this.tutto(); });
      this.su('#t', 'input', () => this.tutto());
      this.su('#k', 'input', e => { this.k = +e.target.value; this.tutto(); });
      this.$('#me').onclick = () => { this.k = mod(this.k - 1, 26); this.tutto(); };
      this.$('#pi').onclick = () => { this.k = mod(this.k + 1, 26); this.tutto(); };
      this.$('#tu').onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        this.$('#t').value = this.cifrato; this.k = +b.dataset.k; this.impostaModo('decifra'); this.tutto();
        this.$(`#tu [data-k="${this.k}"]`).focus();
      };
      this.tutto();
    }
    tutto() {
      const c = this.modo === 'cifra', t = this.$('#t').value, k = this.k;
      const uso = new Set(c ? pulisci(t) : decifra(t, k));
      this.$('#k').value = k; this.$('#kv').textContent = k;
      this.$('#lt').textContent = c ? 'Messaggio in chiaro' : 'Messaggio cifrato';
      this.$('#esT').textContent = c ? 'Messaggio cifrato' : 'Messaggio in chiaro';
      this.$('#al').setAttribute('aria-label', `Alfabeto in chiaro sopra, cifrante sotto: a diventa ${cifra('a', k)}`);
      this.$('#al').innerHTML = [...ALFABETO].map(l => `<div${uso.has(l) ? ' class="u"' : ''}><span>${l}</span><span>${cifra(l, k)}</span></div>`).join('');
      this.$('#es').textContent = c ? cifra(t, k) : decifra(t, k);
      const s = this.cifrato = c ? cifra(t, k) : pulisci(t).toUpperCase();
      this.$('#tu').innerHTML = [...ALFABETO].map((_, i) => `<li><button type="button" data-k="${i}" aria-pressed="${!c && i === k}"><span>${i}</span><span>${esc(decifra(s, i))}</span></button></li>`).join('');
    }
  });
})();
