'use client';

import { useEffect, useId, useRef } from 'react';
import styles from './brand-section.module.css';

const brands = [
  { name: 'AJ PLUS', file: 'aj-plus', width: 132, height: 40, light: true },
  { name: 'NNZ HOME', file: 'nnz-home', width: 165, height: 50, light: true },
  { name: 'GLOW UP', file: 'glow-up', width: 97, height: 81, light: false },
  { name: 'EBEN EZER', file: 'eben-ezer', width: 179, height: 66, light: true },
  {
    name: 'El Rincón del Ahorro',
    file: 'el-rincon-del-ahorro',
    width: 261,
    height: 57,
    light: false,
  },
];

function BrandLogo({ brand }: { brand: (typeof brands)[number] }) {
  const id = useId();
  // Key the flat light/dark background into alpha, keeping the supplied pixels.
  // The RGB output is white; only the original artwork determines its silhouette.
  const alpha = brand.light
    ? '-0.2126 -0.7152 -0.0722 0 1'
    : '0.2126 0.7152 0.0722 0 0';
  return (
    <svg
      className={styles.logo}
      viewBox={`0 0 ${brand.width} ${brand.height}`}
      width={brand.width}
      height={brand.height}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter
          id={id}
          x="0"
          y="0"
          width="100%"
          // EBEN EZER's screenshot includes a one-pixel gray UI edge below the logo.
          height={brand.file === 'eben-ezer' ? `${(64 / 66) * 100}%` : '100%'}
          colorInterpolationFilters="sRGB"
        >
          <feColorMatrix
            type="matrix"
            values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  ${alpha}`}
          />
          <feComponentTransfer>
            <feFuncA type="linear" slope="6" intercept="-0.18" />
          </feComponentTransfer>
        </filter>
      </defs>
      <image
        href={`/brands/${brand.file}.png`}
        width={brand.width}
        height={brand.height}
        filter={`url(#${id})`}
      />
    </svg>
  );
}

export default function BrandSection() {
  const root = useRef<HTMLElement>(null);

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

  const columns = [brands, [...brands.slice(3), ...brands.slice(0, 3)]];

  return (
    <section
      ref={root}
      id="marcas"
      className={styles.section}
      aria-labelledby="brands-title"
      data-running="false"
    >
      <div className={styles.card}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>CONFÍAN EN YATSAR</p>
          <h2 id="brands-title">MARCAS QUE YA CONSTRUYEN CON NOSOTROS</h2>
        </header>
        <ul className="sr-only">
          {brands.map((brand) => (
            <li key={brand.file}>{brand.name}</li>
          ))}
        </ul>
        <div className={styles.window} aria-hidden="true">
          {columns.map((column, index) => (
            <div
              key={index}
              className={`${styles.track} ${index === 1 ? styles.reverse : ''}`}
            >
              {[0, 1].map((copy) => (
                <div className={styles.group} key={copy} data-brand-copy={copy}>
                  {column.map((brand) => (
                    <div className={styles.cell} key={brand.file}>
                      <BrandLogo brand={brand} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
