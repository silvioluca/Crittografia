/* Markdown ridotto: paragrafi, elenchi, tabelle, blocchi di codice, grassetto, corsivo, codice, link. */
const marcatura = (() => {
  const esc = s => s.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const riga = s => s.split(/(`[^`]+`)/).map(p => /^`.+`$/.test(p) ? `<code>${esc(p.slice(1, -1))}</code>` :
    p.split(/(\[[^\]]+\]\((?:<[^>]+>|[^)\s]+)\))/).map(q => {
      const m = q.match(/^\[([^\]]+)\]\(<?(https:\/\/[^>]+?)>?\)$/);
      return m ? `<a href="${esc(m[2])}">${esc(m[1])}</a>` : esc(q).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>');
    }).join('')).join('');
  const celle = r => r.replace(/^\||\|$/g, '').split('|').map(c => riga(c.trim()));
  function blocco(b) {
    const r = b.split('\n');
    if (r[0].startsWith('|')) return `<div class="scorri"><table><thead><tr>${celle(r[0]).map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${r.slice(2).map(x => `<tr>${celle(x).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (r.every(x => /^- /.test(x))) return `<ul>${r.map(x => `<li>${riga(x.slice(2))}</li>`).join('')}</ul>`;
    if (r.every(x => /^\d+\. /.test(x))) return `<ol>${r.map(x => `<li>${riga(x.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    return `<p>${r.map(riga).join('<br>')}</p>`;
  }
  return t => (t || '').split(/^```\w*\n([\s\S]*?)\n```$/m).map((p, i) => i % 2 ? `<pre>${esc(p)}</pre>` : p.trim().split(/\n{2,}/).filter(Boolean).map(blocco).join('')).join('');
})();
