/* <cr-griglia testo="..." finestre="B1 D1 F1 ..." verso="antiorario|orario" modo="cifra|decifra">
   Foglio 6x6: colonne A-F, righe 1-6. */
(() => {
  const { pulisci, Interattivo, registra } = Crittografia;
  const N = 6, GIRI = 'abcd', NULLA = 'x';
  const nome = i => 'ABCDEF'[i % N] + (Math.floor(i / N) + 1);
  const indice = s => 'ABCDEF'.indexOf(s[0].toUpperCase()) + (s[1] - 1) * N;
  const caratteri = t => pulisci(t).replace(/[^a-z0-9]/g, '');

  /* Dove finisce la casella i dopo k rotazioni di 90 gradi. */
  function ruota(i, k, verso = 'antiorario') {
    let r = Math.floor(i / N), c = i % N;
    for (; k > 0; k--) [r, c] = verso === 'orario' ? [c, N - 1 - r] : [N - 1 - c, r];
    return r * N + c;
  }
  const visibili = (finestre, k, verso) => finestre.map(i => ruota(i, k, verso)).sort((a, b) => a - b);
  /* Valida se, nelle quattro posizioni, ogni casella si vede esattamente una volta. */
  function controlla(finestre, verso) {
    const viste = Array.from({ length: N * N }, () => []);
    [...finestre].sort((a, b) => a - b).forEach((f, j) => { for (let k = 0; k < 4; k++) viste[ruota(f, k, verso)].push(j + 1 + GIRI[k]); });
    const doppie = [], mai = [];
    viste.forEach((v, i) => { if (v.length > 1) doppie.push(nome(i)); if (!v.length) mai.push(nome(i)); });
    return { valida: !doppie.length && !mai.length, viste, doppie, mai };
  }
  const percorso = (f, verso) => [0, 1, 2, 3].flatMap(k => visibili(f, k, verso));
  function cifra(testo, finestre, verso) {
    if (!controlla(finestre, verso).valida) throw new Error('Griglia non valida');
    const t = caratteri(testo).slice(0, 36).padEnd(36, NULLA), foglio = [];
    percorso(finestre, verso).forEach((p, i) => { foglio[p] = t[i]; });
    return foglio.join('').toUpperCase();
  }
  function decifra(blocco, finestre, verso) {
    if (!controlla(finestre, verso).valida) throw new Error('Griglia non valida');
    const b = caratteri(blocco);
    return percorso(finestre, verso).map(p => b[p] || '').join('');
  }
  /* Le 36 caselle formano 9 gruppi da 4: da ogni gruppo si ritaglia una sola casella. */
  function casuale() {
    const f = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) f.push(ruota(r * N + c, Math.floor(Math.random() * 4)));
    return f.sort((a, b) => a - b);
  }
  Crittografia.griglia = { cifra, decifra, controlla, casuale, ruota, visibili, indice, nome };

  const daNomi = s => s.trim().split(/[\s,]+/).map(indice);
  const PREDEFINITA = 'B1 D1 F1 E2 C3 B4 E4 F5 D6', ERRATA = 'A1 D1 F1 E2 C3 B4 E4 F5 D6';

  registra('cr-griglia', class extends Interattivo {
    get stile() { return `
#campo{display:grid;gap:18px}
@container (min-width:640px){#campo{grid-template-columns:minmax(0,400px) minmax(0,1fr);align-items:start}}
#fo{position:relative;width:100%;max-width:400px}
#fo svg{width:100%}
#fo text{font-size:24px;font-weight:600;fill:var(--su-mat)}
#fo .co{font-size:12px;fill:currentColor;font-weight:400}
#m{transform-origin:150px 150px;transition:transform .7s ease,opacity .3s}
#m.su{opacity:.1}
#ed{position:absolute;inset:6.9%;display:grid;grid-template:repeat(6,1fr)/repeat(6,1fr)}
#ed button{min-width:0;min-height:0;padding:0;border:1px solid color-mix(in srgb,var(--su-mat) 40%,transparent);border-radius:0;background:var(--mat2);color:#fff;font:600 clamp(11px,3cqi,14px)/1.1 var(--mono)}
#ed button[aria-pressed=true]{background:var(--mat);color:var(--su-mat)}
#ed button.x{outline:3px solid var(--acc);outline-offset:-4px;text-decoration:underline}
#po{margin:0;padding:0;list-style:none;display:grid;gap:4px}
#po li{padding:6px 10px;border-left:0;background:var(--velo);border-radius:var(--raggio);overflow-wrap:anywhere}
#po b{font-family:var(--mono);letter-spacing:.14em}
#po [aria-current]{background:var(--acc);color:var(--su-acc)}
#la{display:grid;gap:14px}`; }
    html() { return `${this.htmlModi()}
<div class="c"><label for="t" id="lt"></label><textarea id="t" spellcheck="false" autocapitalize="off"></textarea><span class="nota" id="n" role="status"></span></div>
<div id="campo"><div id="fo"><svg viewBox="-24 -24 348 348" role="img" id="sv"><g id="f"></g><g id="m"></g><g id="k"></g></svg><div id="ed" role="group" aria-label="Finestre della griglia" hidden></div></div>
<div id="la"><div class="r"><button type="button" class="p" id="gi">Ruota di 90°</button><button type="button" id="fi">Completa</button><button type="button" id="ri">Ricomincia</button></div>
<label class="sp"><input type="checkbox" id="so">Solleva la griglia</label><ol id="po"></ol></div></div>
<p id="va" role="status"></p>
<div class="r"><button type="button" id="mo" aria-pressed="false">Modifica le finestre</button><button type="button" id="ca">Griglia valida a caso</button><button type="button" id="er">Esempio non valido</button><button type="button" id="pr">Griglia iniziale</button>
<div class="c"><label for="ve">Verso di rotazione</label><select id="ve"><option value="antiorario">Antiorario</option><option value="orario">Orario</option></select></div></div>
<p class="nota" id="le" hidden>Ogni casella mostra il numero della finestra e la posizione da cui si vede: a iniziale, b, c, d dopo ogni rotazione. Il trattino segna una casella mai visibile.</p>
${this.htmlEsito()}`; }
    avvia() {
      this.$('#t').value = this.attr('testo', 'le antiche carte parlano a chi le sa leggere');
      this.$('#ve').value = this.attr('verso', 'antiorario');
      this.f = daNomi(this.attr('finestre', PREDEFINITA));
      this.k = 0; this.mod = false;
      this.avviaModi(() => { this.k = 0; this.tutto(); });
      this.avviaEsito(t => { this.$('#t').value = t; this.k = 0; this.tutto(); });
      const vai = k => () => { this.k = k(); this.tutto(); };
      this.$('#gi').onclick = vai(() => Math.min(3, this.k + 1));
      this.$('#fi').onclick = vai(() => 3);
      this.$('#ri').onclick = vai(() => 0);
      this.$('#t').oninput = vai(() => 0);
      this.$('#ve').onchange = vai(() => 0);
      this.$('#so').onchange = () => this.tutto();
      const metti = f => () => { this.f = f(); this.k = 0; this.tutto(); };
      this.$('#ca').onclick = metti(casuale);
      this.$('#pr').onclick = metti(() => daNomi(this.attr('finestre', PREDEFINITA)));
      this.$('#er').onclick = metti(() => { this.mod = true; return daNomi(ERRATA); });
      this.$('#mo').onclick = () => { this.mod = !this.mod; this.k = 0; this.tutto(); };
      this.$('#ed').innerHTML = Array.from({ length: 36 }, (_, i) => `<button type="button" data-i="${i}"></button>`).join('');
      this.$('#ed').onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const i = +b.dataset.i;
        this.f = this.f.includes(i) ? this.f.filter(x => x !== i) : [...this.f, i].sort((a, b) => a - b);
        this.tutto();
      };
      this.$('#k').innerHTML = [...'ABCDEF'].map((l, i) => `<text class="co" x="${i * 50 + 25}" y="-17">${l}</text><text class="co" x="-17" y="${i * 50 + 25}">${i + 1}</text>`).join('');
      this.tutto();
    }
    tutto() {
      const c = this.modo === 'cifra', verso = this.$('#ve').value, q = controlla(this.f, verso), car = caratteri(this.$('#t').value);
      const testo = c ? car.slice(0, 36).padEnd(36, NULLA) : car.toUpperCase(), n = this.f.length;
      this.$('#lt').textContent = c ? 'Messaggio in chiaro (36 lettere)' : 'Tabella cifrata, letta riga per riga (36 lettere)';
      this.$('#n').textContent = car.length === 36 ? '36 lettere: il foglio è pieno.'
        : car.length > 36 ? `Le lettere sono ${car.length}: se ne usano solo 36.`
        : c ? `Le lettere sono ${car.length}: le altre ${36 - car.length} caselle si riempiono con ${NULLA}.` : `Mancano ${36 - car.length} lettere.`;
      /* foglio: in cifra si riempie una posizione alla volta, in decifra e gia pieno */
      const foglio = Array(36).fill(''), pos = [0, 1, 2, 3].map(k => visibili(this.f, k, verso));
      if (!c) for (let i = 0; i < 36; i++) foglio[i] = testo[i] || '';
      else if (q.valida) for (let k = 0; k <= this.k; k++) pos[k].forEach((p, j) => { foglio[p] = testo[k * 9 + j].toUpperCase(); });
      this.$('#f').innerHTML = `<rect width="300" height="300" fill="var(--mat)"/>` + foglio.map((l, i) => {
        const x = i % 6 * 50, y = Math.floor(i / 6) * 50;
        return `<rect x="${x}" y="${y}" width="50" height="50" fill="none" stroke="var(--su-mat)" stroke-opacity=".3"/><text x="${x + 25}" y="${y + 26}">${l}</text>`;
      }).join('');
      const buchi = this.f.map(i => `M${i % 6 * 50 + 3} ${Math.floor(i / 6) * 50 + 3}v44h44v-44z`).join('');
      const m = this.$('#m');
      m.innerHTML = `<path fill-rule="evenodd" fill="var(--mat2)" stroke="var(--su-mat)" stroke-width="1.5" d="M-8 -8h316v316h-316z${buchi}"/><path d="M150 -5l7 9h-14z" fill="var(--mat)"/>`;
      m.style.transform = `rotate(${(verso === 'orario' ? 90 : -90) * this.k}deg)`;
      m.classList.toggle('su', this.$('#so').checked);
      this.$('#sv').setAttribute('aria-label', `Griglia in posizione ${this.k + 1} di 4. Finestre su ${pos[this.k].map(nome).join(', ')}`);

      this.$('#ed').hidden = !this.mod; this.$('#le').hidden = !this.mod;
      this.$('#mo').setAttribute('aria-pressed', this.mod);
      this.$('#mo').textContent = this.mod ? 'Finestre pronte' : 'Modifica le finestre';
      this.$$('#ed button').forEach((b, i) => {
        const v = q.viste[i], a = this.f.includes(i);
        b.textContent = v.join(' ') || '–'; b.className = v.length === 1 ? '' : 'x';
        b.setAttribute('aria-pressed', a); b.setAttribute('aria-label', `${nome(i)}, ${a ? 'finestra' : 'chiusa'}, vista ${v.length} volte`);
      });
      const va = this.$('#va');
      va.className = q.valida ? 'ok' : 'ko';
      va.textContent = q.valida ? 'Griglia valida: 9 finestre, ogni casella si vede una volta sola.'
        : `Griglia non valida, ${n} ${n === 1 ? 'finestra' : 'finestre'}. ` + (q.doppie.length ? `Viste più volte: ${q.doppie.join(', ')}. ` : '') + (q.mai.length ? `Mai visibili: ${q.mai.join(', ')}.` : '');

      const fermo = !q.valida || this.mod, pieno = c || car.length >= 36;
      this.$('#gi').disabled = this.$('#fi').disabled = fermo || this.k === 3;
      this.$('#ri').disabled = this.k === 0;
      this.$('#po').innerHTML = pos.map((p, k) => `<li${k === this.k ? ' aria-current="step"' : ''}>Posizione ${k + 1}: <b>${q.valida && k <= this.k ? p.map(x => foglio[x] || '·').join('') : '·········'}</b></li>`).join('');
      this.$('#esT').textContent = c ? 'Messaggio cifrato' : 'Messaggio in chiaro';
      const fatto = q.valida && this.k === 3 && pieno;
      this.$('#es').textContent = !q.valida ? '' : c ? foglio.map(l => l || '·').join('').replace(/.{6}(?=.)/g, '$& ')
        : pos.slice(0, this.k + 1).flat().map(p => foglio[p] || '·').join('').toLowerCase();
      this.$('#scambia').disabled = this.$('#copia').disabled = !fatto;
    }
  });
})();
