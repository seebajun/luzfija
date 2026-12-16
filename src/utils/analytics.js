export const GA_MEASUREMENT_ID = "G-2LTRMBNJ3B";

function canTrack() {
  if (typeof window === "undefined") return false;
  if (
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
  ) {
    return false;
  }
  return typeof window.gtag === "function";
}

export function trackPageView(pagePath) {
  if (!canTrack()) return;
  window.gtag("event", "page_view", {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(eventName, params = {}) {
  if (!canTrack()) return;
  window.gtag("event", eventName, params);
}
