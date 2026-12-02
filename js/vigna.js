/* HOME "VIGNA" (vigna.html): foto dell'apertura che si alternano, meteo della vigna, notizia e slider dai dati (js/data.js), foto che scorrono più lente, blocchi che salgono. */
(() => {
  const D = FS.data, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];

  // apertura: una foto ogni 6 secondi, in dissolvenza
  const foto = $$('.vg-banner__foto img');
  let f = 0;
  if (!FS.reduce) setInterval(() => { foto[f].classList.remove('is-on'); f = (f + 1) % foto.length; foto[f].classList.add('is-on'); }, 6000);

  // meteo vero della vigna (Open-Meteo, senza chiave; Leporano). Se non risponde, il riquadro resta nascosto
  fetch('https://api.open-meteo.com/v1/forecast?latitude=40.38&longitude=17.33&current=temperature_2m,wind_speed_10m,relative_humidity_2m&wind_speed_unit=ms')
    .then((r) => r.json()).then(({ current: c }) => {
      const n = (v, d = 1) => v.toLocaleString('it-IT', { maximumFractionDigits: d });
      $('[data-meteo="t"]').textContent = `${n(c.temperature_2m)} °C`;
      $('[data-meteo="v"]').textContent = `vento ${n(c.wind_speed_10m)} m/s`;
      $('[data-meteo="u"]').textContent = `umidità ${n(c.relative_humidity_2m, 0)}%`;
      $('.vg-meteo').hidden = false;
    }).catch(() => {});

  // la notizia più recente
  const nw = D.news[0];
  $('[data-news="t"]').textContent = nw.title;
  $('[data-news="d"]').textContent = nw.date;
  $('[data-news="a"]').href = nw.url;
  $('[data-news="img"]').src = nw.img;

  // slider: foto piena, carta crema con 01/04, titolo, foto piccola, testo, link
  const S = [
    { t: 'I vini', bg: 'uva', img: 'catalogo-mani', d: `${D.wines.length} vini in ${D.collections.length} collezioni, dal Primitivo di Manduria della Collezione 53 al bianco biologico della 125 Organic.`, cta: 'Scopri i vini', apri: true },
    { t: 'Le visite', bg: 'ulivo-trulli', img: 'picnic-calici', d: 'Visita alla masseria di famiglia, passeggiate nelle vigne di Primitivo ad alberello, degustazioni in cantina e picnic nel vigneto.', cta: 'Scopri le visite', href: D.experiences[1].url, fuori: true },
    { t: 'La cantina', bg: 'masseria-cortile', img: 'catalogo-vigna', d: 'La cantina della famiglia Varvaglione a Leporano, tra la masseria e il mar Ionio.', cta: 'Scopri la cantina', href: 'azienda.html' },
    { t: 'I premi', bg: 'vigna-passeggiata', img: 'james-suckling', d: `Premiati nei concorsi internazionali: ${D.awards.map((a) => a.name).join(', ')}.`, cta: 'Scopri i premi', href: 'index.html#premi' }
  ];
  const P = (n) => `assets/photo/${n}.webp`, nn = (i) => String(i).padStart(2, '0');
  $('.vg-slider__track').innerHTML = S.map((s, i) => `
    <article class="vg-slide" aria-roledescription="slide" aria-label="${i + 1} di ${S.length}">
      <img class="vg-slide__bg" src="${P(s.bg)}" alt="" loading="lazy">
      <div class="vg-carta">
        <p class="vg-carta__n"><span>${nn(i + 1)}</span><span>${nn(S.length)}</span></p>
        <h3 class="vg-h3">${s.t}</h3>
        <img class="vg-carta__img" src="${P(s.img)}" alt="" loading="lazy">
        <p class="vg-carta__d">${s.d}</p>
        ${s.apri ? `<button class="vg-link" type="button" data-apri>${s.cta}</button>` : `<a class="vg-link" href="${s.href}"${s.fuori ? ' target="_blank" rel="noopener"' : ''}>${s.cta}</a>`}
      </div>
    </article>`).join('');
  $('[data-apri]').addEventListener('click', () => document.dispatchEvent(new CustomEvent('fs:open-cantina', { detail: {} })));
  const track = $('.vg-slider__track');
  $$('.vg-slider__frecce button').forEach((b) => b.addEventListener('click', () => {
    const w = track.clientWidth, i = Math.round(track.scrollLeft / w) + +b.dataset.dir;
    track.scrollTo({ left: ((i + S.length) % S.length) * w, behavior: FS.reduce ? 'auto' : 'smooth' }); // in giro: dall'ultima si torna alla prima
  }));

  if (FS.reduce) return;
  // foto che scorrono più lente della pagina (la foto è più grande del riquadro)
  $$('.vg-foto img').forEach((img) => gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  // blocchi che salgono entrando in vista
  $$('[data-sale]').forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
})();
