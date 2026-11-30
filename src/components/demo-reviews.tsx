'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { demoReviews } from '@/lib/demo-reviews';
import styles from './demo-reviews.module.css';

type Review = (typeof demoReviews)[number];

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className={styles.card} data-review-id={review.id}>
      <div className={styles.person}>
        <span className={styles.avatar} aria-hidden="true">
          <Image
            src="/reviews/demo-avatars.png"
            alt=""
            loading="eager"
            fill
            sizes="320px"
            style={{
              width: '500%',
              height: '300%',
              maxWidth: 'none',
              left: `${-(review.avatar % 5) * 100}%`,
              top: `${-Math.floor(review.avatar / 5) * 100}%`,
            }}
          />
        </span>
        <h3>{review.name}</h3>
      </div>
      <div
        className={styles.stars}
        role="img"
        aria-label="5 estrellas"
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            size={14}
            fill="currentColor"
            strokeWidth={0}
            aria-hidden="true"
          />
        ))}
      </div>
      <blockquote>{review.comment}</blockquote>
    </article>
  );
}

function ReviewTrack({
  reviews,
  reverse = false,
  compact = false,
}: {
  reviews: Review[];
  reverse?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`${styles.track} ${reverse ? styles.reverse : ''} ${compact ? styles.longTrack : ''}`}
    >
      {[0, 1].map((copy) => (
        <div
          className={styles.group}
          key={copy}
          aria-hidden={copy === 1 ? true : undefined}
          data-review-copy={copy}
        >
          {reviews.map((review) => (
            <ReviewCard review={review} key={review.id} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function DemoReviews() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    let visible = false;
    const sync = () => {
      section.dataset.running = String(visible && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(section);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return (
    <section
      id="resenas"
      ref={root}
      className={styles.section}
      data-running="true"
      aria-labelledby="reviews-title"
    >
      <div className={styles.heading}>
        <h2 id="reviews-title">Reseñas de nuestros clientes</h2>
      </div>
      <div className={`${styles.window} ${styles.desktop}`}>
        {[0, 1, 2].map((column) => (
          <ReviewTrack
            key={column}
            reviews={demoReviews.slice(column * 5, column * 5 + 5)}
            reverse={column === 1}
          />
        ))}
      </div>
      <div className={`${styles.window} ${styles.compact}`}>
        <ReviewTrack reviews={demoReviews} compact />
      </div>
    </section>
  );
}
