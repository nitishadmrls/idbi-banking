'use client';

import Link from 'next/link';
import styles from './Footer.module.css';

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

const upperLinks = [
  'About Us', 'Subsidiaries', 'Corporate Governance', 'Investor Relations',
  'IDBI In the News', 'Contact Us', 'Careers', 'Site Map', 'Disclaimer', 'Feedback',
];

const footerColumns = [
  {
    title: 'Home',
    color: '#e8a317',
    links: [
      'Forex Card Rates', 'Interest Rates', 'Download Forms',
      'Corporate Social Responsibility', 'Sustainability and Business Responsibility Policy',
      'Bank Calendar', 'RTI 2005', 'Grahak Setu', 'Equal Opportunity Policy for PWD',
      'Do you want to register a Complaint', 'SEBI ODR Portal for Investors',
    ],
  },
  {
    title: 'NRI',
    color: '#e8a317',
    links: ['Accounts', 'Investments', 'Loans', 'Remittances', 'Information', 'Privacy Notice and Consent Forms'],
  },
  {
    title: 'Personal',
    color: '#e8a317',
    links: [
      'Savings Account', 'Loans', 'Investments & Deposits', 'Cards',
      'Digital', 'Information & Services', 'Service Charges', 'Update KYC',
    ],
  },
  {
    title: 'International Banking',
    color: '#e8a317',
    links: ['Banking', 'Credit Finance', 'Services'],
  },
  {
    title: 'Business',
    color: '#e8a317',
    links: ['CAG & MCG', 'Current Account', 'SME - Deposits', 'SME - Loans', 'Information'],
  },
  {
    title: 'Wealth Management',
    color: '#e8a317',
    links: ['IDBI Preferred Banking', 'Products'],
  },
];

const socialLinks = [
  { id: 'pinterest', icon: '📌', label: 'Pinterest', url: '#' },
  { id: 'linkedin', icon: '💼', label: 'LinkedIn', url: '#' },
  { id: 'facebook', icon: '📘', label: 'Facebook', url: '#' },
  { id: 'youtube', icon: '▶️', label: 'YouTube', url: '#' },
  { id: 'twitter', icon: '𝕏', label: 'X (Twitter)', url: '#' },
  { id: 'instagram', icon: '📷', label: 'Instagram', url: '#' },
  { id: 'quora', icon: 'Q', label: 'Quora', url: '#' },
];

export default function Footer() {
  return (
    <footer className={styles.footer} data-track-section="footer" data-track-category="footer-nav">
      {/* Upper Links */}
      <div className={styles.upperBar}>
        <div className={styles.upperInner}>
          {upperLinks.map((link, i) => {
            const slug = slugify(link);
            return (
            <Link
              key={i}
              href={`/info/${slug}`}
              className={styles.upperLink}
              data-track-section="footer"
              data-track-category="footer-nav"
              data-track-action="click_footer_utility"
              data-track-label={link}
              id={`footer-util-${slug}`}
            >
              {link}
            </Link>
          )})}
        </div>
      </div>

      {/* Link Grid */}
      <div className={styles.linkGrid}>
        <div className={styles.linkGridInner}>
          {footerColumns.map((col, i) => (
            <div key={i} className={styles.linkColumn}>
              <h3
                className={styles.columnTitle}
                style={{ color: col.color }}
              >
                {col.title}
              </h3>
              <ul className={styles.columnLinks}>
                {col.links.map((link, j) => {
                  const slug = slugify(link);
                  const displayLabel = link === 'Grahak Setu' ? 'Customer Assistance' : link;
                  return (
                  <li key={j}>
                    <Link
                      href={`/info/${slug}`}
                      className={styles.columnLink}
                      data-track-section="footer"
                      data-track-category="footer-nav"
                      data-track-action="click_footer_link"
                      data-track-label={`${col.title} > ${link}`}
                      id={`footer-${col.title.replace(/\s+/g, '-').toLowerCase()}-${j}`}
                    >
                      {displayLabel}
                    </Link>
                  </li>
                )})}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Security Disclaimer */}
      <div className={styles.disclaimer}>
        <div className={styles.disclaimerInner}>
          <p className={styles.disclaimerText}>
            <strong>IMPORTANT:</strong> IDBI Bank never asks for your user id / password / pin no. through phone call / SMSes / e-mails. Any such phone call / SMSes / e-mails asking you to reveal credential or One Time Password through SMS could be an attempt to withdraw money from your account. IDBI Bank wants you to be secure. If you come across any such instances please inform us through e-mail to the following address:{' '}
            <a
              href="mailto:customercare@idbi.co.in"
              className={styles.disclaimerEmail}
              data-track-section="footer"
              data-track-category="contact"
              data-track-action="click_security_email"
              data-track-label="customercare@idbi.co.in"
              id="security-email"
            >
              customercare@idbi.co.in
            </a>
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomInner}>
          <p className={styles.copyright}>
            © 2021 IDBI Bank Ltd. All rights reserved.
          </p>
          <div className={styles.socialLinks}>
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                className={styles.socialLink}
                title={social.label}
                data-track-section="footer"
                data-track-category="social"
                data-track-action="click_social_link"
                data-track-label={social.label}
                id={`social-${social.id}`}
                onClick={(e) => e.preventDefault()}
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
          <p className={styles.viewInfo}>
            Site best viewed at 1420 x 768 resolution in Edge, Mozilla 40+, Google Chrome 45+
          </p>
        </div>
      </div>
    </footer>
  );
}
