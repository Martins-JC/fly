/* ==========================================================================
   Fly Park — landing v2
   - sistema de reveal por Intersection Observer (fade/slide/zoom/stagger)
   - confetes em eventos específicos (seções + botões de compra)
   - parallax discreto no hero e na seção "por que"
   - menu mobile, fallback de imagem, retorno ao topo
   - limpeza de observers/timers e respeito a prefers-reduced-motion
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Detecção de movimento reduzido ---------- */
  var mql = null;
  var reduced = false;
  try {
    mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced = mql.matches;
    if (mql.addEventListener) {
      mql.addEventListener("change", function (e) {
        if (e.matches) {
          reduced = true;
          stopParallax();
        }
      });
    }
  } catch (err) { /* segue sem a otimização */ }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  revealEls.forEach(function (el) {
    var delay = el.getAttribute("data-reveal-delay");
    if (delay) el.style.setProperty("--reveal-delay", delay + "ms");
  });

  // stagger automático para grupos (cards de atrações, eventos, ingressos)
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    var children = group.children;
    for (var i = 0; i < children.length; i++) {
      children[i].style.setProperty("--reveal-delay", Math.min(i * 90, 900) + "ms");
    }
  });

  var revealIO = null;
  if (!reduced && "IntersectionObserver" in window) {
    revealIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    // sem IO ou com movimento reduzido: mostra tudo imediatamente
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- Confetes em eventos específicos ---------- */
  var confetti = window.Confetti;
  var sectionFired = {};
  var puffCount = 0;
  var PUFF_CAP = 2; // no máximo 2 "momentos ocasionais" por visita

  if (confetti && !confetti.isReduced() && "IntersectionObserver" in window) {
    // 1) primeira entrada nas seções de atrações, ingressos e CTA final
    var triggers = { atracoes: true, ingressos: true, "cta-final": true };
    var confIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var id = entry.target.id;
          if (entry.isIntersecting && triggers[id] && !sectionFired[id]) {
            sectionFired[id] = true;
            confetti.burstSectionTop(entry.target, {
              count: id === "ingressos" ? 52 : 34,
              spread: Math.PI * 1.1,
              power: id === "ingressos" ? 8.5 : 6,
            });
            confIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    Object.keys(triggers).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) confIO.observe(el);
    });

    // 2) momentos ocasionais discretos: uma leve rajada ao passar da intro
    var introEl = document.getElementById("intro");
    if (introEl) {
      var introIO = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting && entry.boundingClientRect.top > 0 && puffCount < PUFF_CAP) {
              puffCount += 1;
              confetti.puff();
            }
          });
          introIO.disconnect();
        },
        { threshold: 0 }
      );
      introIO.observe(introEl);
    }
  }

  // 3) cliques nos botões de compra (antes do link abrir)
  if (confetti) {
    document.querySelectorAll(".js-buy").forEach(function (btn) {
      btn.addEventListener("pointerdown", function (e) {
        confetti.burstAtEvent(e, { count: 30, power: 5.5 });
      });
    });
  }

  /* ---------- Parallax discreto (apenas transform) ---------- */
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var softEl = document.querySelector("[data-parallax-soft]");
  var rafId = null;
  var ticking = false;

  function applyParallax() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    if (y < window.innerHeight * 1.4) {
      parallaxEls.forEach(function (el) {
        el.style.transform = "translate3d(0," + y * 0.28 + "px,0)";
      });
    }
    // parallax suave na foto da seção "por que": desloca conforme se aproxima
    if (softEl) {
      var r = softEl.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        var progress = (window.innerHeight - r.top) / (window.innerHeight + r.height);
        softEl.style.transform = "translate3d(0," + (progress - 0.5) * -24 + "px,0)";
      }
    }
  }

  function startParallax() {
    if (reduced || rafId !== null) return;
    var onScroll = function () {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(function () {
          rafId = null;
          applyParallax();
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.__flyParkParallaxStop = function () {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
      parallaxEls.forEach(function (el) { el.style.transform = ""; });
      if (softEl) softEl.style.transform = "";
      window.__flyParkParallaxStop = null;
    };
  }

  function stopParallax() {
    if (window.__flyParkParallaxStop) window.__flyParkParallaxStop();
    ticking = false;
    rafId = null;
  }

  startParallax();

  /* ---------- Fallback de imagem (mantém a seção legível e identificada) ---------- */
  window.imgFallback = function (img, label) {
    var host = img.closest(".attr-card");
    if (!host || host.querySelector(".img-fallback")) return;
    img.remove();
    var slot = document.createElement("div");
    slot.className = "img-fallback";
    slot.setAttribute("data-label", "FOTO PENDENTE · " + label);
    slot.setAttribute("role", "img");
    slot.setAttribute("aria-label", "Espaço reservado para a foto de " + label);
    slot.style.cssText = "position:absolute;inset:0;z-index:-1;";
    host.insertBefore(slot, host.firstChild);
  };

  /* ---------- Contadores animados ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  function animateCounter(el) {
    var target = Number(el.getAttribute("data-count"));
    if (!Number.isFinite(target)) return;
    if (reduced || !("requestAnimationFrame" in window)) { el.textContent = String(target); return; }
    var start = null, duration = 1100;
    function frame(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window) {
    var statsObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.65 });
    counters.forEach(function(counter) { statsObserver.observe(counter); });
    window.addEventListener("pagehide", function() { statsObserver.disconnect(); }, { once: true });
  } else {
    counters.forEach(animateCounter);
  }


  /* ---------- Avaliações reais do Google ---------- */
  (function loadGoogleReviews() {
    var root = document.getElementById("googleReviews");
    if (!root) return;

    function node(tag, className, text) {
      var el = document.createElement(tag);
      if (className) el.className = className;
      if (text !== undefined) el.textContent = text;
      return el;
    }

    function stars(rating) {
      var value = Math.max(0, Math.min(5, Number(rating) || 0));
      return "★★★★★".slice(0, Math.round(value)) + "☆☆☆☆☆".slice(0, 5 - Math.round(value));
    }

    function render(data) {
      root.textContent = "";
      root.setAttribute("aria-busy", "false");

      var summary = node("div", "google-rating-summary");
      var rating = node("strong", "google-rating-number", Number(data.rating || 0).toFixed(1).replace(".", ","));
      var details = node("div", "google-rating-details");
      details.appendChild(node("div", "google-rating-stars", stars(data.rating)));
      details.appendChild(node("p", "", (Number(data.userRatingCount || 0)).toLocaleString("pt-BR") + " avaliações no Google"));
      summary.appendChild(rating);
      summary.appendChild(details);
      summary.appendChild(node("span", "google-wordmark", "Google"));
      root.appendChild(summary);

      var list = node("div", "google-review-list");
      (data.reviews || []).forEach(function(review) {
        var card = node("article", "google-review-card");
        var author = review.authorAttribution || {};
        var head = node("div", "google-review-author");
        if (author.photoUri) {
          var avatarLink = node("a", "google-review-avatar-link");
          avatarLink.href = author.uri || review.googleMapsUri || data.googleMapsUri || "https://www.google.com/maps";
          avatarLink.target = "_blank";
          avatarLink.rel = "noopener noreferrer";
          var avatar = node("img", "google-review-avatar");
          avatar.src = author.photoUri;
          avatar.alt = "";
          avatar.loading = "lazy";
          avatarLink.appendChild(avatar);
          head.appendChild(avatarLink);
        }
        var identity = node("div", "google-review-identity");
        var authorName = node("a", "google-review-name", author.displayName || "Usuário do Google");
        authorName.href = author.uri || review.googleMapsUri || data.googleMapsUri || "https://www.google.com/maps";
        authorName.target = "_blank";
        authorName.rel = "noopener noreferrer";
        identity.appendChild(authorName);
        identity.appendChild(node("span", "google-review-date", review.relativePublishTimeDescription || ""));
        head.appendChild(identity);
        card.appendChild(head);

        var meta = node("div", "google-review-meta");
        meta.appendChild(node("span", "google-review-stars", stars(review.rating)));
        meta.appendChild(node("span", "google-review-source", "Google"));
        card.appendChild(meta);

        var text = review.text && review.text.text ? review.text.text : (review.originalText && review.originalText.text ? review.originalText.text : "");
        if (text) card.appendChild(node("p", "google-review-text", text));

        if (review.googleMapsUri) {
          var source = node("a", "google-review-link", "Ver avaliação no Google ↗");
          source.href = review.googleMapsUri;
          source.target = "_blank";
          source.rel = "noopener noreferrer";
          card.appendChild(source);
        }
        list.appendChild(card);
      });
      root.appendChild(list);

      if (!data.reviews || !data.reviews.length) {
        root.appendChild(node("p", "google-reviews-empty", "O Google não retornou avaliações para exibição neste momento."));
      }
    }

    fetch("/.netlify/functions/google-reviews")
      .then(function(response) {
        if (!response.ok) throw new Error("Não foi possível carregar as avaliações.");
        return response.json();
      })
      .then(render)
      .catch(function() {
        root.setAttribute("aria-busy", "false");
        root.textContent = "";
        root.appendChild(node("p", "google-reviews-error", "As avaliações não puderam ser carregadas agora. Consulte as avaliações diretamente no Google."));
      });
  })();

  /* ---------- Menu mobile ---------- */
  var header = document.querySelector(".site-header");
  var navToggle = document.getElementById("navToggle");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    document.querySelectorAll(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        header.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Retorno ao topo ---------- */
  var backTop = document.getElementById("backTop");
  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* ---------- Limpeza ao sair da página ---------- */
  window.addEventListener("pagehide", function () {
    if (revealIO) revealIO.disconnect();
    stopParallax();
    if (confetti) confetti.cleanup();
  });
})();
