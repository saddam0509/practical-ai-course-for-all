/* Practical AI Course: animations for the new chapters.
   builder  (1.2): add ingredients to an ask and watch the post change.
   contract (3.10): change an API contract and watch a React and a Flutter app react.
   Loaded after anim.js and before engine.js. Clicks reach these through root._acts. */
(function () {
  var A = window.TBYT_ANIM || {};

  /* ---------- builder: goal, reader, facts, format, limits ---------- */
  A.builder = {
    html: function (s, H) {
      var w = s.w;
      var chips = w.chips.map(function (c) { return '<button class="chip" data-act="bChip" data-id="' + c.id + '" aria-pressed="false">+ ' + H.T(c.t) + "</button>"; }).join("");
      return '<div class="card bld"><div class="chips">' + chips + "</div>" +
        '<div><p class="ql">' + H.T(w.promptL) + '</p><div class="bprompt" id="bPrompt"></div></div>' +
        '<div><p class="ql">' + H.T(w.outL) + '</p><div class="bout" id="bOut"></div></div>' +
        '<div class="gmeter" id="bMeter"><span>' + H.T(w.meterL) + '</span><div class="mb"><i id="bBar"></i></div><b id="bPct"></b></div>' +
        '<p class="hint" id="bNote"></p><div class="row"><button class="btn ghost small" data-act="bReset">↺ ' + H.T(w.reset) + "</button></div></div>";
    },
    init: function (el, s, H) {
      var w = s.w, on = {}, last = null;
      function draw() {
        var n = 0;
        var pr = H.esc(H.L(w.base)) + w.chips.map(function (c) {
          if (!on[c.id]) return "";
          n++;
          return " " + (c.id === last ? "<mark>" : "") + H.esc(H.L(c.add)) + (c.id === last ? "</mark>" : "");
        }).join("");
        el.querySelector("#bPrompt").innerHTML = pr;
        el.querySelector("#bOut").innerHTML = w.lines.map(function (ln) {
          var good = !!on[ln.need];
          if (good && !ln.good) return "";
          return '<p class="' + (good ? (ln.need === last ? "in" : "") : "gen") + '">' + H.TB(good ? ln.good : ln.gen) + "</p>";
        }).join("");
        var pct = Math.max(0, 100 - Math.round(100 * n / w.chips.length));
        el.querySelector("#bBar").style.width = pct + "%";
        el.querySelector("#bPct").textContent = H.num(pct) + "%";
        el.querySelector("#bMeter").classList.toggle("low", pct <= 20);
        var nt = w.notes[n] || w.notes._;
        el.querySelector("#bNote").textContent = H.L(nt);
        el.querySelectorAll('[data-act="bChip"]').forEach(function (b) {
          var o = !!on[b.getAttribute("data-id")];
          b.classList.toggle("on", o); b.setAttribute("aria-pressed", o);
        });
      }
      el._acts = {
        bChip: function (b) { var id = b.getAttribute("data-id"); on[id] = !on[id]; last = on[id] ? id : null; draw(); },
        bReset: function () { on = {}; last = null; draw(); }
      };
      draw();
    }
  };

  /* ---------- contract: one OpenAPI file, two apps ---------- */
  A.contract = {
    html: function (s, H) {
      var w = s.w;
      return '<div class="card"><div class="ctr"><div class="ctl">' +
        '<div class="modes" role="group">' +
          '<button class="btn small" data-act="cMode" data-m="gen">' + H.T(w.modeGen) + '</button>' +
          '<button class="btn small ghost" data-act="cMode" data-m="hand">' + H.T(w.modeHand) + "</button></div>" +
        '<div id="cSpec"></div>' +
        '<div class="row"><button class="btn small" data-act="cRen">' + H.T(w.ren) + '</button><button class="btn small" data-act="cSt">' + H.T(w.st) + "</button></div>" +
        '<div class="row"><button class="btn small" data-act="cFix">' + H.T(w.fix) + '</button><button class="btn ghost small" data-act="cReset">↺ ' + H.T(w.reset) + "</button></div>" +
        "</div><div class=\"ctl\"><p class=\"ql\">" + H.T(w.mockH) + '</p><div class="mock-srv" id="cMock"></div><div class="apps"><div class="appm" id="cWeb"></div><div class="appm" id="cApp"></div></div></div></div>' +
        '<p class="win" id="cNote"></p></div>';
    },
    init: function (el, s, H) {
      var w = s.w, st;
      function reset() { st = {mode: "gen", ren: false, sts: false, fixRen: false, fixSt: false}; }
      reset();
      function specLines() {
        var L = [
          "components:",
          "  schemas:",
          "    Order:",
          "      type: object",
          {t: "      required: [id, " + (st.ren ? "totalPoisha" : "total") + ", status]", add: st.ren},
          "      properties:",
          "        id: { type: integer }"
        ];
        if (st.ren) {
          L.push({t: "        totalPoisha:", add: true});
          L.push({t: "          type: integer", add: true});
          L.push({t: "          description: Amount in poisha (100 = ৳1)", add: true});
        } else L.push("        total: { type: number }");
        L.push("        status:");
        L.push("          type: string");
        L.push({t: "          enum: [placed, packed, " + (st.sts ? "out_for_delivery, " : "") + "delivered]", add: st.sts});
        return L;
      }
      function money(n) { return "৳" + H.fmt(n); }
      function statusLabel(k) { return H.L(w.status[k] || w.status.unknown); }
      function appPanel(kind) {
        var gen = st.mode === "gen", errs = [], wrongVal = false, total, stat, unk = false;
        var needRen = st.ren && !st.fixRen, needSt = st.sts && !st.fixSt;
        if (gen) {
          if (needRen) errs.push(kind === "web" ? w.errWebRen : w.errAppRen);
          if (needSt) errs.push(kind === "web" ? w.errWebSt : w.errAppSt);
          total = money(1240); stat = statusLabel(st.sts && st.fixSt ? "out_for_delivery" : "packed");
        } else {
          if (needRen) { total = kind === "web" ? "৳NaN" : "৳0"; wrongVal = true; } else total = money(1240);
          if (needSt) { stat = statusLabel("unknown"); unk = true; wrongVal = true; }
          else stat = statusLabel(st.sts ? "out_for_delivery" : "packed");
        }
        var cls = errs.length ? "red" : (wrongVal ? "warn" : "");
        var title = kind === "web" ? w.webH : w.appH;
        var body = errs.length ? '<p class="hint">' + H.T(w.oldBuild) + "</p>" :
          "<p>" + H.T(w.orderL) + ' #1042</p><p class="big">' + H.esc(total) + '</p><span class="st' + (unk ? " unk" : "") + '">' + H.esc(stat) + "</span>";
        var bs = errs.length ? '<div class="bs err">✕ ' + errs.map(function (e) { return H.esc(e); }).join("\n✕ ") + "</div>"
          : '<div class="bs ' + (wrongVal ? "warn" : "ok") + '">' + H.T(wrongVal ? w.buildWrong : w.buildOk) + "</div>";
        return {cls: cls, html: '<div class="at"><span>' + H.T(title) + "</span><span>" + (kind === "web" ? "React · TS" : "Flutter · Dart") + '</span></div><div class="ab">' + body + "</div>" + bs};
      }
      function draw(pulse) {
        el.querySelector("#cSpec").innerHTML = window.TBYT_ENGINE && window.TBYT_ENGINE.mock
          ? window.TBYT_ENGINE.mock({type: "code", file: {en: "openapi.yaml", bn: "openapi.yaml"}, lines: specLines()})
          : "<pre>" + specLines().map(function (x) { return H.esc(typeof x === "string" ? x : x.t); }).join("\n") + "</pre>";
        var json = "{\n  \"id\": 1042,\n  " + (st.ren ? "\"totalPoisha\": 124000" : "\"total\": 1240") + ",\n  \"status\": \"" + (st.sts ? "out_for_delivery" : "packed") + "\"\n}";
        el.querySelector("#cMock").innerHTML = '<span class="req">GET /orders/1042 → 200</span>\n' + H.esc(json);
        ["web", "app"].forEach(function (k) {
          var p = appPanel(k), box = el.querySelector(k === "web" ? "#cWeb" : "#cApp");
          box.className = "appm " + p.cls; box.innerHTML = p.html;
          if (pulse) { box.classList.remove("pulse"); void box.offsetWidth; box.classList.add("pulse"); }
        });
        var red = st.mode === "gen" && ((st.ren && !st.fixRen) || (st.sts && !st.fixSt));
        var wrong = st.mode === "hand" && ((st.ren && !st.fixRen) || (st.sts && !st.fixSt));
        var changed = st.ren || st.sts;
        var note = red ? w.noteRed : (wrong ? w.noteWrong : (changed ? w.noteFixed : w.noteBase));
        var n = el.querySelector("#cNote"); n.textContent = H.L(note); n.classList.toggle("bad", red || wrong);
        el.querySelectorAll('[data-act="cMode"]').forEach(function (b) { b.classList.toggle("ghost", b.getAttribute("data-m") !== st.mode); });
        var r = el.querySelector('[data-act="cRen"]'); if (r) r.disabled = st.ren;
        var t = el.querySelector('[data-act="cSt"]'); if (t) t.disabled = st.sts;
        var f = el.querySelector('[data-act="cFix"]'); if (f) f.disabled = !((st.ren && !st.fixRen) || (st.sts && !st.fixSt));
      }
      el._acts = {
        cMode: function (b) { var m = b.getAttribute("data-m"); reset(); st.mode = m; draw(true); },
        cRen: function () { st.ren = true; draw(true); },
        cSt: function () { st.sts = true; draw(true); },
        cFix: function () { if (st.ren) st.fixRen = true; if (st.sts) st.fixSt = true; draw(true); },
        cReset: function () { var m = st.mode; reset(); st.mode = m; draw(false); }
      };
      draw(false);
    }
  };

  /* ---------- walk (home page): an animated tour of how one chapter plays ---------- */
  var reduceW = false;
  try { reduceW = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  A.walk = {
    html: function (w, H) {
      var tabs = w.steps.map(function (st, i) { return '<button class="wtab" data-act="wStep" data-i="' + i + '" aria-pressed="false"><span class="wn">' + H.num(i + 1) + '</span><span class="wt">' + H.T(st.t) + '</span><i class="wbar"><b></b></i></button>'; }).join("");
      return '<div class="walk"><div class="wscreen"><div class="wtop"><span class="dots"><i></i><i></i><i></i></span><span id="wTitle"></span><button class="wplay" data-act="wPlay" id="wPlay"></button></div><div class="wstage" id="wStage" aria-live="polite"></div><p class="wcap" id="wCap"></p></div><div class="wtabs">' + tabs + "</div></div>";
    },
    init: function (el, w, H) {
      var k = 0, playing = !reduceW, timer = null, T = H.T, TB = H.TB || H.T, esc = H.esc;
      function d(i) { return reduceW ? "" : ' style="animation-delay:' + (i * 0.55).toFixed(2) + 's"'; }
      var draw = {
        story: function (st) {
          return '<div class="wph"><div class="wphh">' + T(st.who) + "</div>" + st.msgs.map(function (m, i) { return '<div class="wbub' + (m.me ? " me" : "") + ' wi"' + d(i) + ">" + T(m.t) + "</div>"; }).join("") + "</div>";
        },
        decide: function (st) {
          return '<p class="wq wi"' + d(0) + ">" + T(st.q) + "</p>" + st.opts.map(function (o, i) { return '<div class="wopt wi' + (i === st.pick ? " wpick" : "") + '"' + d(i + 1) + ">" + T(o) + "</div>"; }).join("") +
            '<p class="wres wi"' + d(st.opts.length + 2) + ">" + T(st.res) + "</p>";
        },
        check: function (st) {
          return '<div class="wai wi"' + d(0) + "><b>AI</b> " + T(st.ai) + "</div>" + st.claims.map(function (c, i) { return '<div class="wcl wi"' + d(i + 1) + '><span class="wstamp ' + (c.ok ? "ok" : "no") + '"' + (reduceW ? "" : ' style="animation-delay:' + ((i + 1) * 0.55 + 0.6).toFixed(2) + 's"') + ">" + (c.ok ? "✓" : "✕") + "</span>" + T(c.t) + "</div>"; }).join("");
        },
        hood: function (st) {
          return '<p class="wline wi"' + d(0) + ">" + T(st.line) + ' <span class="wcur">▍</span></p>' + st.words.map(function (x, i) { return '<div class="wword wi"' + d(i + 1) + "><span>" + T(x.w) + '</span><i><b style="--w:' + x.p + '%"></b></i><em>' + H.num(x.p) + "%</em></div>"; }).join("");
        },
        grow: function (st) {
          return st.skills.map(function (x, i) { return '<div class="wsk wi"' + d(i) + "><span>" + T(x.n) + '</span><i><b style="--w:' + x.v + '%"></b></i></div>'; }).join("") + '<div class="whab wi"' + d(st.skills.length + 1) + ">" + T(st.habit) + "</div>";
        }
      };
      function show(i) {
        k = i; var st = w.steps[k];
        el.querySelector("#wStage").innerHTML = '<div class="wkind wk-' + st.k + '">' + draw[st.k](st) + "</div>";
        el.querySelector("#wTitle").textContent = H.L(st.t);
        el.querySelector("#wCap").textContent = H.L(st.d);
        el.querySelectorAll(".wtab").forEach(function (b, j) { b.classList.toggle("on", j === k); b.classList.toggle("seen", j < k); b.setAttribute("aria-pressed", String(j === k)); var bar = b.querySelector("b"); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; });
        el.classList.toggle("paused", !playing);
        clearTimeout(timer);
        if (playing) timer = setTimeout(function () { show((k + 1) % w.steps.length); }, w.ms || 6500);
      }
      function setPlay(p) { playing = p; el.querySelector("#wPlay").textContent = (p ? "❚❚ " : "▶ ") + H.L(p ? w.pause : w.play); show(k); }
      el._acts = {
        wStep: function (b) { playing = false; setPlay(false); show(+b.getAttribute("data-i")); },
        wPlay: function () { setPlay(!playing); }
      };
      el.style.setProperty("--wms", ((w.ms || 6500) / 1000) + "s");
      setPlay(playing);
      return function () { clearTimeout(timer); };
    }
  };

  window.TBYT_ANIM = A;
})();
