'use client';

import styles from './Content.module.css';

const announcements = [
  {
    id: 'ann-1',
    text: 'Empanelment of valuers in IDBI North East Zone.',
    isNew: true,
  },
  {
    id: 'ann-2',
    text: 'Trade Relief Measures',
    isNew: false,
  },
  {
    id: 'ann-3',
    text: 'CGSE Scheme',
    isNew: false,
  },
  {
    id: 'ann-4',
    text: 'Digital payment services are available on IDBI Net Banking & IDBI GO Mobile. Please use UPI, IMPS, NEFT, RTGS etc. for fast and secure transactions.',
    isNew: false,
  },
  {
    id: 'ann-5',
    text: 'CGTMSE GUARANTEE FEE',
    isNew: false,
  },
  {
    id: 'ann-6',
    text: 'MODIFICATION - CGTMSE GUARANTEE COVERAGE UPTO 10 CR',
    isNew: false,
  },
  {
    id: 'ann-7',
    text: 'Revised Interest Rates on Retail Term Deposits w.e.f. 15.01.2026',
    isNew: true,
  },
  {
    id: 'ann-8',
    text: 'Special Fixed Deposit Scheme - Suvidha FD for senior citizens',
    isNew: true,
  },
];

export default function Announcements() {
  return (
    <section
      className={styles.announcementsSection}
      data-track-section="announcements"
      data-track-category="content"
    >
      <h2 className={styles.sectionTitle}>
        <span className={styles.titleBar}></span>
        <span className={styles.announcementIcon}>📢</span>
        ANNOUNCEMENTS
      </h2>

      <div className={styles.announcementsList}>
        {announcements.map((ann) => (
          <a
            key={ann.id}
            href="#"
            className={styles.announcementItem}
            data-track-section="announcements"
            data-track-category="announcement"
            data-track-action="click_announcement"
            data-track-label={ann.text.substring(0, 60)}
            id={ann.id}
            onClick={(e) => e.preventDefault()}
          >
            <span className={styles.announcementDot}>✓</span>
            <span className={styles.announcementText}>
              {ann.text}
              {ann.isNew && <span className={styles.newBadge}>NEW</span>}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
