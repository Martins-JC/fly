/* Fly Park Indoor — fluxo de compra (código escrito do zero).
   Regras factuais do parque:
   - Segunda: fechado
   - Ter/Qua/Qui: 15h–21h · R$ 70 (de R$ 140)
   - Sex/Sáb: 15h–22h · R$ 75 (de R$ 150)
   - Dom: 15h–20h · R$ 75 (de R$ 150)
   - Sessão de 55 minutos
*/

const RULES = {
  // getDay(): 0=Dom 1=Seg 2=Ter 3=Qua 4=Qui 5=Sex 6=Sáb
  1: null, // fechado
  0: { open: "15:00", close: "20:00", price: 75, old: 150, label: "Domingo" },
  2: { open: "15:00", close: "21:00", price: 70, old: 140, label: "Terça a Quinta" },
  3: { open: "15:00", close: "21:00", price: 70, old: 140, label: "Terça a Quinta" },
  4: { open: "15:00", close: "21:00", price: 70, old: 140, label: "Terça a Quinta" },
  5: { open: "15:00", close: "22:00", price: 75, old: 150, label: "Sexta e Sábado" },
  6: { open: "15:00", close: "22:00", price: 75, old: 150, label: "Sexta e Sábado" },
};

const state = {
  date: null,      // Date
  slot: null,      // "HH:MM"
  qty: 1,
  step: 1,
  month: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
};

const $ = (id) => document.getElementById(id);
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// ---------- Calendário ----------
function renderCalendar() {
  const y = state.month.getFullYear();
  const m = state.month.getMonth();
  $("calLabel").textContent = state.month.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  const grid = $("calGrid");
  grid.innerHTML = "";

  const first = new Date(y, m, 1);
  const offset = first.getDay(); // domingo = 0
  for (let i = 0; i < offset; i++) grid.appendChild(document.createElement("button")).disabled = true;

  const days = new Date(y, m + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let d = 1; d <= days; d++) {
    const btn = document.createElement("button");
    btn.textContent = d;
    const dt = new Date(y, m, d);
    const open = RULES[dt.getDay()] !== null && dt >= today;
    btn.disabled = !open;
    if (state.date && dt.getTime() === state.date.getTime()) btn.classList.add("selected");
    if (open) btn.addEventListener("click", () => selectDate(dt));
    grid.appendChild(btn);
  }
}

function selectDate(dt) {
  state.date = dt;
  state.slot = null;
  renderCalendar();
  renderSlots();
  sync();
}

$("calPrev").addEventListener("click", () => {
  state.month.setMonth(state.month.getMonth() - 1);
  renderCalendar();
});
$("calNext").addEventListener("click", () => {
  state.month.setMonth(state.month.getMonth() + 1);
  renderCalendar();
});

// ---------- Horários ----------
function renderSlots() {
  const wrap = $("slotsGrid");
  wrap.innerHTML = "";
  if (!state.date) return;

  const rule = RULES[state.date.getDay()];
  $("slotsDate").textContent =
    "Em " + state.date.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" }) +
    " · " + rule.label;

  const open = toMin(rule.open);
  const close = toMin(rule.close);
  // últimos saltos: até 55 min antes do fechamento, a cada 30 min
  for (let t = open; t <= close - 55; t += 30) {
    const b = document.createElement("button");
    const hh = String(Math.floor(t / 60)).padStart(2, "0");
    const mm = String(t % 60).padStart(2, "0");
    b.textContent = hh + ":" + mm;
    if (state.slot === hh + ":" + mm) b.classList.add("selected");
    b.addEventListener("click", () => {
      state.slot = hh + ":" + mm;
      renderSlots();
      sync();
    });
    wrap.appendChild(b);
  }
}

function toMin(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

// ---------- Plano (preço depende do dia escolhido) ----------
function sync() {
  if (state.date) {
    const rule = RULES[state.date.getDay()];
    $("planKind").textContent = rule.label;
    $("planOld").textContent = "de: " + brl(rule.old);
    $("planNew").textContent = brl(rule.price);
  }

  $("sumDate").textContent = state.date
    ? state.date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" })
    : "—";
  $("sumTime").textContent = state.slot || "—";
  $("sumQty").textContent = state.qty;

  const unit = state.date ? RULES[state.date.getDay()].price : 0;
  $("sumTotal").textContent = brl(unit * state.qty);

  // habilita passos conforme o progresso
  $("nextBtn").disabled =
    (state.step === 1 && !state.date) ||
    (state.step === 2 && !state.slot) ||
    state.step >= 5;

  document.querySelectorAll(".steps li").forEach((li, i) => {
    const n = i + 1;
    li.classList.toggle("active", n === state.step && state.step <= 5);
    li.classList.toggle("done", n < state.step);
  });
}

// ---------- Quantidade ----------
$("qtyMinus").addEventListener("click", () => {
  state.qty = Math.max(1, state.qty - 1);
  $("qtyVal").textContent = state.qty;
  sync();
});
$("qtyPlus").addEventListener("click", () => {
  state.qty = Math.min(20, state.qty + 1);
  $("qtyVal").textContent = state.qty;
  sync();
});

// ---------- Passos ----------
function showStep(n) {
  for (let i = 1; i <= 5; i++) $("step-" + i).classList.add("hidden");
  $("step-ok").classList.add("hidden");
  if (n <= 5) $("step-" + n).classList.remove("hidden");
  else $("step-ok").classList.remove("hidden");
  state.step = n;
  $("prevBtn").disabled = n === 1 || n > 5;
  if (n > 5) {
    document.querySelector(".step-nav").classList.add("hidden");
  } else {
    document.querySelector(".step-nav").classList.remove("hidden");
  }
  sync();
}

$("nextBtn").addEventListener("click", () => {
  if (state.step === 4) {
    const form = $("buyerForm");
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
  }
  showStep(state.step + 1);
});

$("prevBtn").addEventListener("click", () => showStep(state.step - 1));

// ---------- Abas de pagamento ----------
$("payTabs").addEventListener("click", (e) => {
  const tab = e.target.closest("button[data-tab]");
  if (!tab) return;
  document.querySelectorAll("#payTabs button").forEach((b) => b.classList.toggle("active", b === tab));
  document.querySelectorAll(".pay-panel").forEach((p) => p.classList.add("hidden"));
  $("pay-" + tab.dataset.tab).classList.remove("hidden");
});

// ---------- Confirmar (simulação) ----------
$("confirmBtn").addEventListener("click", () => {
  const rule = RULES[state.date.getDay()];
  const name = $("buyerForm").nome.value || "—";
  const total = brl(rule.price * state.qty);
  $("okSummary").textContent =
    `${name} · ${state.date.toLocaleDateString("pt-BR")} às ${state.slot} · ` +
    `${state.qty} ingresso${state.qty > 1 ? "s" : ""} · total ${total}`;
  if (window.Confetti) {
    window.Confetti.burst(window.innerWidth * 0.5, window.innerHeight * 0.32, { count: 64, power: 9 });
  }
  showStep(6);
});

// init
renderCalendar();
sync();
