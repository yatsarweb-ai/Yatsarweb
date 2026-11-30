'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowDownRight } from 'lucide-react';
import { featuredProjects } from '@/lib/featured-projects';
import ServiceNavigation from './service-navigation';
import ProjectGallery from './project-gallery';
import styles from './projects-page.module.css';

export default function ProjectsPage() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const count = featuredProjects.length;

  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function setup() {
      const [{ gsap }, { CustomEase }] = await Promise.all([
        import('gsap'),
        import('gsap/CustomEase'),
      ]);
      if (disposed || !root.current) return;
      gsap.registerPlugin(CustomEase);
      const ease = CustomEase.create('yatsarProjectsEntrance', '0.16,1,0.3,1');
      const media = gsap.matchMedia();
      const context = gsap.context(() => {
        media.add('(prefers-reduced-motion: no-preference)', () => {
          const number = { value: 0 };
          gsap
            .timeline({ defaults: { ease } })
            .fromTo(
              '[data-projects-back]',
              { opacity: 0, y: -20 },
              { opacity: 1, y: 0, duration: 0.8 },
              0,
            )
            .fromTo(
              '[data-projects-title-letter]',
              { yPercent: 110 },
              { yPercent: 0, duration: 1.1, stagger: 0.035 },
              0.1,
            )
            .fromTo(
              '[data-projects-count]',
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 1 },
              0.35,
            )
            .to(
              number,
              {
                value: count,
                duration: 1.1,
                onUpdate: () => {
                  if (counter.current)
                    counter.current.textContent = String(
                      Math.round(number.value),
                    );
                },
              },
              0.35,
            );
          return () => {
            if (counter.current) counter.current.textContent = String(count);
          };
        });
      }, root);
      cleanup = () => {
        media.revert();
        context.revert();
      };
    }
    void setup();
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [count]);

  return (
    <div ref={root} className={styles.page}>
      <ServiceNavigation />
      <a className="skip-link" href="#projects-content">
        Saltar al contenido
      </a>
      <main id="projects-content">
        <header className={styles.intro}>
          <Link className={styles.back} href="/" data-projects-back>
            <ArrowLeft size={16} aria-hidden="true" />
            Volver al inicio
          </Link>
          <div className={styles.titleRow}>
            <h1 className={styles.title} aria-label="PROYECTOS">
              <span className={styles.mask} aria-hidden="true">
                {Array.from('PROYECTOS').map((letter, index) => (
                  <span key={index} data-projects-title-letter>
                    {letter}
                  </span>
                ))}
              </span>
            </h1>
            <div
              className={styles.count}
              aria-label={`${count} proyectos`}
              data-projects-count
            >
              <span ref={counter} aria-hidden="true">
                {count}
              </span>
              <ArrowDownRight
                className={styles.arrow}
                strokeWidth={1.2}
                aria-hidden="true"
              />
            </div>
          </div>
        </header>
        <ProjectGallery showHeading={false} />
      </main>
    </div>
  );
}
