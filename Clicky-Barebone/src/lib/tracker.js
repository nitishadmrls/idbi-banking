/**
 * SBI Analytics Tracker
 * Captures all user interactions (clicks, keypresses, scroll, navigation)
 * and stores them with structured metadata for AI-driven persona analysis.
 */

const STORAGE_KEY = 'sbi_analytics_events';

function generateSessionId() {
  if (typeof window === 'undefined') return '';
  let sessionId = sessionStorage.getItem('sbi_session_id');
  if (!sessionId) {
    sessionId = 'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    sessionStorage.setItem('sbi_session_id', sessionId);
  }
  return sessionId;
}

function getViewport() {
  if (typeof window === 'undefined') return 'unknown';
  const w = window.innerWidth;
  if (w < 768) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

function getTrackAttributes(element) {
  let el = element;
  const maxDepth = 10;
  let depth = 0;

  while (el && depth < maxDepth) {
    if (el.dataset && el.dataset.trackSection) {
      return {
        section: el.dataset.trackSection || '',
        category: el.dataset.trackCategory || '',
        action: el.dataset.trackAction || '',
        label: el.dataset.trackLabel || '',
        elementId: el.id || '',
        elementType: el.tagName?.toLowerCase() || '',
      };
    }
    el = el.parentElement;
    depth++;
  }

  return null;
}

function createEvent(eventType, trackData, extra = {}) {
  return {
    timestamp: new Date().toISOString(),
    event: eventType,
    section: trackData?.section || 'unknown',
    category: trackData?.category || 'unknown',
    action: trackData?.action || eventType,
    label: trackData?.label || '',
    element_id: trackData?.elementId || '',
    element_type: trackData?.elementType || '',
    page_url: typeof window !== 'undefined' ? window.location.pathname : '/',
    session_id: generateSessionId(),
    viewport: getViewport(),
    ...extra,
  };
}

function storeEvent(event) {
  if (typeof window === 'undefined') return;
  try {
    const events = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    events.push(event);
    // Keep max 5000 events to prevent storage overflow
    if (events.length > 5000) {
      events.splice(0, events.length - 5000);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch (e) {
    console.warn('Analytics storage error:', e);
  }
}

function handleClick(e) {
  const trackData = getTrackAttributes(e.target);
  if (trackData) {
    const event = createEvent('click', trackData, {
      text_content: e.target.textContent?.trim().substring(0, 100) || '',
    });
    storeEvent(event);
  }
}

function handleKeyDown(e) {
  // Only track Enter, Space, Tab, Escape and arrow keys on tracked elements
  const trackedKeys = ['Enter', ' ', 'Tab', 'Escape', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
  if (!trackedKeys.includes(e.key)) return;

  const trackData = getTrackAttributes(e.target);
  if (trackData) {
    const event = createEvent('keypress', trackData, {
      key_pressed: e.key,
    });
    storeEvent(event);
  }
}

let scrollTimeout = null;
let lastScrollSection = '';

function handleScroll() {
  if (scrollTimeout) clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    const scrollPercent = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    // Determine which section is currently in view
    const sections = document.querySelectorAll('[data-track-section]');
    let currentSection = '';
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight / 2 && rect.bottom > 0) {
        currentSection = section.dataset.trackSection;
      }
    });

    if (currentSection && currentSection !== lastScrollSection) {
      lastScrollSection = currentSection;
      const event = createEvent('scroll', {
        section: currentSection,
        category: 'scroll',
        action: 'section_view',
        label: currentSection,
        elementId: '',
        elementType: '',
      }, {
        scroll_percent: scrollPercent,
      });
      storeEvent(event);
    }
  }, 300);
}

let initialized = false;

export function initTracker() {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  // Log page view
  const pageViewEvent = createEvent('navigation', {
    section: 'page',
    category: 'navigation',
    action: 'page_view',
    label: document.title,
    elementId: '',
    elementType: '',
  });
  storeEvent(pageViewEvent);

  document.addEventListener('click', handleClick, { passive: true });
  document.addEventListener('keydown', handleKeyDown, { passive: true });
  window.addEventListener('scroll', handleScroll, { passive: true });
}

export function destroyTracker() {
  if (typeof window === 'undefined') return;
  document.removeEventListener('click', handleClick);
  document.removeEventListener('keydown', handleKeyDown);
  window.removeEventListener('scroll', handleScroll);
  initialized = false;
}

export function getEvents() {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function clearEvents() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

export function exportEvents() {
  const events = getEvents();
  const blob = new Blob([JSON.stringify(events, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sbi_analytics_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function getEventsSummary() {
  const events = getEvents();
  const summary = {
    total: events.length,
    bySection: {},
    byCategory: {},
    byAction: {},
    byEvent: {},
  };

  events.forEach((e) => {
    summary.bySection[e.section] = (summary.bySection[e.section] || 0) + 1;
    summary.byCategory[e.category] = (summary.byCategory[e.category] || 0) + 1;
    summary.byAction[e.action] = (summary.byAction[e.action] || 0) + 1;
    summary.byEvent[e.event] = (summary.byEvent[e.event] || 0) + 1;
  });

  return summary;
}
