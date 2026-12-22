/* ============================================================
   Selamat Hari Ibu (22 Desember 2026) — Untuk Mami dari Rama
   Andalba Project
   ============================================================ */
const CONFIG = {
  name: "Mami",
  sender: "Rama yang selalu rindu Mami",
  heroSub: "Walau terpisah jarak antar negara, doa dan rindu Rama selalu dekat untuk Mami",
  songTitle: "Ibu — Iwan Fals",

  letter: [
    "Assalamualaikum mami, Selamat hari ibu yaaa mami ku tersayang✨. Engga terasa sudah 2 tahun kita berpisah antar negara, dulu ulang tahun maupun hari ibu kita rayain bersama sekarang aku merindukan hal itu😭.",
    "Maaf Rama belum bisa jadi orang yang mami inginkan tapi Rama lagi proses jadi yang terbaik. Sekali lagi selamat hari ibu ya mami, makasih udah jadi ibu terbaik sepanjang masa, terima kasih udah membesarkan Rama ya mami.",
    "Mami yang sehat sehat di sana yaa dan tetap semangaaaat, i Miss u so much 🩷",
  ],

  reasons: [
    { icon: "🤲", front: "Doanya", back: "Doa {name} yang tak pernah putus, menembus jarak antar negara dan selalu menjaga langkah Rama." },
    { icon: "🍲", front: "Masakannya", back: "Masakan {name} selalu jadi hal yang paling Rama rindukan selama di perantauan." },
    { icon: "🫂", front: "Pelukannya", back: "Pelukan hangat {name} adalah rumah tempat Rama selalu ingin pulang." },
    { icon: "🌙", front: "Sabarnya", back: "Sabarnya {name} membesarkan dan selalu mendoakan Rama dari jauh." },
    { icon: "💪", front: "Kuatnya", back: "{name} adalah ibu terbaik sepanjang masa dan perempuan terkuat yang Rama kenal." },
    { icon: "🌷", front: "Cintanya", back: "Cinta {name} itu tulus, tanpa syarat, dan selalu menguatkan Rama setiap hari." },
  ],

  flowers: [
    { f: "🌷", m: "Untuk setiap doa {name} yang selalu menyertai perjuangan Rama di negeri orang." },
    { f: "🌹", m: "Untuk setiap rasa rindu yang {name} simpan selama 2 tahun kita terpisah jarak." },
    { f: "🌸", m: "Untuk kasih sayang {name} yang membesarkan Rama sampai hari ini." },
    { f: "🌻", m: "Untuk semangat dan kesehatan {name} di sana — tetap sehat dan bahagia ya Mi." },
    { f: "💐", m: "Dan untuk {name}, ibu terbaik sepanjang masa. I miss you so much, Selamat Hari Ibu! 🩷" },
  ],

  promises: [
    "Terus berproses dan berjuang jadi versi terbaik yang bisa membanggakan {name}",
    "Selalu memberi kabar dan meluangkan waktu untuk {name} meski beda negara",
    "Selalu mendoakan kesehatan dan keselamatan {name} di setiap sholat dan doa Rama",
    "Menjaga diri baik-baik di perantauan demi menenangkan hati {name}",
    "Suatu hari pulang membawa kebahagiaan dan merayakan hari spesial bersama {name} lagi",
  ],

  finalText: "Surga ada di telapak kakimu, {name}. Semoga Allah selalu menjagamu di sana, melimpahkan kesehatan, umur yang panjang, dan kebahagiaan yang tak pernah habis. I miss you so much, Mami. Selamat Hari Ibu 🩷",
};

/* ============================================================ */
const $ = (id) => document.getElementById(id);
const fill = (s) => s.replace(/\{name\}/g, CONFIG.name);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- apply text ---------- */
document.title = `Spesial Hari Ibu · Untuk ${CONFIG.name} dari Rama · 22 Desember 2026`;
$("heroName").textContent = CONFIG.name;
$("finalName").textContent = CONFIG.name;
$("heroSub").textContent = fill(CONFIG.heroSub);
$("letterGreet").textContent = `${CONFIG.name} tersayang,`;
$("letterSign").textContent = `dengan cinta & rindu, ${CONFIG.sender}`;
$("finalText").textContent = fill(CONFIG.finalText);
$("musicTitle").textContent = CONFIG.songTitle;

/* ---------- hero emblem (tanpa foto) ---------- */
function photoEl(cls, fallbackIcon) {
  const el = document.createElement("div");
  el.className = cls;
  el.innerHTML = `<span class="ph-fallback">${fallbackIcon}</span>`;
  return el;
}
$("heroPhoto").replaceWith(photoEl("hero-photo", "💐"));

/* ---------- flip cards ---------- */
$("cards").innerHTML = CONFIG.reasons.map((r) => `
  <button class="card" type="button">
    <span class="card-inner">
      <span class="card-front"><b>${r.icon}</b><em>${r.front}</em></span>
      <span class="card-back">${fill(r.back)}</span>
    </span>
  </button>`).join("");
document.querySelectorAll(".card").forEach((c) => c.addEventListener("click", () => c.classList.toggle("flipped")));

/* ---------- bouquet ---------- */
const bouquet = $("bouquet");
CONFIG.flowers.forEach((fl, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "bloom";
  b.style.setProperty("--i", i);
  b.textContent = fl.f;
  b.addEventListener("click", () => {
    document.querySelectorAll(".bloom").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    const msg = $("bouquetMsg");
    msg.classList.remove("show");
    void msg.offsetWidth;
    msg.textContent = fill(fl.m);
    msg.classList.add("show");
  });
  bouquet.appendChild(b);
});

/* ---------- promises ---------- */
$("promises").innerHTML = CONFIG.promises.map((p, i) => `<li style="--d:${i * 0.12}s"><span>✓</span>${fill(p)}</li>`).join("");

/* ---------- emoji-safe letter typing ---------- */
let letterTyped = false;
function typeLetter() {
  if (letterTyped) return;
  letterTyped = true;
  const body = $("letterBody");
  const paras = CONFIG.letter.map(fill);
  if (reduceMotion) { body.innerHTML = paras.map((p) => `<p>${p}</p>`).join(""); return; }
  let pi = 0;
  const nextPara = () => {
    if (pi >= paras.length) return;
    const p = document.createElement("p");
    p.className = "typing";
    body.appendChild(p);
    const chars = Array.from(paras[pi]);
    let ci = 0;
    const tick = () => {
      p.textContent = chars.slice(0, ++ci).join("");
      if (ci < chars.length) setTimeout(tick, 18);
      else { p.classList.remove("typing"); pi++; setTimeout(nextPara, 300); }
    };
    tick();
  };
  nextPara();
}

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.querySelector("#letterBody")) typeLetter();
    io.unobserve(e.target);
  });
}, { threshold: 0.18 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- petals ---------- */
function spawnPetal() {
  if (reduceMotion || document.hidden) return;
  const p = document.createElement("span");
  p.className = "petal";
  p.textContent = ["🌸", "🌷", "❀", "✿"][Math.floor(Math.random() * 4)];
  p.style.left = `${Math.random() * 100}%`;
  p.style.fontSize = `${12 + Math.random() * 14}px`;
  p.style.animationDuration = `${7 + Math.random() * 6}s`;
  p.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
  $("petals").appendChild(p);
  setTimeout(() => p.remove(), 14000);
}
setInterval(spawnPetal, 900);

/* ---------- music ---------- */
const bgm = $("bgm");
const pill = $("musicPill");
function syncPill() { pill.classList.toggle("playing", !bgm.paused); }
function playMusic() {
  try { bgm.volume = 0.75; } catch {}
  const pr = bgm.play();
  if (pr && pr.then) pr.then(syncPill).catch(syncPill);
}
pill.addEventListener("click", () => { if (bgm.paused) playMusic(); else { bgm.pause(); syncPill(); } });
bgm.addEventListener("play", syncPill);
bgm.addEventListener("pause", syncPill);

/* ---------- opening ---------- */
$("envelopeBtn").addEventListener("click", () => {
  const op = $("opening");
  if (op.classList.contains("opened")) return;
  op.classList.add("opened");
  playMusic();
  heartBurst(window.innerWidth / 2, window.innerHeight / 2, 18);
  setTimeout(() => {
    op.classList.add("gone");
    $("main").classList.remove("hidden");
    pill.classList.remove("hidden");
    window.scrollTo(0, 0);
  }, 1300);
});

/* ---------- heart burst + hug counter ---------- */
function heartBurst(x, y, n = 14) {
  const layer = $("burst");
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "bh";
    h.textContent = ["♥", "❀", "✿", "♡"][i % 4];
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.4;
    const dist = 70 + Math.random() * 110;
    h.style.left = `${x}px`;
    h.style.top = `${y}px`;
    h.style.setProperty("--tx", `${Math.cos(ang) * dist}px`);
    h.style.setProperty("--ty", `${Math.sin(ang) * dist}px`);
    layer.appendChild(h);
    setTimeout(() => h.remove(), 1200);
  }
}
let hugs = 0;
$("bigHeart").addEventListener("click", (e) => {
  hugs++;
  const r = e.currentTarget.getBoundingClientRect();
  heartBurst(r.left + r.width / 2, r.top + r.height / 2, 16);
  e.currentTarget.classList.remove("beat");
  void e.currentTarget.offsetWidth;
  e.currentTarget.classList.add("beat");
  $("hugCount").textContent = `${hugs} pelukan rindu terkirim untuk ${CONFIG.name} 🩷`;
});
