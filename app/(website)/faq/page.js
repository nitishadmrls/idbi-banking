'use client';

import { useState } from 'react';
import useTracker from '@clicky/hooks/useTracker';
import Header from '@clicky/components/Header/Header';
import Footer from '@clicky/components/Footer/Footer';
import FloatingElements from '@clicky/components/Floating/FloatingElements';
import { faqData } from '@clicky/data/mockData';
import styles from './page.module.css';

export default function FaqPage() {
  useTracker();
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const filteredFaqs = faqData.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (faq.category && faq.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className={styles.pageWrapper}>
      <Header />

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <div className={styles.container}>
            <h1>Help & Support</h1>
            <p>Find answers to frequently asked questions or search for specific help topics.</p>
            
            <div className={styles.searchContainer}>
              <input 
                type="text" 
                placeholder="Search for 'Net Banking', 'Home Loan'..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
                data-track-section="faq-page"
                data-track-category="search"
                data-track-action="type_faq_query"
                data-track-label={searchQuery}
              />
              <span className={styles.searchIcon}>🔍</span>
            </div>
          </div>
        </div>

        <section className={styles.faqSection} data-track-section="faq-page" data-track-category="content">
          <div className={styles.container}>
            
            {filteredFaqs.length === 0 ? (
              <div className={styles.noResults}>
                <h3>No results found for "{searchQuery}"</h3>
                <p>Try using different keywords or browse the categories.</p>
              </div>
            ) : (
              <div className={styles.faqList}>
                {filteredFaqs.map((faq, index) => (
                  <div 
                    key={faq.id} 
                    className={`${styles.faqItem} ${openIndex === index ? styles.faqItemOpen : ''}`}
                  >
                    <button 
                      className={styles.faqQuestion}
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      data-track-section="faq-page"
                      data-track-category="accordion"
                      data-track-action={openIndex === index ? "collapse_faq" : "expand_faq"}
                      data-track-label={faq.question}
                    >
                      {faq.category && <span className={styles.faqCategory}>{faq.category}</span>}
                      <span className={styles.faqText}>{faq.question}</span>
                      <span className={styles.faqIcon}>{openIndex === index ? '−' : '+'}</span>
                    </button>
                    <div className={styles.faqAnswer}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </section>
      </main>

      <Footer />
      <FloatingElements />
    </div>
  );
}
