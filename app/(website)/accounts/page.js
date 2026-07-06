'use client';

import useTracker from '@clicky/hooks/useTracker';
import Header from '@clicky/components/Header/Header';
import Footer from '@clicky/components/Footer/Footer';
import FloatingElements from '@clicky/components/Floating/FloatingElements';
import styles from './page.module.css';

export default function AccountsPage() {
  useTracker();

  return (
    <div className={styles.pageWrapper}>
      <Header />

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <div className={styles.container}>
            <h1>Savings Accounts</h1>
            <p>Choose an account that perfectly fits your financial goals.</p>
          </div>
        </div>

        <section className={styles.accountsSection}>
          <div className={styles.container}>
            
            <div className={styles.accountsGrid}>
              <div className={styles.accountCard}>
                <div className={styles.cardHeader}>
                  <h3>Basic Savings Bank Account</h3>
                  <div className={styles.badge}>Most Popular</div>
                </div>
                <div className={styles.cardBody}>
                  <p>A simple savings account with no minimum balance requirement.</p>
                  <ul className={styles.featuresList}>
                    <li>✓ Zero Minimum Balance</li>
                    <li>✓ Free RuPay Debit Card</li>
                    <li>✓ No Annual Maintenance Charge</li>
                  </ul>
                  <a href="#" onClick={(e) => { e.preventDefault(); alert("Initiating online account opening..."); }} className={styles.applyBtn}>Apply Online</a>
                </div>
              </div>

              <div className={styles.accountCard}>
                <div className={styles.cardHeader}>
                  <h3>IDBI Savings Account via Video KYC</h3>
                  <div className={styles.badge}>Video KYC</div>
                </div>
                <div className={styles.cardBody}>
                  <p>Open an account instantly from home using Video KYC.</p>
                  <ul className={styles.featuresList}>
                    <li>✓ 100% Paperless</li>
                    <li>✓ Instant Account Activation</li>
                    <li>✓ Personalized Debit Card</li>
                  </ul>
                  <a href="#" onClick={(e) => { e.preventDefault(); alert("Redirecting to GO Mobile+ for Video KYC..."); }} className={styles.applyBtn}>Open via GO Mobile+</a>
                </div>
              </div>

              <div className={styles.accountCard}>
                <div className={styles.cardHeader}>
                  <h3>Premium Savings</h3>
                  <div className={styles.badge}>High Yield</div>
                </div>
                <div className={styles.cardBody}>
                  <p>For high net-worth individuals requiring premium services.</p>
                  <ul className={styles.featuresList}>
                    <li>✓ Dedicated Relationship Manager</li>
                    <li>✓ Complimentary Lounge Access</li>
                    <li>✓ Free NEFT/RTGS Transactions</li>
                  </ul>
                  <a href="/info/contact-us" className={styles.applyBtn}>Contact Us</a>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
      <FloatingElements />
    </div>
  );
}
