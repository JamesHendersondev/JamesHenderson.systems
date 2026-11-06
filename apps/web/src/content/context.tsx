'use client';

import * as React from 'react';
import type { ContentDictionary } from './types';

interface ContentContextValue {
  readonly content: ContentDictionary;
  readonly locale: 'en' | 'de';
}

const ContentContext = React.createContext<ContentContextValue | null>(null);

export interface ContentProviderProps {
  readonly content: ContentDictionary;
  readonly locale: 'en' | 'de';
  readonly children: React.ReactNode;
}

export const ContentProvider = ({ content, locale, children }: ContentProviderProps) => {
  const value = React.useMemo(() => ({ content, locale }), [content, locale]);
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export const useContent = (): ContentDictionary => {
  const context = React.useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context.content;
};

export const useCurrentLocale = (): 'en' | 'de' => {
  const context = React.useContext(ContentContext);
  if (!context) {
    throw new Error('useCurrentLocale must be used within a ContentProvider');
  }
  return context.locale;
};
