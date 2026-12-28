(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var tags = function (list) {
    return '<ul class="tags">' + (list || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  };
  var repo = function (link, label) {
    return link
      ? '<a class="repo-link" href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(label || "View on GitHub") + "</a>"
      : '<span class="repo-none">Code available on request</span>';
  };

  /* ---------- Header: mobile menu, border on scroll, current section ---------- */
  var header = $(".site-header");
  var nav = $("#nav");
  var toggle = $(".menu-toggle");

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("a", nav).forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    });
  });

  var progress = $(".dock-progress");
  var onScroll = function () {
    header.classList.toggle("scrolled", window.scrollY > 8);
    var heroEl = document.getElementById("home");
    header.classList.toggle("on-hero", !!heroEl && window.scrollY < heroEl.offsetHeight - 40);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max) : 0);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var pill = $(".dock-pill"), current = $(".dock-current");
  var movePill = function () {
    var on = $("a[aria-current]", nav);
    current.textContent = on ? on.textContent : "";
    if (!on || window.matchMedia("(max-width: 1180px)").matches) { pill.style.opacity = 0; return; }
    pill.style.width = on.offsetWidth + "px";
    pill.style.transform = "translateX(" + on.offsetLeft + "px)";
    pill.style.opacity = 1;
  };
  window.addEventListener("resize", movePill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
  if ("IntersectionObserver" in window) {
    var links = $$("a", nav);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) {
          if (l.getAttribute("href") === "#" + e.target.id) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        });
        movePill();
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Light / dark theme ---------- */
  var themeBtn = $(".theme-toggle");
  var root = document.documentElement;
  var syncThemeBtn = function () {
    var dark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  themeBtn.addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") !== "dark";
    if (dark) root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
    syncThemeBtn();
  });
  syncThemeBtn();

  /* ---------- Featured projects ---------- */
  var projects = window.PROJECTS || [];
  /* ---------- All projects: filter + search ---------- */
  var all = projects; // the list shows every project, featured ones included
  var listEl = $("#project-list");
  var pFilters = $("#project-filters");
  var searchEl = $("#project-search");
  var pState = { cat: "all", q: "" };

  var cats = (window.CATEGORIES || []).filter(function (c) {
    return c.id === "all" || all.some(function (p) { return p.categories.indexOf(c.id) > -1; });
  });
  pFilters.innerHTML = cats.map(function (c) {
    var n = c.id === "all" ? all.length : all.filter(function (p) { return p.categories.indexOf(c.id) > -1; }).length;
    return '<button type="button" class="filter" data-cat="' + c.id + '" aria-pressed="' + (c.id === "all") + '">' +
      esc(c.label) + '<span class="count">' + n + "</span></button>";
  }).join("");

  var GH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>';
  var EXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
  var CAT_LABEL = { ai: "AI & ML", data: "Data", web: "Web & Software", systems: "Networks" };
  var SV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
  var CAT_ICON = {
    ai: SV + '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
    data: SV + '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    web: SV + '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/></svg>',
    systems: SV + '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5l-5.5 5.5M12 11.5l5.5 5.5"/></svg>'
  };
  var projCard = function (p, k) {
    var icons = (p.link ? '<a class="icon-link" href="' + esc(p.link) + '" target="_blank" rel="noopener" aria-label="View ' + esc(p.name) + ' on GitHub" title="GitHub">' + GH + "</a>" : "");
    var cat = p.categories[0];
    var titleHtml = p.demo
      ? '<a class="proj-title-link" href="' + esc(p.demo) + '" target="_blank" rel="noopener">' + esc(p.name) + "</a>"
      : esc(p.name);
    return '<article class="proj cat-' + cat + (p.demo ? " is-live" : "") + (p.wide ? " proj-wide" : "") + '">' +
      '<div class="proj-top"><span class="proj-badge" aria-hidden="true">' + (CAT_ICON[cat] || "") + '</span><span class="proj-cat">' + esc(CAT_LABEL[cat] || "") + "</span>" +
        '<span class="proj-meta">' + esc(p.meta) + "</span></div>" +
      "<h3>" + titleHtml + "</h3>" +
      "<p>" + esc(p.short) + "</p>" +
      (p.highlight ? '<p class="proj-highlight">' + esc(p.highlight) + "</p>" : "") +
      (p.parts ? '<ul class="proj-parts">' + p.parts.map(function (x) {
        return '<li class="proj-part"><h4>' + esc(x.name) + '</h4><span class="proj-part-meta">' + esc(x.meta || "") + "</span>" +
          "<p>" + esc(x.text) + "</p>" +
          (x.highlight ? '<p class="proj-highlight">' + esc(x.highlight) + "</p>" : "") +
          '<div class="proj-part-foot"><p class="proj-part-links">' +
            ((x.links || []).length ? x.links.map(function (l) {
              return '<a href="' + esc(l.href) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
            }).join("") : (x.github ? "" : '<span class="repo-none">Private repo</span>')) + "</p>" +
            (x.github ? '<a class="icon-link" href="' + esc(x.github) + '" target="_blank" rel="noopener" aria-label="View ' + esc(x.name) + ' on GitHub" title="GitHub">' + GH + "</a>" : "") +
          "</div>" +
          "</li>";
      }).join("") + "</ul>" : "") +
      '<div class="proj-foot"><ul class="tags">' + (p.tech || []).slice(0, p.tagCount || 2).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        '<div class="proj-icons">' + icons + "</div></div>" +
      (p.demo || p.photos || p.video ? '<div class="proj-actions">' +
        (p.demo ? '<a class="proj-live" href="' + esc(p.demo) + '" target="_blank" rel="noopener">' + esc(p.demoLabel || "Visit the live site") + '</a>' : "") +
        (p.video ? '<a class="proj-photos" href="' + esc(p.video) + '" target="_blank" rel="noopener">Watch the video</a>' : "") +
        (p.photos ? '<button type="button" class="proj-photos" data-gallery="' + (p._gallery || (p._gallery = registerGallery(p.photos))) + '">' + esc(p.photosLabel || "View photos") + "</button>" : "") +
      "</div>" : "") +
    "</article>";
  };
  var renderProjects = function () {
    var q = pState.q.toLowerCase();
    var list = all.filter(function (p) {
      var inCat = pState.cat === "all" || p.categories.indexOf(pState.cat) > -1;
      var text = [p.name, p.title, p.meta, p.short, p.summary, (p.tech || []).join(" "), (p.parts || []).map(function (x) { return x.name + " " + x.text; }).join(" ")].join(" ").toLowerCase();
      return inCat && (!q || text.indexOf(q) > -1);
    });
    listEl.innerHTML = list.length ? list.map(projCard).join("")
      : '<p class="empty">No projects match "' + esc(pState.q) + '". Try another word or choose All.</p>';
  };
  pFilters.addEventListener("click", function (e) {
    var b = e.target.closest(".filter"); if (!b) return;
    pState.cat = b.dataset.cat;
    $$(".filter", pFilters).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    renderProjects();
  });
  searchEl.addEventListener("input", function () { pState.q = searchEl.value.trim(); renderProjects(); });

  /* ---------- Coursework timeline ---------- */
  var sems = window.SEMESTERS || [], SHOWN = 2;
  $("#semesters").innerHTML = sems.map(function (s, k) {
    return '<li class="semester' + (s.now ? " now" : "") + (k < sems.length - SHOWN ? " older" : "") + '">' +
      '<p class="semester-term">' + esc(s.term) + (s.now ? "<em>Now</em>" : "") + "</p>" +
      '<p class="semester-courses">' + s.courses.map(esc).join(", ") + "</p>" +
    "</li>";
  }).join("");
  (function () {
    var list = $("#semesters"), btn = $("#semesters-toggle");
    if (!btn) return;
    if (sems.length <= SHOWN) { btn.hidden = true; list.classList.remove("collapsed"); return; }
    var set = function (open) {
      list.classList.toggle("collapsed", !open);
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Show fewer semesters" : "Show all " + sems.length + " semesters";
    };
    btn.addEventListener("click", function () { set(list.classList.contains("collapsed")); });
    set(false);
  })();

  /* ---------- Image viewer (shared by certificates and volunteering) ---------- */
  var box = $("#lightbox");
  var galleries = {};
  var view = { list: [], i: 0 };
  var gid = 0;
  var registerGallery = function (list) { var id = "g" + (gid++); galleries[id] = list; return id; };
  var showView = function () {
    var it = view.list[view.i];
    $("img", box).src = it.src;
    $("img", box).alt = it.caption;
    $(".lightbox-caption", box).textContent = it.caption + (view.list.length > 1 ? "  (" + (view.i + 1) + " of " + view.list.length + ")" : "");
    $$(".lightbox-nav", box).forEach(function (b) { b.hidden = view.list.length < 2; });
  };
  var openGallery = function (id, start) {
    var list = galleries[id]; if (!list) return;
    if (typeof box.showModal !== "function") { window.open(list[0].src, "_blank"); return; }
    view.list = list; view.i = start || 0; showView(); box.showModal();
  };
  $$(".lightbox-nav", box).forEach(function (b) {
    b.addEventListener("click", function () {
      view.i = (view.i + Number(b.dataset.step) + view.list.length) % view.list.length; showView();
    });
  });
  box.addEventListener("keydown", function (e) {
    if (view.list.length < 2) return;
    if (e.key === "ArrowRight") { view.i = (view.i + 1) % view.list.length; showView(); }
    if (e.key === "ArrowLeft") { view.i = (view.i - 1 + view.list.length) % view.list.length; showView(); }
  });
  $(".lightbox-close", box).addEventListener("click", function () { box.close(); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-gallery]"); if (!t) return;
    openGallery(t.dataset.gallery, Number(t.dataset.index || 0));
  });
  renderProjects(); // after the viewer exists, so project photos can use it

  /* ---------- Experience ---------- */
  $("#experience-list").innerHTML = (window.EXPERIENCE || []).map(function (x) {
    return '<li class="exp">' +
      '<p class="exp-date">' + esc(x.date) + "</p>" +
      '<div class="exp-body"><div class="exp-head">' +
        (x.logo ? '<span class="exp-logo"><img src="' + esc(x.logo) + '" alt="' + esc(x.logoAlt || x.org) + ' logo" width="56" height="56" loading="lazy"></span>' : "") +
        '<div><h3>' + esc(x.role) + '</h3><p class="exp-org">' + esc(x.org) + "</p></div></div>" +
        '<p class="exp-text">' + esc(x.text) + "</p>" +
        (x.images && x.images.length ? '<button type="button" class="exp-proof" data-gallery="' + registerGallery(x.images) + '">' + esc(x.imagesLabel || "View photos") + "</button>" : "") +
      "</div>" +
    "</li>";
  }).join("");

  /* ---------- Volunteering ---------- */
  $("#volunteer-grid").innerHTML = (window.VOLUNTEERING || []).map(function (v) {
    var imgs = v.images || [];
    var id = registerGallery(imgs);
    var cover = imgs.length
      ? '<button type="button" class="vol-cover" data-gallery="' + id + '" aria-label="View photos: ' + esc(v.org) + '">' +
          '<img src="' + esc(imgs[0].src) + '" alt="" loading="lazy">' +
          (imgs.length > 1 ? '<span class="vol-count">' + imgs.length + " photos</span>" : "") +
        "</button>"
      : "";
    var meta = [v.date, v.hours].filter(Boolean).map(esc).join(" · ");
    return '<article class="vol">' + cover +
      '<div class="vol-body">' +
        (meta ? '<p class="vol-meta">' + meta + "</p>" : "") +
        "<h4>" + esc(v.org) + "</h4>" +
        '<p class="vol-cause">' + esc(v.cause) + "</p>" +
        "<p>" + esc(v.text) + "</p>" +
      "</div></article>";
  }).join("");

  /* ---------- Papers: compact tiles; hover (or tap +) reveals the summary ---------- */
  var papersBox = $("#papers");
  papersBox.innerHTML = (window.PAPERS || []).map(function (p) {
    var area = p.course.split(" · ")[0];
    return '<article class="tile">' +
      '<span class="tile-fig"><img src="' + esc(p.image) + '" alt="" loading="lazy"></span>' +
      '<div class="tile-face"><p class="tile-meta">' + esc(area) + " · " + esc(p.term) + "</p>" +
        "<h3>" + esc(p.title) + "</h3></div>" +
      '<button class="tile-toggle" type="button" aria-expanded="false">' +
        '<span class="sr-only">Show summary: ' + esc(p.title) + '</span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>' +
      '<div class="tile-back">' +
        (p.stat ? '<p class="tile-stat"><strong>' + esc(p.stat.value) + "</strong> " + esc(p.stat.label) + "</p>" : "") +
        "<p>" + esc(p.finding) + "</p>" +
        (p.authors ? '<p class="tile-authors">' + esc(p.course) + " · " + esc(p.authors) + "</p>" : "") +
        '<a class="tile-pdf" href="' + esc(p.file) + '" target="_blank" rel="noopener">Read the paper (PDF)</a>' +
      "</div></article>";
  }).join("");
  papersBox.addEventListener("click", function (e) {
    var b = e.target.closest(".tile-toggle"); if (!b) return;
    var t = b.closest(".tile"), open = !t.classList.contains("open");
    t.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open));
  });

  /* ---------- Skills: a small neural network ---------- */
  var layers = window.SKILLS || [];
  var net = $("#skill-net");
  var svg = $(".net-edges", net);
  $("#skill-layers").innerHTML = layers.map(function (l, li) {
    return '<div class="layer">' +
      '<p class="layer-name"><span>' + esc(l.layer) + "</span>" + esc(l.group) + "</p>" +
      '<ul class="nodes">' + l.items.map(function (it, ni) {
        return '<li><button type="button" class="node" data-l="' + li + '" data-n="' + ni + '">' + esc(it) + "</button></li>";
      }).join("") + "</ul></div>";
  }).join("");

  var NS = "http://www.w3.org/2000/svg";
  var drawEdges = function () {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    if (window.matchMedia("(max-width: 820px)").matches) return;
    var box0 = net.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + box0.width + " " + box0.height);
    var cols = $$(".layer", net).map(function (layer) {
      return $$(".node", layer).map(function (n) {
        var r = n.getBoundingClientRect();
        return { el: n, l: n.dataset.l, n: n.dataset.n,
          left: r.left - box0.left, right: r.right - box0.left, y: r.top - box0.top + r.height / 2 };
      });
    });
    for (var c = 0; c < cols.length - 1; c++) {
      cols[c].forEach(function (a) {
        cols[c + 1].forEach(function (b) {
          var path = document.createElementNS(NS, "path");
          var mx = (a.right + b.left) / 2;
          path.setAttribute("d", "M" + a.right + "," + a.y + " C" + mx + "," + a.y + " " + mx + "," + b.y + " " + b.left + "," + b.y);
          path.setAttribute("data-a", a.l + "-" + a.n);
          path.setAttribute("data-b", b.l + "-" + b.n);
          svg.appendChild(path);
        });
      });
    }
  };
  var focusNode = function (n) {
    var key = n ? n.dataset.l + "-" + n.dataset.n : null;
    net.classList.toggle("focusing", !!key);
    $$("path", svg).forEach(function (p) {
      p.classList.toggle("on", !!key && (p.getAttribute("data-a") === key || p.getAttribute("data-b") === key));
    });
    $$(".node", net).forEach(function (x) { x.classList.toggle("on", x === n); });
  };
  net.addEventListener("mouseover", function (e) { var n = e.target.closest(".node"); if (n) focusNode(n); });
  net.addEventListener("focusin", function (e) { var n = e.target.closest(".node"); if (n) focusNode(n); });
  net.addEventListener("mouseleave", function () { focusNode(null); });
  net.addEventListener("focusout", function (e) { if (!net.contains(e.relatedTarget)) focusNode(null); });
  var raf;
  window.addEventListener("resize", function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(drawEdges); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawEdges);
  drawEdges();

  /* ---------- Certificates ---------- */
  var certs = window.CERTIFICATES || [];
  var certGrid = $("#cert-grid");
  var certFilters = $("#cert-filters");
  /* One horizontal shelf per group; filters aren't needed. */
  certFilters.hidden = true;
  var groups = (window.CERT_GROUPS || []).filter(function (g) {
    return g.id !== "all" && certs.some(function (c) { return c.group === g.id; });
  });

  var ordered = certs.slice().sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
  ordered.forEach(function (c) {
    var list = c.images || (c.image ? [{ src: c.image, caption: c.title + ", " + c.issuer }] : []);
    c._gallery = list.length ? registerGallery(list) : null;
    c._list = list;
  });
  var certCard = function (c) {
    var thumb;
    if (c._list.length > 1 && c.pair) {
      thumb = '<button type="button" class="cert-thumb pair" data-gallery="' + c._gallery + '" aria-label="View ' + c._list.length + " certificates: " + esc(c.title) + '">' +
        '<img class="p1" src="' + esc(c._list[1].src) + '" alt="" loading="lazy" decoding="async">' +
        '<img class="p0" src="' + esc(c._list[0].src) + '" alt="" loading="lazy" decoding="async"></button>';
    } else if (c._list.length > 1) {
      thumb = '<button type="button" class="cert-thumb stack" data-gallery="' + c._gallery + '" aria-label="View ' + c._list.length + " images: " + esc(c.title) + '">' +
        c._list.slice(0, 4).map(function (im, k) { return '<img class="s' + k + '" src="' + esc(im.src) + '" alt="" loading="lazy">'; }).join("") +
        "</button>";
    } else if (c._list.length) {
      thumb = '<button type="button" class="cert-thumb" data-gallery="' + c._gallery + '" aria-label="View certificate: ' + esc(c.title) + '">' +
        '<img src="' + esc(c._list[0].src) + '" alt="" loading="lazy" decoding="async"></button>';
    } else {
      thumb = '<div class="cert-thumb noimg" aria-hidden="true"><span class="seal">' + esc(c.issuer.charAt(0)) + "</span></div>";
    }
    return '<article class="cert-tile">' + thumb +
      '<div class="cert-tile-body">' +
        "<h3>" + esc(c.title) + "</h3>" +
        '<p class="cert-tile-meta"><span>' + esc(c.issuer) + "</span><span>" + esc(c.date) + "</span></p>" +
        (c.verify ? '<a class="cert-verify" href="' + esc(c.verify) + '" target="_blank" rel="noopener">Verify \u2197</a>' : "") +
      "</div></article>";
  };
  certGrid.innerHTML = groups.map(function (g) {
    var list = ordered.filter(function (c) { return c.group === g.id; });
    return '<div class="shelf">' +
      '<div class="shelf-head"><h3>' + esc(g.label) + '<span class="count">' + list.length + "</span></h3>" +
        '<div class="shelf-nav"><button type="button" class="shelf-btn" data-dir="-1" aria-label="Scroll ' + esc(g.label) + ' left"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>' +
        '<button type="button" class="shelf-btn" data-dir="1" aria-label="Scroll ' + esc(g.label) + ' right"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button></div></div>' +
      '<div class="shelf-track" tabindex="0" aria-label="' + esc(g.label) + '">' + list.map(certCard).join("") + "</div></div>";
  }).join("");
  var syncShelf = function (shelf) {
    var t = $(".shelf-track", shelf), max = t.scrollWidth - t.clientWidth - 2;
    shelf.classList.toggle("fits", max <= 0);
    shelf.classList.toggle("at-start", t.scrollLeft <= 2);
    shelf.classList.toggle("at-end", t.scrollLeft >= max);
  };
  $$(".shelf", certGrid).forEach(function (shelf) {
    $(".shelf-track", shelf).addEventListener("scroll", function () { syncShelf(shelf); }, { passive: true });
    syncShelf(shelf);
  });
  window.addEventListener("resize", function () { $$(".shelf", certGrid).forEach(syncShelf); });
  certGrid.addEventListener("click", function (e) {
    var b = e.target.closest(".shelf-btn"); if (!b) return;
    var t = $(".shelf-track", b.closest(".shelf"));
    t.scrollBy({ left: Number(b.dataset.dir) * t.clientWidth * 0.85, behavior: "smooth" });
  });


  $("#year").textContent = new Date().getFullYear();
})();

/* hero light waves */
(function () {
  var c = document.querySelector(".hero .waves");
  if (!c || !c.getContext) return;
  var x = c.getContext("2d"), W = 0, H = 0, t = 0, dpr = 1, visible = true, raf = 0;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = c.width = c.offsetWidth * dpr; H = c.height = c.offsetHeight * dpr;
    draw();
  }
  function draw() {
    x.clearRect(0, 0, W, H);
    var g = x.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, "rgba(91,140,255,0)"); g.addColorStop(.3, "rgba(143,180,255,.9)");
    g.addColorStop(.65, "rgba(180,140,255,.9)"); g.addColorStop(1, "rgba(95,211,218,0)");
    x.strokeStyle = g; x.lineWidth = 1.3 * dpr;
    var base = H * (W < 700 * dpr ? .9 : .8);
    for (var k = 0; k < 18; k++) {
      x.globalAlpha = .1 + .03 * (k % 5); x.beginPath();
      for (var px = 0; px <= W; px += 6) {
        var u = px / W;
        var y = base + k * 5 * dpr + Math.sin(u * 5.5 + t * .6 + k * .2) * (50 + k * 2.5) * dpr * Math.sin(u * Math.PI)
              + Math.sin(u * 12 - t * .9 + k * .4) * 7 * dpr;
        if (px) x.lineTo(px, y); else x.moveTo(px, y);
      }
      x.stroke();
    }
    x.globalAlpha = 1;
  }
  function loop() { t += .016; draw(); raf = visible ? requestAnimationFrame(loop) : 0; }
  window.addEventListener("resize", size);
  size();
  if (still) return;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    }).observe(c);
  }
  raf = requestAnimationFrame(loop);
})();

/* back to top button */
(function () {
  var b = document.querySelector(".to-top");
  if (!b) return;
  function f() { b.classList.toggle("show", window.scrollY > 700); }
  window.addEventListener("scroll", f, { passive: true }); f();
})();

