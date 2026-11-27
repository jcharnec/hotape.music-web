import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { BAR, BEAT, T8, T16, isReducedMotion } from './tempo';

gsap.registerPlugin(ScrollTrigger, SplitText);

export interface MotionController {
  sync: () => void;
  destroy: () => void;
}

export function initMotionSystem(): MotionController {
  let lenis: Lenis | null = null;
  let ctx: gsap.Context | null = null;
  let tickerFn: ((time: number) => void) | null = null;
  let cursorCleanup: (() => void) | null = null;

  const teardown = () => {
    cursorCleanup?.();
    cursorCleanup = null;

    if (tickerFn) {
      gsap.ticker.remove(tickerFn);
      tickerFn = null;
    }
    lenis?.destroy();
    lenis = null;

    ctx?.revert();
    ctx = null;
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };

  const setupPreloader = () => {
    const preloader = document.getElementById('tape-preloader');
    const preClock = document.getElementById('pre-clock');
    const heroLetters = document.getElementById('hero-title');
    if (!preloader) return;

    if (isReducedMotion() || sessionStorage.getItem('hotape_preloaded') === '1') {
      preloader.remove();
      return;
    }

    sessionStorage.setItem('hotape_preloaded', '1');

    // Non-blocking 132 BPM tape-deck start (1 bar = 1.818s, 6 steps of 1/16)
    let step = 0;
    const stepTimer = window.setInterval(() => {
      step += 1;
      if (preClock) {
        preClock.textContent = `00:00:0${Math.min(4, step)}`;
      }
      if (step >= 4) {
        clearInterval(stepTimer);
      }
    }, T16 * 1000);

    if (heroLetters) {
      gsap.fromTo(
        heroLetters,
        { opacity: 0.35, letterSpacing: '0.06em' },
        {
          opacity: 1,
          letterSpacing: '-0.02em',
          duration: BAR * 0.5,
          ease: 'steps(6)',
          clearProps: 'opacity,letterSpacing',
        },
      );
    }

    gsap.to(preloader, {
      yPercent: -100,
      duration: BEAT,
      delay: BAR * 0.55,
      ease: 'expo.out',
      onComplete: () => {
        clearInterval(stepTimer);
        preloader.remove();
      },
    });
  };

  const setupCursor = () => {
    const cursor = document.getElementById('custom-cursor');
    const cursorLabel = document.getElementById('custom-cursor-label');
    if (!cursor || !cursorLabel) return;
    if (!window.matchMedia('(pointer: fine)').matches || isReducedMotion()) {
      cursor.hidden = true;
      return;
    }

    cursor.hidden = false;
    const xTo = gsap.quickTo(cursor, 'x', { duration: T16, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: T16, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Never hide native cursor inside form fields
      if (target.closest('input, textarea, select')) {
        cursor.classList.add('is-hidden');
        return;
      }
      cursor.classList.remove('is-hidden');

      const interactive = target.closest<HTMLElement>('a, button, summary');
      if (interactive) {
        cursor.classList.add('is-ring');
        if (interactive.matches('#hero-play-btn, .track-play, .mobile-bar-play')) {
          cursorLabel.textContent = 'PLAY';
        } else if (interactive.matches('.btn-booking, .btn-submit, .mobile-bar-booking')) {
          cursorLabel.textContent = 'BOOK';
        } else if (interactive.matches('[data-youtube-trigger], .video-cta, .thumb-box')) {
          cursorLabel.textContent = 'VIEW';
        } else {
          cursorLabel.textContent = '';
        }
      } else {
        cursor.classList.remove('is-ring');
        cursorLabel.textContent = '';
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    cursorCleanup = () => {
      window.removeEventListener('pointermove', onMove);
      cursor.hidden = true;
    };
  };

  const start = () => {
    teardown();
    setupPreloader();

    if (isReducedMotion()) {
      return;
    }

    // 1. Lenis smooth scroll synced to GSAP ticker (lerp 0.1)
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    tickerFn = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // 2. Custom cursor (pointer: fine only)
    setupCursor();

    // 3. Quantized 132 BPM ScrollTrigger animations
    ctx = gsap.context(() => {
      // H2 Masked Line Reveals
      document.querySelectorAll<HTMLElement>('.t-h2').forEach((heading) => {
        const split = new SplitText(heading, { type: 'lines', mask: 'lines' });
        gsap.from(split.lines, {
          yPercent: 110,
          duration: BEAT,
          stagger: T16,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // A2 Escuchar: SVG waveform "record-in" left-to-right
      document.querySelectorAll<HTMLElement>('.wave-svg').forEach((svg) => {
        const rects = svg.querySelectorAll('rect');
        gsap.from(rects, {
          scaleY: 0,
          transformOrigin: 'center center',
          duration: T8,
          stagger: BEAT / Math.max(1, rects.length),
          ease: 'power2.out',
          scrollTrigger: {
            trigger: svg,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // A3 Fechas: table rows staggered in 1/16
      const rows = document.querySelectorAll<HTMLElement>('.date-row');
      if (rows.length > 0) {
        gsap.from(rows, {
          y: 16,
          opacity: 0,
          duration: T8,
          stagger: T16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.dates-table',
            start: 'top 85%',
            once: true,
          },
        });
      }

      // B1 Perfil & B3 Vídeo: pinned scroll transitions on desktop (>= 768px)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const profileTop = document.querySelector<HTMLElement>('.profile-top');
        const primaryImg = document.querySelector<HTMLElement>('.portrait-primary');
        const secondaryImg = document.querySelector<HTMLElement>('.portrait-secondary');
        if (profileTop && primaryImg && secondaryImg) {
          gsap.set(secondaryImg, { x: 0, xPercent: 100 });
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: profileTop,
              start: 'top 14%',
              end: '+=90%',
              pin: true,
              scrub: true,
            },
          });
          tl.to(primaryImg, { xPercent: -100, ease: 'none' }, 0).to(
            secondaryImg,
            { xPercent: 0, ease: 'none' },
            0,
          );
        }

        const videoFrame = document.querySelector<HTMLElement>('.video-frame');
        if (!videoFrame) return;
        gsap.fromTo(
          videoFrame,
          { scale: 0.88 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#video',
              start: 'top 12%',
              end: '+=120%',
              pin: true,
              scrub: true,
            },
          },
        );
      });

      // B4 Prensa: typewriter character reveal across 1 bar
      document.querySelectorAll<HTMLElement>('.quote-text').forEach((quoteEl) => {
        const split = new SplitText(quoteEl, { type: 'chars' });
        gsap.from(split.chars, {
          opacity: 0,
          duration: 0.01,
          stagger: BAR / Math.max(1, split.chars.length),
          ease: 'steps(1)',
          scrollTrigger: {
            trigger: quoteEl,
            start: 'top 88%',
            once: true,
          },
        });
      });
    });
  };

  start();

  return {
    sync() {
      start();
    },
    destroy() {
      teardown();
    },
  };
}
