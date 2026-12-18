/* THE GREAT C1 CHRISTMAS CHALLENGE — engine (v2: unit-first navigation)
   Vanilla JS. Progress is saved in localStorage. */
(function () {
  "use strict";
  var C = window.C1X;
  var STORE_KEY = "c1-christmas-challenge-2627-v3";

  /* ---------------- structure ---------------- */
  var UNITS = [
    { n: 1, title: "Family, personality & relationships", img: "house-on-fire", source: "On Screen, Module 1",
      acts: ["pic-u1", "v-personality-nuance", "v-personality-write", "v-relationships", "g-tenses", "g-comparisons", "r-difficult-friend"] },
    { n: 2, title: "Education & language learning", img: "cover-a-lot-of-ground", source: "Live & Learn",
      acts: ["pic-u2", "v-education-phrasals", "v-education-vocab", "v-education-idioms", "g-auxiliaries", "g-emphasis", "r-degree-delusion"] },
    { n: 3, title: "Jobs & working life", img: "snowed-under", source: "On Screen, Module 3",
      acts: ["pic-u3a", "pic-u3b", "v-work-idioms", "g-ing-inf-meaning", "g-advanced-forms", "g-intensifiers"] },
    { n: 4, title: "Homes & house features", img: "skeleton", source: "Jetstream and Outcomes",
      acts: ["pic-u4", "v-house-features", "v-home-adjectives", "v-house-idioms", "g-noun-phrases", "l-home-truths", "r-beachfront-bungalow"] },
    { n: 5, title: "Back to nature: landscapes", img: "woods", source: "On Screen, Module 7 (lesson 1)",
      acts: ["v-landscapes", "v-landscape-adjectives", "v-movement-verbs", "v-survival-chunks", "g-reported-speech", "g-reporting-verbs", "l-estuary-rescue"] }
  ];
  var MIX = { key: "mix", title: "Mixed review", img: "candle-both-ends",
    acts: ["v-collocation-detective", "v-spot-intruder", "v-word-formation", "u-mc-cloze", "u-open-cloze", "u-word-formation", "u-key-word", "u-error-correction"] };
  var GROUPS = [
    { key: "pic", name: "Idioms in pictures" }, { key: "v", name: "Vocabulary" }, { key: "g", name: "Grammar" },
    { key: "rl", name: "Reading & listening" }, { key: "u", name: "Exam practice" }
  ];
  function groupOf(id) { var p = id.split("-")[0]; return p === "r" || p === "l" ? "rl" : p; }
  function groupName(id) { var g = groupOf(id); for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].key === g) return GROUPS[i].name; return ""; }

  /* picture sets → production items: photo + sentence, write the idiom in the right form */
  var picActs = C.pics.map(function (set) {
    return {
      id: set.id, units: set.units, title: set.title, intro: set.intro, kicker: set.items.filter(Array.isArray).length + " photos from our class slides" + (set.items.length > set.items.filter(Array.isArray).length ? ", plus rewriting" : ""), photo: true,
      items: set.items.map(function (it) {
        if (!Array.isArray(it)) return it;
        return { t: "gap", img: it[0], q: it[3], acc: it[4], why: "“" + it[1] + "”: " + it[2] + "." };
      })
    };
  });

  var ACTS = [].concat(picActs, C.vocab, C.grammar, C.uoe, C.reading);
  var ACT = {}; ACTS.forEach(function (a) { ACT[a.id] = a; });
  var ROOMS = C.escape.rooms; var ROOM = {}; ROOMS.forEach(function (r) { ROOM[r.id] = r; });
  function homeOf(id) {
    for (var i = 0; i < UNITS.length; i++) if (UNITS[i].acts.indexOf(id) > -1) return UNITS[i];
    if (MIX.acts.indexOf(id) > -1) return MIX;
    return null;
  }
  function sectionHref(sec) { return sec === MIX ? "#/mix" : "#/unit/" + sec.n; }
  function sectionName(sec) { return sec === MIX ? "Mixed review" : "Unit " + sec.n; }

  /* ---------------- storage ---------------- */
  var memoryOnly = false;
  function blank() { return { v: 2, acts: {}, last: null }; }
  var st = (function () {
    try { var raw = localStorage.getItem(STORE_KEY); if (raw) { var o = JSON.parse(raw); if (o && o.acts) return o; } }
    catch (e) { memoryOnly = true; }
    return blank();
  })();
  var saveTimer;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); memoryOnly = false; } catch (e) { memoryOnly = true; }
      var n = document.getElementById("save-note");
      if (n) n.textContent = memoryOnly ? "This browser isn’t saving progress (private mode?)" : "Your answers are saved in this browser";
    }, 120);
  }
  function S(id) { return st.acts[id] || (st.acts[id] = { a: {}, r: {}, cur: 0 }); }

  /* ---------------- helpers ---------------- */
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function gapHtml(q) { return esc(q).replace(/\[\[ \]\]/g, "<span class='blank'>______</span>"); }
  function qHtml(q) {
    var m = /^([A-Z][A-Z &]+[A-Z]) [\u2014-] (.*)$/.exec(q);
    if (!m) return gapHtml(q);
    var tag = m[1].charAt(0) + m[1].slice(1).toLowerCase();
    return "<span class='qtag'>" + esc(tag) + "</span>" + gapHtml(m[2]);
  }
  function seeded(seedStr) {
    var h = 2166136261; for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
  }
  function order(n, seedStr) {
    var r = seeded(seedStr), a = []; for (var i = 0; i < n; i++) a.push(i);
    for (var j = n - 1; j > 0; j--) { var k = Math.floor(r() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; }
    return a;
  }
  function img(name, alt, cls) { return "<img class='" + (cls || "") + "' src='img/" + name + ".jpg' alt='" + esc(alt || "") + "' loading='lazy' decoding='async'>"; }

  /* ---------------- answer checking (unchanged logic) ---------------- */
  var CONTR = [[/\bcan't\b/g, "cannot"], [/\bwon't\b/g, "will not"], [/\bshan't\b/g, "shall not"], [/n't\b/g, " not"], [/'m\b/g, " am"], [/'re\b/g, " are"], [/'ve\b/g, " have"], [/'ll\b/g, " will"]];
  function norm(s) {
    s = String(s || "").toLowerCase().replace(/[\u2018\u2019\u02bc`´]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ").trim().replace(/^["'(]+|["').,!?;:]+$/g, "").trim();
    CONTR.forEach(function (p) { s = s.replace(p[0], p[1]); });
    return s.replace(/\s*-\s*/g, "-").replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ").trim();
  }
  function stripFrame(input, item) {
    var s = norm(input);
    if (item.start) {
      [item.start.replace(/\(that\)/i, "that"), item.start.replace(/\(that\)/i, "")].some(function (v) {
        var a = norm(v); if (a && s.indexOf(a + " ") === 0) { s = s.slice(a.length + 1); return true; } return false;
      });
    }
    if (item.end) { var e = norm(item.end); if (e && e.length > 1 && s.slice(-e.length) === e) s = s.slice(0, -e.length).trim(); }
    if (item.optThat && s.indexOf("that ") === 0) s = s.slice(5);
    return s.replace(/[,.]$/, "").trim();
  }
  function textCorrect(item, val) {
    if (val == null || String(val).trim() === "") return false;
    var s = item.t === "transform" ? stripFrame(val, item) : norm(val);
    return (item.acc || []).some(function (a) { var n = norm(a); if (item.optThat && n.indexOf("that ") === 0) n = n.slice(5); return n === s; });
  }
  function errlineCorrect(item, val) {
    val = val || {};
    if (item.ok) return !!val.ok;
    if (val.ok) return false;
    var s = norm(val.txt); if (!s) return false;
    return item.acc.some(function (a) { var n = norm(a); if (n === s) return true; return (" " + s + " ").indexOf(" " + n + " ") > -1 && s.split(" ").length <= n.split(" ").length + 3; });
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
  function stats(act) {
    var s = st.acts[act.id], n = act.items.length, checked = 0, right = 0, answered = 0;
    if (s) for (var i = 0; i < n; i++) { if (s.r[i] !== undefined) { checked++; if (s.r[i]) right++; } if (hasAnswer(act.items[i], s.a[i])) answered++; }
    return { n: n, checked: checked, right: right, status: checked === n ? "done" : (checked || answered) ? "progress" : "new", pct: n ? Math.round(100 * right / n) : 0 };
  }
  function secStats(list) {
    var done = 0, right = 0, checked = 0;
    list.forEach(function (a) { var s = stats(a); if (s.status === "done") done++; right += s.right; checked += s.checked; });
    return { done: done, total: list.length, acc: checked ? Math.round(100 * right / checked) : null };
  }
  function qCount(list) { return list.reduce(function (n, a) { return n + a.items.length; }, 0); }
  function minutes(list) { return Math.round(qCount(list) * 25 / 60 / 5) * 5; }
  function actsOf(sec) { return sec.acts.map(function (id) { return ACT[id]; }); }

  /* ---------------- page frame ---------------- */
  var main = $("#main");
  function setPage(html, title, navKey) {
    main.innerHTML = html;
    document.title = (title ? title + " — " : "") + "The Great C1 Christmas Challenge";
    $$(".unav a").forEach(function (a) { a.classList.toggle("on", a.dataset.k === navKey); if (a.dataset.k === navKey) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    var h = $("h1", main); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    window.scrollTo(0, 0);
    save();
  }
  function statusLabel(s) {
    if (s.status === "done") return "<span class='st st-done'>" + s.right + "/" + s.n + "</span>";
    if (s.status === "progress") return "<span class='st st-prog'>" + s.checked + "/" + s.n + " done</span>";
    return "<span class='st'>" + s.n + " questions</span>";
  }
  function bar(done, total) { return "<span class='bar' role='img' aria-label='" + done + " of " + total + " completed'><i style='width:" + (total ? Math.round(100 * done / total) : 0) + "%'></i></span>"; }
  function hrefFor(id) { return ROOM[id] ? "#/escape/" + id : "#/a/" + id; }

  /* ---------------- HOME ---------------- */
  function resumeTarget() {
    var l = st.last; if (l && (ACT[l] || ROOM[l]) && stats(ACT[l] || ROOM[l]).status !== "done") return l;
    var u = ACTS.concat(ROOMS).filter(function (a) { return stats(a).status === "progress"; });
    return u.length ? u[0].id : null;
  }
  function viewHome() {
    var res = resumeTarget(), ra = res ? (ACT[res] || ROOM[res]) : null;
    var all = ACTS.concat(ROOMS), tot = secStats(all);
    var cards = UNITS.map(function (u) {
      var s = secStats(actsOf(u));
      return "<li><a class='ucard' href='#/unit/" + u.n + "'><span class='ucard-ph'>" + img(u.img, "") + "<span class='ucard-n' aria-hidden='true'>" + u.n + "</span></span>" +
        "<span class='ucard-body'><span class='sr'>Unit " + u.n + ": </span><span class='ucard-t'>" + esc(u.title) + "</span>" +
        "<span class='ucard-p'>" + bar(s.done, s.total) + "<span>" + s.done + "/" + s.total + "</span></span></span></a></li>";
    }).join("");
    var mix = secStats(actsOf(MIX)), esc0 = secStats(ROOMS);
    setPage(
      "<section class='hero'><div class='hero-in'><h1>The Great <span class='c1'>C1</span> Christmas Challenge</h1>" +
      "<p class='sub'>Revise Units 1 to 5 over the holidays: the idioms from our slides, the grammar we studied, exam tasks and an office-party mystery to solve.</p>" +
      "<div class='hero-cta'>" + (ra ? "<a class='btn btn-gold btn-big' href='" + hrefFor(res) + "'>Continue: " + esc(ra.title) + "</a>" : "<a class='btn btn-gold btn-big' href='#/unit/1'>Start with Unit 1</a>") +
      "<p class='hero-note'>" + tot.done + " of " + tot.total + " activities completed. Your answers are saved in this browser.</p></div></div>" +
      "<div class='mosaic' aria-hidden='true'>" + img("ducks-in-a-row", "") + img("house-on-fire", "") + img("flying-colours", "") + img("extra-mile", "") + "</div></section>" +
      "<section class='units' aria-labelledby='uh'><h2 id='uh'>Choose a unit</h2><ol class='unit-grid'>" + cards + "</ol></section>" +
      "<section class='extras'>" +
      "<a class='extra' href='#/mix'><span class='extra-txt'><span class='extra-t'>Mixed review</span><span class='extra-d'>Exam-format tasks that mix all five units: cloze, word formation, key word transformations and an error hunt.</span><span class='extra-p'>" + bar(mix.done, mix.total) + "<span>" + mix.done + "/" + mix.total + "</span></span></span></a>" +
      "<a class='extra extra-esc' href='#/escape'>" + img("golden-handshake", "", "extra-ph") + "<span class='extra-txt'><span class='extra-t'>The Mistletoe Memo</span><span class='extra-d'>The office party has been sabotaged and the manager has vanished. Six rooms, every clue in C1 English. Solve it before midnight.</span><span class='extra-p'>" + bar(esc0.done, esc0.total) + "<span>" + esc0.done + "/6 rooms</span></span></span></a>" +
      "</section>", "", "home");
  }

  /* ---------------- UNIT / MIX PAGE ---------------- */
  function viewSection(sec) {
    var list = actsOf(sec), s = secStats(list);
    var groups = GROUPS.map(function (g) {
      var items = list.filter(function (a) { return groupOf(a.id) === g.key; });
      if (!items.length) return "";
      return "<section class='grp'><h2>" + g.name + "</h2><ol class='acts'>" + items.map(function (a) {
        var x = stats(a), verb = x.status === "done" ? "Review" : x.status === "progress" ? "Continue" : "Start";
        return "<li class='act st-" + x.status + "'><a href='#/a/" + a.id + "'><span class='act-t'>" + esc(a.title) + "</span><span class='act-k'>" + esc(a.kicker || "") + "</span>" + statusLabel(x) + "<span class='act-go'>" + verb + "</span></a></li>";
      }).join("") + "</ol></section>";
    }).join("");
    var idx = UNITS.indexOf(sec), prev = sec === MIX ? UNITS[4] : UNITS[idx - 1], next = sec === MIX ? null : (UNITS[idx + 1] || MIX);
    var head = sec === MIX
      ? "<header class='sec-head'>" + img(sec.img, "", "sec-ph") + "<div><p class='sec-k'>All units</p><h1>Mixed review</h1><p class='lede'>Exam-style tasks that combine vocabulary and grammar from Units 1 to 5.</p>"
      : "<header class='sec-head'>" + img(sec.img, "", "sec-ph") + "<div><p class='sec-k'>Unit " + sec.n + "</p><h1>" + esc(sec.title) + "</h1><p class='sec-src'>From " + esc(sec.source.replace(/ \u00b7 /g, ", ")) + "</p>";
    setPage(head + "<p class='sec-time'>" + qCount(list) + " questions, about " + minutes(list) + " minutes of practice</p><p class='sec-prog'>" + bar(s.done, s.total) + " " + s.done + " of " + s.total + " completed" + (s.acc !== null ? ", " + s.acc + "% correct so far" : "") + "</p></div></header>" +
      groups +
      "<nav class='pager' aria-label='Units'>" + (prev ? "<a href='" + sectionHref(prev) + "'>← " + esc(sectionName(prev)) + "</a>" : "<span></span>") + (next ? "<a href='" + sectionHref(next) + "'>" + esc(sectionName(next)) + " →</a>" : "<a href='#/escape'>Escape challenge →</a>") + "</nav>",
      sec === MIX ? "Mixed review" : "Unit " + sec.n, sec === MIX ? "mix" : "u" + sec.n);
  }

  /* ---------------- question controls ---------------- */
  function control(act, item, i, val, locked) {
    var name = act.id + "-" + i, dis = locked ? " disabled" : "";
    if (item.t === "mcq") {
      return "<fieldset class='opts'><legend class='sr'>Choose one answer</legend>" + order(item.o.length, act.id + ":" + i).map(function (k) {
        return "<label class='opt'><input type='radio' name='" + name + "' value='" + k + "'" + (val === k ? " checked" : "") + dis + "><span>" + esc(item.o[k]) + "</span></label>";
      }).join("") + "</fieldset>";
    }
    if (item.t === "match") {
      return "<select class='sel' aria-label='Choose the matching word'" + dis + "><option value=''>Choose…</option>" + order(item.o.length, act.id + ":" + i).map(function (k) { return "<option value='" + k + "'" + (val === k ? " selected" : "") + ">" + esc(item.o[k]) + "</option>"; }).join("") + "</select>";
    }
    if (item.t === "gap") {
      return "<div class='gapline'>" + (item.root ? "<span class='root'>" + esc(item.root) + "</span>" : "") + (item.cue ? "<span class='root'>(" + esc(item.cue) + ")</span>" : "") +
        "<input type='text' class='txt' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Your answer' value='" + esc(val || "") + "'" + dis + "></div>";
    }
    if (item.t === "transform") {
      return "<p class='tf-first'>" + esc(item.first) + "</p>" + (item.key ? "<p><span class='key'>" + esc(item.key) + "</span></p>" : "") +
        "<p class='tf-second'>" + (item.start ? "<span>" + esc(item.start) + "</span>" : "") + "<input type='text' class='txt wide' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Complete the sentence' value='" + esc(val || "") + "'" + dis + ">" + (item.end && /[a-z0-9]/i.test(item.end) ? "<span>" + esc(item.end) + "</span>" : "") + "</p>";
    }
    if (item.t === "errline") {
      var v = val || {};
      return "<p class='errtext'>" + esc(item.text) + "</p><label class='okbox'><input type='checkbox' class='okchk'" + (v.ok ? " checked" : "") + dis + "> This line is correct</label>" +
        "<input type='text' class='txt wide' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Correction' placeholder='or type the correction' value='" + esc(v.txt || "") + "'" + (v.ok || locked ? " disabled" : "") + ">";
    }
    return "";
  }
  function correctText(item) {
    if (item.t === "mcq" || item.t === "match") return esc(item.o[0]);
    if (item.t === "errline") return item.ok ? "This line is correct." : esc(item.acc[0]);
    if (item.t === "transform") return esc(item.start ? item.start.replace(/\s*\(that\)/i, " (that)") + " " : "") + "<b>" + esc(item.acc[0]) + "</b> " + esc(item.end || "");
    return esc(item.acc[0]);
  }
  function feedback(item, val, ok) {
    var h = "<p class='fb-res'>" + (ok ? "Correct" : "Not quite") + "</p>";
    if (!ok) {
      h += "<p><b>Answer:</b> " + correctText(item) + "</p>";
      if ((item.t === "mcq" || item.t === "match") && typeof val === "number" && item.no && item.no[val]) h += "<p><b>Why not your choice:</b> " + esc(item.no[val]) + "</p>";
      if (item.t === "errline" && !item.ok && val && val.ok) h += "<p>This line does contain an error.</p>";
      if (item.t === "errline" && item.ok && val && !val.ok) h += "<p>This line was already correct.</p>";
    }
    if (item.acc && item.acc.length > 1) h += "<p class='also'><b>Accepted:</b> " + item.acc.map(esc).join(" / ") + "</p>";
    if (item.why) h += "<p>" + esc(item.why) + "</p>";
    if (ok && item.t === "mcq" && item.no) {
      var o = []; for (var k = 1; k < item.o.length; k++) if (item.no[k]) o.push("<li><i>" + esc(item.o[k]) + "</i>: " + esc(item.no[k]) + "</li>");
      if (o.length) h += "<details><summary>Why not the others?</summary><ul>" + o.join("") + "</ul></details>";
    }
    return h;
  }
  function readVal(item, box) {
    if (item.t === "mcq") { var r = $("input[type=radio]:checked", box); return r ? +r.value : undefined; }
    if (item.t === "match") { var v = $("select", box).value; return v === "" ? undefined : +v; }
    if (item.t === "errline") return { ok: $(".okchk", box).checked, txt: $(".txt", box).value };
    return $(".txt", box).value;
  }

  /* ---------------- ACTIVITY PAGE ---------------- */
  function viewActivity(id) {
    var act = ACT[id] || ROOM[id]; if (!act) return viewHome();
    var isRoom = !!ROOM[id], s = S(id), sec = isRoom ? null : homeOf(id);
    st.last = id;
    var crumbs = isRoom ? "<a href='#/escape'>Escape challenge</a> / Room " + act.n
      : "<a href='" + sectionHref(sec) + "'>" + esc(sectionName(sec) + (sec === MIX ? "" : ": " + sec.title)) + "</a> / " + esc(groupName(id));
    var top = "<nav class='crumbs' aria-label='Breadcrumb'>" + crumbs + "</nav><h1 class='act-h'>" + esc(act.title) + "</h1>" + (act.intro ? "<p class='lede'>" + esc(act.intro) + "</p>" : "");
    var pre = "";
    if (act.reminder) pre += "<details class='reminder'" + (stats(act).status === "new" ? " open" : "") + "><summary>Grammar reminder</summary>" + act.reminder + "</details>";
    if (isRoom) pre += "<div class='story'>" + act.story + "</div><p class='task'><b>Your task:</b> " + esc(act.task) + "</p><div class='hints'><button class='btn btn-line hint-btn' data-h='0'>Hint 1</button><button class='btn btn-line hint-btn' data-h='1'>Hint 2</button><div class='hint-out' aria-live='polite'></div></div>";
    if (act.mode === "listening") pre += playerHtml(act);

    var body;
    if (act.mode === "cloze") body = "<div class='passage cloze'>" + clozePassage(act) + "</div><div class='row-btns'><button class='btn btn-dark' id='cz-check'>Check my answers</button><button class='btn btn-line' id='cz-retry'>Retry the wrong gaps</button></div><ol class='cz-fb' aria-live='polite'>" + clozeFb(act) + "</ol>";
    else body = "<div id='stage'></div>";
    if (act.mode === "reading") body = "<div class='read-grid'><article class='passage'>" + act.passage + "</article><div>" + body + "</div></div>";
    if (act.mode === "listening") body += transcriptHtml(act);

    var after = "<div id='after'></div>";
    setPage("<div class='act-wrap'>" + top + pre + body + after + "</div>", act.title, isRoom ? "esc" : sec === MIX ? "mix" : "u" + sec.n);
    if (act.mode === "cloze") wireCloze(act); else renderStage(act);
    renderAfter(act);
    $$(".hint-btn").forEach(function (b) { b.addEventListener("click", function () { $(".hint-out").innerHTML = "<p>" + esc(act.hints[+b.dataset.h]) + "</p>"; }); });
    if (act.mode === "listening") wirePlayer();
  }

  function dots(act) {
    var s = S(act.id);
    return "<ol class='dots' aria-label='Questions'>" + act.items.map(function (it, i) {
      var r = s.r[i], cls = r === true ? "d-ok" : r === false ? "d-no" : hasAnswer(it, s.a[i]) ? "d-ans" : "";
      return "<li><button class='dot " + cls + (i === s.cur ? " d-cur" : "") + "' data-i='" + i + "' aria-label='Question " + (i + 1) + (r === true ? ", correct" : r === false ? ", wrong" : "") + "'" + (i === s.cur ? " aria-current='step'" : "") + ">" + (i + 1) + "</button></li>";
    }).join("") + "</ol>";
  }

  function renderStage(act) {
    var s = S(act.id), n = act.items.length;
    if (s.cur >= n || s.cur < 0) s.cur = 0;
    var i = s.cur, item = act.items[i], val = s.a[i], res = s.r[i], locked = res === true;
    var stage = $("#stage");
    stage.innerHTML = dots(act) +
      "<section class='qcard" + (res === true ? " is-ok" : res === false ? " is-no" : "") + (item.img ? " has-photo" : "") + "' aria-label='Question " + (i + 1) + " of " + n + "'>" +
      (item.img ? "<figure class='qphoto'>" + img(item.img, "Photo illustrating an idiom") + "</figure>" : "") +
      "<div class='qbody'><p class='qnum'>Question " + (i + 1) + " of " + n + "</p>" + (item.q ? "<p class='q'>" + qHtml(item.q) + "</p>" : "") +
      control(act, item, i, val, locked) +
      "<div class='fb' aria-live='polite'>" + (res !== undefined ? feedback(item, val, res) : "") + "</div>" +
      "<div class='qnav'><button class='btn btn-line' id='q-prev'" + (i === 0 ? " disabled" : "") + ">Previous</button>" +
      (res === undefined ? "<button class='btn btn-dark' id='q-check'>Check</button>" : res === false ? "<button class='btn btn-line' id='q-retry'>Try again</button>" : "") +
      (i < n - 1 ? "<button class='btn " + (res !== undefined ? "btn-gold" : "btn-line") + "' id='q-next'>Next question</button>" : "") + "</div></div></section>";
    var box = $(".qcard", stage);
    function store() { s.a[i] = readVal(item, box); save(); var d = $(".dot[data-i='" + i + "']"); if (d && s.r[i] === undefined) d.classList.toggle("d-ans", hasAnswer(item, s.a[i])); }
    $$("input,select", box).forEach(function (el) {
      el.addEventListener(el.type === "text" ? "input" : "change", function () { if (item.t === "errline") $(".txt", box).disabled = $(".okchk", box).checked; store(); });
      if (el.type === "text") el.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); var c = $("#q-check"); if (c) c.click(); else { var nx = $("#q-next"); if (nx) nx.click(); } } });
    });
    var chk = $("#q-check");
    if (chk) chk.addEventListener("click", function () {
      store();
      if (!hasAnswer(item, s.a[i])) { $(".fb", box).innerHTML = "<p class='fb-warn'>Choose or type an answer first.</p>"; return; }
      s.r[i] = isCorrect(item, s.a[i]); save(); renderStage(act); renderAfter(act);
      var f = $("#stage .fb"); if (f) { f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); }
    });
    var rt = $("#q-retry"); if (rt) rt.addEventListener("click", function () { delete s.r[i]; save(); renderStage(act); renderAfter(act); var f = $("#stage input, #stage select"); if (f) f.focus(); });
    var pv = $("#q-prev"); if (pv) pv.addEventListener("click", function () { s.cur = i - 1; save(); renderStage(act); });
    var nx = $("#q-next"); if (nx) nx.addEventListener("click", function () { s.cur = i + 1; save(); renderStage(act); var f = $("#stage .qbody input, #stage .qbody select"); if (f && window.innerWidth > 760) f.focus({ preventScroll: true }); });
    $$(".dot", stage).forEach(function (d) { d.addEventListener("click", function () { s.cur = +d.dataset.i; save(); renderStage(act); }); });
    var focusEl = $(".fb-res", stage);
  }

  function renderAfter(act) {
    var el = $("#after"); if (!el) return;
    var x = stats(act), isRoom = !!ROOM[act.id], sec = isRoom ? null : homeOf(act.id);
    var list = isRoom ? ROOMS : actsOf(sec), nx = list[list.indexOf(act) + 1];
    var h = "";
    if (isRoom) {
      h += x.right === x.n ? "<div class='clue open'><h2>Clue unlocked</h2><p>" + act.clue + "</p>" + (act.epilogue ? "<div class='epilogue'>" + act.epilogue + "</div>" : "") + "</div>"
        : "<div class='clue'><p>Answer every question correctly to unlock this room’s clue.</p></div>";
    }
    if (x.status === "done") {
      var wrong = x.n - x.right;
      h += "<div class='done'><p class='done-score'><b>" + x.right + "</b> / " + x.n + "</p><p>" + (wrong ? "You can retry the " + wrong + " question" + (wrong > 1 ? "s" : "") + " you got wrong." : "Every answer correct. Well done!") + "</p><div class='row-btns'>" +
        (wrong && act.mode !== "cloze" ? "<button class='btn btn-line' id='retry-wrong'>Retry wrong answers</button>" : "") +
        "<button class='btn btn-line' id='reset'>Start again</button>" +
        (nx ? "<a class='btn btn-gold' href='" + hrefFor(nx.id) + "'>Next: " + esc(nx.title) + "</a>" : "<a class='btn btn-gold' href='" + (isRoom ? "#/escape" : sectionHref(sec)) + "'>Back to " + (isRoom ? "the rooms" : esc(sectionName(sec))) + "</a>") + "</div></div>";
    } else {
      h += "<p class='foot-links'><a href='" + (isRoom ? "#/escape" : sectionHref(sec)) + "'>Back to " + (isRoom ? "the rooms" : esc(sectionName(sec))) + "</a>" + (nx ? " <a href='" + hrefFor(nx.id) + "'>Skip to: " + esc(nx.title) + "</a>" : "") + "</p>";
    }
    el.innerHTML = h;
    var rw = $("#retry-wrong"); if (rw) rw.addEventListener("click", function () { var s = S(act.id), first = -1; act.items.forEach(function (it, i) { if (s.r[i] === false) { delete s.r[i]; if (first < 0) first = i; } }); s.cur = Math.max(0, first); save(); viewActivity(act.id); });
    var rs = $("#reset"); if (rs) rs.addEventListener("click", function () { if (confirm("Clear your answers for this activity and start again?")) { delete st.acts[act.id]; save(); viewActivity(act.id); } });
    if (act.mode === "listening" && x.status === "done") { var t = $("#transcript"); if (t && t.dataset.locked) { t.outerHTML = transcriptHtml(act); } }
  }

  /* ---------------- cloze ---------------- */
  function clozePassage(act) {
    var s = S(act.id);
    return act.passage.replace(/\{\{(\d+)\}\}/g, function (m, n) {
      var i = +n - 1, item = act.items[i], val = s.a[i], res = s.r[i], cls = res === true ? " ok" : res === false ? " no" : "", dis = res === true ? " disabled" : "";
      if (item.t === "mcq") return "<span class='cz" + cls + "' data-i='" + i + "'><sup>" + n + "</sup><select class='sel' aria-label='Gap " + n + "'" + dis + "><option value=''>…</option>" + order(item.o.length, act.id + ":" + i).map(function (k) { return "<option value='" + k + "'" + (val === k ? " selected" : "") + ">" + esc(item.o[k]) + "</option>"; }).join("") + "</select></span>";
      return "<span class='cz" + cls + "' data-i='" + i + "'><sup>" + n + "</sup><input type='text' class='txt cz-in' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Gap " + n + "' value='" + esc(val || "") + "'" + dis + "></span>";
    });
  }
  function clozeFb(act) {
    var s = S(act.id);
    return act.items.map(function (item, i) { var r = s.r[i]; return r === undefined ? "" : "<li class='" + (r ? "ok" : "no") + "'><b>Gap " + (i + 1) + "</b>" + feedback(item, s.a[i], r) + "</li>"; }).join("");
  }
  function wireCloze(act) {
    var s = S(act.id);
    $$(".cz").forEach(function (sp) { var i = +sp.dataset.i, el = $("input,select", sp); el.addEventListener(el.tagName === "SELECT" ? "change" : "input", function () { s.a[i] = el.tagName === "SELECT" ? (el.value === "" ? undefined : +el.value) : el.value; save(); }); });
    $("#cz-check").addEventListener("click", function () {
      var any = false; act.items.forEach(function (it, i) { if (s.r[i] === undefined && hasAnswer(it, s.a[i])) { s.r[i] = isCorrect(it, s.a[i]); any = true; } });
      save(); viewActivity(act.id);
      if (!any) $(".cz-fb").insertAdjacentHTML("afterbegin", "<li class='fb-warn'>Fill in at least one new gap first.</li>"); else $(".cz-fb").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#cz-retry").addEventListener("click", function () { act.items.forEach(function (it, i) { if (s.r[i] === false) delete s.r[i]; }); save(); viewActivity(act.id); });
  }

  /* ---------------- listening ---------------- */
  function playerHtml(act) {
    return "<div class='player'><audio id='aud' preload='metadata' src='" + esc(act.audio) + "'></audio><div class='pl-row'><button class='btn btn-gold' id='pl-play'>Play</button><button class='btn btn-line-light' id='pl-back'>Back 10 s</button><button class='btn btn-line-light' id='pl-restart'>From the start</button>" +
      "<label class='pl-speed'>Speed <select id='pl-rate'><option value='0.85'>0.85×</option><option value='1' selected>1×</option><option value='1.15'>1.15×</option></select></label></div>" +
      "<div class='pl-bar'><input type='range' id='pl-seek' min='0' max='100' value='0' step='0.1' aria-label='Position in the recording'><span id='pl-time'>0:00</span></div><p class='pl-note'>Listen twice, as in the exam. The transcript appears when you have checked every answer.</p></div>";
  }
  function transcriptHtml(act) {
    var done = stats(act).status === "done";
    return "<details class='transcript' id='transcript'" + (done ? "" : " data-locked='1'") + "><summary>" + (done ? "Transcript" : "Transcript (available when you have checked every answer)") + "</summary><div class='tx'>" +
      (done ? act.script.map(function (l) { return "<p><b>" + (l.v === "f" ? "A" : "B") + ":</b> " + esc(l.text) + "</p>"; }).join("") : "") + "</div></details>";
  }
  function wirePlayer() {
    var a = $("#aud"), play = $("#pl-play"), seek = $("#pl-seek"), time = $("#pl-time");
    function fmt(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + ("0" + t % 60).slice(-2); }
    function upd() { var d = a.duration || 0; seek.value = d ? 100 * a.currentTime / d : 0; time.textContent = fmt(a.currentTime) + (d ? " / " + fmt(d) : ""); }
    play.addEventListener("click", function () { if (a.paused) a.play(); else a.pause(); });
    a.addEventListener("play", function () { play.textContent = "Pause"; });
    a.addEventListener("pause", function () { play.textContent = "Play"; });
    a.addEventListener("timeupdate", upd); a.addEventListener("loadedmetadata", upd);
    a.addEventListener("error", function () { time.textContent = "The recording couldn’t load. Reload the page."; });
    $("#pl-back").addEventListener("click", function () { a.currentTime = Math.max(0, a.currentTime - 10); });
    $("#pl-restart").addEventListener("click", function () { a.currentTime = 0; a.play(); });
    $("#pl-rate").addEventListener("change", function () { a.playbackRate = +this.value; });
    seek.addEventListener("input", function () { if (a.duration) a.currentTime = a.duration * seek.value / 100; });
  }

  /* ---------------- ESCAPE HUB ---------------- */
  function viewEscape() {
    var E = C.escape, solved = ROOMS.filter(function (r) { var s = stats(r); return s.right === s.n; });
    var clock = solved.length === ROOMS.length ? "23:59" : (solved.length ? solved[solved.length - 1].clock : "21:58");
    setPage("<header class='esc-head'><div><p class='sec-k'>Optional final mission</p><h1>The Mistletoe Memo</h1></div><p class='clock' aria-label='Story time'>" + clock + "</p></header>" +
      "<div class='premise'>" + E.premise + "</div>" +
      "<ul class='suspects'>" + E.suspects.map(function (s) { return "<li><b>" + esc(s.name) + "</b>" + esc(s.role) + "</li>"; }).join("") + "</ul>" +
      "<ol class='rooms'>" + ROOMS.map(function (r) {
        var s = stats(r), ok = s.right === s.n;
        return "<li class='" + (ok ? "solved" : s.status !== "new" ? "started" : "") + "'><a href='#/escape/" + r.id + "'><span class='room-n'>" + r.n + "</span><span class='room-t'>" + esc(r.title) + "</span><span class='room-c'>" + r.clock + "</span><span class='st " + (ok ? "st-done" : "") + "'>" + (ok ? "Solved" : s.status !== "new" ? s.right + "/" + s.n : "Not started") + "</span></a></li>";
      }).join("") + "</ol><p class='small'>You can open the rooms in any order, but the story makes most sense from 1 to 6.</p>", "Escape challenge", "esc");
  }

  /* ---------------- PROGRESS ---------------- */
  function viewProgress() {
    var rows = UNITS.concat([MIX]).map(function (sec) {
      var s = secStats(actsOf(sec));
      return "<tr><th scope='row'><a href='" + sectionHref(sec) + "'>" + esc(sec === MIX ? "Mixed review" : "Unit " + sec.n + ": " + sec.title) + "</a></th><td>" + bar(s.done, s.total) + "</td><td>" + s.done + "/" + s.total + "</td><td>" + (s.acc === null ? "–" : s.acc + "%") + "</td></tr>";
    }).join("");
    var e = secStats(ROOMS);
    rows += "<tr><th scope='row'><a href='#/escape'>Escape challenge</a></th><td>" + bar(e.done, e.total) + "</td><td>" + e.done + "/6</td><td>" + (e.acc === null ? "–" : e.acc + "%") + "</td></tr>";
    var gr = GROUPS.map(function (g) {
      var l = ACTS.filter(function (a) { return groupOf(a.id) === g.key; }), s = secStats(l);
      return "<tr><th scope='row'>" + g.name + "</th><td>" + bar(s.done, s.total) + "</td><td>" + s.done + "/" + s.total + "</td><td>" + (s.acc === null ? "–" : s.acc + "%") + "</td></tr>";
    }).join("");
    var unf = ACTS.concat(ROOMS).filter(function (a) { return stats(a).status === "progress"; });
    var weak = ACTS.filter(function (a) { var s = stats(a); return s.status === "done" && s.pct < 70; });
    var ch = 0, rt = 0; ACTS.forEach(function (a) { var s = stats(a); ch += s.checked; rt += s.right; });
    var summary = ch < 10 ? "<p>Your summary appears once you have checked ten answers.</p>"
      : "<p>You have checked <b>" + ch + "</b> answers and got <b>" + rt + "</b> right (" + Math.round(100 * rt / ch) + "%).</p>" + (weak.length ? "<p>Worth another go (under 70%): " + weak.map(function (a) { return "<a href='#/a/" + a.id + "'>" + esc(a.title) + "</a>"; }).join(", ") + ".</p>" : "");
    setPage("<h1>My progress</h1><p class='lede'>Saved in this browser only. On another device or after clearing your browsing data, you start again.</p>" +
      "<section class='panel'><h2>Summary</h2>" + summary + (unf.length ? "<p>Unfinished: " + unf.map(function (a) { return "<a href='" + hrefFor(a.id) + "'>" + esc(a.title) + "</a>"; }).join(", ") + ".</p>" : "") + "<button class='btn btn-line' onclick='window.print()'>Print or save as PDF</button></section>" +
      "<section class='panel'><h2>By unit</h2><table class='tbl'><thead><tr><th>Unit</th><th>Completed</th><th></th><th>Correct</th></tr></thead><tbody>" + rows + "</tbody></table></section>" +
      "<section class='panel'><h2>By skill</h2><table class='tbl'><thead><tr><th>Skill</th><th>Completed</th><th></th><th>Correct</th></tr></thead><tbody>" + gr + "</tbody></table></section>" +
      "<section class='panel'><h2>Start from scratch</h2><p class='small'>Deletes every saved answer in this browser.</p><button class='btn btn-line' id='wipe'>Delete my progress</button></section>", "My progress", "prog");
    $("#wipe").addEventListener("click", function () { if (confirm("Delete all your progress? This can’t be undone.")) { st = blank(); save(); viewProgress(); } });
  }

  /* ---------------- router ---------------- */
  function route() {
    var h = location.hash.replace(/^#\/?/, "").split("/");
    if (h[0] === "unit" && UNITS[+h[1] - 1]) return viewSection(UNITS[+h[1] - 1]);
    if (h[0] === "mix") return viewSection(MIX);
    if (h[0] === "a" && h[1]) return viewActivity(h[1]);
    if (h[0] === "escape" && h[1]) return viewActivity(h[1]);
    if (h[0] === "escape") return viewEscape();
    if (h[0] === "progress") return viewProgress();
    return viewHome();
  }
  window.addEventListener("hashchange", route);
  window.addEventListener("pagehide", function () { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (e) { } });
  route();
  window.C1X._test = { isCorrect: isCorrect, norm: norm, ACTS: ACTS, ROOMS: ROOMS, stats: stats, UNITS: UNITS, MIX: MIX };
})();
