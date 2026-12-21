/* Cifrari del sito. Alfabeto moderno a 26 lettere, a = 0. */
const Cifrari = (() => {
  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const n = c => AZ.indexOf(c);
  const l = i => AZ[((i % 26) + 26) % 26];
  /* Lettere "nulle": riempiono le caselle vuote. */
  const NULLE = 'QXZKWJYVHQGZXKUWFBNQJZXVKHWYQGXZJKWV';

  const pulisci = t => t.normalize('NFD').toUpperCase().replace(/[^A-Z]/g, '');
  const riempi = (t, lung) => t + NULLE.slice(0, Math.max(0, lung - t.length));

  function scitala(t, righe = 4) {
    const giri = Math.ceil(t.length / righe) || 1;
    const pieno = riempi(t, giri * righe);
    const tab = Array.from({ length: righe }, (_, r) => pieno.slice(r * giri, (r + 1) * giri));
    let y = '';
    for (let c = 0; c < giri; c++) for (let r = 0; r < righe; r++) y += tab[r][c];
    return { righe: tab, cifrato: y, giri };
  }

  const cesare = (t, k = 3) => [...t].map(c => l(n(c) + k)).join('');

  function vigenere(t, chiave) {
    const k = [...t].map((_, i) => chiave[i % chiave.length]).join('');
    return { chiave: k, cifrato: [...t].map((c, i) => l(n(c) + n(k[i]))).join('') };
  }

  /* Alberti: 24 caselle per disco. Indice mobile: g. */
  const FISSO = 'ABCDEFGILMNOPQRSTVXZ1234';
  const MOBILE = 'gklnprtuz&xysomqihfdbace';
  const POSIZIONI = 'AQFM';
  const OGNI = 5;
  const perAlberti = t => t.replace(/[JY]/g, 'I').replace(/K/g, 'C').replace(/[UW]/g, 'V').replace(/H/g, '');
  function alberti(t) {
    const x = perAlberti(t);
    const passi = [];
    [...x].forEach((c, i) => {
      const pos = POSIZIONI[Math.floor(i / OGNI) % POSIZIONI.length];
      const spost = FISSO.indexOf(pos);
      if (i % OGNI === 0) passi.push({ giro: pos });
      passi.push({ x: c, y: MOBILE[(FISSO.indexOf(c) - spost + 24) % 24] });
    });
    return { passi, cifrato: passi.map(p => p.giro || p.y).join('') };
  }

  /* Griglia rotante 6x6: nove finestre, una per ogni orbita di quattro caselle. */
  const FINESTRE = [[0, 0], [0, 3], [1, 2], [1, 5], [2, 3], [4, 2], [4, 4], [5, 1], [5, 3]];
  const ruota = ([r, c]) => [c, 5 - r];
  function griglia(t) {
    const pieno = riempi(t, 36);
    const tab = Array.from({ length: 6 }, () => Array(6).fill(''));
    let f = FINESTRE, i = 0;
    for (let g = 0; g < 4; g++) {
      [...f].sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach(([r, c]) => { tab[r][c] = pieno[i++]; });
      f = f.map(ruota);
    }
    return { tab, cifrato: tab.map(r => r.join('')).join('') };
  }

  /* Enigma I: rotori I II III, riflettore B, anelli e posizioni AAA, nessuno spinotto. */
  const ROT = [['EKMFLGDQVZNTOWYHXUSPAIBRCJ', 'Q'], ['AJDKSIRUXBLHWTMCQGZNPYFVOE', 'E'], ['BDFHJLCPRTXVZNYEIWGAKMUSQO', 'V']];
  const RIF = 'YRUHQSLDPXNGOKMIEBFZCWVJAT';
  function enigma(t, inizio = 'AAA') {
    const p = [...inizio].map(n);
    const avanti = (x, r) => (n(ROT[r][0][(x + p[r]) % 26]) - p[r] + 26) % 26;
    const indietro = (x, r) => (ROT[r][0].indexOf(l(x + p[r])) - p[r] + 26) % 26;
    let y = '';
    for (const c of t) {
      const medio = l(p[1]) === ROT[1][1], destro = l(p[2]) === ROT[2][1];
      if (medio) { p[0] = (p[0] + 1) % 26; }
      if (medio || destro) { p[1] = (p[1] + 1) % 26; }
      p[2] = (p[2] + 1) % 26;
      let x = n(c);
      x = avanti(avanti(avanti(x, 2), 1), 0);
      x = n(RIF[x]);
      x = indietro(indietro(indietro(x, 0), 1), 2);
      y += l(x);
    }
    return { cifrato: y, posizioni: p.map(l).join('') };
  }

  /* AES-128-GCM vero, dal browser. Chiave nuova a ogni apertura della pagina. */
  let chiaveAES;
  const esa = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  async function aes(t) {
    chiaveAES ??= await crypto.subtle.generateKey({ name: 'AES-GCM', length: 128 }, true, ['encrypt', 'decrypt']);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const y = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, chiaveAES, new TextEncoder().encode(t));
    return { cifrato: esa(y), chiave: esa(await crypto.subtle.exportKey('raw', chiaveAES)) };
  }

  function frequenze(t) {
    const conta = Array(26).fill(0);
    for (const c of t) conta[n(c)]++;
    return conta;
  }

  return { AZ, pulisci, scitala, cesare, vigenere, alberti, griglia, enigma, aes, frequenze, FISSO, MOBILE, FINESTRE, ruota };
})();
if (typeof module !== 'undefined') module.exports = Cifrari;
