'use client';

import { useState, use } from 'react';
import useTracker from '@clicky/hooks/useTracker';
import Header from '@clicky/components/Header/Header';
import Footer from '@clicky/components/Footer/Footer';
import FloatingElements from '@clicky/components/Floating/FloatingElements';
import { getPageData } from '@clicky/data/contentRegistry';
import styles from '../../product/[slug]/page.module.css';

export default function ServicePage({ params }) {
  useTracker();
  const resolvedParams = use(params);
  const data = getPageData(resolvedParams.slug, 'service');
  const [isProcessing, setIsProcessing] = useState(false);

  return (
    <div className={styles.pageWrapper}>
      <Header />

      <main className={styles.main}>
        <div className={styles.hero} style={{ backgroundImage: `linear-gradient(rgba(0, 131, 108, 0.9), rgba(0, 131, 108, 0.9)), url(${data.heroImage})` }}>
          <div className={styles.container}>
            <div className={styles.breadcrumbs}>Home &gt; Services &gt; {data.title}</div>
            <h1>{data.title}</h1>
            <p>{data.subtitle}</p>
          </div>
        </div>

        <section className={styles.contentSection}>
          <div className={styles.container}>
            <div className={styles.grid}>
              <div className={styles.mainContent}>
                <h2>Service Description</h2>
                <p className={styles.desc}>{data.content}</p>
                
                <h2 className={styles.mt40}>Why use this service?</h2>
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

                <div className={styles.mt40} style={{ padding: '30px', background: 'white', borderRadius: '8px', border: '1px solid #ddd', textAlign: 'center' }}>
                  <h3>Ready to proceed with {data.title}?</h3>
                  <p style={{ marginBottom: '20px', color: '#666' }}>Click below to initiate the secure service request.</p>
                  <button 
                    className={styles.ctaBtn} 
                    onClick={() => {
                      setIsProcessing(true);
                      setTimeout(() => {
                        setIsProcessing(false);
                        alert(`Service request for ${data.title} has been initiated successfully.`);
                      }, 1500);
                    }}
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : data.cta}
                  </button>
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
