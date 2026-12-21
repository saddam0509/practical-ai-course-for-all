/* Think Before You Trust: animations and live tools.
   Each entry has html(screen, helpers) and init(element, screen, helpers).
   init returns a cleanup function. Words come from /data. */
(function () {
  "use strict";
  var A = {};
  var reduce = false;
  try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  function timers() { var list = []; return {add: function (id) { list.push(id); return id; }, clear: function () { list.forEach(function (x) { clearTimeout(x); clearInterval(x); }); list = []; }}; }

  /* ---------- hero: next-token typing ---------- */
  A.hero = {
    html: function (H) { return '<div class="htok"><span class="hl">' + H.T(H.U.heroLabel) + '</span><div class="hline" id="hline"></div><div class="hcands" id="hcands"></div></div>'; },
    init: function (el, H) {
      var t = timers(), data = window.TBYT.home.hero, steps = data[H.lang()] || data.en, k = 0, line = el.querySelector("#hline"), cands = el.querySelector("#hcands");
      function draw() {
        if (k >= steps.length) { t.add(setTimeout(function () { k = 0; line.innerHTML = ""; draw(); }, 2600)); return; }
        var st = steps[k];
        cands.innerHTML = st.c.map(function (c, i) { return '<div class="hc' + (i === 0 ? " top" : "") + '"><span>' + H.esc(c[0]) + '</span><i style="--w:' + c[1] + '%"></i><b>' + H.num(c[1]) + "%</b></div>"; }).join("");
        t.add(setTimeout(function () {
          var s = document.createElement("span"); s.className = "tk c" + (k % 6); s.textContent = st.c[0][0]; line.appendChild(s); k++;
          t.add(setTimeout(draw, reduce ? 400 : 700));
        }, reduce ? 300 : 1300));
      }
      draw();
      return t.clear;
    }
  };

  /* ---------- live tokenizer ---------- */
  var tok = null, tokState = "idle", H0 = null;
  function loadTok() {
    if (tokState !== "idle") return;
    tokState = "loading";
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/gpt-tokenizer@2.8.1/dist/o200k_base.js";
    s.async = true;
    s.onload = function () { tok = window.GPTTokenizer_o200k_base || null; tokState = tok ? "ready" : "failed"; drawTok(); };
    s.onerror = function () { tokState = "failed"; drawTok(); };
    document.head.appendChild(s);
    setTimeout(function () { if (tokState === "loading") { tokState = "failed"; drawTok(); } }, 15000);
  }
  var tokScreen = null;
  function drawTok() {
    var H = H0, s = tokScreen;
    var stat = document.getElementById("tokstat"), box = document.getElementById("toks"), inp = document.getElementById("tokin");
    if (!stat || !box || !inp || !s) return;
    var text = inp.value, chars = Array.from(text).length;
    if (tokState === "ready") {
      var ids = []; try { ids = tok.encode(text); } catch (e) {}
      var html = "", buf = [], k = 0;
      ids.forEach(function (id) {
        buf.push(id);
        var piece = ""; try { piece = tok.decode(buf); } catch (e) { piece = "\uFFFD"; }
        if (piece.indexOf("\uFFFD") >= 0 && buf.length < 6) return;
        html += '<span class="tk c' + (k++ % 6) + '">' + H.esc(piece).replace(/ /g, "&nbsp;") + (buf.length > 1 ? "<sub>×" + H.num(buf.length) + "</sub>" : "") + "</span>";
        buf = [];
      });
      if (buf.length) html += '<span class="tk c' + (k % 6) + '">…<sub>×' + H.num(buf.length) + "</sub></span>";
      box.innerHTML = html;
      stat.innerHTML = "<b>" + H.num(ids.length) + "</b> " + H.T(s.w.tokens) + " · " + H.num(chars) + " " + H.T(s.w.chars);
    } else if (tokState === "failed") { box.innerHTML = ""; stat.innerHTML = '<span class="warn">' + H.T(s.w.failed) + "</span>"; }
    else { box.innerHTML = ""; stat.textContent = H.L(s.w.loading); }
  }
  A.tokens = {
    html: function (s, H) {
      var btns = s.w.samples.map(function (x, i) { return '<button class="btn ghost small" data-act="tokS" data-i="' + i + '">' + H.T(x.label) + "</button>"; }).join("");
      var first = s.w.samples[H.lang() === "bn" ? 1 : 0] || s.w.samples[0];
      return '<div class="row">' + btns + '</div><textarea id="tokin" rows="3" aria-label="' + H.T(s.h) + '">' + H.esc(first.text) + '</textarea><div class="tokstat" id="tokstat" aria-live="polite"></div><div class="toks" id="toks"></div><p class="hint">' + H.T(s.w.which) + "</p>";
    },
    init: function (el, s, H) { H0 = H; tokScreen = s; loadTok(); drawTok(); }
  };

  /* ---------- context window filling ---------- */
  A.context = {
    html: function (s, H) {
      var w = s.w, blocks = "";
      for (var i = 0; i < 40; i++) {
        var mid = i >= 12 && i < 28, key = i === 19 || i === 20;
        blocks += '<i class="blk' + (mid ? " mid" : "") + (key ? " key" : "") + '" style="--i:' + i + '"></i>';
      }
      var bars = [74, 62, 54, 58, 70], labels = [w.start, "", w.mid, "", w.end];
      var svg = '<svg viewBox="0 0 520 230" role="img" aria-label="' + H.T(w.chartH) + '">';
      bars.forEach(function (v, i) {
        var x = 30 + i * 98, h = v * 2.2, y = 190 - h;
        svg += '<rect x="' + x + '" y="' + y + '" width="72" height="' + h + '" rx="6" class="' + (i === 2 ? "bm" : "bb") + '" style="--d:' + (i * 0.12) + 's"/>';
        svg += '<text x="' + (x + 36) + '" y="' + (y - 8) + '" text-anchor="middle" class="bv">' + H.num(v) + "%</text>";
        if (labels[i]) svg += '<text x="' + (x + 36) + '" y="214" text-anchor="middle" class="bl">' + H.T(labels[i]) + "</text>";
      });
      svg += "</svg>";
      return '<div class="card"><h3>' + H.T(w.fillH) + '</h3><div class="ctx" id="ctx">' + blocks + '</div><div class="ctxl"><span>' + H.T(w.first) + '</span><span class="kl">■ ' + H.T(w.keyL) + "</span><span>" + H.T(w.last) + '</span></div><button class="btn ghost small" data-act="ctxPlay">↻ ' + H.T(H.U.replay2) + "</button></div>" +
        '<div class="card"><label class="sl">' + H.T(w.slider) + ': <b id="en">40</b><input type="range" id="emails" min="5" max="40" step="5" value="40"></label>' +
        '<div class="two tight"><div class="big"><span>' + H.T(w.approx) + '</span><b id="ten">' + H.fmt(14000) + "</b><span>" + H.T(w.tokEn) + '</span></div><div class="big"><span>' + H.T(w.approx) + '</span><b id="tbn">' + H.fmt(42000) + "</b><span>" + H.T(w.tokBn) + "</span></div></div></div>" +
        '<div class="card"><h3>' + H.T(w.chartH) + '</h3><p class="hint">' + H.T(w.found) + "</p>" + svg + '<p class="hint">' + H.T(w.note) + "</p></div>";
    },
    init: function (el) { var c = el.querySelector("#ctx"); if (c) c.classList.add("run"); }
  };

  /* ---------- how a wrong fact spreads ---------- */
  A.spread = {
    html: function (sp, H, good) {
      var n = sp.nodes.map(function (x, i) { return '<div class="sn" style="--i:' + i + '"><span class="sav">' + H.esc(H.L(x).charAt(0)) + "</span><small>" + H.T(x) + "</small></div>"; }).join("");
      return '<div class="spread ' + (good ? "stop" : "go") + '" style="--n:' + sp.nodes.length + '"><div class="sline"></div><div class="sdot">' + (good ? "✓" : "!") + '</div><div class="snodes">' + n + '</div><p class="hint">' + H.T(good ? sp.good : sp.bad) + "</p></div>";
    },
    init: function (el) { var s = el.querySelector(".spread"); if (s) setTimeout(function () { s.classList.add("run"); }, 50); }
  };

  /* ---------- training cutoff vs web search ---------- */
  A.cutoff = {
    html: function (s, H) {
      var w = s.w;
      return '<div class="card cutoff mem" id="cut"><div class="cbtns row"><button class="btn small" data-act="cut" data-m="mem">' + H.T(w.mem) + '</button><button class="btn ghost small" data-act="cut" data-m="web">' + H.T(w.web) + "</button></div>" +
        '<div class="tl"><div class="tlb"><div class="tld" style="width:70%"><span>' + H.T(w.data) + '</span></div><div class="tlk" style="left:70%"><b>' + H.T(w.cut) + '</b></div><div class="tle" style="left:86%"><b>' + H.T(w.change) + '</b></div><div class="tln" style="left:100%"><b>' + H.T(w.today) + "</b></div></div>" +
        '<div class="reach"><i></i></div></div><p class="cmsg" id="cmsg">' + H.T(w.memMsg) + "</p></div>";
    },
    init: function (el) { var c = el.querySelector("#cut"); setTimeout(function () { c && c.classList.add("run"); }, 60); }
  };

  /* ---------- next-word prediction ---------- */
  A.predict = {
    html: function (s, H) {
      return '<div class="card pred"><div class="pline" id="pline"></div><div class="pcands" id="pcands"></div><p class="hint" id="pnote"></p><button class="btn ghost small" data-act="predPlay">↻ ' + H.T(H.U.replay2) + "</button></div>";
    },
    init: function (el, s, H) {
      var t = timers(), steps = s.w.steps, k = 0;
      var line = el.querySelector("#pline"), cands = el.querySelector("#pcands"), note = el.querySelector("#pnote");
      line.innerHTML = '<span class="pre">' + H.T(s.w.prefix) + "</span>";
      function step() {
        if (k >= steps.length) { note.textContent = H.L(s.w.end); return; }
        var st = steps[k];
        cands.innerHTML = st.c.map(function (c, i) { return '<div class="hc' + (i === 0 ? " top" : "") + '"><span>' + H.T(c[0]) + '</span><i style="--w:' + c[1] + '%"></i><b>' + H.num(c[1]) + "%</b></div>"; }).join("");
        note.textContent = st.n ? H.L(st.n) : "";
        t.add(setTimeout(function () {
          var sp = document.createElement("span"); sp.className = "tk c" + (k % 6); sp.textContent = " " + H.L(st.c[0][0]); line.appendChild(sp); k++;
          t.add(setTimeout(step, reduce ? 300 : 900));
        }, reduce ? 300 : 1700));
      }
      step();
      el._replay = function () { t.clear(); k = 0; line.innerHTML = '<span class="pre">' + H.T(s.w.prefix) + "</span>"; step(); };
      return t.clear;
    }
  };

  /* ---------- loan calculator: flat vs reducing ---------- */
  function emi(P, r, n) { var i = r / 1200; return i === 0 ? P / n : P * i * Math.pow(1 + i, n) / (Math.pow(1 + i, n) - 1); }
  function rateFor(P, pay, n) { var lo = 0, hi = 200; for (var k = 0; k < 80; k++) { var m = (lo + hi) / 2; if (emi(P, m, n) > pay) hi = m; else lo = m; } return (lo + hi) / 2; }
  A.loan = {
    html: function (s, H) {
      var w = s.w;
      return '<div class="card loan"><div class="lin"><label>' + H.T(w.amount) + '<input type="number" id="lP" value="500000" min="10000" step="10000"></label><label>' + H.T(w.rate) + '<input type="number" id="lR" value="12" min="1" max="60" step="0.5"></label><label>' + H.T(w.months) + '<input type="number" id="lN" value="24" min="3" max="120" step="1"></label></div>' +
        '<div class="two tight"><div class="lcol"><h3>' + H.T(w.flat) + '</h3><div id="lF"></div></div><div class="lcol"><h3>' + H.T(w.reducing) + '</h3><div id="lD"></div></div></div><p class="win" id="lEff"></p><p class="hint">' + H.T(w.note) + "</p></div>";
    },
    init: function (el, s, H) { A.loan.calc(el, s, H); el._loan = function () { A.loan.calc(el, s, H); }; },
    calc: function (el, s, H) {
      var w = s.w, P = +el.querySelector("#lP").value || 0, R = +el.querySelector("#lR").value || 0, N = Math.max(1, +el.querySelector("#lN").value || 1);
      var fI = P * R / 100 * N / 12, fPay = (P + fI) / N, dPay = emi(P, R, N), dI = dPay * N - P, eff = rateFor(P, fPay, N);
      function rows(pay, int) { return '<div class="lr"><span>' + H.T(w.monthly) + "</span><b>৳" + H.fmt(pay) + '</b></div><div class="lr"><span>' + H.T(w.interest) + "</span><b>৳" + H.fmt(int) + '</b></div><div class="lr"><span>' + H.T(w.total) + "</span><b>৳" + H.fmt(P + int) + "</b></div>"; }
      el.querySelector("#lF").innerHTML = rows(fPay, fI);
      el.querySelector("#lD").innerHTML = rows(dPay, dI);
      el.querySelector("#lEff").textContent = H.L(w.eff).replace("{r}", H.num(R)).replace("{e}", H.num(eff.toFixed(1)));
    }
  };

  /* ---------- sycophancy: same idea, two framings ---------- */
  A.syco = {
    html: function (s, H) {
      var b = s.w.frames.map(function (f, i) { return '<button class="btn ' + (i ? "ghost " : "") + 'small" data-act="syco" data-i="' + i + '">' + H.T(f.label) + "</button>"; }).join("");
      return '<div class="card"><div class="row" id="sybtn">' + b + '</div><div class="ai"><div class="ai-top">' + H.T(H.U.aiName) + '</div><div class="ubub" id="syu"></div><div class="abub"><p id="sya"></p></div></div><p class="hint">' + H.T(s.w.note) + "</p></div>";
    },
    init: function (el, s, H) {
      var t = timers();
      function show(i) {
        t.clear();
        var f = s.w.frames[i]; el.querySelectorAll("#sybtn .btn").forEach(function (b, j) { b.classList.toggle("ghost", j !== i); });
        el.querySelector("#syu").textContent = H.L(f.user);
        var out = el.querySelector("#sya"), txt = Array.from(H.L(f.ai)), k = 0;
        if (reduce) { out.textContent = txt.join(""); return; }
        out.textContent = "";
        t.add(setInterval(function () { k += 3; out.textContent = txt.slice(0, k).join(""); if (k >= txt.length) t.clear(); }, 30));
      }
      el._syco = show; show(0);
      return t.clear;
    }
  };

  /* ---------- bias: learning from past decisions ---------- */
  A.bias = {
    html: function (s, H) {
      var w = s.w;
      function dots(list) { return list.map(function (c, i) { return '<i class="dot ' + c + '" style="--i:' + i + '"></i>'; }).join(""); }
      var past = [], pool = [], pick = ["a", "a", "a", "a", "a", "b"];
      for (var i = 0; i < 20; i++) past.push(i % 5 === 4 ? "b" : "a");
      for (var j = 0; j < 20; j++) pool.push(j % 2 ? "b" : "a");
      return '<div class="card bias" id="bias"><div class="bst"><h3>1. ' + H.T(w.past) + '</h3><div class="dots">' + dots(past) + '</div></div><div class="barr">→ ' + H.T(w.learns) + ' →</div><div class="bst"><h3>2. ' + H.T(w.pool) + '</h3><div class="dots">' + dots(pool) + '</div></div><div class="barr">→</div><div class="bst"><h3>3. ' + H.T(w.top) + '</h3><div class="dots">' + dots(pick) + "</div></div>" +
        '<div class="blg"><span><i class="dot a"></i> ' + H.T(w.a) + '</span><span><i class="dot b"></i> ' + H.T(w.b) + '</span></div><button class="btn ghost small" data-act="biasPlay">↻ ' + H.T(H.U.replay2) + "</button></div>";
    },
    init: function (el) { var b = el.querySelector("#bias"); setTimeout(function () { b && b.classList.add("run"); }, 50); el._replay = function () { b.classList.remove("run"); void b.offsetWidth; b.classList.add("run"); }; }
  };

  /* ---------- generic flow (data journeys, scams, agents) ---------- */
  A.flow = {
    html: function (s, H) {
      var w = s.w;
      var tg = (w.toggles || []).map(function (x) { return '<label class="tg"><input type="checkbox" data-flow="' + x.id + '"' + (x.on ? " checked" : "") + "> " + H.T(x.t) + "</label>"; }).join("");
      return '<div class="card flow" id="flow">' + (tg ? '<div class="tgs">' + tg + "</div>" : "") + '<div class="fnodes" id="fnodes"></div><p class="hint" id="fnote"></p><button class="btn ghost small" data-act="flowPlay">↻ ' + H.T(H.U.replay2) + "</button></div>";
    },
    init: function (el, s, H) {
      var w = s.w;
      function draw() {
        var on = {}; el.querySelectorAll("[data-flow]").forEach(function (c) { on[c.getAttribute("data-flow")] = c.checked; });
        var vis = w.nodes.filter(function (n) { return (!n.need || [].concat(n.need).every(function (x) { return on[x]; })) && (!n.unless || ![].concat(n.unless).some(function (u) { return on[u]; })); });
        el.querySelector("#fnodes").innerHTML = vis.map(function (n, i) {
          return (i ? '<div class="farr" style="--i:' + i + '">↓</div>' : "") + '<div class="fn ' + (n.k || "") + '" style="--i:' + i + '"><b>' + H.T(n.t) + "</b>" + (n.d ? "<span>" + H.T(n.d) + "</span>" : "") + "</div>";
        }).join("");
        var note = (w.notes || []).filter(function (x) { return on[x.id]; }).map(function (x) { return H.L(x.t); }).join(" ");
        el.querySelector("#fnote").textContent = note || H.L(w.base || "");
        var f = el.querySelector("#flow"); f.classList.remove("run"); void f.offsetWidth; f.classList.add("run");
      }
      el._flow = draw; draw();
    }
  };

  /* ---------- AI-text detector illustration ---------- */
  A.detector = {
    html: function (s, H) {
      var w = s.w;
      var rows = w.rows.map(function (r, i) { return '<div class="drow"><span>' + H.T(r.t) + '</span><div class="mb"><i style="--w:' + r.v + "%;--d:" + (i * 0.4) + 's" class="' + (r.v > 50 ? "hi" : "") + '"></i></div><b>' + H.num(r.v) + "%</b>" + (r.tag ? '<em class="' + (r.ok ? "ok" : "bad") + '">' + H.T(r.tag) + "</em>" : "") + "</div>"; }).join("");
      return '<div class="card det" id="det"><h3>' + H.T(w.h) + "</h3>" + rows + '<p class="hint">' + H.T(w.note) + '</p><button class="btn ghost small" data-act="detPlay">↻ ' + H.T(H.U.replay2) + "</button></div>";
    },
    init: function (el) { var d = el.querySelector("#det"); setTimeout(function () { d && d.classList.add("run"); }, 50); el._replay = function () { d.classList.remove("run"); void d.offsetWidth; d.classList.add("run"); }; }
  };

  /* ---------- noise to picture (how image generators work) ---------- */
  function sceneColor(x, y) {
    var sx = x - 12, sy = y - 2;
    if (sx * sx + sy * sy <= 2.3) return [250, 204, 21];
    if (y >= 3 && y <= 4 && x >= 3 + (4 - y) && x <= 7 - (4 - y)) return [185, 28, 28];
    if (y >= 5 && y <= 8 && x >= 3 && x <= 7) return (x === 5 && y >= 7) ? [69, 26, 3] : [214, 180, 140];
    if (y >= 8) return (x + y) % 3 ? [120, 94, 62] : [140, 112, 78];
    if (y >= 7 && (x < 2 || x > 9)) return [96, 140, 70];
    return [125 + y * 8, 180 + y * 5, 230];
  }
  A.noise = {
    html: function (s, H) {
      var c = ""; for (var i = 0; i < 192; i++) c += "<i></i>";
      return '<div class="card noise"><div class="nwrap"><div class="ngrid" id="ngrid">' + c + '</div><div class="nside"><b id="nstep"></b><p id="nmsg"></p></div></div><p class="hint">' + H.T(s.w.note) + '</p><button class="btn ghost small" data-act="detPlay">↻ ' + H.T(H.U.replay2) + "</button></div>";
    },
    init: function (el, s, H) {
      var t = timers(), cells = el.querySelectorAll("#ngrid i"), steps = s.w.steps, seed = [];
      for (var i = 0; i < 192; i++) seed.push([Math.random() * 255, Math.random() * 255, Math.random() * 255]);
      function paint(k) {
        var a = k / (steps.length - 1);
        cells.forEach(function (c, i) {
          var x = i % 16, y = Math.floor(i / 16), g = sceneColor(x, y), n = seed[i];
          c.style.background = "rgb(" + [0, 1, 2].map(function (j) { return Math.round(n[j] * (1 - a) + g[j] * a); }).join(",") + ")";
        });
        el.querySelector("#nstep").textContent = H.L(s.w.stepLabel).replace("{n}", H.num(k + 1)).replace("{t}", H.num(steps.length));
        el.querySelector("#nmsg").textContent = H.L(steps[k]);
      }
      function run() { t.clear(); var k = 0; paint(0); if (reduce) { paint(steps.length - 1); return; } t.add(setInterval(function () { k++; paint(k); if (k >= steps.length - 1) t.clear(); }, 1300)); }
      el._replay = run; run();
      return t.clear;
    }
  };

  /* ---------- curves over time (memory, scores) ---------- */
  A.curve = {
    html: function (s, H) {
      var w = s.w, W = 320, Hh = 170, L = 34, B = 140, n = w.xs.length;
      function X(i) { return L + i * (W - L - 12) / (n - 1); }
      function Y(v) { return B - v * (B - 14) / 100; }
      var grid = [0, 50, 100].map(function (v) { return '<line x1="' + L + '" x2="' + (W - 8) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" class="cg"/><text x="' + (L - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end" class="ct">' + H.num(v) + "%</text>"; }).join("");
      var xl = w.xs.map(function (x, i) { return '<text x="' + X(i) + '" y="' + (B + 18) + '" text-anchor="middle" class="ct">' + H.esc(H.L(x)) + "</text>"; }).join("");
      var ln = w.lines.map(function (l, j) { return '<polyline class="cl ' + (l.k || "") + '" style="--d:' + (j * 0.9) + 's" points="' + l.pts.map(function (v, i) { return X(i) + "," + Y(v); }).join(" ") + '"/>' + l.pts.map(function (v, i) { return '<circle class="cd ' + (l.k || "") + '" style="--d:' + (j * 0.9 + 0.25 * i) + 's" cx="' + X(i) + '" cy="' + Y(v) + '" r="3.5"/>'; }).join(""); }).join("");
      var lg = w.lines.map(function (l) { return '<span><i class="lk ' + (l.k || "") + '"></i> ' + H.T(l.t) + "</span>"; }).join("");
      return '<div class="card curve" id="curve">' + (w.h ? "<h3>" + H.T(w.h) + "</h3>" : "") + '<svg viewBox="0 0 ' + W + " " + Hh + '" role="img" aria-label="' + H.esc(H.L(w.h || "")) + '">' + grid + xl + ln + '</svg><div class="blg">' + lg + '</div><p class="hint">' + H.T(w.note) + '</p><button class="btn ghost small" data-act="detPlay">↻ ' + H.T(H.U.replay2) + "</button></div>";
    },
    init: function (el) { var d = el.querySelector("#curve"); setTimeout(function () { d && d.classList.add("run"); }, 50); el._replay = function () { d.classList.remove("run"); void d.offsetWidth; d.classList.add("run"); }; }
  };

  /* ---------- rows: a formula that silently skips rows ---------- */
  A.rows = {
    html: function (s, H) {
      var w = s.w;
      return '<div class="card rowsa"><p class="fx"><code>' + H.esc(w.formula) + '</code></p><div class="rgrid" id="rgrid"></div>' +
        '<div class="rtot"><div><span>' + H.T(w.sheetSays) + '</span><b id="rFx"></b></div><div><span>' + H.T(w.truth) + '</span><b id="rTr"></b></div></div><p class="win" id="rMsg"></p>' +
        '<div class="row"><button class="btn small" data-act="rowsAdd">+ ' + H.T(w.add) + '</button><button class="btn ghost small" data-act="rowsReset">↺ ' + H.T(w.reset) + '</button></div><p class="hint">' + H.T(w.note) + "</p></div>";
    },
    init: function (el, s, H) {
      var w = s.w, blanks = 0;
      function draw() {
        var list = w.rows.slice(), at = w.blankAt.slice(0, blanks);
        at.slice().sort(function (a, b) { return b - a; }).forEach(function (p) { list.splice(p, 0, null); });
        var filled = list.filter(function (r) { return r; }).length, fx = 0, tr = 0;
        var html = list.map(function (r, i) {
          var inR = i < filled;
          if (r) { tr += r.v; if (inR) fx += r.v; }
          var cls = r ? (inR ? "in" : "out") : "blank";
          return '<div class="rr ' + cls + '" style="--i:' + i + '"><span>' + H.num(i + 2) + "</span><span>" + (r ? H.T(r.t) : "") + "</span><b>" + (r ? "৳" + H.fmt(r.v) : "") + "</b><em>" + (r ? (inR ? "✓" : H.T(w.skipped)) : H.T(w.blank)) + "</em></div>";
        }).join("");
        el.querySelector("#rgrid").innerHTML = html;
        el.querySelector("#rFx").textContent = "৳" + H.fmt(fx);
        el.querySelector("#rTr").textContent = "৳" + H.fmt(tr);
        var m = el.querySelector("#rMsg");
        m.textContent = H.L(fx === tr ? w.same : w.diff).replace("{d}", H.fmt(tr - fx));
        m.classList.toggle("bad", fx !== tr);
        var add = el.querySelector('[data-act="rowsAdd"]'); if (add) add.disabled = blanks >= w.blankAt.length;
      }
      el._acts = {
        rowsAdd: function () { if (blanks < w.blankAt.length) { blanks++; draw(); } },
        rowsReset: function () { blanks = 0; draw(); }
      };
      draw();
    }
  };

  /* ---------- score: how a scoring model adds up points ---------- */
  A.score = {
    html: function (s, H) {
      var w = s.w;
      var tg = (w.toggles || []).map(function (x) { return '<label class="tg"><input type="checkbox" data-score="' + x.id + '"> ' + H.T(x.t) + "</label>"; }).join("");
      return '<div class="card scorea" id="scorea">' + (tg ? '<div class="tgs">' + tg + "</div>" : "") + '<div id="sbars"></div><div class="stot"><span>' + H.T(w.totalL) + '</span><b id="sTot"></b><span class="spass">' + H.T(w.passL) + " " + H.num(w.pass) + '</span></div><p class="win" id="sRes"></p><p class="hint" id="sNote"></p></div>';
    },
    init: function (el, s, H) {
      var w = s.w;
      function draw() {
        var on = {}; el.querySelectorAll("[data-score]").forEach(function (c) { on[c.getAttribute("data-score")] = c.checked; });
        var tot = 0, max = 0;
        w.factors.forEach(function (f) { max = Math.max(max, f.max); });
        el.querySelector("#sbars").innerHTML = w.factors.map(function (f, i) {
          var p = (f.alt && on[f.alt.id]) ? f.alt.pts : f.pts, ch = f.alt && on[f.alt.id];
          tot += p;
          return '<div class="sb' + (ch ? " ch" : "") + '" style="--i:' + i + '"><span>' + H.T(f.t) + (f.v ? "<small>" + H.T(ch ? f.alt.v : f.v) + "</small>" : "") + '</span><div class="mb"><i style="--w:' + Math.round(100 * p / f.max) + '%"></i></div><b>' + H.num(p) + "/" + H.num(f.max) + "</b></div>";
        }).join("");
        el.querySelector("#sTot").textContent = H.num(tot);
        var ok = tot >= w.pass, r = el.querySelector("#sRes");
        r.textContent = H.L(ok ? w.yes : w.no); r.classList.toggle("bad", !ok);
        var note = (w.notes || []).filter(function (x) { return on[x.id]; }).map(function (x) { return H.L(x.t); }).join(" ");
        el.querySelector("#sNote").textContent = note || H.L(w.note || "");
        var c = el.querySelector("#scorea"); c.classList.remove("run"); void c.offsetWidth; c.classList.add("run");
      }
      el._score = draw; draw();
    }
  };

  /* ---------- clicks and inputs from the engine ---------- */
  A._click = function (act, el, H) {
    var root = document.getElementById("anim");
    if (act === "tokS") { var s = tokScreen; var x = s.w.samples[+el.getAttribute("data-i")]; var ti = document.getElementById("tokin"); if (ti) ti.value = x.text; drawTok(); }
    else if (act === "ctxPlay") { var c = document.getElementById("ctx"); c.classList.remove("run"); void c.offsetWidth; c.classList.add("run"); }
    else if (act === "cut") {
      var m = el.getAttribute("data-m"), cut = document.getElementById("cut");
      cut.classList.toggle("web", m === "web"); cut.classList.toggle("mem", m !== "web");
      cut.querySelectorAll(".cbtns .btn").forEach(function (b) { b.classList.toggle("ghost", b !== el); });
      var sc = window.TBYT.chapters[window.TBYT_ENGINE.state().n].screens[window.TBYT_ENGINE.state().i];
      document.getElementById("cmsg").textContent = H.L(m === "web" ? sc.w.webMsg : sc.w.memMsg);
      cut.classList.remove("run"); void cut.offsetWidth; cut.classList.add("run");
    }
    else if (act === "syco" && root && root._syco) root._syco(+el.getAttribute("data-i"));
    else if ((act === "predPlay" || act === "biasPlay" || act === "detPlay") && root && root._replay) root._replay();
    else if (act === "flowPlay" && root && root._flow) root._flow();
    else if (root && root._acts && root._acts[act]) root._acts[act](el);
    else { var wk = document.getElementById("walkanim"); if (wk && wk._acts && wk._acts[act]) wk._acts[act](el); }
  };
  A._input = function (t) {
    var root = document.getElementById("anim");
    if (t.id === "tokin") drawTok();
    else if (t.id === "emails") {
      var n = +t.value;
      var f = function (v) { return window.TBYT_ANIM._fmt(v); };
      document.getElementById("en").textContent = f(n);
      document.getElementById("ten").textContent = f(n * 350);
      document.getElementById("tbn").textContent = f(n * 1050);
    }
    else if (/^l[PRN]$/.test(t.id) && root && root._loan) root._loan();
    else if (t.hasAttribute("data-flow") && root && root._flow) root._flow();
    else if (t.hasAttribute("data-score") && root && root._score) root._score();
  };
  A._fmt = function (v) { var s = Math.round(v).toLocaleString("en-IN"); return document.documentElement.lang === "bn" ? s.replace(/[0-9]/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }) : s; };

  window.TBYT_ANIM = A;
})();
