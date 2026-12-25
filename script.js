// 21 fotos da pasta img/ (fot1.jpeg até fot21.jpeg)
const PHOTOS = [
  { src: "img/fot1.jpeg",  quote: "Foi nesse começo que eu percebi que meu coração já tinha encontrado casa." },
  { src: "img/fot2.jpeg",  quote: "Seu sorriso tem o poder de deixar qualquer dia muito mais leve." },
  { src: "img/fot3.jpeg",  quote: "Com você, até o silêncio vira uma das minhas companhias favoritas." },
  { src: "img/fot4.jpeg",  quote: "Entre mil caminhos, o melhor de todos foi o que me trouxe até você." },
  { src: "img/fot5.jpeg",  quote: "Você chegou devagar e mudou tudo para muito melhor." },
  { src: "img/fot6.jpeg",  quote: "O jeito que a gente se entende sem falar nada ainda me encanta." },

  { src: "img/fot7.jpeg",  quote: "Quatro meses que pareceram um segundo perto da vontade de viver o resto." },
  { src: "img/fot8.jpeg",  quote: "Eu guardo cada risada nossa como se fosse um tesouro." },
  { src: "img/fot9.jpeg",  quote: "Quando estou no seu abraço, o mundo lá fora pode esperar." },
  { src: "img/fot10.jpeg", quote: "Você é a minha notificação favorita e o meu melhor pensamento." },
  { src: "img/fot11.jpeg", quote: "Nosso amor é feito de detalhes simples que valem ouro." },
  { src: "img/fot12.jpeg", quote: "Estar ao seu lado faz até segunda-feira ter cara de fim de semana." },

  { src: "img/fot13.jpeg", quote: "Eu me apaixonaria por você de novo em todas as versões da vida." },
  { src: "img/fot14.jpeg", quote: "Obrigado por ser meu apoio, meu riso e minha paz." },
  { src: "img/fot15.jpeg", quote: "Toda foto nossa me lembra o quanto eu tenho sorte." },
  { src: "img/fot16.jpeg", quote: "Você transformou 'talvez' em uma das melhores certezas que eu tenho." },
  { src: "img/fot17.jpeg", quote: "A gente combina nos planos grandes e nas bobagens do dia a dia." },
  { src: "img/fot18.jpeg", quote: "Que a gente nunca perca esse brilho no olhar um pelo outro." },

  { src: "img/fot19.jpeg", quote: "Nosso primeiro Natal juntos e o meu presente já está aqui." },
  { src: "img/fot20.jpeg", quote: "Mal posso esperar para encher mais capítulos ao seu lado." },
  { src: "img/fot21.jpeg", quote: "Feliz 4 meses e Feliz Natal. Eu te amo, hoje e sempre." }
];

// Agrupamento em capítulos: 6 + 6 + 6 + 3
const CHAPTERS = [
  { title: "Capítulo 01 · O começo",         start: 0,  end: 6 },
  { title: "Capítulo 02 · Nossos sorrisos",  start: 6,  end: 12 },
  { title: "Capítulo 03 · Cada detalhe",     start: 12, end: 18 },
  { title: "Capítulo 04 · Nós dois, hoje",   start: 18, end: 21 }
];

// Data de 4 meses atrás (25 de agosto de 2026 -> 25 de dezembro de 2026 = 4 meses)
const START_DATE = new Date("2026-08-25T00:00:00");

// ===============================
// CORAÇÃO QUE SEGUE O MOUSE (PC)
// ===============================
const cursorHeart = document.getElementById("cursorHeart");
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let mx = 0, my = 0, hx = 0, hy = 0;

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursorHeart.classList.add("active");
  });

  window.addEventListener("mouseleave", () => {
    cursorHeart.classList.remove("active");
  });

  function animateCursorHeart() {
    hx += (mx - hx) * 0.16;
    hy += (my - hy) * 0.16;
    cursorHeart.style.left = hx + "px";
    cursorHeart.style.top = hy + "px";
    requestAnimationFrame(animateCursorHeart);
  }
  animateCursorHeart();
}

// ===============================
// TELA DE ABERTURA (PRESENTE)
// ===============================
const giftSplash = document.getElementById("giftSplash");
const openGiftBtn = document.getElementById("openGiftBtn");
const replayGiftBtn = document.getElementById("replayGiftBtn");

document.body.classList.add("locked");

function openGift() {
  giftSplash.classList.add("opening");
  setTimeout(() => {
    giftSplash.classList.add("hidden");
    document.body.classList.remove("locked");
  }, 550);
}

openGiftBtn.addEventListener("click", openGift);
replayGiftBtn.addEventListener("click", () => {
  setDrawer(false);
  giftSplash.classList.remove("opening", "hidden");
  document.body.classList.add("locked");
});

// ===============================
// CONTADOR
// ===============================
function updateCounter() {
  const diff = Math.max(0, Date.now() - START_DATE.getTime());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("secs").textContent = String(secs).padStart(2, "0");
}
updateCounter();
setInterval(updateCounter, 1000);

// ===============================
// CORAÇÕES FLUTUANTES NO FUNDO
// ===============================
const heartsBg = document.getElementById("heartsBg");
for (let i = 0; i < 16; i++) {
  const h = document.createElement("span");
  h.className = "bg-heart";
  h.textContent = i % 3 === 0 ? "♥" : "♡";
  h.style.left = Math.random() * 100 + "%";
  h.style.fontSize = 12 + Math.random() * 14 + "px";
  h.style.setProperty("--drift", Math.random() * 60 - 30 + "px");
  h.style.animationDuration = 9 + Math.random() * 9 + "s";
  h.style.animationDelay = -Math.random() * 12 + "s";
  heartsBg.appendChild(h);
}

// ===============================
// REVELAÇÃO SUAVE AO ROLAR
// ===============================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===============================
// RENDERIZAR CAPÍTULOS (6 + 6 + 6 + 3)
// ===============================
const chaptersEl = document.getElementById("chapters");

CHAPTERS.forEach((chap) => {
  const section = document.createElement("div");
  section.className = "chapter reveal";

  const slice = PHOTOS.slice(chap.start, chap.end);
  section.innerHTML = `
    <div class="chapter-head">
      <h3>${chap.title}</h3>
      <span>${slice.length} fotos</span>
    </div>
    <div class="chapter-grid"></div>
  `;

  const grid = section.querySelector(".chapter-grid");

  slice.forEach((photo, offset) => {
    const globalIndex = chap.start + offset;
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "photo-tile";
    tile.setAttribute("aria-label", `Abrir foto ${globalIndex + 1}`);
    tile.innerHTML = `<img src="${photo.src}" alt="Momento ${globalIndex + 1}" loading="lazy" />`;
    tile.addEventListener("click", () => openLightbox(globalIndex));
    grid.appendChild(tile);
    revealObserver.observe(tile);
  });

  chaptersEl.appendChild(section);
  revealObserver.observe(section);
});

// ===============================
// MENU HAMBÚRGUER (CELULAR)
// ===============================
const drawer = document.getElementById("drawer");
const backdrop = document.getElementById("drawerBackdrop");
const menuBtn = document.getElementById("menuBtn");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");

function setDrawer(open) {
  drawer.classList.toggle("open", open);
  backdrop.classList.toggle("open", open);
}

menuBtn.addEventListener("click", () => setDrawer(true));
closeDrawerBtn.addEventListener("click", () => setDrawer(false));
backdrop.addEventListener("click", () => setDrawer(false));

document.querySelectorAll(".drawer-link").forEach((link) => {
  link.addEventListener("click", () => setDrawer(false));
});

// ===============================
// MÚSICA OPCIONAL
// ===============================
const audio = document.getElementById("bgAudio");
const toggleMusicBtn = document.getElementById("toggleMusicBtn");
let playing = false;

toggleMusicBtn.addEventListener("click", async () => {
  try {
    if (!playing) {
      await audio.play();
      playing = true;
      toggleMusicBtn.textContent = "🎵 Música: tocando";
    } else {
      audio.pause();
      playing = false;
      toggleMusicBtn.textContent = "🎵 Música: desligada";
    }
  } catch {
    toggleMusicBtn.textContent = "Adicione musica.mp3 na pasta";
  }
});

// ===============================
// LIGHTBOX + CORAÇÕES + SWIPE
// ===============================
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbQuote = document.getElementById("lbQuote");
const lbCounter = document.getElementById("lbCounter");
const lbHearts = document.getElementById("lbHearts");
const lbStage = document.getElementById("lbStage");
let currentIndex = 0;

function spawnBurstHearts() {
  lbHearts.innerHTML = "";
  for (let i = 0; i < 16; i++) {
    const el = document.createElement("span");
    el.className = "burst-heart";
    el.textContent = i % 2 === 0 ? "♥" : "❤";
    el.style.left = 8 + Math.random() * 84 + "%";
    el.style.fontSize = 14 + Math.random() * 18 + "px";
    el.style.setProperty("--dx", Math.random() * 70 - 35 + "px");
    el.style.setProperty("--dur", 2.4 + Math.random() * 1.8 + "s");
    el.style.animationDelay = Math.random() * 0.65 + "s";
    lbHearts.appendChild(el);
  }
}

function openLightbox(index) {
  currentIndex = (index + PHOTOS.length) % PHOTOS.length;
  const item = PHOTOS[currentIndex];
  lbImg.src = item.src;
  lbImg.alt = `Momento ${currentIndex + 1}`;
  lbQuote.textContent = item.quote;
  lbCounter.textContent = `${currentIndex + 1} / ${PHOTOS.length}`;
  lightbox.classList.add("open");
  spawnBurstHearts();
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

document.getElementById("closeLbBtn").addEventListener("click", closeLightbox);
document.getElementById("prevBtn").addEventListener("click", () => openLightbox(currentIndex - 1));
document.getElementById("nextBtn").addEventListener("click", () => openLightbox(currentIndex + 1));

let touchStartX = 0;
lbStage.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

lbStage.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 48) {
    openLightbox(currentIndex + (dx < 0 ? 1 : -1));
  }
}, { passive: true });