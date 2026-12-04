'use client';

import { useReportWebVitals } from 'next/web-vitals';

export const WebVitals = () => {
  useReportWebVitals((metric) => {
    const payload = {
      name: metric.name,
      value: metric.value,
      rating: metric.rating ?? 'good',
      delta: metric.delta ?? metric.value,
      id: metric.id,
      page: typeof window !== 'undefined' ? window.location.pathname : '/',
      timestamp: Date.now(),
    };

    const body = JSON.stringify(payload);
    const url = '/api/vitals';

    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      navigator.sendBeacon(url, body);
    } else {
      fetch(url, { body, method: 'POST', keepalive: true }).catch(() => undefined);
    }
  });

  return null;
};
