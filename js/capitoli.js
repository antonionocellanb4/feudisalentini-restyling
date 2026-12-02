/* HOME "CAPITOLI" (capitoli.html): scrive un capitolo per collezione da js/dati-bf.js (colore, frase) e js/data.js (vini), poi le animazioni.
   Kit comune (titoli, parole, pillola): js/moderna-kit.js. */
(() => {
  const { $, $$, reduce, titoli, parole, pill, apri } = FS.mk;
  // tappa della giornata, la riga che la racconta e la bottiglia che la rappresenta
  const TAPPE = {
    luxury: ['La torre', 'Dove tutto comincia: le radici e la storia di questa terra.', 'c53-primitivo'],
    terra: ['La terra rossa', 'Il rosso della terra e i filari: qui la natura è protagonista.', 'terra-platinum'],
    organic: ['Il campo', 'Si coltiva in biologico, nel rispetto del territorio.', 'organic-bianco'],
    classica: ['Il mare', 'Lo Ionio, che dà al Salento la sua luce.', 'sassirossi'],
    lounge: ['Il tramonto', 'La luce calda della sera e il piacere di dividere un calice.', '125-rosato'],
    internazionali: ['Fuori rotta', 'Dove il mondo trova casa.', 'primaura']
  };
  const PLUR = { rosso: 'rossi', rosato: 'rosati', bianco: 'bianchi', dolce: 'dolci' };

  $('.cp-capitoli').innerHTML = FS_BF.filter((t) => TAPPE[t.id]).map((t, i) => {
    const [tappa, riga, wid] = TAPPE[t.id], col = FS.collection(t.id), w = FS.wine(wid);
    const vini = FS.data.wines.filter((x) => x.collection === t.id);
    const tipi = Object.keys(PLUR).filter((k) => vini.some((x) => x.tipo === k)).map((k) => (vini.filter((x) => x.tipo === k).length > 1 ? PLUR[k] : k));
    return `<article class="cp-cap" data-col="${t.id}" style="--c:${t.c};--c2:${t.c3}" aria-labelledby="cp-c${i}">
      <div class="cp-cap__in">
        <p class="cp-cap__n">${String(i + 1).padStart(2, '0')} <span>/ ${String(FS_BF.length).padStart(2, '0')}</span></p>
        <h2 class="cp-cap__t" id="cp-c${i}" data-chars>${col.name}</h2>
        <div class="cp-cap__sx">
          <p class="cp-cap__tappa">${tappa}</p>
          <p class="cp-cap__riga">${riga}</p>
        </div>
        <img class="cp-cap__bott" src="${w.bottle}" alt="${w.name}" loading="lazy">
        <div class="cp-cap__dx">
          <p class="cp-cap__meta">${vini.length} ${vini.length > 1 ? 'vini' : 'vino'} · ${tipi.length > 1 ? tipi.slice(0, -1).join(', ') + ' e ' + tipi.at(-1) : tipi[0]}</p>
          <p class="cp-cap__d">${t.d}</p>
          <div class="cp-cap__cta"><button class="btn btn--gold" type="button" data-apri="${t.id}">Scopri la collezione</button><a class="btn btn--line" href="${FS.wineUrl(w.id)}">${w.name}</a></div>
        </div>
      </div>
    </article>`;
  }).join('');
  $$('[data-apri]').forEach((b) => b.addEventListener('click', () => apri(b.dataset.apri)));

  $('.cp-visite__lista').innerHTML = FS.data.experiences.map((x) => `
    <a class="cp-visita" href="${x.url}" target="_blank" rel="noopener">
      <img src="${x.photos[0]}" alt="" loading="lazy">
      <span class="cp-visita__meta">${x.durata} · da ${FS.euro(x.price)} a persona ↗</span>
      <span class="cp-visita__t">${x.name}</span>
      <span class="cp-visita__d">${x.desc}</span>
    </a>`).join('');

  titoli();
  $$('[data-parole]').forEach((el) => parole(el));

  const caps = $$('.cp-cap');
  // la pillola dice la collezione del capitolo a schermo
  caps.forEach((c) => ScrollTrigger.create({ trigger: c, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => s.isActive && pill(c.dataset.col) }));
  ScrollTrigger.create({ trigger: '.cp-capitoli', start: 'top 50%', end: 'bottom 50%', onLeave: () => pill(), onLeaveBack: () => pill() });

  if (reduce) return;
  // apertura: la bottiglia scende sopra la frase e galleggia; scorrendo sale e sparisce
  const hb = $('.cp-hero__bott');
  gsap.fromTo(hb, { yPercent: -30, rotate: -8, opacity: 0 }, { yPercent: 0, rotate: 4, opacity: 1, duration: 1.8, ease: 'expo.out', delay: 0.3 });
  gsap.to(hb, { y: -14, rotate: -2, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.1 });
  gsap.to('.cp-hero__sopra, .cp-hero__sotto, .cp-hero__t', { opacity: 0, y: -60, ease: 'none', scrollTrigger: { trigger: '.cp-hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to(hb, { yPercent: -40, scale: 0.85, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.cp-hero', start: 'top top', end: 'bottom top', scrub: true } });

  caps.forEach((c, i) => {
    // la bottiglia entra ruotando mentre il capitolo sale
    gsap.fromTo($('.cp-cap__bott', c), { yPercent: 18, rotate: i % 2 ? 7 : -7 }, { yPercent: 0, rotate: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top top', scrub: true } });
    // il capitolo fermo si vela e arretra mentre il prossimo gli sale sopra
    const dopo = caps[i + 1];
    if (dopo) gsap.to($('.cp-cap__in', c), { scale: 0.92, '--velo': 0.65, ease: 'none', scrollTrigger: { trigger: dopo, start: 'top bottom', end: 'top top', scrub: true } });
  });
})();
