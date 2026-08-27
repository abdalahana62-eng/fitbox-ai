'use client';

import { ReactNode, useEffect } from 'react';
import { useLanguage } from '@/hooks';

export function Providers({ children }: { children: ReactNode }) {
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  return <>{children}</>;
}