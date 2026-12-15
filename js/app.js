/* Bárbara Blass — portfólio. Lê tudo de data.json; nenhum conteúdo fixo no HTML. */
(() => {
  'use strict';

  const UI = {
    pt: {
      works: 'Trabalhos', about: 'Sobre', contact: 'Contato', skip: 'Pular para o conteúdo',
      seeWorks: 'Ver trabalhos', whatsapp: 'WhatsApp', whatsappCta: 'Chamar no WhatsApp',
      email: 'E-mail', instagram: 'Instagram', view: 'Ver',
      type: 'Tipo', year: 'Ano', client: 'Cliente', role: 'Função',
      prev: 'Anterior', next: 'Próximo', back: 'Todos os trabalhos',
      workedWith: 'Trabalhou com', education: 'Formação', dance: 'Antes da moda',
      close: 'Fechar', theme: 'Alternar tema claro/escuro', lang: 'Idioma',
      copy: 'Copiar', copied: 'Copiado',
      notFound: 'Projeto não encontrado.', available: 'Disponível para assistência de styling e produção de moda.'
    },
    en: {
      works: 'Work', about: 'About', contact: 'Contact', skip: 'Skip to content',
      seeWorks: 'See work', whatsapp: 'WhatsApp', whatsappCta: 'Message on WhatsApp',
      email: 'Email', instagram: 'Instagram', view: 'View',
      type: 'Type', year: 'Year', client: 'Client', role: 'Role',
      prev: 'Previous', next: 'Next', back: 'All work',
      workedWith: 'Worked with', education: 'Education', dance: 'Before fashion',
      close: 'Close', theme: 'Toggle light/dark theme', lang: 'Language',
      copy: 'Copy', copied: 'Copied',
      notFound: 'Project not found.', available: 'Available for styling assistance and fashion production.'
    }
  };

  const ICON = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.1Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
    sunmoon: `<svg class="sunmoon" viewBox="0 0 24 24" aria-hidden="true">
      <mask id="moon-mask"><rect x="0" y="0" width="24" height="24" fill="#fff"/><circle class="sm-cut" cx="24" cy="4" r="7" fill="#000"/></mask>
      <circle class="sm-core" cx="12" cy="12" r="5" mask="url(#moon-mask)" fill="currentColor"/>
      <g class="sm-rays" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
        <line x1="12" y1="1.5" x2="12" y2="3.5"/><line x1="12" y1="20.5" x2="12" y2="22.5"/>
        <line x1="1.5" y1="12" x2="3.5" y2="12"/><line x1="20.5" y1="12" x2="22.5" y2="12"/>
        <line x1="4.6" y1="4.6" x2="6" y2="6"/><line x1="18" y1="18" x2="19.4" y2="19.4"/>
        <line x1="4.6" y1="19.4" x2="6" y2="18"/><line x1="18" y1="6" x2="19.4" y2="4.6"/>
      </g></svg>`,
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
  };

  // ---------- estado: idioma e tema ----------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* modo privado */ } }
  };
  let lang = store.get('lang') || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
  const savedTheme = store.get('theme');
  const sysLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  document.documentElement.dataset.theme = savedTheme || (sysLight ? 'light' : 'dark');

  const t = k => UI[lang][k];
  const L = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.pt ?? '') : (v ?? '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');

  // ---------- imagens responsivas ----------
  function srcset(img) { return img.sizes.map(w => `${img.src}-${w}.jpg ${w}w`).join(', '); }
  function picture(img, sizes, { lazy = true, cls = '' } = {}) {
    const mid = img.sizes.includes(960) ? 960 : img.sizes[img.sizes.length - 1];
    return `<img class="${cls}" src="${img.src}-${mid}.jpg" srcset="${srcset(img)}" sizes="${sizes}"
      width="${img.w}" height="${img.h}" alt="${esc(L(img.alt))}" ${lazy ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"'}>`;
  }

  let DATA = null;
  const page = document.body.dataset.page;

  // ---------- moldura comum ----------
  function waLink() {
    const c = DATA.profile.contact;
    return `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(L(c.whatsappMessage))}`;
  }

  // E-mail: no celular abre o app de e-mail; no computador abre o Gmail na web
  // (mailto: no desktop muitas vezes não faz nada, por falta de programa de e-mail configurado).
  // Nos dois casos a mensagem já vem com destinatário, assunto e texto preenchidos.
  function mailHref() {
    const c = DATA.profile.contact;
    const su = encodeURIComponent(L(c.emailSubject)), body = encodeURIComponent(L(c.emailBody));
    const mobile = window.matchMedia('(pointer: coarse)').matches;
    return mobile
      ? `mailto:${c.email}?subject=${su}&body=${body}`
      : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(c.email)}&su=${su}&body=${body}`;
  }
  const mailAttrs = () => `href="${mailHref()}" target="_blank" rel="noopener"`;

  function renderChrome() {
    const p = DATA.profile, c = p.contact;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    const cur = { works: 'trabalhos', project: 'trabalhos', about: 'sobre' }[page];

    document.getElementById('skip').textContent = t('skip');
    document.getElementById('header').innerHTML = `
      <a class="brand" href="index.html" aria-label="${esc(p.name)}"><strong>${esc(p.brand || p.name)}</strong><span>${esc(L(p.role))}</span></a>
      <nav class="nav" aria-label="Principal">
        <a href="trabalhos.html" ${cur === 'trabalhos' ? 'aria-current="page"' : ''}>${t('works')}</a>
        <a href="sobre.html" ${cur === 'sobre' ? 'aria-current="page"' : ''}>${t('about')}</a>
        <div class="lang" role="group" aria-label="${t('lang')}">
          <button type="button" data-lang="pt" aria-pressed="${lang === 'pt'}">PT</button>
          <button type="button" data-lang="en" aria-pressed="${lang === 'en'}">EN</button>
        </div>
        <button type="button" class="theme-toggle" aria-label="${t('theme')}">${ICON.sunmoon}</button>
      </nav>`;

    document.getElementById('footer').innerHTML = `
      <span>© ${new Date().getFullYear()} ${esc(p.name)} · ${esc(p.city)}</span>
      <nav aria-label="${t('contact')}">
        <a href="${c.instagram}" target="_blank" rel="noopener">${t('instagram')}</a>
        <a ${mailAttrs()}>${t('email')}</a>
        <a href="${waLink()}" target="_blank" rel="noopener">${t('whatsapp')}</a>
      </nav>`;

    let wa = document.querySelector('.wa-float');
    if (!wa) { wa = document.createElement('a'); wa.className = 'wa-float'; document.body.appendChild(wa); }
    wa.href = waLink(); wa.target = '_blank'; wa.rel = 'noopener';
    wa.setAttribute('aria-label', t('whatsappCta'));
    wa.innerHTML = `${ICON.wa}<span>${t('whatsapp')}</span>`;

    document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
      lang = b.dataset.lang; store.set('lang', lang); render();
    }));
    document.querySelector('.theme-toggle').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next; store.set('theme', next);
    });
  }

  // ---------- páginas ----------
  function renderHome(main) {
    const p = DATA.profile;
    const items = DATA.projects.map(pr => `
      <a class="strip-item" href="projeto.html?id=${pr.id}" data-cursor>
        <figure style="margin:0">${picture(pr.cover, '(max-width: 600px) 45vw, 20vw')}
        <figcaption>${esc(L(pr.title))}</figcaption></figure>
      </a>`).join('');
    main.innerHTML = `
      <section class="hero">
        <div class="hero-text reveal">
          <h1>${esc(L(p.headline))}</h1>
          <div class="hero-actions">
            <a class="btn" href="trabalhos.html">${t('seeWorks')}</a>
            <a class="btn primary" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa}${t('whatsapp')}</a>
          </div>
        </div>
        <div class="strip" aria-label="${t('works')}">
          <div class="strip-track">${items}${items.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" ')}</div>
        </div>
      </section>
      <section class="home-intro">
        <p class="reveal muted">${t('available')}</p>
        <p class="reveal">${esc(L(p.bioShort)).replace(/\n/g, '<br>')}</p>
      </section>
      <section class="brands" aria-labelledby="h-brands">
        <h2 id="h-brands" class="brands-label reveal">${t('workedWith')}</h2>
        <ul class="sr-only">${p.workedWith.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
        <div class="brands-marquee reveal" aria-hidden="true">
          <div class="brands-track">${(() => {
            const row = p.workedWith.map(b => `<span class="brand-name">${esc(b)}</span><span class="brand-sep">✶</span>`).join('');
            return row + row.replace(/class="brand-/g, 'class="dup brand-');
          })()}</div>
        </div>
      </section>`;
  }

  function workCard(pr, i) {
    return `
      <a class="work reveal" href="projeto.html?id=${pr.id}" data-cat="${pr.category}" data-cursor>
        <div class="work-media">${picture(pr.cover, '(max-width: 480px) 92vw, (max-width: 960px) 46vw, 31vw')}</div>
        <div class="work-meta"><span>${esc(L(pr.title))}</span><span class="n">${pad(i + 1)}</span></div>
        <div class="work-role">${esc([L(pr.type), L(pr.role)].filter(Boolean).join(' · '))}</div>
      </a>`;
  }

  function renderWorks(main) {
    const params = new URLSearchParams(location.search);
    const active = params.get('cat') || 'all';
    main.innerHTML = `
      <header class="page-head">
        <h1 class="reveal">${t('works')}</h1>
        <div class="filters reveal" role="group" aria-label="Filtro">
          ${DATA.categories.map(c => `<button type="button" data-cat="${c.id}" aria-pressed="${c.id === active}">${esc(L(c.label))}</button>`).join('')}
        </div>
      </header>
      <div class="works-grid">${DATA.projects.map(workCard).join('')}</div>`;
    const apply = cat => {
      main.querySelectorAll('.work').forEach(w => w.classList.toggle('is-hidden', cat !== 'all' && w.dataset.cat !== cat));
      main.querySelectorAll('.filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === cat));
      const u = new URL(location.href);
      cat === 'all' ? u.searchParams.delete('cat') : u.searchParams.set('cat', cat);
      history.replaceState(null, '', u);
    };
    main.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => apply(b.dataset.cat)));
    apply(active);
  }

  function renderProject(main) {
    const id = new URLSearchParams(location.search).get('id');
    const idx = DATA.projects.findIndex(p => p.id === id);
    if (idx < 0) { main.innerHTML = `<p class="page-head">${t('notFound')} <a href="trabalhos.html">${t('back')}</a></p>`; return; }
    const pr = DATA.projects[idx];
    const prev = DATA.projects[(idx - 1 + DATA.projects.length) % DATA.projects.length];
    const next = DATA.projects[(idx + 1) % DATA.projects.length];
    document.title = `${L(pr.title)} — ${DATA.profile.name}`;

    const dl = (label, val) => val ? `<div><dt>${label}</dt><dd>${esc(val)}</dd></div>` : '';
    const text = L(pr.text);
    main.innerHTML = `
      <article>
        <header class="project-head">
          <h1 class="reveal">${esc(L(pr.title))}</h1>
          <dl class="reveal">${dl(t('type'), L(pr.type))}${dl(t('year'), pr.year)}</dl>
          <dl class="reveal">${dl(t('client'), L(pr.client))}${dl(t('role'), L(pr.role))}</dl>
          <div class="project-text reveal">
            ${text ? `<p>${esc(text)}</p>` : ''}
            ${pr.credits.length ? `<div class="credits">${pr.credits.map(c => `<div><span>${esc(L(c.label))}</span><span>${esc(L(c.value))}</span></div>`).join('')}</div>` : ''}
          </div>
        </header>
        <div class="gallery">
          ${pr.images.map((im, i) => `<figure class="img-reveal${im.w > im.h * 1.2 ? ' is-wide' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(L(im.alt))} ${i + 1}/${pr.images.length}">${picture(im, '(max-width: 560px) 92vw, 48vw', { lazy: i > 1 })}</figure>`).join('')}
        </div>
        <nav class="project-nav" aria-label="Projetos">
          <a href="projeto.html?id=${prev.id}"><small>${t('prev')}</small><span class="big">${esc(L(prev.title))}</span></a>
          <a href="trabalhos.html" class="muted">${t('back')}</a>
          <a class="next" href="projeto.html?id=${next.id}"><small>${t('next')}</small><span class="big">${esc(L(next.title))}</span></a>
        </nav>
      </article>`;
    // número ímpar de fotos verticais: a última ficaria sozinha com um buraco ao lado; centraliza
    const tall = [...main.querySelectorAll('.gallery figure:not(.is-wide)')];
    if (tall.length % 2 === 1) tall[tall.length - 1].classList.add('is-solo');
    setupLightbox(main, pr.images);
  }

  function renderAbout(main) {
    const p = DATA.profile, c = p.contact;
    document.title = `${t('about')} — ${p.name}`;
    main.innerHTML = `
      <header class="page-head"><h1 class="reveal">${t('about')}</h1></header>
      <div class="about">
        <div class="about-portrait img-reveal">${picture(p.portrait, '(max-width: 760px) 90vw, 32vw', { lazy: false })}</div>
        <div>
          <div class="about-bio reveal">${L(p.bio).map(par => `<p>${esc(par)}</p>`).join('')}</div>

          <section class="about-block reveal" aria-labelledby="h-contact">
            <h2 id="h-contact">${t('contact')}</h2>
            <div class="contact-actions">
              <a class="btn primary" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa}${t('whatsapp')}</a>
              <a class="btn" href="${c.instagram}" target="_blank" rel="noopener">${ICON.ig}${esc(c.instagramHandle)}</a>
              <a class="btn" ${mailAttrs()}>${ICON.mail}${t('email')}</a>
            </div>
            <p class="mail-line"><span>${esc(c.email)}</span>
              <button type="button" class="copy-mail" data-email="${esc(c.email)}">${ICON.copy}<span>${t('copy')}</span></button></p>
          </section>

          <section class="about-block reveal" aria-labelledby="h-with">
            <h2 id="h-with">${t('workedWith')}</h2>
            <ul class="tags">${p.workedWith.map(w => `<li>${esc(w)}</li>`).join('')}</ul>
          </section>

          <section class="about-block reveal" aria-labelledby="h-edu">
            <h2 id="h-edu">${t('education')}</h2>
            <ul>${L(p.education).map(e => `<li>${esc(e)}</li>`).join('')}</ul>
          </section>

          <section class="about-block reveal" aria-labelledby="h-dance">
            <h2 id="h-dance">${t('dance')}</h2>
            <p style="margin:0;max-width:60ch;text-transform:none;letter-spacing:0;font-size:14px">${esc(L(p.dance))}</p>
          </section>
        </div>
      </div>`;
    const cp = main.querySelector('.copy-mail');
    cp.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(cp.dataset.email); }
      catch { const r = document.createRange(); r.selectNodeContents(cp.previousElementSibling); getSelection().removeAllRanges(); getSelection().addRange(r); document.execCommand('copy'); }
      cp.querySelector('span').textContent = t('copied');
      setTimeout(() => { cp.querySelector('span').textContent = t('copy'); }, 1800);
    });
  }

  // ---------- lightbox ----------
  function setupLightbox(main, images) {
    let lb = document.querySelector('.lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
      document.body.appendChild(lb);
    }
    lb.innerHTML = `<img alt=""><button class="lb-close" type="button">${t('close')}</button>
      <button class="lb-prev" type="button">← ${t('prev')}</button><button class="lb-next" type="button">${t('next')} →</button>
      <span class="lb-count"></span>`;
    const img = lb.querySelector('img');
    let cur = 0, opener = null;
    const show = i => {
      cur = (i + images.length) % images.length;
      const im = images[cur];
      img.src = `${im.src}-${im.sizes[im.sizes.length - 1]}.jpg`; img.alt = L(im.alt);
      lb.querySelector('.lb-count').textContent = `${pad(cur + 1)} / ${pad(images.length)}`;
    };
    const open = (i, el) => { opener = el; show(i); lb.classList.add('is-open'); lb.querySelector('.lb-close').focus(); document.body.style.overflow = 'hidden'; };
    const close = () => { lb.classList.remove('is-open'); document.body.style.overflow = ''; opener && opener.focus(); };
    main.querySelectorAll('.gallery figure').forEach(f => {
      const go = () => open(+f.dataset.i, f);
      f.addEventListener('click', go);
      f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    lb.querySelector('.lb-close').onclick = close;
    lb.querySelector('.lb-prev').onclick = () => show(cur - 1);
    lb.querySelector('.lb-next').onclick = () => show(cur + 1);
    lb.onclick = e => { if (e.target === lb) close(); };
    document.onkeydown = e => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    };
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null;
    });
  }

  // ---------- efeitos ----------
  let io;
  function setupReveal() {
    io && io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    document.querySelectorAll('.reveal, .img-reveal').forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
      io.observe(el);
    });
  }

  function setupCursor() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let cur = document.querySelector('.cursor');
    if (!cur) { cur = document.createElement('div'); cur.className = 'cursor'; cur.innerHTML = '<span></span>'; document.body.appendChild(cur); }
    cur.querySelector('span').textContent = t('view');
    if (setupCursor.bound) return; setupCursor.bound = true;
    let x = 0, y = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', e => {
      x = e.clientX; y = e.clientY; cur.classList.add('is-visible');
      cur.classList.toggle('is-big', !!e.target.closest('[data-cursor]'));
    });
    document.addEventListener('mouseleave', () => cur.classList.remove('is-visible'));
    (function loop() { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`; requestAnimationFrame(loop); })();
  }

  function setupWaCompact() {
    const onScroll = () => { const wa = document.querySelector('.wa-float'); wa && wa.classList.toggle('is-compact', window.scrollY > 240); };
    if (!setupWaCompact.bound) { window.addEventListener('scroll', onScroll, { passive: true }); setupWaCompact.bound = true; }
    onScroll();
  }

  // transição de saída nas trocas de página internas
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || /^https?:/.test(href)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    document.body.classList.add('is-leaving');
    setTimeout(() => { location.href = href; }, 320);
  });
  window.addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('is-leaving'); });

  // ---------- render ----------
  function render() {
    renderChrome();
    const main = document.getElementById('main');
    ({ home: renderHome, works: renderWorks, project: renderProject, about: renderAbout }[page])(main);
    setupReveal();
    setupCursor();
    setupWaCompact();
  }

  // no-cache: o navegador sempre confere com o servidor se o data.json mudou
  // (o GitHub Pages manda guardar por 10 min, o que escondia as atualizações)
  fetch('data.json', { cache: 'no-cache' })
    .then(r => r.json())
    .then(d => { DATA = d; render(); requestAnimationFrame(() => document.body.classList.add('is-ready')); })
    .catch(err => {
      document.body.classList.add('is-ready');
      document.getElementById('main').innerHTML = '<p style="padding:40px">Erro ao carregar data.json. Abra o site por um servidor local (veja README).</p>';
      console.error(err);
    });
})();
