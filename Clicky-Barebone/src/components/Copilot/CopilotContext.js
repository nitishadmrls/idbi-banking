'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { getElementPosition, scrollToElement } from './domHighlight';
import styles from './Copilot.module.css';

const CopilotContext = createContext();

export const useCopilot = () => useContext(CopilotContext);

export const CopilotProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('global');
  const [activeHighlightId, setActiveHighlightId] = useState(null);
  const [walkthroughSteps, setWalkthroughSteps] = useState([]);
  const [currentWalkthroughIndex, setCurrentWalkthroughIndex] = useState(-1);
  const [needsHelpPulse, setNeedsHelpPulse] = useState(false);
  
  const clickCount = useRef(0);
  const idleTimeout = useRef(null);

  // Auto-advance walkthrough when the active element is clicked
  useEffect(() => {
    if (!activeHighlightId) return;

    const handleGlobalClick = (e) => {
      const el = document.getElementById(activeHighlightId);
      if (el && el.contains(e.target)) {
        // The user clicked the highlighted element! Advance the walkthrough.
        // Use a small delay to allow any native click actions (like routing) to process
        setTimeout(() => {
          nextWalkthroughStepRef.current();
        }, 100);
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener('click', handleGlobalClick);
    }, 500);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleGlobalClick);
    };
  }, [activeHighlightId]);

  // We need a ref to the latest nextWalkthroughStep function for the event listener
  const nextWalkthroughStepRef = useRef();

  // Track Idle Time
  useEffect(() => {
    const resetIdleTimer = () => {
      clearTimeout(idleTimeout.current);
      idleTimeout.current = setTimeout(() => {
        setNeedsHelpPulse(true);
      }, 15000);
    };

    window.addEventListener('mousemove', resetIdleTimer);
    window.addEventListener('keydown', resetIdleTimer);
    window.addEventListener('click', () => {
      resetIdleTimer();
      clickCount.current += 1;
      if (clickCount.current >= 3) {
        setNeedsHelpPulse(true);
      }
      setTimeout(() => { clickCount.current = 0; }, 2000);
    });

    resetIdleTimer();
    return () => {
      clearTimeout(idleTimeout.current);
      window.removeEventListener('mousemove', resetIdleTimer);
      window.removeEventListener('keydown', resetIdleTimer);
      window.removeEventListener('click', resetIdleTimer);
    };
  }, []);

  const openPanel = () => {
    setIsOpen(true);
    setNeedsHelpPulse(false);
  };

  const closePanel = () => {
    setIsOpen(false);
    clearHighlight();
  };

  const highlightElement = (elementId) => {
    if (!elementId) {
      clearHighlight();
      return;
    }
    setActiveHighlightId(elementId);
    scrollToElement(elementId);
  };

  const clearHighlight = () => {
    setActiveHighlightId(null);
    setWalkthroughSteps([]);
    setCurrentWalkthroughIndex(-1);
  };

  const startWalkthrough = (steps) => {
    setWalkthroughSteps(steps);
    setCurrentWalkthroughIndex(0);
    setIsOpen(false);
    highlightElement(steps[0].elementId);
  };

  const nextWalkthroughStep = () => {
    if (currentWalkthroughIndex < walkthroughSteps.length - 1) {
      const nextIdx = currentWalkthroughIndex + 1;
      setCurrentWalkthroughIndex(nextIdx);
      highlightElement(walkthroughSteps[nextIdx].elementId);
    } else {
      clearHighlight();
    }
  };

  useEffect(() => {
    nextWalkthroughStepRef.current = nextWalkthroughStep;
  }, [nextWalkthroughStep]);

  return (
    <CopilotContext.Provider value={{
      isOpen, openPanel, closePanel,
      currentScreen, setCurrentScreen,
      activeHighlightId, highlightElement, clearHighlight,
      walkthroughSteps, currentWalkthroughIndex, startWalkthrough, nextWalkthroughStep,
      needsHelpPulse
    }}>
      {children}
      <HighlightOverlay 
        activeElementId={activeHighlightId} 
        walkthroughStep={walkthroughSteps[currentWalkthroughIndex]}
        onNext={nextWalkthroughStep}
      />
    </CopilotContext.Provider>
  );
};

const HighlightOverlay = ({ activeElementId, walkthroughStep, onNext }) => {
  const [targetPos, setTargetPos] = useState(null);
  const [cursorPos, setCursorPos] = useState(null);
  const [isMoving, setIsMoving] = useState(false);

  const realMousePos = useRef({ 
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, 
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      realMousePos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!activeElementId) {
      setTargetPos(null);
      setCursorPos(null);
      setIsMoving(false);
      return;
    }

    // Start at real mouse pos immediately
    setCursorPos({ top: realMousePos.current.y, left: realMousePos.current.x });
    setIsMoving(false);

    const updatePosition = () => {
      const position = getElementPosition(activeElementId);
      setTargetPos(position);
      // Once target is known, start moving
      setTimeout(() => {
        setCursorPos({
          top: position.top + position.height / 2,
          left: position.left + position.width / 2
        });
        setIsMoving(true);
      }, 50);
    };

    updatePosition();
    
    // We only need to listen to resize/scroll to update the target position
    const updateTargetPosition = () => {
      const position = getElementPosition(activeElementId);
      setTargetPos(position);
    };

    window.addEventListener('resize', updateTargetPosition);
    window.addEventListener('scroll', updateTargetPosition);
    const interval = setInterval(updateTargetPosition, 500);

    return () => {
      window.removeEventListener('resize', updateTargetPosition);
      window.removeEventListener('scroll', updateTargetPosition);
      clearInterval(interval);
    };
  }, [activeElementId]);

  useEffect(() => {
    // Keep cursor attached to target if it moves (e.g. from scrolling)
    if (isMoving && targetPos) {
      setCursorPos({
        top: targetPos.top + targetPos.height / 2,
        left: targetPos.left + targetPos.width / 2
      });
    }
  }, [targetPos, isMoving]);

  if (!cursorPos) return null;

  return (
    <div 
      className={`${styles.guideCursor} ${isMoving ? styles.moving : ''}`}
      style={{
        top: cursorPos.top,
        left: cursorPos.left,
      }}
    >
      <svg width="28" height="32" viewBox="0 0 28 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(2px 4px 8px rgba(0,0,0,0.2))', transform: 'translate(-50%, -50%)' }}>
        <path d="M2.38125 1.14441L9.12328 27.5029C9.40058 28.5866 10.9632 28.6657 11.3653 27.6163L15.8291 15.9686L26.7909 10.3662C27.7779 9.86178 27.5645 8.35824 26.4839 8.20451L1.8797 4.70617C0.840733 4.55845 0.207865 3.51351 0.449646 2.50259C0.669862 1.58189 1.62413 0.941659 2.55283 1.10091L2.38125 1.14441Z" fill="#7FA98E" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>

      {walkthroughStep && isMoving && (
        <div className={styles.walkthroughTooltip}>
          <div className={styles.tooltipContent}>
            {walkthroughStep.text}
          </div>
          <button className={styles.tooltipNext} onClick={onNext}>
            Next &rarr;
          </button>
        </div>
      )}
    </div>
  );
};
