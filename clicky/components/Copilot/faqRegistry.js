export const faqRegistry = [
  // KYC Screen FAQs
  {
    id: 'kyc-what-is',
    question: 'What is KYC?',
    answer: "KYC stands for Know Your Customer. It's a mandatory verification process where the bank confirms your identity using documents like PAN and Aadhaar.",
    keywords: ['kyc', 'meaning', 'what', 'verification'],
    screens: ['loans'],
    elementId: 'kyc-section-header'
  },
  {
    id: 'kyc-upload-help',
    question: 'What should I upload?',
    answer: "Please upload a clear photo of your PAN card. Make sure all four corners are visible and the text is readable.",
    keywords: ['upload', 'photo', 'pan', 'aadhaar', 'document', 'what to upload'],
    screens: ['loans'],
    elementId: 'pan-upload-box'
  },
  {
    id: 'kyc-rejection-reason',
    question: 'Why was this rejected?',
    answer: "Your image appears to be blurry or partially cropped. Please retake the photo in good lighting with all corners of the card visible.",
    keywords: ['rejected', 'rejection', 'fail', 'error', 'blurry', 'why'],
    screens: ['loans'],
    elementId: 'pan-error-message'
  },
  {
    id: 'kyc-click-help',
    question: 'Where do I click?',
    answer: "Tap the blue 'Upload Document' button just below this section to add your file.",
    keywords: ['click', 'where', 'button', 'upload', 'tap', 'how'],
    screens: ['loans'],
    elementId: 'pan-upload-btn'
  },
  {
    id: 'cross-page-demo',
    question: 'How do I apply for a loan?',
    answer: "I can guide you! First, click on the Loans tab in the navigation menu.",
    keywords: ['how', 'apply', 'loan'],
    screens: ['global', 'home'],
    elementId: null
  },
  // General / Fallback
  {
    id: 'general-help',
    question: 'How do I contact support?',
    answer: "You can reach our 24/7 support team at 1800-200-1947 or email customercare@idbi.co.in.",
    keywords: ['support', 'help', 'contact', 'call', 'email', 'agent'],
    screens: ['global'],
    elementId: null
  }
];

export const searchFAQ = (query, currentScreen) => {
  const normalizedQuery = query.toLowerCase();
  
  let matches = faqRegistry.filter(faq => 
    (faq.screens.includes(currentScreen) || faq.screens.includes('global')) &&
    faq.keywords.some(keyword => normalizedQuery.includes(keyword))
  );

  if (matches.length === 0) {
    matches = faqRegistry.filter(faq => 
      faq.keywords.some(keyword => normalizedQuery.includes(keyword))
    );
  }

  return matches.length > 0 ? matches[0] : null;
};

export const getSuggestedChips = (currentScreen) => {
  return faqRegistry
    .filter(faq => faq.screens.includes(currentScreen))
    .slice(0, 4);
};
