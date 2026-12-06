import type { CustomerPrivacy } from "./customer-privacy";

const measurementId = "G-TRN9M05P8C";

export function syncGoogleAnalytics(privacy: CustomerPrivacy) {
  const installed = document.getElementById("rozaya-google-analytics");
  if (!privacy.analyticsProcessingAllowed()) {
    // Removing the script would leave its navigation listeners running.
    if (installed) window.location.reload();
    return;
  }
  if (installed) return;

  const host = window as Window & { dataLayer?: unknown[] };
  const queue = (host.dataLayer ??= []);
  // Google consent commands use the gtag arguments-object queue format.
  function gtag(..._command: unknown[]) {
    queue.push(arguments);
  }
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", measurementId);
  const script = document.createElement("script");
  script.id = "rozaya-google-analytics";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}
