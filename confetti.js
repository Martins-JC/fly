/* ==========================================================================
   Fly Park — sistema de confetes (canvas, sem dependências)
   API: window.Confetti
     - burst(x, y, opts?)            explosão em ponto da viewport
     - burstAtEvent(e, opts?)        explosão na posição do ponteiro
     - burstSectionTop(el, opts?)    explosão no topo de uma seção
     - puff()                         explosão pequena (momentos ocasionais)
   Regras internas:
     - respeita prefers-reduced-motion (não emite partículas)
     - teto global de partículas, throttle entre explosões
     - rAF encerrado e canvas limpo quando as partículas terminam
   ========================================================================== */
(function () {
  "use strict";

  var COLORS = ["#FA773C", "#FF0F56", "#CFFF28", "#4854C7", "#01D10C", "#F5F4F3"];
  var MAX_PARTICLES = 260;
  var THROTTLE_MS = 650;
  var reduced = false;

  try {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (err) { /* mantém padrão normal */ }

  var canvas = null, ctx = null, particles = [], rafId = null, lastBurst = 0;

  function ensureCanvas() {
    if (canvas) return;
    canvas = document.createElement("canvas");
    canvas.className = "confetti-layer";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize, { passive: true });
  }

  function resize() {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn(x, y, count, opts) {
    opts = opts || {};
    count = Math.min(count, MAX_PARTICLES - particles.length, 90);
    var spread = opts.spread != null ? opts.spread : Math.PI * 0.9;
    var power = opts.power != null ? opts.power : 7;
    for (var i = 0; i < count; i++) {
      var angle = -Math.PI / 2 + (Math.random() - 0.5) * spread;
      var speed = power * (0.55 + Math.random() * 0.85);
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 4 + Math.random() * 6,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        life: 1,
        decay: 0.008 + Math.random() * 0.008,
        shape: Math.random() < 0.5 ? "rect" : "dot",
      });
    }
    if (!rafId) tick();
  }

  function tick() {
    rafId = requestAnimationFrame(function () {
      rafId = null;
      step();
      if (particles.length) {
        tick();
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = "none";
      }
    });
  }

  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.style.display = "block";
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.vy += 0.16;          // gravidade
      p.vx *= 0.985;        // arrasto
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= p.decay;
      if (p.life <= 0 || p.y > window.innerHeight + 40) {
        particles.splice(i, 1);
        continue;
      }
      var alpha = p.life < 0.3 ? p.life / 0.3 : 1; // fade final
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === "rect") {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function gate() {
    var now = Date.now();
    if (reduced) return false;
    if (now - lastBurst < THROTTLE_MS) return false;
    lastBurst = now;
    ensureCanvas();
    return true;
  }

  window.Confetti = {
    burst: function (x, y, opts) {
      if (gate()) spawn(x, y, (opts && opts.count) || 44, opts);
    },
    burstAtEvent: function (e, opts) {
      var x = e.clientX || window.innerWidth * 0.5;
      var y = e.clientY || window.innerHeight * 0.4;
      window.Confetti.burst(x, y, opts);
    },
    burstSectionTop: function (el, opts) {
      var r = el.getBoundingClientRect();
      window.Confetti.burst(window.innerWidth * 0.5, Math.max(r.top + 60, 80), opts);
    },
    puff: function () {
      if (gate()) spawn(window.innerWidth * (0.2 + Math.random() * 0.6), window.innerHeight * 0.25, 12, { power: 4 });
    },
    cleanup: function () {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      particles.length = 0;
      if (canvas) {
        canvas.remove();
        window.removeEventListener("resize", resize);
        canvas = null;
        ctx = null;
      }
    },
    isReduced: function () { return reduced; },
  };

  document.addEventListener("visibilitychange", function () {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  });
  window.addEventListener("pagehide", function () {
    window.Confetti.cleanup();
  });
})();
