/* THE GREAT C1 CHRISTMAS CHALLENGE — application engine
   Vanilla JS, no dependencies. Progress is stored in localStorage. */
(function () {
  "use strict";
  var C = window.C1X;
  var STORE_KEY = "c1-christmas-challenge-2627";

  /* ------------------------------------------------------------------ */
  /* Reference data                                                     */
  /* ------------------------------------------------------------------ */
  C.units = {
    1: "Unit 1 · Family, personality & relationships",
    2: "Unit 2 · Education & language learning",
    3: "Unit 3 · Jobs & working life",
    4: "Unit 4 · Homes & house features",
    5: "Unit 5 · Back to nature: landscapes"
  };
  C.unitShort = { 1: "Relationships", 2: "Education", 3: "Work", 4: "Homes", 5: "Landscapes" };
  var AREAS = [
    { key: "vocab", num: "01", name: "Vocabulary Lab", art: "vocab", desc: "Idioms in disguise, collocations, phrasal verbs, word formation and the odd intruder." },
    { key: "grammar", num: "02", name: "Grammar Gym", art: "grammar", desc: "Tenses, auxiliaries, emphasis, infinitives, noun phrases and reported speech — with a reminder before every workout." },
    { key: "uoe", num: "03", name: "Use of English Challenge", art: "uoe", desc: "Exam-style cloze, word formation, key word transformations and an error hunt that mixes all five units." },
    { key: "reading", num: "04", name: "Reading & Listening Lounge", art: "reading", desc: "Original columns, an absurd news story, a podcast and a radio report — with real audio." },
    { key: "speaking", num: "05", name: "Speaking Studio", art: "speaking", desc: "Eighteen slightly absurd but believable challenges with timers, useful language and self-assessment." }
  ];
  var AREA = {}; AREAS.forEach(function (a) { AREA[a.key] = a; });

  var ACTS = [].concat(C.vocab, C.grammar, C.uoe, C.reading);
  var ACT = {}; ACTS.forEach(function (a) { ACT[a.id] = a; });
  var ROOMS = C.escape.rooms; var ROOM = {}; ROOMS.forEach(function (r) { ROOM[r.id] = r; });
  var CARDS = C.speaking; var CARD = {}; CARDS.forEach(function (c) { CARD[c.id] = c; });

  /* ------------------------------------------------------------------ */
  /* Storage                                                            */
  /* ------------------------------------------------------------------ */
  var memoryOnly = false;
  function blank() { return { v: 1, acts: {}, speak: {}, last: null, created: Date.now() }; }
  var st = (function () {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) { var o = JSON.parse(raw); if (o && o.acts) { o.speak = o.speak || {}; return o; } }
    } catch (e) { memoryOnly = true; }
    return blank();
  })();
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { window.localStorage.setItem(STORE_KEY, JSON.stringify(st)); memoryOnly = false; }
      catch (e) { memoryOnly = true; }
      var n = document.getElementById("save-note");
      if (n) n.textContent = memoryOnly ? "Progress can’t be saved in this browser (private mode?)" : "Progress saved automatically";
    }, 150);
  }
  function actState(id) { return st.acts[id] || (st.acts[id] = { a: {}, r: {} }); }

  /* ------------------------------------------------------------------ */
  /* Helpers                                                            */
  /* ------------------------------------------------------------------ */
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function gapHtml(q) { return esc(q).replace(/\[\[ \]\]/g, "<span class='blank' aria-label='gap'>______</span>"); }
  function seeded(seedStr) {
    var h = 2166136261; for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
  }
  function order(n, seedStr) {
    var r = seeded(seedStr), a = []; for (var i = 0; i < n; i++) a.push(i);
    for (var j = n - 1; j > 0; j--) { var k = Math.floor(r() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; }
    return a;
  }
  var CONTR = [[/\bcan't\b/g, "cannot"], [/\bwon't\b/g, "will not"], [/\bshan't\b/g, "shall not"], [/n't\b/g, " not"], [/'m\b/g, " am"], [/'re\b/g, " are"], [/'ve\b/g, " have"], [/'ll\b/g, " will"]];
  function norm(s) {
    s = String(s || "").toLowerCase()
      .replace(/[\u2018\u2019\u02bc`´]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ").trim()
      .replace(/^["'(]+|["').,!?;:]+$/g, "").trim();
    CONTR.forEach(function (p) { s = s.replace(p[0], p[1]); });
    return s.replace(/\s*-\s*/g, "-").replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ").trim();
  }
  function stripFrame(input, item) {
    var s = norm(input);
    if (item.start) {
      var st0 = norm(item.start.replace(/\(that\)/i, "")).replace(/\s+$/, "");
      if (st0 && s.indexOf(st0 + " ") === 0) s = s.slice(st0.length + 1);
    }
    if (item.end) {
      var en = norm(item.end);
      if (en && en.length > 1 && s.slice(-en.length) === en) s = s.slice(0, -en.length).trim();
    }
    if (item.optThat && s.indexOf("that ") === 0) s = s.slice(5);
    return s.replace(/[,.]$/, "").trim();
  }
  function textCorrect(item, val) {
    if (val == null || String(val).trim() === "") return false;
    var s = item.t === "transform" ? stripFrame(val, item) : norm(val);
    return (item.acc || []).some(function (a) {
      var n = norm(a);
      if (item.optThat && n.indexOf("that ") === 0) n = n.slice(5);
      return n === s;
    });
  }
  function errlineCorrect(item, val) {
    val = val || {};
    if (item.ok) return !!val.ok;
    if (val.ok) return false;
    var s = norm(val.txt);
    if (!s) return false;
    return item.acc.some(function (a) {
      var n = norm(a);
      if (n === s) return true;
      var wordsIn = s.split(" ").length, wordsAcc = n.split(" ").length;
      return (" " + s + " ").indexOf(" " + n + " ") > -1 && wordsIn <= wordsAcc + 3;
    });
  }
  function isCorrect(item, val) {
    if (item.t === "mcq" || item.t === "match") return val === 0;
    if (item.t === "errline") return errlineCorrect(item, val);
    return textCorrect(item, val);
  }
  function hasAnswer(item, val) {
    if (item.t === "mcq" || item.t === "match") return typeof val === "number";
    if (item.t === "errline") return !!(val && (val.ok || (val.txt && val.txt.trim())));
    return !!(val && String(val).trim());
  }
  function unitTags(units) {
    return (units || []).map(function (u) { return "<span class='tag tag-u" + u + "' title='" + esc(C.units[u]) + "'>Unit " + u + " · " + esc(C.unitShort[u]) + "</span>"; }).join("");
  }

  /* ------------------------------------------------------------------ */
  /* Progress maths                                                     */
  /* ------------------------------------------------------------------ */
  function stats(act) {
    var s = st.acts[act.id], n = act.items.length, checked = 0, right = 0, answered = 0;
    if (s) {
      for (var i = 0; i < n; i++) {
        if (s.r[i] !== undefined) { checked++; if (s.r[i]) right++; }
        if (hasAnswer(act.items[i], s.a[i])) answered++;
      }
    }
    var status = checked === n ? "done" : (checked > 0 || answered > 0) ? "progress" : "new";
    return { n: n, checked: checked, right: right, answered: answered, status: status, pct: n ? Math.round(100 * right / n) : 0 };
  }
  function areaStats(key) {
    if (key === "speaking") {
      var done = CARDS.filter(function (c) { return st.speak[c.id] && st.speak[c.id].done; }).length;
      return { total: CARDS.length, done: done, started: done, right: 0, items: 0, acc: null };
    }
    var list = key === "escape" ? ROOMS : ACTS.filter(function (a) { return a.area === key; });
    var total = list.length, done = 0, started = 0, right = 0, checked = 0, items = 0;
    list.forEach(function (a) { var s = stats(a); items += s.n; right += s.right; checked += s.checked; if (s.status === "done") done++; if (s.status !== "new") started++; });
    return { total: total, done: done, started: started, right: right, checked: checked, items: items, acc: checked ? Math.round(100 * right / checked) : null };
  }
  function overall() {
    var units = 0, done = 0;
    AREAS.forEach(function (a) { var s = areaStats(a.key); units += s.total; done += s.done; });
    var e = areaStats("escape"); units += e.total; done += e.done;
    return { total: units, done: done, pct: units ? Math.round(100 * done / units) : 0 };
  }

  /* ------------------------------------------------------------------ */
  /* Layout                                                             */
  /* ------------------------------------------------------------------ */
  var main = $("#main");
  function setPage(html, title, parent) {
    main.innerHTML = html;
    document.title = (title ? title + " · " : "") + "The Great C1 Christmas Challenge";
    var back = $("#nav-back");
    back.hidden = !parent; back.dataset.href = parent || "#/";
    $$(".nav-areas a").forEach(function (a) { a.classList.toggle("on", location.hash.indexOf(a.getAttribute("href")) === 0 && a.getAttribute("href") !== "#/"); });
    var h = $("h1", main); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    window.scrollTo(0, 0);
    save();
  }
  function ring(pct, label) {
    var r = 34, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return "<div class='ring' role='img' aria-label='" + esc(label || pct + "% complete") + "'><svg viewBox='0 0 80 80'><circle cx='40' cy='40' r='" + r + "' class='ring-bg'/><circle cx='40' cy='40' r='" + r + "' class='ring-fg' stroke-dasharray='" + c.toFixed(1) + "' stroke-dashoffset='" + off.toFixed(1) + "'/></svg><span>" + pct + "%</span></div>";
  }
  function statusChip(s) {
    if (s.status === "done") return "<span class='chip chip-done'>Completed · " + s.right + "/" + s.n + "</span>";
    if (s.status === "progress") return "<span class='chip chip-prog'>In progress · " + s.checked + "/" + s.n + " checked</span>";
    return "<span class='chip'>Not started · " + s.n + " items</span>";
  }

  /* ------------------------------------------------------------------ */
  /* HOME                                                               */
  /* ------------------------------------------------------------------ */
  function resumeTarget() {
    var last = st.last;
    if (last && (ACT[last] || ROOM[last])) {
      var s = stats(ACT[last] || ROOM[last]);
      if (s.status !== "done") return last;
    }
    var unfinished = ACTS.concat(ROOMS).filter(function (a) { return stats(a).status === "progress"; });
    return unfinished.length ? unfinished[0].id : null;
  }
  function hrefFor(id) { return ROOM[id] ? "#/escape/" + id : "#/a/" + id; }
  function viewHome() {
    var o = overall(), res = resumeTarget(), resAct = res ? (ACT[res] || ROOM[res]) : null;
    var cards = AREAS.map(function (a) {
      var s = areaStats(a.key);
      var meta = a.key === "speaking" ? s.done + " of " + s.total + " challenges practised" : s.done + " of " + s.total + " activities completed" + (s.acc !== null ? " · " + s.acc + "% accuracy" : "");
      return "<a class='area-card' href='#/area/" + a.key + "'><div class='area-art'>" + C.art(a.art, a.name) + "</div><div class='area-body'><span class='area-num'>No. " + a.num + "</span><h2>" + esc(a.name) + "</h2><p>" + esc(a.desc) + "</p><div class='bar' aria-hidden='true'><i style='width:" + (s.total ? Math.round(100 * s.done / s.total) : 0) + "%'></i></div><span class='area-meta'>" + meta + "</span></div></a>";
    }).join("");
    var e = areaStats("escape");
    setPage(
      "<section class='hero'><div class='hero-text'><p class='eyebrow'>EOI Huelva · C1.2 · Christmas 2026</p><h1>The Great C1 Christmas Challenge</h1><p class='sub'>Five units. One festive mission. Can you keep your English sharp over Christmas?</p>" +
      "<div class='hero-actions'>" + (resAct ? "<a class='btn btn-gold' href='" + hrefFor(res) + "'>Resume: " + esc(resAct.title) + " →</a>" : "<a class='btn btn-gold' href='#/area/vocab'>Start with the Vocabulary Lab →</a>") + "<a class='btn btn-ghost' href='#/progress'>My progress</a></div>" +
      "<p class='howto'>Do the activities in any order. Your answers save automatically in this browser — close the tab, come back on Boxing Day and carry on.</p></div>" +
      "<div class='hero-side'>" + ring(o.pct, "Overall progress " + o.pct + "%") + "<p><b>" + o.done + "</b> of " + o.total + " activities, challenges and escape rooms completed</p></div></section>" +
      "<section class='areas' aria-label='Learning areas'>" + cards +
      "<a class='area-card escape-card' href='#/escape'><div class='area-art'>" + C.art("escape", "Escape challenge") + "</div><div class='area-body'><span class='area-num'>Final mission · optional</span><h2>The Christmas C1 Escape Challenge</h2><p>Someone has sabotaged the office party, the manager has vanished and a very suspicious email has gone out to everyone. Solve it before midnight.</p><div class='bar' aria-hidden='true'><i style='width:" + Math.round(100 * e.done / e.total) + "%'></i></div><span class='area-meta'>" + e.done + " of " + e.total + " rooms solved</span></div></a></section>" +
      "<section class='units-strip' aria-label='Units covered'><h2>What we’re revising</h2><ol>" + [1, 2, 3, 4, 5].map(function (u) { return "<li><span>Unit " + u + "</span>" + esc(C.units[u].split("· ")[1]) + "</li>"; }).join("") + "</ol></section>",
      "", null);
  }

  /* ------------------------------------------------------------------ */
  /* AREA PAGE                                                          */
  /* ------------------------------------------------------------------ */
  function viewArea(key) {
    if (key === "speaking") return viewSpeaking();
    var a = AREA[key]; if (!a) return viewHome();
    var list = ACTS.filter(function (x) { return x.area === key; });
    var unitsFilter = [1, 2, 3, 4, 5].map(function (u) { return "<button class='filter' data-unit='" + u + "' aria-pressed='false'>Unit " + u + "</button>"; }).join("");
    var rows = list.map(function (x) {
      var s = stats(x);
      return "<li class='act-row st-" + s.status + "' data-units='" + x.units.join(",") + "'><a href='#/a/" + x.id + "'><div class='act-info'><span class='kicker'>" + esc(x.kicker) + "</span><h3>" + esc(x.title) + "</h3><div class='tags'>" + unitTags(x.units) + "</div></div><div class='act-status'>" + statusChip(s) + "<span class='go' aria-hidden='true'>→</span></div></a></li>";
    }).join("");
    var s = areaStats(key);
    setPage("<header class='page-head'><div><p class='eyebrow'>No. " + a.num + "</p><h1>" + esc(a.name) + "</h1><p class='lede'>" + esc(a.desc) + "</p></div><div class='head-art'>" + C.art(a.art, a.name) + "</div></header>" +
      "<div class='area-summary'><span><b>" + s.done + "</b>/" + s.total + " completed</span>" + (s.acc !== null ? "<span><b>" + s.acc + "%</b> accuracy so far</span>" : "") + "<div class='filters' role='group' aria-label='Filter by unit'><button class='filter on' data-unit='all' aria-pressed='true'>All units</button>" + unitsFilter + "</div></div>" +
      "<ul class='act-list'>" + rows + "</ul>", a.name, "#/");
    $$(".filter").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".filter").forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
        b.classList.add("on"); b.setAttribute("aria-pressed", "true");
        var u = b.dataset.unit;
        $$(".act-row").forEach(function (r) { r.hidden = u !== "all" && r.dataset.units.split(",").indexOf(u) < 0; });
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* ITEM RENDERING                                                     */
  /* ------------------------------------------------------------------ */
  function itemControl(act, item, i, val, locked) {
    var name = act.id + "-" + i, dis = locked ? " disabled" : "";
    if (item.t === "mcq") {
      var ord = order(item.o.length, act.id + ":" + i);
      return "<fieldset class='opts'><legend class='sr'>Choose one answer</legend>" + ord.map(function (k) {
        return "<label class='opt'><input type='radio' name='" + name + "' value='" + k + "'" + (val === k ? " checked" : "") + dis + "><span>" + esc(item.o[k]) + "</span></label>";
      }).join("") + "</fieldset>";
    }
    if (item.t === "match") {
      var ord2 = order(item.o.length, act.id + ":" + i);
      return "<select class='sel' aria-label='Choose the matching word'" + dis + "><option value=''>Choose…</option>" + ord2.map(function (k) { return "<option value='" + k + "'" + (val === k ? " selected" : "") + ">" + esc(item.o[k]) + "</option>"; }).join("") + "</select>";
    }
    if (item.t === "gap") {
      return "<div class='gapline'>" + (item.root ? "<span class='root'>" + esc(item.root) + "</span>" : "") + (item.cue ? "<span class='root cue'>(" + esc(item.cue) + ")</span>" : "") +
        "<input type='text' class='txt' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Your answer' value='" + esc(val || "") + "'" + dis + "></div>";
    }
    if (item.t === "transform") {
      return "<div class='tf'><p class='tf-first'>" + esc(item.first) + "</p>" + (item.key ? "<span class='key'>" + esc(item.key) + "</span>" : "") +
        "<p class='tf-second'>" + (item.start ? "<span>" + esc(item.start) + "</span> " : "") + "<input type='text' class='txt wide' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Complete the second sentence' value='" + esc(val || "") + "'" + dis + "> <span>" + esc(item.end || "") + "</span></p></div>";
    }
    if (item.t === "errline") {
      var v = val || {};
      return "<div class='errline'><p class='errtext'>" + esc(item.text) + "</p><label class='okbox'><input type='checkbox' class='okchk'" + (v.ok ? " checked" : "") + dis + "> This line is correct</label>" +
        "<input type='text' class='txt wide' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Correction' placeholder='…or type the correction' value='" + esc(v.txt || "") + "'" + (v.ok || locked ? " disabled" : "") + "></div>";
    }
    return "";
  }
  function correctText(item) {
    if (item.t === "mcq" || item.t === "match") return item.o[0];
    if (item.t === "errline") return item.ok ? "This line is correct." : item.acc[0];
    var a = item.acc[0];
    if (item.t === "transform") return (item.start ? item.start.replace(/\s*\(that\)/i, " (that)") + " " : "") + "<b>" + a + "</b> " + (item.end || "");
    return a;
  }
  function feedbackHtml(item, val, ok) {
    var h = "<p class='fb-res'>" + (ok ? "✓ Correct" : "✗ Not quite") + "</p>";
    if (!ok) {
      h += "<p><b>Correct answer:</b> " + (item.t === "transform" ? correctText(item) : esc(correctText(item))) + "</p>";
      if ((item.t === "mcq" || item.t === "match") && typeof val === "number" && item.no && item.no[val]) h += "<p><b>Why your choice doesn’t work:</b> " + esc(item.no[val]) + "</p>";
      if (item.t === "errline" && !item.ok && val && val.ok) h += "<p><b>Why:</b> this line contains an error.</p>";
      if (item.t === "errline" && item.ok && val && !val.ok) h += "<p><b>Why:</b> this line has no error — leave correct English alone!</p>";
    }
    if (item.acc && item.acc.length > 1) h += "<p class='also'><b>Accepted answers:</b> " + item.acc.map(esc).join(" · ") + "</p>";
    if (item.why) h += "<p><b>Explanation:</b> " + esc(item.why) + "</p>";
    if (ok && (item.t === "mcq") && item.no) {
      var others = []; for (var k = 1; k < item.o.length; k++) if (item.no[k]) others.push("<li><i>" + esc(item.o[k]) + "</i> — " + esc(item.no[k]) + "</li>");
      if (others.length) h += "<details class='why-not'><summary>Why not the other options?</summary><ul>" + others.join("") + "</ul></details>";
    }
    return h;
  }
  function readVal(item, box) {
    if (item.t === "mcq") { var r = $("input[type=radio]:checked", box); return r ? +r.value : undefined; }
    if (item.t === "match") { var sv = $("select", box).value; return sv === "" ? undefined : +sv; }
    if (item.t === "errline") return { ok: $(".okchk", box).checked, txt: $(".txt", box).value };
    return $(".txt", box).value;
  }

  /* ------------------------------------------------------------------ */
  /* ACTIVITY PAGE (also used for escape rooms)                         */
  /* ------------------------------------------------------------------ */
  function itemBlock(act, i) {
    var item = act.items[i], s = actState(act.id), val = s.a[i], res = s.r[i], locked = res === true;
    var q = item.q ? "<p class='q'>" + (item.art ? "" : "") + gapHtml(item.q) + "</p>" : "";
    var art = item.art ? "<figure class='item-art'>" + C.art(item.art, "Illustration of an idiom") + "</figure>" : "";
    var num = act.mode === "cloze" ? "Gap " + (i + 1) : (i + 1);
    return "<section class='item" + (res === true ? " is-right" : res === false ? " is-wrong" : "") + "' data-i='" + i + "' aria-labelledby='" + act.id + "-q" + i + "'>" +
      "<div class='item-num' id='" + act.id + "-q" + i + "'>" + num + "</div><div class='item-main'>" + art + q + itemControl(act, item, i, val, locked) +
      "<div class='item-actions'>" + (res === undefined ? "<button class='btn btn-small btn-check'>Check</button>" : res === false ? "<button class='btn btn-small btn-retry'>Try again</button>" : "") + "</div>" +
      "<div class='fb' role='status' aria-live='polite'>" + (res !== undefined ? feedbackHtml(item, val, res) : "") + "</div></div></section>";
  }
  function clozePassage(act) {
    var s = actState(act.id);
    return act.passage.replace(/\{\{(\d+)\}\}/g, function (m, n) {
      var i = +n - 1, item = act.items[i], val = s.a[i], res = s.r[i], cls = res === true ? " ok" : res === false ? " no" : "", dis = res === true ? " disabled" : "";
      if (item.t === "mcq") {
        var ord = order(item.o.length, act.id + ":" + i);
        return "<span class='cz" + cls + "' data-i='" + i + "'><sup>" + n + "</sup><select class='sel' aria-label='Gap " + n + "'" + dis + "><option value=''>…</option>" + ord.map(function (k) { return "<option value='" + k + "'" + (val === k ? " selected" : "") + ">" + esc(item.o[k]) + "</option>"; }).join("") + "</select></span>";
      }
      return "<span class='cz" + cls + "' data-i='" + i + "'><sup>" + n + "</sup><input type='text' class='txt cz-in' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Gap " + n + "' value='" + esc(val || "") + "'" + dis + "></span>";
    });
  }
  function clozeFeedback(act) {
    var s = actState(act.id);
    return act.items.map(function (item, i) {
      var res = s.r[i]; if (res === undefined) return "";
      return "<li class='" + (res ? "is-right" : "is-wrong") + "'><b>Gap " + (i + 1) + ".</b> " + feedbackHtml(item, s.a[i], res) + "</li>";
    }).join("");
  }
  function scoreLine(act) {
    var s = stats(act);
    return "<span><b>" + s.right + "</b> / " + s.n + " correct</span><span>" + s.checked + " / " + s.n + " checked</span>";
  }
  function nextActivity(act) {
    var list = ROOM[act.id] ? ROOMS : ACTS.filter(function (x) { return x.area === act.area; });
    var idx = list.indexOf(act);
    return list[idx + 1] || null;
  }

  function viewActivity(id) {
    var act = ACT[id] || ROOM[id]; if (!act) return viewHome();
    var isRoom = !!ROOM[id];
    st.last = id;
    var parent = isRoom ? "#/escape" : "#/area/" + act.area;
    var areaName = isRoom ? "Escape Challenge" : AREA[act.area].name;
    var head = "<nav class='crumbs' aria-label='Breadcrumb'><a href='#/'>Home</a> / <a href='" + parent + "'>" + esc(areaName) + "</a></nav>" +
      "<header class='act-head'><p class='eyebrow'>" + (isRoom ? "Room " + act.n + " · " + act.clock : esc(act.kicker)) + "</p><h1>" + esc(act.title) + "</h1><div class='tags'>" + unitTags(act.units) + "</div>" +
      (act.intro ? "<p class='lede'>" + esc(act.intro) + "</p>" : "") + "</header>";
    var body = "";
    if (act.reminder) body += "<details class='reminder' open><summary>Grammar reminder</summary>" + act.reminder + "</details>";
    if (isRoom) {
      body += "<div class='room-story'><div class='room-art'>" + C.art(act.art, act.title) + "</div><div>" + act.story + "</div></div><p class='task'><b>Your task:</b> " + esc(act.task) + "</p>" +
        "<div class='hints'><button class='btn btn-small btn-ghost-dark hint-btn' data-h='0'>Show hint 1</button><button class='btn btn-small btn-ghost-dark hint-btn' data-h='1'>Show hint 2</button><div class='hint-out' aria-live='polite'></div></div>";
    }
    if (act.mode === "listening") {
      body += "<div class='player'><audio id='aud' preload='metadata' src='" + esc(act.audio) + "'></audio>" +
        "<div class='pl-row'><button class='btn btn-small' id='pl-play' aria-label='Play'>▶ Play</button><button class='btn btn-small btn-ghost-dark' id='pl-back'>↺ 10 s</button><button class='btn btn-small btn-ghost-dark' id='pl-restart'>⏮ From the start</button>" +
        "<label class='pl-speed'>Speed <select id='pl-rate'><option value='0.85'>0.85×</option><option value='1' selected>1×</option><option value='1.15'>1.15×</option></select></label></div>" +
        "<div class='pl-bar'><input type='range' id='pl-seek' min='0' max='100' value='0' step='0.1' aria-label='Position in the recording'><span id='pl-time'>0:00</span></div>" +
        "<p class='pl-note'>Listen twice, as in the exam. Prefer the standard player? <button class='linklike' id='pl-native'>Show browser controls</button></p></div>";
    }
    var items;
    if (act.mode === "cloze") {
      items = "<div class='passage cloze'>" + clozePassage(act) + "</div><div class='cloze-actions'><button class='btn btn-check-all'>Check my answers</button><button class='btn btn-ghost-dark btn-retry-wrong'>Retry the wrong gaps</button></div><ol class='cloze-fb' aria-live='polite'>" + clozeFeedback(act) + "</ol>";
    } else {
      items = act.items.map(function (x, i) { return itemBlock(act, i); }).join("");
      items = "<div class='items'>" + items + "</div>";
    }
    if (act.mode === "reading") body += "<div class='read-grid'><article class='passage'>" + act.passage + "</article><div>" + items + "</div></div>";
    else body += items;

    if (act.mode === "listening") {
      var full = stats(act).status === "done";
      body += "<details class='transcript' id='transcript'" + (full ? "" : " data-locked='1'") + "><summary>" + (full ? "Show transcript" : "Transcript (unlocks when you have checked every answer)") + "</summary><div class='tx'>" +
        (full ? act.script.map(function (l) { return "<p><b>" + (l.v === "f" ? "Speaker A" : "Speaker B") + ":</b> " + esc(l.text) + "</p>"; }).join("") : "<p>Check all your answers first — then the full transcript appears here.</p>") + "</div></details>";
    }
    var nx = nextActivity(act);
    var clueHtml = "";
    if (isRoom) {
      var done = stats(act);
      clueHtml = "<div class='clue" + (done.right === done.n ? " open" : "") + "' id='clue'>" + (done.right === done.n ? "<h2>Clue unlocked</h2><p>" + act.clue + "</p>" + (act.epilogue ? "<div class='epilogue'>" + act.epilogue + "</div>" : "") : "<p>🔒 Answer every question correctly to unlock this room’s clue.</p>") + "</div>";
    }
    body += clueHtml + "<div class='act-foot'><div class='score' id='score'>" + scoreLine(act) + "</div><div class='foot-btns'>" +
      (act.mode === "cloze" ? "" : "<button class='btn btn-check-all'>Check all answered</button>") +
      "<button class='btn btn-ghost-dark btn-reset'>Start again</button>" +
      (nx ? "<a class='btn btn-gold' href='" + hrefFor(nx.id) + "'>Next: " + esc(nx.title) + " →</a>" : "<a class='btn btn-gold' href='" + parent + "'>Back to " + esc(areaName) + "</a>") + "</div></div>";
    setPage(head + body, act.title, parent);
    wireActivity(act);
  }

  function refreshFoot(act) {
    $("#score").innerHTML = scoreLine(act);
    if (ROOM[act.id]) {
      var s = stats(act), cl = $("#clue");
      if (s.right === s.n && !cl.classList.contains("open")) { viewActivity(act.id); $("#clue").scrollIntoView({ behavior: "smooth", block: "center" }); }
    }
    if (act.mode === "listening" && stats(act).status === "done") {
      var t = $("#transcript");
      if (t && t.dataset.locked) { t.removeAttribute("data-locked"); $("summary", t).textContent = "Show transcript"; $(".tx", t).innerHTML = act.script.map(function (l) { return "<p><b>" + (l.v === "f" ? "Speaker A" : "Speaker B") + ":</b> " + esc(l.text) + "</p>"; }).join(""); }
    }
  }

  function wireActivity(act) {
    var s = actState(act.id);
    function store(i, box) { s.a[i] = readVal(act.items[i], box); save(); }
    function check(i, quiet) {
      var item = act.items[i], val = s.a[i];
      if (!hasAnswer(item, val)) {
        if (!quiet) { var b = $(".item[data-i='" + i + "'] .fb"); if (b) b.innerHTML = "<p class='fb-warn'>Give an answer first.</p>"; }
        return false;
      }
      s.r[i] = isCorrect(item, val);
      return true;
    }
    function rerenderItem(i) {
      var old = $(".item[data-i='" + i + "']"); if (!old) return;
      var tmp = document.createElement("div"); tmp.innerHTML = itemBlock(act, i);
      var nw = tmp.firstChild; old.parentNode.replaceChild(nw, old); bindItem(nw);
    }
    function bindItem(box) {
      var i = +box.dataset.i, item = act.items[i];
      $$("input,select", box).forEach(function (el) {
        el.addEventListener(el.type === "text" ? "input" : "change", function () {
          if (item.t === "errline") { var t = $(".txt", box); t.disabled = $(".okchk", box).checked; }
          store(i, box);
        });
        if (el.type === "text") el.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); var c = $(".btn-check", box); if (c) c.click(); } });
      });
      var cb = $(".btn-check", box);
      if (cb) cb.addEventListener("click", function () { store(i, box); if (check(i)) { save(); rerenderItem(i); var nb = $(".item[data-i='" + i + "'] .fb"); if (nb) nb.focus && nb.setAttribute("tabindex", "-1"); refreshFoot(act); } });
      var rb = $(".btn-retry", box);
      if (rb) rb.addEventListener("click", function () { delete s.r[i]; save(); rerenderItem(i); var inp = $("input,select", $(".item[data-i='" + i + "']")); if (inp) inp.focus(); refreshFoot(act); });
    }
    if (act.mode === "cloze") {
      $$(".cz").forEach(function (span) {
        var i = +span.dataset.i, el = $("input,select", span);
        el.addEventListener(el.tagName === "SELECT" ? "change" : "input", function () { s.a[i] = el.tagName === "SELECT" ? (el.value === "" ? undefined : +el.value) : el.value; save(); });
      });
      $(".btn-check-all").addEventListener("click", function () {
        var any = false;
        act.items.forEach(function (it, i) { if (s.r[i] === undefined && check(i, true)) any = true; });
        save(); viewActivity(act.id);
        if (!any) { var fb = $(".cloze-fb"); fb.insertAdjacentHTML("afterbegin", "<li class='fb-warn'>Fill in at least one new gap before checking.</li>"); }
        else $(".cloze-fb").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      $(".btn-retry-wrong").addEventListener("click", function () { act.items.forEach(function (it, i) { if (s.r[i] === false) delete s.r[i]; }); save(); viewActivity(act.id); });
    } else {
      $$(".item").forEach(bindItem);
      var ca = $(".btn-check-all");
      if (ca) ca.addEventListener("click", function () {
        var n = 0; act.items.forEach(function (it, i) { if (s.r[i] === undefined && check(i, true)) { n++; rerenderItem(i); } });
        save(); refreshFoot(act);
        if (!n) { var first = $(".item:not(.is-right):not(.is-wrong)"); if (first) { $(".fb", first).innerHTML = "<p class='fb-warn'>Answer at least one more question, then check.</p>"; first.scrollIntoView({ behavior: "smooth", block: "center" }); } }
      });
    }
    $(".btn-reset").addEventListener("click", function () {
      if (window.confirm("Clear all your answers for this activity and start again?")) { delete st.acts[act.id]; save(); viewActivity(act.id); }
    });
    $$(".hint-btn").forEach(function (b) {
      b.addEventListener("click", function () { $(".hint-out").innerHTML = "<p><b>Hint " + (+b.dataset.h + 1) + ":</b> " + esc(act.hints[+b.dataset.h]) + "</p>"; });
    });
    if (act.mode === "listening") wirePlayer();
  }

  function wirePlayer() {
    var a = $("#aud"), play = $("#pl-play"), seek = $("#pl-seek"), time = $("#pl-time");
    function fmt(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + ("0" + t % 60).slice(-2); }
    function upd() { var d = a.duration || 0; seek.value = d ? (100 * a.currentTime / d) : 0; time.textContent = fmt(a.currentTime) + (d ? " / " + fmt(d) : ""); }
    play.addEventListener("click", function () { if (a.paused) a.play(); else a.pause(); });
    a.addEventListener("play", function () { play.textContent = "❚❚ Pause"; play.setAttribute("aria-label", "Pause"); });
    a.addEventListener("pause", function () { play.textContent = "▶ Play"; play.setAttribute("aria-label", "Play"); });
    a.addEventListener("timeupdate", upd); a.addEventListener("loadedmetadata", upd);
    a.addEventListener("error", function () { time.textContent = "Audio could not be loaded"; });
    $("#pl-back").addEventListener("click", function () { a.currentTime = Math.max(0, a.currentTime - 10); });
    $("#pl-restart").addEventListener("click", function () { a.currentTime = 0; a.play(); });
    $("#pl-rate").addEventListener("change", function () { a.playbackRate = +this.value; });
    seek.addEventListener("input", function () { if (a.duration) a.currentTime = a.duration * seek.value / 100; });
    $("#pl-native").addEventListener("click", function () { a.controls = true; this.parentNode.textContent = "Browser controls shown below."; });
  }

  /* ------------------------------------------------------------------ */
  /* SPEAKING STUDIO                                                    */
  /* ------------------------------------------------------------------ */
  function viewSpeaking() {
    var a = AREA.speaking, s = areaStats("speaking");
    var types = Object.keys(C.speakingTypes).map(function (k) { return "<button class='filter' data-type='" + k + "' aria-pressed='false'>" + esc(C.speakingTypes[k]) + "</button>"; }).join("");
    var cards = CARDS.map(function (c) {
      var done = st.speak[c.id] && st.speak[c.id].done;
      return "<a class='sp-card" + (done ? " done" : "") + "' href='#/speaking/" + c.id + "' data-type='" + c.type + "'><div class='sp-art'>" + C.art(c.art, c.title) + "</div><div class='sp-body'><span class='kicker'>" + esc(C.speakingTypes[c.type]) + "</span><h3>" + esc(c.title) + "</h3><div class='tags'>" + unitTags(c.units) + "</div>" + (done ? "<span class='chip chip-done'>Practised</span>" : "") + "</div></a>";
    }).join("");
    setPage("<header class='page-head'><div><p class='eyebrow'>No. 05</p><h1>Speaking Studio</h1><p class='lede'>Grab a partner (or a patient relative), pick a challenge and talk. These are <b>guided self-assessment</b> tasks: there is no automatic score, because no website can fairly mark free speech. Use the timer, the useful language and the checklist instead.</p></div><div class='head-art'>" + C.art("speaking", "Speaking Studio") + "</div></header>" +
      "<div class='area-summary'><span><b>" + s.done + "</b>/" + s.total + " practised</span><button class='btn btn-gold' id='shuffle'>🎲 Shuffle: give me a random challenge</button></div>" +
      "<div class='filters' role='group' aria-label='Filter by challenge type'><button class='filter on' data-type='all' aria-pressed='true'>All types</button>" + types + "</div>" +
      "<div class='sp-grid'>" + cards + "</div>", "Speaking Studio", "#/");
    $$(".filter").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".filter").forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
        b.classList.add("on"); b.setAttribute("aria-pressed", "true");
        $$(".sp-card").forEach(function (c) { c.hidden = b.dataset.type !== "all" && c.dataset.type !== b.dataset.type; });
      });
    });
    $("#shuffle").addEventListener("click", function () { var pool = CARDS.filter(function (c) { return !(st.speak[c.id] && st.speak[c.id].done); }); if (!pool.length) pool = CARDS; location.hash = "#/speaking/" + pool[Math.floor(Math.random() * pool.length)].id; });
  }

  var timerInt = null;
  function viewCard(id) {
    var c = CARD[id]; if (!c) return viewSpeaking();
    var sp = st.speak[id] || (st.speak[id] = { checks: [], done: false });
    var idx = CARDS.indexOf(c), prev = CARDS[idx - 1], next = CARDS[idx + 1];
    var roles = c.roles ? "<div class='roles'>" + c.roles.map(function (r) { return "<div class='role'><b>" + esc(r.label) + "</b><p>" + esc(r.text) + "</p></div>"; }).join("") + "</div>" : "";
    var structure = c.structure ? "<div class='box'><h2>Suggested structure</h2><ol>" + c.structure.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></div>" : "";
    var checks = C.speakingChecklist.map(function (t, k) { return "<label class='chk'><input type='checkbox' data-k='" + k + "'" + (sp.checks.indexOf(k) > -1 ? " checked" : "") + "> " + esc(t) + "</label>"; }).join("");
    setPage("<nav class='crumbs' aria-label='Breadcrumb'><a href='#/'>Home</a> / <a href='#/area/speaking'>Speaking Studio</a></nav>" +
      "<article class='sp-view'><div class='sp-top'><div class='sp-art big'>" + C.art(c.art, c.title) + "</div><div><p class='eyebrow'>" + esc(C.speakingTypes[c.type]) + " · " + c.time + " min</p><h1>" + esc(c.title) + "</h1><div class='tags'>" + unitTags(c.units) + "</div><p class='scenario'>" + esc(c.scenario) + "</p></div></div>" + roles +
      "<div class='box prompt'><h2>Your challenge</h2><p>" + esc(c.prompt) + "</p></div>" + structure +
      "<div class='sp-cols'><div class='box'><h2>Target language</h2><ul class='targets'>" + c.targets.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
      "<div class='box'><h2>Grammar challenge</h2><p>" + esc(c.grammar) + "</p></div></div>" +
      "<div class='box timer'><h2>Timer</h2><div class='timer-row'><span id='tm' aria-live='off'>1:00</span><div class='tm-btns'><button class='btn btn-small' id='tm-go'>Start</button><button class='btn btn-small btn-ghost-dark' id='tm-reset'>Reset</button></div>" +
      "<div class='tm-presets' role='group' aria-label='Timer length'><button class='filter on' data-s='60'>1 min prep</button><button class='filter' data-s='" + (c.time * 60) + "'>" + c.time + " min speaking</button><button class='filter' data-s='30'>30 s</button></div></div></div>" +
      "<details class='box reveal'><summary>Reveal useful language</summary><ul>" + c.useful.map(function (u) { return "<li>" + esc(u) + "</li>"; }).join("") + "</ul></details>" +
      (c.model ? "<details class='box reveal'><summary>Reveal a model opening (C1)</summary><p class='model'>" + esc(c.model) + "</p><p class='small'>A model shows one possible way to start — not the only right answer.</p></details>" : "") +
      "<details class='box reveal'><summary>Follow-up questions</summary><ul>" + c.followups.map(function (u) { return "<li>" + esc(u) + "</li>"; }).join("") + "</ul></details>" +
      "<div class='box selfcheck'><h2>Self-assessment</h2><p class='small'>Be honest — nobody is marking you. Tick what you managed.</p>" + checks +
      "<div class='sc-foot'><button class='btn " + (sp.done ? "btn-ghost-dark" : "btn-gold") + "' id='sp-done'>" + (sp.done ? "✓ Practised — mark as not done" : "Mark this challenge as practised") + "</button></div></div>" +
      "<div class='act-foot'><div class='foot-btns'>" + (prev ? "<a class='btn btn-ghost-dark' href='#/speaking/" + prev.id + "'>← " + esc(prev.title) + "</a>" : "") + "<button class='btn btn-ghost-dark' id='sp-shuffle'>🎲 Random challenge</button>" + (next ? "<a class='btn btn-gold' href='#/speaking/" + next.id + "'>" + esc(next.title) + " →</a>" : "") + "</div></div></article>",
      c.title, "#/area/speaking");
    $$(".selfcheck input").forEach(function (b) {
      b.addEventListener("change", function () { var k = +b.dataset.k, p = sp.checks.indexOf(k); if (b.checked && p < 0) sp.checks.push(k); if (!b.checked && p > -1) sp.checks.splice(p, 1); save(); });
    });
    $("#sp-done").addEventListener("click", function () { sp.done = !sp.done; save(); viewCard(id); });
    $("#sp-shuffle").addEventListener("click", function () { var pool = CARDS.filter(function (x) { return x.id !== id; }); location.hash = "#/speaking/" + pool[Math.floor(Math.random() * pool.length)].id; });
    var secs = 60, left = 60, running = false, tm = $("#tm"), go = $("#tm-go");
    function show() { tm.textContent = Math.floor(left / 60) + ":" + ("0" + left % 60).slice(-2); tm.classList.toggle("ending", left <= 10 && left > 0); tm.classList.toggle("over", left === 0); }
    function stop() { clearInterval(timerInt); running = false; go.textContent = "Start"; }
    go.addEventListener("click", function () {
      if (running) return stop();
      if (left === 0) left = secs;
      running = true; go.textContent = "Pause";
      timerInt = setInterval(function () { left = Math.max(0, left - 1); show(); if (left === 0) { stop(); tm.setAttribute("aria-live", "assertive"); tm.textContent = "Time’s up!"; } }, 1000);
    });
    $("#tm-reset").addEventListener("click", function () { stop(); left = secs; show(); });
    $$(".tm-presets .filter").forEach(function (b) { b.addEventListener("click", function () { $$(".tm-presets .filter").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); stop(); secs = left = +b.dataset.s; show(); }); });
    show();
  }

  /* ------------------------------------------------------------------ */
  /* ESCAPE HUB                                                         */
  /* ------------------------------------------------------------------ */
  function viewEscape() {
    var E = C.escape, e = areaStats("escape");
    var rooms = ROOMS.map(function (r) {
      var s = stats(r), solved = s.right === s.n;
      return "<a class='room-card" + (solved ? " solved" : s.status !== "new" ? " started" : "") + "' href='#/escape/" + r.id + "'><div class='room-n'>" + r.n + "</div><div class='room-art-s'>" + C.art(r.art, r.title) + "</div><div><span class='kicker'>" + r.clock + "</span><h3>" + esc(r.title) + "</h3><span class='chip " + (solved ? "chip-done" : s.status !== "new" ? "chip-prog" : "") + "'>" + (solved ? "Solved · clue unlocked" : s.status !== "new" ? s.right + "/" + s.n + " correct" : "Not started") + "</span></div></a>";
    }).join("");
    var clock = e.done === e.total ? "23:59" : ROOMS.filter(function (r) { var s = stats(r); return s.right === s.n; }).map(function (r) { return r.clock; }).pop() || "21:58";
    setPage("<header class='page-head esc-head'><div><p class='eyebrow'>Final mission · optional</p><h1>The Christmas C1 Escape Challenge</h1><h2 class='esc-sub'>" + esc(E.title) + "</h2></div><div class='esc-clock' aria-label='Story clock'><span>" + clock + "</span><small>midnight is coming</small></div></header>" +
      "<div class='premise'>" + E.premise + "</div>" +
      "<div class='suspects'>" + E.suspects.map(function (s) { return "<div class='suspect'><b>" + esc(s.name) + "</b><span>" + esc(s.role) + "</span></div>"; }).join("") + "</div>" +
      "<p class='small'>Rooms can be opened in any order, but the story makes most sense from 1 to 6. Each solved room unlocks a clue. Progress is saved, so you can leave and come back.</p>" +
      "<div class='room-grid'>" + rooms + "</div>", "Escape Challenge", "#/");
  }

  /* ------------------------------------------------------------------ */
  /* PROGRESS DASHBOARD                                                 */
  /* ------------------------------------------------------------------ */
  function viewProgress() {
    var o = overall();
    var areaRows = AREAS.concat([{ key: "escape", name: "Escape Challenge" }]).map(function (a) {
      var s = areaStats(a.key), pc = s.total ? Math.round(100 * s.done / s.total) : 0;
      return "<tr><th scope='row'><a href='" + (a.key === "escape" ? "#/escape" : "#/area/" + a.key) + "'>" + esc(a.name) + "</a></th><td><div class='bar'><i style='width:" + pc + "%'></i></div></td><td>" + s.done + "/" + s.total + "</td><td>" + (a.key === "speaking" ? "self-assessed" : s.acc === null ? "—" : s.acc + "%") + "</td></tr>";
    }).join("");
    var unitAcc = [1, 2, 3, 4, 5].map(function (u) {
      var right = 0, checked = 0;
      ACTS.concat(ROOMS).forEach(function (a) { if (a.units.indexOf(u) > -1) { var s = stats(a); right += s.right; checked += s.checked; } });
      return { u: u, acc: checked ? Math.round(100 * right / checked) : null, checked: checked };
    });
    var unitRows = unitAcc.map(function (x) { return "<tr><th scope='row'>" + esc(C.units[x.u]) + "</th><td><div class='bar'><i style='width:" + (x.acc || 0) + "%'></i></div></td><td>" + (x.acc === null ? "—" : x.acc + "%") + "</td><td>" + x.checked + " answers checked</td></tr>"; }).join("");
    var unfinished = ACTS.concat(ROOMS).filter(function (a) { return stats(a).status === "progress"; });
    var todo = ACTS.filter(function (a) { return stats(a).status === "new"; });
    var revisit = ACTS.filter(function (a) { var s = stats(a); return s.status === "done" && s.pct < 70; });
    var spDone = CARDS.filter(function (c) { return st.speak[c.id] && st.speak[c.id].done; }).length;
    var tried = unitAcc.filter(function (x) { return x.checked >= 5; });
    var best = tried.slice().sort(function (a, b) { return b.acc - a.acc; })[0], worst = tried.slice().sort(function (a, b) { return a.acc - b.acc; })[0];
    var totalChecked = ACTS.reduce(function (n, a) { return n + stats(a).checked; }, 0);
    var totalRight = ACTS.reduce(function (n, a) { return n + stats(a).right; }, 0);
    var summary = totalChecked < 10 ? "<p>Your personal summary will appear here once you have checked at least ten answers. Every activity counts!</p>" :
      "<p>You have checked <b>" + totalChecked + "</b> answers and got <b>" + totalRight + "</b> right (" + Math.round(100 * totalRight / totalChecked) + "%). " +
      (best ? "Your strongest unit so far is <b>" + esc(C.units[best.u]) + "</b> (" + best.acc + "%). " : "") +
      (worst && best && worst.u !== best.u ? "The unit that needs the most attention is <b>" + esc(C.units[worst.u]) + "</b> (" + worst.acc + "%). " : "") +
      "You have practised <b>" + spDone + "</b> of " + CARDS.length + " speaking challenges.</p>" +
      (revisit.length ? "<p><b>Worth revisiting</b> (below 70%): " + revisit.map(function (a) { return "<a href='#/a/" + a.id + "'>" + esc(a.title) + "</a>"; }).join(" · ") + "</p>" : "");
    function list(arr, empty) { return arr.length ? "<ul class='plain'>" + arr.map(function (a) { return "<li><a href='" + hrefFor(a.id) + "'>" + esc(a.title) + "</a> <span class='small'>" + (ROOM[a.id] ? "Escape Challenge" : esc(AREA[a.area].name)) + "</span></li>"; }).join("") + "</ul>" : "<p class='small'>" + empty + "</p>"; }
    setPage("<header class='page-head'><div><p class='eyebrow'>Your Christmas report</p><h1>My Progress</h1><p class='lede'>Saved in this browser only. If you switch device or clear your browsing data, progress starts again.</p></div><div class='head-ring'>" + ring(o.pct, "Overall " + o.pct + "%") + "</div></header>" +
      "<section class='box report'><h2>Personal progress summary</h2>" + summary + "<button class='btn btn-small btn-ghost-dark' onclick='window.print()'>Print or save as PDF</button></section>" +
      "<section class='box'><h2>Results by area</h2><table class='tbl'><thead><tr><th>Area</th><th>Completed</th><th></th><th>Accuracy</th></tr></thead><tbody>" + areaRows + "</tbody></table></section>" +
      "<section class='box'><h2>Results by unit</h2><table class='tbl'><thead><tr><th>Unit</th><th>Accuracy</th><th></th><th></th></tr></thead><tbody>" + unitRows + "</tbody></table></section>" +
      "<div class='sp-cols'><section class='box'><h2>Unfinished — resume</h2>" + list(unfinished, "Nothing half-done. Impressive.") + "</section><section class='box'><h2>Still available</h2>" + list(todo, "You’ve opened every activity!") + "</section></div>" +
      "<section class='box danger'><h2>Start from scratch</h2><p class='small'>This deletes all your saved answers in this browser.</p><button class='btn btn-small btn-ghost-dark' id='wipe'>Delete all my progress</button></section>", "My progress", "#/");
    $("#wipe").addEventListener("click", function () { if (window.confirm("Delete ALL your progress? This cannot be undone.")) { st = blank(); save(); viewProgress(); } });
  }

  /* ------------------------------------------------------------------ */
  /* Router                                                             */
  /* ------------------------------------------------------------------ */
  function route() {
    clearInterval(timerInt);
    var h = location.hash.replace(/^#\/?/, "").split("/");
    if (h[0] === "area" && h[1]) return viewArea(h[1]);
    if (h[0] === "a" && h[1]) return viewActivity(h[1]);
    if (h[0] === "speaking" && h[1]) return viewCard(h[1]);
    if (h[0] === "escape" && h[1]) return viewActivity(h[1]);
    if (h[0] === "escape") return viewEscape();
    if (h[0] === "progress") return viewProgress();
    return viewHome();
  }
  $("#nav-back").addEventListener("click", function () { location.hash = this.dataset.href || "#/"; });
  window.addEventListener("hashchange", route);
  window.addEventListener("pagehide", function () { try { window.localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (e) { } });
  route();

  /* exposed for automated testing only */
  window.C1X._test = { isCorrect: isCorrect, norm: norm, ACTS: ACTS, ROOMS: ROOMS, stats: stats };
})();
