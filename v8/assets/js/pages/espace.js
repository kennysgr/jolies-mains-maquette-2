/* JOLIES MAINS — Espace élève (DÉMONSTRATION)
   Connexion fictive, bibliothèque, liseuse et lecteur de cours.
   Tout est conservé uniquement dans le navigateur. */
(function () {
  "use strict";
  var JM = window.JM;
  var D = JM.espaceDemo;
  var params = new URLSearchParams(location.search);
  var login = document.getElementById("login");
  var space = document.getElementById("space");

  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  function rawUser() { try { return localStorage.getItem("jm-demo-user"); } catch (e) { return null; } }

  /* ---------- Connexion ---------- */
  function enter(name) {
    try { localStorage.setItem("jm-demo-user", name || ""); } catch (e) { /* ignore */ }
    login.hidden = true;
    space.hidden = false;
    document.getElementById("space-name").textContent = name ? name : "et bienvenue";
    var vue = params.get("vue");
    selectTab(vue === "cours" ? "cours" : vue === "lecture" ? "lecture" : "bibliotheque", false);
    window.scrollTo(0, 0);
    document.getElementById("space-title").setAttribute("tabindex", "-1");
    document.getElementById("space-title").focus({ preventScroll: true });
  }
  document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!JM.validate(this)) return;
    var mail = this.email.value.trim();
    var name = mail.split("@")[0].split(/[._-]/)[0];
    enter(name.charAt(0).toUpperCase() + name.slice(1));
  });
  document.getElementById("demo-login").addEventListener("click", function () { enter(""); });
  document.getElementById("logout").addEventListener("click", function () {
    try { localStorage.removeItem("jm-demo-user"); } catch (e) { /* ignore */ }
    var v = document.getElementById("player-video"); v.pause();
    space.hidden = true;
    login.hidden = false;
    window.scrollTo(0, 0);
    document.getElementById("l-email").focus();
    JM.toast("Vous êtes déconnectée de l'espace de démonstration");
  });

  /* ---------- Onglets ---------- */
  var tabs = ["bibliotheque", "lecture", "cours"];
  function selectTab(id, focus) {
    tabs.forEach(function (t) {
      var tab = document.getElementById("tab-" + t), panel = document.getElementById("panel-" + t);
      var on = t === id;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      panel.hidden = !on;
      panel.classList.toggle("is-active", on);
    });
    if (id !== "cours") document.getElementById("player-video").pause();
    if (focus) document.getElementById("tab-" + id).focus();
  }
  tabs.forEach(function (t, i) {
    var tab = document.getElementById("tab-" + t);
    tab.addEventListener("click", function () { selectTab(t); });
    tab.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        selectTab(tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length], true);
      }
    });
  });

  /* ---------- Bibliothèque ---------- */
  var lib = get("jm-demo-library", []).filter(function (id) { return JM.produitById(id); });
  var shown = lib.length ? lib : ["fondamentaux-gel", "atelier-rentabilite"];
  function progressOf(p) {
    if (p.type === "Formation en ligne") return Math.round(doneCount() / lessons.length * 100);
    if (p.id === "fondamentaux-gel") return Math.round((get("jm-demo-page", 0) + 1) / D.ebook.pages.length * 100);
    return 0;
  }
  function renderLibrary() {
    document.getElementById("library").innerHTML = shown.map(function (id) {
      var p = JM.produitById(id);
      var target = p.type === "Formation en ligne" ? "cours" : "lecture";
      var pct = progressOf(p);
      return '<article class="lib-card">' + JM.cover(p) +
        '<div><p class="product__type">' + JM.esc(p.type) + (lib.length ? "" : " · exemple") + '</p>' +
        '<h2 class="lib-card__title">' + JM.esc(p.titre) + '</h2>' +
        '<div class="progress" role="progressbar" aria-label="Progression" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
        '<button class="link-arrow" type="button" data-go="' + target + '">' + (target === "cours" ? "Reprendre le cours" : "Ouvrir la liseuse") + ' ' + JM.icon("arrow") + '</button></div>' +
      '</article>';
    }).join("");
  }
  document.getElementById("library").addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]");
    if (b) { selectTab(b.getAttribute("data-go"), true); }
  });

  /* ---------- Liseuse ---------- */
  var page = Math.min(get("jm-demo-page", 0), D.ebook.pages.length - 1);
  var toc = document.getElementById("toc");
  toc.innerHTML = D.ebook.pages.map(function (p, i) { return '<button type="button" data-page="' + i + '">' + JM.esc(p.chapitre) + '</button>'; }).join("");
  toc.addEventListener("click", function (e) { var b = e.target.closest("[data-page]"); if (b) showPage(+b.getAttribute("data-page")); });
  function showPage(i) {
    page = Math.max(0, Math.min(D.ebook.pages.length - 1, i));
    set("jm-demo-page", page);
    var p = D.ebook.pages[page];
    var who = rawUser() || "élève";
    document.getElementById("reader-page").innerHTML =
      '<div class="reader__watermark" aria-hidden="true">Démonstration\nAccès réservé · ' + JM.esc(who) + '</div>' +
      '<p class="eyebrow">' + JM.esc(D.ebook.titre) + '</p>' +
      '<h2 class="reader__chapter">' + JM.esc(p.chapitre) + '</h2>' +
      '<div class="reader__text">' + p.texte.map(function (t) { return "<p>" + JM.esc(t) + "</p>"; }).join("") + '</div>';
    toc.querySelectorAll("button").forEach(function (b, k) { b.setAttribute("aria-current", String(k === page)); });
    document.getElementById("r-count").textContent = "Page " + (page + 1) + " / " + D.ebook.pages.length;
    document.getElementById("r-prev").disabled = page === 0;
    document.getElementById("r-next").disabled = page === D.ebook.pages.length - 1;
    renderLibrary();
  }
  document.getElementById("r-prev").addEventListener("click", function () { showPage(page - 1); });
  document.getElementById("r-next").addEventListener("click", function () { showPage(page + 1); });
  document.getElementById("reader-page").addEventListener("contextmenu", function (e) {
    e.preventDefault();
    JM.toast("Contenu protégé (démonstration)");
  });

  /* ---------- Cours vidéo ---------- */
  var lessons = [];
  D.cours.modules.forEach(function (m, mi) { m.lecons.forEach(function (l) { lessons.push({ mod: mi, modTitre: m.titre, l: l }); }); });
  var done = get("jm-demo-done", []);
  var cur = 0;
  function doneCount() { return done.filter(function (i) { return i < lessons.length; }).length; }
  var list = document.getElementById("player-list");
  function renderList() {
    var html = "", lastMod = -1;
    lessons.forEach(function (x, i) {
      if (x.mod !== lastMod) { html += '<p class="player__mod">Module ' + (x.mod + 1) + ' — ' + JM.esc(x.modTitre) + '</p>'; lastMod = x.mod; }
      html += '<button class="player__item' + (done.indexOf(i) > -1 ? " is-done" : "") + '" type="button" data-lesson="' + i + '" aria-current="' + (i === cur) + '">' +
        '<span class="player__check" aria-hidden="true">' + JM.icon("check") + '</span><span>' + JM.esc(x.l.titre) +
        (done.indexOf(i) > -1 ? '<span class="sr-only"> (terminée)</span>' : "") + '</span><span class="player__dur">' + x.l.duree + '</span></button>';
    });
    list.innerHTML = html;
  }
  function play(i, autoplay) {
    cur = i;
    var x = lessons[i], v = document.getElementById("player-video");
    v.src = "assets/video/" + x.l.video + ".mp4";
    v.poster = "assets/video/" + x.l.video + "-poster.webp";
    v.setAttribute("aria-label", x.l.titre);
    if (autoplay) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () { /* lecture bloquée : l'utilisatrice clique sur lecture */ }); }
    document.getElementById("player-mod").textContent = "Module " + (x.mod + 1) + " — " + x.modTitre;
    document.getElementById("player-title").textContent = x.l.titre;
    var md = document.getElementById("mark-done");
    md.textContent = done.indexOf(i) > -1 ? "Leçon terminée ✓" : "Marquer comme terminée";
    renderList();
  }
  list.addEventListener("click", function (e) { var b = e.target.closest("[data-lesson]"); if (b) play(+b.getAttribute("data-lesson"), true); });
  document.getElementById("mark-done").addEventListener("click", function () {
    var k = done.indexOf(cur);
    if (k > -1) done.splice(k, 1); else done.push(cur);
    set("jm-demo-done", done);
    renderLibrary();
    if (k === -1 && cur < lessons.length - 1) { JM.toast("Leçon terminée — leçon suivante"); play(cur + 1, false); }
    else play(cur, false);
  });
  document.getElementById("player-video").addEventListener("ended", function () {
    if (done.indexOf(cur) === -1) { done.push(cur); set("jm-demo-done", done); renderLibrary(); renderList(); }
  });

  /* ---------- Initialisation ---------- */
  play(0, false);
  showPage(page);
  renderLibrary();
  if (rawUser() !== null) enter(rawUser());
  JM.reveal();
})();
