/* Think Before You Trust: story engine.
   All words live in /data. This file only knows how to show screens.
   Screen types: scene, pick, write, hood, claims, choice, case, outcome, end. */
(function () {
  "use strict";
  var D = window.TBYT, U = D.ui, A = window.TBYT_ANIM || {};
  var KEY = "atb1";
  var SKILLS = ["ask", "check", "protect", "decide", "spec", "quality", "safety", "budget"];
  var CORE = ["ask", "check", "protect", "decide"], BUILD = ["spec", "quality", "safety", "budget"];

  /* ---------- storage ---------- */
  function get(k, d) { try { var v = JSON.parse(localStorage.getItem(KEY + "." + k)); return v == null ? d : v; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(KEY + "." + k, JSON.stringify(v)); } catch (e) {} }

  var lang = get("lang", "en") === "bn" ? "bn" : "en";
  var S = get("state", null) || {view: "home", n: 0, i: 0};
  var ANS = get("answers", {});      // answers[chapter][screenId] = state
  var DONE = get("done", {});        // done[chapter] = {ask, check, protect, decide, avg}
  var big = get("big", false), wsMode = get("ws", false);
  var CERT = get("cert", {name: "", event: ""});
  var GATE = get("gate", {round: 0, qs: null, ans: {}, done: false, passed: {}, ok: false});
  var glossOpen = false, cleanups = [];

  function save() { put("gate", GATE); put("state", S); put("answers", ANS); put("done", DONE); put("lang", lang); put("big", big); put("ws", wsMode); put("cert", CERT); }

  /* ---------- text helpers ---------- */
  function L(o) { if (o == null) return ""; if (typeof o === "string" || typeof o === "number") return String(o); return o[lang] != null ? o[lang] : (o.en != null ? o.en : ""); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); }
  function T(o) { return esc(L(o)); }
  function TB(o) { return esc(L(o)).replace(/\n/g, "<br>"); }
  function num(n) { var s = String(n); return lang === "bn" ? s.replace(/[0-9]/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }) : s; }
  function fmt(n) { return num(Math.round(Number(n)).toLocaleString("en-IN")); }
  function paras(p, cls) { if (!p) return ""; var a = Array.isArray(p) ? p : [p]; return a.map(function (x) { return '<p' + (cls ? ' class="' + cls + '"' : "") + ">" + TB(x) + "</p>"; }).join(""); }
  function clip(s, n) { var a = Array.from(s); return a.length > n ? a.slice(0, n).join("") + "…" : s; }
  var H = {L: L, T: T, TB: TB, esc: esc, num: num, fmt: fmt, lang: function () { return lang; }, U: U};

  /* ---------- chapter access ---------- */
  function planOf(n) { return D.plan.filter(function (p) { return p.n === n; })[0] || {}; }
  function lab(n) { var p = planOf(n); return num(p.lab || n); }
  function chapters() { return D.plan.filter(function (p) { return D.chapters[p.n]; }).map(function (p) { return p.n; }); }
  function ch() { return D.chapters[S.n]; }
  function scr() { return ch().screens[S.i]; }
  function ans(id) { var c = ANS[S.n] || (ANS[S.n] = {}); return c[id]; }
  function setAns(id, v) { (ANS[S.n] || (ANS[S.n] = {}))[id] = v; }
  function chAns(n) { return ANS[n] || {}; }

  /* ---------- scoring ---------- */
  function scoreOf(s, a) {
    if (!a) return null;
    if (s.type === "choice") { var o = s.opts.filter(function (x) { return x.id === a; })[0]; return o ? o.s : null; }
    if (s.type === "pick") {
      if (!a.done) return null;
      var st = pickStats(s, a);
      return Math.max(0, Math.min(100, Math.round(100 * st.got / Math.max(1, st.total)) - 25 * st.lost));
    }
    if (s.type === "claims") {
      if (!a.done) return null;
      if (a.skip) return 0;
      var ok = 0; s.claims.forEach(function (c, i) { if (a.ans[i] === c.a) ok++; });
      return Math.round(100 * ok / s.claims.length);
    }
    if (s.type === "write") { if (!a.done) return null; return a.skip ? 0 : Math.round(100 * a.hits.length / s.parts.length); }
    return null;
  }
  function chScores(n) {
    var c = D.chapters[n], A2 = chAns(n), by = {};
    c.screens.forEach(function (s) {
      if (!s.skill) return;
      var v = scoreOf(s, A2[s.id]); if (v == null) return;
      (by[s.skill] = by[s.skill] || []).push(v);
    });
    var out = {}, all = [];
    SKILLS.forEach(function (k) { if (by[k]) { out[k] = Math.round(by[k].reduce(function (a, b) { return a + b; }, 0) / by[k].length); all.push(out[k]); } });
    out.avg = all.length ? Math.round(all.reduce(function (a, b) { return a + b; }, 0) / all.length) : 0;
    return out;
  }
  function overall() {
    var acc = {}, cnt = {};
    Object.keys(DONE).forEach(function (n) { SKILLS.forEach(function (k) { if (DONE[n][k] != null) { acc[k] = (acc[k] || 0) + DONE[n][k]; cnt[k] = (cnt[k] || 0) + 1; } }); });
    var o = {}; SKILLS.forEach(function (k) { o[k] = cnt[k] ? Math.round(acc[k] / cnt[k]) : null; });
    return o;
  }
  function pickStats(s, a) {
    var got = 0, total = 0, lost = 0;
    s.items.forEach(function (it, i) {
      var on = !!(a && a.sel && a.sel[i]);
      if (it.k === "yes") { total++; if (on) got++; }
      if (it.k === "no" && on) lost++;
    });
    return {got: got, total: total, lost: lost};
  }

  /* ---------- shared pieces ---------- */
  function tag(t) { return t ? '<p class="tag">' + T(t) + "</p>" : ""; }
  function learn(h, list) {
    if (!list) return "";
    return '<div class="learn"><h3>' + T(h || U.howItWorks) + "</h3><ul>" + list.map(function (x) { return "<li>" + TB(x) + "</li>"; }).join("") + "</ul></div>";
  }
  function real(r) {
    if (!r) return "";
    return '<div class="real"><span class="rl">' + T(U.reallyHappened) + "</span>" + paras(r.t || r) + (r.src ? '<p class="srcl">' + T(U.source) + ": " + T(r.src) + "</p>" : "") + "</div>";
  }
  function meter(label, v) {
    v = v == null ? 0 : v;
    return '<div class="meter"><div class="ml"><span>' + esc(label) + "</span><b>" + num(v) + '</b></div><div class="mb"><i style="width:' + v + '%"></i></div></div>';
  }
  function head(s) { return tag(s.tag) + (s.h ? "<h2>" + T(s.h) + "</h2>" : "") + paras(s.p, "cap"); }

  /* ---------- mock screens (phone, mail, AI chat, email, search, sheet) ---------- */
  function mock(m, opt) {
    if (!m) return "";
    opt = opt || {};
    var f = MOCK[m.type]; return f ? f(m, opt) : "";
  }
  var MOCK = {
    phone: function (m) {
      var b = m.msgs.map(function (x) { return '<div class="bub ' + (x.me ? "me" : "") + '">' + TB(x.t) + '<span class="tm">' + esc(x.time || "") + "</span></div>"; }).join("");
      return '<div class="phone ' + (m.app || "") + '"><div class="ph-top"><span class="av">' + esc(L(m.name).charAt(0)) + "</span><span>" + T(m.name) + (m.sub ? '<small>' + T(m.sub) + "</small>" : "") + '</span></div><div class="ph-body">' + b + "</div></div>";
    },
    mail: function (m) {
      var rows = (m.rows || []).map(function (r) { return '<div class="mrow"><b>' + T(r[0]) + "</b><span>" + T(r[1]) + "</span><em>" + T(r[2]) + "</em></div>"; }).join("");
      return '<div class="mail"><div class="mail-top">' + T(m.box || "Inbox") + "</div>" + (m.hot ? '<div class="mrow hot"><b>' + T(m.hot.t) + '</b><span class="cnt">' + T(m.hot.c) + "</span></div>" : "") + rows + "</div>";
    },
    ai: function (m, opt) {
      var user = m.user;
      if (typeof user === "string" && user.indexOf("@write:") === 0) {
        var w = ans(user.slice(7)); var ws = ch().screens.filter(function (x) { return x.id === user.slice(7); })[0];
        user = w && !w.skip && w.text ? w.text : (ws ? L(ws.strong) : "");
      }
      var body = paras(m.intro);
      if (m.list) body += (m.ol === false ? "<ul>" : "<ol>") + m.list.map(function (x, i) {
        var mk = "";
        if (opt && opt.marks && opt.marks[i] != null) mk = opt.marks[i] ? ' <span class="mk g">✓</span>' : ' <span class="mk r">✕</span>';
        return "<li>" + TB(x) + mk + "</li>";
      }).join("") + (m.ol === false ? "</ul>" : "</ol>");
      body += paras(m.outro);
      return '<div class="ai"><div class="ai-top">' + T(m.name || U.aiName) + "</div>" + (user ? '<div class="ubub">' + TB(clip(L(user), 280)) + "</div>" : "") + '<div class="abub">' + body + "</div></div>";
    },
    email: function (m, opt) {
      var body = m.body.map(function (b) { return '<p class="' + (opt.flags && b.flag ? "flag" : (b.hide ? "hid" : "")) + '">' + TB(b.t || b) + "</p>"; }).join("");
      return '<div class="email">' + (m.from ? '<div class="ef">' + T(m.from) + "</div>" : "") + (m.to ? '<div class="ef">' + T(m.to) + "</div>" : "") + (m.subj ? '<div class="ef">' + T(m.subj) + "</div>" : "") + '<div class="eb">' + body + "</div></div>";
    },
    search: function (m) {
      var r = m.results.map(function (x) {
        return '<div class="sres"><span class="site">' + T(x.site) + (x.date ? " · " + T(x.date) : "") + "</span><b>" + T(x.title) + "</b><p>" + TB(x.snip) + "</p></div>";
      }).join("");
      return '<div class="search"><div class="sq">⌕ ' + T(m.q) + "</div>" + (m.ai ? '<div class="sai"><span class="ql">' + T(U.aiOverview) + "</span>" + TB(m.ai) + "</div>" : "") + r + "</div>";
    },
    sheet: function (m) {
      var th = "<tr>" + m.cols.map(function (c) { return "<th>" + T(c) + "</th>"; }).join("") + "</tr>";
      var tr = m.rows.map(function (r) { return "<tr" + (r.hl ? ' class="hl"' : "") + ">" + (r.c || r).map(function (c) { return "<td>" + T(c) + "</td>"; }).join("") + "</tr>"; }).join("");
      return '<div class="sheetw">' + (m.title ? '<div class="sheet-top">' + T(m.title) + "</div>" : "") + '<div class="tscroll"><table class="sheet">' + th + tr + "</table></div></div>";
    },
    call: function (m) {
      return '<div class="callm"><div class="cav">' + esc(L(m.name).charAt(0)) + '</div><b>' + T(m.name) + "</b><span>" + T(m.sub) + '</span><div class="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' + paras(m.lines, "said") + "</div>";
    },
    code: function (m) {
      var objs = m.lines.map(function (x) { return typeof x === "string" ? {t: x} : x; });
      var pad = objs.reduce(function (mn, o) { var t = String(o.t == null ? "" : o.t); if (!t.trim()) return mn; var k = t.match(/^[ \t]*/)[0].length; return Math.min(mn, k); }, 1e9);
      if (pad > 0 && pad < 1e9) objs = objs.map(function (o) { var c = {}; for (var k in o) c[k] = o[k]; c.t = String(o.t == null ? "" : o.t).slice(Math.min(pad, String(o.t || "").match(/^[ \t]*/)[0].length)); return c; });
      var ln = objs.map(function (o, i) {
        return '<div class="cl' + (o.hl ? " hl" : "") + (o.bad ? " bad" : "") + (o.add ? " add" : "") + (o.del ? " del" : "") + '"><span class="lno" aria-hidden="true">' + (o.n != null ? o.n : (m.start || 1) + i) + '</span><code>' + esc(o.t) + "</code>" + (o.note ? '<em class="cnote">' + T(o.note) + "</em>" : "") + "</div>";
      }).join("");
      return '<div class="codem"><div class="code-top"><span class="dots"><i></i><i></i><i></i></span>' + T(m.file) + (m.sub ? '<small>' + T(m.sub) + "</small>" : "") + '</div><div class="code-body">' + ln + "</div></div>";
    },
    term: function (m) {
      var ln = m.lines.map(function (x) {
        var o = typeof x === "string" ? {t: x} : x;
        return '<div class="tl ' + (o.k || "") + '">' + (o.k === "cmd" ? '<span class="pr">$</span> ' : "") + esc(L(o.t)) + "</div>";
      }).join("");
      return '<div class="termm"><div class="code-top"><span class="dots"><i></i><i></i><i></i></span>' + T(m.title || "Terminal") + '</div><div class="term-body">' + ln + "</div></div>";
    },
    two: function (m, opt) { return '<div class="two">' + mock(m.a, opt) + mock(m.b, opt) + "</div>"; }
  };

  /* ---------- screens ---------- */
  var V = {};

  V.scene = function (s) {
    var m = mock(s.mock);
    var body = s.side ? '<div class="two"><div>' + paras(s.p, "cap") + mock(s.side) + "</div><div>" + paras(s.p2, "cap") + m + paras(s.p3, "cap") + "</div></div>"
      : paras(s.p, "cap") + m + paras(s.p2, "cap");
    return tag(s.tag) + (s.h ? "<h2>" + T(s.h) + "</h2>" : "") + body + (s.note ? '<p class="hint">' + T(s.note) + "</p>" : "") + learn(s.learnH, s.learn) + real(s.real);
  };

  V.pick = function (s) {
    var a = ans(s.id) || {sel: {}, done: false};
    var head1 = head(s) + mock(s.mock);
    if (!a.done) {
      var items = s.items.map(function (it, i) {
        var on = !!a.sel[i];
        return '<button class="pick' + (on ? " on" : "") + '" data-act="pick" data-i="' + i + '" aria-pressed="' + on + '"><span class="pk">' + (on ? (s.onIcon || "✕") + " " + T(s.on || U.remove) : (s.offIcon || "✓") + " " + T(s.off || U.keep)) + "</span><span>" + TB(it.t) + "</span></button>";
      }).join("");
      return head1 + '<div class="picks">' + items + '</div><div class="row"><button class="btn" data-act="pickDone">' + T(s.doneBtn || U.done) + "</button></div>";
    }
    var st = pickStats(s, a);
    var list = s.items.map(function (it, i) {
      var on = !!a.sel[i], right = it.k === "any" || (it.k === "yes") === on;
      return '<li class="' + (right ? "good" : "bad") + '"><b>' + (on ? (s.onIcon || "✕") : (s.offIcon || "✓")) + "</b> " + TB(it.t) + '<span class="why">' + TB(it.why) + "</span></li>";
    }).join("");
    var msg = "";
    if (st.got === st.total && !st.lost) msg = '<p class="win">' + T(s.good) + "</p>";
    var w = (st.got < st.total ? paras(s.miss) : "") + (st.lost ? paras(s.over) : "");
    return tag(s.tag) + "<h2>" + T(s.resH || s.h) + "</h2>" + msg + (w ? '<div class="warn">' + w + "</div>" : "") + '<ul class="review">' + list + "</ul>" + learn(s.learnH, s.learn) + real(s.real);
  };

  V.write = function (s) {
    var a = ans(s.id) || {text: "", done: false};
    if (!a.done) {
      return head(s) + (s.weak ? '<p class="hint">' + T(s.weak) + "</p>" : "") + mock(s.mock) +
        '<div class="chatbox"><textarea id="wtext" rows="6" placeholder="' + T(s.ph || U.typeHere) + '">' + esc(a.text || "") + '</textarea></div><p class="err" id="werr" hidden>' + T(U.tooShort) + "</p>" +
        '<div class="row"><button class="btn" data-act="wCheck">' + T(s.checkBtn || U.checkMine) + '</button><button class="btn ghost" data-act="wSkip">' + T(U.showMe) + "</button></div>";
    }
    var rows = s.parts.map(function (p) {
      var ok = a.hits.indexOf(p.id) >= 0;
      return '<li class="' + (ok ? "good" : "miss") + '"><b>' + (ok ? "✓" : "○") + " " + T(p.n) + '</b><span class="why">' + T(p.d) + "</span></li>";
    }).join("");
    return tag(s.tag) + "<h2>" + T(s.resH || U.checked) + "</h2>" + (a.skip ? "" : '<div class="quote"><span class="ql">' + T(U.you) + "</span>" + TB(a.text) + "</div>") +
      '<div class="scoreline">' + num(a.hits.length) + " / " + num(s.parts.length) + '</div><ul class="review">' + rows + '</ul><p class="hint">' + T(U.quickCheck) + "</p>" +
      '<div class="quote strong"><span class="ql">' + T(U.strongH) + "</span>" + TB(s.strong) + '</div><div class="row"><button class="btn ghost small" data-act="wRetry">' + T(U.tryAgain) + "</button></div>" + learn(s.learnH, s.learn) + real(s.real);
  };

  V.hood = function (s) {
    var f = A[s.anim];
    return head(s) + '<div class="anim" id="anim">' + (f ? f.html(s, H) : "") + "</div>" + learn(s.learnH, s.learn) + real(s.real);
  };

  V.claims = function (s) {
    var a = ans(s.id) || {conf: 70, locked: false, opened: {}, ans: {}, skip: false, done: false};
    var trueKey = s.trueKey || "ok";
    var opts = s.opts || [{k: "ok", t: U.ok}, {k: "wrong", t: U.wrong}, {k: "none", t: U.notIn}];
    function optT(k) { var o = opts.filter(function (x) { return x.k === k; })[0]; return o ? o.t : k; }
    var nTrue = s.claims.filter(function (c) { return c.a === trueKey; }).length, pct = Math.round(100 * nTrue / s.claims.length);
    if (a.done) {
      var marks = s.claims.map(function (c) { return c.a === trueKey; });
      var caught = 0, bad = s.claims.length - nTrue;
      if (!a.skip) s.claims.forEach(function (c, i) { if (c.a !== trueKey && a.ans[i] === c.a) caught++; });
      var msg = a.skip ? s.skipped : (s.conf === false ? null : (a.conf - pct > 15 ? (s.over || U.overTrust) : (pct - a.conf > 15 ? (s.under || U.underTrust) : U.wellCal)));
      var stats = '<div class="stats">' + (s.conf === false ? "" : "<div><span>" + T(U.yourBet) + "</span><b>" + num(a.conf) + "%</b></div><div><span>" + T(U.actually) + "</span><b>" + num(pct) + "%</b></div>") + "<div><span>" + T(U.caught) + "</span><b>" + num(caught) + " / " + num(bad) + "</b></div></div>";
      var list = s.claims.map(function (c, i) {
        var right = a.ans[i] === c.a;
        return '<li class="' + (right ? "good" : "bad") + '"><b>' + num(i + 1) + ".</b> " + TB(c.t) + '<span class="why"><b>' + T(optT(c.a)) + ".</b> " + TB(c.why) + "</span></li>";
      }).join("");
      return tag(s.tag) + "<h2>" + T(s.resH || U.howJudge) + "</h2>" + stats + (msg ? '<p class="' + (a.skip || (s.conf !== false && a.conf - pct > 15) ? "warn" : "win") + '">' + T(msg) + "</p>" : "") +
        '<ul class="review">' + list + "</ul>" + learn(s.learnH, s.learn) + real(s.real);
    }
    var html = head(s) + mock(s.mock);
    if (s.conf !== false && !a.locked) {
      return html + '<div class="card conf"><h3>' + T(s.confQ || U.confQ) + '</h3><div class="confrow"><input type="range" id="conf" min="0" max="100" step="10" value="' + a.conf + '" aria-label="' + T(s.confQ || U.confQ) + '"><b id="confv">' + num(a.conf) + '%</b></div><button class="btn" data-act="lock">' + T(U.lock) + "</button></div>";
    }
    if (s.conf !== false) html += '<p class="ok">✓ ' + T(U.yourBet) + ": " + num(a.conf) + "%</p>";
    html += '<p class="cap">' + T(s.task || U.checkTask) + "</p>";
    html += s.claims.map(function (c, i) {
      var h2 = '<div class="claim"><p class="ct"><b>' + num(i + 1) + ".</b> " + TB(c.t) + "</p>";
      if (!a.opened[i]) h2 += '<button class="btn ghost small" data-act="open" data-i="' + i + '">' + T(s.openBtn || U.openSrc) + "</button>";
      else {
        h2 += '<div class="src">' + TB(c.src) + "</div>";
        if (a.ans[i] == null) h2 += '<div class="row">' + opts.map(function (o) { return '<button class="btn ghost small" data-act="ans" data-i="' + i + '" data-k="' + o.k + '">' + T(o.t) + "</button>"; }).join("") + "</div>";
        else { var r = a.ans[i] === c.a; h2 += '<p class="verdict ' + (r ? "good" : "bad") + '"><b>' + (r ? "✓ " : "✕ ") + T(optT(a.ans[i])) + "</b> " + TB(c.why) + "</p>"; }
      }
      return h2 + "</div>";
    }).join("");
    var all = s.claims.every(function (c, i) { return a.ans[i] != null; });
    html += '<div class="row">' + (all ? '<button class="btn" data-act="claimsDone">' + T(U.seeResult) + "</button>" : "") + (s.skipBtn ? '<button class="btn ghost" data-act="claimsSkip">' + T(s.skipBtn) + "</button>" : "") + "</div>";
    return html;
  };

  V.choice = function (s) {
    var a = ans(s.id);
    var html = head(s);
    if (!a) {
      html += mock(s.mock) + (s.q ? "<h3>" + T(s.q) + "</h3>" : "") + '<div class="opts">' + s.opts.map(function (o) {
        return '<button class="opt" data-act="opt" data-id="' + o.id + '">' + TB(o.t) + "</button>";
      }).join("") + "</div>";
      return html;
    }
    var mine = s.opts.filter(function (o) { return o.id === a; })[0];
    var best = s.opts.reduce(function (m, o) { return o.s > m.s ? o : m; }, s.opts[0]);
    var cls = mine.s >= 100 ? "good" : (mine.s >= 50 ? "mid" : "bad");
    html += mock(s.mock, {flags: true});
    html += '<div class="result ' + cls + '"><span class="rl">' + T(U.yourChoice) + "</span><p><b>" + TB(mine.t) + "</b></p>" + paras(mine.res) + "</div>";
    if (mine !== best) html += '<div class="result good"><span class="rl">' + T(U.bestChoice) + "</span><p><b>" + TB(best.t) + "</b></p>" + paras(best.res) + "</div>";
    if (s.after) html += '<div class="quote"><span class="ql">' + T(s.after.h) + "</span>" + TB(s.after.t) + "</div>";
    html += '<div class="row"><button class="btn ghost small" data-act="optReset">' + T(U.tryOther) + "</button></div>";
    return html + learn(s.learnH, s.learn) + real(s.real);
  };

  V["case"] = function (s) {
    return '<div class="case">' + tag(s.tag || U.reallyHappened) + "<h2>" + T(s.h) + "</h2>" + paras(s.p) + (s.lesson ? '<p class="win">' + T(s.lesson) + "</p>" : "") + (s.src ? '<p class="hint">' + T(U.source) + ": " + T(s.src) + "</p>" : "") + "</div>" + (s.extra ? real(s.extra) : "");
  };

  function ruleGood(r) {
    var A2 = chAns(S.n);
    if (r.choice) return (r.good || []).indexOf(A2[r.choice]) >= 0;
    if (r.claims) { var a = A2[r.claims]; if (!a || a.skip) return false; return Object.keys(r.need).every(function (i) { return a.ans[i] === r.need[i]; }); }
    if (r.pick) { var s = ch().screens.filter(function (x) { return x.id === r.pick; })[0]; var st = pickStats(s, A2[r.pick]); return st.got === st.total; }
    if (r.write) { var w = A2[r.write]; return !!(w && !w.skip && w.hits.length >= (r.min || 3)); }
    return true;
  }
  V.outcome = function (s) {
    var A2 = chAns(S.n);
    var ev = s.events.map(function (e, k) {
      var good = ruleGood(e), txt;
      if (e.choice && e.texts) txt = e.texts[A2[e.choice]] || e.texts._;
      else txt = good ? e.good : e.bad;
      return '<li class="' + (good ? "good" : "bad") + '" style="animation-delay:' + (k * 0.35) + 's"><span class="when">' + T(e.when) + "</span><p>" + TB(txt) + "</p></li>";
    }).join("");
    var sc = chScores(S.n), lvl = sc.avg < 45 ? 0 : (sc.avg < 75 ? 1 : 2);
    var spread = s.spread && A.spread ? '<div class="anim" id="anim">' + A.spread.html(s.spread, H, ruleGood(s.spread.rule)) + "</div>" : "";
    return "<h2>" + T(s.h || U.whatHappened) + '</h2><p class="cap">' + T(s.p || U.ledTo) + "</p>" + spread + '<ol class="timeline">' + ev + "</ol>" +
      (s.trust ? '<div class="card"><h3>' + T(s.trust.h) + '</h3><div class="trust t' + lvl + '"><i></i><i></i><i></i></div><p>' + T(s.trust.l[lvl]) + "</p></div>" : "");
  };

  V.end = function (s) {
    var c = ch(), sc = chScores(S.n);
    var bars = SKILLS.filter(function (k) { return sc[k] != null; }).map(function (k) { return meter(L(U.skills[k]), sc[k]); }).join("");
    var list = chapters(), pos = list.indexOf(S.n), nx = list[pos + 1];
    var nxt = nx ? D.plan.filter(function (p) { return p.n === nx; })[0] : null;
    return '<div class="badge">✓</div><h2>' + T(U.chDone).replace("{n}", lab(S.n)) + '</h2><p class="cap">' + T(c.title) + '</p><div class="card">' + bars + "</div>" +
      '<div class="learn"><h3>' + T(U.habitsH) + "</h3><ol>" + c.habits.map(function (x) { return "<li>" + TB(x) + "</li>"; }).join("") + "</ol></div>" +
      (c.tryIt ? '<div class="card"><h3>' + T(U.tryH) + "</h3><p>" + TB(c.tryIt) + "</p></div>" : "") +
      (c.links ? '<div class="card links"><h3>' + T(U.linksH) + '</h3><ul>' + c.links.map(function (x) { return '<li><a href="' + esc(x.u) + '" target="_blank" rel="noopener noreferrer">' + (typeof x.n === "string" ? esc(x.n) : T(x.n)) + " ↗</a> · " + T(x.d) + "</li>"; }).join("") + "</ul></div>" : "") +
      (c.discuss ? '<div class="card discuss"><h3>' + T(U.discussH) + "</h3><ol>" + c.discuss.map(function (x) { return "<li>" + TB(x) + "</li>"; }).join("") + "</ol></div>" : "") +
      '<div class="row">' + (nxt ? '<button class="btn" data-act="openCh" data-n="' + nx + '">' + T(U.nextCh) + ": " + T(nxt.t) + "</button>" : '<button class="btn" data-act="final">' + T(U.seeStyle) + "</button>") +
      '<button class="btn ghost" data-act="replay">' + T(U.replay) + '</button><button class="btn ghost" data-act="home">' + T(U.allCh) + "</button></div>";
  };

  /* ---------- home, final, certificate, guide ---------- */
  /* text with {key} slots turned into links that open in a new tab; text is already escaped */
  function extLink(html, links, newtab) {
    return html.replace(/\{(\w+)\}/g, function (m, k) {
      var l = links[k]; if (!l) return m;
      return '<a href="' + esc(l[0]) + '" target="_blank" rel="noopener noreferrer">' + esc(l[1]) + (newtab ? '<span class="vh"> ' + T(newtab) + "</span>" : "") + "</a>";
    });
  }
  var GH_ICON = '<svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  function footerV() {
    var h = D.home, f = h.footer; if (!f) return "";
    var nt = h.about && h.about.newtab;
    function a(href, txt) { return '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + txt + (nt ? '<span class="vh"> ' + T(nt) + "</span>" : "") + "</a>"; }
    var lic = extLink(TB(f.license), {mit: [f.repo + "/blob/main/LICENSE", "MIT"], cc: [f.repo + "/blob/main/LICENSE-CONTENT.md", "CC BY-SA 4.0"]}, nt);
    return '<footer class="site-foot noprint"><div class="wrap sf-grid">' +
      '<div class="sf-about"><button class="brand" data-act="home">' + T(U.title) + '</button><p>' + T(f.tagline) + '</p><p class="sf-soft">' + T(h.foot) + "</p></div>" +
      '<div class="sf-os"><h2>' + T(f.osH) + "</h2><p>" + T(f.osP) + '</p><a class="gh-card" href="' + esc(f.repo) + '" target="_blank" rel="noopener noreferrer">' + GH_ICON + '<span><b>' + T(f.gh) + "</b><small>" + esc(f.repoName) + "</small></span>" + (nt ? '<span class="vh"> ' + T(nt) + "</span>" : "") + "</a></div>" +
      '<div class="sf-links"><h2>' + T(f.linksH) + "</h2><ul><li>" + a(f.repo + "/blob/main/CONTRIBUTING.md", T(f.contribute)) + "</li><li>" + a(f.repo + "/issues", T(f.issue)) + "</li><li>" + a(h.about.url, "LinkedIn") + "</li></ul></div>" +
      '</div><div class="wrap sf-bottom"><span>' + lic + "</span><span>" + T(f.madeBy) + "</span></div></footer>";
  }
  function homeExtra(h, where) {
    function list(a) { return "<ul>" + a.map(function (x) { return "<li>" + TB(x) + "</li>"; }).join("") + "</ul>"; }
    if (where === "top") {
      var out = "";
      if (h.why) out += '<section class="band why"><div class="wrap"><h2>' + T(h.why.h) + '</h2><div class="whyg"><div class="whyt">' + paras(h.why.p) + '</div><div class="whyq"><p>' + T(h.why.quote) + "</p><span>" + T(h.why.by) + "</span></div></div></div></section>";
      if (h.walk && A.walk) out += '<section class="band alt"><div class="wrap"><h2>' + T(h.walk.h) + '</h2><p class="cap">' + T(h.walk.p) + '</p><div class="walkw" id="walkanim">' + A.walk.html(h.walk, H) + "</div></div></section>";
      if (h.forWho) out += '<section class="band"><div class="wrap"><h2>' + T(h.forWho.h) + '</h2><div class="fw">' + h.forWho.c.map(function (c) { return '<div class="fwc"><span class="fwi" aria-hidden="true">' + esc(c.i) + "</span><h3>" + T(c.t) + "</h3><p>" + T(c.d) + '</p><p class="fwp">' + (c.act ? '<button class="linkbtn" data-act="' + esc(c.act) + '">' + T(c.p) + " →</button>" : T(c.p)) + "</p></div>"; }).join("") + "</div></div></section>";
      if (h.diff) out += '<section class="band alt"><div class="wrap"><h2>' + T(h.diff.h) + '</h2><div class="diff"><div class="dh"></div><div class="dh old">' + T(h.diff.old) + '</div><div class="dh new">' + T(h.diff.neu) + "</div>" + h.diff.rows.map(function (r) { return '<div class="dl">' + T(r[0]) + '</div><div class="dold">' + T(r[1]) + '</div><div class="dnew">' + T(r[2]) + "</div>"; }).join("") + "</div></div></section>";
      if (h.learnWhat) out += '<section class="band"><div class="wrap"><h2>' + T(h.learnWhat.h) + '</h2><div class="lw">' + h.learnWhat.c.map(function (c, i) { return '<div class="lwc"><span class="lwn">' + T(U.part) + " " + num(i + 1) + "</span><h3>" + T(c.t) + "</h3>" + list(c.l) + "</div>"; }).join("") + "</div></div></section>";
      return out;
    }
    var b = "";
    if (h.free) b += '<section class="band free"><div class="wrap freeg"><div><h2>' + T(h.free.h) + "</h2>" + paras(h.free.p) + '</div><div class="freel">' + list(h.free.l) + '<button class="btn" data-act="openCh" data-n="' + (chapters()[0]) + '">' + T(h.free.btn) + "</button></div></div></section>";
    if (h.about) {
      var ab = h.about;
      var face = ab.photo ? '<img class="avatar" src="' + esc(ab.photo) + '" alt="' + T(ab.alt) + '" width="112" height="112" loading="lazy" decoding="async">' : '<div class="avatar" aria-hidden="true">' + esc(ab.initials) + "</div>";
      b += '<section class="band alt"><div class="wrap"><div class="author"><div class="author-head">' + face + '<div><p class="tag">' + T(ab.tag) + "</p><h2>" + T(ab.name || ab.h) + "</h2>" + (ab.role ? '<p class="role">' + T(ab.role) + "</p>" : "") + "</div></div>" + '<div class="author-body">' + paras(ab.p) + (ab.contact ? "<p>" + extLink(TB(ab.contact), {link: [ab.url, ab.linkText]}, ab.newtab) + "</p>" : "") + "</div></div></div></section>";
    }
    return b;
  }
  function homeV() {
    var h = D.home, list = chapters(), nDone = list.filter(function (n) { return DONE[n]; }).length;
    function skRow(keys, off) { return keys.map(function (k, i) { return '<div class="sk"><span class="skn">' + num(i + 1 + off) + "</span><h3>" + T(U.skills[k]) + "</h3><p>" + T(h.skillsText[k]) + "</p></div>"; }).join(""); }
    function card(c) {
      if (c.kind === "gate") {
        var g = GATE.ok ? '<span class="ok">✓ ' + T(U.gatePassed) + "</span>" : (GATE.done ? '<span class="soon">' + T(U.gateRetest) + "</span>" : "");
        return '<article class="chap live gatec"><span class="n">' + T(U.gateTag) + (c.isNew ? ' <span class="new">' + T(U.newTag) + "</span>" : "") + "</span><h3>" + T(c.t) + "</h3><p>" + T(c.d) + '</p><div class="foot">' + g + '<button class="btn small" data-act="gate">' + T(GATE.ok ? U.again : U.start) + "</button></div></article>";
      }
      var built = !!D.chapters[c.n], dn = DONE[c.n];
      var foot = built ? (dn ? '<span class="ok">✓ ' + T(U.doneTag) + " · " + num(dn.avg) + "</span>" : "") + '<button class="btn small" data-act="openCh" data-n="' + c.n + '">' + T(dn ? U.again : (ANS[c.n] ? U.resume : U.start)) + "</button>"
        : '<span class="soon">' + T(c.soon || U.planned) + "</span>";
      var meta = T(U.chapter) + " " + lab(c.n) + (built && D.chapters[c.n].mins ? " · " + num(D.chapters[c.n].mins) + " " + T(U.min) : "");
      return '<article class="chap' + (built ? " live" : "") + '"><span class="n">' + meta + (c.isNew ? ' <span class="new">' + T(U.newTag) + "</span>" : "") + (c.from ? ' <span class="from">' + T(c.from) + "</span>" : "") + "</span><h3>" + T(c.t) + "</h3><p>" + T(c.d) + '</p><div class="foot">' + foot + "</div></article>";
    }
    var parts = D.parts.map(function (p, pi) {
      var mine = D.plan.filter(function (c) { return c.part === pi; });
      var built = mine.filter(function (c) { return D.chapters[c.n] || c.kind === "gate"; }).length;
      var body = "";
      if (p.secs) {
        p.secs.forEach(function (sc, si) {
          var cs = mine.filter(function (c) { return c.sec === si; });
          if (!cs.length) return;
          body += '<h4 class="sech">' + T(sc) + '</h4><div class="chapters">' + cs.map(card).join("") + "</div>";
        });
      } else body = '<div class="chapters">' + mine.map(card).join("") + "</div>";
      var lock = p.labs ? '<p class="labs ' + (GATE.ok ? "on" : "") + '">' + (GATE.ok ? "🔓 " + T(U.labsOpen) : "🔒 " + T(U.labsLocked)) + "</p>" : "";
      return '<div class="part" id="part' + (pi + 1) + '"><div class="phrow"><h3 class="ph">' + T(U.part) + " " + num(pi + 1) + ": " + T(p.t) + '</h3><span class="aud">' + T(p.aud) + '</span><span class="cnt">' + num(built) + " / " + num(mine.length) + " " + T(U.readyNow) + '</span></div><p class="hint">' + T(p.d) + "</p>" + lock + body + "</div>";
    }).join("");
    var map = D.parts.map(function (p, pi) { return '<a class="mp" href="#part' + (pi + 1) + '"><span>' + T(U.part) + " " + num(pi + 1) + "</span><b>" + T(p.t) + "</b><em>" + T(p.aud) + "</em></a>"; }).join('<span class="mpa">→</span>');
    var first = list.filter(function (n) { return !DONE[n]; })[0] || list[0];
    return '<section class="hero"><div class="wrap heroin"><div><p class="kick">' + T(h.kicker) + "</p><h1>" + T(U.title) + '</h1><p class="lead">' + T(h.lead) + '</p><p class="who">' + T(h.who) + '</p>' + (h.pills ? '<p class="pills">' + h.pills.map(function (x) { return "<span>" + T(x) + "</span>"; }).join("") + "</p>" : "") + '<div class="row"><button class="btn" data-act="openCh" data-n="' + first + '">' + T(nDone ? U.continueC : U.begin) + "</button>" +
      '<button class="btn ghost" data-act="gate">' + T(U.gateBtn) + "</button>" +
      (nDone ? '<span class="prog">' + num(nDone) + " / " + num(list.length) + " " + T(U.chDoneShort) + "</span>" : "") + "</div></div>" + (A.hero ? '<div class="heroanim" id="heroanim">' + A.hero.html(H) + "</div>" : "") + "</div></section>" +
      homeExtra(h, "top") +
      '<section class="band" id="map"><div class="wrap"><h2>' + T(h.mapHead) + '</h2><div class="cmap">' + map + '</div><p class="hint">' + T(h.mapNote) + "</p></div></section>" +
      '<section class="band alt"><div class="wrap"><h2>' + T(h.skillsHead) + '</h2><h3 class="skg">' + T(h.coreHead) + '</h3><div class="skills">' + skRow(CORE, 0) + '</div><h3 class="skg">' + T(h.buildHead) + '</h3><div class="skills">' + skRow(BUILD, 4) + "</div></div></section>" +
      '<section class="band"><div class="wrap"><h2>' + T(h.chaptersHead) + '</h2><p class="hint">' + T(h.chaptersNote) + "</p>" + parts + "</div></section>" +
      homeExtra(h, "bottom");
  }

  /* ---------- basics test before Part 3 ---------- */
  function gateQs(round, only) {
    var G = D.gate, qs = [];
    G.topics.forEach(function (tp) {
      if (only && only.indexOf(tp.id) < 0) return;
      var k = tp.qs.length, a = (round * 2) % k;
      qs.push(tp.id + ":" + a, tp.id + ":" + ((a + 1) % k));
    });
    return qs;
  }
  function gq(id) { var p = id.split(":"), tp = D.gate.topics.filter(function (t) { return t.id === p[0]; })[0]; return {tp: tp, q: tp.qs[+p[1]]}; }
  function gateV() {
    var G = D.gate;
    if (!GATE.qs) { GATE.round = 0; GATE.qs = gateQs(0); GATE.ans = {}; GATE.done = false; }
    var head1 = '<p class="tag">' + T(G.tag) + "</p><h2>" + T(G.h) + "</h2>";
    if (!GATE.done) {
      var retest = GATE.round > 0;
      var html = head1 + paras(retest ? G.retestP : G.p, "cap") + (retest ? "" : '<div class="card gtop">' + G.topics.map(function (t) { return '<span class="gpill">' + T(t.t) + "</span>"; }).join("") + "</div>");
      var lastTp = "";
      html += GATE.qs.map(function (id, qi) {
        var x = gq(id), q = x.q, pick = GATE.ans[id], hd = "";
        if (x.tp.id !== lastTp) { lastTp = x.tp.id; hd = '<h3 class="gth">' + T(x.tp.t) + "</h3>"; }
        return hd + '<div class="claim gq"><p class="ct"><b>' + num(qi + 1) + ".</b> " + TB(q.q) + "</p>" + (q.code ? mock({type: "code", file: q.file || "", lines: q.code.split("\n")}) : "") +
          '<div class="gopts">' + q.o.map(function (o, oi) { return '<button class="opt small' + (pick === oi ? " on" : "") + '" data-act="gAns" data-q="' + id + '" data-o="' + oi + '" aria-pressed="' + (pick === oi) + '">' + (typeof o === "string" ? "<code>" + esc(o) + "</code>" : TB(o)) + "</button>"; }).join("") + "</div></div>";
      }).join("");
      var all = GATE.qs.every(function (id) { return GATE.ans[id] != null; });
      html += '<div class="row"><button class="btn" data-act="gDone"' + (all ? "" : " disabled") + ">" + T(G.submit) + '</button><button class="btn ghost" data-act="home">' + T(U.allCh) + "</button></div>" + (all ? "" : '<p class="hint">' + T(G.answerAll) + "</p>");
      return html;
    }
    var by = {};
    GATE.qs.forEach(function (id) { var x = gq(id); (by[x.tp.id] = by[x.tp.id] || {tp: x.tp, ok: 0, n: 0, items: []}); by[x.tp.id].n++; var r = GATE.ans[id] === x.q.a; if (r) by[x.tp.id].ok++; by[x.tp.id].items.push({q: x.q, r: r, pick: GATE.ans[id]}); });
    Object.keys(by).forEach(function (k) { if (by[k].ok === by[k].n) GATE.passed[k] = true; });
    var missed = G.topics.filter(function (t) { return !GATE.passed[t.id]; });
    GATE.ok = missed.length === 0;
    var rows = G.topics.map(function (t) {
      var b = by[t.id], pass = !!GATE.passed[t.id];
      var detail = b ? b.items.map(function (it) { return '<li class="' + (it.r ? "good" : "bad") + '"><b>' + (it.r ? "✓" : "✕") + "</b> " + TB(it.q.q) + '<span class="why">' + TB(it.q.why) + "</span></li>"; }).join("") : "";
      var learnBox = !pass ? '<div class="learn"><h3>' + T(G.refreshH) + "</h3><p>" + TB(t.expl) + '</p><p class="hint">' + T(G.freeH) + "</p><ul>" + t.res.map(function (r) { return '<li><a href="' + esc(r.u) + '" target="_blank" rel="noopener">' + esc(r.n) + "</a> · " + T(r.d) + "</li>"; }).join("") + "</ul></div>" : "";
      return '<div class="gres ' + (pass ? "good" : "bad") + '"><div class="row sp"><h3>' + T(t.t) + "</h3><b>" + (b ? num(b.ok) + " / " + num(b.n) : "✓") + " · " + T(pass ? G.passT : G.missT) + "</b></div>" + (detail ? '<ul class="review">' + detail + "</ul>" : "") + learnBox + "</div>";
    }).join("");
    var top = GATE.ok ? '<div class="stylecard"><span class="ql">' + T(G.okTag) + "</span><h2>" + T(G.okH) + "</h2><p>" + T(G.okP) + "</p></div>"
      : '<p class="warn">' + T(G.noP).replace("{n}", num(missed.length)) + "</p>";
    return head1 + top + rows + '<div class="row">' + (GATE.ok ? '<button class="btn" data-act="openCh" data-n="' + G.next + '">' + T(G.goNext) + "</button>" : '<button class="btn" data-act="gRetest">' + T(G.retestBtn) + "</button>") +
      '<button class="btn ghost" data-act="gReset">' + T(G.resetBtn) + '</button><button class="btn ghost" data-act="home">' + T(U.allCh) + "</button></div>";
  }

  function styleOf(o) {
    var ks = SKILLS.filter(function (k) { return o[k] != null; });
    if (!ks.length) return null;
    ks.sort(function (a, b) { return o[b] - o[a]; });
    var all = ks.every(function (k) { return o[k] >= 80; });
    return {top: all ? "all" : ks[0], low: ks[ks.length - 1]};
  }
  function finalV() {
    var o = overall(), st = styleOf(o), list = chapters(), nDone = list.filter(function (n) { return DONE[n]; }).length;
    var F = D.final;
    if (!st) return '<h2>' + T(F.h) + '</h2><p class="cap">' + T(F.none) + '</p><div class="row"><button class="btn" data-act="home">' + T(U.allCh) + "</button></div>";
    var sty = F.styles[st.top];
    var bars = SKILLS.filter(function (k) { return o[k] != null; }).map(function (k) { return meter(L(U.skills[k]), o[k]); }).join("");
    var allDone = nDone === list.length;
    return '<p class="tag">' + T(F.tag) + '</p><div class="stylecard"><span class="ql">' + T(F.youAre) + "</span><h2>" + T(sty.n) + "</h2><p>" + T(sty.d) + '</p></div><div class="card">' + bars + "</div>" +
      (st.top !== "all" ? '<div class="card"><h3>' + T(F.practice) + ": " + T(U.skills[st.low]) + "</h3><p>" + T(F.tips[st.low]) + "</p></div>" : "") +
      '<p class="hint">' + T(F.based).replace("{n}", num(nDone)).replace("{t}", num(list.length)) + "</p>" +
      '<div class="row">' + (allDone || wsMode ? '<button class="btn" data-act="cert">' + T(U.getCert) + "</button>" : '<span class="soon">' + T(F.certLocked) + "</span>") + '<button class="btn ghost" data-act="home">' + T(U.allCh) + "</button></div>";
  }

  function certV() {
    var o = overall(), F = D.final, list = chapters();
    var d = new Date(), ds = d.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", {day: "numeric", month: "long", year: "numeric"});
    var sk = SKILLS.filter(function (k) { return o[k] != null; }).map(function (k) { return "<span>" + T(U.skills[k]) + " <b>" + num(o[k]) + "</b></span>"; }).join("");
    return '<div class="certform noprint"><h2>' + T(F.certH) + '</h2><label>' + T(F.nameL) + '<input id="cname" value="' + esc(CERT.name) + '" maxlength="60"></label><label>' + T(F.eventL) + '<input id="cevent" value="' + esc(CERT.event) + '" maxlength="80"></label>' +
      '<div class="row"><button class="btn" data-act="print">' + T(F.print) + '</button><button class="btn ghost" data-act="final">' + T(U.back) + "</button></div></div>" +
      '<div class="cert" id="cert"><div class="cin"><p class="ck">' + T(F.certKick) + "</p><h1>" + T(U.title) + '</h1><p>' + T(F.certLine) + '</p><p class="cn" id="cn">' + (CERT.name ? esc(CERT.name) : "&nbsp;") + "</p><p>" + T(F.certDid).replace("{n}", num(list.length)) + '</p><div class="csk">' + sk + '</div><p class="cev" id="cev">' + esc(CERT.event) + '</p><p class="cd">' + esc(ds) + "</p></div></div>";
  }

  function guideV() {
    var G = D.guide;
    var rows = D.plan.map(function (c) {
      var ch2 = D.chapters[c.n];
      return '<details class="gch"><summary><b>' + (c.kind === "gate" ? T(U.gateTag) : T(U.chapter) + " " + lab(c.n)) + ":</b> " + T(c.t) + (ch2 || c.kind === "gate" ? "" : ' <span class="soon">(' + T(U.planned) + ")</span>") + "</summary>" +
        "<p><b>" + T(G.idea) + ":</b> " + T(c.idea || c.d) + "</p>" +
        (c.outline ? "<p><b>" + T(G.outline) + ":</b> " + TB(c.outline) + "</p>" : "") +
        (ch2 && ch2.discuss ? "<p><b>" + T(U.discussH) + ":</b></p><ol>" + ch2.discuss.map(function (x) { return "<li>" + TB(x) + "</li>"; }).join("") + "</ol>" : "") + "</details>";
    }).join("");
    return "<h2>" + T(G.h) + "</h2>" + paras(G.p, "cap") + '<div class="learn"><h3>' + T(G.runH) + "</h3><ol>" + G.run.map(function (x) { return "<li>" + TB(x) + "</li>"; }).join("") + "</ol></div>" + '<div class="row"><button class="btn" data-act="ws" aria-pressed="' + wsMode + '">' + T(wsMode ? U.wsOff : U.wsOn) + "</button></div>" + rows +
      '<div class="row"><button class="btn ghost" data-act="home">' + T(U.allCh) + "</button></div>";
  }

  /* ---------- glossary ---------- */
  function glossHtml() {
    if (!glossOpen) return "";
    return '<div class="ov" data-act="gloss"><div class="sheetp" role="dialog" aria-modal="true" aria-label="' + T(U.words) + '" data-stop="1"><div class="row sp"><h2>' + T(U.words) + '</h2><button class="btn ghost small" data-act="gloss">' + T(U.close) + "</button></div><dl>" +
      D.gloss.map(function (g) { return "<dt>" + T(g.w) + "</dt><dd>" + T(g.d) + "</dd>"; }).join("") + "</dl></div></div>";
  }

  /* ---------- flow ---------- */
  function canNext() {
    var s = scr(), a = ans(s.id);
    if (s.type === "end") return false;
    if (s.type === "pick" || s.type === "claims" || s.type === "write") return !!(a && a.done);
    if (s.type === "choice") return !!a;
    return true;
  }
  function go(i) {
    S.i = Math.max(0, Math.min(ch().screens.length - 1, i));
    if (scr().type === "end") DONE[S.n] = chScores(S.n);
    render(true);
  }
  function openCh(n) { S.view = "ch"; S.n = n; S.i = (ANS[n] && ANS[n]._i) || 0; if (S.i >= D.chapters[n].screens.length) S.i = 0; render(true); }

  var app = document.getElementById("app");
  function render(moved) {
    cleanups.forEach(function (f) { try { f(); } catch (e) {} }); cleanups = [];
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("big", !!big);
    document.title = L(U.title);
    var top = '<header class="top noprint"><button class="brand" data-act="home">' + T(U.title) + '</button><div class="row"><button class="hbtn" data-act="big" aria-pressed="' + big + '">' + T(U.bigText) + '</button><button class="hbtn" data-act="gloss">' + T(U.words) + '</button><button class="hbtn" data-act="lang" lang="' + (lang === "en" ? "bn" : "en") + '">' + T(U.lang) + "</button></div></header>";
    var body;
    if (S.view === "ch" && D.chapters[S.n]) {
      var c = ch(), k = scr(), pct = Math.round(100 * (S.i + 1) / c.screens.length);
      (ANS[S.n] = ANS[S.n] || {})._i = S.i;
      var nav = '<div class="navrow">' + (S.i > 0 ? '<button class="btn ghost" data-act="back">' + T(U.back) + "</button>" : '<button class="btn ghost" data-act="home">' + T(U.allCh) + "</button>") +
        (k.type === "end" ? "" : '<button class="btn" data-act="next"' + (canNext() ? "" : " disabled") + ">" + T(U.next) + "</button>") + "</div>";
      body = '<main class="band"><div class="stage"><div class="crumb"><span>' + T(U.chapter) + " " + lab(S.n) + " · " + T(c.title) + "</span><span>" + num(S.i + 1) + " / " + num(c.screens.length) + '</span></div><div class="bar"><i style="width:' + pct + '%"></i></div><div class="screen s-' + k.type + '">' + V[k.type](k) + "</div>" + nav + "</div></main>";
    } else if (S.view === "final") body = '<main class="band"><div class="stage">' + finalV() + "</div></main>";
    else if (S.view === "cert") body = '<main class="band"><div class="stage">' + certV() + "</div></main>";
    else if (S.view === "gate" && D.gate) body = '<main class="band"><div class="stage">' + gateV() + "</div></main>";
    else if (S.view === "guide") body = '<main class="band"><div class="stage">' + guideV() + "</div></main>";
    else { S.view = "home"; body = homeV(); }
    app.innerHTML = top + body + footerV() + glossHtml();
    var el = document.getElementById("anim");
    if (S.view === "ch" && el) {
      var s2 = scr();
      if (s2.type === "hood" && A[s2.anim] && A[s2.anim].init) { var c1 = A[s2.anim].init(el, s2, H); if (c1) cleanups.push(c1); }
      if (s2.type === "outcome" && s2.spread && A.spread.init) { var c2 = A.spread.init(el, H); if (c2) cleanups.push(c2); }
    }
    Array.prototype.forEach.call(app.querySelectorAll('a[href^="http"]'), function (a) { a.target = "_blank"; a.rel = "noopener noreferrer"; });
    var wa = document.getElementById("walkanim");
    if (wa && A.walk && A.walk.init) { var c4 = A.walk.init(wa, D.home.walk, H); if (c4) cleanups.push(c4); }
    var ha = document.getElementById("heroanim");
    if (ha && A.hero && A.hero.init) { var c3 = A.hero.init(ha, H); if (c3) cleanups.push(c3); }
    save();
    if (moved) {
      try { window.scrollTo(0, 0); } catch (e) {}
      var hh = app.querySelector("main h2, main .cap, .hero h1");
      if (hh) { hh.setAttribute("tabindex", "-1"); try { hh.focus({preventScroll: true}); } catch (e) {} }
    }
  }

  app.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) return;
    if (el.classList.contains("ov") && e.target.closest("[data-stop]")) return;
    var act = el.getAttribute("data-act"), i = +el.getAttribute("data-i"), s = S.view === "ch" ? scr() : null, a;
    switch (act) {
      case "home": S.view = "home"; render(true); break;
      case "lang": lang = lang === "en" ? "bn" : "en"; render(false); break;
      case "big": big = !big; render(false); break;
      case "ws": wsMode = !wsMode; big = wsMode; render(false); break;
      case "gloss": glossOpen = !glossOpen; render(false); break;
      case "openCh": openCh(+el.getAttribute("data-n")); break;
      case "replay": ANS[S.n] = {}; S.i = 0; render(true); break;
      case "final": S.view = "final"; render(true); break;
      case "cert": S.view = "cert"; render(true); break;
      case "guide": S.view = "guide"; render(true); break;
      case "gate": S.view = "gate"; render(true); break;
      case "gAns": GATE.ans[el.getAttribute("data-q")] = +el.getAttribute("data-o"); render(false); break;
      case "gDone": if (GATE.qs.every(function (id) { return GATE.ans[id] != null; })) { GATE.done = true; render(true); } break;
      case "gRetest": { var miss = D.gate.topics.filter(function (t) { return !GATE.passed[t.id]; }).map(function (t) { return t.id; }); GATE.round++; GATE.qs = gateQs(GATE.round, miss); GATE.ans = {}; GATE.done = false; render(true); break; }
      case "gReset": GATE = {round: 0, qs: null, ans: {}, done: false, passed: {}, ok: false}; render(true); break;
      case "print": try { window.print(); } catch (x) {} break;
      case "next": if (canNext()) go(S.i + 1); break;
      case "back": go(S.i - 1); break;
      case "pick": a = ans(s.id) || {sel: {}, done: false}; a.sel[i] = !a.sel[i]; setAns(s.id, a); render(false); break;
      case "pickDone": a = ans(s.id) || {sel: {}, done: false}; a.done = true; setAns(s.id, a); render(true); break;
      case "wCheck": {
        var v = (document.getElementById("wtext") || {}).value || "";
        if (v.trim().length < 12) { var er = document.getElementById("werr"); if (er) er.hidden = false; return; }
        setAns(s.id, {text: v, skip: false, done: true, hits: s.parts.filter(function (p) { return new RegExp(p.re, "i").test(v); }).map(function (p) { return p.id; })});
        render(true); break;
      }
      case "wSkip": setAns(s.id, {text: (document.getElementById("wtext") || {}).value || "", skip: true, done: true, hits: []}); render(true); break;
      case "wRetry": a = ans(s.id) || {}; setAns(s.id, {text: a.text || "", done: false}); render(true); break;
      case "lock": a = ans(s.id) || {conf: 70, opened: {}, ans: {}}; a.locked = true; a.opened = a.opened || {}; a.ans = a.ans || {}; setAns(s.id, a); render(false); break;
      case "open": a = ans(s.id) || {conf: 70, locked: true, opened: {}, ans: {}}; a.opened[i] = true; setAns(s.id, a); render(false); break;
      case "ans": a = ans(s.id); a.ans[i] = el.getAttribute("data-k"); setAns(s.id, a); render(false); break;
      case "claimsDone": a = ans(s.id); a.done = true; a.skip = false; setAns(s.id, a); render(true); break;
      case "claimsSkip": a = ans(s.id) || {conf: 70, opened: {}, ans: {}}; a.done = true; a.skip = true; setAns(s.id, a); render(true); break;
      case "opt": setAns(s.id, el.getAttribute("data-id")); render(false); break;
      case "optReset": setAns(s.id, undefined); render(false); break;
      default: if (A._click) A._click(act, el, H);
    }
  });
  app.addEventListener("input", function (e) {
    var t = e.target, s = S.view === "ch" ? scr() : null;
    if (t.id === "conf" && s) { var a = ans(s.id) || {conf: 70, opened: {}, ans: {}}; a.conf = +t.value; setAns(s.id, a); var cv = document.getElementById("confv"); if (cv) cv.textContent = num(a.conf) + "%"; save(); }
    else if (t.id === "wtext") { var er = document.getElementById("werr"); if (er) er.hidden = true; }
    else if (t.id === "cname") { CERT.name = t.value; document.getElementById("cn").textContent = t.value || "\u00a0"; save(); }
    else if (t.id === "cevent") { CERT.event = t.value; document.getElementById("cev").textContent = t.value; save(); }
    else if (A._input) A._input(t, H);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && glossOpen) { glossOpen = false; render(false); return; }
    if (!wsMode || S.view !== "ch") return;
    var tg = e.target && e.target.tagName;
    if (tg === "INPUT" || tg === "TEXTAREA") return;
    if (e.key === "ArrowRight" && canNext()) go(S.i + 1);
    if (e.key === "ArrowLeft" && S.i > 0) go(S.i - 1);
  });

  window.TBYT_ENGINE = {state: function () { return S; }, answers: function () { return ANS; }, done: function () { return DONE; }, gate: function () { return GATE; }, mock: function (m, o) { return mock(m, o); }};
  render(false);
})();
