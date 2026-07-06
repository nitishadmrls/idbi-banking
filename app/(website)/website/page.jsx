'use client';

import useTracker from '@clicky/hooks/useTracker';
import Header from '@clicky/components/Header/Header';
import HeroBanner from '@clicky/components/Hero/HeroBanner';
import TrendingOffers from '@clicky/components/Content/TrendingOffers';
import StrategicTraining from '@clicky/components/Content/StrategicTraining';
import Announcements from '@clicky/components/Content/Announcements';
import OtherServices from '@clicky/components/Content/OtherServices';
import Footer from '@clicky/components/Footer/Footer';
import FloatingElements from '@clicky/components/Floating/FloatingElements';
import styles from './page.module.css';

export default function Home() {
  useTracker();

  return (
    <div className={styles.pageWrapper}>
      <Header />

      <main className={styles.main}>
        <HeroBanner />

        {/* Middle Content: 3-column layout */}
        <section className={styles.contentSection}>
          <div className={styles.contentGrid}>
            <div className={styles.contentCol}>
              <TrendingOffers />
            </div>
            <div className={styles.contentCol}>
              <StrategicTraining />
            </div>
            <div className={styles.contentCol}>
              <Announcements />
            </div>
          </div>
        </section>

        <OtherServices />
      </main>

      <Footer />
      <FloatingElements />
    </div>
  );
}
