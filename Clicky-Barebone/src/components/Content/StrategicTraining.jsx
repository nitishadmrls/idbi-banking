'use client';

import styles from './Content.module.css';

export default function StrategicTraining() {
  return (
    <section
      className={styles.trainingSection}
      data-track-section="strategic-training"
      data-track-category="content"
    >
      <h2 className={styles.sectionTitle}>
        <span className={styles.titleBar}></span>
        STRATEGIC TRAINING UNIT
      </h2>

      <div className={styles.trainingCard}>
        <div className={styles.trainingCardInner}>
          <div className={styles.trainingLogo}>
            <div className={styles.trainingLogoCircle}>⬟</div>
            <span className={styles.trainingLogoText}>IDBI Bank</span>
          </div>
          <h3 className={styles.trainingTitle}>EXECUTIVE EDUCATION</h3>
          <p className={styles.trainingSubtitle}>ONLINE COURSES</p>
          <div className={styles.trainingBadge}>
            Organisations & Individual
          </div>
        </div>
      </div>

      <div className={styles.viewAllRow}>
        <a
          href="#"
          className={styles.viewAllLink}
          data-track-section="strategic-training"
          data-track-category="link"
          data-track-action="click_view_training"
          data-track-label="Show All Training Programs"
          id="show-all-training"
          onClick={(e) => e.preventDefault()}
        >
          Show All Training Programs →
        </a>
      </div>
    </section>
  );
}
