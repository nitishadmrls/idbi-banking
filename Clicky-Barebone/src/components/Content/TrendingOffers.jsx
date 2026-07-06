'use client';

import { useState, useEffect } from 'react';
import styles from './Content.module.css';

const offers = [
  {
    id: 'debit-reward',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80',
    alt: 'Let every purchase reward you',
    link: '#'
  },
  {
    id: 'cashback-offer',
    image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=600&q=80',
    alt: 'IDBI Euphoria World Credit Card',
    link: '#'
  },
  {
    id: 'yono-offer',
    image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff0f?auto=format&fit=crop&w=600&q=80',
    alt: 'GO Mobile+ Offer',
    link: '#'
  }
];

export default function TrendingOffers() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % offers.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className={styles.section}
      data-track-section="trending-offers"
      data-track-category="content"
    >
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleBar}></span>
          TRENDING OFFERS @ IDBI BANK
        </h2>

        <div className={styles.offersCarousel}>
          <div className={styles.offersTrack} style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {offers.map((offer) => (
              <div key={offer.id} className={styles.offerSlide}>
                <a
                  href={offer.link}
                  data-track-section="trending-offers"
                  data-track-category="offer-image"
                  data-track-action="click_offer_image"
                  data-track-label={offer.alt}
                  onClick={(e) => e.preventDefault()}
                >
                  <img src={offer.image} alt={offer.alt} className={styles.offerImage} />
                </a>
              </div>
            ))}
          </div>
          
          <div className={styles.offersDots}>
            {offers.map((_, i) => (
              <button
                key={i}
                className={`${styles.offerDot} ${i === currentSlide ? styles.offerDotActive : ''}`}
                onClick={() => setCurrentSlide(i)}
                data-track-section="trending-offers"
                data-track-category="carousel"
                data-track-action="navigate_offers"
                data-track-label={`Slide ${i+1}`}
                aria-label={`Go to offer slide ${i+1}`}
              />
            ))}
          </div>
        </div>

        <div className={styles.viewAllRow}>
          <a
            href="#"
            className={styles.viewAllLink}
            data-track-section="trending-offers"
            data-track-category="link"
            data-track-action="click_view_all_offers"
            data-track-label="View All Card Offers"
            id="view-all-card-offers"
            onClick={(e) => e.preventDefault()}
          >
            View All Card Offers →
          </a>
        </div>
      </div>
    </section>
  );
}
