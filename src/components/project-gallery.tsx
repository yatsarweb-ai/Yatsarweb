'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { featuredProjects } from '@/lib/featured-projects';
import styles from './project-gallery.module.css';
import { refreshScrollTriggers } from '@/lib/refresh-scroll-triggers';

function ProjectName({ name }: { name: string }) {
  return (
    <span className={styles.nameText} aria-hidden="true">
      {Array.from(name).map((letter, index) =>
        letter === ' ' ? (
          <span key={index} className={styles.nameSpace} />
        ) : (
          <span key={index} className={styles.letterWindow}>
            <span className={styles.letterReveal} data-project-letter>
              <span
                className={styles.letterRoll}
                style={{ transitionDelay: `${index * 18}ms` }}
              >
                <span>{letter}</span>
                <span>{letter}</span>
              </span>
            </span>
          </span>
        ),
      )}
    </span>
  );
}

export default function ProjectGallery({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function setup() {
      const [{ gsap }, { ScrollTrigger }, { CustomEase }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('gsap/CustomEase'),
      ]);
      const root = section.current;
      if (disposed || !root) return;
      gsap.registerPlugin(ScrollTrigger, CustomEase);
      const ease = CustomEase.create('yatsarProjectReveal', '0.16,1,0.3,1');
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = new Map<HTMLElement, ReturnType<typeof gsap.timeline>>();
        const context = gsap.context(() => {
          if (showHeading)
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: root.querySelector('[data-project-heading]'),
                  start: 'top 90%',
                  once: true,
                },
              })
              .fromTo(
                '[data-heading-letter]',
                { yPercent: 110, filter: 'blur(4px)' },
                {
                  yPercent: 0,
                  filter: 'blur(0px)',
                  duration: 1.1,
                  delay: 0.05,
                  stagger: 0.035,
                  ease,
                },
                0,
              )
              .fromTo(
                '[data-project-aside]',
                { opacity: 0, y: 20, filter: 'blur(4px)' },
                { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease },
                0.5,
              );

          root
            .querySelectorAll<HTMLElement>('[data-project-card]')
            .forEach((card, index) => {
              const delay = (index % 2) * 0.12;
              const timeline = gsap.timeline({
                scrollTrigger: { trigger: card, start: 'top 88%', once: true },
              });
              timeline
                .fromTo(
                  card,
                  { opacity: 0, y: 90 },
                  { opacity: 1, y: 0, duration: 1.1, ease },
                  delay,
                )
                .fromTo(
                  card.querySelector('[data-project-image]'),
                  { clipPath: 'inset(100% 0% 0% 0%)' },
                  { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease },
                  delay,
                )
                .fromTo(
                  card.querySelector('[data-project-zoom]'),
                  { scale: 1.3 },
                  { scale: 1, duration: 1.8, ease },
                  delay,
                )
                .fromTo(
                  card.querySelector('[data-project-category]'),
                  { opacity: 0, y: 14, filter: 'blur(4px)' },
                  { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease },
                  0.3 + delay,
                )
                .fromTo(
                  card.querySelectorAll('[data-project-letter]'),
                  { yPercent: 110, filter: 'blur(4px)' },
                  {
                    yPercent: 0,
                    filter: 'blur(0px)',
                    duration: 0.9,
                    stagger: 0.03,
                    ease,
                  },
                  0.25 + delay,
                );
              cards.set(card, timeline);
            });
        }, root);
        const focused = (event: FocusEvent) => {
          const card = (event.target as HTMLElement).closest<HTMLElement>(
            '[data-project-card]',
          );
          if (card) cards.get(card)?.progress(1).pause();
        };
        root.addEventListener('focusin', focused);
        return () => {
          root.removeEventListener('focusin', focused);
          context.revert();
        };
      });
      cleanup = () => media.revert();
      await document.fonts.ready;
      if (!disposed) refreshScrollTriggers(ScrollTrigger);
    }
    setup().catch(() => cleanup?.());
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [showHeading]);

  return (
    <section
      ref={section}
      className={`${styles.section} ${showHeading ? '' : styles.standalone}`}
      id="proyectos"
      aria-labelledby={showHeading ? 'latest-projects-title' : undefined}
      aria-label={showHeading ? undefined : 'Galería de proyectos'}
    >
      <div className={styles.inner}>
        {showHeading && (
          <div className={styles.headingRow} data-project-heading>
            <h2
              id="latest-projects-title"
              className={styles.heading}
              aria-label="Últimos trabajos"
            >
              <span className={styles.headingLine} aria-hidden="true">
                {Array.from('Últimos trabajos').map((letter, index) =>
                  letter === ' ' ? (
                    <span className={styles.headingSpace} key={index} />
                  ) : (
                    <span
                      key={index}
                      className={styles.headingLetter}
                      data-heading-letter
                    >
                      {letter}
                    </span>
                  ),
                )}
              </span>
            </h2>
            <p className={styles.aside} data-project-aside>
              DISEÑAMOS Y CONSTRUIMOS PRODUCTOS DIGITALES QUE IMPULSAN NEGOCIOS
              REALES
            </p>
          </div>
        )}
        <div className={styles.grid}>
          {featuredProjects.map((project) => (
            <a
              key={project.id}
              className={styles.project}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visitar ${project.name}, abre en otra pestaña`}
              data-project-card
              data-project-source={project.id}
            >
              <div className={styles.imageWindow} data-project-image>
                <div className={styles.imageZoom} data-project-zoom>
                  <Image
                    src={project.image}
                    alt={`Sitio web de ${project.name} presentado en una notebook`}
                    fill
                    sizes="(max-width: 767px) calc(100vw - 40px), 45vw"
                    className={styles.image}
                  />
                </div>
              </div>
              <p className={styles.category} data-project-category>
                {project.category}
              </p>
              <h3 className={styles.name} aria-label={project.name}>
                <span className={styles.nameLine}>
                  <ArrowRight
                    className={styles.arrow}
                    aria-hidden="true"
                    strokeWidth={1.6}
                  />
                  <ProjectName name={project.name} />
                </span>
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
