/* <cr-alberti testo="..." posizione="3" passo="0" dischi="moderni|storici" modo="cifra|decifra">
   posizione = quale lettera del disco interno sta davanti alla prima del disco esterno (0 = la prima).
   passo = ogni quante lettere il disco interno avanza di un posto (0 = resta fermo). */
(() => {
  const { ALFABETO, mod, pulisci, Interattivo, registra } = Crittografia;
  const DISCHI = {
    moderni: { fuori: ALFABETO, dentro: ALFABETO.toUpperCase() },
    /* Trattato di Alberti: esterno in chiaro con le cifre 1-4, interno mescolato. */
    storici: { fuori: 'ABCDEFGILMNOPQRSTVXZ1234', dentro: 'gklnprtuz&xysomqihfdbace' }
  };
  /* Il disco storico non ha H J K U W Y: si adatta la grafia, la H cade. */
  const adatta = t => pulisci(t).replace(/h/g, '').replace(/[jy]/g, 'i').replace(/k/g, 'c').replace(/u/g, 'v').replace(/w/g, 'vv').toUpperCase();
  /* Restituisce una voce per carattere: indici sui dischi e avanzamento. */
  function passi(testo, { posizione = 0, passo = 0, dischi = 'moderni', decifra = false } = {}) {
    const { fuori, dentro } = DISCHI[dischi], N = fuori.length;
    const da = decifra ? dentro : fuori, a = decifra ? fuori : dentro;
    let t = decifra || dischi === 'moderni' ? pulisci(testo) : adatta(testo);
    if (decifra && dischi === 'moderni') t = t.toUpperCase();
    let n = 0;
    return [...t].map(l => {
      const i = da.indexOf(l);
      if (i < 0) return { da: l, a: l };
      const av = passo ? Math.floor(n / passo) : 0, k = posizione + av;
      n++;
      const j = mod(i + (decifra ? -k : k), N);
      return { da: l, a: a[j], av, fuori: decifra ? j : i, dentro: decifra ? i : j };
    });
  }
  const unisci = p => p.map(x => x.a).join('');
  Crittografia.alberti = { DISCHI, passi, cifra: (t, o) => unisci(passi(t, o)), decifra: (t, o) => unisci(passi(t, { ...o, decifra: true })) };

  registra('cr-alberti', class extends Interattivo {
    get stile() { return `
#campo{display:grid;gap:18px}#la{display:grid;gap:14px}
@container (min-width:660px){#campo{grid-template-columns:minmax(0,420px) minmax(0,1fr);align-items:center}}
#d{width:100%;max-width:420px;touch-action:none}
#d .an{cursor:grab}#d .an:active{cursor:grabbing}
#d text{pointer-events:none;font-weight:600}
#fu text{font-size:17px;fill:var(--su-mat)}#de text{font-size:16px;fill:#fff}
#d .s{font-size:25px!important;text-decoration:underline}
#pa{display:flex;flex-wrap:wrap;gap:4px 0;font-family:var(--mono);line-height:1.5}
#pa span{display:grid;width:1.7em;text-align:center;cursor:pointer;padding:2px 0;white-space:pre}
#pa .q{background:var(--acc);color:var(--su-acc);border-radius:3px}`; }
    html() { return `<div class="r">${this.htmlModi()}<div class="c"><label for="di">Dischi</label><select id="di"><option value="moderni">26 lettere in ordine</option><option value="storici">24 caselle, come nel trattato di Alberti</option></select></div></div>
<div class="c"><label for="t" id="lt"></label><textarea id="t" maxlength="300" spellcheck="false" autocapitalize="off"></textarea></div>
<div id="campo"><svg id="d" viewBox="-206 -206 412 412" role="img"><g id="fu"></g><g id="de"></g><circle r="13" fill="var(--mat)" stroke="var(--su-mat)"/><circle r="4" fill="var(--su-mat)"/><path d="M0 -154l7 -10h-14z" fill="var(--acc)"/></svg>
<div id="la"><p id="al" class="ok" role="status"></p>
<div class="c"><label for="po" id="lp"></label><select id="po"></select></div>
<div class="r"><button type="button" id="me">Disco interno indietro</button><button type="button" id="pi">Disco interno avanti</button></div>
<div class="c"><label for="pas">Ogni quante lettere avanza di un posto (0 = mai)</label><input type="number" id="pas" min="0" max="50" inputmode="numeric"></div></div></div>
<div><span class="t">Una lettera alla volta</span><div id="pa"></div></div>
<div class="r"><button type="button" id="pr">Lettera precedente</button><button type="button" id="su">Lettera successiva</button></div>
${this.htmlEsito()}<p class="nota" id="no"></p>`; }
    avvia() {
      this.$('#t').value = this.attr('testo', 'la cupola sarà alta');
      this.$('#di').value = this.attr('dischi', 'moderni') === 'storici' ? 'storici' : 'moderni';
      this.$('#pas').value = this.attr('passo', 0);
      this.o = 0; this.n = -this.attr('posizione', 3); // scatti dei due dischi, in senso orario
      this.cur = 0;
      this.avviaModi(() => { this.cur = 0; this.tutto(); });
      this.avviaEsito(t => { this.$('#t').value = t; this.cur = 0; this.tutto(); });
      this.su('#t,#pas', 'input', () => { this.cur = 0; this.tutto(); });
      this.$('#di').onchange = () => { this.o = 0; this.n = this.dischi === 'storici' ? 0 : -3; this.cur = 0; this.montati = ''; this.tutto(); };
      this.$('#po').onchange = e => { this.n = this.o - e.target.value; this.cur = 0; this.tutto(); };
      this.$('#me').onclick = () => { this.n++; this.cur = 0; this.tutto(); };
      this.$('#pi').onclick = () => { this.n--; this.cur = 0; this.tutto(); };
      this.$('#pa').onclick = e => { const s = e.target.closest('[data-i]'); if (s) { this.cur = +s.dataset.i; this.tutto(); } };
      this.$('#su').onclick = () => { this.cur++; this.tutto(); };
      this.$('#pr').onclick = () => { this.cur--; this.tutto(); };
      this.trascina('#fu', 'o'); this.trascina('#de', 'n');
      this.tutto();
    }
    get dischi() { return this.$('#di').value; }
    get N() { return DISCHI[this.dischi].fuori.length; }
    /* Entrambi i dischi girano; al rilascio scattano sulla casella piu vicina. */
    trascina(q, campo) {
      const g = this.$(q), svg = this.$('#d');
      const ang = e => { const r = svg.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
      let prima = null;
      g.onpointerdown = e => { prima = ang(e); g.setPointerCapture(e.pointerId); if (this.cur) { this.cur = 0; this.tutto(); } };
      g.onpointermove = e => {
        if (prima === null) return;
        const a = ang(e); this[campo] += (mod(a - prima + 180, 360) - 180) / (360 / this.N); prima = a; this.gira();
      };
      g.onpointerup = g.onpointercancel = () => { if (prima === null) return; prima = null; this[campo] = Math.round(this[campo]); this.tutto(); };
    }
    gira(av = 0) {
      const s = 360 / this.N;
      this.$('#fu').setAttribute('transform', `rotate(${this.o * s})`);
      this.$('#de').setAttribute('transform', `rotate(${(this.n - av) * s})`);
    }
    monta() {
      if (this.montati === this.dischi) return;
      this.montati = this.dischi;
      const { fuori, dentro } = DISCHI[this.dischi], s = 360 / this.N;
      const anello = (al, r1, r2, rt, col, lin) => `<circle class="an" r="${r1}" fill="${col}" stroke="var(--su-mat)" stroke-width="1.5"/>` +
        [...al].map((l, i) => `<path d="M0 ${-r1}V${-r2}" stroke="${lin}" stroke-opacity=".45" transform="rotate(${(i + .5) * s})"/><text data-i="${i}" transform="rotate(${i * s}) translate(0 ${-rt})">${l === '&' ? '&amp;' : l}</text>`).join('');
      this.$('#fu').innerHTML = anello(fuori, 203, 156, 181, 'var(--mat)', 'var(--su-mat)');
      this.$('#de').innerHTML = anello(dentro, 155, 108, 132, 'var(--mat2)', '#fff') + `<circle r="107" fill="none" stroke="#fff" stroke-opacity=".45"/>`;
      this.$('#lp').textContent = `Lettera interna davanti alla ${fuori[0]}`;
      this.$('#po').innerHTML = [...dentro].map((l, i) => `<option value="${i}">${l === '&' ? '&amp;' : l}</option>`).join('');
    }
    tutto() {
      this.monta();
      const c = this.modo === 'cifra', N = this.N, D = DISCHI[this.dischi], st = this.dischi === 'storici';
      const posizione = mod(this.o - this.n, N), passo = Math.max(0, Math.floor(+this.$('#pas').value) || 0);
      const p = passi(this.$('#t').value, { posizione, passo, dischi: this.dischi, decifra: !c });
      const lett = p.map((x, i) => x.av === undefined ? -1 : i).filter(i => i >= 0);
      this.cur = Math.max(0, Math.min(this.cur, lett.length - 1));
      const q = p[lett[this.cur]];
      this.$('#po').value = posizione; this.gira(q ? q.av : 0);
      this.$$('#d .s').forEach(e => e.classList.remove('s'));
      if (q) { this.$(`#fu [data-i="${q.fuori}"]`).classList.add('s'); this.$(`#de [data-i="${q.dentro}"]`).classList.add('s'); }
      const ora = mod(posizione + (q ? q.av : 0), N);
      this.$('#al').textContent = `${D.fuori[0]} sta davanti a ${D.dentro[ora]}.` + (q ? ` Qui ${q.da} diventa ${q.a}.` : '');
      this.$('#d').setAttribute('aria-label', `Due dischi: ${D.fuori[0]} esterna davanti a ${D.dentro[ora]} interna`);
      let j = 0;
      const pa = this.$('#pa'); pa.textContent = '';
      p.forEach(x => {
        const s = document.createElement('span');
        if (x.av !== undefined) { s.dataset.i = j; if (j++ === this.cur) s.className = 'q'; }
        const a = document.createElement('b'), b = document.createElement('b'); a.textContent = x.da; b.textContent = x.a; s.append(a, b); pa.append(s);
      });
      this.$('#pr').disabled = this.cur <= 0; this.$('#su').disabled = this.cur >= lett.length - 1;
      this.$('#lt').textContent = c ? 'Messaggio in chiaro' : 'Messaggio cifrato';
      this.$('#esT').textContent = c ? 'Messaggio cifrato' : 'Messaggio in chiaro';
      this.$('#es').textContent = unisci(p);
      this.$('#no').textContent = (st ? 'Sul disco storico il chiaro è maiuscolo e il cifrato minuscolo. Mancano H, J, K, U, W, Y: la H cade, le altre si scrivono I, C, V, VV, I. ' : '')
        + (passo ? 'Il disco cambia posizione durante il messaggio: la stessa lettera può avere cifrature diverse.' : 'Con il disco fermo si usa un solo alfabeto cifrante.');
    }
  });
})();
