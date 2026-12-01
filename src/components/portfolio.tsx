'use client';

import { useRef } from 'react';
import LandingHero from './landing-hero';
import MobileScrollCue from './mobile-scroll-cue';
import ProjectGallery from './project-gallery';
import BrandSection from './brand-section';
import ServiceSection from './service-section';
import DemoReviews from './demo-reviews';
import AboutTobias from './about-tobias';
import WhatsAppButton from './whatsapp-button';
import FinalContact from './final-contact';
import SiteFooter from './site-footer';
import useScrollReveals from './use-scroll-reveals';
import WelcomeIntro from './welcome-intro';

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  useScrollReveals(root);
  const contactLink = (className: string, label: string) => (
    <WhatsAppButton className={className} label={label} />
  );

  return (
    <>
      <WelcomeIntro contentRef={root} />
      <div ref={root} id="inicio">
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <main id="contenido">
          <LandingHero />

          <MobileScrollCue />

          <ProjectGallery />

          <BrandSection />

          <ServiceSection />

          <DemoReviews />

          <AboutTobias />

          <FinalContact contactLink={contactLink} />
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
