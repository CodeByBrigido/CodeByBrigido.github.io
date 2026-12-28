// Access key of the contact form (web3forms.com). It is public by design: it only says which inbox receives the messages.
// While it is empty the form opens the visitor's email app with the message ready.
const FORM_KEY = "";
const FORM_INBOX = "eng.brigido@gmail.com";
const WEEK_SIZE = 6;

// Same random selection for everyone during the week; it changes by itself every Monday (UTC).
function pickOfTheWeek(list, count, now = Date.now()) {
  let seed = Math.floor((now / 864e5 + 3) / 7) * 2654435761 >>> 0;
  const random = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pool = [...list];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

// One game at a time: 3 seconds each, or 5 seconds after the visitor last touched the carousel.
const WEEK_PACE = 3000;
const WEEK_PACE_AFTER_TOUCH = 5000;

function initWeek() {
  const stage = document.querySelector(".week-stage");
  if (!stage) return;
  const section = stage.closest("section");
  const slides = [...stage.children];
  const chosen = pickOfTheWeek(slides, WEEK_SIZE);
  slides.filter(s => !chosen.includes(s)).forEach(s => s.remove());
  chosen.forEach(s => { s.hidden = false; stage.append(s); });
  const dots = chosen.map((slide, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", slide.dataset.title);
    dot.addEventListener("click", () => { show(i); });
    section.querySelector(".week-dots").append(dot);
    return dot;
  });
  let at = 0;
  let timer = 0;
  let inView = true;
  const show = i => {
    at = (i + chosen.length) % chosen.length;
    chosen.forEach((s, n) => { s.classList.toggle("on", n === at); s.inert = n !== at; });
    dots.forEach((d, n) => n === at ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"));
  };
  const wait = ms => {
    clearTimeout(timer);
    timer = setTimeout(() => { if (inView && !document.hidden) show(at + 1); wait(WEEK_PACE); }, ms);
  };
  const touched = () => wait(WEEK_PACE_AFTER_TOUCH);
  section.querySelectorAll("[data-week]").forEach(b => b.addEventListener("click", () => show(at + +b.dataset.week)));
  ["click", "pointerdown", "pointermove", "touchmove", "wheel", "keydown", "focusin"].forEach(e => section.addEventListener(e, touched, { passive: true }));
  section.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") show(at + 1);
    if (e.key === "ArrowLeft") show(at - 1);
  });
  let from = null;
  stage.addEventListener("touchstart", e => { from = e.touches[0]; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (!from) return;
    const x = e.changedTouches[0].clientX - from.clientX;
    const y = e.changedTouches[0].clientY - from.clientY;
    from = null;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) show(at + (x < 0 ? 1 : -1));
  }, { passive: true });
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; }).observe(section);
  show(0);
  wait(WEEK_PACE);
}

function initCatalogue() {
  const cards = [...document.querySelectorAll("#games .game-card")];
  if (!cards.length) return;
  const chips = [...document.querySelectorAll("[data-filter]")];
  const search = document.getElementById("game-search");
  const none = document.querySelector(".no-results");
  let active = "all";
  const apply = () => {
    const query = search.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const ok = (active === "all" || card.dataset.category === active) && card.textContent.toLowerCase().includes(query);
      card.hidden = !ok;
      shown += ok;
    });
    none.hidden = shown > 0;
  };
  chips.forEach(chip => chip.addEventListener("click", () => {
    active = chip.dataset.filter;
    chips.forEach(c => { c.classList.toggle("active", c === chip); c.setAttribute("aria-pressed", c === chip); });
    apply();
  }));
  search.addEventListener("input", apply);
}

function initFeatured() {
  const video = document.querySelector(".featured video");
  if (!video) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { video.removeAttribute("autoplay"); video.pause(); return; }
  new IntersectionObserver(([e]) => { e.isIntersecting ? video.play().catch(() => {}) : video.pause(); }).observe(video);
}

function initContact() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = form.querySelector(".form-status");
  const button = form.querySelector("button");
  const say = (text, kind) => { status.textContent = text; status.dataset.kind = kind; };
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const bad = [...form.querySelectorAll("[required]")].find(f => !f.checkValidity());
    form.classList.add("checked");
    if (bad) { say(bad.type === "email" && bad.value ? "Check the email address." : "Fill in your name, email and message.", "error"); bad.focus(); return; }
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return;
    const subject = `[Site] ${data.topic}: ${data.name}`;
    if (!FORM_KEY) {
      location.href = `mailto:${FORM_INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(data.message)}`;
      say("Your email app opened with the message ready. Just press send there.", "ok");
      return;
    }
    button.disabled = true;
    say("Sending…", "");
    try {
      const reply = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...data, access_key: FORM_KEY, subject, from_name: "Brigido Studio Games site", replyto: data.email }) });
      if (!(await reply.json()).success) throw new Error("refused");
      form.reset();
      form.classList.remove("checked");
      say("Message sent. We will answer by email.", "ok");
    } catch {
      say("The message was not sent. Check your connection and try again.", "error");
    }
    button.disabled = false;
  });
}

document.addEventListener("DOMContentLoaded", () => { initWeek(); initCatalogue(); initFeatured(); initContact(); });
