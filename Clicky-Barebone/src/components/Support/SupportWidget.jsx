'use client';

import { useState } from 'react';
import styles from './SupportWidget.module.css';

export default function SupportWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [callState, setCallState] = useState('idle'); // idle | dialing | connected | ended

  const handleCall = () => {
    setCallState('dialing');
    
    // Simulate dialing delay
    setTimeout(() => {
      setCallState('connected');
    }, 2000);
  };

  const endCall = () => {
    setCallState('ended');
    setTimeout(() => {
      setCallState('idle');
      setIsOpen(false);
    }, 2000);
  };

  return (
    <div className={styles.widgetContainer}>
      {isOpen && (
        <div className={styles.widgetPanel}>
          <div className={styles.panelHeader}>
            <h4>IDBI Bank Customer Support</h4>
            <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>&times;</button>
          </div>
          <div className={styles.panelBody}>
            {callState === 'idle' && (
              <div className={styles.idleState}>
                <p>Need help? Connect with our support team.</p>
                <button 
                  className={styles.callBtn} 
                  onClick={handleCall}
                  data-track-section="support-widget"
                  data-track-category="call"
                  data-track-action="start_call"
                >
                  <span className={styles.phoneIcon}>📞</span> Request a Call
                </button>
              </div>
            )}
            
            {callState === 'dialing' && (
              <div className={styles.dialingState}>
                <div className={styles.pulsingIcon}>📞</div>
                <p>Dialing...</p>
                <button className={styles.endCallBtn} onClick={endCall}>Cancel</button>
              </div>
            )}

            {callState === 'connected' && (
              <div className={styles.connectedState}>
                <div className={styles.agentAvatar}>👩‍💼</div>
                <p>Connected to <strong>Priya</strong></p>
                <div className={styles.callTimer}>00:03</div>
                <button 
                  className={styles.endCallBtn} 
                  onClick={endCall}
                  data-track-section="support-widget"
                  data-track-category="call"
                  data-track-action="end_call"
                >
                  End Call
                </button>
              </div>
            )}

            {callState === 'ended' && (
              <div className={styles.endedState}>
                <p>Call Ended.</p>
                <p className={styles.smallText}>Thank you for contacting IDBI Bank.</p>
              </div>
            )}
          </div>
        </div>
      )}

      <button 
        className={`${styles.floatingBubble} ${isOpen ? styles.bubbleHidden : ''}`}
        onClick={() => setIsOpen(true)}
        data-track-section="support-widget"
        data-track-category="widget"
        data-track-action="open_widget"
      >
        <span className={styles.chatIcon}>🎧</span>
      </button>
    </div>
  );
}
