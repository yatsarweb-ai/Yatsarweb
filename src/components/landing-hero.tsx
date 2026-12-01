'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import OfficialLogo from './official-logo';
import HeroIsotype from './hero-isotype';
import HeroGlobe from './hero-globe';
import { whatsappUrl } from '@/lib/content';
import styles from './landing-hero.module.css';
import useAdaptiveLogo from './use-adaptive-logo';

const words = [
  'Business',
  'Store',
  'Enterprise',
  'Industries',
  'Company',
  'Business',
];
const links = [
  ['Inicio', 'inicio'],
  ['Proyectos', 'proyectos'],
  ['Servicios', 'servicios'],
  ['Sobre mí', 'sobre-mi'],
  ['Contacto', 'contacto'],
];

export default function LandingHero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useAdaptiveLogo(header);
  const wordArea = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = wordArea.current;
    if (!element) return;
    let inView = false;
    const synchronize = () => {
      element.dataset.running = String(inView && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      synchronize();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', synchronize);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', synchronize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
    };
  }, [menuOpen]);

  return (
    <section
      className={styles.scene}
      aria-labelledby="hero-title"
      data-hero-scene
    >
      <header ref={header} className={styles.header} data-logo-tone="light">
        <a href="#inicio" className={styles.brand} aria-label="YATSAR, inicio">
          <OfficialLogo preload className={styles.headerLogo} />
        </a>
        <div className={styles.headerActions}>
          <a
            className={styles.talk}
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            HABLEMOS
            <span className={styles.dot} aria-hidden="true" />
          </a>
          <button
            ref={menuButton}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="hero-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? 'CERRAR' : 'MENÚ'}
            <span className={styles.menuDots} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
        <nav
          id="hero-navigation"
          className={styles.menu}
          aria-label="Navegación principal"
          hidden={!menuOpen}
        >
          {links.map(([label, id]) => (
            <a
              key={id}
              href={id === 'proyectos' ? '/proyectos' : `#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <picture className={styles.mobileHills}>
        <source
          media="(max-width: 767px)"
          srcSet="/hero/hero-grass-mobile.png"
        />
        <Image
          src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
          alt=""
          width={1086}
          height={1448}
          unoptimized
          loading="eager"
          draggable={false}
        />
      </picture>
      <Image
        className={styles.hills}
        src="/hero/hero-grass.png"
        alt=""
        aria-hidden="true"
        width={2172}
        height={724}
        unoptimized
        preload
        draggable={false}
      />
      <div
        className={styles.grassFade}
        aria-hidden="true"
        data-logo-surface="grass-fade"
      />

      <div className={styles.content}>
        <div className={styles.grid}>
          <h1
            id="hero-title"
            className={styles.heading}
            aria-label="Technology that grows your business"
          >
            <span>
              Technology that <em>grows</em>
            </span>
            <span>
              your{' '}
              <span
                className={styles.words}
                ref={wordArea}
                data-running="false"
                aria-hidden="true"
              >
                <span className={styles.wordStrip}>
                  {words.map((word, index) => (
                    <span key={`${word}-${index}`}>{word}</span>
                  ))}
                </span>
              </span>
            </span>
          </h1>
          <HeroIsotype />
          <div className={styles.side}>
            <HeroGlobe className={styles.globe} />
            <p>Soluciones digitales para empresas que buscan crecer.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
