'use client';

import { useEffect } from 'react';
import { useShopSettings } from '@/lib/store';

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const fetchSettings = useShopSettings((state) => state.fetchSettings);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  return <>{children}</>;
}
