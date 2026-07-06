'use client';

import { useState } from 'react';
import styles from './FAQModal.module.css';

const faqData = [
  {
    question: 'How do I register for IDBI Net Banking?',
    answer: 'You can register for IDBI Net Banking online by visiting the official IDBI Net Banking portal and clicking on "New User Registration". You will need your ATM card details and registered mobile number.',
  },
  {
    question: 'What are the current Home Loan interest rates?',
    answer: 'Our Home Loan interest rates currently start from 7.25% p.a. onwards. The final rate depends on your credit score and loan amount.',
  },
  {
    question: 'How can I block my lost Debit Card?',
    answer: 'You can block your debit card instantly by sending an SMS "BLOCK <CustomerID> <CardNo>" to 5676777 from your registered mobile number, or through the GO Mobile+ app.',
  },
  {
    question: 'What is the limit for IDBI GO Mobile transactions?',
    answer: 'The maximum limit for fund transfer using IDBI GO Mobile is ₹5,00,000 per day. For Quick Transfer without adding a beneficiary, the limit is ₹25,000 per transaction.',
  },
  {
    question: 'How to update my KYC details?',
    answer: 'You can update your KYC details online through Net Banking under the "Update KYC" section, via the GO Mobile+ app, or by visiting your home branch with valid ID and address proof.',
  }
];

export default function FAQModal({ isOpen, onClose }) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>Frequently Asked Questions</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close FAQ">
            &times;
          </button>
        </div>
        <div className={styles.modalBody}>
          <div className={styles.faqList}>
            {faqData.map((item, index) => (
              <div 
                key={index} 
                className={`${styles.faqItem} ${openIndex === index ? styles.faqItemOpen : ''}`}
              >
                <button 
                  className={styles.faqQuestion}
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  data-track-section="faq-modal"
                  data-track-category="accordion"
                  data-track-action="toggle_faq"
                  data-track-label={item.question}
                >
                  {item.question}
                  <span className={styles.faqIcon}>{openIndex === index ? '−' : '+'}</span>
                </button>
                <div className={styles.faqAnswer}>
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
