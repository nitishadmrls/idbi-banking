'use client';

import { useState } from 'react';
import useTracker from '@clicky/hooks/useTracker';
import styles from './page.module.css';

export default function DashboardPage() {
  useTracker();
  const [balances, setBalances] = useState({});
  const [activeView, setActiveView] = useState('summary'); // summary | profile | analyzer
  
  // Profile Form State
  const [profileData, setProfileData] = useState({ email: 'testuser@example.com', mobile: '9876543210' });
  const [isSaving, setIsSaving] = useState(false);

  const toggleBalance = (accId, mockValue) => {
    setBalances(prev => ({
      ...prev,
      [accId]: prev[accId] ? null : mockValue
    }));
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Top Header */}
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <div className={styles.topLinks}>
            <a href="/info/whats-new">What's New</a> | <a href="/info/about-us">About Us</a>
          </div>
        </div>
        <div className={styles.headerMain}>
          <div className={styles.logoArea}>
            <img 
              src="/assets/logos/idbi_logo.jpg" 
              alt="IDBI Bank Logo" 
              style={{ height: '44px', width: 'auto', objectFit: 'contain', display: 'block' }}
            />
          </div>
          
          <div className={styles.promoButtons}>
            <a href="/service/yono-sbi" className={`${styles.promoBtn} ${styles.promoYono}`}>GO Mobile+ <small>by IDBI Bank</small></a>
            <a href="/product/home-loan" className={`${styles.promoBtn} ${styles.promoHome}`}>🏠 IDBI Home Loan</a>
            <a href="/product/sbi-wealth" className={`${styles.promoBtn} ${styles.promoWealth}`}>IDBI Preferred Banking</a>
            <a href="/info/sbi-world" className={`${styles.promoBtn} ${styles.promoWorld}`}><i>my</i> IDBI World</a>
            <a href="/info/interest-rates" className={`${styles.promoBtn} ${styles.promoInterest}`}>📈 Interest Rates</a>
          </div>
        </div>

        {/* Cyan Navbar */}
        <nav className={styles.primaryNav}>
          <a href="#" className={`${styles.navItem} ${styles.activeNav}`}>
            <span className={styles.navIcon}>👤</span>
            My Accounts & Profile
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>↔️</span>
            Payments / Transfers
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>💳</span>
            Bill Payments
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>💰</span>
            Fixed Deposit
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>📄</span>
            e-Tax
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>🖱️</span>
            e-Services
          </a>
        </nav>
      </header>

      <div className={styles.warningBanner}>
        <marquee>
          <strong>Security Warning:</strong> Report unauthorized electronic transaction on <strong>1-800-425-3800</strong> immediately. Longer the time taken to notify, higher would be the risk of loss to you.
        </marquee>
      </div>

      <div className={styles.breadcrumbBar}>
        You are here: / <strong>My Accounts & Profile</strong> / Account Summary
      </div>

      <div className={styles.mainContainer}>
        {/* Left Sidebar */}
        <aside className={styles.sidebar}>
          <ul className={styles.sideMenu}>
            <li className={activeView === 'summary' ? styles.activeMenu : ''}>
              <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('summary'); }}>Account Summary</a>
            </li>
            <li className={activeView === 'statement' ? styles.activeMenu : ''}>
              <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('statement'); }}>Account Statement</a>
            </li>
            <li className={activeView === 'pending-statement' ? styles.activeMenu : ''}>
              <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('pending-statement'); }}>Pending Statement</a>
            </li>
            <li className={activeView === 'analyzer' ? styles.activeMenu : ''}>
              <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('analyzer'); }}>Spend Analyzer</a>
            </li>
            <li className={activeView === 'profile' ? styles.activeMenu : ''}>
              <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('profile'); }}>Profile</a>
            </li>
            <li className={activeView === 'e-statement' ? styles.activeMenu : ''}>
              <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('e-statement'); }}>e-Statement</a>
            </li>
            <li className={activeView === 'segment' ? styles.activeMenu : ''}>
              <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('segment'); }}>Select your Segment</a>
            </li>
            <li className={activeView === 'cibil' ? styles.activeMenu : ''}>
              <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('cibil'); }}>Know your CIBIL Score</a>
            </li>
            <li><a href="#">More&gt;&gt;</a></li>
          </ul>
          
          <div className={styles.sideMenuHeader}>IDBI Delight Points</div>
          <ul className={styles.sideMenu}>
            <li>
              <a href="#" className={styles.dropdownToggle}>
                Profile <span className={styles.caret}>▼</span>
              </a>
            </li>
            <li><a href="#">e-Statement</a></li>
            <li><a href="#">Select your Segment</a></li>
            <li><a href="#">Know your CIBIL Score</a></li>
          </ul>
        </aside>

        {/* Main Content Area */}
        <main className={styles.contentArea}>
          
          {activeView === 'summary' && (
            <>
              {/* Transaction Accounts */}
              <div className={styles.sectionBlock}>
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionIcon}>🔄</span>
                  Transaction Accounts
                </div>
                <table className={styles.dataTable}>
                  <thead>
                    <tr>
                      <th>Account No. / Nick Name</th>
                      <th>Branch</th>
                      <th className={styles.rightAlign}>Available Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        00000041234567890<br/>
                        <span className={styles.mutedText}>Salary A/c</span>
                      </td>
                      <td>MG ROAD BENGALURU (04321)</td>
                      <td className={styles.rightAlign}>
                        {balances['tx1'] ? (
                          <strong className={styles.balanceValue}>₹ {balances['tx1']}</strong>
                        ) : (
                          <button 
                            className={styles.linkBtn} 
                            onClick={() => toggleBalance('tx1', '1,45,230.50')}
                            data-track-section="legacy-dashboard"
                            data-track-action="check_balance"
                            data-track-label="Transaction Account"
                          >
                            Click here for balance
                          </button>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className={styles.tableFooterLinks}>
                  <a href="/info/nomination">View Nomination and PAN Details</a>
                </div>
              </div>

              {/* Deposit Accounts */}
              <div className={styles.sectionBlock}>
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionIcon}>🏦</span>
                  Deposit Accounts
                </div>
                <table className={styles.dataTable}>
                  <thead>
                    <tr>
                      <th>Account No. / Nick Name</th>
                      <th>Branch</th>
                      <th className={styles.rightAlign}>Principal / Available Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        00000059876543210<br/>
                        <span className={styles.mutedText}>Tax Saver FD</span>
                      </td>
                      <td>MG ROAD BENGALURU (04321)</td>
                      <td className={styles.rightAlign}>
                        {balances['dep1'] ? (
                          <strong className={styles.balanceValue}>₹ {balances['dep1']}</strong>
                        ) : (
                          <button 
                            className={styles.linkBtn} 
                            onClick={() => toggleBalance('dep1', '5,00,000.00')}
                            data-track-section="legacy-dashboard"
                            data-track-action="check_balance"
                            data-track-label="Deposit Account"
                          >
                            Click here for balance
                          </button>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className={styles.tableFooterLinks}>
                  <a href="/info/nomination">View Nomination Details</a>
                </div>
              </div>
            </>
          )}

          {activeView === 'profile' && (
            <div className={styles.sectionBlock}>
              <div className={styles.sectionHeader}>
                <span className={styles.sectionIcon}>👤</span>
                My Profile
              </div>
              <div className={styles.formContainer}>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  setIsSaving(true);
                  setTimeout(() => {
                    setIsSaving(false);
                    alert('Profile updated successfully!');
                  }, 1500);
                }}>
                  <div className={styles.formGroup}>
                    <label>Email ID</label>
                    <input 
                      type="email" 
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      required
                      className={styles.inputField}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Mobile Number</label>
                    <input 
                      type="tel" 
                      pattern="[0-9]{10}"
                      value={profileData.mobile}
                      onChange={(e) => setProfileData({...profileData, mobile: e.target.value})}
                      required
                      className={styles.inputField}
                      title="Please enter a 10-digit mobile number"
                    />
                  </div>
                  <button type="submit" className={styles.saveBtn} disabled={isSaving}>
                    {isSaving ? 'Saving...' : 'Update Profile'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeView === 'analyzer' && (
            <div className={styles.sectionBlock}>
              <div className={styles.sectionHeader}>
                <span className={styles.sectionIcon}>📊</span>
                Spend Analyzer (Last 3 Months)
              </div>
              <div className={styles.chartContainer}>
                {/* CSS Mock Chart */}
                <div className={styles.cssChart}>
                  <div className={styles.barWrap}>
                    <div className={styles.bar} style={{ height: '60%', background: '#ff6b6b' }} title="Dining: ₹15,000"></div>
                    <span>Dining</span>
                  </div>
                  <div className={styles.barWrap}>
                    <div className={styles.bar} style={{ height: '80%', background: '#4ecdc4' }} title="Shopping: ₹20,000"></div>
                    <span>Shopping</span>
                  </div>
                  <div className={styles.barWrap}>
                    <div className={styles.bar} style={{ height: '40%', background: '#45b7d1' }} title="Travel: ₹10,000"></div>
                    <span>Travel</span>
                  </div>
                  <div className={styles.barWrap}>
                    <div className={styles.bar} style={{ height: '100%', background: '#96ceb4' }} title="Bills: ₹25,000"></div>
                    <span>Bills</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {(activeView === 'statement' || activeView === 'pending-statement' || activeView === 'e-statement') && (
            <div className={styles.sectionBlock}>
              <div className={styles.sectionHeader}>
                <span className={styles.sectionIcon}>📄</span>
                {activeView === 'statement' ? 'Account Statement' : activeView === 'pending-statement' ? 'Pending Statement' : 'e-Statement Download'}
              </div>
              <div className={styles.formContainer}>
                <p>Select your account and date range to view your transactions.</p>
                <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                  <select className={styles.inputField}>
                    <option>00000041234567890 (Salary A/c)</option>
                    <option>00000059876543210 (Tax Saver FD)</option>
                  </select>
                  <button className={styles.saveBtn} onClick={() => alert('Statement generated successfully.')}>Generate</button>
                </div>
                <div style={{ marginTop: '30px', background: '#f9f9f9', padding: '20px', border: '1px solid #ddd' }}>
                  <strong>Recent Transactions (Mock Data)</strong>
                  <ul style={{ listStyle: 'none', padding: 0, marginTop: '10px' }}>
                    <li style={{ padding: '10px 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
                      <span>UPI/Zomato/12345</span> <strong style={{ color: 'red' }}>- ₹ 450.00</strong>
                    </li>
                    <li style={{ padding: '10px 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
                      <span>NEFT/Salary/Corp</span> <strong style={{ color: 'green' }}>+ ₹ 85,000.00</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeView === 'segment' && (
            <div className={styles.sectionBlock}>
              <div className={styles.sectionHeader}>
                <span className={styles.sectionIcon}>⭐</span>
                Select Your Segment
              </div>
              <div className={styles.formContainer}>
                <p>Upgrade your banking experience based on your eligibility.</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
                  <div style={{ border: '2px solid #0054a6', borderRadius: '8px', padding: '20px', textAlign: 'center' }}>
                    <h3 style={{ color: '#0054a6', marginBottom: '10px' }}>Premium Banking</h3>
                    <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>For TRV &gt; ₹20 Lakhs</p>
                    <button className={styles.saveBtn}>Check Eligibility</button>
                  </div>
                  <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', textAlign: 'center' }}>
                    <h3 style={{ color: '#444', marginBottom: '10px' }}>Wealth Management</h3>
                    <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>For TRV &gt; ₹1 Crore</p>
                    <button className={styles.saveBtn} style={{ background: '#666' }}>View Details</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'cibil' && (
            <div className={styles.sectionBlock}>
              <div className={styles.sectionHeader}>
                <span className={styles.sectionIcon}>📈</span>
                Your CIBIL Score
              </div>
              <div className={styles.formContainer} style={{ textAlign: 'center', padding: '40px' }}>
                <div style={{ 
                  width: '200px', height: '100px', 
                  border: '20px solid #eee', 
                  borderTopColor: '#4caf50', borderRightColor: '#4caf50', 
                  borderRadius: '100px 100px 0 0', 
                  margin: '0 auto', position: 'relative' 
                }}>
                  <div style={{ position: 'absolute', bottom: '10px', width: '100%', fontSize: '36px', fontWeight: 'bold', color: '#4caf50' }}>
                    785
                  </div>
                </div>
                <h3 style={{ marginTop: '20px', color: '#333' }}>Excellent</h3>
                <p style={{ color: '#666', marginTop: '10px' }}>Last updated: Today. You are in the top 10% of borrowers!</p>
                <button className={styles.saveBtn} style={{ marginTop: '20px' }}>Download Detailed Report</button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
