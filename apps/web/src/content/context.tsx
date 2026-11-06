'use client';

import * as React from 'react';
import type { en } from './en';

type ContentDictionary = typeof en;

const ContentContext = React.createContext<ContentDictionary | null>(null);

export interface ContentProviderProps {
  readonly content: ContentDictionary;
  readonly children: React.ReactNode;
}

export const ContentProvider = ({ content, children }: ContentProviderProps) => (
  <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
);

export const useContent = (): ContentDictionary => {
  const context = React.useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
