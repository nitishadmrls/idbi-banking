'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import useTracker from '@clicky/hooks/useTracker';
import Header from '@clicky/components/Header/Header';
import Footer from '@clicky/components/Footer/Footer';
import styles from './page.module.css';

export default function LoginPage() {
  useTracker();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('personal');
  const [formData, setFormData] = useState({ username: '', password: '', captcha: '' });
  const [loginState, setLoginState] = useState('idle'); // idle | loading | error

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginState('loading');
    
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password
        })
      });

      if (res.ok) {
        // Successful login, navigate to dashboard
        router.push('/dashboard');
      } else {
        // Validation failed
        setLoginState('error');
      }
    } catch (err) {
      setLoginState('error');
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <Header />

      <main className={styles.main}>
        <div className={styles.loginContainer}>
          
          <div className={styles.loginCard}>
            <div className={styles.brandHeader}>
              <div className={styles.logoKeystone} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img 
                  src="/assets/logos/idbi_logo.jpg" 
                  alt="IDBI Bank Logo" 
                  style={{ height: '36px', width: 'auto', objectFit: 'contain', display: 'block' }}
                />
              </div>
              <h2>Welcome to IDBI Bank Net Banking</h2>
              <p>India's most trusted online banking portal</p>
            </div>

            <div className={styles.loginTabs}>
              <button 
                className={`${styles.tabBtn} ${activeTab === 'personal' ? styles.tabActive : ''}`}
                onClick={() => setActiveTab('personal')}
                data-track-section="login"
                data-track-category="tabs"
                data-track-action="switch_tab"
                data-track-label="Personal Banking"
              >
                Personal Banking
              </button>
              <button 
                className={`${styles.tabBtn} ${activeTab === 'corporate' ? styles.tabActive : ''}`}
                onClick={() => setActiveTab('corporate')}
                data-track-section="login"
                data-track-category="tabs"
                data-track-action="switch_tab"
                data-track-label="Corporate Banking"
              >
                Corporate Banking
              </button>
            </div>

            <form className={styles.loginForm} onSubmit={handleLogin}>
              {loginState === 'error' && (
                <div className={styles.errorBanner}>
                  Invalid username or password. Please try again.
                </div>
              )}

              <div className={styles.formGroup}>
                <label>Username</label>
                <input 
                  type="text" 
                  required
                  value={formData.username}
                  onChange={e => setFormData({...formData, username: e.target.value})}
                  data-track-section="login"
                  data-track-category="input"
                  data-track-action="type_username"
                  data-track-label={activeTab}
                  placeholder="Enter your username"
                />
              </div>

              <div className={styles.formGroup}>
                <label>Password</label>
                <input 
                  type="password" 
                  required
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  data-track-section="login"
                  data-track-category="input"
                  data-track-action="type_password"
                  data-track-label={activeTab}
                  placeholder="Enter your password"
                />
              </div>

              <div className={styles.formGroup}>
                <label>Captcha</label>
                <div className={styles.captchaRow}>
                  <div className={styles.captchaImage}>X9bQ2P</div>
                  <input 
                    type="text" 
                    required
                    value={formData.captcha}
                    onChange={e => setFormData({...formData, captcha: e.target.value})}
                    placeholder="Enter text shown"
                  />
                  <button type="button" className={styles.reloadCaptcha}>↻</button>
                </div>
              </div>

              <button 
                type="submit" 
                className={styles.loginSubmit}
                disabled={loginState === 'loading'}
                data-track-section="login"
                data-track-category="button"
                data-track-action="submit_login"
                data-track-label={activeTab}
              >
                {loginState === 'loading' ? 'Authenticating...' : 'Login'}
              </button>

              <div className={styles.loginLinks}>
                <a 
                  href="/service/forgot-password" 
                  data-track-section="login" 
                  data-track-action="click_forgot_password"
                >
                  Forgot Password?
                </a>
                <span className={styles.divider}>|</span>
                <a 
                  href="/service/register"
                  data-track-section="login" 
                  data-track-action="click_new_user"
                >
                  New User Registration
                </a>
              </div>
            </form>

            <div className={styles.securityWarning}>
              <strong>🔒 Security Advisory:</strong> IDBI Bank never asks for your Card/PIN/OTP/CVV details over phone, SMS or email. Please do not share these with anyone.
            </div>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
}
