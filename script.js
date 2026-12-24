"use strict";

// ===============================
// PERSONALIZATION
// EDIT THIS SECTION
// Use {partner} and {sender} anywhere to insert the names below.
// ===============================
const siteConfig = {
  partnerName: "Perempuan yang selalu kucintai",
  senderName: "The man who always loves you",
  music: {
    enabled: true,
    src: "assets/music/nadin-amizah-semua-aku-dirayakan.mp3", // replace this file with your song
    title: "nadin-amizah-semua-aku-dirayakan",
    fadeInDuration: 1800,
    defaultVolume: 0.65
  },
  relationship: { enabled: true, startDate: "2026-05-03" } // shows "Together for N days"
};

const loveContent = {
  intro: { l1: "hai, cantik", l2: "aku bikin ini untukmu", l3: "Take a little moment.", cta: "Buka ini" },
  hero: {
    eyebrow: "A little something for you",
    title: "Do you know how much I love you?",
    description: "Ada beberapa perasaan yang terlalu besar untuk diungkapkan dalam pesan biasa, jadi sebagai gantinya, aku buat tempat kecil ini untukmu, walau sederhana, tapi aku harap kamu bisa merasakan cintaku di sini.",
    cta: "Keep going ↓"
  },
  ask: {
    eyebrow: "One quick question",
    yesLabel: "YES", noLabel: "NO",
    // index 0 is the starting question; each NO attempt moves one step forward
    no: [
      "Do you love me?", "Do you love me? 🥺", "beneran..? 🥺", "kamu beneran pencet itu?",
      "sakit hati aku wak 😭", "Okay... aku pura-pura ngga liat", "PLSSS 😭",
      "literally cuma satu jawaban yang bener 😡", "Okay okay, kamu menang 😭", "Fine. Press YES already."
    ],
    yes: ["aku tau kok >\\< 🤍", "I love you too.", "More than this little website could ever explain."],
    cta: "There's more ↓"
  },
  letter: {
    title: "Ada beberapa hal yang aku pengen kamu tau.",
    items: [ // make these specific to the two of you
      { title: "I love your little things.", text: "Dari caramu tertawa, the faces you make when you think nobody's looking, chat random darimu yang entah bagaimana bisa bikin hariku terasa lebih baik." },
      { title: "You make ordinary days feel different.", text: "engga harus sesuatu yang spesial terjadi tiap hari. terkadang cukup kamu ada didekatku udah bikin aku merasa nyaman." },
      { title: "I don't need a special occasion.", text: "Love isn't something I want to save for anniversaries. I'd rather tell you on a normal Tuesday." },
      { title: "I choose you.", text: "bukan karena aku terpaksa, tapi setiap aku mikirin itu, itu tetap kamu." }
    ]
  },
  reasons: {
    eyebrow: "Reasons I love you", title: "Tap one.",
    items: [
      { title: "Your smile", description: "itu adalah suatu hal yang pertama kali aku sadari, dan yang terakhir kali aku lupakan." },
      { title: "The way you talk", description: "I could listen to you explain the most boring thing and still enjoy it." },
      { title: "Your little habits", description: "The tiny things you don't even realize you do are my favorite." },
      { title: "The way you make me laugh", description: "bahkan saat hari dimana aku lelah." },
      { title: "How comfortable everything feels with you", description: "No acting, no pressure. Just us." }
    ]
  },
  memories: {
    eyebrow: "Memories", title: "Some of my favorite moments.",
    items: [
      { image: "assets/images/photo-01.jpeg", caption: "Masih ingat ngga, saat kita pertama kali ketemu? obrolan, suasana, dan hal kecil pun terasa istimewa saat itu." },
      { image: "assets/images/photo-02.jpeg", caption: "first time nonton bareng nih." },
      { image: "assets/images/photo-03.jpeg", caption: "your beautiful quote." },
      { image: "assets/images/photo-04.jpeg", caption: "Kakak." },
      { image: "assets/images/photo-05.jpeg", caption: "Adik." },
      { image: "assets/images/photo-06.jpeg", caption: "Kakak n Adik." },
      { image: "assets/images/photo-07.jpeg", caption: "Hmmph." },
      { image: "assets/images/photo-08.jpeg", caption: "Xixi." },
      { image: "assets/images/photo-09.jpeg", caption: "Mam." },
      { image: "assets/images/photo-10.jpeg", caption: "..." },
      { image: "assets/images/photo-11.jpeg", caption: "My mine gw." },
      { image: "assets/images/photo-12.jpeg", caption: "Smile." },
      { image: "assets/images/photo-13.jpeg", caption: "Us Us Us." },
      { image: "assets/images/photo-14.jpeg", caption: "Nafa Kumcil." },
      { image: "assets/images/photo-15.jpeg", caption: "..." },
      { image: "assets/images/photo-16.jpeg", caption: "Damn.." },
      { image: "assets/images/photo-17.jpeg", caption: "Damn bro.." },
      { image: "assets/images/photo-18.jpeg", caption: "Smile again." },
      { image: "assets/images/photo-19.jpeg", caption: "Saudara Jauh." },
      { image: "assets/images/photo-20.jpeg", caption: "And then.." }
    ]
  },
  timeline: {
    eyebrow: "Our little timeline", title: "How we got here.",
    items: [
      { date: "May 2026", title: "The beginning", description: "Where it all started." },
      { date: "Still in may", title: "The first conversation", description: "I didn't know it yet, but it mattered." },
      { date: "I don't remember", title: "The first time we laughed about something stupid", description: "And couldn't stop." },
      { date: "When we talk", title: "A moment I'll always remember", description: "Saat kamu bilang nerima aku apa adanya, aku selalu percaya aku sudah memilih orang yang tepat, dan aku selalu percaya bahwa itu adalah suatu hal yang paling tulus yang pernah kamu sampaikan." },
      { date: "Today", title: "Today", description: "Still love n choosing you." },
      { date: "Soon", title: "And everything still ahead", description: "I'm looking forward to all of it." }
    ]
  },
  miss: {
    title: "For the days you miss me",
    items: [
      { title: "Read this first.", description: "I'm thinking about you too, probably right now." },
      { title: "Remember this.", description: "Distance is temporary. This isn't." },
      { title: "And this one too.", description: "You're loved. Really, really loved." }
    ]
  },
  secret: {
    teaser: "There's one more thing...", button: "Open it",
    title: "Read this when you miss me.",
    message: "Terimakasih karena sudah menjadi bagian dari hidupku. Saat hari yang berat dan membosankan, kamu buat semuanya terasa ringan. aku bersyukur karena itu kamu."
  },
  final: {
    pre: "And that's all I wanted to say.",
    title: "I love you.",
    message: "Today, tomorrow, and in all the ordinary little moments in between.",
    signature: "— {sender}",
    made: "Made with love, untuk {partner}."
  },
  egg: { line: "okay, you weren't supposed to find this yet ♡", message: "Since you're here: I'd choose you in every version of this." }
};

// ===============================
// UTILITIES
// ===============================
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => a + Math.random() * (b - a);
const fill = s => String(s).replace(/\{partner\}/g, siteConfig.partnerName).replace(/\{sender\}/g, siteConfig.senderName);
const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = fill(text); // textContent only: never inject HTML
  return e;
};
const safe = (name, fn) => { try { fn(); } catch (err) { console.warn(`[love] ${name} failed`, err); } };

// ===============================
// AMBIENT PARTICLES + HEART BURST
// ===============================
const fx = $("#fx");
function burst(x, y, n = 12) {
  if (reduce) return;
  for (let i = 0; i < n; i++) {
    const h = el("span", "heart", "♡");
    h.style.cssText = `left:${x}px;top:${y}px;--dx:${rand(-90, 90)}px;font-size:${rand(12, 22)}px;animation-delay:${i * 40}ms`;
    fx.append(h);
    h.addEventListener("animationend", () => h.remove());
  }
}
function startParticles() {
  if (reduce) return;
  for (let i = 0; i < 12; i++) {
    const p = el("span", "p", Math.random() < 0.35 ? "♡" : "•");
    p.style.cssText = `--l:${rand(2, 96)}%;--d:${rand(16, 28)}s;--dl:-${rand(0, 20)}s;--sw:${rand(-40, 40)}px;font-size:${rand(8, 14)}px`;
    fx.append(p);
  }
}

// ===============================
// AUDIO SYSTEM
// ===============================
const Music = (() => {
  const c = siteConfig.music, btn = $("#music");
  let a = null, raf = 0, pauseTimer = 0, on = false; // "on" = what the listener wants, not just a.paused
  const sync = () => {
    btn.classList.toggle("playing", on);
    btn.setAttribute("aria-label", on ? "Pause our song" : "Play our song");
    btn.title = `${c.title} · ${on ? "Playing" : "Paused"}`;
  };
  const fadeTo = (v, ms) => {
    cancelAnimationFrame(raf);
    const s = a.volume, t0 = performance.now();
    const step = t => {
      if (!a) return;
      const k = Math.min(1, (t - t0) / ms);
      a.volume = Math.min(1, Math.max(0, s + (v - s) * k * k * (3 - 2 * k)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const reveal = () => { btn.hidden = false; requestAnimationFrame(() => btn.classList.add("show")); };
  function init() {
    if (!c.enabled) return;
    a = new Audio();
    a.loop = true; a.preload = "auto"; a.volume = 0;
    a.addEventListener("error", () => { console.warn(`[music] Could not load "${c.src}". Add your song there.`); a = null; btn.hidden = true; });
    a.addEventListener("play", () => { on = true; sync(); });
    a.addEventListener("pause", () => { on = false; sync(); }); // also covers OS interruptions
    a.src = c.src;
    btn.addEventListener("click", toggle);
  }
  async function start() {
    if (!a) return;
    try { a.volume = 0; await a.play(); fadeTo(c.defaultVolume, c.fadeInDuration); }
    catch (e) { console.info("[music] Autoplay blocked or unavailable; showing manual control."); }
    if (a) { reveal(); sync(); }
  }
  async function toggle() {
    if (!a) return;
    clearTimeout(pauseTimer);
    if (!on) {
      on = true; sync();
      try { a.volume = 0; await a.play(); fadeTo(c.defaultVolume, 900); } catch (e) { on = false; sync(); }
    } else { on = false; sync(); fadeTo(0, 450); pauseTimer = setTimeout(() => a && a.pause(), 460); }
  }
  return { init, start };
})();

// ===============================
// OVERLAY (lightbox + secret message)
// ===============================
const Overlay = (() => {
  const ov = $("#ov"), body = $("#ovb"), x = $("#ovx");
  let from = null;
  const story = $("#story");
  const close = () => { story.inert = false; ov.classList.remove("show"); document.body.style.overflow = ""; if (from && from.focus) from.focus(); };
  x.addEventListener("click", close);
  ov.addEventListener("click", e => { if (e.target === ov || e.target === body) close(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && ov.classList.contains("show")) close(); });
  return {
    open(node) {
      from = document.activeElement;
      story.inert = true;
      body.replaceChildren(node);
      ov.classList.add("show");
      document.body.style.overflow = "hidden";
      x.focus();
    }
  };
})();

// ===============================
// LOVE INTERACTION
// ===============================
function initAsk() {
  const card = $("#ask"), q = $("#askQ"), yes = $("#yes"), no = $("#no"), arena = $("#arena");
  const L = loveContent.ask.no;
  let n = 0, cx = 0, cy = 0;
  q.textContent = fill(L[0]);

  function dodge() {
    if (n >= L.length - 1) return; // after the last line, NO calms down
    q.textContent = fill(L[++n]);
    const A = arena.getBoundingClientRect(), Y = yes.getBoundingClientRect();
    const W = no.offsetWidth, H = no.offsetHeight, ox = no.offsetLeft, oy = no.offsetTop;
    const minX = -ox, maxX = Math.max(minX, arena.clientWidth - W - ox);
    const minY = -oy, maxY = Math.max(minY, arena.clientHeight - H - oy);
    const yl = Y.left - A.left - 12, yr = Y.right - A.left + 12, yt = Y.top - A.top - 12, yb = Y.bottom - A.top + 12;
    let best = [0, 0], bd = -1;
    for (let i = 0; i < 16; i++) {
      const x = rand(minX, maxX), y = rand(minY, maxY), l = ox + x, t = oy + y;
      if (l < yr && l + W > yl && t < yb && t + H > yt) continue; // never sit on YES
      const d = Math.hypot(x - cx, y - cy);
      if (d > bd) { bd = d; best = [x, y]; }
    }
    [cx, cy] = best;
    no.style.setProperty("--x", cx + "px");
    no.style.setProperty("--y", cy + "px");
    no.style.setProperty("--r", rand(-8, 8) + "deg");
  }
  no.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") dodge(); });
  let lastPtr = -1e4; // click.detail is unreliable for synthesized taps, so detect keyboard clicks by timing
  no.addEventListener("pointerdown", e => { lastPtr = performance.now(); if (e.pointerType !== "mouse") { e.preventDefault(); dodge(); } });
  no.addEventListener("click", () => { if (performance.now() - lastPtr > 700) dodge(); }); // keyboard (Enter/Space)

  yes.addEventListener("click", () => {
    const r = yes.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 14);
    card.classList.add("yes");
    q.hidden = arena.hidden = true;
    const reply = $("#reply");
    reply.hidden = false;
    loveContent.ask.yes.forEach((line, i) => {
      const p = el("p", null, line);
      p.style.transitionDelay = i * 1.1 + "s";
      reply.append(p);
      requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add("in")));
    });
    reply.focus({ preventScroll: true });
    setTimeout(() => { $("#more").hidden = false; }, loveContent.ask.yes.length * 1100 + 300);
  });
}

// ===============================
// CONTENT BUILDERS
// ===============================
function buildExpandables(root, items, numbered) {
  items.forEach((it, i) => {
    const w = el("div", "ex rv"), id = `${root.id}-${i}`;
    w.style.setProperty("--i", i);
    const b = el("button");
    b.type = "button";
    b.setAttribute("aria-expanded", "false");
    b.setAttribute("aria-controls", id);
    if (numbered) { const nm = el("span", "num", String(i + 1).padStart(2, "0")); nm.setAttribute("aria-hidden", "true"); b.append(nm); }
    const pl = el("span", "pl", "+");
    pl.setAttribute("aria-hidden", "true");
    b.append(el("span", "ttl", it.title), pl);
    const body = el("div", "body");
    body.id = id;
    body.append(el("p", null, it.description));
    b.addEventListener("click", () => b.setAttribute("aria-expanded", w.classList.toggle("open")));
    w.append(b, body);
    root.append(w);
  });
}

function buildGallery() {
  const gal = $("#gal");
  loveContent.memories.items.forEach((m, i) => {
    const f = el("figure", "rv");
    f.style.setProperty("--i", i % 3);
    f.tabIndex = 0;
    f.setAttribute("role", "button");
    f.setAttribute("aria-label", "Open photo: " + fill(m.caption));
    const img = new Image();
    img.loading = "lazy";
    img.alt = fill(m.alt || m.caption);
    img.addEventListener("error", () => { img.remove(); f.classList.add("ph"); f.dataset.ph = m.image.split("/").pop(); f.removeAttribute("role"); f.removeAttribute("aria-label"); f.tabIndex = -1; });
    img.src = m.image;
    f.append(img, el("figcaption", null, m.caption));
    const open = () => {
      if (f.classList.contains("ph")) return;
      const wrap = el("div");
      const big = new Image();
      big.src = m.image; big.alt = img.alt;
      wrap.append(big, el("p", "cap", m.caption));
      Overlay.open(wrap);
    };
    f.addEventListener("click", open);
    f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    gal.append(f);
  });
}

function buildAll() {
  $$("[data-t]").forEach(n => { const v = get(loveContent, n.dataset.t); if (v != null) n.textContent = fill(v); });
  document.title = fill("For {partner}");
  safe("letter", () => loveContent.letter.items.forEach((it, i) => {
    const a = el("article", "note rv");
    a.style.setProperty("--i", i % 2);
    a.append(el("h3", null, it.title), el("p", null, it.text));
    $("#letterCards").append(a);
  }));
  safe("reasons", () => buildExpandables($("#reasonList"), loveContent.reasons.items, true));
  safe("miss", () => buildExpandables($("#missList"), loveContent.miss.items, false));
  safe("gallery", buildGallery);
  safe("timeline", () => loveContent.timeline.items.forEach(it => {
    const li = el("li", "rv");
    li.append(el("time", null, it.date), el("h3", null, it.title), el("p", null, it.description));
    $("#tl").append(li);
  }));
  safe("counter", () => {
    const r = siteConfig.relationship;
    if (!r.enabled) return;
    const d = Math.floor((Date.now() - new Date(r.startDate)) / 864e5);
    if (d >= 0) { const p = $("#days"); p.hidden = false; p.textContent = `Waktu terus berjalan, kita sudah ${d.toLocaleString()} hari bersama :)`; }
  });
  safe("secret", () => $("#secretOpen").addEventListener("click", e => {
    const s = loveContent.secret, paper = el("div", "paper");
    paper.append(el("p", "eyebrow", s.title), el("p", null, s.message));
    Overlay.open(paper);
  }));
  safe("egg", () => {
    let c = 0;
    $("#egg").addEventListener("click", e => {
      burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 6);
      if (++c === 5) { $("#eggMsg").hidden = false; $("#egg").hidden = true; }
    });
  });
}

// ===============================
// SCROLL REVEAL + PROGRESS
// ===============================
function initReveal() {
  const items = $$(".rv");
  if (!("IntersectionObserver" in window)) return items.forEach(n => n.classList.add("in"));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  items.forEach(n => io.observe(n));
}
function initProgress() {
  const p = $("#prog");
  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => {
      const m = document.documentElement.scrollHeight - innerHeight;
      p.style.setProperty("--p", m > 0 ? Math.min(1, scrollY / m) : 0);
      tick = false;
    });
  }, { passive: true });
}

// ===============================
// INITIALIZATION
// ===============================
safe("content", buildAll);
safe("ask", initAsk);
safe("music", Music.init);
safe("progress", initProgress);

$("#open").addEventListener("click", () => {
  document.body.classList.replace("locked", "opened");
  $("#story").inert = false;
  $("#intro").classList.add("gone");
  scrollTo(0, 0);
  safe("music-start", Music.start);
  safe("particles", startParticles);
  safe("reveal", initReveal);
  const h = $("#hero h1");
  h.tabIndex = -1; h.focus({ preventScroll: true });
  setTimeout(() => { $("#intro").hidden = true; }, 1300);
}, { once: true });
