/* ==========================================================================
   Fly Park Indoor — redesign visual v2
   Arquitetura: HTML/CSS/JS puro (sem framework)
   Paleta (identidade preservada):
   #0c0d12 fundo · #14151c fundo 2 · #FA773C laranja · #FF0F56 rosa
   #CFFF28 verde-ácido · #4854C7 índigo · #01D10C verde · #F5F4F3 texto
   Animações: apenas transform/opacity; prefers-reduced-motion respeitado
   ========================================================================== */

:root {
  --bg: #0c0d12;
  --bg-soft: #14151c;
  --panel: #1a1c25;
  --line: rgba(245, 244, 243, 0.12);
  --text: #F5F4F3;
  --muted: rgba(245, 244, 243, 0.65);
  --orange: #FA773C;
  --pink: #FF0F56;
  --acid: #CFFF28;
  --indigo: #4854C7;
  --green: #01D10C;
  --radius: 18px;
  --maxw: 1150px;
  --ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: "Arial Narrow", "Helvetica Neue", Arial, sans-serif;
  letter-spacing: 0.02em;
  line-height: 1.5;
  /* clip remove o overflow das regiões roláveis (não só bloqueia a rolagem);
     fallback para navegadores antigos */
  overflow-x: hidden;
}
@supports (overflow-x: clip) {
  body { overflow-x: clip; }
  /* clipa os estados transformados dos reveals/parallax antes de chegarem
     ao scroll area do documento (clip não cria scroll container) */
  main { overflow-x: clip; }
}

img { max-width: 100%; display: block; }

.section {
  width: min(var(--maxw), 92vw);
  margin-inline: auto;
  padding: 96px 0;
}

:focus-visible {
  outline: 3px solid var(--acid);
  outline-offset: 3px;
  border-radius: 6px;
}

/* ========================= CONFETE (canvas) ========================= */
.confetti-layer {
  position: fixed;
  inset: 0;
  z-index: 999;
  pointer-events: none;
  display: none;
}

/* ========================= SISTEMA DE REVEAL =========================
   Elementos entram conforme entram na viewport (Intersection Observer).
   Apenas opacity/transform → custo baixo, sem layout thrashing.       */
[data-reveal] {
  opacity: 0;
  transition: opacity 0.9s var(--ease-out-soft), transform 0.9s var(--ease-out-soft);
  transition-delay: var(--reveal-delay, 0ms);
  will-change: opacity, transform;
}
[data-reveal="fade"]   { transform: none; }
[data-reveal="up"]     { transform: translateY(46px); }
[data-reveal="left"]   { transform: translateX(-52px); }
[data-reveal="right"]  { transform: translateX(52px); }
[data-reveal="zoom"]   { transform: scale(0.9); }

[data-reveal].in-view {
  opacity: 1;
  transform: none;
}

/* ========================= HEADER ========================= */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 14px 5vw;
  background: rgba(12, 13, 18, 0.82);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text);
  font-weight: 800;
  font-size: 15px;
  letter-spacing: 0.12em;
}
.logo small { color: var(--orange); font-size: 10px; letter-spacing: 0.35em; }
.logo svg { transition: transform 0.4s var(--ease-out-soft); }
.logo:hover svg { transform: rotate(14deg) scale(1.08); }

.main-nav {
  display: flex;
  gap: 22px;
  margin-inline: auto;
}
.main-nav a {
  color: var(--muted);
  text-decoration: none;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  padding: 6px 2px;
  position: relative;
  transition: color 0.2s;
}
.main-nav a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, var(--orange), var(--pink));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s var(--ease-out-soft);
}
.main-nav a:hover { color: var(--text); }
.main-nav a:hover::after { transform: scaleX(1); }

.nav-toggle { display: none; flex-direction: column; gap: 5px; background: none; border: none; }
.nav-toggle span {
  display: block;
  width: 26px;
  height: 3px;
  background: var(--text);
  border-radius: 2px;
  transition: transform 0.3s, opacity 0.3s;
}

/* ========================= BOTÕES ========================= */
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 13px 26px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  overflow: hidden;
  transition: transform 0.18s var(--ease-out-soft), box-shadow 0.25s, border-color 0.25s, color 0.25s;
}
.btn::before {
  /* brilho que varre o botão no hover */
  content: "";
  position: absolute;
  top: 0;
  left: -60%;
  width: 40%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  transform: skewX(-18deg);
  transition: left 0.55s var(--ease-out-soft);
}
.btn:hover::before { left: 120%; }
.btn:active { transform: scale(0.96); }

.btn-primary {
  background: linear-gradient(120deg, var(--orange), #ff9a5c);
  color: #100b06;
  box-shadow: 0 8px 24px rgba(250, 119, 60, 0.35);
}
.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 34px rgba(250, 119, 60, 0.55);
}

.btn-outline {
  border: 2px solid var(--text);
  color: var(--text);
  background: transparent;
}
.btn-outline:hover { border-color: var(--acid); color: var(--acid); transform: translateY(-2px); }

.btn-green {
  background: var(--green);
  color: #04140a;
  box-shadow: 0 8px 20px rgba(1, 209, 12, 0.25);
}
.btn-green:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(1, 209, 12, 0.4); }

.btn-lg { padding: 17px 38px; font-size: 15px; }
.btn-sm { padding: 9px 18px; font-size: 11px; }

/* ========================= HERO ========================= */
.hero {
  position: relative;
  min-height: 96vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;
  isolation: isolate;
}

.hero-media {
  position: absolute;
  inset: -8% 0 0 0;
  z-index: -2;
  will-change: transform;
}
.hero-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(1.15) brightness(0.72);
}
/* sem imagem (falha de carga): gradientes assumem o palco */
.hero-media.no-img {
  background:
    radial-gradient(600px 420px at 20% 20%, rgba(255, 15, 86, 0.4), transparent 65%),
    radial-gradient(720px 520px at 82% 72%, rgba(72, 84, 199, 0.5), transparent 65%),
    radial-gradient(520px 420px at 55% 100%, rgba(207, 255, 40, 0.18), transparent 60%),
    var(--bg);
}
.hero-media.no-img img { display: none; }

.hero-scrim {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, rgba(12, 13, 18, 0.55) 0%, rgba(12, 13, 18, 0.2) 38%, rgba(12, 13, 18, 0.88) 100%),
    radial-gradient(900px 460px at 50% 42%, rgba(72, 84, 199, 0.32), transparent 70%),
    radial-gradient(560px 380px at 12% 78%, rgba(255, 15, 86, 0.22), transparent 70%);
}

/* formas flutuantes decorativas */
.floaters { position: absolute; inset: 0; pointer-events: none; }
.fl {
  position: absolute;
  display: block;
  opacity: 0.5;
  animation: fl-float 9s ease-in-out infinite alternate;
}
.fl-ring {
  width: 120px; height: 120px;
  border: 3px solid var(--acid);
  border-radius: 50%;
  top: 16%; left: 8%;
  opacity: 0.3;
  animation-duration: 11s;
}
.fl-dot {
  width: 16px; height: 16px;
  background: var(--pink);
  border-radius: 50%;
  top: 24%; right: 12%;
  animation-duration: 7s;
  animation-delay: 1.2s;
}
.fl-dot.sm {
  width: 9px; height: 9px;
  background: var(--orange);
  bottom: 22%; left: 14%;
  animation-duration: 8s;
  animation-delay: 0.6s;
}
.fl-line {
  width: 130px; height: 4px;
  background: linear-gradient(90deg, transparent, var(--orange));
  border-radius: 4px;
  top: 62%; left: 6%;
  transform: rotate(-24deg);
  opacity: 0.4;
  animation-duration: 12s;
  animation-delay: 2s;
}
.fl-star {
  width: 0; height: 0;
  top: 40%; right: 8%;
  animation-duration: 10s;
  animation-delay: 0.4s;
}
.fl-star::before {
  content: "✦";
  position: absolute;
  color: var(--acid);
  font-size: 30px;
  text-shadow: 0 0 18px rgba(207, 255, 40, 0.7);
}

@keyframes fl-float {
  from { translate: 0 0; rotate: 0deg; }
  to   { translate: 0 -26px; rotate: 8deg; }
}

.hero-content { position: relative; z-index: 1; padding: 40px 5vw; }

.hero-kicker {
  text-transform: uppercase;
  letter-spacing: 0.3em;
  font-size: 13px;
  color: var(--acid);
  margin-bottom: 20px;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
}

.hero-title {
  font-size: clamp(46px, 9.5vw, 118px);
  line-height: 0.95;
  text-transform: uppercase;
  font-weight: 900;
  letter-spacing: -0.02em;
  text-shadow: 0 6px 40px rgba(0, 0, 0, 0.55);
}
.ht-word {
  display: block;
  opacity: 0;
  transform: translateY(40px);
  animation: ht-in 0.85s var(--ease-out-soft) forwards;
}
.ht-word:nth-child(1) { animation-delay: 0.15s; }
.ht-word:nth-child(2) { animation-delay: 0.3s; }
.ht-word:nth-child(3) { animation-delay: 0.45s; }
.ht-word em {
  font-style: normal;
  color: var(--orange);
  text-shadow: 0 0 42px rgba(250, 119, 60, 0.55);
}
@keyframes ht-in {
  to { opacity: 1; transform: none; }
}

.hero-sub {
  margin-top: 22px;
  font-size: 18px;
  color: var(--muted);
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.hero-content > div:nth-child(4) { margin-top: 34px; }
.hero-alt {
  display: inline-block;
  margin-left: 20px;
  color: var(--muted);
  text-decoration: none;
  font-size: 14px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: color 0.2s, transform 0.2s;
}
.hero-alt:hover { color: var(--acid); transform: translateY(2px); }

.scroll-hint {
  position: absolute;
  bottom: 26px;
  left: 50%;
  transform: translateX(-50%);
  width: 26px;
  height: 42px;
  border: 2px solid rgba(245, 244, 243, 0.4);
  border-radius: 14px;
  z-index: 1;
  transition: border-color 0.25s;
}
.scroll-hint:hover { border-color: var(--acid); }
.scroll-hint span {
  position: absolute;
  top: 7px;
  left: 50%;
  width: 4px;
  height: 9px;
  margin-left: -2px;
  border-radius: 3px;
  background: var(--acid);
  animation: scroll-dot 1.8s ease-in-out infinite;
}
@keyframes scroll-dot {
  0%, 100% { opacity: 0; transform: translateY(0); }
  45% { opacity: 1; }
  70% { opacity: 0; transform: translateY(14px); }
}

/* ========================= MARQUEE ========================= */
.marquee {
  overflow: hidden;
  padding: 18px 0;
  background: var(--pink);
  color: #10030a;
  transform: rotate(-1.2deg) scale(1.02);
}
.marquee[data-color="orange"] { background: var(--orange); }

.marquee-track {
  display: flex;
  white-space: nowrap;
  animation: scroll-left 24s linear infinite;
}
.marquee-track span {
  font-weight: 900;
  font-size: 20px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.marquee-inline {
  transform: rotate(0.8deg) scale(1.01);
  background: var(--indigo);
  color: var(--text);
  padding: 12px 0;
  margin-top: 44px;
}
.marquee-inline .marquee-track span { font-size: 15px; }

/* Contém a rotação/escala da fita para não gerar overflow horizontal */
.marquee-clip { overflow: hidden; }
.marquee-clip .marquee { position: relative; left: -3%; width: 106%; }

@keyframes scroll-left {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

/* ========================= INTRO ========================= */
.intro { text-align: center; }
.section-title {
  font-size: clamp(42px, 7vw, 88px);
  line-height: 0.95;
  text-transform: uppercase;
  font-weight: 900;
  letter-spacing: -0.01em;
}
.intro .section-title {
  background: linear-gradient(100deg, var(--text) 30%, var(--orange) 65%, var(--pink));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* ========================= POR QUE O FLY ========================= */
.why {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 64px;
  align-items: center;
}

.why-media {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  will-change: transform;
}
.why-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  aspect-ratio: 4 / 5;
  transition: transform 6s ease-out;
}
.why-media:hover img { transform: scale(1.06); }
.why-media.no-img {
  background:
    linear-gradient(135deg, rgba(255, 15, 86, 0.3), rgba(72, 84, 199, 0.4)),
    var(--panel);
  aspect-ratio: 4 / 5;
}
.why-media.no-img img { display: none; }

.why-deco {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.why-deco-1 {
  width: 90px; height: 90px;
  border: 3px dashed rgba(207, 255, 40, 0.55);
  top: -26px; right: -20px;
  animation: spin-slow 22s linear infinite;
}
.why-deco-2 {
  width: 34px; height: 34px;
  background: radial-gradient(circle at 35% 35%, var(--pink), #8f0533);
  bottom: 18px; left: -14px;
  box-shadow: 0 0 30px rgba(255, 15, 86, 0.5);
  animation: fl-float 7s ease-in-out infinite alternate;
}
@keyframes spin-slow { to { transform: rotate(360deg); } }

.why .section-title { margin-bottom: 26px; }
.lead {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 14px;
}
.why-text p { color: var(--muted); margin-bottom: 26px; }
.why-text .btn { margin-bottom: 6px; }

/* ========================= ATRAÇÕES ========================= */
.attractions { position: relative; }
.attractions::before {
  /* nuvem de cor atravessando a seção para unir com as vizinhas */
  content: "";
  position: absolute;
  top: -200px;
  left: 0;
  right: 0;
  margin-inline: auto;
  width: min(900px, 100vw);
  height: 900px;
  background: radial-gradient(circle, rgba(72, 84, 199, 0.22), transparent 65%);
  pointer-events: none;
}

.attr-head { text-align: center; margin-bottom: 54px; }
.attr-head .section-title {
  background: linear-gradient(100deg, var(--acid), var(--orange));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.attr-sub, .events-head .attr-sub, .cta-sub {
  margin-top: 14px;
  color: var(--muted);
  font-size: 17px;
}

/* grade assimétrica (editorial): 12 colunas */
.attr-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 18px;
}
.attr-card {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  background: var(--panel);
  min-height: 300px;
  display: flex;
  align-items: flex-end;
  isolation: isolate;
  transition: transform 0.45s var(--ease-out-soft), box-shadow 0.45s var(--ease-out-soft);
}
.attr-card::after {
  /* borda colorida que revela no hover */
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 22px;
  padding: 2px;
  background: linear-gradient(130deg, var(--orange), var(--pink), var(--indigo));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
}
.attr-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5);
}
.attr-card:hover::after { opacity: 1; }

.attr-card img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -1;
  transform: scale(1.02);
  transition: transform 0.9s var(--ease-out-soft), filter 0.5s;
  filter: saturate(1.05);
}
.attr-card:hover img { transform: scale(1.1); }

.attr-veil {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(180deg, transparent 30%, rgba(12, 13, 18, 0.55) 62%, rgba(12, 13, 18, 0.94) 100%);
}

.attr-card > h3, .attr-card > p, .attr-card > .attr-tag {
  position: relative;
  z-index: 1;
  padding-inline: 24px;
}
.attr-card { padding-bottom: 22px; }
.attr-card h3 {
  font-size: clamp(22px, 2.6vw, 34px);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.attr-card p {
  margin: 8px 24px 12px;
  color: var(--muted);
  font-size: 14px;
  max-width: 46ch;
}
.attr-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--acid);
  border: 1px solid rgba(207, 255, 40, 0.4);
  border-radius: 999px;
  padding: 5px 12px;
}

.span-7 { grid-column: span 7; }
.span-6 { grid-column: span 6; }
.span-5 { grid-column: span 5; }
.attr-card.tall { min-height: 420px; }

/* card com foto pendente (identificação clara) */
.attr-ph {
  position: absolute;
  inset: 0;
  z-index: -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background:
    radial-gradient(420px 300px at 30% 20%, rgba(255, 15, 86, 0.22), transparent 65%),
    radial-gradient(420px 300px at 75% 80%, rgba(72, 84, 199, 0.3), transparent 65%),
    repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.035) 0 16px, transparent 16px 32px),
    var(--panel);
  border: 2px dashed rgba(245, 244, 243, 0.22);
}
.attr-ph-badge {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: var(--orange);
  border: 1px solid rgba(250, 119, 60, 0.5);
  border-radius: 8px;
  padding: 6px 12px;
}
.attr-ph-label {
  font-size: 40px;
  font-weight: 900;
  letter-spacing: 0.06em;
  color: rgba(245, 244, 243, 0.28);
  text-transform: uppercase;
}
.attr-ph-hint { font-size: 12px; color: var(--muted); }

/* falha de carregamento de imagem: vira slot identificado.
   posicionamento (absolute/inset) é dado pelo JS no elemento. */
.img-fallback {
  background:
    repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.04) 0 16px, transparent 16px 32px),
    var(--panel);
  border: 2px dashed rgba(245, 244, 243, 0.22);
}
.img-fallback::after {
  content: attr(data-label, "FOTO PENDENTE");
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: var(--muted);
  text-transform: uppercase;
}

/* ========================= EVENTOS ========================= */
.events {
  background:
    radial-gradient(700px 400px at 80% 0%, rgba(255, 15, 86, 0.14), transparent 70%),
    radial-gradient(700px 400px at 15% 100%, rgba(207, 255, 40, 0.08), transparent 70%);
  width: 100%;
}
.events > * { width: min(var(--maxw), 92vw); margin-inline: auto; }

.events-head { text-align: center; margin-bottom: 54px; }
.events-head .section-title {
  background: linear-gradient(100deg, var(--pink), var(--orange));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.event-card {
  position: relative;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 30px 24px 26px;
  transition: transform 0.4s var(--ease-out-soft), border-color 0.3s, box-shadow 0.4s;
}
.event-card:hover {
  transform: translateY(-8px);
  border-color: rgba(250, 119, 60, 0.5);
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.45);
}
.event-card.highlight {
  border-color: rgba(250, 119, 60, 0.55);
  background: linear-gradient(160deg, rgba(250, 119, 60, 0.14), var(--panel) 55%);
}

.event-icon {
  display: inline-flex;
  width: 54px;
  height: 54px;
  border-radius: 16px;
  align-items: center;
  justify-content: center;
  background: rgba(245, 244, 243, 0.06);
  border: 1px solid var(--line);
  color: var(--acid);
  margin-bottom: 18px;
  transition: transform 0.35s var(--ease-out-soft), background 0.3s, color 0.3s;
}
.event-icon svg { width: 26px; height: 26px; }
.event-card:hover .event-icon {
  transform: rotate(-8deg) scale(1.12);
  background: rgba(250, 119, 60, 0.2);
  color: var(--orange);
}

.event-card h3 {
  font-size: 17px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 8px;
}
.event-card p { font-size: 14px; color: var(--muted); }

.event-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #100b06;
  background: var(--orange);
  border-radius: 999px;
  padding: 5px 11px;
}

.event-cta {
  margin-top: 46px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  background: var(--bg-soft);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 24px 30px;
  flex-wrap: wrap;
}
.event-cta p {
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 14px;
  color: var(--muted);
}

/* ========================= INGRESSOS ========================= */
.tickets { text-align: center; position: relative; }
.tickets::before {
  content: "";
  position: absolute;
  top: 30%;
  left: 0;
  right: 0;
  margin-inline: auto;
  width: min(760px, 100vw);
  height: 760px;
  background: radial-gradient(circle, rgba(250, 119, 60, 0.14), transparent 62%);
  pointer-events: none;
}

.tickets .section-title {
  background: linear-gradient(100deg, var(--text), var(--orange) 70%, var(--pink));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 10px;
  position: relative;
}
.tickets-label {
  font-size: 15px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 44px;
}

.ticket-cards {
  display: flex;
  justify-content: center;
  gap: 28px;
  flex-wrap: wrap;
  margin-bottom: 44px;
}

.ticket-card {
  position: relative;
  width: 300px;
  background: var(--panel);
  border-radius: 26px;
  padding: 38px 30px;
  overflow: hidden;
  transition: transform 0.45s var(--ease-out-soft), box-shadow 0.45s;
}
/* borda animada (gradiente girando na moldura) */
.ticket-card::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 26px;
  padding: 2px;
  background: conic-gradient(
    from var(--border-angle, 0deg),
    transparent 0deg 300deg,
    var(--orange) 330deg,
    var(--acid) 350deg,
    transparent 360deg
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: border-spin 5s linear infinite;
  pointer-events: none;
}
@keyframes border-spin { to { --border-angle: 360deg; } }

@property --border-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

/* fallback: navegadores sem @property têm borda estática e sutil */
@supports not (background: conic-gradient(from 0deg, red, blue)) {
  .ticket-card::before {
    background: transparent;
    border: 1px solid var(--line);
    animation: none;
  }
}

.ticket-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
}

.ticket-spark {
  position: absolute;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  filter: blur(2px);
  opacity: 0.35;
  pointer-events: none;
  animation: fl-float 8s ease-in-out infinite alternate;
}
.ticket-spark-1 { top: -30px; right: -24px; background: radial-gradient(circle, var(--orange), transparent 70%); }
.ticket-spark-2 { bottom: -34px; left: -20px; background: radial-gradient(circle, var(--indigo), transparent 70%); animation-delay: 1.4s; }

.ticket-card .days {
  font-size: 15px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
  min-height: 44px;
}
.old-price { text-decoration: line-through; color: var(--muted); font-size: 15px; }
.new-price { font-size: 18px; color: var(--text); }
.new-price strong {
  font-size: 48px;
  color: var(--acid);
  letter-spacing: -0.02em;
  text-shadow: 0 0 34px rgba(207, 255, 40, 0.35);
}
.tag { font-size: 12px; color: var(--pink); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; }
.duration {
  margin-top: 14px;
  font-weight: 700;
  color: var(--orange);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-size: 13px;
}

.tickets-demo {
  display: inline-block;
  margin-top: 18px;
  font-size: 13px;
  color: var(--muted);
  text-decoration: underline;
  text-underline-offset: 4px;
  transition: color 0.2s;
}
.tickets-demo:hover { color: var(--acid); }

.feature-chips {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 60px;
}
.feature-chips li {
  font-size: 13px;
  padding: 9px 16px;
  border-radius: 999px;
  background: rgba(245, 244, 243, 0.06);
  border: 1px solid rgba(245, 244, 243, 0.14);
  color: var(--muted);
  transition: transform 0.3s var(--ease-out-soft), color 0.3s, border-color 0.3s;
}
.feature-chips li:hover {
  transform: translateY(-4px);
  color: var(--text);
  border-color: var(--orange);
}

/* ========================= REGRAS ========================= */
.rules-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
}
.rules-card {
  display: flex;
  gap: 22px;
  background: var(--panel);
  border-radius: var(--radius);
  padding: 36px;
  border: 1px solid var(--line);
  transition: transform 0.4s var(--ease-out-soft), border-color 0.3s;
}
.rules-card:hover { transform: translateY(-6px); border-color: rgba(207, 255, 40, 0.35); }

.rules-icon {
  flex: none;
  width: 62px;
  height: 62px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--orange);
  background: rgba(250, 119, 60, 0.12);
  border: 1px solid rgba(250, 119, 60, 0.35);
}
.rules-card:nth-child(2) .rules-icon {
  color: var(--acid);
  background: rgba(207, 255, 40, 0.1);
  border-color: rgba(207, 255, 40, 0.35);
}
.rules-icon svg { width: 30px; height: 30px; }

.rules-card h3 {
  font-size: 20px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 10px;
}
.rules-card p { color: var(--muted); font-size: 15px; }
.rules-note {
  margin-top: 12px;
  font-size: 12px;
  font-style: italic;
  color: rgba(245, 244, 243, 0.4) !important;
}

/* ========================= CTA FINAL ========================= */
.final-cta {
  text-align: center;
  background:
    radial-gradient(520px 320px at 50% 45%, rgba(207, 255, 40, 0.12), transparent 70%),
    radial-gradient(640px 400px at 20% 90%, rgba(255, 15, 86, 0.16), transparent 70%),
    var(--bg-soft);
  border: 1px solid var(--line);
  border-radius: 28px;
  padding: 90px 5vw;
}
.final-cta .section-title {
  background: linear-gradient(90deg, var(--orange), var(--pink), var(--indigo));
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: hue-slide 6s ease-in-out infinite alternate;
}
@keyframes hue-slide { to { background-position: 100% 0; } }
.cta-sub { color: var(--muted); margin-bottom: 34px; }

/* ========================= FOOTER ========================= */
.site-footer {
  position: relative;
  margin-top: 40px;
  background: #090a0e;
  padding: 64px 0 30px;
  border-top: 1px solid var(--line);
  overflow: hidden;
}
.footer-glow {
  position: absolute;
  top: -140px;
  left: 0;
  right: 0;
  margin-inline: auto;
  width: min(900px, 100vw);
  height: 280px;
  background: radial-gradient(50% 100% at 50% 0%, rgba(72, 84, 199, 0.3), transparent 75%);
  pointer-events: none;
}

.footer-grid {
  position: relative;
  width: min(var(--maxw), 92vw);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 36px;
}

.footer-col h3 {
  font-size: 13px;
  letter-spacing: 0.25em;
  color: var(--acid);
  margin-bottom: 14px;
}
.footer-col p { color: var(--muted); margin-bottom: 16px; font-size: 15px; }
.footer-note { font-size: 13px; color: rgba(245, 244, 243, 0.4); }
.footer-col .btn { transition: transform 0.25s var(--ease-out-soft), box-shadow 0.25s, border-color 0.25s, color 0.25s; }
.footer-col .btn:hover { transform: translateY(-2px); }

.footer-bottom {
  position: relative;
  width: min(var(--maxw), 92vw);
  margin: 50px auto 0;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
}
.footer-credit { color: rgba(245, 244, 243, 0.4); font-size: 13px; }

.back-top {
  background: none;
  border: none;
  color: var(--muted);
  font-size: 12px;
  letter-spacing: 0.2em;
  cursor: pointer;
  text-transform: uppercase;
  transition: color 0.2s, transform 0.3s var(--ease-out-soft);
}
.back-top:hover { color: var(--acid); transform: translateY(-3px); }

/* ========================= RESPONSIVO ========================= */
@media (max-width: 980px) {
  .attr-grid { grid-template-columns: repeat(6, 1fr); }
  .attr-card { grid-column: span 6; min-height: 300px; }
  .events-grid { grid-template-columns: repeat(2, 1fr); }
  .footer-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 860px) {
  .main-nav { display: none; }
  .nav-toggle { display: flex; margin-left: auto; }
  .site-header .btn-primary { display: none; }

  .site-header.nav-open .main-nav {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--bg-soft);
    padding: 22px 5vw;
    gap: 16px;
    border-bottom: 1px solid var(--line);
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
  }

  .why { grid-template-columns: 1fr; gap: 40px; }
  .why-media { order: -1; }
  .rules-grid { grid-template-columns: 1fr; }

  .section { padding: 64px 0; }
  .hero { min-height: 86vh; }
}

@media (max-width: 560px) {
  .events-grid { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr; gap: 30px; }
  .attr-card { min-height: 260px; }
  .event-cta { flex-direction: column; align-items: flex-start; }
  .fl-ring { width: 70px; height: 70px; }
}

/* ========================= MOVIMENTO REDUZIDO ========================= */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  .marquee-track,
  .fl,
  .ticket-spark,
  .why-deco-1,
  .why-deco-2,
  .hero-title .ht-word,
  .scroll-hint span,
  .final-cta .section-title,
  .ticket-card::before {
    animation: none !important;
  }
  .hero-title .ht-word { opacity: 1; transform: none; }
  .confetti-layer { display: none !important; }
  * { transition-duration: 0.01ms !important; }
}
