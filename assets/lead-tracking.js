/*
 * Đo chuyển đổi cho Google Ads / GA4 trên bản tĩnh của Saigonicom.
 *
 * CHƯA BẬT: chỉ chạy khi có ID thật. Khi có, điền vào SAIGONICOM_TRACKING bên dưới:
 *   ga4Id        Mã đo lường GA4, dạng "G-XXXXXXXXXX"
 *   adsId        Mã Google Ads, dạng "AW-XXXXXXXXXX"
 *   adsLabels    Nhãn chuyển đổi Google Ads cho từng hành động (lấy trong Google Ads > Mục tiêu > Chuyển đổi)
 *   formEndpoint Địa chỉ nhận form (Google Apps Script, Formspree...). Để trống thì form mở email như cũ.
 *
 * Hành động được tính là khách thật liên hệ:
 *   phone_click     bấm số hotline (tel:)
 *   zalo_click      bấm Chat Zalo (zalo.me)
 *   messenger_click bấm Messenger
 *   sms_click       bấm Nhắn tin SMS
 *   form_submit     gửi form hợp lệ (gọi từ assets/static-forms.js)
 *
 * Không ghi chuyển đổi khi trình duyệt là bot tự động (navigator.webdriver) và
 * mỗi loại hành động chỉ ghi 1 lần mỗi phiên, để số liệu Smart Bidding không bị thổi phồng.
 */
window.SAIGONICOM_TRACKING = window.SAIGONICOM_TRACKING || {
  ga4Id: "",
  adsId: "",
  adsLabels: {
    phone_click: "",
    zalo_click: "",
    messenger_click: "",
    sms_click: "",
    form_submit: ""
  },
  formEndpoint: ""
};

(function () {
  var cfg = window.SAIGONICOM_TRACKING;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var enabled = !!(cfg.ga4Id || cfg.adsId);

  if (enabled) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.adsId || cfg.ga4Id);
    document.head.appendChild(s);
    window.gtag = window.gtag || gtag;
    window.gtag("js", new Date());
    if (cfg.ga4Id) window.gtag("config", cfg.ga4Id);
    if (cfg.adsId) window.gtag("config", cfg.adsId);
  }

  var sent = {};
  function alreadySent(action) {
    try {
      if (sessionStorage.getItem("sgc_" + action)) return true;
      sessionStorage.setItem("sgc_" + action, "1");
      return false;
    } catch (e) {
      if (sent[action]) return true;
      sent[action] = true;
      return false;
    }
  }

  window.saigonicomTrackLead = function (action) {
    if (navigator.webdriver) return;
    window.dataLayer.push({ event: "saigonicom_lead", lead_action: action, page_path: location.pathname });
    if (!enabled || alreadySent(action)) return;
    if (cfg.ga4Id) window.gtag("event", "generate_lead", { lead_action: action });
    var label = cfg.adsLabels && cfg.adsLabels[action];
    if (cfg.adsId && label) window.gtag("event", "conversion", { send_to: cfg.adsId + "/" + label });
  };

  function actionFor(href) {
    if (!href) return null;
    if (href.indexOf("tel:") === 0) return "phone_click";
    if (href.indexOf("sms:") === 0) return "sms_click";
    if (/zalo\.me\//i.test(href)) return "zalo_click";
    if (/(m\.me|messenger\.com)\//i.test(href)) return "messenger_click";
    return null;
  }

  document.addEventListener("click", function (e) {
    var el = e.target;
    while (el && el.tagName !== "A") el = el.parentElement;
    if (!el) return;
    var action = actionFor(el.getAttribute("href"));
    if (action) window.saigonicomTrackLead(action);
  }, true);
})();
