'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import OfficialLogo from './official-logo';
import { whatsappUrl } from '@/lib/content';
import styles from './landing-hero.module.css';
import useAdaptiveLogo from './use-adaptive-logo';

const links = [
  ['Inicio', 'inicio'],
  ['Proyectos', 'proyectos'],
  ['Servicios', 'servicios'],
  ['Sobre mí', 'sobre-mi'],
  ['Contacto', 'contacto'],
];

export default function ServiceNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useAdaptiveLogo(header);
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
    <header ref={header} className={styles.header} data-logo-tone="dark">
      <Link
        href="/#inicio"
        className={styles.brand}
        aria-label="YATSAR, inicio"
      >
        <OfficialLogo preload className={styles.headerLogo} />
      </Link>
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
          aria-controls="service-navigation"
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
        id="service-navigation"
        className={styles.menu}
        aria-label="Navegación principal"
        hidden={!menuOpen}
      >
        {links.map(([label, id]) => (
          <Link
            key={id}
            href={id === 'proyectos' ? '/proyectos' : `/#${id}`}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
