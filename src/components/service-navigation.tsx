'use client';

import { useRef } from 'react';
import Link from 'next/link';
import OfficialLogo from './official-logo';
import { whatsappUrl } from '@/lib/content';
import styles from './landing-hero.module.css';
import useAdaptiveLogo from './use-adaptive-logo';
import NavigationMenu from './navigation-menu';

export default function ServiceNavigation() {
  const header = useRef<HTMLElement>(null);
  useAdaptiveLogo(header);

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
        <NavigationMenu />
      </div>
    </header>
  );
}
