export const getElementPosition = (elementId) => {
  if (typeof document === 'undefined') return null;
  
  const el = document.getElementById(elementId);
  if (!el) return null;

  const rect = el.getBoundingClientRect();
  
  return {
    top: rect.top + window.scrollY,
    left: rect.left + window.scrollX,
    width: rect.width,
    height: rect.height,
  };
};

export const scrollToElement = (elementId) => {
  if (typeof document === 'undefined') return;
  
  const el = document.getElementById(elementId);
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const absoluteTop = rect.top + window.scrollY;
  
  window.scrollTo({
    top: absoluteTop - 150, 
    behavior: 'smooth'
  });
};
