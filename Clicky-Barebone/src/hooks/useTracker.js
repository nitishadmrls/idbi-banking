'use client';

import { useEffect } from 'react';
import { initTracker, destroyTracker } from '@/lib/tracker';

export default function useTracker() {
  useEffect(() => {
    initTracker();
    return () => destroyTracker();
  }, []);
}
