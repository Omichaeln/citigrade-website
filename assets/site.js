// Citigrade Investments: page behaviour.
// Gallery, filters with the work-mix chart, counters, scroll reveals, header state and photo viewer.
(function () {
  "use strict";

  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var work = window.CITYGRADE_WORK || [];
  var sizes = window.MEDIA_SIZES || {};

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    if (text) node.textContent = text;
    return node;
  }

  // Hero entrance, once the first frame has painted.
  requestAnimationFrame(function () { requestAnimationFrame(function () { doc.classList.add("is-loaded"); }); });

  // Header: clear over the hero, solid once the page moves past it.
  var top = $("#top");
  var hero = $(".hero");
  function headerState() {
    if (!top) return;
    var limit = hero ? hero.offsetHeight - 90 : 40;
    top.classList.toggle("is-solid", window.scrollY > limit);
  }
  headerState();
  window.addEventListener("scroll", headerState, { passive: true });
  window.addEventListener("resize", headerState);

  // Mobile menu.
  var menuBtn = $(".menu-btn");
  var nav = $("#nav");
  function setMenu(open) {
    top.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () { setMenu(!top.classList.contains("is-open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && top.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); }
    });
  }

  // Figures that come from the page's own data rather than typed numbers.
  var year = new Date().getFullYear();
  $$("[data-year]").forEach(function (n) { n.textContent = year; });
  $$("[data-years-since]").forEach(function (n) {
    var v = year - Number(n.getAttribute("data-years-since"));
    n.setAttribute("data-count", v);
    n.textContent = v;
  });
  $$("[data-work-count]").forEach(function (n) {
    if (work.length) { n.setAttribute("data-count", work.length); n.textContent = work.length; }
  });

  // Counters ease up to their value when they come into view.
  function countUp(node) {
    var target = Number(node.getAttribute("data-count"));
    var plain = node.hasAttribute("data-plain");
    var from = plain ? Math.max(0, target - 40) : 0;
    var dur = 1600;
    var start = null;
    function fmt(v) { return plain ? String(v) : v.toLocaleString("en-GB"); }
    function frame(t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      node.textContent = fmt(Math.round(from + (target - from) * e));
      if (p < 1) requestAnimationFrame(frame);
    }
    node.textContent = fmt(from);
    requestAnimationFrame(frame);
  }

  // Scroll reveals. Each element reveals once; counters inside start as it does.
  if ("IntersectionObserver" in window && !reduce) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        $$("[data-count]", entry.target).forEach(countUp);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    $$("[data-reveal]").forEach(function (n) { observer.observe(n); });
  } else {
    $$("[data-reveal]").forEach(function (n) { n.classList.add("is-in"); });
  }

  // Gallery.
  var gallery = $("#gallery");
  var moreBtn = $("#more");
  var viewer = $("#viewer");
  var viewerMedia = $("#viewer-media");
  var viewerCaption = $("#viewer-caption");
  var viewerCount = $("#viewer-count");
  var PAGE = 12;
  var visible = [];
  var shown = 0;
  var current = 0;

  // Each size slot holds the photo at that width, or at the photo's own width when it is narrower.
  function srcset(id) {
    var w = (sizes[id] || [960])[0];
    var parts = ["media/" + id + "-480.webp " + Math.min(480, w) + "w"];
    if (w > 480) parts.push("media/" + id + "-960.webp " + Math.min(960, w) + "w");
    if (w > 960) parts.push("media/" + id + "-1440.webp " + Math.min(1440, w) + "w");
    return parts.join(", ");
  }

  function picture(item, sizesAttr, lazy) {
    var dims = sizes[item.id] || [960, 720];
    var pic = el("picture", {});
    pic.appendChild(el("source", { type: "image/webp", srcset: srcset(item.id), sizes: sizesAttr }));
    var img = el("img", {
      src: "media/" + item.id + "-960.jpg",
      width: dims[0],
      height: dims[1],
      alt: item.alt || item.title,
      decoding: "async"
    });
    if (lazy) img.setAttribute("loading", "lazy");
    pic.appendChild(img);
    return pic;
  }

  function tile(item, i) {
    var fig = el("figure", { class: "tile is-new" });
    var btn = el("button", { type: "button", "aria-label": "Open larger: " + item.title });
    btn.appendChild(picture(item, "(min-width: 960px) 31vw, (min-width: 520px) 46vw, 92vw", true));
    if (item.type === "video") btn.appendChild(el("span", { class: "tile__play" }, "Video"));
    btn.addEventListener("click", function () { openViewer(i); });
    fig.appendChild(btn);
    var cap = el("figcaption", {});
    cap.appendChild(el("span", { class: "tile__title" }, item.title));
    if (item.place) cap.appendChild(el("span", { class: "tile__place" }, item.place));
    fig.appendChild(cap);
    return fig;
  }

  function showMore() {
    var end = Math.min(shown + PAGE, visible.length);
    var frag = document.createDocumentFragment();
    for (var i = shown; i < end; i++) frag.appendChild(tile(visible[i], i));
    gallery.appendChild(frag);
    shown = end;
    var left = visible.length - shown;
    if (moreBtn) {
      moreBtn.hidden = left <= 0;
      moreBtn.textContent = "Show more work (" + left + " more)";
    }
  }

  function inFilter(filter) {
    return function (item) { return filter === "all" || (item.categories || []).indexOf(filter) !== -1; };
  }

  function render(filter) {
    gallery.textContent = "";
    shown = 0;
    visible = work.filter(inFilter(filter));
    showMore();
  }

  if (moreBtn) moreBtn.addEventListener("click", showMore);

  // Work mix: each filter row is also a bar showing how many photos carry that type.
  var rows = $$(".mix__row");
  rows.forEach(function (row) {
    var n = work.filter(inFilter(row.getAttribute("data-filter"))).length;
    $(".mix__count", row).textContent = n;
    $(".mix__bar", row).style.setProperty("--share", work.length ? n / work.length : 0);
    row.setAttribute("aria-label", $(".mix__name", row).textContent + ", " + n + " photos");
    row.addEventListener("click", function () {
      rows.forEach(function (o) { o.setAttribute("aria-pressed", String(o === row)); });
      render(row.getAttribute("data-filter"));
    });
  });

  // Viewer.
  function show(i) {
    current = (i + visible.length) % visible.length;
    var item = visible[current];
    viewerMedia.textContent = "";
    if (item.type === "video") {
      viewerMedia.appendChild(el("video", {
        src: item.video,
        controls: "",
        playsinline: "",
        preload: "metadata",
        poster: "media/" + item.id + "-960.jpg"
      }));
    } else {
      viewerMedia.appendChild(picture(item, "100vw", false));
    }
    viewerCaption.textContent = item.place ? item.title + ", " + item.place : item.title;
    viewerCount.textContent = (current + 1) + " of " + visible.length;
  }

  function openViewer(i) {
    show(i);
    if (typeof viewer.showModal === "function") viewer.showModal();
    else viewer.setAttribute("open", "");
  }

  function closeViewer() {
    viewerMedia.textContent = "";
    if (viewer.open && typeof viewer.close === "function") viewer.close();
    else viewer.removeAttribute("open");
  }

  if (viewer) {
    viewer.addEventListener("click", function (e) {
      var step = e.target.getAttribute("data-step");
      if (step) show(current + Number(step));
      else if (e.target.hasAttribute("data-close") || e.target === viewer || e.target.classList.contains("viewer__frame")) closeViewer();
    });
    viewer.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") show(current + 1);
      if (e.key === "ArrowLeft") show(current - 1);
    });
    viewer.addEventListener("close", function () { viewerMedia.textContent = ""; });
  }

  if (gallery) render("all");
})();
