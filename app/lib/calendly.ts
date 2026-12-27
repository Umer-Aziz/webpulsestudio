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
  if (typeof window === "undefined") return;
  if (document.getElementById("pulse-booking-dialog")) return;
  const previous = document.activeElement as HTMLElement | null;
  const dialog = document.createElement("dialog");
  dialog.id = "pulse-booking-dialog";
  dialog.className = "pulse-booking-dialog";
  dialog.setAttribute("aria-labelledby", "pulse-booking-title");
  dialog.innerHTML = '<button type="button" class="pulse-booking-close" aria-label="Close booking">×</button><div class="pulse-booking-grid"><section class="pulse-booking-details"><p class="pulse-booking-brand">WEBPULSE STUDIO</p><h2 id="pulse-booking-title">Free Strategy Call</h2><p class="pulse-booking-meta">30 minutes · Online meeting</p><p>A free, no-pressure call to discuss your website goals, AI solutions and what we can build for you.</p><p class="pulse-booking-note">Choose a convenient date and time. Meeting details will be provided upon confirmation.</p></section><div class="pulse-booking-calendar"></div></div>';
  const url = new URL(CALENDLY_URL);
  url.searchParams.set("hide_event_type_details", "1");
  // Calendly's embed URL controls colors inside the cross-origin scheduler.
  url.searchParams.set("background_color", "111d32");
  url.searchParams.set("text_color", "f4f8ff");
  url.searchParams.set("primary_color", "69aaff");
  const iframe = document.createElement("iframe");
  iframe.src = url.toString();
  iframe.title = "Choose your strategy call date and time";
  dialog.querySelector(".pulse-booking-calendar")!.appendChild(iframe);
  dialog.querySelector("button")!.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { dialog.remove(); previous?.focus({preventScroll:true}); }, {once:true});
  document.body.appendChild(dialog);
  dialog.showModal();
}
