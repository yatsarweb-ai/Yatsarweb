import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { serviceDetails, type ServiceDetail } from '@/lib/service-details';
import { whatsappUrl } from '@/lib/content';
import ServiceNavigation from './service-navigation';
import WhatsAppIcon from './whatsapp-icon';
import styles from './service-detail.module.css';

export default function ServiceDetailPage({
  service,
}: {
  service: ServiceDetail;
}) {
  return (
    <div className={styles.page}>
      <ServiceNavigation />
      <a className="skip-link" href="#service-content">
        Saltar al contenido
      </a>
      <main id="service-content" className={styles.main}>
        <Link href="/#servicios" className={styles.back}>
          <ArrowLeft size={15} aria-hidden="true" />
          Volver al inicio
        </Link>
        <section className={styles.hero} aria-labelledby="service-title">
          <div className={styles.copy}>
            <p className={styles.eyebrow}>SERVICIO {service.number}</p>
            <h1 id="service-title">{service.title}</h1>
            <p className={styles.summary}>{service.summary}</p>
            <div className={styles.price}>
              <span>INVERSIÓN</span>
              <p>Cotización privada</p>
            </div>
            <div className={styles.actions}>
              <a
                className={styles.primary}
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Consultar por WhatsApp
              </a>
              <Link className={styles.secondary} href="/proyectos">
                Ver proyectos
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className={styles.visual}>
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 767px) 90vw, 32vw"
              preload
            />
          </div>
        </section>
        <section
          className={styles.information}
          aria-label="Detalle del servicio"
        >
          <div className={styles.description}>
            {service.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className={styles.features}>
            <h2>INCLUYE</h2>
            <ul>
              {service.features.map((feature) => (
                <li key={feature}>
                  <span>
                    <Check size={13} aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <nav className={styles.other} aria-label="Otros servicios">
          <h2>Otros servicios</h2>
          <div>
            {serviceDetails
              .filter((item) => item.slug !== service.slug)
              .map((item) => (
                <Link key={item.slug} href={`/servicios/${item.slug}`}>
                  {item.title}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              ))}
          </div>
        </nav>
      </main>
    </div>
  );
}
