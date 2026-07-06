'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import styles from './PrototypeToast.module.css';

const ToastContext = createContext(null);

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, duration = 3000) => {
    const id = Date.now();
    setToast({ message, id });
    setTimeout(() => {
      setToast((current) => current?.id === id ? null : current);
    }, duration);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <div className={styles.toastContainer}>
          <div className={styles.toast}>
            <span className={styles.icon}>ℹ️</span>
            {toast.message}
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}
