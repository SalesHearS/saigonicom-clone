/*
 * Form liên hệ cho bản tĩnh của Saigonicom.
 *
 * - Kiểm tra dữ liệu: số điện thoại Việt Nam hợp lệ (bắt buộc khi form có ô điện thoại), email nếu có.
 * - Chặn bot: ô bẫy ẩn (honeypot), thời gian điền tối thiểu, trình duyệt tự động (webdriver).
 * - Gửi: nếu đã cấu hình SAIGONICOM_TRACKING.formEndpoint (trong assets/lead-tracking.js)
 *   thì gửi POST tới đó; nếu chưa, mở thư tới saigonicom@gmail.com như trước.
 * - Ghi nhận chuyển đổi "form_submit" qua window.saigonicomTrackLead (assets/lead-tracking.js)
 *   chỉ khi form hợp lệ và không bị coi là bot.
 */
(function () {
  var MIN_FILL_MS = 3000;
  var HONEYPOT_NAME = "website_url";
  var startedAt = {};

  // Trang tiếng Anh, Trung, Hàn (/en/, /zh/, /ko/): thông báo theo ngôn ngữ trang, nhận số điện thoại quốc tế.
  var LANG = ((document.documentElement.getAttribute("lang") || "vi").toLowerCase().split("-")[0]);
  var MSG = {
    vi: {
      bot: "Vui lòng kiểm tra lại thông tin rồi bấm gửi lần nữa.",
      phone: "Số điện thoại chưa đúng. Vui lòng nhập số di động 10 số hoặc số bàn 11 số.",
      email: "Email chưa đúng định dạng.",
      ok: "Cảm ơn bạn! Saigonicom sẽ gọi lại trong giờ làm việc.",
      fail: "Chưa gửi được. Bạn vui lòng gọi 0912 442 348 hoặc nhắn Zalo giúp Saigonicom.",
      mail: "Ứng dụng email sẽ mở để gửi thông tin. Nếu không mở được, bạn vui lòng gọi 0912 442 348 hoặc nhắn Zalo."
    },
    en: {
      bot: "Please check your details and press Send again.",
      phone: "Please enter a valid phone number with the country code, for example +91 98765 43210.",
      email: "Please check your email address.",
      ok: "Thank you! SAIGONICOM will contact you during business hours.",
      fail: "We could not send your request. Please call +84 912 442 348.",
      mail: "Your email app will open to send the details. If it does not open, please call +84 912 442 348."
    },
    zh: {
      bot: "请检查信息后再次点击提交。",
      phone: "请填写正确的电话号码（含国家区号），例如 +86 138 0013 8000。",
      email: "邮箱格式不正确，请检查。",
      ok: "谢谢！SAIGONICOM 将在工作时间与您联系。",
      fail: "提交失败，请直接致电 +84 912 442 348。",
      mail: "将打开您的邮件应用发送信息。如未打开，请致电 +84 912 442 348。"
    },
    ko: {
      bot: "입력 내용을 확인한 후 다시 보내기를 눌러 주세요.",
      phone: "국가번호를 포함한 전화번호를 정확히 입력해 주세요. 예: +82 10 1234 5678",
      email: "이메일 형식을 확인해 주세요.",
      ok: "감사합니다! SAIGONICOM이 업무 시간 내에 연락드리겠습니다.",
      fail: "전송되지 않았습니다. +84 912 442 348로 전화해 주세요.",
      mail: "이메일 앱이 열립니다. 열리지 않으면 +84 912 442 348로 전화해 주세요."
    }
  };
  var M = MSG[LANG] || MSG.vi;

  function isMailtoForm(form) {
    var action = (form.getAttribute && form.getAttribute("action")) || "";
    return action.indexOf("mailto:") === 0;
  }

  function formKey(form) {
    if (!form.__sgcKey) form.__sgcKey = "f" + Math.random().toString(36).slice(2);
    return form.__sgcKey;
  }

  function addHoneypot(form) {
    if (form.querySelector('input[name="' + HONEYPOT_NAME + '"]')) return;
    var wrap = document.createElement("div");
    wrap.setAttribute("aria-hidden", "true");
    wrap.style.cssText = "position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden";
    var input = document.createElement("input");
    input.type = "text";
    input.name = HONEYPOT_NAME;
    input.tabIndex = -1;
    input.autocomplete = "off";
    wrap.appendChild(input);
    form.appendChild(wrap);
  }

  function labelOf(el) {
    var t = el.getAttribute("aria-label") || el.getAttribute("placeholder") || el.name || "";
    if (el.type === "tel" || /minlength/i.test(el.name)) t = "Điện thoại";
    return t.replace(/\s*\.\.\..*$/, "").trim();
  }

  // Tên cột cố định gửi tới Google Sheet (xem docs/google-ads/form-google-sheet.gs).
  function keyOf(el) {
    var hint = ((el.getAttribute("aria-label") || "") + " " + (el.getAttribute("placeholder") || "") + " " + (el.name || "")).toLowerCase();
    var type = (el.type || "").toLowerCase();
    if (type === "tel" || /minlength|điện thoại|dien-thoai|phone/.test(hint)) return "dienThoai";
    if (type === "email" || /email/.test(hint)) return "email";
    if (el.tagName === "SELECT" || /nhu cầu|nhu-cau|dịch vụ|menu-/.test(hint)) return "nhuCau";
    if (el.tagName === "TEXTAREA" || /nội dung|textarea/.test(hint)) return "noiDung";
    if (/họ tên|ho-ten|your-name|text-106|text_1/.test(hint)) return "hoTen";
    return "khac";
  }

  function attribution() {
    try { return JSON.parse(sessionStorage.getItem("sgc_attr") || "{}"); } catch (e) { return {}; }
  }

  function normalizePhone(v) {
    return (v || "").replace(/[\s.\-()]/g, "").replace(/^\+84/, "0").replace(/^84(?=\d{9}$)/, "0");
  }

  function isVnPhone(v) {
    // Di động 10 số (03, 05, 07, 08, 09) hoặc số bàn 11 số (02x).
    return /^0(3|5|7|8|9)\d{8}$/.test(v) || /^02\d{9}$/.test(v);
  }

  // Số quốc tế: +mã nước và 7 đến 14 chữ số, hoặc số Việt Nam như trên.
  function isPhone(v) {
    if (LANG === "vi" || !MSG[LANG]) return isVnPhone(v);
    return isVnPhone(v) || /^\+[1-9]\d{6,14}$/.test(v) || /^00[1-9]\d{6,14}$/.test(v);
  }

  function normalizeAny(v) {
    if (LANG === "vi" || !MSG[LANG]) return normalizePhone(v);
    var s = (v || "").replace(/[\s.\-()]/g, "");
    return /^\+84/.test(s) ? s.replace(/^\+84/, "0") : s;
  }

  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v);
  }

  function findPhoneField(form) {
    var f = form.querySelector('input[type="tel"]');
    if (f) return f;
    var inputs = form.querySelectorAll("input");
    for (var i = 0; i < inputs.length; i++) {
      var hint = inputs[i].getAttribute("aria-label") || inputs[i].getAttribute("placeholder") || "";
      if (/điện thoại|dien thoai|phone/i.test(hint)) return inputs[i];
    }
    return null;
  }

  function showMessage(form, text, ok) {
    var box = form.querySelector(".sgc-form-msg");
    if (!box) {
      box = document.createElement("div");
      box.className = "sgc-form-msg";
      box.setAttribute("role", "status");
      box.style.cssText = "margin-top:10px;padding:8px 12px;border-radius:4px;font-size:14px";
      form.appendChild(box);
    }
    box.style.background = ok ? "#e8f5e9" : "#fdecea";
    box.style.color = ok ? "#1b5e20" : "#b71c1c";
    box.textContent = text;
  }

  function looksAutomated(form) {
    var hp = form.querySelector('input[name="' + HONEYPOT_NAME + '"]');
    if (hp && hp.value) return true;
    if (navigator.webdriver) return true;
    var t0 = startedAt[formKey(form)];
    return !t0 || Date.now() - t0 < MIN_FILL_MS;
  }

  function collect(form) {
    var lines = [], data = {};
    var fields = form.querySelectorAll("input, textarea, select");
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!el.name || el.disabled || el.name === HONEYPOT_NAME) continue;
      var type = (el.type || "").toLowerCase();
      if (type === "hidden" || type === "submit" || type === "button" || type === "file") continue;
      if ((type === "checkbox" || type === "radio") && !el.checked) continue;
      var val = (el.value || "").trim();
      if (!val) continue;
      var label = labelOf(el);
      var key = keyOf(el);
      data[key] = data[key] ? data[key] + " | " + val : val;
      lines.push(label + ": " + val);
    }
    data.trang = location.href;
    lines.push("Trang: " + location.href);
    var attr = attribution();
    for (var a in attr) data[a] = attr[a];
    data.website_url = "";
    return { lines: lines, data: data };
  }

  function init() {
    var forms = document.querySelectorAll("form");
    for (var i = 0; i < forms.length; i++) {
      if (isMailtoForm(forms[i])) addHoneypot(forms[i]);
    }
  }

  document.addEventListener("focusin", function (e) {
    var form = e.target && e.target.form;
    if (form && isMailtoForm(form)) {
      var k = formKey(form);
      if (!startedAt[k]) startedAt[k] = Date.now();
    }
  }, true);

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || !form.getAttribute || !isMailtoForm(form)) return;
    e.preventDefault();
    e.stopPropagation();

    if (looksAutomated(form)) {
      // Người thật điền quá nhanh (ví dụ tự điền) chỉ cần bấm gửi lại.
      showMessage(form, M.bot, false);
      if (!(form.querySelector('input[name="' + HONEYPOT_NAME + '"]') || {}).value) {
        startedAt[formKey(form)] = Date.now() - MIN_FILL_MS;
      }
      return;
    }

    var phoneField = findPhoneField(form);
    if (phoneField) {
      var phone = normalizeAny(phoneField.value);
      if (!isPhone(phone)) {
        showMessage(form, M.phone, false);
        phoneField.focus();
        return;
      }
      phoneField.value = phone;
    }
    var emails = form.querySelectorAll('input[type="email"], input[aria-label="Email"]');
    for (var j = 0; j < emails.length; j++) {
      var ev = (emails[j].value || "").trim();
      var required = emails[j].getAttribute("aria-required") === "true" || emails[j].getAttribute("data-required") === "true";
      if ((ev || (required && !phoneField)) && !isEmail(ev)) {
        showMessage(form, M.email, false);
        emails[j].focus();
        return;
      }
    }

    var payload = collect(form);
    var cfg = window.SAIGONICOM_TRACKING || {};
    if (typeof window.saigonicomTrackLead === "function") window.saigonicomTrackLead("form_submit");

    if (cfg.formEndpoint) {
      var body = new URLSearchParams();
      for (var k in payload.data) body.append(k, payload.data[k]);
      fetch(cfg.formEndpoint, { method: "POST", body: body, mode: "no-cors" })
        .then(function () {
          showMessage(form, M.ok, true);
          form.reset();
        })
        .catch(function () {
          showMessage(form, M.fail, false);
        });
      return;
    }

    var subject = encodeURIComponent("Lien he tu website Saigonicom");
    window.location.href = "mailto:saigonicom@gmail.com?subject=" + subject + "&body=" + encodeURIComponent(payload.lines.join("\n"));
    showMessage(form, M.mail, true);
  }, true);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
