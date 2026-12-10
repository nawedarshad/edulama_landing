const EVENT_HISTORY_KEY = 'edulama_funnel_events';

export interface AnalyticsEvent {
  event: string;
  timestamp: string;
  [key: string]: unknown;
}

declare global {
  interface Window {
    dataLayer?: AnalyticsEvent[];
  }
}

export function trackEvent(
  eventName: string,
  payload: Record<string, unknown> = {}
): AnalyticsEvent {
  const entry: AnalyticsEvent = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(entry);

    try {
      const existing = JSON.parse(
        sessionStorage.getItem(EVENT_HISTORY_KEY) || '[]'
      ) as AnalyticsEvent[];
      existing.push(entry);
      sessionStorage.setItem(EVENT_HISTORY_KEY, JSON.stringify(existing.slice(-30)));
    } catch {
      // Ignore storage errors
    }
  }

  return entry;
}
