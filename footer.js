/* Shared footer for all public pages. Place <div id="site-footer"></div> and load this script. */
(function () {
  var host = document.getElementById("site-footer");
  if (!host) return;
  var s = document.currentScript;
  var base = s && s.src ? s.src.replace(/footer\.js(\?.*)?$/, "") : "/";

  var css =
    ".sf{background:#191919;color:#cfcfca;padding:36px 20px 28px;text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}" +
    ".sf-in{max-width:560px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:14px}" +
    ".sf-tag{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#8f8f8a}" +
    ".sf-row{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 18px;font-size:13px}" +
    ".sf-row a{color:#e8e8e4;text-decoration:none;letter-spacing:.04em}" +
    ".sf-row a:hover{text-decoration:underline}" +
    ".sf-soc{gap:14px}" +
    ".sf-soc a{width:42px;height:42px;border:1px solid #3a3a37;border-radius:50%;display:flex;align-items:center;justify-content:center}" +
    ".sf-soc a:hover{border-color:#8f8f8a;text-decoration:none}" +
    ".sf-soc svg{width:20px;height:20px;fill:none;stroke:#e8e8e4;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}" +
    ".sf-legal a{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#cfcfca}" +
    ".sf-sep{color:#55554f}" +
    ".sf-copy{font-size:12px;color:#6f6f6a;margin-top:4px}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var year = new Date().getFullYear();
  host.innerHTML =
    '<footer class="sf"><div class="sf-in">' +
    '<div class="sf-tag">Pre-loved luxury &middot; Singapore</div>' +
    '<div class="sf-row sf-soc">' +
    '<a id="sf-tg" href="https://t.me/sgprelux" target="_blank" rel="noopener" aria-label="Telegram channel"><svg viewBox="0 0 24 24" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></a>' +
    '<a id="sf-ig" href="https://instagram.com/sgprelux" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>' +
    "</div>" +
    '<div class="sf-row sf-legal">' +
    '<a href="' + base + 'privacy.html">Privacy Policy</a><span class="sf-sep">|</span>' +
    '<a href="' + base + 'terms.html">Terms</a><span class="sf-sep">|</span>' +
    '<a href="' + base + 'disclaimer.html">Disclaimer</a>' +
    "</div>" +
    '<div class="sf-copy">&copy; ' + year + " sgprelux. All rights reserved.</div>" +
    "</div></footer>";

  fetch(base + "admin.json?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { if (!r.ok) throw new Error("bad"); return r.json(); })
    .then(function (cfg) {
      if (cfg.channel) {
        var tg = document.getElementById("sf-tg");
        tg.href = "https://t.me/" + encodeURIComponent(cfg.channel);
      }
      if (cfg.instagram) {
        var ig = document.getElementById("sf-ig");
        ig.href = cfg.instagram;
      } else {
        document.getElementById("sf-ig").hidden = true;
      }
    })
    .catch(function () { /* keep defaults */ });
})();
