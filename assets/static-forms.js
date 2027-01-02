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

  // Báo lỗi ngay dưới ô sai, tô viền đỏ, rồi cuộn ô đó vào giữa màn hình (né thanh menu dính và thanh nút dưới đáy điện thoại).
  function clearErrors(form) {
    var old = form.querySelectorAll(".sgc-field-err");
    for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    var bad = form.querySelectorAll(".sgc-invalid");
    for (var j = 0; j < bad.length; j++) { bad[j].classList.remove("sgc-invalid"); bad[j].removeAttribute("aria-invalid"); }
  }

  function markField(el, text) {
    el.classList.add("sgc-invalid");
    el.setAttribute("aria-invalid", "true");
    var note = document.createElement("div");
    note.className = "sgc-field-err";
    note.setAttribute("role", "alert");
    note.style.cssText = "display:inline-block;background:#fff;color:#b71c1c;border:1px solid #f5c2c0;border-radius:6px;padding:3px 10px;font-size:14px;line-height:1.4;margin:6px 0 0;font-weight:600";
    note.textContent = text;
    var wrap = el.closest(".wpcf7-form-control-wrap") || el;
    wrap.parentNode.insertBefore(note, wrap.nextSibling);
    el.addEventListener("input", function once() {
      el.classList.remove("sgc-invalid"); el.removeAttribute("aria-invalid");
      if (note.parentNode) note.parentNode.removeChild(note);
      el.removeEventListener("input", once); el.removeEventListener("change", once);
    });
    el.addEventListener("change", function () { el.dispatchEvent(new Event("input")); }, { once: true });
  }

  function goTo(el) {
    try { el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { el.scrollIntoView(); }
    setTimeout(function () { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }, 350);
  }

  function fieldName(el) {
    var lab = el.closest("label");
    var t = lab ? lab.textContent : (el.getAttribute("aria-label") || el.getAttribute("placeholder") || "");
    return t.replace(/\(\*\)|\*|\.\.\..*$|VD:.*$/g, "").replace(/\s+/g, " ").trim() || "Thông tin này";
  }

  function isEmptyRequired(el) {
    if (!(el.required || el.getAttribute("aria-required") === "true")) return false;
    var v = (el.value || "").trim();
    if (el.tagName === "SELECT") return !v || /^-+\s|lựa chọn/i.test(v) && el.selectedIndex === 0;
    if (el.type === "checkbox") return !el.checked;
    return !v;
  }

  // Trả về true nếu form có lỗi (đã báo và cuộn tới ô lỗi đầu tiên).
  function validate(form, phoneField) {
    clearErrors(form);
    var first = null, count = 0;
    var fields = form.querySelectorAll("input, textarea, select");
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i], type = (el.type || "").toLowerCase();
      if (el.disabled || type === "hidden" || type === "submit" || el.name === HONEYPOT_NAME) continue;
      var msg = "";
      if (isEmptyRequired(el)) msg = "Vui lòng nhập " + fieldName(el).toLowerCase() + ".";
      else if (el === phoneField && !(el.value || "").trim()) msg = "Vui lòng nhập số điện thoại.";
      else if (el === phoneField && !isVnPhone(normalizePhone(el.value))) msg = "Số điện thoại chưa đúng: di động 10 số hoặc số bàn 11 số.";
      else if ((type === "email" || el.getAttribute("aria-label") === "Email") && (el.value || "").trim() && !isEmail(el.value.trim())) msg = "Email chưa đúng định dạng.";
      if (msg) { markField(el, msg); count++; if (!first) first = el; }
    }
    if (!first) return false;
    showMessage(form, count > 1 ? "Còn " + count + " ô chưa đúng, Saigonicom đã đánh dấu đỏ bên trên." : "Còn 1 ô chưa đúng, Saigonicom đã đánh dấu đỏ bên trên.", false);
    goTo(first);
    return true;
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

    var phoneField = findPhoneField(form);
    if (validate(form, phoneField)) return;
    if (looksAutomated(form)) {
      // Người thật điền quá nhanh (ví dụ tự điền) chỉ cần bấm gửi lại.
      showMessage(form, "Vui lòng kiểm tra lại thông tin rồi bấm gửi lần nữa.", false);
      goTo(form.querySelector(".sgc-form-msg"));
      if (!(form.querySelector('input[name="' + HONEYPOT_NAME + '"]') || {}).value) {
        startedAt[formKey(form)] = Date.now() - MIN_FILL_MS;
      }
      return;
    }

    if (phoneField) phoneField.value = normalizePhone(phoneField.value);

    var payload = collect(form);
    var cfg = window.SAIGONICOM_TRACKING || {};
    // Chỉ tính chuyển đổi "gửi form" khi thông tin đã gửi tới Google Sheet (hoặc đã mở email).
    function trackSent() {
      if (typeof window.saigonicomTrackLead === "function") window.saigonicomTrackLead("form_submit");
    }

    if (cfg.formEndpoint) {
      var body = new URLSearchParams();
      for (var k in payload.data) body.append(k, payload.data[k]);
      fetch(cfg.formEndpoint, { method: "POST", body: body, mode: "no-cors" })
        .then(function () {
          trackSent();
          showMessage(form, "Cảm ơn bạn! Saigonicom sẽ gọi lại trong giờ làm việc.", true);
          form.reset();
        })
        .catch(function () {
          showMessage(form, "Chưa gửi được. Bạn vui lòng gọi 0912 442 348 hoặc nhắn Zalo giúp Saigonicom.", false);
        });
      return;
    }

    trackSent();
    var subject = encodeURIComponent("Lien he tu website Saigonicom");
    window.location.href = "mailto:saigonicom@gmail.com?subject=" + subject + "&body=" + encodeURIComponent(payload.lines.join("\n"));
    showMessage(form, "Ứng dụng email sẽ mở để gửi thông tin. Nếu không mở được, bạn vui lòng gọi 0912 442 348 hoặc nhắn Zalo.", true);
  }, true);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
