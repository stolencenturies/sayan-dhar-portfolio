(() => {
  'use strict';

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // Static project data for GitHub Pages.
  const projects = [
    {
      title: 'Relaybox',
      excerpt:
        'A full-stack webhook inbox for receiving, inspecting, filtering and replaying webhook events. Built with React, TypeScript, Node.js and Express.',
      url: 'https://github.com/stolencenturies/relaybox',
      demoUrl:
        'https://www.loom.com/share/1f6e6040ae9e49318cdc96c08470d801',
      image: 'assets/projects/relaybox/01-event-inbox.PNG'
    },
    {
      title: 'Everwell Clinic',
      excerpt:
        'A custom WordPress clinic website with a private enquiry workflow and admin dashboard.',
      url: 'https://github.com/stolencenturies/everwell-clinic',
      demoUrl:
        'https://www.loom.com/share/d92edfe53e0b4b1cb6fef74fe237cf55',
      image: 'assets/projects/everwell-clinic/01-homepage.webp'
    },
    {
      title: 'WalletFlow',
      excerpt:
        'A React and TypeScript sample crypto dashboard with simulated transactions, wallet interactions and data visualization.',
      url: 'https://github.com/stolencenturies/WalletFlow',
      demoUrl:
        'https://www.loom.com/share/967b06e85fb240d7864d50c83a8f2fd2',
        liveUrl: 'https://wallet-flow-lovat.vercel.app',
      image: 'assets/projects/walletflow/01-dashboard.webp'
    },
    {
      title: 'PokeCafe',
      excerpt:
        'A cozy interactive Pokemon cafe experience built with HTML, CSS and JavaScript, featuring searchable cards and interactive details.',
      url: 'https://github.com/stolencenturies/pokecafe-portfolio',
      liveUrl: 'https://stolencenturies.github.io/pokecafe-portfolio/',
      image: 'assets/projects/pokecafe/01-homepage.webp'
    },
    {
      title: 'FORGE',
      liveUrl: 'https://stolencenturies.github.io/forge-studio-showcase/',
      excerpt:
        'An independently built digital product studio powered by a custom WordPress theme and PHP plugin, with project management, structured content and a validated contact workflow.',
      url: 'https://github.com/stolencenturies/forge-studio',
      image: 'assets/projects/forge/01-forge-homepage.webp',
      demoUrl: 'https://www.loom.com/share/c43d34a951104606ad624f1412948cc0'
    }
  ];

  // Accessible mobile navigation.
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (menuButton && mobileNav) {
    menuButton.addEventListener('click', () => {
      const isOpen =
        menuButton.getAttribute('aria-expanded') === 'true';

      menuButton.setAttribute(
        'aria-expanded',
        String(!isOpen)
      );

      mobileNav.classList.toggle('open', !isOpen);
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('open');
      });
    });
  }

  // Scroll reveal.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document
      .querySelectorAll('.section-head, .timeline-item, .stack-cell')
      .forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
      });
  }

  // Scroll-linked About section expansion.
  const aboutStage = document.querySelector('.about-stage');
  const aboutMedia = document.getElementById('about-media');

  if (aboutStage && aboutMedia && !reduceMotion) {
    let scheduled = false;

    const renderAbout = () => {
      scheduled = false;

      const rect = aboutStage.getBoundingClientRect();
      const travel = Math.max(
        1,
        aboutStage.offsetHeight - window.innerHeight
      );

      const progress = Math.min(
        1,
        Math.max(0, -rect.top / travel)
      );

      const width =
        250 + progress * Math.max(0, window.innerWidth * 0.72 - 250);

      const height =
        310 + progress * Math.max(0, window.innerHeight * 0.72 - 310);

      aboutMedia.style.width = `${width}px`;
      aboutMedia.style.height = `${height}px`;
      aboutMedia.style.borderRadius =
        `${Math.max(0, 4 - progress * 4)}px`;
      aboutMedia.style.opacity = String(0.7 + progress * 0.3);
    };

    const requestRender = () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(renderAbout);
      }
    };

    window.addEventListener('scroll', requestRender, {
      passive: true
    });

    window.addEventListener('resize', requestRender, {
      passive: true
    });

    renderAbout();
  }

  // Five-project interactive wheel.
  const wheel = document.getElementById('project-wheel');
  const title = document.getElementById('wheel-title');
  const description = document.getElementById('wheel-description');
  const count = document.getElementById('wheel-count');
  const projectLink = document.getElementById('wheel-link');

  // Create the demo link beside the existing project link.
  let demoLink = document.getElementById('wheel-demo-link');

  if (projectLink && !demoLink) {
    demoLink = document.createElement('a');
    demoLink.id = 'wheel-demo-link';
    demoLink.className = 'wheel-demo-link';
    demoLink.textContent = 'Watch Demo â†—';
    demoLink.target = '_blank';
    demoLink.rel = 'noopener noreferrer';
    demoLink.hidden = true;

    projectLink.insertAdjacentElement('afterend', demoLink);
  }

  let liveLink = document.getElementById('wheel-live-link');

  if (demoLink && !liveLink) {
    liveLink = document.createElement('a');
    liveLink.id = 'wheel-live-link';
    liveLink.className = 'wheel-demo-link';
    liveLink.textContent = 'Visit Live Site ↗';
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.hidden = true;
    demoLink.insertAdjacentElement('afterend', liveLink);
  }

  let active = 0;

  function renderWheel() {
    if (!wheel || projects.length === 0) return;

    wheel.innerHTML = '';

    projects.forEach((project, index) => {
      const card = document.createElement('a');

      card.className = 'wheel-card';
      card.href = project.url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.setAttribute(
        'aria-label',
        `Open ${project.title} project on GitHub`
      );

      const offset = index - active;
      const angle = offset * 38;
      const depth = Math.abs(offset);

      card.style.transform =
        `translate(-50%,-50%) rotateY(${angle}deg) ` +
        `translateZ(${Math.max(-230, -depth * 155)}px) ` +
        `translateX(${offset * 28}px)`;

      card.style.opacity =
        depth > 2 ? '0' : String(1 - depth * 0.24);

      card.style.zIndex = String(10 - depth);
      card.style.pointerEvents = depth > 1 ? 'none' : 'auto';

      const image = document.createElement('img');

      image.src = project.image;
      image.alt = `${project.title} project screenshot`;
      image.loading = 'lazy';

      card.appendChild(image);

      const label = document.createElement('div');
      label.className = 'wheel-card-label';

      const small = document.createElement('small');
      small.textContent =
        `PROJECT ${String(index + 1).padStart(2, '0')}`;

      const strong = document.createElement('b');
      strong.textContent = project.title;

      label.append(small, strong);
      card.appendChild(label);

      // Selecting an inactive card changes the active project.
      card.addEventListener('click', event => {
        if (index !== active) {
          event.preventDefault();
          active = index;
          renderWheel();
        }
      });

      wheel.appendChild(card);
    });

    const current = projects[active];

    if (title) {
      title.textContent = current.title;
    }

    if (description) {
      description.textContent = current.excerpt;
    }

    if (count) {
      count.textContent =
        `${String(active + 1).padStart(2, '0')} / ` +
        `${String(projects.length).padStart(2, '0')}`;
    }

    if (projectLink) {
      projectLink.href = current.url;
      projectLink.textContent = 'Explore project â†—';
      projectLink.target = '_blank';
      projectLink.rel = 'noopener noreferrer';
    }

    if (demoLink) {
      if (current.demoUrl) {
        demoLink.href = current.demoUrl;
        demoLink.hidden = false;
        demoLink.setAttribute(
          'aria-label',
          `Watch the ${current.title} product demo on Loom`
        );
      } else {
        demoLink.hidden = true;
        demoLink.removeAttribute('href');
      }
    }

    if (liveLink) {
      if (current.liveUrl) {
        liveLink.href = current.liveUrl;
        liveLink.hidden = false;
        liveLink.setAttribute('aria-label', `Visit the ${current.title} live website`);
      } else {
        liveLink.hidden = true;
        liveLink.removeAttribute('href');
      }
    }
  }

  function move(direction) {
    active =
      (active + direction + projects.length) % projects.length;

    renderWheel();
  }

  document
    .getElementById('wheel-prev')
    ?.addEventListener('click', () => move(-1));

  document
    .getElementById('wheel-next')
    ?.addEventListener('click', () => move(1));

  if (wheel) {
    wheel.tabIndex = 0;

    wheel.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        move(-1);
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        move(1);
      }
    });

    wheel.addEventListener('wheel', event => {
      if (Math.abs(event.deltaY) > 12) {
        move(event.deltaY > 0 ? 1 : -1);
      }
    }, { passive: true });

    renderWheel();
  }
})();




