export const contentRegistry = {
  // Products
  'mutual-funds': {
    title: 'Mutual Funds',
    subtitle: 'Grow your wealth with professionally managed investment portfolios.',
    heroImage: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80',
    content: 'PGIM India Mutual Fund offers a diverse range of investment solutions to help you achieve your financial goals. Whether you are looking for long-term wealth creation, regular income, or tax-saving options, we have a scheme for you.',
    features: [
      { icon: '📈', title: 'High Returns Potential', desc: 'Invest in equity markets for long-term growth.' },
      { icon: '🛡️', title: 'Professional Management', desc: 'Managed by experienced fund managers.' },
      { icon: '💰', title: 'SIP Starting at ₹500', desc: 'Start investing with small amounts.' }
    ],
    faqs: [
      { q: 'What is a SIP?', a: 'A Systematic Investment Plan (SIP) allows you to invest a fixed amount regularly in a mutual fund scheme.' },
      { q: 'Can I withdraw my money anytime?', a: 'Yes, except for ELSS (tax-saving) funds which have a 3-year lock-in period.' }
    ],
    cta: 'Start SIP Now'
  },
  'sbi-life-insurance': {
    title: 'Ageas Federal Life Insurance',
    subtitle: 'Secure your family\'s future with comprehensive life cover.',
    heroImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    content: 'Ensure financial security for your loved ones even in your absence. Ageas Federal Life offers term insurance, ULIPs, savings plans, and retirement solutions tailored to your life stage.',
    features: [
      { icon: '👨‍👩‍👧‍👦', title: 'Comprehensive Cover', desc: 'High sum assured at affordable premiums.' },
      { icon: '📉', title: 'Tax Benefits', desc: 'Save tax under Section 80C and 10(10D).' },
      { icon: '⚡', title: 'Quick Claim Settlement', desc: 'Hassle-free online claim processing.' }
    ],
    faqs: [
      { q: 'What is a Term Plan?', a: 'A term plan provides a life cover for a specific duration. If the insured passes away during this term, the nominee receives the death benefit.' },
      { q: 'Can I buy a policy online?', a: 'Yes, you can instantly buy our eShield term plan completely online.' }
    ],
    cta: 'Get a Quote'
  },
  
  // Info & Corporate
  'corporate-governance': {
    title: 'Corporate Governance',
    subtitle: 'Committed to the highest standards of transparency and accountability.',
    heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    content: 'IDBI Bank is committed to best practices in Corporate Governance. We believe in transparency, accountability, and equity in all facets of our operations and in all our interactions with stakeholders.',
    features: [
      { icon: '📜', title: 'Board of Directors', desc: 'Experienced leaders guiding the bank.' },
      { icon: '⚖️', title: 'Ethics & Compliance', desc: 'Strict adherence to regulatory guidelines.' },
      { icon: '📊', title: 'Shareholder Value', desc: 'Maximizing returns through responsible banking.' }
    ],
    faqs: [
      { q: 'Where can I find the Annual Report?', a: 'Annual reports are available in the Investor Relations section.' },
      { q: 'How are independent directors appointed?', a: 'They are appointed per RBI and SEBI regulations.' }
    ],
    cta: 'View Board Policies'
  },
  
  // Services
  'locker-facility': {
    title: 'Safe Deposit Locker',
    subtitle: 'Maximum security for your valuables.',
    heroImage: 'https://images.unsplash.com/photo-1555628006-bf94c14fdcb4?auto=format&fit=crop&w=1200&q=80',
    content: 'Keep your jewelry, important documents, and other valuables safe in our state-of-the-art secure lockers. Available in various sizes at competitive annual rent.',
    features: [
      { icon: '🔒', title: 'High Security', desc: 'Dual key protection and 24/7 surveillance.' },
      { icon: '📅', title: 'Flexible Access', desc: 'Access your locker during branch hours.' },
      { icon: '💳', title: 'Auto Debit Facility', desc: 'Link your savings account for easy rent payment.' }
    ],
    faqs: [
      { q: 'What sizes are available?', a: 'Lockers are available in Small, Medium, Large, and Extra Large sizes.' },
      { q: 'Is there a waitlist?', a: 'Availability varies by branch. You can check status online.' }
    ],
    cta: 'Apply for Locker'
  }
};

// Generic Fallback Data Generator
export function getPageData(slug, type) {
  if (contentRegistry[slug]) {
    return contentRegistry[slug];
  }

  const slugMapping = {
    'grahak-setu': {
      title: 'Customer Assistance Centre',
      subtitle: 'We are here to help you 24x7. Access support, queries, and complaints.',
      content: 'IDBI Bank is committed to providing the best-in-class service to its customers. Our Customer Assistance Centre is designed to address all your banking queries, request services, and register grievances. Get touchpoints for phone banking, email support, and branch locations.',
      features: [
        { icon: '📞', title: '24/7 Toll-Free Support', desc: 'Call us at 1800 200 1947 or 1800 22 1947 for immediate assistance.' },
        { icon: '📧', title: 'Email Assistance', desc: 'Write to us at customercare@idbi.co.in for quick resolutions.' },
        { icon: '🏢', title: 'Grievance Redressal', desc: 'Structured grievance escalation matrix starting from Branch Manager to Principal Grievance Redressal Officer.' }
      ],
      faqs: [
        { q: 'How do I block my debit card immediately?', a: 'You can block your debit card instantly by sending an SMS "BLOCK <CustomerID> <CardNo>" to 5676777 or calling our toll-free number.' },
        { q: 'What is the turnaround time for complaints?', a: 'IDBI Bank resolves most customer complaints within 7 to 15 working days depending on the nature of the query.' }
      ],
      cta: 'Contact Support'
    },
    'sbi-news': {
      title: 'IDBI In the News',
      subtitle: 'Stay updated with the latest press releases, media coverage, and announcements.',
      content: 'Read all the latest updates, strategic partnerships, financial performance reviews, and press announcements from IDBI Bank. We consistently share key achievements and corporate progress to keep our stakeholders informed.',
      features: [
        { icon: '📰', title: 'Press Releases', desc: 'Official media statements regarding bank achievements and product launches.' },
        { icon: '📈', title: 'Financial Announcements', desc: 'Quarterly and annual financial result announcements.' },
        { icon: '🤝', title: 'Strategic Tie-ups', desc: 'Updates on our bancassurance partners, digital integrations, and subsidiaries.' }
      ],
      faqs: [
        { q: 'Where can I view quarterly financial results?', a: 'Financial result declarations are published in our Investor Relations and news sections after board approval.' },
        { q: 'How can media personnel reach the bank?', a: 'Media representatives can contact the Corporate Communications department at our registered corporate office in Mumbai.' }
      ],
      cta: 'View News Archive'
    },
    'segment-sbi-wealth': {
      title: 'IDBI Preferred Banking',
      subtitle: 'Exclusive wealth management and personalized banking services.',
      content: 'IDBI Preferred Banking brings you customized financial solutions, dedicated relationship managers, and a suite of premium products. Experience banking tailored to your lifestyle and financial aspirations.',
      features: [
        { icon: '💼', title: 'Dedicated Relationship Manager', desc: 'Personalized assistance for all your banking and investment needs.' },
        { icon: '🎫', title: 'Premium Credit Cards', desc: 'Access to IDBI Royale Signature and World credit cards.' },
        { icon: '🏖️', title: 'Lounge Access & Privileges', desc: 'Complimentary airport lounge access and dining benefits.' }
      ],
      faqs: [
        { q: 'What is the eligibility for IDBI Preferred Banking?', a: 'Eligibility is based on maintaining a minimum Relationship Value (TRV) across savings accounts, fixed deposits, and investments.' },
        { q: 'How do I contact my Relationship Manager?', a: 'Your dedicated Relationship Manager details are available on your internet banking dashboard and GO Mobile+ app.' }
      ],
      cta: 'Contact Wealth Manager'
    },
    'segment-sbi-green': {
      title: 'Green Banking',
      subtitle: 'Eco-friendly banking initiatives and green deposit schemes.',
      content: 'IDBI Bank is committed to environmental sustainability. Our Green Banking initiatives support green infrastructure, renewable energy projects, and digitised zero-paper services. Explore our green deposits and play your part in protecting the planet.',
      features: [
        { icon: '🌱', title: 'Vasundhara Green Deposit', desc: 'Earn attractive interest rates while your funds support green projects.' },
        { icon: '💻', title: 'Zero-Paper Banking', desc: 'Use Net Banking and GO Mobile+ to reduce paper use.' },
        { icon: '🔌', title: 'E-Statements & Receipts', desc: 'Opt for electronic communication to help conserve trees.' }
      ],
      faqs: [
        { q: 'What is the Vasundhara Green Deposit?', a: 'It is a fixed deposit scheme where the funds collected are deployed strictly into eco-friendly sectors like solar, wind, and waste management.' },
        { q: 'How can I participate in Green Banking?', a: 'You can register for e-statements, use digital payment modes, and invest in Green Deposits.' }
      ],
      cta: 'Explore Green Deposits'
    },
    'segment-yono': {
      title: 'GO Mobile+',
      subtitle: 'Banking on the go - smart, secure, and convenient.',
      content: 'GO Mobile+ is IDBI Bank’s flagship mobile banking application, offering a comprehensive suite of banking and financial services at your fingertips. Transfer funds, pay bills, manage cards, and open deposits instantly with state-of-the-art biometric security.',
      features: [
        { icon: '📱', title: 'All-in-One Dashboard', desc: 'Manage your savings, loans, deposits, and cards in one screen.' },
        { icon: '⚡', title: 'Instant Fund Transfer', desc: 'Quick transfer via IMPS, NEFT, RTGS, or UPI.' },
        { icon: '🔒', title: 'Biometric Security', desc: 'Secure fingerprint and face unlock options.' }
      ],
      faqs: [
        { q: 'How do I download GO Mobile+?', a: 'Download the app from the official Google Play Store or Apple App Store. Ensure you only download from official sources.' },
        { q: 'How do I register for the app?', a: 'You can register instantly using your Debit Card details or Internet Banking credentials.' }
      ],
      cta: 'Download the App'
    },
    'sbi-rewardz': {
      title: 'IDBI Delight Points',
      subtitle: 'Earn and redeem loyalty points on your everyday banking transactions.',
      content: 'IDBI Delight is the customer loyalty program of IDBI Bank. Designed to reward our valued customers, it offers points for transactions across credit cards, debit cards, mobile banking, and internet banking. You can redeem these points for a wide variety of merchandise, shopping vouchers, and travel bookings.',
      features: [
        { icon: '🎁', title: 'Delight Rewardz', desc: 'Earn points on every debit card and digital transaction.' },
        { icon: '🛍️', title: 'Exciting Catalogue', desc: 'Redeem points for premium merchandise, vouchers, and dining.' },
        { icon: '⚡', title: 'Instant Redemption', desc: 'Hassle-free online redemption portal available 24/7.' }
      ],
      faqs: [
        { q: 'How do I earn IDBI Delight Points?', a: 'You earn points automatically when you use your IDBI Bank Debit Card, Net Banking, or GO Mobile+ app for transactions.' },
        { q: 'Where can I redeem my points?', a: 'You can redeem your accumulated points online through the official IDBI Delight portal or the GO Mobile+ app.' }
      ],
      cta: 'Explore Rewards'
    },
    'sbi-rewards': {
      title: 'IDBI Home Loans',
      subtitle: 'Make your dream home a reality with attractive interest rates.',
      content: 'IDBI Bank offers customized home loan solutions with competitive interest rates, minimal documentation, and quick processing. Whether you are buying a new home, constructing one, or transferring your existing loan, we have a plan for you.',
      features: [
        { icon: '🏠', title: 'Attractive Rates', desc: 'Interest rates starting from 7.25% p.a. onwards.' },
        { icon: '⌛', title: 'Quick Turnaround', desc: 'Fast approval with transparent terms and no hidden charges.' },
        { icon: '⚖️', title: 'Flexible Repayment', desc: 'Choose a tenure up to 30 years with easy EMI options.' }
      ],
      faqs: [
        { q: 'Who is eligible for an IDBI Home Loan?', a: 'Salaried individuals, self-employed professionals, and business owners with stable income and good credit history.' },
        { q: 'Are there any prepayment charges?', a: 'No, IDBI Bank does not charge any prepayment penalty on floating rate home loans.' }
      ],
      cta: 'Apply for Home Loan'
    },
    'sbi-wealth': {
      title: 'IDBI Preferred Banking',
      subtitle: 'Exclusive wealth management and personalized banking services.',
      content: 'IDBI Preferred Banking brings you customized financial solutions, dedicated relationship managers, and a suite of premium products. Experience banking tailored to your lifestyle and financial aspirations.',
      features: [
        { icon: '💼', title: 'Dedicated Relationship Manager', desc: 'Personalized assistance for all your banking and investment needs.' },
        { icon: '🎫', title: 'Premium Credit Cards', desc: 'Access to IDBI Royale Signature and World credit cards.' },
        { icon: '🏖️', title: 'Lounge Access & Privileges', desc: 'Complimentary airport lounge access and dining benefits.' }
      ],
      faqs: [
        { q: 'What is the eligibility for IDBI Preferred Banking?', a: 'Eligibility is based on maintaining a minimum Relationship Value (TRV) across savings accounts, fixed deposits, and investments.' },
        { q: 'How do I contact my Relationship Manager?', a: 'Your dedicated Relationship Manager details are available on your internet banking dashboard and GO Mobile+ app.' }
      ],
      cta: 'Contact Wealth Manager'
    },
    'sbi-world': {
      title: 'my IDBI World',
      subtitle: 'Your gateway to a borderless banking experience.',
      content: 'IDBI Bank offers advanced international banking solutions including multi-currency cards, global outward remittances, and dedicated NRI accounts. Manage your global finances seamlessly from anywhere in the world.',
      features: [
        { icon: '🗺️', title: 'Fx-Remit (LRS)', desc: 'Fast and secure outward foreign currency remittances.' },
        { icon: '💳', title: 'World Currency Card', desc: 'Carry up to 16 currencies on a single secure prepaid card.' },
        { icon: '🏦', title: 'NRI Banking Suite', desc: 'NRE/NRO savings and deposit accounts with tax benefits.' }
      ],
      faqs: [
        { q: 'What is my IDBI World?', a: 'my IDBI World is our consolidated digital suite for international and NRI banking clients.' },
        { q: 'How do I transfer funds overseas?', a: 'You can transfer funds instantly via IDBI Net Banking using the Fx-Remit portal.' }
      ],
      cta: 'Explore International Banking'
    },
    'yono-sbi': {
      title: 'GO Mobile+',
      subtitle: 'Banking on the go - smart, secure, and convenient.',
      content: 'GO Mobile+ is IDBI Bank’s flagship mobile banking application, offering a comprehensive suite of banking and financial services at your fingertips. Transfer funds, pay bills, manage cards, and open deposits instantly with state-of-the-art biometric security.',
      features: [
        { icon: '📱', title: 'All-in-One Dashboard', desc: 'Manage your savings, loans, deposits, and cards in one screen.' },
        { icon: '⚡', title: 'Instant Fund Transfer', desc: 'Quick transfer via IMPS, NEFT, RTGS, or UPI.' },
        { icon: '🔒', title: 'Biometric Security', desc: 'Secure fingerprint and face unlock options.' }
      ],
      faqs: [
        { q: 'How do I download GO Mobile+?', a: 'Download the app from the official Google Play Store or Apple App Store. Ensure you only download from official sources.' },
        { q: 'How do I register for the app?', a: 'You can register instantly using your Debit Card details or Internet Banking credentials.' }
      ],
      cta: 'Download the App'
    },
    'yono-features': {
      title: 'GO Mobile+ Features',
      subtitle: 'Discover the advanced features of our flagship mobile banking app.',
      content: 'GO Mobile+ is packed with user-friendly features to make your banking seamless and enjoyable. From contactless payments to virtual debit cards, learn how GO Mobile+ helps you manage your money on the go.',
      features: [
        { icon: '💳', title: 'Virtual Card Generation', desc: 'Generate digital-only cards for safe e-commerce shopping.' },
        { icon: '💸', title: 'Bill Pay & Recharge', desc: 'Set up auto-payments for electricity, mobile, water, and insurance.' },
        { icon: '📈', title: 'Investment Portal', desc: 'Start mutual fund SIPs, buy insurance, and book FDs in seconds.' }
      ],
      faqs: [
        { q: 'Are there any charges for GO Mobile+?', a: 'No, IDBI Bank offers the GO Mobile+ app completely free of subscription fees.' },
        { q: 'Can I link multiple bank accounts?', a: 'Yes, you can register and link multiple IDBI Bank savings and current accounts under a single user ID.' }
      ],
      cta: 'View All Features'
    },
    'yono-download': {
      title: 'Get the GO Mobile+ App',
      subtitle: 'Experience smart banking today - download now.',
      content: 'Scan the QR code or click the download links to get the official IDBI Bank GO Mobile+ application. Available for Android and iOS devices.',
      features: [
        { icon: '🤖', title: 'Android App', desc: 'Download from the Google Play Store (Android 8.0+ supported).' },
        { icon: '🍎', title: 'iOS App', desc: 'Download from the Apple App Store (iOS 13+ supported).' },
        { icon: '🛡️', title: 'Security Certified', desc: 'Fully compliant with RBI guidelines on mobile security.' }
      ],
      faqs: [
        { q: 'Is it safe to use mobile banking?', a: 'Yes, IDBI Bank uses multi-factor authentication, end-to-end encryption, and device binding to secure your mobile sessions.' },
        { q: 'What should I do if my phone is lost?', a: 'Contact customer care at 1800-200-1947 immediately to block your mobile banking access.' }
      ],
      cta: 'Download Now'
    }
  };

  const heroImages = {
    product: 'https://images.unsplash.com/photo-1579621970588-a3f5ce599fac?auto=format&fit=crop&w=1200&q=80',
    info: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    service: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff0f?auto=format&fit=crop&w=1200&q=80'
  };

  if (slugMapping[slug]) {
    return {
      ...slugMapping[slug],
      heroImage: heroImages[type] || heroImages.info
    };
  }

  // Generate beautiful generic data based on slug
  const cleanTitle = slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  return {
    title: cleanTitle,
    subtitle: `Explore comprehensive details about ${cleanTitle}.`,
    heroImage: heroImages[type] || heroImages.info,
    content: `IDBI Bank brings you tailored solutions for ${cleanTitle}. We are dedicated to providing seamless experiences, robust security, and maximum value. Explore the features and benefits below.`,
    features: [
      { icon: '✨', title: 'Premium Experience', desc: 'Tailored perfectly for your needs.' },
      { icon: '🛡️', title: 'Secure & Reliable', desc: 'Backed by the trust of millions of Indians.' },
      { icon: '📱', title: 'Digital First', desc: 'Accessible anytime, anywhere via GO Mobile+.' }
    ],
    faqs: [
      { q: `How do I avail ${cleanTitle}?`, a: 'You can apply online through Net Banking, the GO Mobile+ app, or by visiting your nearest IDBI branch.' },
      { q: 'Are there any hidden charges?', a: 'No, IDBI Bank believes in complete transparency. All charges are listed in our Service Charges section.' }
    ],
    cta: type === 'product' ? 'Apply Now' : type === 'service' ? 'Proceed' : 'Learn More'
  };
}
