'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './Header.module.css';
import MegaMenu from './MegaMenu';
import { searchData } from '@clicky/data/mockData';

const utilityLinks = [
  { label: 'Skip to Main Content', id: 'skip', isSkip: true },
  { label: 'About Us', id: 'about-us' },
  { label: 'Subsidiaries', id: 'subsidiaries' },
  { label: 'Corporate Governance', id: 'corporate-governance' },
  { label: 'Investor Relations', id: 'investor-relations' },
  { label: 'IDBI In the News', id: 'sbi-news' },
  { label: 'Customer Assistance', id: 'grahak-setu', highlight: true },
  { label: 'Feedback', id: 'feedback' },
];

const utilityRightLinks = [
  { label: 'हिंदी', id: 'hindi-toggle' },
  { label: '♿', id: 'accessibility', title: 'Accessibility' },
  { label: 'Customer Care', id: 'customer-care' },
  { label: 'Careers', id: 'careers' },
];

const segmentTabs = [
  { label: 'PERSONAL', id: 'personal', active: true },
  { label: 'NRI', id: 'nri' },
  { label: 'BUSINESS', id: 'business' },
  { label: 'AGRICULTURAL & RURAL', id: 'agri-rural' },
  { label: 'INTERNATIONAL BANKING', id: 'intl-banking' },
  { label: 'IDBI Preferred Banking', id: 'sbi-wealth', className: 'segWealth' },
  { label: 'GREEN BANKING', id: 'sbi-green', className: 'segGreen' },
  { label: 'CHAKRA', id: 'chakra', className: 'segChakra' },
  { label: 'GO Mobile+', id: 'yono', className: 'segYono' },
];

const subNavItems = [
  { label: 'Accounts', id: 'accounts', icon: '🏦', href: '/accounts' },
  { label: 'Investments & Deposits', id: 'investments', icon: '📊' },
  { label: 'Loans', id: 'loans', icon: '💰', href: '/loans' },
  { label: 'Cards', id: 'cards', icon: '💳', href: '/cards' },
  { label: 'IDBI Delight Points', id: 'sbi-rewardz', icon: '🎁' },
  { label: 'Digital', id: 'digital', icon: '📱' },
  { label: 'Information & Services', id: 'info-services', icon: 'ℹ️' },
  { label: 'Knowledge Hub', id: 'knowledge-hub', icon: '📚' },
];

export default function Header() {
  const [activeSegment, setActiveSegment] = useState('personal');
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const router = useRouter();

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredSearch = searchData.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchNav = (url) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    if (url !== '#') {
      router.push(url);
    }
  };

  return (
    <header className={styles.header} data-track-section="header" data-track-category="nav">
      {/* Tier 1: Utility Bar */}
      <div className={styles.utilityBar}>
        <div className={styles.utilityInner}>
          <div className={styles.utilityLeft}>
            {utilityLinks.map((link, i) => (
              <Link
                key={link.id}
                href={link.id === 'skip' ? '#main-content' : `/info/${link.id}`}
                id={`utility-${link.id}`}
                className={`${styles.utilityLink} ${link.isSkip ? styles.skipLink : ''} ${link.highlight ? styles.highlightLink : ''}`}
                data-track-section="header-utility"
                data-track-category="nav"
                data-track-action="click_utility_link"
                data-track-label={link.label}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className={styles.utilityRight}>
            {utilityRightLinks.map((link) => (
              <Link
                key={link.id}
                href={link.id === 'hindi-toggle' ? '#' : `/info/${link.id}`}
                id={`utility-${link.id}`}
                className={styles.utilityLink}
                title={link.title || ''}
                data-track-section="header-utility"
                data-track-category="nav"
                data-track-action="click_utility_link"
                data-track-label={link.label}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/login"
              id="net-banking-btn"
              className={styles.netBankingBtn}
              data-track-section="header-utility"
              data-track-category="cta"
              data-track-action="click_net_banking"
              data-track-label="Net Banking"
            >
              Net Banking
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: Main Navigation */}
      <div className={styles.mainNav}>
        <div className={styles.mainNavInner}>
          {/* Logo */}
          <a
            href="#"
            className={styles.logo}
            id="idbi-logo"
            data-track-section="header-main"
            data-track-category="nav"
            data-track-action="click_logo"
            data-track-label="IDBI Bank Logo"
            onClick={(e) => e.preventDefault()}
          >
            <img 
              src="/assets/logos/idbi_logo.jpg" 
              alt="IDBI Bank Logo" 
              className={styles.logoImg}
              style={{ height: '36px', width: 'auto', objectFit: 'contain', display: 'block' }}
            />
          </a>

          {/* Mobile toggle */}
          <button
            className={styles.mobileToggle}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-track-section="header-main"
            data-track-category="nav"
            data-track-action="toggle_mobile_menu"
            data-track-label="Mobile Menu"
            aria-label="Toggle navigation menu"
          >
            <span className={styles.hamburger}>
              <span></span><span></span><span></span>
            </span>
          </button>

          {/* Segment Tabs */}
          <nav className={`${styles.segmentNav} ${mobileMenuOpen ? styles.segmentNavOpen : ''}`}>
            {segmentTabs.map((tab) => (
              <Link
                key={tab.id}
                href={`/info/segment-${tab.id}`}
                id={`segment-${tab.id}`}
                className={`${styles.segmentTab} ${activeSegment === tab.id ? styles.segActive : ''} ${tab.className ? styles[tab.className] : ''}`}
                onClick={() => setActiveSegment(tab.id)}
                data-track-section="header-main"
                data-track-category="segment-nav"
                data-track-action="click_segment_tab"
                data-track-label={tab.label}
              >
                {tab.label}
              </Link>
            ))}
          </nav>

          {/* Search */}
          <div className={styles.searchContainer} ref={searchRef}>
            <input
              type="text"
              placeholder="Search"
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              data-track-section="header-main"
              data-track-category="search"
              data-track-action="type_search"
              data-track-label="Search Input"
              id="header-search-input"
            />
            <button
              className={styles.searchBtn}
              data-track-section="header-main"
              data-track-category="search"
              data-track-action="click_search"
              data-track-label="Search Button"
              aria-label="Search"
              id="header-search-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
            {isSearchOpen && searchQuery && (
              <div className={styles.searchDropdown}>
                {filteredSearch.length > 0 ? (
                  filteredSearch.map((item) => (
                    <div 
                      key={item.id} 
                      className={styles.searchItem}
                      onClick={() => handleSearchNav(item.url)}
                    >
                      <span className={styles.searchType}>{item.type === 'page' ? '📄' : item.type === 'faq' ? '❓' : '🔗'}</span>
                      <span className={styles.searchTitle}>{item.title}</span>
                    </div>
                  ))
                ) : (
                  <div className={styles.noResults}>No results found</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tier 3: Sub Navigation */}
      <div className={styles.subNav} data-track-section="header-subnav" data-track-category="dropdown">
        <div className={styles.subNavInner}>
          {subNavItems.map((item) => (
            <div
              key={item.id}
              className={styles.subNavItemWrap}
              onMouseEnter={() => setActiveMegaMenu(item.id)}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <Link
                href={item.href || "#"}
                id={`subnav-${item.id}`}
                className={`${styles.subNavItem} ${activeMegaMenu === item.id ? styles.subNavItemActive : ''}`}
                data-track-section="header-subnav"
                data-track-category="dropdown"
                data-track-action="click_subnav_item"
                data-track-label={item.label}
                onClick={(e) => {
                  if (!item.href) e.preventDefault();
                }}
              >
                <span className={styles.subNavIcon}>{item.icon}</span>
                <span className={styles.subNavLabel}>{item.label}</span>
              </Link>
              {activeMegaMenu === item.id && (
                <MegaMenu menuId={item.id} label={item.label} />
              )}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
