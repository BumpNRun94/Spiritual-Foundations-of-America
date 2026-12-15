/* Spiritual Foundations of the United States of America
   Plain browser JavaScript. No build step. Reads window.* data files. */
(function () {
  "use strict";

  /* Lines imported from the attached collection follow the curated list. */
  if (window.COLLECTION_QUOTES && window.COLLECTION_QUOTES.length) {
    window.QUOTES = (window.QUOTES || []).concat(window.COLLECTION_QUOTES);
  }

  var ROLE = { ff: "Founding Father", cl: "Clergy", pr: "President", st: "Statesman", doc: "Public document", wr: "Writer" };
  var ROLE_PLURAL = { ff: "Founding Fathers", cl: "Clergy", pr: "Presidents", st: "Statesmen", doc: "Public documents", wr: "Writers" };
  var PILLAR_NAME = { faith: "Faith", morality: "Morality", law: "Law", education: "Education" };
  var PAGES = [
    ["index.html", "Home"],
    ["history.html", "Master Timeline"],
    ["charters.html", "22 Charters"],
    ["states.html", "State Map"],
    ["timeline.html", "Proclamations"],
    ["quotes.html", "Quote Catalog"],
    ["speakers.html", "Speakers"],
    ["modules.html", "Modules"],
    ["bibliography.html", "Bibliography"]
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function num(n) { return Number(n).toLocaleString("en-US"); }
  function currentPage() {
    var p = location.pathname.split("/").pop();
    return p && p.indexOf(".html") > -1 ? p : "index.html";
  }

  /* ---------- shell ---------- */
  function shell() {
    var here = currentPage();
    var header = document.getElementById("site-header");
    if (header) {
      var links = PAGES.map(function (p) {
        var cur = p[0] === here ? ' aria-current="page"' : "";
        return '<a href="' + p[0] + '"' + cur + ">" + esc(p[1]) + "</a>";
      }).join("");
      header.className = "site-header";
      header.innerHTML =
        '<div class="wrap">' +
        '<p class="title-kicker">Primary-source archive &middot; 1606 to today</p>' +
        '<a class="band-title" href="index.html">The Spiritual Foundations of the United States of America</a>' +
        '<p class="band-lede">Faith, morality, law and education in the American founding, in the words of the people who wrote the record.</p>' +
        '<nav class="main" aria-label="Main">' + links + "</nav></div>";
    }
    var footer = document.getElementById("site-footer");
    if (footer) {
      footer.className = "site-footer";
      footer.innerHTML =
        '<div class="wrap"><div class="cols">' +
        "<div><h4>This site</h4><p>A record of the faith, morality, law and education that shaped the United States, told in simple words and in chronological order.</p></div>" +
        '<div><h4>Sections</h4><ul>' +
        PAGES.map(function (p) { return '<li><a href="' + p[0] + '">' + esc(p[1]) + "</a></li>"; }).join("") +
        "</ul></div>" +
        "<div><h4>Use of the record</h4><p>Quotes and clauses come from the public documents named in the bibliography. Read the full text before you republish. Dates before 1752 follow the old style where the source does.</p></div>" +
        '</div><p class="small" style="margin-top:26px;color:#93a1b6">Built as a study site. Scripture text is the King James Version (public domain).</p></div>';
    }
  }

  /* ---------- home ---------- */
  function initHome() {
    var host = document.getElementById("pillar-sections");
    if (host && window.PILLARS) {
      host.innerHTML = window.PILLARS.map(function (p) {
        var verses = p.scriptures.slice(0, 3).map(function (v) {
          return '<div class="scripture"><q>' + esc(v.text) + '</q><span class="ref">' + esc(v.ref) + "</span></div>";
        }).join("");
        var qs = (window.QUOTES || []).filter(function (q) { return q[3] === p.key; }).slice(0, 3).map(quoteHTML).join("");
        return '<section class="block' + (p.key === "morality" || p.key === "education" ? " alt" : "") + '" id="' + p.key + '">' +
          '<div class="wrap"><div class="section-head"><div><p class="eyebrow">Pillar ' + p.num + "</p><h2>" + esc(p.name) + "</h2>" +
          '<p style="font-size:1.05rem;color:var(--ink)">' + esc(p.line) + "</p></div>" +
          '<p class="small" style="max-width:34ch">' + esc(p.definition) + "</p></div>" +
          '<div class="grid two"><div><h3>Scripture</h3>' + verses + "</div>" +
          '<div><h3>Voices</h3><div class="quote-list">' + qs + "</div>" +
          '<p class="small" style="margin-top:12px"><a href="quotes.html?pillar=' + p.key + '">All ' + PILLAR_NAME[p.key].toLowerCase() + " quotes in the catalog &rarr;</a></p></div></div></div></section>";
      }).join("");
    }
    var statHost = document.getElementById("home-stats");
    if (statHost) {
      var states = window.STATES || [], quotes = window.QUOTES || [], proc = window.PROCLAMATIONS || [], ch = window.CHARTERS || [];
      var people = {};
      quotes.forEach(function (q) { people[q[1]] = 1; });
      var items = [
        [num(states.length), "States and DC on the map"],
        [num(ch.length), "Charters, compacts and founding laws"],
        [num(proc.length), "Fast, prayer and thanksgiving proclamations"],
        [num(window.MODULES ? window.MODULES.length : 0), "History and law modules"],
        [num(quotes.length), "Quote entries in the catalog"],
        [num(Object.keys(people).length), "Speakers and writers"]
      ];
      statHost.innerHTML = items.map(function (i) {
        return '<div class="stat"><b>' + i[0] + "</b><span>" + esc(i[1]) + "</span></div>";
      }).join("");
    }
    var quick = document.getElementById("quick-quotes");
    if (quick && window.QUOTES) {
      quick.innerHTML = window.QUOTES.slice(0, 4).map(quoteHTML).join("");
    }
    var modHost = document.getElementById("home-modules");
    if (modHost && window.MODULES) {
      modHost.innerHTML = window.MODULES.slice(0, 6).map(function (m, i) {
        return '<a class="card" href="modules.html#' + esc(m.id) + '" style="text-decoration:none;color:inherit">' +
          '<div class="meta">Module ' + (i + 1) + " &middot; " + esc(m.era) + "</div><h3>" + esc(m.title) + "</h3>" +
          '<p class="small" style="color:var(--ink-soft)">' + esc(m.summary) + "</p></a>";
      }).join("");
    }
  }

  function normSource(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  var LINK_KEYS = null;
  function quoteLink(src) {
    if (!window.QUOTE_LINKS || !src) return "";
    if (!LINK_KEYS) LINK_KEYS = Object.keys(window.QUOTE_LINKS).sort(function (a, b) { return b.length - a.length; });
    var n = normSource(src);
    for (var i = 0; i < LINK_KEYS.length; i++) {
      if (n.indexOf(LINK_KEYS[i]) === 0) return window.QUOTE_LINKS[LINK_KEYS[i]];
    }
    return "";
  }
  function searchLink(text) {
    var q = String(text).split(/\s+/).slice(0, 12).join(" ");
    return "https://archive.org/search?query=%22" + encodeURIComponent(q) + "%22&sin=TXT";
  }
  function quoteHTML(q) {
    var text = q[0], who = q[1], role = q[2], pillar = q[3], year = q[4], src = q[5];
    var link = quoteLink(src);
    var srcLine = src ? '<div class="src">' + esc(src) + " &middot; " + (link
      ? '<a href="' + link + '" target="_blank" rel="noopener">Read the text</a>'
      : '<span class="nolink">No online copy found</span> &middot; <a href="' + searchLink(text) + '" target="_blank" rel="noopener">search</a>') + "</div>" : "";
    return '<div class="q"><blockquote>' + esc(text) + "</blockquote>" +
      '<div class="who"><b>' + esc(who) + "</b>" + (year ? ", " + year : "") + " &middot; " + esc(ROLE[role] || role) +
      ' <span class="pill ' + esc(pillar) + '">' + esc(PILLAR_NAME[pillar] || pillar) + "</span></div>" + srcLine + "</div>";
  }

  /* ---------- quote catalog ---------- */
  function initQuotes() {
    var host = document.getElementById("catalog");
    if (!host || !window.QUOTES) return;
    var all = window.QUOTES.map(function (q) {
      return { text: q[0], who: q[1], role: q[2], pillar: q[3], year: q[4], src: q[5], hay: (q[0] + " " + q[1] + " " + q[5] + " " + q[4]).toLowerCase() };
    });
    var linked = all.filter(function (r) { return quoteLink(r.src); }).length;
    var lc = document.getElementById("link-count");
    if (lc) lc.textContent = num(linked);
    var params = new URLSearchParams(location.search);
    var STEP = window.innerWidth < 640 ? 40 : 100;
    var state = { q: params.get("q") || "", pillar: params.get("pillar") || "", role: "", era: "", sort: "chrono", shown: STEP, speaker: params.get("speaker") || "" };

    document.getElementById("catalog-toolbar").innerHTML =
      '<label class="field grow">Search text, name or source<input type="search" id="f-q" placeholder="Try: providence, morality, Bible, Washington" value="' + esc(state.q) + '"></label>' +
      '<label class="field">Pillar<select id="f-pillar"><option value="">All four</option>' +
      Object.keys(PILLAR_NAME).map(function (k) { return '<option value="' + k + '">' + PILLAR_NAME[k] + "</option>"; }).join("") + "</select></label>" +
      '<label class="field">Speaker group<select id="f-role"><option value="">All groups</option>' +
      Object.keys(ROLE).map(function (k) { return '<option value="' + k + '">' + ROLE_PLURAL[k] + "</option>"; }).join("") + "</select></label>" +
      '<label class="field">Era<select id="f-era"><option value="">All years</option>' +
      '<option value="a">1600&ndash;1699</option><option value="b">1700&ndash;1775</option><option value="c">1776&ndash;1800</option>' +
      '<option value="d">1801&ndash;1865</option><option value="e">1866&ndash;1945</option><option value="f">1946&ndash;now</option></select></label>' +
      '<label class="field">Order<select id="f-sort"><option value="chrono">Oldest first</option><option value="new">Newest first</option><option value="name">By name</option></select></label>' +
      '<div class="count" id="f-count"></div>';

    if (state.pillar && PILLAR_NAME[state.pillar]) document.getElementById("f-pillar").value = state.pillar;
    else state.pillar = "";
    if (state.speaker) {
      var chip = document.createElement("p");
      chip.className = "note small";
      chip.innerHTML = "Showing quotes by <b>" + esc(state.speaker) + '</b>. <a href="quotes.html">Clear this filter</a> or <a href="speakers.html">pick another speaker</a>.';
      host.parentNode.insertBefore(chip, host);
    }
    var eraTest = {
      a: function (y) { return y && y < 1700; },
      b: function (y) { return y >= 1700 && y <= 1775; },
      c: function (y) { return y >= 1776 && y <= 1800; },
      d: function (y) { return y >= 1801 && y <= 1865; },
      e: function (y) { return y >= 1866 && y <= 1945; },
      f: function (y) { return y && y >= 1946; }
    };
    function apply() {
      var found = all.filter(function (r) {
        if (state.speaker && speakerKey(r.who) !== speakerKey(state.speaker)) return false;
        if (state.pillar && r.pillar !== state.pillar) return false;
        if (state.role && r.role !== state.role) return false;
        if (state.era && !eraTest[state.era](r.year)) return false;
        if (state.q) {
          var parts = state.q.toLowerCase().split(/\s+/).filter(Boolean);
          for (var i = 0; i < parts.length; i++) if (r.hay.indexOf(parts[i]) === -1) return false;
        }
        return true;
      });
      if (state.sort === "chrono") found.sort(function (a, b) { return (a.year || 0) - (b.year || 0); });
      if (state.sort === "new") found.sort(function (a, b) { return (b.year || 0) - (a.year || 0); });
      if (state.sort === "name") found.sort(function (a, b) { return a.who.localeCompare(b.who); });
      document.getElementById("f-count").textContent = num(found.length) + " quotes";
      host.innerHTML = found.slice(0, state.shown).map(function (r) {
        return quoteHTML([r.text, r.who, r.role, r.pillar, r.year, r.src]);
      }).join("") || '<p class="note">No quote matches this search. Try fewer words.</p>';
      var more = document.getElementById("f-more");
      if (more) more.classList.toggle("hidden", found.length <= state.shown);
    }
    ["f-q", "f-pillar", "f-role", "f-era", "f-sort"].forEach(function (id) {
      var n = document.getElementById(id);
      n.addEventListener("input", function () {
        state.q = document.getElementById("f-q").value;
        state.pillar = document.getElementById("f-pillar").value;
        state.role = document.getElementById("f-role").value;
        state.era = document.getElementById("f-era").value;
        state.sort = document.getElementById("f-sort").value;
        state.shown = STEP; apply();
      });
    });
    var more = document.getElementById("f-more");
    if (more) more.addEventListener("click", function () { state.shown += STEP; apply(); });
    apply();
  }

  /* ---------- state map ---------- */
  var MAP_COLORS = {
    "Almighty God": "#14213d",
    "God": "#2d5a4a",
    "Supreme Ruler of the Universe": "#8a6a35",
    "Sovereign Ruler of the Universe": "#8a6a35",
    "Legislator of the universe": "#8a6a35",
    "Supreme Being": "#8a6a35",
    "Divine Guidance": "#5b7aa0",
    "Divine goodness": "#5b7aa0",
    "Divine Providence": "#5b7aa0",
    "none": "#9a9486",
    "other": "#7a6a4a"
  };
  function initStates() {
    var svg = document.getElementById("state-map");
    if (!svg || !window.STATES) return;
    var S = window.STATES;
    var CELL = 60, PAD = 10, COLS = 12, ROWS = 8;
    var W = PAD * 2 + COLS * CELL, H = PAD * 2 + ROWS * CELL;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var html = "";
    S.forEach(function (s, idx) {
      var name = s[0], abbr = s[1], col = s[2], row = s[3], god = s[5];
      var x = PAD + col * CELL, y = PAD + row * CELL;
      var fill = MAP_COLORS[god] || MAP_COLORS.other;
      html += '<g class="tile" data-i="' + idx + '" tabindex="0" role="button" aria-label="' + esc(name) + '">' +
        '<title>' + esc(name) + " &mdash; " + esc(god === "none" ? "no divine name in preamble" : god) + "</title>" +
        '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="' + (CELL - 4) + '" height="' + (CELL - 4) + '" fill="' + fill + '"></rect>' +
        '<text x="' + (x + CELL / 2) + '" y="' + (y + CELL / 2 + 4) + '">' + esc(abbr) + "</text></g>";
    });
    svg.innerHTML = html;
    var detail = document.getElementById("state-detail");
    function show(idx) {
      var s = S[idx];
      document.querySelectorAll(".tile.sel").forEach(function (t) { t.classList.remove("sel"); });
      var g = svg.querySelector('.tile[data-i="' + idx + '"]');
      if (g) g.classList.add("sel");
      var oath = s[7] ? "Yes. The constitution's oath says " + (s[8] || "\u201CSo help me God.\u201D") : "Not in the constitution's oath text.";
      detail.innerHTML =
        '<p class="eyebrow">State constitution</p><h3>' + esc(s[0]) + "</h3>" +
        '<div class="sub">' + esc(s[1]) + " &middot; constitution in force since " + esc(s[4]) + "</div>" +
        '<dl><dt>Name for God in the preamble</dt><dd>' + esc(s[5] === "none" ? "No divine name in the preamble" : s[5]) + "</dd>" +
        "<dt>Preamble clause</dt><dd>" + (s[6] ? '<div class="clause">&ldquo;' + esc(s[6]) + '&rdquo;</div>' : "See the full text in the bibliography.") + "</dd>" +
        "<dt>Oath of office</dt><dd>" + esc(oath) + "</dd>" +
        "<dt>Church establishment ended</dt><dd>" + esc(s[9]) + (s[10] ? ". " + esc(s[10]) : "") + "</dd></dl>" +
        '<p class="small" style="margin:0"><a href="bibliography.html">Sources &rarr;</a></p>';
    }
    svg.addEventListener("click", function (e) {
      var g = e.target.closest(".tile"); if (g) show(+g.getAttribute("data-i"));
    });
    svg.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var g = e.target.closest(".tile"); if (g) { e.preventDefault(); show(+g.getAttribute("data-i")); }
    });
    show(0);

    var rows = document.getElementById("state-rows");
    var search = document.getElementById("s-q");
    var filter = document.getElementById("s-filter");
    function table() {
      var q = (search.value || "").toLowerCase();
      var f = filter.value;
      var out = S.filter(function (s) {
        if (q && (s[0] + " " + s[1] + " " + s[5]).toLowerCase().indexOf(q) === -1) return false;
        if (f === "god" && s[5] === "none") return false;
        if (f === "oath" && !s[7]) return false;
        var endYear = parseInt(s[9], 10);
        if (f === "early" && !(endYear < 1800)) return false;
        if (f === "late" && !(endYear >= 1800)) return false;
        if (f === "none" && s[9] !== "none") return false;
        return true;
      });
      rows.innerHTML = out.map(function (s) {
        return "<tr data-i=\"" + S.indexOf(s) + '"><td><b>' + esc(s[0]) + "</b></td><td>" + esc(s[1]) + "</td><td>" + esc(s[4]) + "</td><td>" +
          esc(s[5] === "none" ? "\u2014" : s[5]) + "</td><td>" + (s[7] ? "Yes" : "&mdash;") + "</td><td>" + esc(s[9]) + "</td></tr>";
      }).join("");
    }
    rows.addEventListener("click", function (e) {
      var tr = e.target.closest("tr"); if (tr) { show(+tr.getAttribute("data-i")); detail.scrollIntoView({ behavior: "smooth", block: "center" }); }
    });
    search.addEventListener("input", table);
    filter.addEventListener("change", table);
    table();
  }

  /* ---------- proclamation timeline ---------- */
  function initTimeline() {
    var chart = document.getElementById("tl-chart");
    if (!chart || !window.PROCLAMATIONS) return;
    var P = window.PROCLAMATIONS.slice().sort(function (a, b) { return a[0] - b[0]; });
    var TYPES = ["fast", "prayer", "thanksgiving"];
    var NAMES = { fast: "Fast days", prayer: "Prayer", thanksgiving: "Thanksgiving" };
    var COLORS = { fast: "#9b2c2c", prayer: "#2d5a4a", thanksgiving: "#8a6a35" };
    var BIN = 25, FIRST = 1600;
    var maxYear = P.length ? P[P.length - 1][0] : 2024;
    var bins = [], counts = {}, totals = { fast: 0, prayer: 0, thanksgiving: 0 };
    for (var b = FIRST; b <= maxYear; b += BIN) { bins.push(b); counts[b] = { fast: 0, prayer: 0, thanksgiving: 0 }; }
    function binOf(y) { return FIRST + Math.floor((y - FIRST) / BIN) * BIN; }
    P.forEach(function (p) {
      var k = binOf(p[0]);
      if (!counts[k]) return;
      counts[k][p[3]]++;
      totals[p[3]] = (totals[p[3]] || 0) + 1;
    });
    function labelOf(k) { return k === bins[bins.length - 1] ? k + " and after" : k + "\u2013" + (k + BIN - 1); }
    var period = "";

    var W = 1040, H = 330, L = 46, R = 18, T = 26, B = 48;
    var slot = (W - L - R) / bins.length, barW = slot * 0.62;
    var maxCount = 1;
    bins.forEach(function (k) {
      var t = counts[k].fast + counts[k].prayer + counts[k].thanksgiving;
      if (t > maxCount) maxCount = t;
    });
    var step = Math.max(1, Math.ceil(maxCount / 4)), top = step * Math.ceil(maxCount / step);
    function Y(v) { return T + (1 - v / top) * (H - T - B); }

    function drawChart() {
      var svg = '<svg class="chart-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Calls to fast, pray and give thanks, stacked by 25-year period, 1600 to now">';
      for (var v = 0; v <= top; v += step) {
        svg += '<g class="chart-grid"><line x1="' + L + '" y1="' + Y(v) + '" x2="' + (W - R) + '" y2="' + Y(v) + '"></line>' +
          '<text x="' + (L - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + "</text></g>";
      }
      bins.forEach(function (k, i) {
        var c = counts[k], total = c.fast + c.prayer + c.thanksgiving;
        var x = L + i * slot + (slot - barW) / 2;
        var on = period === String(k) ? " sel" : "";
        svg += '<g class="bar' + on + '" data-bin="' + k + '"' + (total ? ' tabindex="0" role="button"' : '') + ' aria-pressed="' + (on ? "true" : "false") +
          '" aria-label="' + labelOf(k) + ": " + total + ' calls"><title>' + labelOf(k) + ": " + total + " calls</title>";
        var y = Y(0);
        TYPES.forEach(function (t) {
          if (!c[t]) return;
          var h = (c[t] / top) * (H - T - B);
          y -= h;
          svg += '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + h + '" fill="' + COLORS[t] + '"></rect>';
        });
        if (total) svg += '<text x="' + (x + barW / 2) + '" y="' + (y - 6) + '">' + total + "</text>";
        svg += '<text class="xlabel" x="' + (x + barW / 2) + '" y="' + (H - B + 22) + '">' + k + "</text></g>";
      });
      svg += "</svg>";
      chart.innerHTML = svg;
      var legend = document.getElementById("tl-legend");
      if (legend) legend.innerHTML = TYPES.map(function (t) {
        return '<span><i style="background:' + COLORS[t] + '"></i>' + NAMES[t] + " <b>" + totals[t] + "</b></span>";
      }).join("");
    }

    var list = document.getElementById("tl-list");
    var buttons = document.querySelectorAll("[data-type]");
    var active = "";
    function drawList() {
      var out = P.filter(function (p) {
        if (active && p[3] !== active) return false;
        if (period && String(binOf(p[0])) !== period) return false;
        return true;
      });
      list.innerHTML = out.map(function (p) {
        var i = P.indexOf(p);
        return '<div class="tl" id="tl-' + i + '"><div class="date">' + esc(p[1]) + "</div><div>" +
          '<span class="pill ' + (p[3] === "thanksgiving" ? "morality" : p[3] === "fast" ? "law" : "education") + '">' + esc(p[3]) + "</span>" +
          "<h4>" + esc(p[2]) + "</h4>" + (p[4] ? '<p class="ex">&ldquo;' + esc(p[4]) + '&rdquo;</p>' : "") +
          (p[5] ? '<p class="ex small">' + esc(p[5]) + "</p>" : "") + "</div></div>";
      }).join("") || '<p class="note">No proclamation in this period.</p>';
      var c = document.getElementById("tl-count");
      if (c) c.innerHTML = num(out.length) + " proclamations" + (period
        ? ' &middot; ' + labelOf(+period) + ' <a href="#" id="tl-clear">Clear years</a>' : "");
      var clr = document.getElementById("tl-clear");
      if (clr) clr.addEventListener("click", function (e) {
        e.preventDefault(); period = ""; drawChart(); drawList();
      });
    }
    function pick(k) {
      period = period === k ? "" : k;
      drawChart(); drawList();
      if (period && window.innerWidth < 900) list.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    chart.addEventListener("click", function (e) {
      var g = e.target.closest(".bar"); if (g) pick(g.getAttribute("data-bin"));
    });
    chart.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var g = e.target.closest(".bar"); if (!g) return;
      e.preventDefault(); pick(g.getAttribute("data-bin"));
    });
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        active = b.getAttribute("data-type");
        buttons.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        drawList();
      });
    });
    drawChart();
    drawList();
  }

  /* ---------- charter + module + bibliography renderers ---------- */
  function initCharters() {
    var host = document.getElementById("charter-list");
    if (!host || !window.CHARTERS) return;
    host.innerHTML = window.CHARTERS.map(function (c, i) {
      return '<article class="card" id="c' + (i + 1) + '"><div class="meta"><span class="tag">' + esc(c.year) + "</span>" + esc(c.place) + "</div>" +
        "<h3>" + esc(c.title) + "</h3>" +
        '<div class="clause" style="background:#f6f0e1;border-left:3px solid var(--gold-soft);padding:10px 12px;font-style:italic;margin-bottom:12px">&ldquo;' + esc(c.faith) + '&rdquo;</div>' +
        '<p class="small" style="margin:0;color:var(--ink-soft)"><b>What it did:</b> ' + esc(c.note) + "</p></article>";
    }).join("");
    var c = document.getElementById("charter-count");
    if (c) c.textContent = window.CHARTERS.length;
  }
  function initModules() {
    var host = document.getElementById("module-list");
    if (!host || !window.MODULES) return;
    host.innerHTML = window.MODULES.map(function (m, i) {
      var verses = (m.scriptures || []).map(function (v) {
        return '<div class="scripture"><q>' + esc(v[1]) + '</q><span class="ref">' + esc(v[0]) + "</span></div>";
      }).join("");
      var quotes = (m.quotes || []).map(function (q) {
        return "<blockquote>&ldquo;" + esc(q[0]) + '&rdquo;<cite>' + esc(q[1]) + "</cite></blockquote>";
      }).join("");
      return '<article class="block" id="' + esc(m.id) + '" style="border-bottom:1px solid var(--line)"><div class="wrap">' +
        '<p class="eyebrow">Module ' + (i + 1) + " &middot; " + esc(m.era) + "</p><h2>" + esc(m.title) + "</h2>" +
        '<p style="font-size:1.05rem">' + esc(m.summary) + "</p>" +
        m.body.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
        '<div class="grid two" style="margin-top:18px"><div><h3>Scripture</h3>' + verses + "</div>" +
        "<div><h3>Voices</h3>" + (quotes || '<p class="small">See the catalog.</p>') +
        '<p class="small" style="margin-top:10px"><b>Read more:</b> ' + m.sources + "</p></div></div></div></article>";
    }).join("");
  }
  function initBibliography() {
    var host = document.getElementById("biblio-list");
    if (!host || !window.BIBLIOGRAPHY) return;
    host.innerHTML = window.BIBLIOGRAPHY.map(function (g) {
      return "<h3>" + esc(g.group) + "</h3>" + g.items.map(function (b) {
        return "<p>" + esc(b) + "</p>";
      }).join("");
    }).join("");
    var c = document.getElementById("biblio-count");
    if (c) {
      var n = window.BIBLIOGRAPHY.reduce(function (a, g) { return a + g.items.length; }, 0);
      c.textContent = n;
    }
  }

  /* ---------- speaker index ---------- */
  var TITLES = /^(rev|dr|sir|gov|sen|rep|gen|justice|president|saint|st|elder|deacon|hon|mr|mrs|the)$/;
  function speakerKey(name) {
    return String(name).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(function (w) {
      return w && !TITLES.test(w);
    }).join(" ");
  }
  function initSpeakers() {
    var host = document.getElementById("speaker-index");
    if (!host || !window.QUOTES) return;
    var byKey = {};
    window.QUOTES.forEach(function (q) {
      var k = speakerKey(q[1]);
      if (!byKey[k]) byKey[k] = { key: k, role: q[2], count: 0, variants: {} };
      byKey[k].count++;
      byKey[k].variants[q[1]] = (byKey[k].variants[q[1]] || 0) + 1;
    });
    var people = Object.keys(byKey).map(function (k) {
      var g = byKey[k];
      var names = Object.keys(g.variants).sort(function (a, b) {
        return g.variants[b] - g.variants[a] || a.length - b.length || a.localeCompare(b);
      });
      return { name: names[0], key: g.key, role: g.role, count: g.count };
    });
    people.sort(function (a, b) {
      return a.key.localeCompare(b.key, "en", { sensitivity: "base" }) || a.name.localeCompare(b.name);
    });
    ["speaker-count", "speaker-count-2"].forEach(function (id) {
      var n = document.getElementById(id); if (n) n.textContent = num(people.length);
    });
    ["speaker-quotes", "speaker-quotes-2"].forEach(function (id) {
      var n = document.getElementById(id); if (n) n.textContent = num(window.QUOTES.length);
    });
    var groups = {};
    people.forEach(function (p) {
      var L = p.key.charAt(0).toUpperCase();
      if (L < "A" || L > "Z") L = "#";
      (groups[L] = groups[L] || []).push(p);
    });
    var letters = Object.keys(groups).sort();
    var bar = document.getElementById("speaker-letters");
    if (bar) {
      bar.innerHTML = '<a class="btn ghost small" href="#speaker-index">All</a>' + letters.map(function (L) {
        return '<a class="btn ghost small" href="#letter-' + L + '">' + L + "</a>";
      }).join("");
    }
    host.innerHTML = letters.map(function (L) {
      var rows = groups[L].map(function (p) {
        return '<li><a href="quotes.html?speaker=' + encodeURIComponent(p.name) + '">' + esc(p.name) + "</a>" +
          '<span class="sp-group">' + esc(ROLE[p.role] || p.role) + "</span>" +
          '<span class="sp-count">' + p.count + "</span></li>";
      }).join("");
      return '<section class="sp-letter" id="letter-' + L + '"><h2 class="sp-head">' + L +
        " <span>" + groups[L].length + (groups[L].length === 1 ? " speaker" : " speakers") + "</span></h2>" +
        '<ul class="sp-list">' + rows + "</ul></section>";
    }).join("");
    var search = document.getElementById("speaker-search");
    if (search) search.addEventListener("input", function () {
      var v = search.value.toLowerCase().trim();
      host.querySelectorAll(".sp-letter").forEach(function (sec) {
        var shown = 0;
        sec.querySelectorAll("li").forEach(function (li) {
          var hit = !v || li.textContent.toLowerCase().indexOf(v) > -1;
          li.classList.toggle("hidden", !hit);
          if (hit) shown++;
        });
        sec.classList.toggle("hidden", !shown);
      });
    });
  }

  /* ---------- master timeline ---------- */
  function initMaster() {
    var host = document.getElementById("master-list");
    if (!host) return;
    var KIND = { charter: "Charter", proclamation: "Proclamation", const: "State constitution", disest: "Church support ends", module: "Module" };
    var ORDER = { charter: 1, module: 2, proclamation: 3, const: 4, disest: 5 };
    var ev = [];
    (window.CHARTERS || []).forEach(function (c, i) {
      ev.push({ y: c.year, k: "charter", t: c.title, d: c.faith, link: "charters.html#c" + (i + 1) });
    });
    (window.MODULES || []).forEach(function (m) {
      var hit = String(m.era).match(/\d{4}/);
      ev.push({ y: hit ? parseInt(hit[0], 10) : 1776, k: "module", t: m.title, d: m.summary, link: "modules.html#" + m.id });
    });
    var procs = (window.PROCLAMATIONS || []).slice().sort(function (a, b) { return a[0] - b[0]; });
    procs.forEach(function (p, i) {
      ev.push({ y: p[0], k: "proclamation", t: p[2] + " \u00b7 " + p[3], d: p[4] ? "\u201c" + p[4] + "\u201d" : (p[5] || ""), link: "timeline.html#tl-" + i });
    });
    var byYear = {};
    (window.STATES || []).forEach(function (s) {
      (byYear[s[4]] = byYear[s[4]] || []).push(s);
    });
    Object.keys(byYear).forEach(function (y) {
      var rows = byYear[y].sort(function (a, b) { return a[0].localeCompare(b[0]); });
      var names = rows.map(function (s) { return s[0]; });
      var one = rows.length === 1;
      var single = one && rows[0][1] === "DC" ? "Home Rule Charter in force: " + names[0] : "Constitution in force: " + names[0];
      ev.push({
        y: parseInt(y, 10), k: "const",
        t: one ? single : names.length + " state constitutions in force",
        d: names.join(", "),
        link: "states.html"
      });
    });
    (window.STATES || []).forEach(function (s) {
      var y = parseInt(s[9], 10);
      if (y > 1700) ev.push({ y: y, k: "disest", t: "Church support ends in " + s[0], d: s[10] || "", link: "states.html" });
    });
    ev.sort(function (a, b) { return a.y - b.y || ORDER[a.k] - ORDER[b.k] || a.t.localeCompare(b.t); });
    var total = document.getElementById("mt-total");
    if (total) total.textContent = num(ev.length);
    var span = document.getElementById("mt-span");
    if (span) span.textContent = ev[0].y + "\u2013" + ev[ev.length - 1].y;
    var active = "";
    var buttons = document.querySelectorAll("[data-mk]");
    function draw() {
      var out = ev.filter(function (e) { return !active || e.k === active; });
      var shown = document.getElementById("mt-shown");
      if (shown) shown.textContent = num(out.length);
      var c = document.getElementById("mt-count");
      if (c) c.textContent = num(out.length) + " of " + num(ev.length) + " entries";
      var centuries = {};
      out.forEach(function (e) {
        var cent = Math.floor(e.y / 100) * 100;
        (centuries[cent] = centuries[cent] || []).push(e);
      });
      var keys = Object.keys(centuries).sort(function (a, b) { return a - b; });
      host.innerHTML = keys.map(function (k) {
        var items = centuries[k].map(function (e) {
          return '<li class="mt-item" data-k="' + e.k + '"><div class="mt-year">' + e.y + "</div>" +
            '<div class="mt-body"><span class="mt-kind ' + e.k + '">' + KIND[e.k] + "</span>" +
            '<h3><a href="' + e.link + '">' + esc(e.t) + "</a></h3>" +
            (e.d ? "<p>" + esc(e.d) + "</p>" : "") + "</div></li>";
        }).join("");
        return '<section class="mt-century"><h2>' + k + "s <span>" + centuries[k].length + " entries</span></h2>" +
          '<ol class="mt-list">' + items + "</ol></section>";
      }).join("") || '<p class="note">No entry of this kind.</p>';
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        active = b.getAttribute("data-mk");
        buttons.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        draw();
      });
    });
    draw();
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    shell();
    initHome(); initQuotes(); initStates(); initTimeline();
    initCharters(); initModules(); initBibliography(); initSpeakers(); initMaster();
  });
})();
