import type { ScrollTrigger } from 'gsap/ScrollTrigger';

// A safe refresh is coalesced and deferred until scrolling settles. Immediate
// refreshes during native touch inertia can restore an outdated scroll position.
export function refreshScrollTriggers(plugin: typeof ScrollTrigger) {
  const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  plugin.refresh(touch);
}
