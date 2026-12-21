/* <cr-scitala testo="..." giro="4" modo="cifra|decifra">
   "giro" = lettere che stanno in un giro di striscia: fa le veci del diametro. */
(() => {
  const { mod, soloLettere, Interattivo, registra } = Crittografia;
  const NULLA = 'x';

  /* Si scrive lungo il bastone, una riga per faccia; srotolando si leggono le colonne. */
  function cifra(testo, giro) {
    let t = soloLettere(testo);
    while (t.length % giro) t += NULLA;
    const colonne = t.length / giro;
    let s = '';
    for (let c = 0; c < colonne; c++) for (let r = 0; r < giro; r++) s += t[r * colonne + c];
    return s.toUpperCase();
  }
  function righe(striscia, giro) {
    const s = soloLettere(striscia);
    return Array.from({ length: giro }, (_, r) => [...s].filter((_, i) => i % giro === r).join(''));
  }
  const decifra = (striscia, giro) => righe(striscia, giro).join('');
  Crittografia.scitala = { cifra, decifra, righe };

  const L = 34, CY = 74; // lato di una lettera sulla striscia, asse del bastone

  registra('cr-scitala', class extends Interattivo {
    get stile() { return `
#b{display:block;max-width:none;touch-action:pan-x;cursor:grab}#b:active{cursor:grabbing}
#b text{font-size:21px;font-weight:600;fill:var(--su-mat)}
#s{display:flex;width:max-content;background:var(--mat);color:var(--su-mat);font-family:var(--mono);font-weight:600}
#s span{width:28px;line-height:36px;text-align:center;border-right:1px solid color-mix(in srgb,var(--su-mat) 18%,transparent)}
#s .f{background:var(--su-mat);color:var(--mat)}
#g{display:grid;gap:2px;margin:0;padding:0;list-style:none}
#g button{width:100%;min-height:36px;padding:4px 10px;border:0;text-align:left;font-family:var(--mono);letter-spacing:.22em;overflow-wrap:anywhere}`; }
    html() { return `${this.htmlModi()}
<div class="c"><label for="t" id="lt"></label><textarea id="t" maxlength="120" spellcheck="false" autocapitalize="off"></textarea></div>
<div class="c"><label for="d">Diametro del bastone: <span id="dv"></span></label><input id="d" type="range" min="2" max="10" step="1"></div>
<div class="sc" id="sc" tabindex="0" role="group" aria-label="Bastone con la striscia avvolta"><svg id="b" role="img"></svg></div>
<div class="c"><label for="v">Ruota il bastone: riga di fronte <span id="vv"></span></label><input id="v" type="range" min="1" step="1"></div>
<div><span class="t">Striscia srotolata</span><div class="sc" tabindex="0" role="group" aria-label="Striscia srotolata"><div id="s"></div></div></div>
<div><span class="t">Lettura lungo il bastone, riga per riga</span><ol id="g"></ol></div>
${this.htmlEsito()}<p class="nota" id="n" role="status"></p>`; }
    avvia() {
      this.$('#t').value = this.attr('testo', 'le navi partono prima della luna nuova');
      this.$('#d').value = this.attr('giro', 4);
      this.rot = 0; // riga di fronte, anche frazionaria durante il trascinamento
      this.avviaModi(() => this.tutto());
      this.avviaEsito(t => { this.$('#t').value = t; this.tutto(); });
      this.su('#t', 'input', () => this.tutto());
      this.su('#d', 'input', () => { this.rot = 0; this.tutto(); });
      this.su('#v', 'input', e => { this.rot = e.target.value - 1; this.disegna(); });
      this.$('#g').onclick = e => { const b = e.target.closest('button'); if (b) { this.rot = +b.dataset.r; this.disegna(); this.$(`#g [data-r="${b.dataset.r}"]`).focus(); } };
      const b = this.$('#b');
      let y0 = null, r0;
      b.onpointerdown = e => { y0 = e.clientY; r0 = this.rot; b.setPointerCapture(e.pointerId); };
      b.onpointermove = e => { if (y0 === null) return; this.rot = r0 - (e.clientY - y0) / L; this.disegna(); };
      b.onpointerup = b.onpointercancel = () => { if (y0 === null) return; y0 = null; this.rot = mod(Math.round(this.rot), this.d); this.disegna(); };
      this.tutto();
    }
    tutto() {
      const c = this.modo === 'cifra', t = this.$('#t').value, d = this.d = +this.$('#d').value;
      this.striscia = c ? cifra(t, d) : soloLettere(t).toUpperCase();
      this.$('#lt').textContent = c ? 'Messaggio in chiaro' : 'Lettere sulla striscia';
      this.$('#dv').textContent = `${d} lettere per giro`;
      this.$('#v').max = d;
      this.$('#esT').textContent = c ? 'Messaggio cifrato' : 'Lettura con questo diametro';
      this.$('#es').textContent = c ? this.striscia : decifra(this.striscia, d);
      const agg = this.striscia.length - soloLettere(t).length;
      this.$('#n').textContent = c
        ? (agg ? `Per chiudere l'ultimo giro ${agg === 1 ? 'è stata aggiunta 1 lettera nulla' : `sono state aggiunte ${agg} lettere nulle`} (${NULLA}).` : '')
        : 'Cambia il diametro finché le righe formano parole.';
      this.disegna();
    }
    disegna() {
      const { d, striscia: S, rot } = this, R = d * L / (2 * Math.PI), n = S.length, g = 2 * Math.PI / d;
      const giri = Math.max(1, Math.ceil(n / d)), x0 = 58, W = x0 * 2 + (giri + .4) * L;
      const X = s => x0 + L / 2 + s / d * L, T = s => (s - rot) * g;
      const fronte = mod(Math.round(rot), d);
      let fasce = '', lettere = '';
      /* Ogni fascia visibile e mezzo giro di elica, fra -90 e +90 gradi. */
      for (let k = -1; k <= giri + 1; k++) {
        const a = Math.max(-.5, rot + (k - .25) * d), z = Math.min(n - .5, rot + (k + .25) * d);
        if (z <= a) continue;
        const p = Array.from({ length: 13 }, (_, i) => a + (z - a) * i / 12), y = s => (CY + R * Math.sin(T(s))).toFixed(1);
        const pt = [...p.map(s => `${(X(s) - L * .47).toFixed(1)},${y(s)}`), ...p.reverse().map(s => `${(X(s) + L * .47).toFixed(1)},${y(s)}`)];
        fasce += `<polygon points="${pt.join(' ')}" fill="var(--mat)"/>`;
      }
      for (let i = 0; i < n; i++) {
        const q = Math.cos(T(i));
        if (q < .15) continue;
        lettere += `<text transform="translate(${X(i).toFixed(1)} ${(CY + R * Math.sin(T(i))).toFixed(1)}) scale(1 ${q.toFixed(2)})" ${i % d === fronte ? '' : 'opacity=".55"'}>${S[i]}</text>`;
      }
      const b = this.$('#b');
      b.setAttribute('viewBox', `0 0 ${W} ${CY * 2}`); b.setAttribute('width', W); b.setAttribute('height', CY * 2);
      b.setAttribute('aria-label', `Bastone da ${d} lettere per giro. Riga di fronte: ${righe(S, d)[fronte]}`);
      b.innerHTML = `<defs><linearGradient id="o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient></defs>
<rect x="4" y="${CY - R}" width="${W - 8}" height="${2 * R}" rx="${Math.min(8, R / 2)}" fill="var(--mat2)"/>${fasce}<rect x="4" y="${CY - R}" width="${W - 8}" height="${2 * R}" rx="${Math.min(8, R / 2)}" fill="url(#o)"/>${lettere}
<path d="M12 ${CY - 7}l12 7-12 7z M${W - 12} ${CY - 7}l-12 7 12 7z" fill="var(--mat)"/>`;
      this.$('#v').value = fronte + 1; this.$('#vv').textContent = fronte + 1;
      this.$('#s').innerHTML = [...S].map((l, i) => `<span${i % d === fronte ? ' class="f"' : ''}>${l}</span>`).join('');
      this.$('#g').innerHTML = righe(S, d).map((r, i) => `<li><button type="button" data-r="${i}" aria-pressed="${i === fronte}">${r || '–'}</button></li>`).join('');
    }
  });
})();
