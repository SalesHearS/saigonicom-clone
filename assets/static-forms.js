(function () {
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || !form.getAttribute) return;
    var action = form.getAttribute("action") || "";
    if (action.indexOf("mailto:") !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    var lines = [];
    var fields = form.querySelectorAll("input, textarea, select");
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!el.name || el.disabled) continue;
      var type = (el.type || "").toLowerCase();
      if (type === "hidden" || type === "submit" || type === "button" || type === "file") continue;
      if ((type === "checkbox" || type === "radio") && !el.checked) continue;
      var val = (el.value || "").trim();
      if (!val) continue;
      lines.push(el.name + ": " + val);
    }
    var subject = encodeURIComponent("Lien he tu website Saigonicom");
    var body = encodeURIComponent(lines.join("\n"));
    window.location.href = "mailto:saigonicom@gmail.com?subject=" + subject + "&body=" + body;
  }, true);
})();
