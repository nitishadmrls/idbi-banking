'use client';

import { useState } from 'react';
import styles from './ApplicationModal.module.css';

export default function ApplicationModal({ isOpen, onClose, productName }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', mobile: '', pan: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/cards/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          mobile: formData.mobile,
          pan: formData.pan,
          product: productName
        })
      });

      if (res.ok) {
        setStep(2);
      } else {
        alert('Application failed. Please try again.');
      }
    } catch (err) {
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setFormData({ name: '', mobile: '', pan: '' });
    onClose();
  };

  return (
    <div className={styles.modalOverlay} onClick={handleClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>Apply for {productName}</h2>
          <button className={styles.closeBtn} onClick={handleClose} aria-label="Close modal">&times;</button>
        </div>

        <div className={styles.modalBody}>
          {step === 1 ? (
            <form onSubmit={handleSubmit} className={styles.applyForm}>
              <p className={styles.formDesc}>Please provide your details to check eligibility.</p>
              
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  data-track-section="application-modal"
                  data-track-category="form"
                  data-track-action="type_name"
                  data-track-label={productName}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Mobile Number</label>
                <input 
                  type="tel" 
                  required 
                  pattern="[0-9]{10}"
                  placeholder="10 digit number"
                  value={formData.mobile}
                  onChange={e => setFormData({...formData, mobile: e.target.value})}
                  data-track-section="application-modal"
                  data-track-category="form"
                  data-track-action="type_mobile"
                  data-track-label={productName}
                />
              </div>

              <div className={styles.formGroup}>
                <label>PAN Number</label>
                <input 
                  type="text" 
                  required 
                  placeholder="ABCDE1234F"
                  value={formData.pan}
                  onChange={e => setFormData({...formData, pan: e.target.value.toUpperCase()})}
                  data-track-section="application-modal"
                  data-track-category="form"
                  data-track-action="type_pan"
                  data-track-label={productName}
                />
              </div>

              <button 
                type="submit" 
                className={styles.submitBtn}
                disabled={isSubmitting}
                data-track-section="application-modal"
                data-track-category="form"
                data-track-action="submit_application"
                data-track-label={productName}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          ) : (
            <div className={styles.successState}>
              <div className={styles.successIcon}>✓</div>
              <h3>Application Submitted!</h3>
              <p>Thank you for applying for the <strong>{productName}</strong>.</p>
              <p>Our representative will contact you shortly on {formData.mobile}.</p>
              <button 
                className={styles.submitBtn} 
                onClick={handleClose}
                data-track-section="application-modal"
                data-track-category="form"
                data-track-action="close_success"
                data-track-label={productName}
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
