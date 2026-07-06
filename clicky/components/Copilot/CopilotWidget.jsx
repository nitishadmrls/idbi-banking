'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useCopilot } from './CopilotContext';
import { getSuggestedChips, searchFAQ } from './faqRegistry';
import styles from './CopilotWidget.module.css';

const SparklesIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 15l-1.4 3.1L14.5 19.5l3.1 1.4L19 24l1.4-3.1L23.5 19.5l-3.1-1.4L19 15zm-7 0L8.5 7.5 1 4l7.5-3.5L12 1l3.5 7.5L23 12l-7.5 3.5L12 15zm0-2.8l1.4-3.1L16.5 7.7l-3.1-1.4L12 3.2 10.6 6.3 7.5 7.7l3.1 1.4L12 12.2z" />
  </svg>
);

const MicIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5-3c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);

export default function CopilotWidget() {
  const { 
    isOpen, openPanel, closePanel, 
    currentScreen, highlightElement, startWalkthrough, 
    needsHelpPulse 
  } = useCopilot();

  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'What do you need help with?' }
  ]);
  const [isListening, setIsListening] = useState(false);
  const [callState, setCallState] = useState('idle'); // idle | dialing | connected | ended
  
  const chips = getSuggestedChips(currentScreen);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, callState]);

  const handleQuerySubmit = (query) => {
    if (!query.trim()) return;
    
    setMessages(prev => [...prev, { type: 'user', text: query }]);
    setInputQuery('');
    
    setTimeout(() => {
      const match = searchFAQ(query, currentScreen);
      if (match) {
        setMessages(prev => [...prev, { type: 'bot', text: match.answer }]);
        if (match.elementId) {
          highlightElement(match.elementId);
        }
      } else {
        setMessages(prev => [...prev, { 
          type: 'bot', 
          text: "I'm not sure about that. Here's what I can help with on this screen:" 
        }]);
      }
    }, 600);
  };

  const handleChipClick = (chip) => {
    if (chip.id === 'kyc-walkthrough' && currentScreen === 'loans') {
      startWalkthrough([
        { elementId: 'pan-upload-box', text: 'Upload your PAN card here. Tap to select from gallery.' },
        { elementId: 'aadhaar-upload-box', text: 'Next, upload your Aadhaar card.' },
        { elementId: 'kyc-submit-btn', text: 'Finally, click submit to complete verification.' }
      ]);
      return;
    }

    if (chip.id === 'cross-page-demo') {
      startWalkthrough([
        { elementId: 'subnav-loans', text: 'Click the Loans tab to proceed.' },
        { elementId: 'pan-upload-box', text: 'Upload your PAN card here. Tap to select from gallery.' },
        { elementId: 'aadhaar-upload-box', text: 'Next, upload your Aadhaar card.' },
        { elementId: 'kyc-submit-btn', text: 'Finally, click submit to complete verification.' }
      ]);
      return;
    }

    handleQuerySubmit(chip.question);
  };

  const toggleVoice = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      handleQuerySubmit("Why was this rejected?");
    }, 2000);
  };

  const handleCall = () => {
    setCallState('dialing');
    setTimeout(() => {
      setCallState('connected');
    }, 2000);
  };

  const endCall = () => {
    setCallState('ended');
    setTimeout(() => {
      setCallState('idle');
    }, 2000);
  };

  if (!isOpen) {
    return (
      <button 
        className={`${styles.floatingBtn} ${needsHelpPulse ? styles.pulse : ''}`}
        onClick={openPanel}
        id="copilot-trigger-btn"
      >
        <span className={styles.icon}><SparklesIcon /></span>
        <span className={styles.label}>Copilot Support</span>
      </button>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <div className={styles.headerTitle}>
          <span className={styles.icon}><SparklesIcon /></span>
          Copilot Support
        </div>
        <div className={styles.headerActions}>
          <button className={styles.iconBtn} onClick={handleCall} title="Call Support"><PhoneIcon /></button>
          <button className={styles.iconBtn} onClick={toggleVoice} title="Voice Input"><MicIcon /></button>
          <button className={styles.iconBtn} onClick={closePanel} title="Close"><CloseIcon /></button>
        </div>
      </div>
      
      {callState !== 'idle' ? (
        <div className={styles.callOverlay}>
          {callState === 'dialing' && (
            <div className={styles.callStateCenter}>
              <div className={`${styles.callAvatar} ${styles.pulsingAvatar}`}>
                <PhoneIcon />
              </div>
              <h3 className={styles.callTitle}>Dialing Support...</h3>
              <button className={styles.endCallBtn} onClick={endCall}>Cancel</button>
            </div>
          )}
          {callState === 'connected' && (
            <div className={styles.callStateCenter}>
              <div className={styles.callAvatar}>
                <span style={{fontSize: '32px'}}>👩‍💼</span>
              </div>
              <h3 className={styles.callTitle}>Connected to Priya</h3>
              <div className={styles.callTimer}>00:03</div>
              <button className={styles.endCallBtn} onClick={endCall}>End Call</button>
            </div>
          )}
          {callState === 'ended' && (
            <div className={styles.callStateCenter}>
              <div className={styles.callAvatar} style={{ background: '#49454F' }}>
                <PhoneIcon />
              </div>
              <h3 className={styles.callTitle}>Call Ended</h3>
              <p className={styles.callSubtitle}>Thank you for contacting IDBI Bank.</p>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className={styles.personaBanner}>
            Guiding you as: <strong>First-Time User</strong>
          </div>

          <div className={styles.chatArea}>
            {messages.map((msg, i) => (
              <div key={i} className={`${styles.message} ${styles[msg.type]}`}>
                {msg.text}
              </div>
            ))}
            {isListening && (
              <div className={`${styles.message} ${styles.bot}`}>
                <div className={styles.waveform}>Listening...</div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {chips.length > 0 && messages.length <= 2 && (
            <div className={styles.chipContainer}>
              {currentScreen === 'loans' && (
                <button 
                  className={styles.chip} 
                  onClick={() => handleChipClick({ id: 'kyc-walkthrough' })}
                >
                  Show me what to do
                </button>
              )}
              {chips.map(chip => (
                <button 
                  key={chip.id} 
                  className={styles.chip}
                  onClick={() => handleChipClick(chip)}
                >
                  {chip.question}
                </button>
              ))}
            </div>
          )}

          <div className={styles.inputArea}>
            <div className={styles.inputWrapper}>
              <input 
                type="text" 
                placeholder="Ask a question..."
                value={inputQuery}
                onChange={e => setInputQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleQuerySubmit(inputQuery)}
              />
              <button 
                className={styles.sendBtn}
                onClick={() => handleQuerySubmit(inputQuery)}
                disabled={!inputQuery.trim()}
                title="Send"
              >
                <SendIcon />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
