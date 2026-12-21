/* <cr-vigenere testo="..." chiave="..." modo="cifra|decifra">
   Riga = lettera in chiaro, colonna = lettera della chiave, incrocio = lettera cifrata. */
(() => {
  const { ALFABETO, mod, pulisci, soloLettere, Interattivo, registra } = Crittografia;
  const num = l => ALFABETO.indexOf(l);
  /* La chiave avanza solo sulle lettere: spazi e punteggiatura restano. */
  function passi(testo, chiave, decifra = false) {
    const k = soloLettere(chiave); let n = 0;
    return [...pulisci(testo)].map(l => {
      const i = num(l);
      if (i < 0 || !k) return { da: l, a: l };
      const c = num(k[n++ % k.length]), a = mod(i + (decifra ? -c : c), 26);
      return decifra ? { da: l.toUpperCase(), k: c, a: ALFABETO[a], r: a } : { da: l, k: c, a: ALFABETO[a].toUpperCase(), r: i };
    });
  }
  const unisci = p => p.map(x => x.a).join('');
  Crittografia.vigenere = { passi, cifra: (t, k) => unisci(passi(t, k)), decifra: (t, k) => unisci(passi(t, k, true)) };

  registra('cr-vigenere', class extends Interattivo {
    get stile() { return `
#sc{overflow:auto;max-height:min(520px,75vh);border:1px solid var(--riga);border-radius:var(--raggio);background:var(--mat);position:relative}
table{border-collapse:separate;border-spacing:0;font-family:var(--mono);font-size:15px;color:var(--su-mat);margin:0 auto}
td,th{width:30px;min-width:30px;height:30px;padding:0;text-align:center;font-weight:400;cursor:pointer}
thead th{position:sticky;top:0;z-index:2;background:var(--mat2);color:#fff;font-weight:700}
tbody th{position:sticky;left:0;z-index:1;background:var(--mat2);color:#fff;font-weight:700}
thead th:first-child{left:0;z-index:3}
td:hover{background:color-mix(in srgb,var(--mat2) 40%,transparent)}
td.v{background:color-mix(in srgb,var(--mat2) 28%,transparent)}
td.x{background:var(--su-mat);color:var(--mat);font-weight:700}
th.v{background:var(--su-mat)}
#pa{display:flex;flex-wrap:wrap;gap:6px 0;font-family:var(--mono);line-height:1.4}
#pa span{display:grid;width:1.8em;text-align:center;cursor:pointer;padding:2px 0;white-space:pre}
#pa i{font-style:normal;opacity:.75}
#pa .q{background:var(--acc);color:var(--su-acc);border-radius:3px}#pa .q i{opacity:1}
#al{min-height:3.1em}`; }
    html() { return `<div class="r">${this.htmlModi()}<label class="sp"><input type="checkbox" id="tu">Trovo io le caselle</label></div>
<div class="r"><div class="c" style="flex-grow:2"><label for="t" id="lt"></label><textarea id="t" maxlength="400" spellcheck="false" autocapitalize="off"></textarea></div>
<div class="c"><label for="k">Parola chiave</label><input type="text" id="k" maxlength="30" spellcheck="false" autocapitalize="off"></div></div>
<div><span class="t">Messaggio, chiave, risultato</span><div id="pa"></div></div>
<p id="al" role="status"></p>
<div class="r"><button type="button" id="pr">Lettera precedente</button><button type="button" id="su">Lettera successiva</button></div>
<div id="sc" tabindex="-1"><table aria-label="Tavola di Vigenère: righe in chiaro, colonne chiave"></table></div>
<p class="nota">Righe: lettera in chiaro. Colonne: lettera della chiave. Tocca una casella per leggerla.</p>${this.htmlEsito()}`; }
    avvia() {
      this.$('#t').value = this.attr('testo', 'ogni lettera cambia alfabeto');
      this.$('#k').value = this.attr('chiave', 'rosa');
      this.$('table').innerHTML = `<thead><tr><th></th>${[...ALFABETO].map((l, c) => `<th scope="col" data-c="${c}">${l}</th>`).join('')}</tr></thead><tbody>${[...ALFABETO].map((l, r) => `<tr><th scope="row" data-r="${r}">${l}</th>${[...ALFABETO].map((_, c) => `<td data-r="${r}" data-c="${c}" tabindex="-1">${ALFABETO[(r + c) % 26].toUpperCase()}</td>`).join('')}</tr>`).join('')}</tbody>`;
      this.cur = 0; this.fatte = 0;
      const daCapo = () => { this.cur = this.fatte = 0; this.tutto(); };
      this.avviaModi(daCapo);
      this.avviaEsito(t => { this.$('#t').value = t; daCapo(); });
      this.su('#t,#k', 'input', daCapo); this.$('#tu').onchange = daCapo;
      this.$('#pa').onclick = e => { const s = e.target.closest('[data-i]'); if (s && !this.$('#tu').checked) { this.cur = +s.dataset.i; this.tutto(); } };
      this.$('#su').onclick = () => { this.cur++; this.tutto(); };
      this.$('#pr').onclick = () => { this.cur--; this.tutto(); };
      const t = this.$('table');
      t.onclick = e => { const d = e.target.closest('td'); if (d) this.tocca(+d.dataset.r, +d.dataset.c); };
      t.onkeydown = e => {
        const d = e.target.closest('td'); if (!d) return;
        const r = +d.dataset.r, c = +d.dataset.c, f = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
        if (f) { e.preventDefault(); this.fuoco(mod(r + f[0], 26), mod(c + f[1], 26)); this.cella(mod(r + f[0], 26), mod(c + f[1], 26)).focus(); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.tocca(r, c); }
      };
      this.tutto();
    }
    cella(r, c) { return this.$(`td[data-r="${r}"][data-c="${c}"]`); }
    fuoco(r, c) { this.$$('td[tabindex="0"]').forEach(x => { x.tabIndex = -1; }); this.cella(r, c).tabIndex = 0; }
    evidenzia(r, c, scorri) {
      this.$$('.v,.x').forEach(e => e.classList.remove('v', 'x'));
      if (r === undefined) { this.fuoco(0, 0); return; }
      this.$$(`table [data-r="${r}"],table [data-c="${c}"]`).forEach(e => e.classList.add('v'));
      const d = this.cella(r, c), s = this.$('#sc'); d.classList.add('x'); this.fuoco(r, c);
      if (scorri) { s.scrollLeft = d.offsetLeft - s.clientWidth / 2; s.scrollTop = d.offsetTop - s.clientHeight / 2; }
    }
    tocca(r, c) {
      const L = i => ALFABETO[i], cif = L((r + c) % 26).toUpperCase(), al = this.$('#al');
      this.evidenzia(r, c);
      if (!this.$('#tu').checked || this.fatte >= this.lett.length) { al.textContent = `Riga ${L(r)}, colonna ${L(c)}: ${cif}. In numeri ${r} + ${c} = ${r + c}${r + c > 25 ? `, meno 26 fa ${r + c - 26}` : ''}.`; return; }
      const q = this.p[this.lett[this.fatte]];
      if (q.r === r && q.k === c) { this.fatte++; this.cur = Math.min(this.fatte, this.lett.length - 1); this.tutto(`Giusto: ${q.da} diventa ${q.a}. `); }
      else al.textContent = this.modo === 'cifra' ? `Qui sei in riga ${L(r)}, colonna ${L(c)}. Cerca la riga ${q.da} e la colonna ${L(q.k)}.` : `Qui sei in colonna ${L(c)}, lettera ${cif}. Cerca nella colonna ${L(q.k)} la lettera ${q.da}: la sua riga è il chiaro.`;
    }
    tutto(prima = '') {
      const c = this.modo === 'cifra', tu = this.$('#tu').checked, k = soloLettere(this.$('#k').value);
      const p = this.p = passi(this.$('#t').value, k, !c), lett = this.lett = p.map((x, i) => x.k === undefined ? -1 : i).filter(i => i >= 0);
      this.cur = Math.max(0, Math.min(this.cur, lett.length - 1));
      const q = p[lett[this.cur]], finito = tu && this.fatte >= lett.length, pa = this.$('#pa');
      const vis = j => !tu || j < this.fatte;
      let j = 0, es = ''; pa.textContent = '';
      for (const x of p) {
        const s = document.createElement('span'), l = x.k !== undefined, a = l && !vis(j) ? '·' : x.a;
        for (const [tag, v] of [['b', x.da], ['i', l ? ALFABETO[x.k] : ' '], ['b', a]]) { const e = document.createElement(tag); e.textContent = v; s.append(e); }
        if (l) { s.dataset.i = j; if (j === this.cur) s.className = 'q'; j++; }
        es += a; pa.append(s);
      }
      this.$('#lt').textContent = c ? 'Messaggio in chiaro' : 'Messaggio cifrato';
      this.$('#esT').textContent = c ? 'Messaggio cifrato' : 'Messaggio in chiaro';
      this.$('#es').textContent = k ? es : '';
      this.$('#scambia').disabled = !k || (tu && !finito);
      this.$('#pr').disabled = tu || this.cur <= 0; this.$('#su').disabled = tu || this.cur >= lett.length - 1;
      const al = this.$('#al');
      if (!k) { al.textContent = 'Scrivi una parola chiave con almeno una lettera.'; this.evidenzia(); return; }
      if (!q) { al.textContent = 'Scrivi un messaggio.'; this.evidenzia(); return; }
      const K = ALFABETO[q.k];
      if (tu) {
        if (!prima) this.evidenzia();
        al.textContent = prima + (finito ? 'Messaggio completo.' : c ? `Tocca la casella per ${q.da} con chiave ${K}.` : `Tocca la casella per ${q.da} nella colonna ${K}.`);
      } else {
        this.evidenzia(q.r, q.k, true);
        al.textContent = c ? `Riga ${q.da}, colonna ${K}: si legge ${q.a}. In numeri ${q.r} + ${q.k} = ${q.r + q.k}${q.r + q.k > 25 ? `, meno 26 fa ${q.r + q.k - 26}` : ''}.`
          : `Colonna ${K}: si scende fino a ${q.da}, la riga è ${q.a}. In numeri ${num(q.da.toLowerCase())} − ${q.k} = ${num(q.da.toLowerCase()) - q.k}${num(q.da.toLowerCase()) < q.k ? `, più 26 fa ${q.r}` : ''}.`;
      }
    }
  });
})();
