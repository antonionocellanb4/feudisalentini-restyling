/* HOME "RIVISTA" (rivista.html): riempie dai dati (js/data.js) le liste dei vini, i conteggi, le cifre, le visite e i premi; titoli a righe e immagini che entrano. */
(() => {
  const D = FS.data, $$ = (s) => [...document.querySelectorAll(s)];
  const vini = (col) => D.wines.filter((w) => w.collection === col);

  $$('[data-n]').forEach((el) => (el.textContent = vini(el.dataset.n).length));
  $$('.rv-vini').forEach((ol) => (ol.innerHTML = vini(ol.dataset.col).map((w) =>
    `<li><a href="${FS.wineUrl(w.id)}"><span class="rv-vini__nome">${w.name}</span><span class="rv-vini__den">${w.denom}</span></a></li>`).join('')));
  $$('button[data-col]').forEach((b) => b.addEventListener('click', () => document.dispatchEvent(new CustomEvent('fs:open-cantina', { detail: { col: b.dataset.col } }))));

  const stat = { vini: D.wines.length, collezioni: D.collections.length, premi: D.wines.reduce((n, w) => n + w.premi.length, 0) };
  $$('[data-stat]').forEach((el) => (el.textContent = stat[el.dataset.stat]));

  document.querySelector('.rv-visite__lista').innerHTML = D.experiences.map((x) => `
    <a class="rv-visita" href="${x.url}" target="_blank" rel="noopener">
      <img src="${x.photos[0]}" alt="" loading="lazy">
      <span class="rv-visita__meta">${x.durata} · da ${FS.euro(x.price)} a persona</span>
      <span class="rv-visita__t">${x.name}</span>
      <span class="rv-visita__d">${x.desc}</span>
    </a>`).join('');

  document.querySelector('.rv-premi__lista').innerHTML = D.awards.map((a) =>
    `<li><a href="${a.url}" target="_blank" rel="noopener"><span class="rv-premi__n">${a.name}</span><span class="rv-premi__d">${a.text}</span></a></li>`).join('');

  $$('[data-righe]').forEach(FS.righe);

  // immagini: entrano quando arrivano in vista (senza JS restano visibili: lo stato nascosto vale solo con .rv-on)
  if (FS.reduce) return;
  document.body.classList.add('rv-on');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('[data-rv]').forEach((el) => io.observe(el));
})();
