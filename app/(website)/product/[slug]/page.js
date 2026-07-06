'use client';

import useTracker from '@clicky/hooks/useTracker';
import Header from '@clicky/components/Header/Header';
import Footer from '@clicky/components/Footer/Footer';
import { use } from 'react';
import FloatingElements from '@clicky/components/Floating/FloatingElements';
import { getPageData } from '@clicky/data/contentRegistry';
import styles from './page.module.css';

export default function ProductPage({ params }) {
  useTracker();
  const resolvedParams = use(params);
  const data = getPageData(resolvedParams.slug, 'product');

  return (
    <div className={styles.pageWrapper}>
      <Header />

      <main className={styles.main}>
        {/* Dynamic Hero */}
        <div className={styles.hero} style={{ backgroundImage: `linear-gradient(rgba(0, 131, 108, 0.85), rgba(0, 131, 108, 0.85)), url(${data.heroImage})` }}>
          <div className={styles.container}>
            <div className={styles.breadcrumbs}>Home &gt; Products &gt; {data.title}</div>
            <h1>{data.title}</h1>
            <p>{data.subtitle}</p>
            <button className={styles.ctaBtn}>{data.cta}</button>
          </div>
        </div>

        {/* Content Section */}
        <section className={styles.contentSection}>
          <div className={styles.container}>
            <div className={styles.grid}>
              <div className={styles.mainContent}>
                <h2>Overview</h2>
                <p className={styles.desc}>{data.content}</p>
                
                <h2 className={styles.mt40}>Key Features</h2>
                <div className={styles.featuresList}>
                  {data.features.map((feat, i) => (
                    <div key={i} className={styles.featureItem}>
                      <div className={styles.featureIcon}>{feat.icon}</div>
                      <div>
                        <h3>{feat.title}</h3>
                        <p>{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <h2 className={styles.mt40}>Frequently Asked Questions</h2>
                <div className={styles.faqList}>
                  {data.faqs.map((faq, i) => (
                    <details key={i} className={styles.faqItem}>
                      <summary>{faq.q}</summary>
                      <p>{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
              
              <aside className={styles.sidebar}>
                <div className={styles.contactCard}>
                  <h3>Need Help?</h3>
                  <p>Our experts are available 24/7 to assist you.</p>
                  <a href="tel:18002001947" className={styles.callBtn}>📞 1800 200 1947</a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingElements />
    </div>
  );
}
