'use client';

import { useState } from 'react';
import useTracker from '@clicky/hooks/useTracker';
import Header from '@clicky/components/Header/Header';
import Footer from '@clicky/components/Footer/Footer';
import FloatingElements from '@clicky/components/Floating/FloatingElements';
import ApplicationModal from '@clicky/components/Modal/ApplicationModal';
import { cardProducts } from '@clicky/data/mockData';
import styles from './page.module.css';

export default function CardsPage() {
  useTracker();
  const [activeFilter, setActiveFilter] = useState('All');
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedCardName, setSelectedCardName] = useState('');

  const filteredCards = activeFilter === 'All' 
    ? cardProducts 
    : cardProducts.filter(card => card.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div className={styles.pageWrapper}>
      <Header />

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <div className={styles.container}>
            <h1>Credit Cards</h1>
            <p>Explore a wide range of credit cards designed for your lifestyle and needs.</p>
          </div>
        </div>

        <section className={styles.discoverySection} data-track-section="cards-page" data-track-category="discovery">
          <div className={styles.container}>
            
            <div className={styles.filterBar}>
              <span className={styles.filterLabel}>Filter by:</span>
              {['All', 'Shopping', 'Rewards', 'Premium', 'Travel & Fuel'].map((cat) => (
                <button 
                  key={cat} 
                  className={`${styles.filterBtn} ${cat === activeFilter ? styles.filterActive : ''}`}
                  onClick={() => setActiveFilter(cat)}
                  data-track-action="filter_cards"
                  data-track-label={`Category - ${cat}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className={styles.cardsGrid}>
              {filteredCards.map((card) => (
                <div 
                  key={card.id} 
                  className={styles.cardItem}
                  data-track-section="cards-page"
                  data-track-category="product-card"
                  data-track-action="view_card_details"
                  data-track-label={card.name}
                >
                  <div className={styles.cardImageWrap}>
                    <img src={card.image} alt={card.name} className={styles.cardImg} />
                    <span className={styles.cardTypeBadge}>{card.category}</span>
                  </div>
                  <div className={styles.cardContent}>
                    <h2>{card.name}</h2>
                    <ul className={styles.benefitsList}>
                      {card.perks.map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                    <div className={styles.cardFooter}>
                      <div className={styles.feeInfo}>
                        <span>Annual Fee</span>
                        <strong>{card.fee}</strong>
                      </div>
                      <div className={styles.cardActions}>
                        <a 
                          href="#" 
                          className={styles.btnOutline}
                          data-track-action="compare_card"
                          data-track-label={card.name}
                        >
                          Compare
                        </a>
                        <a 
                          href="#" 
                          className={styles.btnPrimary}
                          data-track-action="apply_card"
                          data-track-label={card.name}
                          onClick={e => {
                            e.preventDefault();
                            setSelectedCardName(card.name);
                            setApplyModalOpen(true);
                          }}
                        >
                          Apply Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      </main>

      <Footer />
      <FloatingElements />

      <ApplicationModal 
        isOpen={applyModalOpen} 
        onClose={() => setApplyModalOpen(false)} 
        productName={selectedCardName} 
      />
    </div>
  );
}
