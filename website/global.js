// Progressive enhancements for the six static landing pages.
(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => Array.from(root.querySelectorAll(s));
  const dialog = $("dialog"),
    body = $(".boxBody"),
    closeButton = $('[data-act="close"]');
  const menu = $('[data-act="menu"]'),
    nav = $("#links");
  const film = $("#focus"),
    toggle = $('[data-act="toggle"]');
  const chapters = [0, 1.56, 3.16, 4.56, 6.26, 7.66];
  const colors = ["#ff5283", "#23bddf", "#2492ff", "#36cb7f", "#ff3954", "#ff8c28"];
  const dots = all(".dots button"),
    slides = all(".rail button");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let playRequested = !reduced && !(navigator.connection && navigator.connection.saveData);
  let inView = false,
    chapter = -1,
    current = 0,
    lastFocus = null,
    active = "",
    stack = [];
  let formChoice = {},
    timer;
  const panels = new Map(all("template[data-title]").map((node) => [node.id.slice(6), node]));
  const actions = [
    "chooser",
    "devices",
    "release",
    "tv-standard",
    "tv-guard",
    "tv-lite",
    "assistant-android",
    "assistant-ios",
    "mirrors",
    "checks",
    "license",
    "feedback",
  ];
  const detailNames = ["physical", "mobile", "ai", "defaultHome", "restore", "videoHelp", "trust", "langs"];
  function setNav(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
  }
  function refresh() {
    const on = !film.paused;
    $("use", toggle).setAttribute("href", on ? "#icon-pause" : "#icon-play");
    toggle.title = on ? toggle.dataset.pause : toggle.dataset.play;
    toggle.setAttribute("aria-label", toggle.title);
  }
  function playback() {
    if (playRequested && inView && !document.hidden && !dialog.open) {
      const request = film.play();
      if (request) request.catch(refresh);
    } else film.pause();
  }
  function highlight(n) {
    if (chapter === n) return;
    chapter = n;
    $(".cinema").style.setProperty("--tint", colors[n]);
    dots.forEach((el, i) => {
      el.classList.toggle("on", n === i);
      el.setAttribute("aria-pressed", String(n === i));
    });
  }
  function seek(i) {
    const start = () => {
      film.currentTime = i === 0 ? 0.5 : chapters[i] + 0.24;
      highlight(i);
    };
    if (film.readyState >= 1) start();
    else {
      film.addEventListener("loadedmetadata", start, { once: true });
      film.preload = "auto";
    }
  }
  film.addEventListener("timeupdate", () =>
    highlight(Math.max(0, chapters.filter((t) => t <= film.currentTime).length - 1)),
  );
  film.addEventListener("play", refresh);
  film.addEventListener("pause", refresh);
  document.addEventListener("visibilitychange", playback);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      playback();
    }).observe(film);
  } else {
    inView = true;
    playback();
  }
  highlight(0);
  function scene(n) {
    current = (n + slides.length) % slides.length;
    const btn = slides[current],
      img = $("img", btn),
      stage = $(".imageBtn img");
    stage.src = img.src;
    stage.alt = img.alt;
    $(".strip h3").textContent = img.alt;
    $(".strip span").textContent = String(current + 1).padStart(2, "0") + " / " + slides.length;
    slides.forEach((b, i) => {
      b.classList.toggle("selected", i === current);
      b.setAttribute("aria-pressed", String(i === current));
    });
    const rail = $(".rail");
    if (
      btn.offsetLeft < rail.scrollLeft ||
      btn.offsetLeft + btn.clientWidth > rail.scrollLeft + rail.clientWidth
    )
      rail.scrollLeft = btn.offsetLeft - (rail.clientWidth - btn.clientWidth) / 2;
    if (active === "scene") {
      $("#boxlabel").textContent = img.alt;
      const large = $("img", body);
      large.src = stage.src;
      large.alt = stage.alt;
    }
  }
  function chooser() {
    const form = $("#finder");
    for (const [key, val] of Object.entries(formChoice)) form.elements.namedItem(key).value = val;
    function update() {
      formChoice = Object.fromEntries(new FormData(form));
      const { kind, os, use, same } = formChoice,
        existing = kind === "existing";
      $('[data-group="os"]').hidden = existing;
      $('[data-group="use"]').hidden = existing || os !== "5";
      $('[data-group="same"]').hidden = !existing;
      let pick;
      if (existing) pick = same === "?" ? "where" : same;
      else if (os === "old") pick = "unsup";
      else if (os === "?") pick = "verify";
      else if (os === "4" || use === "low") pick = "2";
      else pick = use === "limited" ? "1" : "0";
      all("[data-pick]").forEach((el) => (el.hidden = el.dataset.pick !== pick));
      all("#finder .new").forEach((el) => (el.hidden = existing));
      all("#finder .up").forEach((el) => (el.hidden = !existing));
    }
    form.addEventListener("change", update);
    update();
  }
  function here() {
    const vis = all("main section[id],main details[id],#quark-download").filter(
      (el) => el.getBoundingClientRect().top <= 135,
    );
    if (!vis.length) return "top";
    const id = vis[vis.length - 1].id;
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 25 ? "vision" : id;
  }
  function languageAnchors(root) {
    const id = here();
    all("a[data-lang]", root).forEach((el) => {
      el.hash = id === "quark-download" && !el.lang.startsWith("zh") ? "mirrors" : id;
    });
  }
  function show(id, anchor, back = false) {
    if (!panels.has(id) && id !== "movie" && id !== "scene") return;
    if (!dialog.open) {
      lastFocus = document.activeElement;
      document.body.classList.add("locked");
      film.pause();
      stack = [];
    }
    if (!back && id !== active) stack.push(id);
    active = id;
    const title = $("#boxlabel");
    body.replaceChildren();
    dialog.classList.toggle("media", id === "movie" || id === "scene");
    $('[data-act="back"]').hidden = stack.length <= 1;
    if (id === "movie") {
      title.textContent = anchor.dataset.label;
      const v = document.createElement("video");
      v.controls = true;
      v.playsInline = true;
      v.src = anchor.href;
      v.autoplay = true;
      if (anchor.dataset.film === "vision") v.poster = "/images/6.0/preview.jpg";
      body.append(v);
    } else if (id === "scene") {
      const c = $(".stage").cloneNode(true);
      c.className = "wide";
      const img = $("img", c);
      img.loading = "eager";
      img.removeAttribute("height");
      img.removeAttribute("width");
      $(".imageBtn", c).replaceWith(img);
      title.textContent = img.alt;
      body.append(c);
    } else {
      const template = panels.get(id);
      title.textContent = template.dataset.title;
      body.append(template.content.cloneNode(true));
      if (id === "chooser") chooser();
      if (id === "languages") languageAnchors(body);
    }
    if (!dialog.open) {
      if (dialog.showModal) dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    dialog.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
  }
  function close() {
    if (!dialog.open) return;
    if (dialog.close) dialog.close();
    else dialog.removeAttribute("open");
    body.replaceChildren();
    document.body.classList.remove("locked");
    stack = [];
    active = "";
    if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
    if (actions.includes(location.hash.slice(1)) || location.hash === "#watch-preview")
      history.replaceState(null, "", location.pathname + location.search + "#" + here());
    playback();
  }
  async function copy(id) {
    const el = document.getElementById(id);
    const value = el.value || el.textContent,
      toast = $("#toast");
    try {
      await navigator.clipboard.writeText(value);
      clearTimeout(timer);
      toast.textContent = toast.dataset.text;
      (dialog.open ? dialog : document.body).append(toast);
      toast.classList.add("on");
      timer = setTimeout(() => toast.classList.remove("on"), 1800);
    } catch {
      window.prompt(toast.dataset.fallback, value);
    }
  }
  function goHash() {
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    if (dialog.open) close();
    if (id === "watch-preview") {
      $("#vision").scrollIntoView({ behavior: "instant" });
      show("movie", $("#vision [data-film]"));
    } else if (actions.includes(id)) show(id);
    else if (id === "quark-download" && !$("#quark-download")) show("mirrors");
    else if (id === "tv-download") ($("#quark-download") || $("#download")).scrollIntoView();
    else if (id === "install-ai" || (detailNames.includes(id.slice(2)) && id.startsWith("q-"))) {
      const target = document.getElementById(id === "install-ai" ? "q-ai" : id);
      target.open = true;
      target.scrollIntoView({ behavior: "instant" });
    }
  }
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-film]"),
      el = e.target.closest("[data-act]");
    if (el !== menu) setNav(false);
    if (e.target === dialog) {
      close();
      return;
    }
    if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey && typeof dialog.showModal === "function") {
      e.preventDefault();
      show("movie", link);
      return;
    }
    if (!el) return;
    const [key, arg] = el.dataset.act.split(":");
    switch (key) {
      case "menu":
        setNav(!nav.classList.contains("open"));
        break;
      case "toggle":
        playRequested = film.paused;
        playback();
        break;
      case "seek":
        seek(Number(arg));
        break;
      case "slide":
        scene(Number(arg));
        break;
      case "prev":
        scene(current - 1);
        break;
      case "next":
        scene(current + 1);
        break;
      case "copy":
        copy(arg);
        break;
      case "close":
        close();
        break;
      case "back":
        stack.pop();
        show(stack[stack.length - 1], null, true);
        break;
      default:
        show(key);
    }
  });
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setNav(false);
      menu.focus();
    }
    if (
      (active === "scene" || (!dialog.open && document.activeElement.closest("#show"))) &&
      ["ArrowRight", "ArrowLeft"].includes(e.key)
    ) {
      e.preventDefault();
      scene(current + (e.key === "ArrowLeft" ? -1 : 1));
    }
  });
  $(".footLang").addEventListener("toggle", () => languageAnchors($(".footLang")));
  window.addEventListener("hashchange", goHash);
  goHash();
})();
