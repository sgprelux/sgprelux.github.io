/* Shared footer for all public pages. Place <div id="site-footer"></div> and load this script. */
(function () {
  var host = document.getElementById("site-footer");
  if (!host) return;
  var s = document.currentScript;
  var base = s && s.src ? s.src.replace(/footer\.js(\?.*)?$/, "") : "/";

  var css =
    ".sf{background:#191919;color:#cfcfca;padding:36px 20px 28px;text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}" +
    ".sf-in{max-width:560px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:14px}" +
    ".sf-logo{width:48px;height:48px;border-radius:50%;background:#2c2c2a;color:#e8e8e4;display:flex;align-items:center;justify-content:center;font-weight:500;font-size:16px;overflow:hidden}" +
    ".sf-logo img{width:100%;height:100%;object-fit:cover}" +
    ".sf-tag{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#8f8f8a}" +
    ".sf-row{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 18px;font-size:13px}" +
    ".sf-row a{color:#e8e8e4;text-decoration:none;letter-spacing:.04em}" +
    ".sf-row a:hover{text-decoration:underline}" +
    ".sf-legal a{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#cfcfca}" +
    ".sf-sep{color:#55554f}" +
    ".sf-copy{font-size:12px;color:#6f6f6a;margin-top:4px}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var year = new Date().getFullYear();
  host.innerHTML =
    '<footer class="sf"><div class="sf-in">' +
    '<div class="sf-logo"><img id="sf-img" src="' + base + 'logo.png" alt=""><span id="sf-ini" hidden>SP</span></div>' +
    '<div class="sf-tag">Pre-loved luxury &middot; Singapore</div>' +
    '<div class="sf-row">' +
    '<a id="sf-tg" href="https://t.me/sgprelux" target="_blank" rel="noopener">Telegram &middot; @sgprelux</a>' +
    '<a id="sf-ig" href="https://instagram.com/sgprelux" target="_blank" rel="noopener">Instagram &middot; @sgprelux</a>' +
    "</div>" +
    '<div class="sf-row sf-legal">' +
    '<a href="' + base + 'privacy.html">Privacy Policy</a><span class="sf-sep">|</span>' +
    '<a href="' + base + 'terms.html">Terms</a><span class="sf-sep">|</span>' +
    '<a href="' + base + 'disclaimer.html">Disclaimer</a>' +
    "</div>" +
    '<div class="sf-copy">&copy; ' + year + " sgprelux. All rights reserved.</div>" +
    "</div></footer>";

  var img = document.getElementById("sf-img");
  img.onerror = function () {
    img.remove();
    document.getElementById("sf-ini").hidden = false;
  };

  function handleFromUrl(u) {
    var m = String(u || "").replace(/\/+$/, "").match(/([^\/?#]+)(?:[?#].*)?$/);
    return m ? m[1] : "";
  }

  fetch(base + "admin.json?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { if (!r.ok) throw new Error("bad"); return r.json(); })
    .then(function (cfg) {
      if (cfg.channel) {
        var tg = document.getElementById("sf-tg");
        tg.href = "https://t.me/" + encodeURIComponent(cfg.channel);
        tg.textContent = "Telegram · @" + cfg.channel;
      }
      if (cfg.instagram) {
        var ig = document.getElementById("sf-ig");
        ig.href = cfg.instagram;
        var h = handleFromUrl(cfg.instagram);
        if (h) ig.textContent = "Instagram · @" + h;
      } else {
        document.getElementById("sf-ig").hidden = true;
      }
    })
    .catch(function () { /* keep defaults */ });
})();
