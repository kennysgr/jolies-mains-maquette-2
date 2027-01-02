/* JOLIES MAINS — FAQ : recherche, filtres par catégorie et cartes dépliables
   Le contenu vient de data/faq.js : ajouter une question là-bas suffit,
   les filtres et la recherche se mettent à jour d'eux-mêmes. */
(function () {
  "use strict";
  var JM = window.JM;
  var wrap = document.getElementById("faq");
  var filters = document.getElementById("faq-filters");
  var input = document.getElementById("faq-q");
  var clear = document.getElementById("faq-clear");
  var status = document.getElementById("faq-status");
  if (!wrap || !JM.faq) return;

  /* Texte sans accents ni majuscules, pour une recherche tolérante
     (la longueur reste identique au texte d'origine) */
  function norm(s) { return String(s).normalize("NFC").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function plain(r) { return r.map(function (p) { return typeof p === "string" ? p : (p.liste || []).join(" "); }).join(" "); }

  /* Surligne les mots recherchés */
  function mark(text, words) {
    text = String(text).normalize("NFC");
    if (!words.length) return JM.esc(text);
    var n = norm(text), ranges = [];
    words.forEach(function (w) {
      var from = 0, at;
      while ((at = n.indexOf(w, from)) !== -1) { ranges.push([at, at + w.length]); from = at + w.length; }
    });
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var out = "", i = 0;
    ranges.forEach(function (r) {
      if (r[0] < i) return;
      out += JM.esc(text.slice(i, r[0])) + "<mark>" + JM.esc(text.slice(r[0], r[1])) + "</mark>";
      i = r[1];
    });
    return out + JM.esc(text.slice(i));
  }

  var items = [], id = 0;
  JM.faq.forEach(function (g) {
    g.questions.forEach(function (q) {
      id++;
      items.push({ id: id, cat: g.categorie, slug: slug(g.categorie), q: q.q, r: q.r, hay: norm(q.q + " " + plain(q.r) + " " + g.categorie) });
    });
  });

  var state = { cat: "toutes", words: [], open: {} };
  state.open[1] = true; /* la première réponse est ouverte d'emblée */

  /* Filtres : « Toutes » + une puce par catégorie qui contient des questions */
  var cats = [{ slug: "toutes", label: "Toutes", count: items.length }].concat(JM.faq.map(function (g) {
    return { slug: slug(g.categorie), label: g.categorie, count: g.questions.length };
  }).filter(function (c) { return c.count > 0; }));
  filters.innerHTML = cats.map(function (c) {
    return '<button type="button" class="faq-filter" data-cat="' + c.slug + '" aria-pressed="' + (c.slug === "toutes") + '">' +
      JM.esc(c.label) + '<span class="faq-filter__count" aria-hidden="true">' + c.count + '</span></button>';
  }).join("");

  function body(r) {
    return r.map(function (part) {
      if (typeof part === "string") return "<p>" + mark(part, state.words) + "</p>";
      if (part.liste) return "<ul>" + part.liste.map(function (li) { return "<li>" + mark(li, state.words) + "</li>"; }).join("") + "</ul>";
      return "";
    }).join("");
  }

  function render() {
    var searching = state.words.length > 0;
    var visible = items.filter(function (it) {
      if (state.cat !== "toutes" && it.slug !== state.cat) return false;
      return state.words.every(function (w) { return it.hay.indexOf(w) !== -1; });
    });
    var groups = [];
    visible.forEach(function (it) {
      var g = groups.filter(function (x) { return x.cat === it.cat; })[0];
      if (!g) { g = { cat: it.cat, list: [] }; groups.push(g); }
      g.list.push(it);
    });
    if (!visible.length) {
      wrap.innerHTML = '<div class="faq-empty"><strong>Aucune question ne correspond</strong>' +
        'Essayez un autre mot, choisissez « Toutes », ou contactez l\'institut au <a class="link-underline" href="' + JM.site.telephoneLien + '">' + JM.site.telephone + '</a>.</div>';
    } else {
      wrap.innerHTML = groups.map(function (g) {
        return '<div class="faq-group"><h2 class="faq-group__title">' + JM.esc(g.cat) + '</h2><div class="faq-cards">' +
          g.list.map(function (it) {
            /* Pendant une recherche, les réponses trouvées s'ouvrent pour être lues directement */
            var open = searching || !!state.open[it.id];
            return '<div class="faq-card' + (open ? " is-open" : "") + '">' +
              '<h3 style="margin:0"><button class="faq-card__q" type="button" data-id="' + it.id + '" aria-expanded="' + open + '" aria-controls="faq-a' + it.id + '" id="faq-q' + it.id + '">' +
                '<span>' + mark(it.q, state.words) + '</span><span class="faq-card__icon" aria-hidden="true"></span></button></h3>' +
              '<div class="faq-card__a" id="faq-a' + it.id + '" role="region" aria-labelledby="faq-q' + it.id + '"' + (open ? "" : " inert") + '><div><div class="faq-card__inner">' + body(it.r) + '</div></div></div>' +
            '</div>';
          }).join("") + '</div></div>';
      }).join("");
    }
    var n = visible.length;
    status.textContent = (searching || state.cat !== "toutes")
      ? n + (n > 1 ? " questions trouvées" : " question trouvée")
      : n + " questions";
  }

  /* Ouverture / fermeture d'une carte, sans tout redessiner (transition fluide) */
  wrap.addEventListener("click", function (e) {
    var b = e.target.closest(".faq-card__q");
    if (!b) return;
    var card = b.closest(".faq-card"), panel = document.getElementById(b.getAttribute("aria-controls"));
    var open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", String(open));
    card.classList.toggle("is-open", open);
    if (open) panel.removeAttribute("inert"); else panel.setAttribute("inert", "");
    state.open[b.getAttribute("data-id")] = open;
  });

  function setCat(cat) {
    state.cat = cat;
    filters.querySelectorAll(".faq-filter").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-cat") === cat)); });
  }
  filters.addEventListener("click", function (e) {
    var b = e.target.closest(".faq-filter");
    if (!b) return;
    setCat(b.getAttribute("data-cat"));
    render();
  });

  var t;
  function search() {
    state.words = norm(input.value).split(/\s+/).filter(function (w) { return w.length > 1; });
    clear.hidden = !input.value;
    render();
  }
  input.addEventListener("input", function () { clearTimeout(t); t = setTimeout(search, 120); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && input.value) { e.preventDefault(); input.value = ""; search(); }
  });
  clear.addEventListener("click", function () { input.value = ""; search(); input.focus(); });

  /* Lien direct vers une catégorie : faq.html#rendez-vous */
  var hash = decodeURIComponent(location.hash.slice(1));
  if (hash && cats.some(function (c) { return c.slug === hash; })) setCat(hash);
  render();
})();
