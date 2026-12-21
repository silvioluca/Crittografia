{
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PREDEFINITO = 'La chiave è sotto il ponte';
  const CHIAVE = 'BELLASO';
  /* Manzoni, I promessi sposi, inizio del capitolo I (pubblico dominio). */
  const MANZONI = 'Quel ramo del lago di Como, che volge a mezzogiorno, tra due catene non interrotte di monti, tutto a seni e a golfi, a seconda dello sporgere e del rientrare di quelli, vien, quasi a un tratto, a ristringersi, e a prender corso e figura di fiume, tra un promontorio a destra, e un’ampia costiera dall’altra parte';

  /* Struttura comune: una striscia nel manifesto, una voce nella barra, una sezione. */
  $('#manifesto').innerHTML = TAPPE.map(t => `<li class="${t.id}"><a href="#${t.id}"><span class="arte">${Disegni[t.id]()}</span><time>${t.breve}</time><b>${t.nome}</b><span class="nastro" data-nastro="${t.id}"></span></a></li>`).join('');
  $('#voci').innerHTML = TAPPE.map(t => `<a href="#${t.id}"><small>${t.breve}</small>${t.nome}</a>`).join('');
  const apri = (nome, md) => md ? `<details><summary>${nome}</summary>${marcatura(md)}</details>` : '';
  const senzaEtichetta = t => (t || '').replace(/^\*\*(Approfondimento|Fonti|Fonte|Esempio)\.\*\*\s*/, '');
  const pieghe = x => apri('Approfondimento', senzaEtichetta(x.approfondimento_md)) + apri('Fonti', senzaEtichetta(x.fonte_md));
  const scheda = (id, dentro = '') => { const x = TESTI[id]; return `<article id="${id}" class="${dentro ? 'larga' : ''}">
    <p class="quando"><b>${x.data}</b> ${x.luogo || ''}</p><h3>${x.titolo}</h3>
    ${marcatura(x.testo_md)}<div class="esempio">${marcatura(x.esempio_md)}</div>${marcatura(x.attenzione_md)}${pieghe(x)}
    ${dentro ? `<div class="banco">${dentro}</div>` : ''}</article>`; };
  const accanto = (t, lista) => lista ? `<div class="accanto ${t.id}"><div class="schede">${lista.map(id => scheda(id, t.dentro?.[id])).join('')}</div></div>` : '';

  $('#tappe').innerHTML = TAPPE.map((t, i) => { const x = TESTI['testo-' + t.id] || {}; return `${accanto(t, t.prima)}<section id="${t.id}" class="tappa ${t.id}" aria-labelledby="t-${t.id}">
    <div class="dentro">
      <div class="arte" role="img" aria-label="${t.alt}">${Disegni[t.id]()}</div>
      <div class="testo">
        <p class="quando"><b>${t.quando}</b> ${t.dove}${t.salto ? `<span>${t.salto}</span>` : ''}</p>
        <h2 id="t-${t.id}">${t.titolo}</h2>
        ${t.testo ? t.testo.map(p => `<p>${p}</p>`).join('') : marcatura(x.testo_md)}
        <div class="prova" id="prova-${t.id}"></div>
        ${/Punto debole/.test(x.testo_md) ? '' : `<p class="nota"><b>${t.nota[0]}.</b> ${t.nota[1]}</p>`}
        ${marcatura(x.convenzione_md)}${marcatura(x.attenzione_md)}${marcatura(x['curiosità_md'])}
        ${apri('Esempio svolto', senzaEtichetta(x.esempio_md))}${pieghe(x)}
        ${TAPPE[i + 1] ? `<a class="avanti" href="#${TAPPE[i + 1].id}">Prossima tappa: ${TAPPE[i + 1].nome}</a>` : '<a class="avanti" href="#inizio">Torna alla linea del tempo</a>'}
      </div>
    </div>
    ${t.prova ? `<div class="laboratorio"><h3>Prova tu</h3><div class="banco">${t.prova}</div></div>` : ''}</section>${accanto(t, t.dopo)}`; }).join('');

  $('#indice').innerHTML = TAPPE.flatMap(t => [...(t.prima || []), t, ...(t.dopo || [])]).map(v => typeof v === 'string'
    ? `<li><a href="#${v}">${TESTI[v].titolo}</a> <span>${TESTI[v].data}</span></li>`
    : `<li><a href="#${v.id}"><b>${v.titolo}</b></a> <span>${v.quando}</span></li>`).join('');

  /* Una colonna per lettera: chiaro sopra, chiave in mezzo, cifrato sotto. */
  const colonne = lista => `<div class="colonne">${lista.map(p => p.giro ? `<span class="giro"><i>gira</i><b>${p.giro}</b></span>` : `<span><i>${p.min === false ? p.x : p.x.toLowerCase()}</i>${p.k ? `<em>${p.k}</em>` : ''}<b>${esc(p.y)}</b></span>`).join('')}</div>`;
  const uscita = (t, s) => `<p class="uscita"><span>${t}</span><code>${esc(s)}</code></p>`;
  const metti = (id, html) => { $('#prova-' + id).innerHTML = html; };
  const nastro = (id, s) => { $(`[data-nastro=${id}]`).textContent = s; };

  let turno = 0;
  function aggiorna() {
    const grezzo = $('#messaggio').value.trim();
    const x = Cifrari.pulisci(grezzo).slice(0, 36) || Cifrari.pulisci(PREDEFINITO);
    const coppie = (y, k) => [...x].map((c, i) => ({ x: c, y: y[i], k: k && k[i] }));

    const ces = Cifrari.cesare(x);
    metti('definizione', `<ol class="flusso"><li><b>Mittente</b><code>${x.toLowerCase()}</code></li><li><b>Cifra con la chiave</b><code>${ces}</code></li><li class="spia"><b>La spia vede solo</b><code>${ces}</code></li><li><b>Destinatario, con la chiave</b><code>${x.toLowerCase()}</code></li></ol>`);
    nastro('definizione', x.toLowerCase());

    const s = Cifrari.scitala(x);
    document.querySelectorAll('.scitala .arte').forEach(a => { a.innerHTML = Disegni.scitala(s.righe); });
    metti('scitala', `<p>Sul bastone, quattro righe da ${s.giri}:</p><div class="scorri"><table class="lettere"><tbody>${s.righe.map((r, i) => `<tr>${[...r].map((c, j) => `<td class="${i * s.giri + j >= x.length ? 'nulla' : ''}">${c.toLowerCase()}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${uscita('Striscia srotolata', s.cifrato)}`);
    nastro('scitala', s.cifrato);

    metti('cesare', `<p>Sopra il chiaro, sotto il cifrato:</p>${colonne(coppie(ces))}`);
    nastro('cesare', ces);

    const al = Cifrari.alberti(x);
    metti('alberti', `<p>Il disco gira ogni cinque lettere. La maiuscola dice dove portare la g:</p>${colonne(al.passi.map(p => ({ ...p, min: false })))}<p class="piccolo">I dischi non hanno H, J, K, U, W, Y: qui H cade, le altre diventano I, C, V.</p>`);
    nastro('alberti', al.cifrato);

    const v = Cifrari.vigenere(x, CHIAVE);
    metti('vigenere', `<p>Chiave ripetuta: ${CHIAVE}</p>${colonne(coppie(v.cifrato, v.chiave))}`);
    nastro('vigenere', v.cifrato);

    const g = Cifrari.griglia(x);
    document.querySelectorAll('.griglia .arte').forEach(a => { a.innerHTML = Disegni.griglia(g.tab); });
    metti('griglia', `<p>Dopo quattro posizioni. In evidenza la prima:</p><table class="lettere quadro"><tbody>${g.tab.map((r, i) => `<tr>${r.map((c, j) => `<td class="${Cifrari.FINESTRE.some(f => f[0] === i && f[1] === j) ? 'aperta' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>${x.length < 36 ? '<p class="piccolo">I posti vuoti si riempiono con lettere senza significato.</p>' : ''}`);
    nastro('griglia', g.cifrato);

    const e = Cifrari.enigma(x);
    $('#enigma .arte').innerHTML = Disegni.enigma(e.cifrato.at(-1), e.posizioni, false);
    metti('enigma', `<p>Rotori I, II, III e riflettore B, partenza AAA, nessun cavo:</p>${colonne(coppie(e.cifrato))}`);
    nastro('enigma', e.cifrato);

    /* Conteggio: testo lungo cifrato con Cesare */
    nastro('frequenze', 'H×32 D×26 R×25');

    const mio = ++turno;
    Cifrari.aes(grezzo || PREDEFINITO).then(a => {
      if (mio !== turno) return;
      metti('moderna', `${uscita('AES-128, calcolato ora dal browser', a.cifrato)}${uscita('Chiave di questa visita', a.chiave)}<p class="piccolo">Le chiavi possibili sono 2<sup>128</sup>, un numero di 39 cifre.</p>`);
      nastro('moderna', a.cifrato);
    }).catch(() => {
      metti('moderna', '<p>Questo browser non permette AES da qui. Apri il sito in https.</p>');
      nastro('moderna', '0110100101');
    });
  }

  {
    const t = Cifrari.cesare(Cifrari.pulisci(MANZONI)), conta = Cifrari.frequenze(t), max = Math.max(...conta);
    metti('frequenze', `<p id="did-freq">Le prime righe dei Promessi sposi, cifrate con Cesare: ${t.length} lettere. La più alta è H, cioè E spostata di tre.</p>
      <div class="barre" role="img" aria-label="Conteggio delle lettere cifrate: ${conta.map((n, i) => Cifrari.AZ[i] + ' ' + n).join(', ')}">${conta.map((n, i) => `<span class="${n === max ? 'max' : ''}" tabindex="-1" title="${Cifrari.AZ[i]}: ${n} volte, in chiaro ${Cifrari.cesare(Cifrari.AZ[i], -3)}"><u><i style="height:${n / max * 100}%">${n === max ? `<strong>${n}</strong>` : ''}</i></u><b>${Cifrari.AZ[i]}</b></span>`).join('')}</div>
      <details><summary>Tutti i conteggi</summary><p class="piccolo">${conta.map((n, i) => `${Cifrari.AZ[i]} ${n}`).join(' · ')}</p></details>`);
  }

  const campo = $('#messaggio');
  campo.addEventListener('input', aggiorna);
  $('#modulo').addEventListener('submit', ev => { ev.preventDefault(); location.hash = 'scitala'; });
  aggiorna();

  /* Le sezioni nascono da script: il link diretto va seguito qui. */
  const arriva = () => { if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); };
  addEventListener('load', arriva);
  document.fonts?.ready.then(() => { if (scrollY > 0) arriva(); });

  /* Barra: tappa attuale e pulsanti prima/dopo, comodi al proiettore. */
  const sez = [...document.querySelectorAll('.tappa')], link = [...document.querySelectorAll('#voci a')], barra = $('#voci');
  let ora = -1;
  function segna() {
    const y = innerHeight * .35;
    let k = -1;
    sez.forEach((s, i) => { if (s.getBoundingClientRect().top <= y) k = i; });
    if (k === ora) return;
    ora = k;
    link.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'));
    if (k >= 0) barra.scrollLeft = link[k].offsetLeft - barra.clientWidth / 2 + link[k].offsetWidth / 2;
    $('#prima').disabled = k < 0;
    $('#dopo').disabled = k === sez.length - 1;
  }
  const vai = d => { const s = sez[ora + d]; (s || $('#inizio')).scrollIntoView(); };
  $('#prima').addEventListener('click', () => vai(-1));
  $('#dopo').addEventListener('click', () => vai(1));
  addEventListener('scroll', segna, { passive: true });
  addEventListener('resize', segna);
  segna();
}
