const lines = [
  "Một ngày chẳng nắng, chẳng mưa, chẳng gì",
  "Ngồi lại một chút, tai phone thầm thì",
  "Chuyện kể về chú voi con lầm lì ngay tại Bản Đôn,",
  "oh (ngày xửa, ngày xưa)"
];

const targetSections = [
  document.getElementById("ban2"),
  document.getElementById("ban3"),
  document.getElementById("ban")
].filter(Boolean);

function startLoop(section) {
  const container = section.querySelector(".body-text");
  let index = 0;
  let intervalId = null;

  function showNextLine() {
    if (!container) return;
    container.textContent = lines[index];
    index = (index + 1) % lines.length;
  }

  if (container && section) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && intervalId === null) {
            showNextLine();
            intervalId = setInterval(showNextLine, 2000);
            observer.unobserve(section);
          }
        });
      },
      {
        threshold: 0.5
      }
    );

    observer.observe(section);
  }
}

targetSections.forEach((section) => startLoop(section));
const seasonSequence = [
  { name: "Xuân,", src: "assets/Xuan.png" },
  { name: "hạ,", src: "assets/Ha.png" },
  { name: "đông,", src: "assets/Dong.png" },
  { name: "xuân, xuân, xuân,", src: "assets/Xuan.png" },
  { name: "hạ,", src: "assets/Ha.png" },
  { name: "đông", src: "assets/Dong.png" }
];

const seasonSection = document.getElementById("xuanSection");
const seasonText = document.getElementById("seasonText");
let seasonIndex = 0;
let seasonIntervalId = null;

function applySeason(stepIndex, isInitial = false) {
  const current = seasonSequence[stepIndex];

  const swapContent = () => {
    if (seasonSection) {
      seasonSection.style.backgroundImage = `url("${current.src}")`;
      seasonSection.classList.remove("season-fade-out");
    }
    if (seasonText) {
      seasonText.textContent = current.name;
      seasonText.classList.remove("season-fade-out");
    }
  };

  if (isInitial) {
    swapContent();
    return;
  }

  if (seasonSection) seasonSection.classList.add("season-fade-out");
  if (seasonText) seasonText.classList.add("season-fade-out");

  setTimeout(swapContent, 200);
}

function updateSeason() {
  applySeason(seasonIndex, false);
  seasonIndex = (seasonIndex + 1) % seasonSequence.length;
}

if (seasonSection && seasonText) {
  // Set initial frame without starting the timer yet
  applySeason(seasonIndex, true);
  seasonIndex = (seasonIndex + 1) % seasonSequence.length;

  const seasonObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && seasonIntervalId === null) {
          seasonIntervalId = setInterval(updateSeason, 1000);
          seasonObserver.unobserve(seasonSection);
        }
      });
    },
    {
      threshold: 0.5
    }
  );

  seasonObserver.observe(seasonSection);
}

const voiOverlay = document.getElementById("voiOverlay");
const voiDefaultSrc = "assets/XuanHaVoi.png";
const voiHoverSrc = "assets/XuanHaVoiHover.png";

if (voiOverlay) {
  const preloadHover = new Image();
  preloadHover.src = voiHoverSrc;

  voiOverlay.addEventListener("mouseenter", () => {
    voiOverlay.src = voiHoverSrc;
  });

  voiOverlay.addEventListener("mouseleave", () => {
    voiOverlay.src = voiDefaultSrc;
  });
}

/*Kite*/

const dieuScene = document.getElementById("Dieu");

const kiteConfigs = [
  { type: "dieu1", top: "8%", left: "8%", size: "24vw" },
  { type: "dieu1", top: "26%", left: "62%", size: "32vw" },
  { type: "dieu1", top: "48%", left: "16%", size: "40vw" },
  { type: "dieu1", top: "10%", left: "68%", size: "20vw" },
  { type: "dieu2", top: "14%", left: "36%", size: "28vw" },
  { type: "dieu2", top: "50%", left: "46%", size: "22vw" },
  { type: "dieu2", top: "32%", left: "6%", size: "30vw" }
];

const kiteItems = [];

if (dieuScene) {
  kiteConfigs.forEach((cfg) => {
    const el = document.createElement("div");
    el.className = "kite";
    el.dataset.type = cfg.type;
    el.style.top = cfg.top;
    el.style.left = cfg.left;
    el.style.width = cfg.size;
    dieuScene.appendChild(el);
    kiteItems.push(el);
  });

  dieuScene.addEventListener("pointermove", (e) => {
    const pushRadius = 140; // distance in px that triggers shifting
    const maxShift = 65;   // max offset in px

    kiteItems.forEach((kite) => {
      const rect = kite.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = centerX - e.clientX;
      const dy = centerY - e.clientY;
      const distance = Math.hypot(dx, dy);

      if (distance < pushRadius && distance > 0) {
        const strength = (pushRadius - distance) / pushRadius;
        const moveX = (dx / distance) * strength * maxShift;
        const moveY = (dy / distance) * strength * maxShift;
        kite.style.transform = `translate(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px)`;
      } else {
        kite.style.transform = "translate(0px, 0px)";
      }
    });
  });

  dieuScene.addEventListener("pointerleave", () => {
    kiteItems.forEach((kite) => {
      kite.style.transform = "translate(0px, 0px)";
    });
  });
}