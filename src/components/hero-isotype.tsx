'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import styles from './landing-hero.module.css';

export default function HeroIsotype() {
  const area = useRef<HTMLDivElement>(null),
    stone = useRef<HTMLImageElement>(null),
    grass = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const host = area.current,
      top = stone.current,
      bottom = grass.current;
    if (!host || !top || !bottom) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 767px)');
    let frame = 0,
      x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      radius = 0,
      targetRadius = 0;
    const paint = () => {
      frame = 0;
      x += (targetX - x) * 0.25;
      y += (targetY - y) * 0.25;
      radius += (targetRadius - radius) * 0.22;
      if (Math.abs(targetRadius - radius) < 0.3) radius = targetRadius;
      if (radius < 0.1) {
        top.style.maskImage = 'none';
        top.style.webkitMaskImage = 'none';
        bottom.style.maskImage = 'radial-gradient(transparent, transparent)';
        bottom.style.webkitMaskImage = bottom.style.maskImage;
      } else {
        // Both images share precisely the same source canvas and coordinates.
        const center = `${x}px ${y}px`,
          r = `${radius}px`;
        top.style.maskImage = `radial-gradient(circle ${r} at ${center}, transparent 55%, #000 90%)`;
        bottom.style.maskImage = `radial-gradient(circle ${r} at ${center}, #000 90%, transparent 100%)`;
        top.style.webkitMaskImage = top.style.maskImage;
        bottom.style.webkitMaskImage = bottom.style.maskImage;
      }
      if (
        Math.abs(targetX - x) +
          Math.abs(targetY - y) +
          Math.abs(targetRadius - radius) >
        0.3
      )
        frame = requestAnimationFrame(paint);
    };
    const move = (event: PointerEvent) => {
      if (media.matches || mobile.matches) return;
      const rect = host.getBoundingClientRect(),
        imageRect = top.getBoundingClientRect();
      targetX = event.clientX - imageRect.left;
      targetY = event.clientY - imageRect.top;
      if (!radius) {
        x = targetX;
        y = targetY;
      }
      targetRadius = Math.min(130, rect.width * 0.25);
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => {
      if (mobile.matches) return;
      targetRadius = 0;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const up = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') leave();
    };
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerdown', move);
    host.addEventListener('pointerleave', leave);
    host.addEventListener('pointerup', up);
    host.addEventListener('pointercancel', leave);
    const cancel = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      targetRadius = radius = 0;
      targetX = x;
      targetY = y;
      if (mobile.matches) {
        for (const image of [top, bottom]) {
          image.style.removeProperty('mask-image');
          image.style.removeProperty('-webkit-mask-image');
        }
        return;
      }
      paint();
    };
    let visible = false;
    const syncWave = () => {
      host.dataset.waveRunning = String(
        visible && !document.hidden && mobile.matches && !media.matches,
      );
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncWave();
    });
    const preferenceChange = () => {
      cancel();
      syncWave();
    };
    observer.observe(host);
    mobile.addEventListener('change', preferenceChange);
    document.addEventListener('visibilitychange', syncWave);
    media.addEventListener('change', preferenceChange);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerdown', move);
      host.removeEventListener('pointerleave', leave);
      host.removeEventListener('pointerup', up);
      host.removeEventListener('pointercancel', leave);
      media.removeEventListener('change', preferenceChange);
      mobile.removeEventListener('change', preferenceChange);
      document.removeEventListener('visibilitychange', syncWave);
      observer.disconnect();
    };
  }, []);
  return (
    <div className={styles.isotype} ref={area} data-isotype>
      <div className={styles.artwork}>
        <Image
          ref={grass}
          className={`${styles.artImage} ${styles.grassVersion}`}
          src="/hero/isotype-grass.png"
          width={1312}
          height={1199}
          alt=""
          unoptimized
          preload
          draggable={false}
        />
        <Image
          ref={stone}
          className={styles.artImage}
          src="/hero/isotype-stone.png"
          width={1312}
          height={1199}
          alt="Isotipo oficial de Yatsar en piedra azul"
          unoptimized
          preload
          draggable={false}
        />
      </div>
      <div className={styles.futureIndicator}>
        <span className={styles.futurePulse} aria-hidden="true" />
        <span>EL FUTURO SE CONSTRUYE</span>
      </div>
    </div>
  );
}
