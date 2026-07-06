'use client';

import { useRef } from 'react';
import styles from './Content.module.css';

const services = [
  { id: 'block-debit', label: 'TO BLOCK DEBIT CARD', icon: '🔒' },
  { id: 'rbi-sachet', label: 'RBI SACHET', icon: '🏛️' },
  { id: 'donations', label: 'DONATIONS TO RELIGIOUS ENTITIES', icon: '🙏' },
  { id: 'sbi-startup', label: 'IDBI STARTUP', icon: '🚀' },
  { id: 'dicgc', label: 'DICGC', icon: '🛡️' },
  { id: 'base', label: 'BASE', icon: '📋' },
  { id: 'sgrtd', label: 'VASUNDHARA GREEN DEPOSIT', icon: '📊' },
  { id: 'unclaimed', label: 'UNCLAIMED ASSETS PORTAL', icon: '🔍' },
  { id: 'cyber-security', label: 'CYBER SECURITY SERVICES', icon: '🔐' },
  { id: 'online-loan', label: 'ONLINE LOAN STATUS', icon: '📑' },
  { id: 'doorstep', label: 'DOORSTEP BANKING (DSB) SERVICES', icon: '🏠' },
];

export default function OtherServices() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -amount : amount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      className={styles.servicesSection}
      data-track-section="other-services"
      data-track-category="content"
    >
      <div className={styles.container}>
        <div className={styles.servicesTitleRow}>
          <h2 className={styles.servicesTitle}>OTHER SERVICES</h2>
        </div>

        <div className={styles.servicesWrapper}>
          <div className={styles.servicesScroll} ref={scrollRef}>
            {services.map((service) => (
              <a
                key={service.id}
                href="#"
                className={styles.serviceCard}
                data-track-section="other-services"
                data-track-category="service-card"
                data-track-action="click_service"
                data-track-label={service.label}
                id={`service-${service.id}`}
                onClick={(e) => e.preventDefault()}
              >
                <div className={styles.serviceIcon}>{service.icon}</div>
                <span className={styles.serviceLabel}>{service.label}</span>
              </a>
            ))}
          </div>

          <div className={styles.servicesControls}>
            <button
              className={styles.autoPlayBtn}
              data-track-section="other-services"
              data-track-category="carousel"
              data-track-action="autoplay_toggle"
              data-track-label="Auto Play"
              id="services-autoplay"
            >
              ▶
            </button>
            <button
              className={styles.scrollBtn}
              onClick={() => scroll('left')}
              data-track-section="other-services"
              data-track-category="carousel"
              data-track-action="scroll_left"
              data-track-label="Scroll Left"
              id="services-scroll-left"
              aria-label="Scroll left"
            >
              ‹
            </button>
            <button
              className={styles.scrollBtn}
              onClick={() => scroll('right')}
              data-track-section="other-services"
              data-track-category="carousel"
              data-track-action="scroll_right"
              data-track-label="Scroll Right"
              id="services-scroll-right"
              aria-label="Scroll right"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
