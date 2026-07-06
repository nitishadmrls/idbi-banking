'use client';

import { useState } from 'react';
import styles from './FloatingElements.module.css';

const socialIcons = [
  { id: 'fl-pinterest', icon: '📌', label: 'Pinterest' },
  { id: 'fl-linkedin', icon: '💼', label: 'LinkedIn' },
  { id: 'fl-facebook', icon: '📘', label: 'Facebook' },
  { id: 'fl-youtube', icon: '▶️', label: 'YouTube' },
  { id: 'fl-twitter', icon: '𝕏', label: 'X (Twitter)' },
  { id: 'fl-instagram', icon: '📷', label: 'Instagram' },
  { id: 'fl-quora', icon: 'Q', label: 'Quora' },
];

const utilityIcons = [
  { id: 'fl-locate', icon: '📍', label: 'Locate Branch/ATM' },
  { id: 'fl-call', icon: '📞', label: 'Contact Center' },
  { id: 'fl-mail', icon: '✉️', label: 'Contact Us' },
  { id: 'fl-chatbot', icon: '🤖', label: 'Ask SIA Chatbot' },
];

export default function FloatingElements() {
  const [language, setLanguage] = useState('English');

  return (
    <>
      {/* Social Media Strip (Bottom Left) */}
      <div
        className={styles.socialStrip}
        data-track-section="floating"
        data-track-category="social"
      >
        {socialIcons.map((social) => (
          <a
            key={social.id}
            href="#"
            className={styles.socialIcon}
            title={social.label}
            data-track-section="floating"
            data-track-category="social"
            data-track-action="click_floating_social"
            data-track-label={social.label}
            id={social.id}
            onClick={(e) => e.preventDefault()}
            aria-label={social.label}
          >
            {social.icon}
          </a>
        ))}
      </div>

      {/* Utility Strip (Bottom Right) */}
      <div
        className={styles.utilityStrip}
        data-track-section="floating"
        data-track-category="utility"
      >
        {utilityIcons.map((util) => (
          <a
            key={util.id}
            href="#"
            className={styles.utilityIcon}
            title={util.label}
            data-track-section="floating"
            data-track-category="utility"
            data-track-action="click_floating_utility"
            data-track-label={util.label}
            id={util.id}
            onClick={(e) => e.preventDefault()}
            aria-label={util.label}
          >
            {util.icon}
          </a>
        ))}
      </div>

      {/* Language Selector */}
      <div
        className={styles.languageSelector}
        data-track-section="floating"
        data-track-category="language"
      >
        <span className={styles.langGlobe}>🌐</span>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className={styles.langSelect}
          data-track-section="floating"
          data-track-category="language"
          data-track-action="change_language"
          data-track-label="Language Selector"
          id="language-selector"
        >
          <option value="English">English</option>
          <option value="Hindi">हिंदी</option>
        </select>
      </div>
    </>
  );
}
