'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './HeroBanner.module.css';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?auto=format&fit=crop&w=1600&q=80',
    alt: 'Bank Migration Announcement',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80',
    alt: 'Jan Dhan Yojana',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80',
    alt: 'IDBI Home Loans',
  },
];

const interestRateProducts = [
  { name: 'Home Loan', rate: '7.25%', suffix: 'p.a. onwards', effective: 'w.e.f. 01.04.2026' },
  { name: 'Car Loan', rate: '8.70%', suffix: 'p.a. onwards', effective: 'w.e.f. 01.04.2026' },
  { name: 'Education Loan', rate: '8.15%', suffix: 'p.a. onwards', effective: 'w.e.f. 01.04.2026' },
  { name: 'Personal Loan', rate: '11.15%', suffix: 'p.a. onwards', effective: 'w.e.f. 01.04.2026' },
  { name: 'Gold Loan', rate: '8.70%', suffix: 'p.a. onwards', effective: 'w.e.f. 01.04.2026' },
];

const quickLinks = [
  'Doorstep Banking Services',
  'Tools & Calculators',
  "FAQ's",
  'Interest Rates',
  'Unauthorized Digital Transaction Reporting',
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const product = interestRateProducts[selectedProduct];

  return (
    <section className={styles.hero} data-track-section="hero" data-track-category="hero">
      <div className={styles.heroRow}>
        {/* Main Carousel Area */}
        <div className={styles.carouselArea}>
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`${styles.slide} ${index === currentSlide ? styles.slideActive : ''}`}
            >
              <img 
                src={slide.image} 
                alt={slide.alt} 
                className={styles.slideBgImage} 
              />
              <div className={styles.slideOverlay}></div>
              
              {/* Slide 1: Important Information */}
              {index === 0 && (
                <div className={styles.slideInner}>
                  <div className={styles.sbiLogo}>
                    <img 
                      src="/assets/logos/idbi_logo.jpg" 
                      alt="IDBI Bank Logo" 
                      style={{ height: '52px', width: 'auto', objectFit: 'contain', display: 'block' }}
                    />
                  </div>
                  <div className={styles.slideContent}>
                    <div className={styles.importantBanner}>
                      <div className={styles.importantRed}>
                        <span>IMPORTANT</span>
                      </div>
                      <div className={styles.importantWhite}>
                        <span>INFORMATION</span>
                        <div className={styles.underlineGold}></div>
                      </div>
                    </div>
                    <div className={styles.slideText}>
                      <h3 className={styles.slideHeading}>
                        IDBI Bank announces migration<br/>
                        of IDBI Bank&apos;s Corporate Website to
                      </h3>
                      <div className={styles.urlBox}>
                        <span>https://www.idbi.bank.in</span>
                        <span className={styles.urlSearch}>🔍</span>
                      </div>
                    </div>
                    <div className={styles.bottomBanner}>
                      <p>Please bookmark and use the new URL to enjoy a secure banking experience</p>
                      <span className={styles.bellIcon}>🔔</span>
                    </div>
                  </div>
                  {/* Right side decorative graphics */}
                  <div className={styles.yonoButtons}>
                    <a href="/service/yono-features" className={styles.btnOutline}>
                      Discover Features
                    </a>
                    <a href="/service/yono-download" className={styles.btnFilled}>
                      Get the App
                    </a>
                  </div>
                </div>
              )}

              {/* Slide 2: Jan Dhan */}
              {index === 1 && (
                <div className={styles.slideInner}>
                  <div className={styles.slideContent} style={{paddingTop: '40px'}}>
                    <h2 className={styles.slideMainTitle}>Jan Dhan Yojana</h2>
                    <h3 className={styles.slideSubheading}>Banking for the unbanked - bank accounts of the poor</h3>
                    <ul className={styles.slideBullets}>
                      <li><strong>56+ crore Jan-Dhan bank accounts opened,</strong><br/>with <strong>56% accounts in the name of women</strong></li>
                      <li><strong>2 out of every 3 bank accounts</strong> are in<br/><strong>rural and semi-urban areas</strong></li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Slide 3: Home Loans */}
              {index === 2 && (
                <div className={styles.slideInner}>
                  <div className={styles.slideContent} style={{paddingTop: '40px'}}>
                    <h2 className={styles.slideMainTitle}>IDBI Home Loans</h2>
                    <h3 className={styles.slideSubheading}>Make your dream home a reality</h3>
                    <p className={styles.slideDesc}>Interest rates starting from <strong>7.25% p.a.</strong> onwards</p>
                    <div className={styles.slideCtas}>
                      <a href="/product/sbi-rewards" className={styles.slideCtaBtn}
                        data-track-section="hero" data-track-category="cta"
                        data-track-action="click_hero_cta" data-track-label="Apply Now - Home Loan">
                        {slide.ctaText}
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Carousel Dots */}
          <div className={styles.dotsBar}>
            {slides.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === currentSlide ? styles.dotActive : ''}`}
                onClick={() => setCurrentSlide(i)}
                data-track-section="hero" data-track-category="carousel"
                data-track-action="carousel_navigate" data-track-label={`Slide ${i+1}`}
                id={`carousel-dot-${i}`} aria-label={`Go to slide ${i+1}`}
              />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className={styles.sidebar}>
          {/* Interest Rates */}
          <div className={styles.ratesBox}>
            <div className={styles.ratesTitle}>Interest Rates</div>
            <div className={styles.ratesContent}>
              <select
                className={styles.ratesSelect}
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(Number(e.target.value))}
                data-track-section="hero" data-track-category="interest-rates"
                data-track-action="select_product" data-track-label="Product Selector"
                id="interest-rate-product-select"
              >
                {interestRateProducts.map((p, i) => (
                  <option key={i} value={i}>{p.name}</option>
                ))}
              </select>
              <div className={styles.rateDisplay}>
                <span className={styles.rateNum}>{product.rate}</span>
                <span className={styles.rateSuffix}>*{product.suffix}</span>
                <span className={styles.rateDate}>{product.effective}</span>
              </div>
              <p className={styles.rateTnc}>*T&C Apply.</p>
              <div className={styles.rateButtons}>
                <a href="#" className={styles.btnOutline}
                  data-track-section="hero" data-track-category="cta"
                  data-track-action="click_see_products" data-track-label={`See Products - ${product.name}`}
                  id="btn-see-products" onClick={(e) => e.preventDefault()}>
                  SEE PRODUCTS
                </a>
                <a href="#" className={styles.btnFilled}
                  data-track-section="hero" data-track-category="cta"
                  data-track-action="click_apply_now" data-track-label={`Apply Now - ${product.name}`}
                  id="btn-apply-now" onClick={(e) => e.preventDefault()}>
                  APPLY NOW
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.quickBox}>
            <div className={styles.quickTitle}>Quick Links</div>
            <div className={styles.quickList}>
              {quickLinks.map((link, i) => {
                const isFaq = link === "FAQ's";
                return (
                  <a 
                    key={i} 
                    href={isFaq ? "/faq" : "#"} 
                    className={styles.quickItem}
                    data-track-section="hero" data-track-category="quick-links"
                    data-track-action="click_quick_link" data-track-label={link}
                    id={`quick-link-${i}`} 
                    onClick={(e) => {
                      if (!isFaq) e.preventDefault();
                    }}
                  >
                    {link}
                  </a>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
