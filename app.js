(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  };
  document.documentElement.classList.add("js");

  // ---------------------------------------------------------------- static content
  var gh = "https://github.com/" + S.github;
  document.title = S.name;
  $("mark").textContent = S.initials;
  $("brandName").textContent = S.name;
  $("heroLoc").textContent = S.location;
  if (S.photo) {
    var av = $("avatar");
    av.alt = "Portrait of " + S.name;
    av.addEventListener("error", function () { av.hidden = true; });
    av.src = S.photo;
    av.hidden = false;
  }
  $("heroName").textContent = S.name;
  $("heroTag").textContent = S.tagline;
  $("footName").textContent = "© " + new Date().getFullYear() + " " + S.name;
  ["ghLink", "ghLink2"].forEach(function (id) { $(id).href = gh; });
  ["gsLink", "gsLink2"].forEach(function (id) { $(id).href = S.scholar; });

  S.about.forEach(function (p) { $("aboutText").appendChild(el("p", { text: p })); });
  S.focus.forEach(function (f, i) {
    $("focusCards").appendChild(el("div", { class: "card" }, [
      el("span", { class: "num", text: "0" + (i + 1) }), el("h3", { text: f.title }), el("p", { text: f.text }),
    ]));
  });
  S.otherWork.forEach(function (o) {
    $("otherCards").appendChild(el("div", { class: "card" }, [
      el("span", { class: "kind", text: o.kind }), el("h3", { text: o.title }), el("p", { text: o.detail }),
    ]));
  });
  S.education.forEach(function (e) {
    $("edu").appendChild(el("li", {}, [
      el("span", { class: "when", text: e.year }), el("strong", { text: e.degree }),
      el("em", { text: e.detail }), el("em", { text: e.school }),
    ]));
  });
  S.experience.forEach(function (x) {
    $("exp").appendChild(el("li", {}, [
      el("span", { class: "when", text: x.period }), el("strong", { text: x.role }), el("em", { text: x.org }),
      el("ul", {}, x.points.map(function (p) { return el("li", { text: p }); })),
    ]));
  });
  S.skills.forEach(function (s) { $("skills").appendChild(el("li", { text: s })); });

  var firstAuthor = S.publications.filter(function (p) { return p.authors.indexOf("Mita") === 0; }).length;
  var facts = [
    [S.publications.length, "Journal articles"], [firstAuthor, "As first author"],
    [S.toolsFallback.length, "Open-source tools"], [S.education.length, "Degrees"],
  ];
  function renderFacts() {
    $("facts").replaceChildren.apply($("facts"), facts.map(function (f) {
      return el("div", {}, [el("dd", { text: String(f[0]) }), el("dt", { text: f[1] })]);
    }));
  }
  renderFacts();

  // ---------------------------------------------------------------- tools: live from GitHub
  function toolCard(r) {
    var meta = el("div", { class: "meta" });
    if (r.language) meta.appendChild(el("span", {}, [el("span", { class: "dot" }), r.language]));
    if (typeof r.stargazers_count === "number") meta.appendChild(el("span", { text: "★ " + r.stargazers_count }));
    if (r.license && r.license.spdx_id && r.license.spdx_id !== "NOASSERTION") meta.appendChild(el("span", { text: r.license.spdx_id }));
    if (r.pushed_at) {
      meta.appendChild(el("span", { text: "Updated " + new Date(r.pushed_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) }));
    }
    return el("a", { class: "card", href: r.html_url || gh + "/" + r.name, target: "_blank", rel: "noopener" }, [
      el("h3", { class: "repo", text: r.name }), el("p", { text: r.description || "" }), meta,
    ]);
  }
  function renderTools(list, status) {
    $("toolCards").replaceChildren.apply($("toolCards"), list.map(toolCard));
    $("toolsStatus").textContent = status;
  }
  renderTools(S.toolsFallback, "");
  fetch("https://api.github.com/users/" + S.github + "/repos?per_page=100&sort=pushed", { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (repos) {
      repos = repos.filter(function (r) { return !r.fork && !r.archived && !/\.github\.io$/.test(r.name); });
      if (!repos.length) return;
      renderTools(repos, "Live from GitHub");
      facts[2][0] = repos.length;
      renderFacts();
    })
    .catch(function () { /* keep the fallback list */ });

  // ---------------------------------------------------------------- publications: search + topic filter
  var topic = "All", query = "";
  var topics = ["All"].concat(S.publications.map(function (p) { return p.topic; }).filter(function (t, i, a) { return a.indexOf(t) === i; }));
  topics.forEach(function (t) {
    var b = el("button", { class: "chip", type: "button", "aria-pressed": String(t === topic), text: t });
    b.addEventListener("click", function () {
      topic = t;
      Array.prototype.forEach.call($("chips").children, function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      renderPubs();
    });
    $("chips").appendChild(b);
  });
  $("q").addEventListener("input", function (e) { query = e.target.value.trim().toLowerCase(); renderPubs(); });

  function renderPubs() {
    var list = S.publications.slice().sort(function (a, b) { return b.year - a.year; }).filter(function (p) {
      var hay = (p.title + " " + p.authors + " " + p.venue + " " + p.topic).toLowerCase();
      return (topic === "All" || p.topic === topic) && (!query || hay.indexOf(query) !== -1);
    });
    $("pubList").replaceChildren.apply($("pubList"), list.map(function (p) {
      var row = el("div", { class: "row" }, [el("span", { class: "pill", text: p.topic })]);
      if (p.doi) row.appendChild(el("a", { href: "https://doi.org/" + p.doi, target: "_blank", rel: "noopener", text: "doi:" + p.doi }));
      return el("li", {}, [
        el("span", { class: "yr", text: String(p.year) }),
        el("div", {}, [el("h3", { text: p.title }), el("p", { text: p.authors }), el("p", { text: p.venue }), row]),
      ]);
    }));
    $("pubEmpty").hidden = list.length > 0;
    $("pubCount").textContent = list.length === S.publications.length ? list.length + " articles" : list.length + " of " + S.publications.length + " articles";
  }
  renderPubs();

  // ---------------------------------------------------------------- reason-code demo
  // Illustrative logistic model. Contribution of a factor = coefficient x (applicant value - reference value),
  // in log-odds. Factors that raise risk above the reference profile are ranked as reasons.
  var THRESHOLD = 0.35, INTERCEPT = -2.94;
  var F = [
    { key: "util", label: "Credit utilization", min: 0, max: 100, step: 1, ref: 23, start: 78, coef: 0.024, fmt: function (v) { return v + "%"; }, reason: "Proportion of revolving balances to credit limits is too high" },
    { key: "dti", label: "Debt-to-income", min: 0, max: 80, step: 1, ref: 22, start: 46, coef: 0.045, fmt: function (v) { return v + "%"; }, reason: "Income insufficient for amount of existing debt obligations" },
    { key: "inq", label: "Recent credit inquiries", min: 0, max: 10, step: 1, ref: 1, start: 4, coef: 0.22, fmt: function (v) { return String(v); }, reason: "Too many recent inquiries for new credit" },
    { key: "hist", label: "Credit history", min: 0, max: 30, step: 1, ref: 14, start: 3, coef: -0.06, fmt: function (v) { return v + " yr"; }, reason: "Length of credit history is too short" },
    { key: "late", label: "Late payments, last 2 years", min: 0, max: 6, step: 1, ref: 0, start: 1, coef: 0.55, fmt: function (v) { return String(v); }, reason: "Delinquent past or present credit obligations" },
  ];
  var form = $("controls"), inputs = {};
  F.forEach(function (f) {
    var out = el("output", { for: "in-" + f.key });
    var input = el("input", { type: "range", id: "in-" + f.key, min: f.min, max: f.max, step: f.step, value: f.start });
    input.addEventListener("input", update);
    inputs[f.key] = { input: input, out: out };
    form.appendChild(el("div", { class: "ctl" }, [el("label", { for: "in-" + f.key }, [el("span", { text: f.label }), out]), input]));
  });
  var reset = el("button", { class: "reset", type: "button", text: "Set to the reference profile" });
  reset.addEventListener("click", function () { F.forEach(function (f) { inputs[f.key].input.value = f.ref; }); update(); });
  form.appendChild(reset);
  $("thrMark").style.left = THRESHOLD * 100 + "%";

  function update() {
    var z = INTERCEPT, rows = [];
    F.forEach(function (f) {
      var v = Number(inputs[f.key].input.value);
      inputs[f.key].out.textContent = f.fmt(v);
      var c = f.coef * (v - f.ref);
      z += c;
      rows.push({ f: f, v: v, c: c });
    });
    var p = 1 / (1 + Math.exp(-z));
    var declined = p >= THRESHOLD;
    $("pd").textContent = (p * 100).toFixed(1) + "%";
    $("pdBar").style.width = Math.max(1, p * 100) + "%";
    $("pdBar").style.background = declined ? "var(--bad)" : "var(--good)";
    $("decision").textContent = declined ? "Declined: above the " + THRESHOLD * 100 + "% threshold" : "Approved: below the " + THRESHOLD * 100 + "% threshold";
    $("decision").className = "decision " + (declined ? "bad" : "good");

    var adverse = rows.filter(function (r) { return r.c > 0; }).sort(function (a, b) { return b.c - a.c; });
    var total = adverse.reduce(function (s, r) { return s + r.c; }, 0);
    var top = adverse.filter(function (r) { return r.c / total >= 0.05; }).slice(0, 4);
    $("reasons").replaceChildren.apply($("reasons"), top.length ? top.map(function (r) {
      return el("li", {}, [r.f.reason, el("small", { text: r.f.label + ": " + r.f.fmt(r.v) + " vs. reference " + r.f.fmt(r.f.ref) + " · " + Math.round(r.c / total * 100) + "% of adverse factors" })]);
    }) : [el("li", { class: "none", text: "No factor raises this applicant's risk above the reference profile." })]);

    var width = Math.max.apply(null, rows.map(function (r) { return Math.abs(r.c); }).concat([0.5]));
    $("factors").replaceChildren.apply($("factors"), rows.slice().sort(function (a, b) { return b.c - a.c; }).map(function (r) {
      var pct = Math.min(Math.abs(r.c) / width, 1) * 50;
      var bar = el("i");
      bar.style.width = pct + "%";
      bar.style.left = (r.c >= 0 ? 50 : 50 - pct) + "%";
      bar.style.background = r.c >= 0 ? "var(--bad)" : "var(--good)";
      return el("div", { class: "frow" }, [
        el("span", { text: r.f.label, title: r.f.label }), el("div", { class: "ftrack" }, [el("u"), bar]),
        el("b", { text: (r.c >= 0 ? "+" : "−") + Math.abs(r.c).toFixed(2) }),
      ]);
    }));
  }
  update();

  // ---------------------------------------------------------------- theme, reveal, active nav
  $("theme").addEventListener("click", function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (r) { io.observe(r); });

    var links = document.querySelectorAll(".top nav a");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  } else {
    reveals.forEach(function (r) { r.classList.add("in"); });
  }
})();
