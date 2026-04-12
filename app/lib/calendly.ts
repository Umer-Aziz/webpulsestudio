// Update this URL once your Calendly account is set up
// e.g. https://calendly.com/webpulsestudio/strategy-call
export const CALENDLY_URL = "https://calendly.com/hello-webpulsestudio/free-strategy-call";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

export function openCalendly() {
  if (typeof window !== "undefined" && window.Calendly) {
    window.Calendly.initPopupWidget({ url: CALENDLY_URL });
  }
}
