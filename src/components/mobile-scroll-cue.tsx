'use client';

import { useEffect, useRef } from 'react';
import styles from './mobile-scroll-cue.module.css';

export default function MobileScrollCue() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let visible = false;
    const sync = () => {
      element.dataset.running = String(visible && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return (
    <div ref={root} className={styles.cue} data-scroll-cue data-running="true">
      <p>SEGUÍ EL PULSO</p>
      <span className={styles.bars} aria-hidden="true">
        {[0, 1, 2, 3].map((index) => (
          <span
            key={index}
            style={{
              animationDelay: `${index * 0.25}s`,
              width: `${18 - index}px`,
            }}
          />
        ))}
      </span>
    </div>
  );
}
