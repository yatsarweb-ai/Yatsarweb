'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Code2,
  ShoppingBag,
  Workflow,
  PanelsTopLeft,
} from 'lucide-react';
import { serviceDetails } from '@/lib/service-details';
import styles from './service-section.module.css';
import { refreshScrollTriggers } from '@/lib/refresh-scroll-triggers';

const icons = [Code2, ShoppingBag, PanelsTopLeft, Workflow];

export default function ServiceSection() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (disposed || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      const context = gsap.context(() => {
        media.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            '[data-service-heading]',
            { opacity: 0, y: 28, filter: 'blur(4px)' },
            {
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '[data-service-heading]',
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            },
          );
        });
        media.add('(prefers-reduced-motion: no-preference)', () => {
          const items = gsap.utils.toArray<HTMLElement>('[data-service-item]');
          items.forEach((item, index) => {
            const card = item.querySelector('[data-service-card]');
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: item,
                  start: 'top bottom',
                  end: () =>
                    getComputedStyle(item).position === 'sticky'
                      ? `top ${110 + index * 18}`
                      : 'top 40%',
                  scrub: 0.25,
                  invalidateOnRefresh: true,
                },
              })
              .fromTo(
                card,
                { scale: 0.92 },
                { scale: 1, ease: 'none', duration: 1 },
              );
          });
        });
        media.add(
          '(min-width: 768px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)',
          () => {
            gsap.utils
              .toArray<HTMLElement>('[data-service-item]')
              .forEach((item, index) => {
                gsap.fromTo(
                  item.querySelector('a'),
                  { opacity: 0.35 },
                  {
                    opacity: 1,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: item,
                      start: 'top bottom',
                      end: `top ${110 + index * 18}`,
                      scrub: 0.25,
                      invalidateOnRefresh: true,
                    },
                  },
                );
              });
          },
        );
      }, root);
      cleanup = () => {
        media.revert();
        context.revert();
      };
      document.fonts.ready.then(() => {
        if (!disposed) refreshScrollTriggers(ScrollTrigger);
      });
    }
    void setup();
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <section
      id="servicios"
      ref={root}
      className={styles.section}
      aria-labelledby="services-title"
    >
      <div className={styles.heading} data-service-heading>
        <p>QUÉ HACEMOS</p>
        <h2 id="services-title">Tecnología que impulsa.</h2>
      </div>
      <div className={styles.stack}>
        {serviceDetails.map((service, index) => {
          const Icon = icons[index];
          return (
            <div
              key={service.slug}
              className={styles.item}
              data-service-item
              style={{ top: `${110 + index * 18}px`, zIndex: index + 1 }}
            >
              <article className={styles.card} data-service-card>
                <Link
                  className={styles.link}
                  href={`/servicios/${service.slug}`}
                  aria-label={`Conocer ${service.title}`}
                >
                  <div className={styles.copy}>
                    <div>
                      <span className={styles.tag}>
                        <span className={styles.icon}>
                          <Icon size={13} aria-hidden="true" />
                        </span>
                        {service.number} · {service.tagline}
                      </span>
                      <h3>{service.title}</h3>
                      <p className={styles.summary}>{service.summary}</p>
                    </div>
                    <div className={styles.bottom}>
                      <span>Cotización privada</span>
                      <span className={styles.arrow}>
                        <ArrowRight size={18} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <div className={styles.visual}>
                    <div className={styles.imageWindow}>
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 767px) 90vw, 45vw"
                        onLoad={() => {
                          void import('gsap/ScrollTrigger').then(
                            ({ ScrollTrigger }) =>
                              refreshScrollTriggers(ScrollTrigger),
                          );
                        }}
                      />
                    </div>
                  </div>
                </Link>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
