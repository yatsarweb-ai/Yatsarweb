'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import OfficialLogo from './official-logo';
import styles from './welcome-intro.module.css';

type Props = { contentRef: RefObject<HTMLDivElement | null> };

export default function WelcomeIntro({ contentRef }: Props) {
  const [complete, setComplete] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (complete) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (
      preference.matches ||
      (overlay.current &&
        getComputedStyle(overlay.current).visibility === 'hidden')
    ) {
      const frame = requestAnimationFrame(() => setComplete(true));
      return () => cancelAnimationFrame(frame);
    }

    const html = document.documentElement;
    const content = contentRef.current;
    const previousOverflow = html.style.overflow;
    const previousGutter = html.style.scrollbarGutter;
    const previousInert = content?.inert ?? false;
    html.style.scrollbarGutter = 'stable';
    html.style.overflow = 'hidden';
    if (content) content.inert = true;

    const skip = () => setComplete(true);
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') skip();
    };
    const motionChange = () => {
      if (preference.matches) skip();
    };
    // Safety net if animationend is suppressed; CSS itself also releases the
    // overlay after 4.2s, including when JavaScript is unavailable.
    const fallback = window.setTimeout(skip, 4800);
    document.addEventListener('keydown', keydown);
    preference.addEventListener('change', motionChange);
    return () => {
      window.clearTimeout(fallback);
      document.removeEventListener('keydown', keydown);
      preference.removeEventListener('change', motionChange);
      html.style.overflow = previousOverflow;
      html.style.scrollbarGutter = previousGutter;
      if (content) content.inert = previousInert;
    };
  }, [complete, contentRef]);

  if (complete) return null;

  return (
    <div
      ref={overlay}
      className={styles.overlay}
      aria-hidden="true"
      data-welcome-intro
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setComplete(true);
      }}
    >
      <div className={styles.window} data-welcome-mask>
        <div className={`${styles.line} ${styles.hello}`} data-welcome-hello>
          Hola
        </div>
        <div
          className={`${styles.line} ${styles.identity}`}
          data-welcome-identity
        >
          <span>Somos</span>
          <OfficialLogo preload className={styles.identityLogo} />
        </div>
      </div>
    </div>
  );
}
