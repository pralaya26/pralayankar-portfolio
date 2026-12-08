import { useEffect } from 'react';

const Analytics = () => {
  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
    if (!measurementId || !measurementId.startsWith('G-')) return;
    if (document.querySelector(`script[data-ga-id="${measurementId}"]`)) return;

    type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    const analyticsWindow = window as AnalyticsWindow;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    script.dataset.gaId = measurementId;
    document.head.appendChild(script);

    const bootstrap = document.createElement('script');
    bootstrap.text = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', '${measurementId}', { anonymize_ip: true });`;
    analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
    analyticsWindow.gtag = (...args) => analyticsWindow.dataLayer?.push(args);
    document.head.appendChild(bootstrap);
  }, []);
  return null;
};

export default Analytics;
