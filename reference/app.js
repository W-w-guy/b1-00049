(function () {
  "use strict";
  var DATA = null;
  var I18N = window.SITE || null;
  var state = { billing: "monthly", lang: "zh", opened: -1, seq: 0 };

  function $(id) { return document.getElementById(id); }
  var DEFAULTS = {
    "per_month": " / 月", "per_year": " / 年",
    "receipt.head": "回执号：", "receipt.tail": "（已收到您的试用申请，我们会在 1 个工作日内联系您）",
    "err.name": "请填写姓名", "err.email": "请填写正确的邮箱地址", "err.company": "请填写公司名称"
  };
  function t(k) {
    if (I18N) { var d = I18N[state.lang] || I18N.zh; return Object.prototype.hasOwnProperty.call(d, k) ? d[k] : k; }
    return Object.prototype.hasOwnProperty.call(DEFAULTS, k) ? DEFAULTS[k] : k;
  }
  function money(fen) { return "¥" + Math.floor(fen / 100) + "." + ("0" + (fen % 100)).slice(-2); }
  function annualFen(p) {
    var n = p.monthly_fen * 12 * p.discount_bp;
    var q = (n - (n % 10000)) / 10000;
    if (n % 10000 >= 5000) { q += 1; }
    return q;
  }
  function priceFen(p) { return state.billing === "annual" ? annualFen(p) : p.monthly_fen; }
  function planName(p) { return (state.lang === "en" && p.name_en) ? p.name_en : p.name; }

  function applyLang() {
    if (!I18N) { return; }
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = t(els[i].getAttribute("data-i18n"));
    }
    document.title = t("title");
  }

  function parseUrlState() {
    var u = new URLSearchParams(location.search);
    if (u.get("billing") === "annual") { state.billing = "annual"; }
    if (u.get("lang") === "en") { state.lang = "en"; }
  }
  function writeUrlState() {
    var u = new URLSearchParams();
    if (state.billing === "annual") { u.set("billing", "annual"); }
    if (state.lang === "en") { u.set("lang", "en"); }
    var s = u.toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
  }

  function renderPlans() {
    var grid = $("planGrid");
    grid.innerHTML = "";
    DATA.plans.forEach(function (p) {
      var fen = priceFen(p);
      var card = document.createElement("article");
      card.className = "plan-card";
      card.setAttribute("data-plan", p.code);
      card.setAttribute("data-billing", state.billing);
      card.setAttribute("data-price-fen", String(fen));
      var saveFen = state.billing === "annual" ? (p.monthly_fen * 12 - fen) : 0;
      card.setAttribute("data-save-fen", String(saveFen));
      var h = document.createElement("h3"); h.className = "plan-name"; h.textContent = planName(p); card.appendChild(h);
      if (state.billing === "annual") {
        var sv = document.createElement("p"); sv.className = "plan-save";
        sv.setAttribute("data-save-fen", String(saveFen));
        sv.textContent = t("save") + " " + money(saveFen);
        card.appendChild(sv);
      }
      var pr = document.createElement("p"); pr.className = "plan-price";
      pr.textContent = money(fen) + " " + t(state.billing === "annual" ? "per_year" : "per_month");
      card.appendChild(pr);
      var ul = document.createElement("ul"); ul.className = "plan-quota";
      for (var i = 0; i < p.quotas.length; i++) {
        var li = document.createElement("li");
        li.textContent = DATA.quota_labels[i] + "：" + p.quotas[i];
        ul.appendChild(li);
      }
      card.appendChild(ul);
      grid.appendChild(card);
    });
  }

  function renderQuotaTable() {
    var tb = $("quotaTbody");
    if (!tb || !DATA) { return 0; }
    var hr = $("quotaHead");
    if (hr) {
      hr.innerHTML = "";
      var th0 = document.createElement("th"); th0.textContent = t("quota"); hr.appendChild(th0);
      DATA.plans.forEach(function (p) {
        var th = document.createElement("th"); th.textContent = planName(p); hr.appendChild(th);
      });
    }
    tb.innerHTML = "";
    DATA.quota_labels.forEach(function (lbl, i) {
      var tr = document.createElement("tr");
      var th = document.createElement("th"); th.textContent = lbl; tr.appendChild(th);
      DATA.plans.forEach(function (p) {
        var td = document.createElement("td"); td.textContent = p.quotas[i]; tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    return tb.querySelectorAll("tr").length;
  }

  function applyFaqFilter() {
    var box = $("faqQ");
    if (!box) { return -1; }
    var q = String(box.value || "").trim().toLowerCase();
    var items = document.querySelectorAll(".faq-item");
    var shown = 0;
    for (var i = 0; i < items.length; i++) {
      var hit = !q || items[i].textContent.toLowerCase().indexOf(q) >= 0;
      items[i].hidden = !hit;
      if (hit) { shown += 1; }
    }
    return shown;
  }

  function toggleFaq(i) {
    state.opened = (state.opened === i) ? -1 : i;
    var items = document.querySelectorAll(".faq-item");
    for (var j = 0; j < items.length; j++) {
      var open = j === state.opened;
      items[j].querySelector(".faq-a").hidden = !open;
      items[j].querySelector(".faq-q").setAttribute("aria-expanded", open ? "true" : "false");
    }
  }
  function renderFaq() {
    var box = $("faqList"); box.innerHTML = "";
    DATA.faqs.forEach(function (f, i) {
      var d = document.createElement("div"); d.className = "faq-item"; d.setAttribute("data-idx", String(i));
      var b = document.createElement("button"); b.type = "button"; b.className = "faq-q";
      b.textContent = f.q; b.setAttribute("aria-expanded", "false");
      b.addEventListener("click", function () { toggleFaq(i); });
      var a = document.createElement("div"); a.className = "faq-a"; a.hidden = true; a.textContent = f.a;
      d.appendChild(b); d.appendChild(a); box.appendChild(d);
    });
  }

  function renderReviews() {
    var box = $("reviewList"); box.innerHTML = "";
    DATA.reviews.forEach(function (r) {
      var el = document.createElement("article"); el.className = "review";
      var nm = document.createElement("h3"); nm.textContent = r.name + " · " + r.role; el.appendChild(nm);
      var tx = document.createElement("p"); tx.textContent = r.text; el.appendChild(tx);
      box.appendChild(el);
    });
  }

  function validate(v) {
    var errs = [];
    if (!String(v.name || "").trim()) { errs.push(t("err.name")); }
    if (!/^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(String(v.email || "").trim())) { errs.push(t("err.email")); }
    if (!String(v.company || "").trim()) { errs.push(t("err.company")); }
    return errs;
  }
  function nextReceipt() {
    state.seq += 1;
    var s = String(state.seq);
    while (s.length < 4) { s = "0" + s; }
    return "TR-20260302-" + s;
  }
  function onSubmit(ev) {
    ev.preventDefault();
    var v = { name: $("tName").value, email: $("tEmail").value, company: $("tCompany").value };
    var errs = validate(v);
    if (errs.length) { $("formErr").textContent = errs.join("; "); $("receipt").hidden = true; return false; }
    $("formErr").textContent = "";
    var code = nextReceipt();
    $("receipt").textContent = t("receipt.head") + code + t("receipt.tail");
    $("receipt").hidden = false;
    $("trialForm").reset();
    return true;
  }

  function bind() {
    var radios = document.querySelectorAll('input[name="billing"]');
    for (var i = 0; i < radios.length; i++) {
      radios[i].addEventListener("change", function () {
        state.billing = this.value;
        if (I18N) { writeUrlState(); }
        renderPlans();
      });
    }
    if ($("langBtn")) {
      $("langBtn").addEventListener("click", function () {
        state.lang = state.lang === "en" ? "zh" : "en";
        applyLang(); renderPlans(); renderQuotaTable(); writeUrlState();
      });
    }
    $("ctaHero").addEventListener("click", function () { $("pricing").scrollIntoView(); });
    if ($("faqQ")) {
      $("faqQ").addEventListener("keydown", function (ev) {
        if (ev.key !== "Enter") { return; }
        ev.preventDefault();
        applyFaqFilter();
      });
    }
    $("trialForm").addEventListener("submit", onSubmit);
  }

  function syncRadios() {
    var rs = document.querySelectorAll('input[name="billing"]');
    for (var i = 0; i < rs.length; i++) { rs[i].checked = (rs[i].value === state.billing); }
  }

  function init() {
    if (I18N) { parseUrlState(); }
    syncRadios();
    bind();
    fetch("../data.json").then(function (r) { return r.json(); }).then(function (d) {
      DATA = d;
      applyLang();
      renderPlans();
      renderQuotaTable();
      renderFaq();
      renderReviews();
      window.__appReady = true;
    }).catch(function (e) { window.__appError = String(e); });
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); }
  else { init(); }

  window.__b1 = { state: state, annualFen: annualFen, validate: validate };
})();
