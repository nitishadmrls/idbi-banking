'use client';

import useTracker from '@/hooks/useTracker';
import Header from '@/components/Header/Header';
import HeroBanner from '@/components/Hero/HeroBanner';
import TrendingOffers from '@/components/Content/TrendingOffers';
import StrategicTraining from '@/components/Content/StrategicTraining';
import Announcements from '@/components/Content/Announcements';
import OtherServices from '@/components/Content/OtherServices';
import Footer from '@/components/Footer/Footer';
import FloatingElements from '@/components/Floating/FloatingElements';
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
