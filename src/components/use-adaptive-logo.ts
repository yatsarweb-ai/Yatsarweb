'use client';

import { useEffect, type RefObject } from 'react';

export default function useAdaptiveLogo(
  headerRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const logo = header.querySelector('a[aria-label="YATSAR, inicio"]');
    if (!logo) return;
    let frame = 0;
    let disposed = false;

    const update = () => {
      frame = 0;
      const bounds = logo.getBoundingClientRect();
      const x = bounds.left + bounds.width / 2;
      const y = bounds.top + bounds.height / 2;
      // Decorative gradients do not receive pointer events, so hit-testing alone
      // would incorrectly identify the white hero behind the dark grass fade.
      const gradient = document.querySelector<HTMLElement>(
        '[data-logo-surface="grass-fade"]',
      );
      if (gradient) {
        const rect = gradient.getBoundingClientRect();
        if (
          x >= rect.left &&
          x <= rect.right &&
          y >= rect.top &&
          y <= rect.bottom
        ) {
          const image = gradient.previousElementSibling;
          const solidHeight = image
            ? parseFloat(getComputedStyle(image).bottom) || 0
            : 0;
          const fadeHeight = Math.max(1, rect.height - solidHeight);
          header.dataset.logoTone =
            y - rect.top > fadeHeight * 0.55 ? 'dark' : 'light';
          return;
        }
      }
      const behind = document
        .elementsFromPoint(x, y)
        .find(
          (element) =>
            !header.contains(element) && element.closest('main, footer'),
        );
      for (
        let element = behind;
        element;
        element = element.parentElement ?? undefined
      ) {
        const channels = getComputedStyle(element)
          .backgroundColor.match(/[\d.]+/g)
          ?.map(Number);
        if (!channels || channels.length < 3 || channels[3] === 0) continue;
        const linear = channels.slice(0, 3).map((channel) => {
          const value = channel / 255;
          return value <= 0.04045
            ? value / 12.92
            : ((value + 0.055) / 1.055) ** 2.4;
        });
        const luminance =
          0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
        header.dataset.logoTone = luminance > 0.179 ? 'light' : 'dark';
        break;
      }
    };
    const schedule = () => {
      if (!frame && !disposed) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(header);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    document.fonts.ready.then(schedule);
    schedule();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [headerRef]);
}
