
import { useEffect, useRef } from 'react';
import portfolioMarkup from './portfolioMarkup';

export default function App() {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const $ = (selector) => root.querySelector(selector);
    const $$ = (selector) => root.querySelectorAll(selector);

    const calm = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrame = 0;
    let boost = 0;
    let lastScroll = window.scrollY;
    let typingTimer;
    let burstFrame = 0;

    // INTRO OVERLAY
    const intro = $('#intro');
    const skip = $('#skip');

    const closeIntro = () => {
      intro?.classList.add('done');
    };

    skip?.addEventListener('click', closeIntro);

    if (calm) closeIntro();

    const introTimer = window.setTimeout(closeIntro, 5050);

    // SCROLL REVEAL ANIMATIONS
    const revealElements = $$(
      'section, section h1, section h2, section h3, section p, section .card, section li, section .skill-group, section .contact-item, section .project-card'
    );

    revealElements.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.setProperty(
        '--reveal-delay',
        `${(index % 5) * 90}ms`
      );

      if (calm) {
        element.classList.add('is-visible');
      }
    });

    let revealObserver;

    if (!calm && 'IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            } else {
              entry.target.classList.remove('is-visible');
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      revealElements.forEach((element) => {
        revealObserver.observe(element);
      });
    } else {
      revealElements.forEach((element) => {
        element.classList.add('is-visible');
      });
    }

    // STARFIELD BACKGROUND
    const canvas = $('#space');
    const ctx = canvas?.getContext('2d');

    let width = 0;
    let height = 0;

    const stars = Array.from(
      {
        length: window.innerWidth < 600 ? 110 : 220,
      },
      () => ({
        angle: Math.random() * Math.PI * 2,
        radius: Math.random(),
        velocity: 0.4 + Math.random(),
        orange: Math.random() < 0.2,
      })
    );

    const resize = () => {
      if (!canvas || !ctx) return;

      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      if (calm) drawStars();
    };

    const drawStars = () => {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      const radius = Math.hypot(width, height) / 2;

      [
        [0.15, 0.2, '#0e6f8a55'],
        [0.85, 0.75, '#8a3f0e44'],
      ].forEach(([px, py, color]) => {
        const gradient = ctx.createRadialGradient(
          width * px,
          height * py,
          0,
          width * px,
          height * py,
          radius
        );

        gradient.addColorStop(0, color);
        gradient.addColorStop(1, '#0000');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      });

      stars.forEach((star) => {
        const distance = star.radius * star.radius * radius;

        const length =
          2 + star.radius * star.radius * (14 + boost * 3);

        ctx.strokeStyle = star.orange
          ? '#ff9a3d'
          : '#aeeaff';

        ctx.globalAlpha = Math.min(1, star.radius * 1.3);
        ctx.lineWidth = 0.6 + star.radius * 1.4;

        ctx.beginPath();

        ctx.moveTo(
          width / 2 + Math.cos(star.angle) * distance,
          height / 2 + Math.sin(star.angle) * distance
        );

        ctx.lineTo(
          width / 2 +
            Math.cos(star.angle) * (distance + length),
          height / 2 +
            Math.sin(star.angle) * (distance + length)
        );

        ctx.stroke();

        if (!calm) {
          star.radius +=
            0.0016 * star.velocity * (1 + boost);

          if (star.radius > 1) {
            star.radius = 0.05;
            star.angle = Math.random() * Math.PI * 2;
          }
        }
      });

      ctx.globalAlpha = 1;
      boost *= 0.92;

      if (!calm) {
        animationFrame = window.requestAnimationFrame(drawStars);
      }
    };

    resize();

    if (!calm) drawStars();

    window.addEventListener('resize', resize);

    // INTRO BURST ANIMATION
    const burst = $('#burst');
    const burstCtx = burst?.getContext('2d');

    if (burst && burstCtx && !calm) {
      const w = (burst.width = window.innerWidth);
      const h = (burst.height = window.innerHeight);

      const started = performance.now();

      const particles = Array.from(
        { length: w < 600 ? 110 : 220 },
        (_, i) => ({
          angle: Math.random() * Math.PI * 2,
          velocity: 0.15 + Math.random(),
          color: [
            '#35e0ff',
            '#ff9a3d',
            '#ffffff',
          ][i % 3],
          size: 1 + Math.random() * 2,
        })
      );

      const frame = (now) => {
        if (!intro || intro.classList.contains('done')) {
          return;
        }

        const t = (now - started) / 1000 - 0.15;

        burstCtx.clearRect(0, 0, w, h);

        if (t > 0) {
          const k = 1 - Math.exp(-t * 2.2);
          const maxRadius = Math.max(w, h) * 0.6;

          burstCtx.globalAlpha = Math.max(0, 1 - t / 2.8);

          particles.forEach((p) => {
            const d = maxRadius * p.velocity * k;

            const x =
              w / 2 + Math.cos(p.angle) * d;

            const y =
              h / 2 +
              Math.sin(p.angle) * d +
              t * t * 14 * p.velocity;

            burstCtx.strokeStyle = p.color;
            burstCtx.lineWidth = p.size;

            burstCtx.beginPath();
            burstCtx.moveTo(x, y);

            burstCtx.lineTo(
              x -
                Math.cos(p.angle) * (4 + 40 * (1 - k)),
              y -
                Math.sin(p.angle) * (4 + 40 * (1 - k))
            );

            burstCtx.stroke();
          });
        }

        burstFrame = window.requestAnimationFrame(frame);
      };

      burstFrame = window.requestAnimationFrame(frame);
    }

    // SCROLL PROGRESS
    const progress = $('#bar');

    const onScroll = () => {
      boost = Math.min(
        14,
        boost + Math.abs(window.scrollY - lastScroll) / 40
      );

      lastScroll = window.scrollY;

      const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

      if (progress) {
        progress.style.transform = `scaleX(${
          max > 0 ? window.scrollY / max : 0
        })`;
      }
    };

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    // CARD TILT EFFECT
    const cards = $$('.card');

    const supportsHover = window.matchMedia(
      '(hover: hover)'
    ).matches;

    const moveCard = (event) => {
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();

      card.style.transform = `perspective(800px)
        rotateY(${
          ((event.clientX - rect.left) / rect.width - 0.5) * 7
        }deg)
        rotateX(${
          (0.5 - (event.clientY - rect.top) / rect.height) * 7
        }deg)`;
    };

    const resetCard = (event) => {
      event.currentTarget.style.transform = '';
    };

    if (!calm && supportsHover) {
      cards.forEach((card) => {
        card.addEventListener('pointermove', moveCard);
        card.addEventListener('pointerleave', resetCard);
      });
    }

    // TERMINAL TYPING EFFECT
    const terminal = $('#term');

    const terminalText =
      '$ whoami\n' +
      'Hirakjyoti Das\n' +
      '$ cat stack.txt\n' +
      'React, Node.js, Express, MongoDB\n' +
      '$ cat learning.txt\n' +
      'React Native, Flutter\n' +
      '$ ';

    if (terminal) {
      if (calm) {
        terminal.textContent = terminalText;
      } else {
        let index = 0;

        const type = () => {
          terminal.textContent = terminalText.slice(
            0,
            ++index
          );

          if (index < terminalText.length) {
            typingTimer = window.setTimeout(
              type,
              terminalText[index - 1] === '\n' ? 300 : 40
            );
          }
        };

        typingTimer = window.setTimeout(type, 4800);
      }
    }

    // CLEANUP
    return () => {
      window.clearTimeout(introTimer);
      window.clearTimeout(typingTimer);

      window.cancelAnimationFrame(animationFrame);
      window.cancelAnimationFrame(burstFrame);

      revealObserver?.disconnect();

      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);

      skip?.removeEventListener('click', closeIntro);

      cards.forEach((card) => {
        card.removeEventListener('pointermove', moveCard);
        card.removeEventListener('pointerleave', resetCard);
      });
    };
  }, []);

  return (
    <div
      ref={pageRef}
      dangerouslySetInnerHTML={{
        __html: portfolioMarkup,
      }}
    />
  );
}
