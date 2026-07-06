'use client';

import Link from 'next/link';
import styles from './Header.module.css';

const megaMenuData = {
  accounts: {
    title: 'Accounts',
    columns: [
      {
        heading: 'Savings Account',
        links: ['Savings Account', 'Basic Savings Bank Deposit Account', 'Salary Account', 'Savings Plus Account', 'Digital Savings Account'],
      },
      {
        heading: 'Current Account',
        links: ['Regular Current Account', 'Power Jyoti Current Account', 'Current Account for Traders'],
      },
      {
        heading: 'Other Accounts',
        links: ['PPF Account', 'Sukanya Samriddhi Account', 'Senior Citizens Savings Scheme', 'PM Jeevan Jyoti Bima Yojana'],
      },
    ],
  },
  investments: {
    title: 'Investments & Deposits',
    columns: [
      {
        heading: 'Fixed Deposits',
        links: ['IDBI Suvidha Fixed Deposit', 'IDBI Suvidha Tax Saving Fixed Deposit', 'IDBI Vasundhara Green Deposit', 'IDBI Suvidha Fixed Deposit (MOD)', 'e-Fixed Deposit'],
      },
      {
        heading: 'Recurring Deposits',
        links: ['IDBI Systematic Savings Plan (SSP)', 'IDBI SSP Plus'],
      },
      {
        heading: 'Investments',
        links: ['PGIM India Mutual Fund', 'Ageas Federal Life Insurance', 'IDBI General Insurance', 'National Pension System', 'Sovereign Gold Bonds'],
      },
    ],
  },
  loans: {
    title: 'Loans',
    columns: [
      {
        heading: 'Home Loans',
        links: ['IDBI Home Loan', 'IDBI Home Loan (Salaried)', 'IDBI Flexi Home Loan', 'IDBI Home Loan (Tribal)', 'IDBI Home Loan (Plot)'],
      },
      {
        heading: 'Personal Loans',
        links: ['IDBI Personal Loan', 'IDBI Pension Loan', 'IDBI Personal Loan (Quick)'],
      },
      {
        heading: 'Other Loans',
        links: ['IDBI I_learn Education Loan', 'IDBI i_zoomdrive Auto Loan', 'IDBI Gold Loan', 'IDBI Mortgage Loan', 'IDBI Personal Loan (Doctor Plus)'],
      },
    ],
  },
  cards: {
    title: 'Cards',
    columns: [
      {
        heading: 'Credit Cards',
        links: ['IDBI Royale Signature Credit Card', 'IDBI Winnings Credit Card', 'IDBI Aspire Platinum Credit Card', 'IDBI Imperium Platinum Credit Card', 'IDBI Euphoria World Credit Card'],
      },
      {
        heading: 'Debit Cards',
        links: ['IDBI VISA Signature PayWave Debit Card', 'IDBI VISA Gold Debit Card', 'IDBI VISA Platinum PayWave Debit Card', 'IDBI RuPay Select / Opulentia NCMC Debit Card'],
      },
      {
        heading: 'Prepaid Cards',
        links: ['IDBI Cash Card', 'IDBI Gift Card', 'IDBI Virtual Card'],
      },
    ],
  },
  'sbi-rewardz': {
    title: 'IDBI Delight Points',
    columns: [
      {
        heading: 'Rewards Program',
        links: ['About IDBI Delight', 'Earn Points', 'Redeem Points', 'Gift Catalogue', 'Partner Offers'],
      },
    ],
  },
  digital: {
    title: 'Digital',
    columns: [
      {
        heading: 'Online Banking',
        links: ['Internet Banking', 'Mobile Banking', 'GO Mobile+', 'IDBI GO Mobile', 'UPI Services'],
      },
      {
        heading: 'Digital Services',
        links: ['e-Tax Payment', 'e-TDR/e-STDR', 'Online Account Opening', 'Video KYC', 'Digital Locker'],
      },
    ],
  },
  'info-services': {
    title: 'Information & Services',
    columns: [
      {
        heading: 'Services',
        links: ['Service Charges', 'Locker Facility', 'IDBI NRI Banking', 'Green Channel Counter', 'Standing Instructions'],
      },
      {
        heading: 'Information',
        links: ['Interest Rates', 'Forex Rates', 'Download Forms', 'Grievance Redressal', 'Banking Codes'],
      },
    ],
  },
  'knowledge-hub': {
    title: 'Knowledge Hub',
    columns: [
      {
        heading: 'Financial Literacy',
        links: ['Financial Education', 'Banking Terms Glossary', 'FAQ', 'Customer Education', 'Security Tips'],
      },
    ],
  },
};

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

export default function MegaMenu({ menuId, label }) {
  const data = megaMenuData[menuId];
  if (!data) return null;

  return (
    <div
      className={styles.megaMenu}
      data-track-section="header-megamenu"
      data-track-category="dropdown"
    >
      <div className={styles.megaMenuInner}>
        <div className={styles.megaMenuTitle}>{data.title}</div>
        <div className={styles.megaMenuColumns}>
          {data.columns.map((col, i) => (
            <div key={i} className={styles.megaMenuCol}>
              <h4 className={styles.megaMenuColHeading}>{col.heading}</h4>
              <ul className={styles.megaMenuList}>
                {col.links.map((link, j) => {
                  const slug = slugify(link);
                  let linkHref = `/info/${slug}`;
                  
                  if (menuId === 'cards') linkHref = "/cards";
                  else if (menuId === 'loans') linkHref = "/loans";
                  else if (menuId === 'accounts') linkHref = "/accounts";
                  else if (menuId === 'investments') linkHref = `/product/${slug}`;
                  else if (menuId === 'digital') linkHref = `/service/${slug}`;
                  else if (menuId === 'sbi-rewardz') linkHref = `/product/sbi-rewardz`;
                  
                  if (link === 'FAQ') linkHref = "/faq";
                  
                  return (
                    <li key={j}>
                      <Link
                        href={linkHref}
                        className={styles.megaMenuLink}
                        data-track-section="header-megamenu"
                        data-track-category="dropdown"
                        data-track-action="click_megamenu_item"
                        data-track-label={`${label} > ${col.heading} > ${link}`}
                        id={`mega-${menuId}-${j}-${link.replace(/\s+/g, '-').toLowerCase()}`}
                      >
                        {link}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
