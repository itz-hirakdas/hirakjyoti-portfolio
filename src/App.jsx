
import React, { useEffect } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import JingleButton from './components/JingleButton';

const STACK =
  'HTML · CSS · JavaScript · React · Vite · Node.js · Express · MongoDB · Supabase · React Native · Flutter · Python · C · Git · ';

function Snowfall() {
  useEffect(() => {
    const canvas = document.getElementById('snow');

    if (!canvas) return undefined;

    const context = canvas.getContext('2d');

    if (!context) return undefined;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return undefined;

    let width = 0;
    let height = 0;
    let flakes = [];
    let frameId;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      flakes = Array.from(
        { length: Math.min(40, Math.round(width / 30)) },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 2.2 + 0.7,
          v: Math.random() * 0.7 + 0.3,
          p: Math.random() * 6,
        })
      );
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = '#eaf7ff';

      flakes.forEach((flake) => {
        flake.y += flake.v;
        flake.p += 0.012;
        flake.x += Math.sin(flake.p) * 0.4;

        if (flake.y > height) {
          flake.y = -4;
          flake.x = Math.random() * width;
        }

        context.globalAlpha = 0.35 + flake.r / 6;

        context.beginPath();
        context.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        context.fill();
      });

      context.globalAlpha = 1;
      frameId = requestAnimationFrame(draw);
    };

    resize();

    window.addEventListener('resize', resize);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return <canvas id="snow" aria-hidden="true" />;
}

function PortfolioEffects() {
  useEffect(() => {
    const tape = document.getElementById('tape');

    if (tape) {
      tape.textContent = STACK + STACK;
    }

    const terminal = document.getElementById('term');

    // Actual line breaks are used here.
    const terminalText = `$ whoami
Hirakjyoti Das
$ cat stack.txt
React, Node.js, Express, MongoDB
$ cat learning.txt
React Native, Flutter
$ `;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let timeout;

    if (terminal) {
      if (reducedMotion) {
        terminal.textContent = terminalText;
      } else {
        let index = 0;

        const type = () => {
          index += 1;

          terminal.textContent = terminalText.slice(0, index);

          if (index < terminalText.length) {
            timeout = setTimeout(
              type,
              terminalText[index - 1] === '\n' ? 350 : 45
            );
          }
        };

        type();
      }
    }

    let observer;

    if ('IntersectionObserver' in window && !reducedMotion) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.animate(
                [
                  {
                    opacity: 0,
                    transform: 'translateY(30px) scale(.96)',
                    filter: 'blur(8px) brightness(2)',
                  },
                  {
                    opacity: 1,
                    transform: 'none',
                    filter: 'none',
                  },
                ],
                {
                  duration: 900,
                  easing: 'ease-out',
                }
              );

              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      document.querySelectorAll('.card').forEach((card) => {
        observer.observe(card);
      });
    }

    return () => {
      clearTimeout(timeout);

      if (observer) {
        observer.disconnect();
      }
    };
  }, []);

  return null;
}

export default function App() {
  return (
    <>
      <Snowfall />

      <JingleButton />

      <Navbar />

      <Hero />

      <div className="tape" aria-hidden="true">
        <div id="tape" />
      </div>

      <main className="wrap">
        <section id="about">
          <h2>About me</h2>

          <p className="mute" style={{ maxWidth: '65ch' }}>
            I like knowing what happens after someone clicks a button: how
            the request reaches the server, where the data goes and how the
            answer comes back. That curiosity has me working across the
            whole path, with React on the front end, Node.js and Express
            on the back end, and MongoDB or Supabase for data. I'm a
            Computer Science &amp; Technology diploma student at Alipurduar
            Damanpur Government Polytechnic, now extending those skills to
            mobile with React Native and Flutter. I'm looking for a team
            where I can contribute, ask good questions and grow as a
            developer.
          </p>
        </section>

        <Skills />

        <Projects />

        <Education />

        <Contact />
      </main>

      <footer className="wrap">
        © 2026 Hirakjyoti Das
      </footer>

      <PortfolioEffects />
    </>
  );
}
