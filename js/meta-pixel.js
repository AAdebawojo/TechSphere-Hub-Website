"use strict";
/* Meta Pixel with cookie consent.
   The pixel only loads after the visitor clicks "Accept".
   The choice is saved in this browser; "Cookie settings" in the footer reopens the banner. */
(function () {
  const PIXEL_ID = "2177406563749029";
  const STORAGE_KEY = "tsh-cookie-consent"; // "accepted" | "declined"
  const REGISTER_LINK = 'a[href*="forms.cloud.microsoft"], a[href*="forms.office.com"]';

  function readChoice() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }
  function saveChoice(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* storage unavailable: choice lasts for this page view only */
    }
  }

  function loadPixel() {
    if (window.fbq) return;
    /* Meta Pixel Code */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
    /* End Meta Pixel Code */
  }

  /* Lead event: every Register Now click (only sent if the pixel is loaded). */
  document.addEventListener("click", (e) => {
    const link = e.target.closest(REGISTER_LINK);
    if (link && window.fbq) {
      fbq("track", "Lead", { content_name: "January 2027 Boot Camps registration" });
    }
  });

  let banner;
  function hideBanner() {
    if (banner) banner.hidden = true;
  }
  function showBanner(focus) {
    if (!banner) {
      banner = document.createElement("section");
      banner.className = "cookie-banner";
      banner.setAttribute("aria-label", "Cookie consent");
      banner.innerHTML =
        '<p>We use cookies, including the Meta Pixel, to understand how visitors use this page and to measure our ads. ' +
        'Read our <a href="privacy_policy.html">Privacy Policy</a>.</p>' +
        '<div class="cookie-actions">' +
        '<button type="button" class="cookie-decline">Decline</button>' +
        '<button type="button" class="cookie-accept">Accept</button>' +
        "</div>";
      banner.querySelector(".cookie-accept").addEventListener("click", () => {
        saveChoice("accepted");
        hideBanner();
        loadPixel();
      });
      banner.querySelector(".cookie-decline").addEventListener("click", () => {
        const wasAccepted = readChoice() === "accepted";
        saveChoice("declined");
        hideBanner();
        if (wasAccepted && window.fbq) window.location.reload(); // unload the pixel
      });
      document.body.appendChild(banner);
    }
    banner.hidden = false;
    if (focus === true) banner.querySelector(".cookie-accept").focus({ preventScroll: true });
  }

  function init() {
    const choice = readChoice();
    if (choice === "accepted") loadPixel();
    else if (choice !== "declined") showBanner();
    document.querySelectorAll("[data-cookie-settings]").forEach((btn) =>
      btn.addEventListener("click", () => showBanner(true)),
    );
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
