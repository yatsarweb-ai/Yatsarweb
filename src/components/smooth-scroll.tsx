'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Avoid toolbar-only refreshes on touch browsers; real width/orientation
    // changes still refresh normally. GSAP applies this only to touch devices.
    ScrollTrigger.config({ ignoreMobileResize: true });
    const motion = gsap.matchMedia();

    motion.add(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {
        const html = document.documentElement;
        const lenis = new Lenis({
          // Match the reference's 1.2s exponential easing and wheel response.
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 1,
          // Preserve native touch inertia instead of simulating touch scrolling.
          syncTouch: false,
          anchors: true,
          prevent: (node) => node.hasAttribute('data-lenis-prevent'),
        });
        const tick = (time: number) => lenis.raf(time * 1000);
        const update = () => ScrollTrigger.update();
        const resize = () => lenis.resize();
        // The welcome screen already owns the document's temporary scroll lock.
        const syncLock = () => {
          if (html.style.overflow === 'hidden') lenis.stop();
          else if (lenis.isStopped) {
            lenis.start();
            lenis.resize();
            ScrollTrigger.refresh();
          }
        };
        const lockObserver = new MutationObserver(syncLock);
        lockObserver.observe(html, {
          attributes: true,
          attributeFilter: ['style'],
        });
        syncLock();
        lenis.on('scroll', update);
        ScrollTrigger.addEventListener('refresh', resize);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
          lockObserver.disconnect();
          gsap.ticker.remove(tick);
          ScrollTrigger.removeEventListener('refresh', resize);
          lenis.off('scroll', update);
          lenis.destroy();
          gsap.ticker.lagSmoothing(500, 33);
        };
      },
    );

    return () => motion.revert();
  }, []);

  return null;
}
