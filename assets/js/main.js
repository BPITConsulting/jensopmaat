/* Jens op maat — interactie. Geen frameworks, geen tracking. */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };

  /* ---------- Thema (licht / donker) ---------- */
  var themeBtn = $("[data-theme-toggle]");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var root = document.documentElement;
      var next = root.getAttribute("data-theme") === "donker" ? "licht" : "donker";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("thema", next); } catch (e) {}
    });
  }

  /* ---------- Mobiele navigatie ---------- */
  var navToggle = $("[data-nav-toggle]");
  var navMenu = $("[data-nav-menu]");
  function closeNav() {
    navToggle.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("is-open");
  }
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      navMenu.classList.toggle("is-open", !open);
    });
    navMenu.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- Header schaduw bij scrollen ---------- */
  var header = $("[data-header]");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Projecten ---------- */
  var projecten = window.PROJECTEN || [];
  var categorieen = (window.CATEGORIEEN || []).filter(function (c) {
    return projecten.some(function (p) { return p.categorie === c; });
  });
  var list = $("[data-projects]");
  var filters = $("[data-filters]");
  var actief = "Alles";

  // Deterministische houttint per project, zodat placeholders gevarieerd ogen.
  var tinten = ["eik", "noot", "es", "kers"];

  function mediaHtml(p, i) {
    if (p.foto) {
      return '<img src="' + esc(p.foto) + '" alt="' + esc(p.titel) + '" loading="lazy" decoding="async">';
    }
    return '<div class="wood wood--' + tinten[i % tinten.length] + '" role="img" aria-label="Placeholder: ' + esc(p.titel) + '"></div>';
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderFilters() {
    var items = ["Alles"].concat(categorieen);
    filters.innerHTML = items.map(function (c) {
      return '<button type="button" class="chip" aria-pressed="' + (c === actief) + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("");
  }

  function renderProjects() {
    var html = "";
    projecten.forEach(function (p, i) {
      if (actief !== "Alles" && p.categorie !== actief) return;
      var meta = [p.plaats, p.jaar].filter(Boolean).join(" · ");
      html +=
        '<li class="project">' +
          '<button type="button" class="project__btn" data-index="' + i + '">' +
            '<span class="project__media">' + mediaHtml(p, i) + "</span>" +
            '<span class="project__body">' +
              '<span class="project__cat">' + esc(p.categorie) + "</span>" +
              '<span class="project__title">' + esc(p.titel) + "</span>" +
              (meta ? '<span class="project__meta">' + esc(meta) + "</span>" : "") +
            "</span>" +
          "</button>" +
        "</li>";
    });
    list.innerHTML = html || '<li class="projects__empty">Nog geen projecten in deze categorie.</li>';
  }

  if (list && filters) {
    renderFilters();
    renderProjects();
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      actief = b.getAttribute("data-cat");
      renderFilters();
      renderProjects();
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = $("[data-lightbox]");
  var lastFocus = null;
  if (lb && list) {
    list.addEventListener("click", function (e) {
      var b = e.target.closest("[data-index]");
      if (!b) return;
      var i = Number(b.getAttribute("data-index"));
      var p = projecten[i];
      $("[data-lightbox-media]", lb).innerHTML = mediaHtml(p, i);
      $("[data-lightbox-cat]", lb).textContent = [p.categorie, p.plaats, p.jaar].filter(Boolean).join(" · ");
      $("[data-lightbox-title]", lb).textContent = p.titel;
      $("[data-lightbox-text]", lb).textContent = p.tekst || "";
      lastFocus = b;
      if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    });
    $("[data-lightbox-close]", lb).addEventListener("click", function () { lb.close(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("close", function () { if (lastFocus) lastFocus.focus(); });
  }

  /* ---------- Contactformulier ---------- */
  var form = $("[data-contact-form]");
  if (form) {
    var status = $("[data-form-status]", form);
    var submit = $("[data-submit]", form);
    var berichten = {
      naam: "Vul je naam in.",
      email: "Vul een geldig e-mailadres in.",
      bericht: "Beschrijf kort je project.",
      akkoord: "Vink dit aan zodat ik je kan contacteren.",
    };

    function setError(field, msg) {
      var input = form.elements[field];
      var err = $("#" + field + "-fout", form);
      if (!input || !err) return;
      if (msg) {
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", field + "-fout");
        err.textContent = msg;
        err.hidden = false;
      } else {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
        err.hidden = true;
      }
    }

    function validate() {
      var eerste = null;
      Object.keys(berichten).forEach(function (f) {
        var el = form.elements[f];
        var ok = el.type === "checkbox" ? el.checked : el.value.trim() !== "" && el.checkValidity();
        setError(f, ok ? "" : berichten[f]);
        if (!ok && !eerste) eerste = el;
      });
      if (eerste) eerste.focus();
      return !eerste;
    }

    form.addEventListener("input", function (e) {
      if (e.target.getAttribute("aria-invalid")) setError(e.target.name, "");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form__status";
      status.textContent = "";
      if (!validate()) return;
      if (form.elements._gotcha.value) return; // spam

      var action = form.getAttribute("action") || "";
      // Nog geen formulierdienst ingesteld? Val terug op een e-mail.
      if (!action || action.indexOf("JOUW_FORM_ID") !== -1) {
        var to = ($('[data-config="email"]') || {}).textContent || "";
        var d = form.elements;
        var body = [
          "Naam: " + d.naam.value,
          "Gemeente: " + d.gemeente.value,
          "E-mail: " + d.email.value,
          "Telefoon: " + d.telefoon.value,
          "Type project: " + d.type.value,
          "",
          d.bericht.value,
        ].join("\n");
        window.location.href = "mailto:" + to.trim() +
          "?subject=" + encodeURIComponent("Aanvraag via website — " + (d.type.value || "project")) +
          "&body=" + encodeURIComponent(body);
        status.textContent = "Je e-mailprogramma wordt geopend om je aanvraag te versturen.";
        return;
      }

      submit.disabled = true;
      submit.textContent = "Bezig met versturen…";
      fetch(action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          form.reset();
          status.classList.add("is-success");
          status.textContent = "Bedankt! Je aanvraag is verstuurd. Ik neem snel contact met je op.";
        })
        .catch(function () {
          status.classList.add("is-error");
          status.textContent = "Er ging iets mis bij het versturen. Probeer opnieuw of stuur een e-mail.";
        })
        .then(function () {
          submit.disabled = false;
          submit.textContent = "Verstuur aanvraag";
        });
    });
  }

  /* ---------- Reveal bij scrollen ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".section__head, .service, .step, .about, .contact").forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  var y = $("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
