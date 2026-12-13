/* JOLIES MAINS — Boutique digitale (DÉMONSTRATION)
   Panier et « bibliothèque » stockés uniquement dans le navigateur (localStorage).
   Aucun paiement, aucune donnée transmise. */
(function () {
  "use strict";
  var JM = window.JM;
  var KEY_CART = "jm-demo-cart", KEY_LIB = "jm-demo-library";

  function read(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* navigation privée */ } }
  var cart = read(KEY_CART).filter(function (id) { return JM.produitById(id); });

  function euros(n) { return n.toFixed(2).replace(".", ",").replace(",00", "") + " €"; }
  function total() { return cart.reduce(function (s, id) { return s + JM.produitById(id).prix; }, 0); }

  /* ---------- Produits ---------- */
  document.getElementById("hero-books").innerHTML = JM.boutique.slice(0, 3).map(JM.cover).join("");

  var grid = document.getElementById("products");
  function renderProducts() {
    grid.innerHTML = JM.boutique.map(function (p, i) {
      var inCart = cart.indexOf(p.id) > -1;
      return '<article class="product" data-reveal data-reveal-delay="' + i + '">' +
        '<button class="product__stage" type="button" data-product="' + p.id + '" aria-label="Voir le détail : ' + JM.esc(p.titre) + '">' +
          '<span class="badge badge--demo product__badge">Exemple</span>' + JM.cover(p) + '</button>' +
        '<div><p class="product__type">' + JM.esc(p.type) + '</p><h3 class="product__title">' + JM.esc(p.titre) + '</h3></div>' +
        '<p class="product__price">' + euros(p.prix) + ' <small>prix d\'exemple</small></p>' +
        '<div class="product__actions">' +
          '<button class="btn btn--ghost btn--sm" type="button" data-product="' + p.id + '">Détails</button>' +
          '<button class="btn btn--sm" type="button" data-add="' + p.id + '"' + (inCart ? ' aria-pressed="true"' : "") + '>' + (inCart ? "Dans le panier" : "Ajouter") + '</button>' +
        '</div></article>';
    }).join("");
    JM.reveal(grid);
  }

  /* ---------- Fiche produit ---------- */
  function openProduct(id) {
    var p = JM.produitById(id);
    var inCart = cart.indexOf(id) > -1;
    document.getElementById("pm-title").textContent = p.titre;
    document.getElementById("pm-body").innerHTML =
      '<div class="product-detail">' +
        '<div class="product-detail__stage">' + JM.cover(p) + '</div>' +
        '<div>' +
          '<p class="product__type">' + JM.esc(p.type) + ' · ' + JM.esc(p.sousTitre) + '</p>' +
          '<p class="product__price" style="font-size:1.6rem;margin:.6rem 0 1.2rem">' + euros(p.prix) + ' <small>prix d\'exemple</small></p>' +
          '<p style="margin-bottom:1.6rem">' + JM.esc(p.resume) + '</p>' +
          '<h3 class="h4" style="margin-bottom:.9rem">Ce que comprend le produit</h3>' +
          '<ul class="list-almond" style="margin-bottom:1.8rem">' + p.contenu.map(function (c) { return "<li>" + JM.esc(c) + "</li>"; }).join("") + '</ul>' +
          '<h3 class="h4" style="margin-bottom:.9rem">Sommaire (exemple)</h3>' +
          '<ol class="programme" style="margin-bottom:2rem">' + p.sommaire.map(function (c) { return "<li>" + JM.esc(c) + "</li>"; }).join("") + '</ol>' +
          '<div class="btn-row"><button class="btn" type="button" data-add="' + p.id + '" data-then-cart>' + (inCart ? "Voir le panier" : "Ajouter au panier") + '</button>' +
          '<button class="btn btn--ghost" type="button" data-close>Continuer mes découvertes</button></div>' +
        '</div>' +
      '</div>';
    JM.modal.open("product-modal");
  }

  /* ---------- Panier ---------- */
  function renderCart() {
    document.querySelectorAll("[data-cart-count]").forEach(function (c) { c.textContent = cart.length; });
    var body = document.getElementById("cart-body"), foot = document.getElementById("cart-foot");
    if (!cart.length) {
      body.innerHTML = '<div class="cart-empty"><p class="h3">Votre panier est vide</p><p>Ajoutez un produit d\'exemple pour découvrir le parcours d\'achat.</p></div>';
      foot.innerHTML = '<button class="btn btn--ghost btn--block" type="button" data-close>Découvrir les produits</button>';
      return;
    }
    body.innerHTML = cart.map(function (id) {
      var p = JM.produitById(id);
      return '<div class="cart-line">' + JM.cover(p) +
        '<div><p class="cart-line__type">' + JM.esc(p.type) + '</p><p class="cart-line__title">' + JM.esc(p.titre) + '</p>' +
        '<button class="cart-line__remove" type="button" data-remove="' + id + '">Retirer<span class="sr-only"> ' + JM.esc(p.titre) + '</span></button></div>' +
        '<p class="product__price">' + euros(p.prix) + '</p></div>';
    }).join("");
    foot.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:baseline;width:100%"><span class="h4">Total (exemple)</span><span class="product__price" style="font-size:1.4rem">' + euros(total()) + '</span></div>' +
      '<button class="btn btn--block" type="button" id="to-checkout">Commander ' + JM.icon("arrow") + '</button>' +
      '<p class="field__hint" style="text-align:center;width:100%">Paiement simulé : aucun achat réel.</p>';
    document.getElementById("to-checkout").addEventListener("click", function () {
      JM.modal.close("cart");
      setTimeout(function () { startCheckout(); }, 350);
    });
  }

  function add(id) {
    if (cart.indexOf(id) === -1) {
      cart.push(id);
      write(KEY_CART, cart);
      JM.toast("« " + JM.produitById(id).titre + " » a été ajouté au panier");
    }
    renderCart();
    renderProducts();
  }

  document.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-product]"))) { openProduct(t.getAttribute("data-product")); return; }
    if ((t = e.target.closest("[data-add]"))) {
      var id = t.getAttribute("data-add");
      var already = cart.indexOf(id) > -1;
      add(id);
      if (t.hasAttribute("data-then-cart") || already) {
        JM.modal.close("product-modal");
        setTimeout(function () { JM.modal.open("cart"); }, already && !t.hasAttribute("data-then-cart") ? 0 : 350);
      }
      return;
    }
    if ((t = e.target.closest("[data-remove]"))) {
      cart = cart.filter(function (x) { return x !== t.getAttribute("data-remove"); });
      write(KEY_CART, cart);
      renderCart();
      renderProducts();
      var first = document.querySelector("#cart [data-remove], #cart .modal__close");
      if (first) first.focus();
    }
  });

  /* ---------- Commande (simulée) ---------- */
  var co = { step: 0, data: {} };
  var coBody = document.getElementById("co-body"), coPrev = document.getElementById("co-prev"),
      coNext = document.getElementById("co-next"), coLabel = document.getElementById("co-label"),
      coSteps = document.querySelectorAll("#checkout .steps__item");
  var LABELS = ["Votre espace élève", "Paiement", "Confirmation"];

  function f(name, label, type, extra, full) {
    return '<div class="field' + (full ? " full" : "") + '"><label for="co-' + name + '">' + label + ' <span class="req" aria-hidden="true">*</span></label>' +
      '<input class="input" id="co-' + name + '" name="' + name + '" type="' + type + '" required value="' + JM.esc(co.data[name] || "") + '" ' + (extra || "") + '>' +
      '<span class="field__error" role="alert"></span></div>';
  }

  function renderCo() {
    var s = co.step;
    if (s === 0) {
      coBody.innerHTML = '<p class="muted" style="margin-bottom:1.6rem">Vos achats seront accessibles depuis votre espace élève personnel.</p>' +
        '<div class="form-grid">' + f("prenom", "Prénom", "text", 'autocomplete="given-name"') + f("email", "E-mail", "email", 'autocomplete="email"') +
        f("password", "Mot de passe (démo)", "password", 'autocomplete="new-password"', true) + '</div>' +
        '<p class="field__hint" style="margin-top:1rem">Démonstration : aucun compte n\'est créé, saisissez des informations fictives si vous le souhaitez.</p>';
    } else if (s === 1) {
      coBody.innerHTML = '<dl class="recap" style="margin-bottom:1.6rem">' + cart.map(function (id) {
          var p = JM.produitById(id); return '<div class="recap__row"><dt>' + JM.esc(p.titre) + '</dt><dd>' + euros(p.prix) + '</dd></div>';
        }).join("") + '<div class="recap__row recap__row--total"><dt>Total (exemple)</dt><dd>' + euros(total()) + '</dd></div></dl>' +
        '<div class="notice notice--demo" style="margin-bottom:1.6rem">' + JM.icon("lock") + '<span><strong>Paiement simulé.</strong> Ne saisissez pas de vraie carte bancaire.</span></div>' +
        '<div class="form-grid">' +
          f("cardnum", "Numéro de carte", "text", 'inputmode="numeric" maxlength="19" placeholder="4242 4242 4242 4242" autocomplete="off" data-digits="16" data-msg-format="16 chiffres attendus."', true) +
          f("cardexp", "Expiration", "text", 'inputmode="numeric" maxlength="5" placeholder="MM/AA" autocomplete="off" data-digits="4" data-msg-format="Format attendu : MM/AA."') +
          f("cardcvc", "Cryptogramme", "text", 'inputmode="numeric" maxlength="3" placeholder="123" autocomplete="off" data-digits="3" data-msg-format="3 chiffres attendus."') +
        '</div><button type="button" class="link-arrow" id="co-fill" style="margin-top:1.4rem">Remplir avec une carte de test</button>';
      var num = coBody.querySelector("#co-cardnum"), exp = coBody.querySelector("#co-cardexp"), cvc = coBody.querySelector("#co-cardcvc");
      var fmt = function () {
        num.value = num.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
        var e = exp.value.replace(/\D/g, "").slice(0, 4); exp.value = e.length > 2 ? e.slice(0, 2) + "/" + e.slice(2) : e;
        cvc.value = cvc.value.replace(/\D/g, "").slice(0, 3);
      };
      [num, exp, cvc].forEach(function (i) { i.addEventListener("input", fmt); });
      coBody.querySelector("#co-fill").addEventListener("click", function () {
        num.value = "4242424242424242"; exp.value = "1229"; cvc.value = "123"; fmt();
        coBody.querySelectorAll(".has-error").forEach(function (x) { x.classList.remove("has-error"); });
        coBody.querySelectorAll(".field__error").forEach(function (x) { x.textContent = ""; });
      });
    } else {
      coBody.innerHTML = '<div class="success"><div class="success__icon">' + JM.icon("check") + '</div>' +
        '<p class="success__title">Merci ' + JM.esc(co.data.prenom) + ',<br><span class="italic">commande simulée.</span></p>' +
        '<p class="muted">Vos contenus d\'exemple sont disponibles dans l\'espace élève de démonstration.</p>' +
        '<div class="notice notice--demo">' + JM.icon("info") + '<span><strong>Ceci est une démonstration :</strong> aucun paiement n\'a été effectué et aucune commande n\'a été enregistrée. Dans le site définitif : paiement sécurisé, facture, e-mail de confirmation et accès automatique aux contenus achetés.</span></div>' +
        '<div class="btn-row" style="justify-content:center;margin-top:1.8rem"><a class="btn" href="espace-eleve.html?vue=bibliotheque">Accéder à mon espace élève</a></div></div>';
    }
    coSteps.forEach(function (el, i) { el.classList.toggle("is-done", i < s); el.classList.toggle("is-current", i === s); });
    coLabel.textContent = s < 2 ? "Étape " + (s + 1) + " sur 2 — " + LABELS[s] : LABELS[2];
    coPrev.style.visibility = s === 1 ? "visible" : "hidden";
    coNext.textContent = s === 0 ? "Continuer" : s === 1 ? "Simuler le paiement" : "Fermer";
    var first = coBody.querySelector("input");
    if (first) setTimeout(function () { first.focus(); }, 80);
  }

  function startCheckout() {
    if (!cart.length) return;
    co.step = 0;
    renderCo();
    JM.modal.open("checkout");
  }

  coPrev.addEventListener("click", function () { co.step = 0; renderCo(); });
  coBody.addEventListener("submit", function (e) { e.preventDefault(); coNext.click(); });
  coNext.addEventListener("click", function () {
    if (co.step === 2) { JM.modal.close("checkout"); return; }
    if (!JM.validate(coBody)) return;
    if (co.step === 0) {
      ["prenom", "email"].forEach(function (k) { co.data[k] = coBody.querySelector('[name="' + k + '"]').value.trim(); });
      co.step = 1; renderCo(); return;
    }
    coNext.setAttribute("disabled", "");
    coNext.textContent = "Traitement simulé…";
    setTimeout(function () {
      coNext.removeAttribute("disabled");
      var lib = read(KEY_LIB);
      cart.forEach(function (id) { if (lib.indexOf(id) === -1) lib.push(id); });
      write(KEY_LIB, lib);
      try { localStorage.setItem("jm-demo-user", co.data.prenom || ""); } catch (e) { /* ignore */ }
      cart = [];
      write(KEY_CART, cart);
      renderCart();
      renderProducts();
      co.step = 2; renderCo();
    }, 900);
  });

  /* ---------- Aperçu du cours en ligne ---------- */
  var cl = document.getElementById("course-list");
  if (cl) {
    cl.innerHTML = JM.espaceDemo.cours.modules.map(function (m, mi) {
      return '<p class="course-preview__mod">Module ' + (mi + 1) + ' — ' + JM.esc(m.titre) + '</p>' + m.lecons.map(function (l, li) {
        return '<div class="course-preview__lesson"><span>' + JM.esc(l.titre) + '</span><span>' + (mi === 0 && li === 0 ? "Aperçu gratuit" : '<span class="lock">' + JM.icon("lock") + 'Réservé</span>') + '</span></div>';
      }).join("");
    }).join("");
  }

  renderProducts();
  renderCart();
})();
