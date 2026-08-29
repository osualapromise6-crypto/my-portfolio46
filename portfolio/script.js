/**
 * ==========================================================================
 * OSUALA OBIOHA PROMISE — FUTURISTIC INTERACTIVE & SPLASH ENGINE
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ---------------------------------------------------------------------------
  // 0. CYBER SPLASH SCREEN CONTROLLER
  // ---------------------------------------------------------------------------
  const initSplashScreen = () => {
    const splash = document.getElementById('cyberSplashScreen');
    const splashProgressBar = document.getElementById('splashProgressBar');
    const splashPercent = document.getElementById('splashPercent');
    const splashTerminalMsg = document.getElementById('splashTerminalMsg');
    const skipSplashBtn = document.getElementById('skipSplashBtn');

    if (!splash || !splashProgressBar || !splashPercent) return;

    const bootMessages = [
      { at: 0, msg: '> Booting quantum neural engine...' },
      { at: 28, msg: '> Loading reactive UI architecture...' },
      { at: 60, msg: '> Synchronizing Firebase & cloud modules...' },
      { at: 85, msg: '> Calibrating interactive 3D physics...' },
      { at: 100, msg: '> Systems online at 100%. ACCESS GRANTED.' },
    ];

    let currentProgress = 0;
    let isCompleted = false;

    const updateBootMsg = (progress) => {
      for (let i = bootMessages.length - 1; i >= 0; i--) {
        if (progress >= bootMessages[i].at) {
          splashTerminalMsg.textContent = bootMessages[i].msg;
          break;
        }
      }
    };

    const finishSplash = () => {
      if (isCompleted) return;
      isCompleted = true;

      splashProgressBar.style.width = '100%';
      splashPercent.textContent = '100%';
      splashTerminalMsg.textContent = '> Systems online at 100%. ACCESS GRANTED.';

      setTimeout(() => {
        splash.classList.add('splash-hidden');
        document.body.classList.remove('loading-active');

        // Trigger hero scroll reveals after splash closes
        setTimeout(() => {
          document.querySelectorAll('.hero-section .reveal-on-scroll').forEach((el) => {
            el.classList.add('revealed');
          });
        }, 150);
      }, 350);
    };

    // Realistic progress animation
    const startTime = performance.now();
    const duration = 1800; // 1.8 seconds

    const progressStep = (now) => {
      if (isCompleted) return;
      const elapsed = now - startTime;
      const progress = Math.min(Math.floor((elapsed / duration) * 100), 100);

      currentProgress = progress;
      splashProgressBar.style.width = `${progress}%`;
      splashPercent.textContent = `${progress}%`;
      updateBootMsg(progress);

      if (progress < 100) {
        requestAnimationFrame(progressStep);
      } else {
        finishSplash();
      }
    };

    requestAnimationFrame(progressStep);

    // Skip intro button
    if (skipSplashBtn) {
      skipSplashBtn.addEventListener('click', () => {
        finishSplash();
      });
    }
  };

  initSplashScreen();

  // ---------------------------------------------------------------------------
  // 1. INTERACTIVE PARTICLE & CONSTELLATION CANVAS
  // ---------------------------------------------------------------------------
  const initParticleCanvas = () => {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    const particleCount = Math.min(Math.floor((width * height) / 12000), 90);

    const mouse = {
      x: null,
      y: null,
      radius: 150,
    };

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      createParticles();
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 0.8;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.alpha = Math.random() * 0.45 + 0.2;
        this.color = Math.random() > 0.45 ? '#38bdf8' : '#a855f7';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.hypot(dx, dy);

          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const directionX = (dx / distance) * force * 2.2;
            const directionY = (dy / distance) * force * 2.2;
            this.x -= directionX;
            this.y -= directionY;
          }
        }
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.shadowBlur = 6;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
      }
    }

    const createParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const connectParticles = () => {
      const maxDistance = 115;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.hypot(dx, dy);

          if (distance < maxDistance) {
            const alpha = (1 - distance / maxDistance) * 0.18;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.strokeStyle = '#38bdf8';
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      connectParticles();
      requestAnimationFrame(animateParticles);
    };

    createParticles();
    animateParticles();
  };

  initParticleCanvas();

  // ---------------------------------------------------------------------------
  // 2. PARALLAX AMBIENT ORBS
  // ---------------------------------------------------------------------------
  const parallaxOrbs = document.querySelectorAll('.parallax-orb');

  const updateParallaxOrbs = (scrollY) => {
    parallaxOrbs.forEach((orb) => {
      const speed = parseFloat(orb.getAttribute('data-parallax-speed')) || 0.1;
      const yOffset = scrollY * speed;
      orb.style.transform = `translate3d(0, ${yOffset.toFixed(2)}px, 0)`;
    });
  };

  // ---------------------------------------------------------------------------
  // 3. DUAL-RING CUSTOM CURSOR & MAGNETIC SNAPPING
  // ---------------------------------------------------------------------------
  const initCustomCursor = () => {
    const cursor = document.getElementById('customCursor');
    const follower = document.getElementById('cursorFollower');
    if (!cursor || !follower) return;

    let mouseX = -100;
    let mouseY = -100;
    let followerX = -100;
    let followerY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    const updateFollower = () => {
      followerX += (mouseX - followerX) * 0.18;
      followerY += (mouseY - followerY) * 0.18;
      follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;
      requestAnimationFrame(updateFollower);
    };
    updateFollower();

    const interactiveSelectors = 'a, button, input, textarea, .tilt-card, .tech-chip, .term-chip-btn, .scroll-nav-dot, .skip-splash-btn';
    document.querySelectorAll(interactiveSelectors).forEach((el) => {
      el.addEventListener('mouseenter', () => follower.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => follower.classList.remove('cursor-hover'));
    });

    const magneticEls = document.querySelectorAll('.magnetic');
    magneticEls.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.2;
        const deltaY = (e.clientY - centerY) * 0.2;
        el.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0px, 0px)';
      });
    });
  };

  initCustomCursor();

  // ---------------------------------------------------------------------------
  // 4. 3D TILT PHYSICS
  // ---------------------------------------------------------------------------
  const init3DTilt = () => {
    const tiltCards = document.querySelectorAll('[data-tilt]');

    tiltCards.forEach((card) => {
      const maxTilt = parseFloat(card.getAttribute('data-tilt-max')) || 8;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;

        const glare = card.querySelector('.project-glow, .hero-card-border-glow');
        if (glare) {
          const glareX = (x / rect.width) * 100;
          const glareY = (y / rect.height) * 100;
          glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(56, 189, 248, 0.2), transparent 60%)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        card.style.transition = 'transform 0.3s ease';

        const glare = card.querySelector('.project-glow, .hero-card-border-glow');
        if (glare) {
          glare.style.background = '';
        }
      });

      card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
      });
    });
  };

  init3DTilt();

  // ---------------------------------------------------------------------------
  // 5. SCROLL ENGINE (PROGRESS, WAYPOINTS, BACK TO TOP)
  // ---------------------------------------------------------------------------
  const progressBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.querySelector('.site-header');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const progressRingCircle = document.getElementById('progressRingCircle');
  const scrollPercentage = document.getElementById('scrollPercentage');
  const navTrackProgress = document.getElementById('navTrackProgress');
  const scrollNavDots = document.querySelectorAll('.scroll-nav-dot');
  const sections = document.querySelectorAll('section[id]');

  const circumference = 2 * Math.PI * 22; // r=22 -> ~138.2
  if (progressRingCircle) {
    progressRingCircle.style.strokeDasharray = `${circumference} ${circumference}`;
    progressRingCircle.style.strokeDashoffset = `${circumference}`;
  }

  const onScroll = () => {
    const totalScroll = window.pageYOffset || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolledFraction = height > 0 ? totalScroll / height : 0;
    const scrolledPercent = Math.min(Math.round(scrolledFraction * 100), 100);

    updateParallaxOrbs(totalScroll);

    if (progressBar) {
      progressBar.style.width = `${scrolledPercent}%`;
    }

    if (siteHeader) {
      if (totalScroll > 50) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }

    if (backToTopBtn) {
      if (totalScroll > 260) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    if (progressRingCircle) {
      const offset = circumference - scrolledFraction * circumference;
      progressRingCircle.style.strokeDashoffset = `${offset}`;
    }

    if (scrollPercentage) {
      scrollPercentage.textContent = `${scrolledPercent}%`;
    }

    if (navTrackProgress) {
      navTrackProgress.style.height = `${scrolledPercent}%`;
    }

    let activeId = '';
    const scrollMiddle = totalScroll + window.innerHeight / 3;

    sections.forEach((sec) => {
      const secTop = sec.offsetTop;
      const secHeight = sec.offsetHeight;
      if (scrollMiddle >= secTop && scrollMiddle < secTop + secHeight) {
        activeId = sec.getAttribute('id');
      }
    });

    if (activeId) {
      scrollNavDots.forEach((dot) => {
        if (dot.getAttribute('data-section') === activeId) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });

      document.querySelectorAll('.site-nav a').forEach((link) => {
        if (link.getAttribute('href') === `#${activeId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 6. SCROLL REVEALS & NUMBER COUNTERS
  // ---------------------------------------------------------------------------
  const initScrollReveals = () => {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = parseInt(entry.target.getAttribute('data-delay'), 10) || 0;

            setTimeout(() => {
              entry.target.classList.add('revealed');
            }, delay);

            const counters = entry.target.querySelectorAll('.counter');
            counters.forEach((counter) => animateCounter(counter));

            const skillFills = entry.target.querySelectorAll('.skill-fill');
            skillFills.forEach((fill) => {
              const targetWidth = fill.getAttribute('data-fill');
              if (targetWidth) {
                fill.style.width = targetWidth;
              }
            });

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  };

  const animateCounter = (counter) => {
    if (counter.dataset.animated) return;
    counter.dataset.animated = 'true';

    const target = parseInt(counter.getAttribute('data-target'), 10);
    if (isNaN(target)) return;

    let current = 0;
    const duration = 1400;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current);
      }
    }, stepTime);
  };

  initScrollReveals();

  // ---------------------------------------------------------------------------
  // 7. HERO TYPEWRITER ANIMATION
  // ---------------------------------------------------------------------------
  const typewriterElement = document.getElementById('typewriterText');
  if (typewriterElement) {
    const phrases = [
      'Full-stack Web Developer',
      'Software Engineering Student',
      'Interactive UI Architect',
      'React & Modern JavaScript Specialist',
      'Firebase Cloud Developer',
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    const typeLoop = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 40;
      } else {
        typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 80;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        typingSpeed = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 400;
      }

      setTimeout(typeLoop, typingSpeed);
    };

    typeLoop();
  }

  // ---------------------------------------------------------------------------
  // 8. INTERACTIVE DEVELOPER HUD TERMINAL ENGINE
  // ---------------------------------------------------------------------------
  const initTerminal = () => {
    const terminalForm = document.getElementById('terminalForm');
    const terminalInput = document.getElementById('terminalInput');
    const terminalHistory = document.getElementById('terminalHistory');
    const terminalBody = document.getElementById('terminalBody');
    const chipBtns = document.querySelectorAll('.term-chip-btn');

    if (!terminalForm || !terminalInput || !terminalHistory) return;

    const commands = {
      help: () => `
<div class="term-output">
  <strong>Available System Commands:</strong><br/>
  &bull; <span class="cmd-highlight">bio</span> : Summary profile of Osuala Obioha Promise<br/>
  &bull; <span class="cmd-highlight">skills</span> : List core technical competencies & stack<br/>
  &bull; <span class="cmd-highlight">projects</span> : Display featured live applications<br/>
  &bull; <span class="cmd-highlight">contact</span> : Show direct communication channels<br/>
  &bull; <span class="cmd-highlight">matrix</span> : Run matrix cyber diagnostic simulation<br/>
  &bull; <span class="cmd-highlight">date</span> : Print current system time<br/>
  &bull; <span class="cmd-highlight">whoami</span> : Display active session user<br/>
  &bull; <span class="cmd-highlight">clear</span> : Clear console buffer output
</div>`,

      bio: () => `
<div class="term-output">
  <strong>Osuala Obioha Promise</strong><br/>
  Role: Software Engineering Student & Full-Stack Web Developer<br/>
  Mission: Building clean, ultra-responsive, high-performance web experiences with modern architecture.
</div>`,

      skills: () => `
<div class="term-output">
  <strong>Technical Arsenal:</strong><br/>
  - Frontend: HTML5, CSS3/Grid/Flexbox, JavaScript (ES6+), React<br/>
  - Backend/Cloud: Firebase (Firestore, Cloud Auth, Hosting)<br/>
  - Tools: Git, GitHub, Netlify, VS Code
</div>`,

      projects: () => `
<div class="term-output">
  <strong>Shipped Projects:</strong><br/>
  1. <strong>Osuala Pastries & Bakery</strong>: <a href="https://osualapastries.netlify.app" target="_blank" style="color: #38bdf8; text-decoration: underline;">osualapastries.netlify.app</a><br/>
  2. <strong>Student Accommod8 (Hostel Portal)</strong>: <a href="https://studentaccommod8.netlify.app" target="_blank" style="color: #38bdf8; text-decoration: underline;">studentaccommod8.netlify.app</a><br/>
  3. <strong>Cyber Portfolio 2.0</strong>: Active in viewport
</div>`,

      contact: () => `
<div class="term-output">
  <strong>Communication Link:</strong><br/>
  Email: <a href="mailto:osualapromise6@gmail.com" style="color: #38bdf8;">osualapromise6@gmail.com</a><br/>
  GitHub: <a href="https://github.com/osualapromise6-crypto" target="_blank" style="color: #38bdf8;">github.com/osualapromise6-crypto</a>
</div>`,

      whoami: () => `
<div class="term-output">
  visitor@web-client (Authorized Guest Access)
</div>`,

      date: () => `
<div class="term-output">
  ${new Date().toUTCString()}
</div>`,

      matrix: () => `
<div class="term-output" style="color: #22c55e;">
  [SCANNING NETWORK] >> 01001111 01010011 01010101 01000001 01001100 01000001<br/>
  [SECURITY OVERRIDE] >> Systems operational at 100% efficiency. Ready to deploy!
</div>`,

      clear: () => {
        terminalHistory.innerHTML = '';
        return null;
      },
    };

    const executeCommand = (cmdText) => {
      const trimmed = cmdText.trim().toLowerCase();
      if (!trimmed) return;

      const line = document.createElement('div');
      line.className = 'terminal-line';
      line.innerHTML = `<span class="term-prompt"><span class="term-user">guest</span>@<span class="term-host">osuala.dev</span>:<span class="term-path">~</span>$</span> ${escapeHTML(cmdText)}`;
      terminalHistory.appendChild(line);

      if (commands[trimmed]) {
        const output = commands[trimmed]();
        if (output !== null) {
          const responseEl = document.createElement('div');
          responseEl.className = 'terminal-line';
          responseEl.innerHTML = output;
          terminalHistory.appendChild(responseEl);
        }
      } else {
        const errorEl = document.createElement('div');
        errorEl.className = 'terminal-line';
        errorEl.innerHTML = `<div class="term-output" style="color: #ef4444;">Command not found: '${escapeHTML(cmdText)}'. Type <span class="cmd-highlight">help</span> for available commands.</div>`;
        terminalHistory.appendChild(errorEl);
      }

      terminalBody.scrollTop = terminalBody.scrollHeight;
    };

    const escapeHTML = (str) => {
      return str.replace(/[&<>'"]/g, (tag) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;',
      }[tag] || tag));
    };

    terminalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      executeCommand(terminalInput.value);
      terminalInput.value = '';
    });

    chipBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = btn.getAttribute('data-cmd');
        if (cmd) {
          executeCommand(cmd);
        }
      });
    });
  };

  initTerminal();

  // ---------------------------------------------------------------------------
  // 9. CLIPBOARD COPY WITH TOAST FEEDBACK
  // ---------------------------------------------------------------------------
  const initClipboard = () => {
    const toast = document.getElementById('toastNotification');
    const toastMsg = document.getElementById('toastMessage');
    const copyBtns = document.querySelectorAll('.copy-email-btn, .copy-icon-btn');

    let toastTimeout;

    const showToast = (message) => {
      if (!toast) return;
      if (toastMsg) toastMsg.textContent = message;

      toast.classList.add('toast-visible');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.remove('toast-visible');
      }, 3000);
    };

    copyBtns.forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const email = btn.getAttribute('data-email') || 'osualapromise6@gmail.com';

        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(email);
          } else {
            const textArea = document.createElement('textarea');
            textArea.value = email;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
          }
          showToast(`Copied ${email} to clipboard! 🚀`);
        } catch (err) {
          showToast(`Email: ${email}`);
        }
      });
    });
  };

  initClipboard();

  // ---------------------------------------------------------------------------
  // 10. MOBILE MENU NAVIGATION
  // ---------------------------------------------------------------------------
  const initMobileNav = () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const menuClose = document.querySelector('.menu-close');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.site-nav a');

    if (!menuToggle || !mainNav) return;

    const openMenu = () => {
      mainNav.classList.add('nav-open');
      menuToggle.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
      mainNav.classList.remove('nav-open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.contains('nav-open');
      if (isOpen) closeMenu();
      else openMenu();
    });

    if (menuClose) {
      menuClose.addEventListener('click', closeMenu);
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('nav-open')) {
        closeMenu();
      }
    });
  };

  initMobileNav();

  // ---------------------------------------------------------------------------
  // 11. DYNAMIC YEAR
  // ---------------------------------------------------------------------------
  const currentYearEl = document.getElementById('currentYear');
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }
});
