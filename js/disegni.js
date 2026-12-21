/* Illustrazioni originali, una per tappa. Tutte 240 x 360, con il soggetto al centro. */
const Disegni = (() => {
  const seq = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
  const svg = (dentro, d = '') => `<svg viewBox="0 0 240 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${d ? `<defs>${d}</defs>` : ''}${dentro}</svg>`;

  /* Definizione: chiave e lettera sigillata */
  const definizione = () => svg(`
    <path d="M14 206 232 184 240 340 24 360z" fill="#b98a12"/>
    <g transform="rotate(-5 120 262)">
      <rect x="10" y="186" width="220" height="146" fill="#fffdf6"/>
      <path d="M10 332 98 252h44l88 80z" fill="#eee5cc"/>
      <path d="M10 186 120 282 230 186z" fill="#f8f1dc"/>
      <path d="M10 186 120 282 230 186" fill="none" stroke="#1d1712" stroke-width="2.5"/>
      <path d="M10 332 92 258M230 332 148 258" stroke="#1d1712" stroke-width="2"/>
      <rect x="10" y="186" width="220" height="146" fill="none" stroke="#1d1712" stroke-width="2.5"/>
      <path d="M120 226c16-4 22 6 32 12s14 18 10 30-2 22-16 28-20 10-34 4-26-4-30-18-10-20-2-32 6-20 20-22z" fill="#8f1717"/>
      <path d="M120 226c16-4 22 6 32 12s14 18 10 30c-8-22-26-34-60-20 4-10 6-20 18-22z" fill="#c93a2c"/>
      <circle cx="121" cy="262" r="23" fill="#a81f1b"/>
      <circle cx="121" cy="257" r="7" fill="#1d1712"/><path d="M118 259h6l4 18h-14z" fill="#1d1712"/>
    </g>
    <g fill="#1d1712">
      <path fill-rule="evenodd" d="M120 12a37 37 0 1 1 0 74 37 37 0 0 1 0-74zm0 15a22 22 0 1 0 0 44 22 22 0 0 0 0-44z"/>
      <circle cx="120" cy="12" r="8"/><circle cx="83" cy="49" r="8"/><circle cx="157" cy="49" r="8"/>
      <rect x="106" y="84" width="28" height="9" rx="3"/><rect x="112" y="90" width="16" height="104"/>
      <rect x="108" y="102" width="24" height="7" rx="3"/>
      <path d="M128 144h32v12h-10v8h10v14h-12v8h-20z"/>
    </g>
    <path d="M115 92v100" stroke="#6d5b45" stroke-width="3"/><path d="M96 34a30 30 0 0 1 20-14" fill="none" stroke="#6d5b45" stroke-width="4" stroke-linecap="round"/>`);

  /* Scitala: bastone nero, striscia avvolta */
  const greca = y => `<g fill="none" stroke="#1a100b" stroke-width="5">${seq(8, i => `<path d="M${i * 32 - 4} ${y + 24}h28v-22h-20v13h10"/>`)}</g><path d="M0 ${y - 7}h240M0 ${y + 33}h240" stroke="#1a100b" stroke-width="4"/>`;
  /* Ogni giro mostra tre lettere, la quarta sta dietro: il messaggio si legge dall'alto in basso. */
  const scitala = righe => {
    const t = Array.from({ length: 7 }, (_, i) => (righe || []).slice(0, 3).map(r => r[i] || ' '));
    return svg(`${greca(12)}${greca(320)}
    <rect x="76" y="58" width="88" height="248" fill="#1a100b"/><path d="M70 56h100v14H70zM70 294h100v14H70z" fill="#1a100b"/>
    <path d="M86 58v248" stroke="#7a3a1c" stroke-width="4"/>
    ${seq(7, i => { const y = 78 + i * 30; return `<path d="M70 ${y + 10} Q120 ${y + 14} 170 ${y - 8} V${y + 16} Q120 ${y + 38} 70 ${y + 34}z" fill="#f3dfb4"/><path d="M146 ${y + 1} Q160 ${y - 3} 170 ${y - 8} V${y + 16} Q160 ${y + 21} 146 ${y + 25}z" fill="#cfab70"/>
      <g fill="#1a100b" font-family="'GFS Neohellenic','Gill Sans',sans-serif" font-weight="700" font-size="21" text-anchor="middle">${[...t[i]].map((c, j) => `<text x="${90 + j * 28}" y="${y + 30 - j * 5}">${c}</text>`).join('')}</g>`; })}
    <path d="M70 268 C30 272 22 292 40 300 S66 316 30 318 L30 294 C36 290 4 292 8 268 S40 246 70 244z" fill="#f3dfb4"/><path d="M70 268 C30 272 22 292 40 300" fill="none" stroke="#cfab70" stroke-width="4"/>`);
  };

  /* Cesare: corona d'alloro su lapide */
  const cesare = () => {
    const ramo = s => seq(11, i => {
      const a = (100 + i * 15.5) * Math.PI / 180, x = 120 + s * 72 * Math.cos(a) * -1, y = 112 + 72 * Math.sin(a) * 1;
      const g = s * -(100 + i * 15.5) + (s > 0 ? 0 : 180) + 90;
      return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)})"><path d="M0 0C6-14 20-18 32-14 28-2 14 4 0 0z" fill="#e2b64c"/><path d="M0 0C10 8 22 10 32 5 26-3 12-6 0 0z" fill="#a87722"/></g>`;
    });
    const lett = 'font-family="Cinzel,\'Trajan Pro\',serif" font-weight="700" text-anchor="middle"';
    return svg(`${ramo(1)}${ramo(-1)}
    <text x="120" y="134" ${lett} font-size="62" fill="#fff4e2">+3</text>
    <path d="M0 214h240v146H0z" fill="#d9cfc0"/><path d="M0 206h240v14H0z" fill="#fbf5ea"/><path d="M0 220h240v7H0z" fill="#a89b89"/>
    <path d="M20 240l38 30-10 26 30 40M214 250l-20 36 16 60" fill="none" stroke="#b9ad9b" stroke-width="2"/>
    <g ${lett} font-size="36" fill="#57180f">${['A', 'B', 'C', 'D', 'E'].map((c, i) => `<text x="${24 + i * 48}" y="268">${c}</text>`).join('')}</g>
    <g fill="#8e1f1c">${seq(5, i => `<path d="M${21 + i * 48} 277h6v13h7l-10 13-10-13h7z"/>`)}</g>
    <g ${lett} font-size="36" fill="#57180f">${['D', 'E', 'F', 'G', 'H'].map((c, i) => `<text x="${24 + i * 48}" y="340">${c}</text>`).join('')}</g>`);
  };

  /* Al-Kindi: le barre del conteggio diventano una città */
  const frequenze = () => {
    const h = [58, 96, 150, 74, 120, 46, 88], w = 28;
    const stella = (x, y, r, f) => `<g transform="translate(${x} ${y})" fill="${f}"><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}"/><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" transform="rotate(45)"/></g>`;
    return svg(`<rect width="240" height="360" fill="#1f7f8c"/>
    ${seq(8, r => seq(6, c => stella(c * 48, r * 52 + 4, 10, '#0f3d86') + stella(c * 48, r * 52 + 4, 5, '#e7bd55')))}
    <path d="M14 360V150C14 84 76 62 120 14 164 62 226 84 226 150V360z" fill="#e7bd55"/>
    <path d="M24 360V152C24 94 80 74 120 30 160 74 216 94 216 152V360z" fill="#0a2358"/>
    <path d="M136 84a22 22 0 1 0 12 34 18 18 0 1 1-12-34z" fill="#fff3cf"/>
    <g fill="#fff3cf"><circle cx="76" cy="122" r="2"/><circle cx="172" cy="112" r="2"/><circle cx="188" cy="152" r="1.6"/><circle cx="58" cy="164" r="1.6"/><circle cx="96" cy="144" r="1.4"/></g>
    ${h.map((v, i) => { const x = 25 + i * 27.5, y = 344 - v, f = i === 2 ? '#f0c75e' : '#4fb3b8', s = i === 2 ? '#c4922b' : '#2f8a94';
      return `<rect x="${x}" y="${y}" width="24" height="${v + 16}" fill="${f}"/><rect x="${x + 17}" y="${y}" width="7" height="${v + 16}" fill="${s}"/><path d="M${x} ${y}c-3-13 9-17 12-26 3 9 15 13 12 26z" fill="${f}"/><path d="M${x + 12} ${y - 26}c3 9 15 13 12 26h-7c2-12-3-18-5-26z" fill="${s}"/><path d="M${x + 8} ${y + 22}v-8a4 4 0 0 1 8 0v8z" fill="#0a2358"/>`; }).join('')}`);
  };

  /* Alberti: disco fisso e disco mobile, posizione A = g */
  const alberti = () => {
    const anello = (s, r, size, f, extra = '') => [...s].map((c, i) => `<text transform="rotate(${i * 15} 120 180)" x="120" y="${180 - r}" text-anchor="middle" font-size="${size}" fill="${f}" ${extra}>${c === '&' ? '&amp;' : c}</text>`).join('');
    const tacche = (a, b, st) => seq(24, i => `<path d="M120 ${180 - a}V${180 - b}" transform="rotate(${i * 15 + 7.5} 120 180)" stroke="${st}" stroke-width="1.6"/>`);
    return svg(`
    <g stroke="#1b1714" stroke-width="1.3" opacity=".5">${seq(36, i => `<path d="M${-60 + i * 9} 360 ${i * 9 + 30} 0"/>`)}</g>
    <g transform="translate(8 14) scale(.92)"><circle cx="128" cy="190" r="116" fill="#1b1714"/>
    <circle cx="120" cy="180" r="116" fill="#fffef9" stroke="#1b1714" stroke-width="4"/>
    <circle cx="120" cy="180" r="84" fill="#c8321f" stroke="#1b1714" stroke-width="3"/>
    <circle cx="120" cy="180" r="54" fill="#fffef9" stroke="#1b1714" stroke-width="3"/>
    ${tacche(116, 84, '#1b1714')}${tacche(84, 54, '#1b1714')}
    <g font-family="'IM Fell English',Georgia,serif">${anello(Cifrari.FISSO, 93, 20, '#1b1714')}${anello(Cifrari.MOBILE, 63, 20, '#fffef9')}</g>
    ${seq(8, i => `<path d="M120 180 L112 160 120 ${i % 2 ? 146 : 130} 128 160z" fill="${i % 2 ? '#c8321f' : '#1b1714'}" transform="rotate(${i * 45} 120 180)"/>`)}
    <circle cx="120" cy="180" r="9" fill="#fffef9" stroke="#1b1714" stroke-width="3"/>
    <path d="M120 60l-9-16h18z" fill="#c8321f"/></g>`);
  };

  /* Vigenère: tavola e penna */
  const vigenere = () => {
    const riga = 7, col = 4;
    return svg(`<path d="M4 8h232v344H4z" fill="#f4f7f4"/><path d="M4 8h232v344H4z" fill="none" stroke="#14202a" stroke-width="3"/>
    <rect x="${10 + col * 22}" y="14" width="22" height="${22 * (riga + 1)}" fill="#b9402e"/><rect x="10" y="${14 + riga * 22}" width="${22 * (col + 1)}" height="22" fill="#b9402e"/>
    <g font-family="'IM Fell DW Pica',Georgia,serif" font-size="16" text-anchor="middle">${seq(15, r => seq(10, c => {
      const on = (c === col && r <= riga) || (r === riga && c <= col);
      return `<text x="${21 + c * 22}" y="${31 + r * 22}" fill="${on ? '#fff' : '#14202a'}">${Cifrari.AZ[(r + c) % 26]}</text>`; }))}</g>
    <path d="M232 128C190 150 152 200 ${104} 188 L110 180C120 140 170 96 232 60z" fill="#14202a" opacity=".22"/>
    <path d="M236 84C196 92 146 126 126 166L108 186 130 176C180 172 220 140 236 128z" fill="#fff"/>
    <path d="M236 128C220 140 180 172 130 176L236 100z" fill="#7fa3ad"/><path d="M107 187 236 98" stroke="#14202a" stroke-width="2.5"/>
    <path d="M236 84C196 92 146 126 126 166L108 186 130 176C180 172 220 140 236 128" fill="none" stroke="#14202a" stroke-width="2"/>`);
  };

  /* Griglia rotante: lastra d'ottone sopra la tabella di lettere */
  const griglia = tab => {
    const s = 33, x0 = 21, y0 = 81;
    const ap = Cifrari.FINESTRE;
    const buchi = ap.map(([r, c]) => `M${x0 + c * s + 3} ${y0 + r * s + 3}h${s - 6}v${s - 6}h${6 - s}z`).join('');
    const x = x0 - 13, L = 6 * s + 26;
    return svg(`<rect x="6" y="66" width="228" height="228" fill="#f5efdd" transform="rotate(7 120 180)"/>
    <rect x="${x0}" y="${y0}" width="${6 * s}" height="${6 * s}" fill="#fff8e4"/>
    <g font-family="'Old Standard TT',Georgia,serif" font-weight="700" font-size="24" fill="#142a22" text-anchor="middle">${ap.map(([r, c]) => `<text x="${x0 + c * s + s / 2}" y="${y0 + r * s + 25}">${tab ? tab[r][c] : Cifrari.AZ[(r * 6 + c * 5) % 26]}</text>`).join('')}</g>
    <path fill-rule="evenodd" d="M${x} ${y0 - 13}h${L}v${L}h${-L}z${buchi}" fill="url(#ottone)"/>
    <path d="M${x + 2} ${y0 + L - 14}V${y0 - 11}h${L - 3}" fill="none" stroke="#fbe6a4" stroke-width="3"/><path d="M${x + 2} ${y0 + L - 14}h${L - 3}V${y0 - 11}" fill="none" stroke="#6f4a14" stroke-width="3"/>
    <path d="${buchi}" fill="none" stroke="#6f4a14" stroke-width="2"/>
    ${[[x + 8, y0 - 5], [x + L - 8, y0 - 5], [x + 8, y0 + L - 21], [x + L - 8, y0 + L - 21]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#6f4a14"/><path d="M${a - 3} ${b - 3}l6 6" stroke="#fbe6a4" stroke-width="1.6"/>`).join('')}
    <path d="M66 42a88 88 0 0 1 108 0" fill="none" stroke="#e3b95c" stroke-width="7"/><path d="M186 54l-24-3 17-19z" fill="#e3b95c"/>
    <path d="M174 326a88 88 0 0 1-108 0" fill="none" stroke="#e3b95c" stroke-width="7"/><path d="M54 314l24 3-17 19z" fill="#e3b95c"/>`,
    `<linearGradient id="ottone" x2="1" y2="1"><stop stop-color="#e8c265"/><stop offset="1" stop-color="#a8742a"/></linearGradient>`);
  };

  /* Enigma: rotori, lampade, tasti, pannello */
  const enigma = (accesa = 'Y', pos = 'AAA', cavi = true) => {
    const file = ['QWERTZUIO', 'ASDFGHJK', 'PYXCVBNML'];
    const giro = (y, f) => file.map((r, j) => [...r].map((c, i) => f(c, 120 + (i - (r.length - 1) / 2) * 22.5, y + j * 25)).join('')).join('');
    const testo = (c, x, y, f, z = 11) => `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="${z}" font-weight="700" fill="${f}">${c}</text>`;
    return svg(`<rect x="2" y="8" width="236" height="350" rx="6" fill="#7a4a22"/><path d="M2 340h236v12a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6z" fill="#4c2b12"/>
    <rect x="11" y="18" width="218" height="322" rx="4" fill="#1c1e1b"/>
    <rect x="50" y="26" width="140" height="62" rx="5" fill="#34382f"/>
    <g font-family="'IBM Plex Mono',Consolas,monospace">
    ${[0, 1, 2].map(i => { const x = 65 + i * 42; return `<rect x="${x}" y="30" width="26" height="54" rx="4" fill="url(#rotore)"/>${seq(8, k => `<path d="M${x} ${34 + k * 6.6}h5" stroke="#1c1e1b" stroke-width="2"/>`)}<rect x="${x + 6}" y="46" width="18" height="22" fill="#f4efdc"/>${testo(pos[i], x + 15, 58, '#1c1e1b', 17)}`; }).join('')}
    <rect x="16" y="96" width="208" height="80" rx="4" fill="#2b2f28"/>
    ${giro(111, (c, x, y) => c === accesa ? `<circle cx="${x}" cy="${y}" r="17" fill="#ffd75e" opacity=".35"/><circle cx="${x}" cy="${y}" r="10.5" fill="#ffe48a"/>${testo(c, x, y, '#1c1e1b', 13)}` : `<circle cx="${x}" cy="${y}" r="9.5" fill="#474c41"/>${testo(c, x, y, '#cfd0bd')}`)}
    ${giro(198, (c, x, y) => `<circle cx="${x}" cy="${y + 2.5}" r="10" fill="#070807"/><circle cx="${x}" cy="${y}" r="10" fill="#c9cabb"/><circle cx="${x}" cy="${y}" r="8" fill="#161815"/>${testo(c, x, y, '#fff')}`)}
    </g>
    <rect x="16" y="266" width="208" height="68" rx="3" fill="#0f100e"/>
    ${seq(2, r => seq(9, c => `<circle cx="${30 + c * 22.5}" cy="${284 + r * 32}" r="4" fill="#8a8c7d"/>`))}
    ${cavi ? `<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M52 284c0 30 68 0 68 32" stroke="#b63a2a"/><path d="M165 284c0 36-68 4-68 32" stroke="#8a8c7d"/><path d="M188 316c-6-30-34-6-46-32" stroke="#b63a2a"/></g>` : ''}`,
    `<linearGradient id="rotore" x2="0" y2="1"><stop stop-color="#55584d"/><stop offset=".45" stop-color="#dcdccd"/><stop offset="1" stop-color="#494c42"/></linearGradient>`);
  };

  /* Moderna: lucchetto fatto di bit */
  const moderna = () => {
    let bit = 7;
    const t = seq(25, r => seq(18, c => {
      const x = 8 + c * 13.2, y = 20 + r * 14;
      const dx = x - 120, dy = y - 150, d = Math.hypot(dx, dy);
      const arco = (y <= 150 && d > 38 && d < 68) || (y > 150 && y < 176 && Math.abs(dx) > 38 && Math.abs(dx) < 68);
      const corpo = y >= 176 && y < 296 && Math.abs(dx) < 90;
      const buco = Math.hypot(dx, y - 222) < 17 || (Math.abs(dx) < 9 && y >= 222 && y < 262);
      bit = (bit * 73 + 41) % 1009;
      const on = (arco || corpo) && !buco;
      return `<text x="${x.toFixed(1)}" y="${y}" fill="${on ? (corpo && dx > 48 ? '#35c465' : '#7dffa4') : '#1b5a30'}">${bit % 2}</text>`;
    }));
    return svg(`<g font-family="'IBM Plex Mono',Consolas,monospace" font-weight="700" font-size="14" text-anchor="middle">${t}</g>`);
  };

  return { definizione, scitala, cesare, frequenze, alberti, vigenere, griglia, enigma, moderna };
})();
