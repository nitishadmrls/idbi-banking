export const searchData = [
  { id: 'search-1', title: 'Home Loan Interest Rates', type: 'page', url: '/loans' },
  { id: 'search-2', title: 'Apply for Credit Card', type: 'page', url: '/cards' },
  { id: 'search-3', title: 'Savings Account Types', type: 'page', url: '/accounts' },
  { id: 'search-4', title: 'How to Reset NetBanking Password', type: 'faq', url: '/faq' },
  { id: 'search-5', title: 'IDBI GO Mobile+ App Download', type: 'external', url: '#' },
];

export const cardProducts = [
  {
    id: 1,
    name: 'IDBI Aspire Platinum Credit Card',
    category: 'shopping',
    image: '/assets/cards/aspire.png',
    fee: '₹499',
    perks: ['10X Reward Points on Dining & Movies', '1% Fuel Surcharge Waiver'],
  },
  {
    id: 2,
    name: 'IDBI Royale Signature Credit Card',
    category: 'premium',
    image: '/assets/cards/royale.png',
    fee: '₹4,999',
    perks: ['Complimentary Priority Pass', 'Welcome e-Gift Voucher worth ₹5,000'],
  },
  {
    id: 3,
    name: 'IDBI Winnings Credit Card',
    category: 'travel',
    image: '/assets/cards/winnings.png',
    fee: '₹1,499',
    perks: ['10% Value back on train tickets', 'Complimentary Railway Lounge Access'],
  },
];

export const faqData = [
  {
    id: 'faq-1',
    question: 'How do I apply for an IDBI Home Loan?',
    answer: 'You can apply for an IDBI Home Loan online through our GO Mobile+ app, via the net banking portal, or by visiting any IDBI branch. Documents required include ID proof, address proof, and income statements.'
  },
  {
    id: 'faq-2',
    question: 'What is the minimum balance for a Savings Account?',
    answer: 'IDBI Bank currently does not mandate any Average Monthly Balance (AMB) for basic Savings Bank accounts. However, maintaining a healthy balance gives you access to premium tier benefits.'
  },
  {
    id: 'faq-3',
    question: 'How to block a lost Debit Card?',
    answer: 'Instantly block your card via IDBI GO Mobile+, Internet Banking, or by sending an SMS "BLOCK <CustomerID> <CardNo>" to 5676777. You can also call our toll-free customer care.'
  },
  {
    id: 'faq-4',
    question: 'What are the current FD Interest Rates?',
    answer: 'Fixed Deposit rates vary depending on the tenure and the amount. For current rates, please check the Interest Rates section or use the GO Mobile+ app.'
  }
];

export const dashboardBalances = {
  tx1: {
    accountNo: '00000041234567890',
    nickname: 'Salary A/c',
    branch: 'MG ROAD BENGALURU (04321)',
    balance: '1,45,230.50'
  },
  dep1: {
    accountNo: '00000059876543210',
    nickname: 'Tax Saver FD',
    branch: 'MG ROAD BENGALURU (04321)',
    balance: '5,00,000.00'
  }
};
