/* <cr-frequenze testo="..." chiave="..."> Senza attributi propone messaggi gia pronti. */
(() => {
  const { ALFABETO, pulisci, soloLettere, Interattivo, registra } = Crittografia;
  /* Percentuali dell'italiano, da Wikipedia "Letter frequency". */
  const ITALIANO = { a: 11.745, b: .927, c: 4.501, d: 3.736, e: 11.792, f: 1.153, g: 1.644, h: .636, i: 10.143, j: .011, k: .009, l: 6.51, m: 2.512, n: 6.883, o: 9.832, p: 3.056, q: .505, r: 6.367, s: 4.981, t: 5.623, u: 3.011, v: 2.097, w: .033, x: .003, y: .02, z: 1.181 };
  /* Alfabeto da parola chiave: lettere senza ripetizioni, poi le altre
     a partire da quella che segue l'ultima. Chiave vuota = alfabeto normale. */
  function alfabetoDaChiave(chiave) {
    const k = [...new Set(soloLettere(chiave))], da = k.length ? ALFABETO.indexOf(k[k.length - 1]) + 1 : 0;
    for (let i = 0; i < 26; i++) { const l = ALFABETO[(da + i) % 26]; if (!k.includes(l)) k.push(l); }
    return k.join('').toUpperCase();
  }
  const cifra = (t, al) => pulisci(t).replace(/[a-z]/g, l => al[ALFABETO.indexOf(l)]);
  const decifra = (t, al) => pulisci(t).toUpperCase().replace(/[A-Z]/g, l => ALFABETO[al.indexOf(l)]);
  function conta(t) {
    const s = soloLettere(t), n = {};
    for (const l of ALFABETO) n[l] = 0;
    for (const l of s) n[l]++;
    return { totale: s.length, n };
  }
  Crittografia.frequenze = { ITALIANO, alfabetoDaChiave, cifra, decifra, conta };

  const MESSAGGI = [
    ['Chi studia una lingua impara presto che le lettere non sono tutte uguali. Alcune compaiono in quasi ogni parola, altre si fanno vedere di rado. Se un messaggio segreto scambia sempre la stessa lettera con lo stesso segno, la quantità resta visibile e il segreto comincia a cedere. Basta contare con pazienza, provare le lettere più comuni e correggere gli errori.', 'medaglia'],
    ['La nave lasciò il porto prima del sole, con poca acqua e molte speranze. Il capitano teneva nella cabina una lettera chiusa, scritta in segni che nessuno a bordo sapeva leggere. Quando il vento girò a nord, un giovane marinaio notò che un segno tornava più spesso degli altri, e da quel momento la lettera non fu più al sicuro.', 'zaffiro'],
    ['Nella bottega del copista ogni libro nasceva lentamente. La mano seguiva la riga, la penna tornava nel calamaio, la carta beveva il nero. Un giorno arrivò un foglio pieno di lettere senza senso e il maestro sorrise. Disse agli allievi di non cercare le parole, ma di contare i segni, perché anche il disordine ha le sue abitudini.', 'calendario']
  ];
  const SCALA = 16; // altezza massima dei due istogrammi, in percentuale
  const pc = v => v.toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';

  registra('cr-frequenze', class extends Interattivo {
    get stile() { return `
#te{max-height:340px;overflow-y:auto;padding:12px;background:var(--velo);border-radius:var(--raggio);font-family:var(--mono);line-height:1.25}
#te .w1{display:inline-flex;margin:0 .55em .5em 0}
#te i{font-style:normal;display:grid;width:1.05em;text-align:center;cursor:pointer}
#te i b{font-weight:700;color:var(--acc);min-height:1.25em}
#te .q{background:var(--acc);color:var(--su-acc);border-radius:3px}#te .q b{color:inherit}
.g{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:10px 2px;margin-top:6px}
@container (min-width:640px){.g{grid-template-columns:repeat(26,minmax(0,1fr))}}
.g button{display:grid;grid-template-rows:96px auto auto;min-width:0;padding:0;border:0;border-radius:4px;background:none;font-family:var(--mono);font-size:15px;line-height:1.35;color:inherit}
.g button:hover{background:var(--velo)}
.g .h{display:flex;align-items:end;border-bottom:1px solid var(--riga)}
.g .h i{display:block;width:100%;min-height:1px;border-radius:4px 4px 0 0;background:var(--cr-barra,var(--acc))}
#gi .h i{background:var(--cr-barra-italiano,color-mix(in srgb,currentColor 58%,transparent))}
.g .z{min-height:1.35em;font-weight:700}
.g button[aria-pressed=true]{background:var(--velo);outline:2px solid var(--acc)}
#in{min-height:1.6em}
summary{min-height:44px;padding:10px 0;font-weight:600;cursor:pointer}
#pr{display:grid;gap:12px}`; }
    html() { return `<p>Scegli una lettera cifrata, poi la lettera italiana che le corrisponde secondo te.</p>
<div id="te" tabindex="0" role="group" aria-label="Messaggio cifrato"></div>
<p id="in" role="status"></p>
<div><span class="t">Lettere del messaggio cifrato</span><div class="g" id="gc"></div></div>
<div><span class="t">Lettere della lingua italiana</span><div class="g" id="gi"></div></div>
<div class="r"><div class="c"><label for="or">Ordine delle barre</label><select id="or"><option value="f">Dalla più frequente</option><option value="a">Alfabetico</option></select></div>
<button type="button" id="ab">Abbina per frequenza</button><button type="button" id="ai">Svela una lettera</button><button type="button" id="to">Togli l'abbinamento</button><button type="button" id="az">Azzera</button></div>
<div class="r"><button type="button" class="p" id="al">Altro messaggio</button></div>
<details><summary>Cifra un messaggio tuo</summary><div id="pr"><div class="c"><label for="t">Messaggio in chiaro</label><textarea id="t" maxlength="1500"></textarea></div>
<div class="c"><label for="k">Parola chiave</label><input type="text" id="k" maxlength="40" autocapitalize="off" spellcheck="false"></div><p class="nota">Alfabeto cifrante: <span id="ac"></span></p><div><button type="button" id="ci">Cifra e mostra</button></div></div></details>
${this.htmlEsito(false)}`; }
    avvia() {
      this.i = 0;
      this.$('#k').value = this.attr('chiave', 'compasso');
      this.$('#t').value = this.attr('testo', '');
      this.su('#k', 'input', () => this.chiave()); this.chiave();
      this.$('#te').onclick = e => { const x = e.target.closest('[data-l]'); if (x) this.scegli(x.dataset.l); };
      this.$('#gc').onclick = e => { const b = e.target.closest('button'); if (b) this.scegli(b.dataset.l); };
      this.$('#gi').onclick = e => { const b = e.target.closest('button'); if (b) this.abbina(this.sel, b.dataset.l); };
      /* da tastiera: con una barra cifrata attiva basta digitare la lettera in chiaro */
      this.$('#gc').onkeydown = e => { if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) { this.sel = e.target.dataset.l; this.abbina(this.sel, e.key.toLowerCase()); } };
      this.$('#or').onchange = () => this.disegna();
      this.$('#az').onclick = () => { this.m = {}; this.disegna(); };
      this.$('#to').onclick = () => { delete this.m[this.sel]; this.disegna(); };
      this.$('#ab').onclick = () => { this.m = {}; const it = this.italiane('f'); this.cifrate('f').filter(l => this.co.n[l.toLowerCase()]).forEach((l, i) => { this.m[l] = it[i]; }); this.disegna(); };
      this.$('#ai').onclick = () => {
        const l = this.cifrate('f').find(l => this.co.n[l.toLowerCase()] && this.m[l] !== this.vera(l));
        if (l) { this.sel = l; this.abbina(l, this.vera(l)); }
      };
      this.$('#al').onclick = () => { this.i = (this.i + 1) % MESSAGGI.length; this.carica(MESSAGGI[this.i][0], alfabetoDaChiave(MESSAGGI[this.i][1])); };
      this.$('#ci').onclick = () => { if (soloLettere(this.$('#t').value)) { this.carica(this.$('#t').value, this.chiave()); this.$('#te').scrollIntoView({ block: 'nearest' }); } };
      this.avviaEsito();
      const t = this.attr('testo');
      if (t) this.carica(t, this.chiave()); else this.carica(MESSAGGI[0][0], alfabetoDaChiave(MESSAGGI[0][1]));
    }
    chiave() { const a = alfabetoDaChiave(this.$('#k').value); this.$('#ac').textContent = a; return a; }
    carica(chiaro, alfabeto) {
      this.alf = alfabeto; this.cifrato = cifra(chiaro, alfabeto); this.co = conta(this.cifrato); this.m = {};
      this.sel = this.cifrate('f')[0]; this.disegna();
    }
    vera(l) { return ALFABETO[this.alf.indexOf(l)]; }
    cifrate(o) { const a = [...ALFABETO]; if (o === 'f') a.sort((x, y) => this.co.n[y] - this.co.n[x] || (x < y ? -1 : 1)); return a.map(l => l.toUpperCase()); }
    italiane(o) { const a = [...ALFABETO]; if (o === 'f') a.sort((x, y) => ITALIANO[y] - ITALIANO[x]); return a; }
    scegli(l) { this.sel = l; this.disegna(); }
    abbina(l, p) {
      if (!l || !this.co.n[l.toLowerCase()]) return;
      for (const x in this.m) if (this.m[x] === p) delete this.m[x]; // una lettera in chiaro vale per una sola cifrata
      this.m[l] = p; this.disegna();
    }
    disegna() {
      const o = this.$('#or').value, { n, totale } = this.co, m = this.m, inv = {}, fuoco = this.shadowRoot.activeElement;
      const chi = fuoco && fuoco.dataset.l && [fuoco.parentNode.id, fuoco.dataset.l];
      for (const l in m) inv[m[l]] = l;
      const barra = (l, v, sotto, sel, spento, et) => `<button type="button" data-l="${l}" aria-pressed="${sel}" ${spento ? 'disabled' : ''} title="${et}" aria-label="${et}"><span class="h"><i style="height:${Math.min(100, v / SCALA * 100)}%"></i></span><span>${l}</span><span class="z">${sotto || ''}</span></button>`;
      this.$('#gc').innerHTML = this.cifrate(o).map(l => { const q = n[l.toLowerCase()], v = q / totale * 100; return barra(l, v, m[l], l === this.sel, !q, `${l}: ${q} volte, ${pc(v)}${m[l] ? `, abbinata a ${m[l]}` : ''}`); }).join('');
      this.$('#gi').innerHTML = this.italiane(o).map(l => barra(l, ITALIANO[l], inv[l], m[this.sel] === l, false, `${l}: ${pc(ITALIANO[l])} in italiano${inv[l] ? `, abbinata a ${inv[l]}` : ''}`)).join('');
      if (chi) this.$(`#${chi[0]} [data-l="${chi[1]}"]`)?.focus({ preventScroll: true });
      const te = this.$('#te'), y = te.scrollTop;
      te.textContent = '';
      for (const p of this.cifrato.split(/\s+/)) {
        const w = document.createElement('span'); w.className = 'w1';
        for (const l of p) {
          const i = document.createElement('i'), a = document.createElement('span'), b = document.createElement('b'), let_ = /[A-Z]/.test(l);
          a.textContent = l; b.textContent = let_ ? m[l] || '·' : l;
          if (let_) { i.dataset.l = l; if (l === this.sel) i.className = 'q'; }
          i.append(a, b); w.append(i);
        }
        te.append(w);
      }
      te.scrollTop = y;
      const tutte = this.cifrate('f').filter(l => n[l.toLowerCase()]), giuste = tutte.every(l => m[l] === this.vera(l));
      const q = n[this.sel.toLowerCase()], pieno = tutte.every(l => m[l]);
      this.$('#in').className = giuste ? 'ok' : '';
      this.$('#in').textContent = giuste ? 'Messaggio decifrato: tutte le lettere sono al loro posto.'
        : `${this.sel} compare ${q} ${q === 1 ? 'volta' : 'volte'} su ${totale}, ${pc(q / totale * 100)}.` + (m[this.sel] ? ` L'hai abbinata a ${m[this.sel]}, che in italiano vale ${pc(ITALIANO[m[this.sel]])}.` : ' Non è ancora abbinata.') + (pieno ? ' Tutte le lettere hanno un abbinamento, ma qualcuno è sbagliato.' : '');
      this.$('#to').disabled = !m[this.sel];
      this.$('#ai').disabled = giuste;
      this.$('#esT').textContent = 'Testo ricostruito finora';
      this.$('#es').textContent = this.cifrato.replace(/[A-Z]/g, l => m[l] || '·');
    }
  });
})();
