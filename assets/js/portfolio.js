(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Accessible mobile navigation.
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (menuButton && mobileNav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      mobileNav.classList.toggle('open', !open);
    });
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
    }));
  }

  // Scroll reveal using IntersectionObserver.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.section-head,.timeline-item,.stack-cell').forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  // Scroll-linked media expansion, with reduced-motion fallback.
  const aboutStage = document.querySelector('.about-stage');
  const aboutMedia = document.getElementById('about-media');
  if (aboutStage && aboutMedia && !reduceMotion) {
    let scheduled = false;
    const renderAbout = () => {
      scheduled = false;
      const rect = aboutStage.getBoundingClientRect();
      const travel = Math.max(1, aboutStage.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      const width = 250 + progress * Math.max(0, window.innerWidth * .72 - 250);
      const height = 310 + progress * Math.max(0, window.innerHeight * .72 - 310);
      aboutMedia.style.width = `${width}px`;
      aboutMedia.style.height = `${height}px`;
      aboutMedia.style.borderRadius = `${Math.max(0, 4 - progress * 4)}px`;
      aboutMedia.style.opacity = String(.7 + progress * .3);
    };
    const requestRender = () => {
      if (!scheduled) { scheduled = true; requestAnimationFrame(renderAbout); }
    };
    window.addEventListener('scroll', requestRender, { passive: true });
    window.addEventListener('resize', requestRender, { passive: true });
    renderAbout();
  }

  // Project wheel: project records are managed in WordPress Admin.
  const wheel = document.getElementById('project-wheel');
  const projects = Array.isArray(window.SayanPortfolio?.projects) ? window.SayanPortfolio.projects : [];
  const fallback = [
    { title: 'Relaybox', excerpt: 'A full-stack webhook inbox for receiving, inspecting, filtering and replaying webhook events.', url: 'https://github.com/stolencenturies/relaybox', image: '' },
    { title: 'WalletFlow', excerpt: 'React and TypeScript sample crypto dashboard with simulated interactions.', url: 'https://github.com/stolencenturies/WalletFlow', image: '' },
    { title: 'PokéCafé', excerpt: 'Interactive HTML, CSS and JavaScript portfolio experiment.', url: 'https://github.com/stolencenturies/pokecafe-portfolio', image: '' }
  ];
  const items = projects.length ? projects : fallback;
  let active = 0;
  const title = document.getElementById('wheel-title');
  const description = document.getElementById('wheel-description');
  const count = document.getElementById('wheel-count');
  const link = document.getElementById('wheel-link');

  function renderWheel() {
    if (!wheel) return;
    wheel.innerHTML = '';
    items.forEach((item, index) => {
      const card = document.createElement('a');
      card.className = 'wheel-card';
      card.href = item.url || '#';
      card.setAttribute('aria-label', `Open ${item.title}`);
      const offset = index - active;
      const angle = offset * 38;
      const depth = Math.abs(offset);
      card.style.transform = `translate(-50%,-50%) rotateY(${angle}deg) translateZ(${Math.max(-230, -depth * 155)}px) translateX(${offset * 28}px)`;
      card.style.opacity = depth > 2 ? '0' : String(1 - depth * .24);
      card.style.zIndex = String(10 - depth);
      card.style.pointerEvents = depth > 1 ? 'none' : 'auto';
      if (item.image) {
        const img = document.createElement('img');
        img.src = item.image;
        img.alt = '';
        img.loading = 'lazy';
        card.appendChild(img);
      } else {
        const placeholder = document.createElement('div');
        placeholder.className = 'placeholder';
        placeholder.textContent = String(item.title || 'SD').slice(0, 2).toUpperCase();
        card.appendChild(placeholder);
      }
      const label = document.createElement('div');
      label.className = 'wheel-card-label';
      const small = document.createElement('small');
      small.textContent = `PROJECT ${String(index + 1).padStart(2, '0')}`;
      const strong = document.createElement('b');
      strong.textContent = item.title;
      label.append(small, strong);
      card.appendChild(label);
      card.addEventListener('click', event => {
        if (index !== active) { event.preventDefault(); active = index; renderWheel(); }
      });
      wheel.appendChild(card);
    });
    const current = items[active];
    if (title) title.textContent = current.title || 'Selected project';
    if (description) description.textContent = current.excerpt || '';
    if (count) count.textContent = `${String(active + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    if (link) { link.href = current.url || '#'; link.textContent = projects.length ? 'Explore project ↗' : 'View project ↗'; }
  }
  function move(direction) {
    active = (active + direction + items.length) % items.length;
    renderWheel();
  }
  document.getElementById('wheel-prev')?.addEventListener('click', () => move(-1));
  document.getElementById('wheel-next')?.addEventListener('click', () => move(1));
  wheel?.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });
  if (wheel && items.length) {
    wheel.tabIndex = 0;
    wheel.addEventListener('wheel', event => {
      if (Math.abs(event.deltaY) > 12) { move(event.deltaY > 0 ? 1 : -1); }
    }, { passive: true });
    renderWheel();
  }
})();
