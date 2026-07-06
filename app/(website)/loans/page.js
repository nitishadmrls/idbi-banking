'use client';

import { useState, useEffect } from 'react';
import useTracker from '@clicky/hooks/useTracker';
import Header from '@clicky/components/Header/Header';
import Footer from '@clicky/components/Footer/Footer';
import FloatingElements from '@clicky/components/Floating/FloatingElements';
import { useCopilot } from '@clicky/components/Copilot/CopilotContext';
import styles from './page.module.css';

export default function LoansPage() {
  useTracker();
  const { setCurrentScreen } = useCopilot();

  useEffect(() => {
    setCurrentScreen('loans');
  }, [setCurrentScreen]);

  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(5);
  const [isCalculated, setIsCalculated] = useState(false);
  const [emi, setEmi] = useState(0);

  const calculateEmi = (e) => {
    e.preventDefault();
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 12 / 100;
    const n = parseFloat(tenure) * 12;

    if (p && r && n) {
      const emiValue = p * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
      setEmi(Math.round(emiValue));
      setIsCalculated(true);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <Header />

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <div className={styles.container}>
            <h1>Loans</h1>
            <p>Fulfill your dreams with our low-interest, hassle-free loan products.</p>
          </div>
        </div>

        <section className={styles.contentSection}>
          <div className={styles.container}>
            <div className={styles.grid}>
              
              {/* EMI Calculator */}
              <div className={styles.calculatorCard}>
                <h2>EMI Calculator</h2>
                <form onSubmit={calculateEmi} className={styles.calcForm}>
                  <div className={styles.formGroup}>
                    <label>Loan Amount (₹)</label>
                    <input 
                      type="number" 
                      value={principal}
                      onChange={(e) => setPrincipal(e.target.value)}
                      min="10000"
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Interest Rate (% p.a.)</label>
                    <input 
                      type="number" 
                      step="0.1"
                      value={rate}
                      onChange={(e) => setRate(e.target.value)}
                      min="1"
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Tenure (Years)</label>
                    <input 
                      type="number" 
                      value={tenure}
                      onChange={(e) => setTenure(e.target.value)}
                      min="1"
                      max="30"
                      required
                    />
                  </div>
                  <button type="submit" className={styles.calcBtn}>Calculate EMI</button>
                </form>

                {isCalculated && (
                  <div className={styles.resultBox}>
                    <p>Your Monthly EMI is</p>
                    <h3>₹ {emi.toLocaleString('en-IN')}</h3>
                    <a href="#" onClick={(e) => { e.preventDefault(); alert("Initiating loan application process..."); }} className={styles.applyBtn}>Apply for Loan</a>
                  </div>
                )}
              </div>

              {/* Loan Products */}
              <div className={styles.productsList}>
                <div className={styles.productCard}>
                  <div className={styles.productIcon}>🏠</div>
                  <div className={styles.productInfo}>
                    <h3>Home Loan</h3>
                    <p>Interest rates starting at 8.40% p.a. Zero processing fee for women applicants.</p>
                    <a href="/product/home-loan" className={styles.linkBtn}>Know More &rarr;</a>
                  </div>
                </div>
                <div className={styles.productCard}>
                  <div className={styles.productIcon}>🚗</div>
                  <div className={styles.productInfo}>
                    <h3>Auto Loan</h3>
                    <p>On-road funding up to 100%. Instant approval for pre-approved customers.</p>
                    <a href="/product/personal-loan" className={styles.linkBtn}>Know More &rarr;</a>
                  </div>
                </div>
                <div className={styles.productCard}>
                  <div className={styles.productIcon}>💸</div>
                  <div className={styles.productInfo}>
                    <h3>Personal Loan</h3>
                    <p>Quick disbursal in 4 clicks. No collateral required.</p>
                    <a href="/product/car-loan" className={styles.linkBtn}>Know More &rarr;</a>
                  </div>
                </div>
              </div>

            </div>

            {/* KYC Verification Demo Section */}
            <div style={{ marginTop: '48px', padding: '32px', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <h2 id="kyc-section-header" style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>Instant KYC Verification</h2>
              <p style={{ marginBottom: '24px', color: 'var(--text-secondary)' }}>Complete your KYC instantly to get your loan disbursed in 5 minutes.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ border: '1px solid var(--border-color)', padding: '24px', borderRadius: '8px' }}>
                  <h3 style={{ marginBottom: '16px' }}>1. PAN Card Upload</h3>
                  
                  {/* Simulated Error State for Demo */}
                  <div id="pan-error-message" style={{ background: '#FEE2E2', color: '#991B1B', padding: '12px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' }}>
                    ⚠️ Verification Failed: The uploaded image is blurry or partially cropped.
                  </div>

                  <div id="pan-upload-box" style={{ border: '2px dashed var(--border-color)', padding: '32px', textAlign: 'center', borderRadius: '8px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>📄</div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Drag and drop your PAN card here</p>
                    <button id="pan-upload-btn" className={styles.applyBtn}>Upload Document</button>
                  </div>
                </div>

                <div style={{ border: '1px solid var(--border-color)', padding: '24px', borderRadius: '8px' }}>
                  <h3 style={{ marginBottom: '16px' }}>2. Aadhaar Card Upload</h3>
                  <div id="aadhaar-upload-box" style={{ border: '2px dashed var(--border-color)', padding: '32px', textAlign: 'center', borderRadius: '8px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>🆔</div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Drag and drop your Aadhaar card here</p>
                    <button className={styles.applyBtn}>Upload Document</button>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <button id="kyc-submit-btn" className={styles.calcBtn} style={{ padding: '12px 32px' }}>Submit KYC Application</button>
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
