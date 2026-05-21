const chapterData = [
  {
    id: "academics",
    index: "01",
    title: "Silent Exam Hall",
    short: "Academic Performance",
    subtitle: "CBSE Class X | 96.8% in Top 5 Subjects | 2026",
    emotion: "Pressure became discipline, and discipline became proof.",
    story:
      "The room is quiet, but it feels loud inside. This memory is not only about marks. It is about endurance, self-control, and the decision to stay calm when the result matters.",
    facts: [
      "Overall: 96.8% in the top 5 CBSE Class X subjects",
      "Artificial Intelligence: 100",
      "Sanskrit: 99",
      "English, Mathematics, Science: 95 each"
    ],
    color: "#d6aa67",
    mood: "#241812",
    image: "assets/images/academics.png",
    portal: { x: -0.58, y: -0.16, z: 0.88 }
  },
  {
    id: "mun",
    index: "02",
    title: "Chamber of Deliberation",
    short: "Model United Nations",
    subtitle: "10 MUNs | High Commendation in UNSC | October 2025",
    emotion: "Voice, composure, and persuasion under pressure.",
    story:
      "This chapter turns diplomacy into atmosphere. The table is circular because leadership here is not loud dominance. It is clarity, control, and the ability to move a room through ideas.",
    facts: [
      "Participated in 10 Model United Nations conferences",
      "High Commendation in the UNSC at DPSG MUN Chapter 5",
      "Represented the USA",
      "Recognized for diplomacy, leadership, and service"
    ],
    color: "#7e9ed7",
    mood: "#10172b",
    image: "assets/images/mun.png",
    portal: { x: -0.2, y: -0.28, z: 0.72 }
  },
  {
    id: "hackathon",
    index: "03",
    title: "ParanoidAuth Lab",
    short: "Oops-a-Thon Hackathon",
    subtitle: "3rd Position | National Level | 2026",
    emotion: "Creativity becomes memorable when it is fearless enough to be playful.",
    story:
      "This memory is built like an over-engineered joke with real technical confidence underneath it. The world is unstable on purpose, because inventive problem solving is rarely neat.",
    facts: [
      "3rd position in Oops-a-Thon 2026",
      "Built ParanoidAuth, an intentionally excessive authentication system",
      "National-level competition supported by Intel, CBSE, and QiSC"
    ],
    color: "#ef8354",
    mood: "#1d0c12",
    image: "assets/images/hackathon.png",
    portal: { x: 0.2, y: -0.28, z: 0.72 }
  },
  {
    id: "reply",
    index: "04",
    title: "Global Coding Grid",
    short: "Reply Code Challenge",
    subtitle: "Team lobters | Position 98 | March 2025",
    emotion: "Competition sharpened logic, speed, and teamwork.",
    story:
      "Numbers flicker across a global scoreboard while code becomes motion. This chapter is about keeping clarity when the clock is running and every small decision compounds.",
    facts: [
      "Reply Hack the Code Challenge: Teen Edition",
      "Competed internationally as part of team lobters",
      "Position 98 with a score of 3600"
    ],
    color: "#4ed0c6",
    mood: "#06191a",
    image: "assets/images/reply.png",
    portal: { x: 0.58, y: -0.16, z: 0.88 }
  },
  {
    id: "olympiad",
    index: "05",
    title: "Library of Language",
    short: "SOF IOEL Level 2",
    subtitle: "International Rank 84 | State Rank 2 | 2025",
    emotion: "Language became structure, rhythm, and precision.",
    story:
      "Instead of presenting an Olympiad as a scorecard, this world treats language as architecture. Words become constellations, and fluency becomes something you can walk through.",
    facts: [
      "SOF IOEL Level 2",
      "International Rank: 84",
      "Zonal Rank: 10 | State Rank: 2 | Class Rank: 1",
      "Raw Score: 92"
    ],
    color: "#b08dff",
    mood: "#170f24",
    image: "assets/images/olympiad.png",
    portal: { x: -0.38, y: 0.2, z: 0.58 }
  },
  {
    id: "career",
    index: "06",
    title: "Data and Direction",
    short: "Certification + Internship",
    subtitle: "Tableau Foundations | NicheTech LoR | April 2026",
    emotion: "The future arrives when learning leaves the classroom and enters real work.",
    story:
      "This final chapter merges certification, applied skill, and professional trust. Dashboards glow overhead while an office skyline hints at the next stage of the journey.",
    facts: [
      "Salesforce Certified: Tableau Desktop Foundations",
      "Issued on 11 April 2026",
      "Completed internship and guided learning program at NicheTech",
      "Letter of recommendation dated 18 April 2026"
    ],
    color: "#8ed081",
    mood: "#0c1b14",
    image: "assets/images/career.png",
    portal: { x: 0.38, y: 0.2, z: 0.58 }
  }
];

const hero = document.querySelector("#hero");
const sectionLabelEl = document.querySelector("#sectionLabel");
const titleEl = document.querySelector("#chapterTitle");
const counterEl = document.querySelector("#chapterCounter");
const taglineEl = document.querySelector("#chapterTagline");
const storyEl = document.querySelector("#chapterStory");
const factsEl = document.querySelector("#chapterFacts");
const enterButton = document.querySelector("#enterButton");
const exitButton = document.querySelector("#exitButton");
const startButton = document.querySelector("#startButton");
const motionButton = document.querySelector("#motionButton");
const infoToggle = document.querySelector("#infoToggle");
const timelineEl = document.querySelector("#timeline");
const instructions = document.querySelector("#instructions");
const canvas = document.querySelector("#experience");
const ctx = canvas.getContext("2d");

const state = {
  started: false,
  reducedMotion: false,
  mode: "corridor",
  selected: "academics",
  active: null,
  hover: null,
  uiHidden: false,
  pointer: { x: 0, y: 0 },
  smoothPointer: { x: 0, y: 0 },
  transition: 0,
  wheelLock: false,
  tone: null
};

let width = 1;
let height = 1;
let dpr = 1;
let time = 0;
let touchStartX = 0;
let touchStartY = 0;
let portalHitAreas = [];
let particles = [];
const sceneImages = new Map();

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16)
  };
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

function getChapter(id = state.selected) {
  return chapterData.find((chapter) => chapter.id === id) || chapterData[0];
}

function setFacts(items) {
  factsEl.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    factsEl.appendChild(li);
  });
}

function syncInfoToggle() {
  document.body.classList.toggle("ui-hidden", state.uiHidden);
  infoToggle.textContent = state.uiHidden ? "Show Info" : "Hide Info";
  infoToggle.setAttribute("aria-pressed", String(state.uiHidden));
  infoToggle.setAttribute(
    "aria-label",
    state.uiHidden ? "Show information panels" : "Hide information panels"
  );
}

function toggleInfoSheets() {
  if (!state.started) {
    return;
  }
  state.uiHidden = !state.uiHidden;
  syncInfoToggle();
}

function setCorridorHud() {
  sectionLabelEl.textContent = "Journey State";
  titleEl.textContent = "Memory Corridor";
  counterEl.textContent = "Hub";
  taglineEl.textContent =
    "Scroll, click, or use arrow keys to move through the cinematic chapter portals.";
  storyEl.textContent =
    "Suspended in this corridor are the moments that defined how Manan thinks, builds, competes, and grows.";
  setFacts([
    "Click a glowing portal to enter its chapter",
    "Scroll or press arrow keys to change the selected memory",
    "Press Enter to step into the selected world"
  ]);
  enterButton.classList.remove("hidden");
  exitButton.classList.add("hidden");
  enterButton.disabled = !state.started;
  enterButton.textContent = "Enter Selected Chapter";
}

function setChapterHud(chapter) {
  sectionLabelEl.textContent = "Now Exploring";
  titleEl.textContent = chapter.title;
  counterEl.textContent = chapter.index;
  taglineEl.textContent = chapter.emotion;
  storyEl.textContent = chapter.story;
  setFacts(chapter.facts);
  enterButton.classList.add("hidden");
  exitButton.classList.remove("hidden");
}

function selectChapter(id) {
  state.selected = id;
  const chapter = getChapter(id);

  if (state.mode === "corridor") {
    sectionLabelEl.textContent = "Selected Chapter";
    titleEl.textContent = chapter.title;
    counterEl.textContent = chapter.index;
    taglineEl.textContent = chapter.emotion;
    storyEl.textContent = chapter.story;
    setFacts(chapter.facts);
    enterButton.disabled = !state.started;
    enterButton.textContent = "Enter Selected Chapter";
  }

  document.querySelectorAll(".timeline-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.chapter === id);
  });
}

function enterChapter(id = state.selected) {
  const chapter = getChapter(id);
  state.mode = "chapter";
  state.active = chapter.id;
  state.transition = 0;
  selectChapter(chapter.id);
  setChapterHud(chapter);
  instructions.textContent = "Move the pointer to look around. Scroll or press arrows for the next chapter. Esc returns to the corridor. Press H to hide info.";
  setTone(chapter);
}

function exitChapter() {
  state.mode = "corridor";
  state.active = null;
  state.transition = 0;
  setCorridorHud();
  selectChapter(state.selected);
  instructions.textContent = "Click a portal, scroll through memories, or press Enter to enter the selected chapter. Press H to hide info.";
  setTone(null);
}

function nextChapter(direction = 1) {
  const current = chapterData.findIndex((chapter) => chapter.id === state.selected);
  const next = (current + direction + chapterData.length) % chapterData.length;
  selectChapter(chapterData[next].id);
  if (state.mode === "chapter") {
    enterChapter(chapterData[next].id);
  }
}

function buildTimeline() {
  chapterData.forEach((chapter) => {
    const item = document.createElement("button");
    item.className = "timeline-item";
    item.type = "button";
    item.dataset.chapter = chapter.id;
    item.innerHTML = `
      <span class="timeline-swatch" style="color:${chapter.color}; background:${chapter.color}"></span>
      <span class="timeline-copy">
        <strong>${chapter.short}</strong>
        <span>${chapter.subtitle}</span>
      </span>
      <span class="timeline-index">${chapter.index}</span>
    `;
    item.addEventListener("click", (event) => {
      event.stopPropagation();
      selectChapter(chapter.id);
      if (state.started) {
        enterChapter(chapter.id);
      }
    });
    timelineEl.appendChild(item);
  });
}

function seedParticles() {
  particles = Array.from({ length: 220 }, (_, index) => ({
    x: Math.random(),
    y: Math.random(),
    z: Math.random(),
    size: 0.5 + Math.random() * 2.4,
    speed: 0.2 + Math.random() * 0.8,
    drift: Math.sin(index * 12.989) * 0.4
  }));
}

function preloadSceneImages() {
  chapterData.forEach((chapter) => {
    const image = new Image();
    image.src = chapter.image;
    sceneImages.set(chapter.id, image);
  });
}

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawSceneImage(chapter) {
  const image = sceneImages.get(chapter.id);
  if (!image || !image.complete || image.naturalWidth === 0) {
    return false;
  }

  const coverScale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const zoom = state.reducedMotion ? 1.02 : 1.09;
  const drawWidth = image.naturalWidth * coverScale * zoom;
  const drawHeight = image.naturalHeight * coverScale * zoom;
  const panX = state.smoothPointer.x * Math.min(72, drawWidth * 0.04);
  const panY = state.smoothPointer.y * Math.min(38, drawHeight * 0.03);
  const x = (width - drawWidth) / 2 - panX;
  const y = (height - drawHeight) / 2 - panY;

  ctx.drawImage(image, x, y, drawWidth, drawHeight);

  const colorWash = ctx.createRadialGradient(
    width * 0.58,
    height * 0.38,
    0,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.78
  );
  colorWash.addColorStop(0, rgba(chapter.color, 0.08));
  colorWash.addColorStop(0.55, "rgba(0,0,0,0.06)");
  colorWash.addColorStop(1, "rgba(0,0,0,0.58)");
  ctx.fillStyle = colorWash;
  ctx.fillRect(0, 0, width, height);

  const edgeFade = ctx.createLinearGradient(0, 0, width, 0);
  edgeFade.addColorStop(0, "rgba(0,0,0,0.66)");
  edgeFade.addColorStop(0.24, "rgba(0,0,0,0.18)");
  edgeFade.addColorStop(0.62, "rgba(0,0,0,0.04)");
  edgeFade.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = edgeFade;
  ctx.fillRect(0, 0, width, height);

  return true;
}

function drawBackground(primary, secondary = "#06070b") {
  if (state.mode === "chapter") {
    const chapter = getChapter(state.active || state.selected);
    if (drawSceneImage(chapter)) {
      return;
    }
  }

  const gradient = ctx.createRadialGradient(
    width * (0.5 + state.smoothPointer.x * 0.08),
    height * (0.35 + state.smoothPointer.y * 0.05),
    0,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.8
  );
  gradient.addColorStop(0, rgba(primary, 0.54));
  gradient.addColorStop(0.44, rgba(secondary, 0.86));
  gradient.addColorStop(1, "#030407");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

function drawParticles(color, density = 1) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  particles.forEach((particle, index) => {
    const depth = 0.25 + particle.z * 1.3;
    const drift = Math.sin(time * particle.speed + index) * particle.drift;
    const x =
      ((particle.x + time * 0.006 * particle.speed) % 1) * width +
      state.smoothPointer.x * 45 * depth +
      drift * 25;
    const y =
      ((particle.y + time * 0.002 * particle.speed) % 1) * height +
      state.smoothPointer.y * 30 * depth;
    const size = particle.size * depth * density;
    ctx.fillStyle = rgba(color, 0.16 + particle.z * 0.18);
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawLine(x1, y1, x2, y2, color, alpha = 1, size = 1) {
  ctx.strokeStyle = rgba(color, alpha);
  ctx.lineWidth = size;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawPortal(chapter, index) {
  const selected = chapter.id === state.selected;
  const hovered = chapter.id === state.hover;
  const pulse = Math.sin(time * 2.2 + index) * 0.5 + 0.5;
  const parallaxX = state.smoothPointer.x * 52 * chapter.portal.z;
  const parallaxY = state.smoothPointer.y * 26 * chapter.portal.z;
  const x = width * (0.5 + chapter.portal.x * 0.56) + parallaxX;
  const y = height * (0.5 + chapter.portal.y * 0.62) + parallaxY;
  const radius = Math.min(width, height) * (0.078 + chapter.portal.z * 0.038) * (selected ? 1.18 : 1);
  const alpha = selected ? 0.95 : 0.48;

  portalHitAreas.push({ id: chapter.id, x, y, radius: radius * 1.35 });

  ctx.save();
  const preview = sceneImages.get(chapter.id);
  if (preview && preview.complete && preview.naturalWidth > 0) {
    const previewScale = Math.max((radius * 2.1) / preview.naturalWidth, (radius * 2.1) / preview.naturalHeight);
    const previewWidth = preview.naturalWidth * previewScale;
    const previewHeight = preview.naturalHeight * previewScale;

    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.92, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(preview, x - previewWidth / 2, y - previewHeight / 2, previewWidth, previewHeight);
    ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    ctx.restore();
  }

  ctx.globalCompositeOperation = "lighter";
  ctx.lineWidth = selected || hovered ? 5 : 2;
  ctx.strokeStyle = rgba(chapter.color, alpha);
  ctx.beginPath();
  ctx.arc(x, y, radius + pulse * 9, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1;
  ctx.strokeStyle = rgba("#ffffff", selected ? 0.38 : 0.14);
  ctx.beginPath();
  ctx.arc(x, y, radius * 0.72, time * 0.7, time * 0.7 + Math.PI * 1.45);
  ctx.stroke();

  const fill = ctx.createRadialGradient(x, y, 0, x, y, radius * 1.5);
  fill.addColorStop(0, rgba(chapter.color, selected ? 0.36 : 0.18));
  fill.addColorStop(0.55, rgba(chapter.color, selected ? 0.12 : 0.05));
  fill.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, radius * 1.55, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalCompositeOperation = "source-over";
  ctx.font = "700 12px Manrope, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = selected ? "#fff7e8" : "rgba(255,255,255,0.58)";
  ctx.fillText(chapter.index, x, y + 4);
  ctx.restore();
}

function drawCorridor() {
  const chapter = getChapter();
  drawBackground(chapter.color, "#05070c");
  drawParticles("#8fc4ff", 0.85);

  const centerX = width * 0.5 + state.smoothPointer.x * 58;
  const centerY = height * 0.48 + state.smoothPointer.y * 34;
  const tunnelColor = "#9fbfff";

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 18; i += 1) {
    const scale = 1 - i * 0.045;
    const w = width * (0.9 * scale);
    const h = height * (0.62 * scale);
    const y = centerY + i * 14;
    ctx.strokeStyle = rgba(tunnelColor, 0.05 + i * 0.012);
    ctx.lineWidth = i % 3 === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.ellipse(centerX, y, w * 0.28, h * 0.22, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }

  for (let i = -8; i <= 8; i += 1) {
    const baseX = centerX + i * width * 0.07;
    drawLine(baseX, height, centerX, centerY, tunnelColor, 0.08, 1);
  }
  ctx.restore();

  const floorGradient = ctx.createLinearGradient(0, height * 0.52, 0, height);
  floorGradient.addColorStop(0, "rgba(255,255,255,0.02)");
  floorGradient.addColorStop(1, "rgba(0,0,0,0.54)");
  ctx.fillStyle = floorGradient;
  ctx.fillRect(0, height * 0.52, width, height * 0.48);

  portalHitAreas = [];
  chapterData.forEach(drawPortal);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = rgba(chapter.color, 0.34);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(centerX, centerY, Math.min(width, height) * 0.17, time * 0.35, time * 0.35 + Math.PI * 1.6);
  ctx.stroke();
  ctx.restore();
}

function drawChapterShell(chapter, particleDensity = 0.34) {
  drawBackground(chapter.color, chapter.mood);
  drawParticles(chapter.color, particleDensity);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = rgba(chapter.color, 0.28);
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.ellipse(
      width * 0.5 + state.smoothPointer.x * 28,
      height * (0.5 + i * 0.045) + state.smoothPointer.y * 18,
      width * (0.26 + i * 0.07),
      height * (0.1 + i * 0.035),
      0,
      time * 0.08,
      Math.PI * 2
    );
    ctx.stroke();
  }
  ctx.restore();
}

function drawSignalText(primary, secondary, chapter, y = 0.72) {
  const x = width * 0.5 + state.smoothPointer.x * 18;
  const top = height * y;
  const boxWidth = Math.min(420, width * 0.48);

  ctx.save();
  ctx.fillStyle = "rgba(3, 5, 9, 0.42)";
  ctx.strokeStyle = rgba(chapter.color, 0.36);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x - boxWidth / 2, top - 46, boxWidth, 92, 10);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#fff8e8";
  ctx.font = "800 24px Manrope, sans-serif";
  ctx.fillText(primary, x, top - 4);
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.font = "600 12px Manrope, sans-serif";
  ctx.fillText(secondary, x, top + 24);
  ctx.restore();
}

function drawExamHall(chapter) {
  drawChapterShell(chapter, 0.22);
  drawSignalText("96.8%", "CBSE CLASS X TOP 5", chapter, 0.26);
}

function drawMun(chapter) {
  drawChapterShell(chapter, 0.26);
  drawSignalText("HIGH COMMENDATION", "UNSC | DPSG MUN 2025", chapter, 0.76);
}

function drawHackathon(chapter) {
  drawChapterShell(chapter, 0.42);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 6; i += 1) {
    const y = height * (0.26 + i * 0.08) + Math.sin(time + i) * 10;
    drawLine(0, y, width, height - y * 0.42, i % 2 ? chapter.color : "#51d6d1", 0.12, 2);
  }
  ctx.restore();

  drawSignalText("PARANOIDAUTH", "OOPS-A-THON | 3RD PLACE", chapter, 0.76);
}

function drawReply(chapter) {
  drawChapterShell(chapter, 0.34);
  drawSignalText("#98", "REPLY HACK THE CODE | TEAM LOBTERS", chapter, 0.28);
}

function drawOlympiad(chapter) {
  drawChapterShell(chapter, 0.3);
  drawSignalText("INTERNATIONAL RANK 84", "SOF IOEL LEVEL 2", chapter, 0.76);
}

function drawCareer(chapter) {
  drawChapterShell(chapter, 0.28);
  drawSignalText("TABLEAU + NICHETECH", "CERTIFICATION | INTERNSHIP", chapter, 0.76);
}

function drawChapter() {
  const chapter = getChapter(state.active || state.selected);
  if (chapter.id === "academics") drawExamHall(chapter);
  if (chapter.id === "mun") drawMun(chapter);
  if (chapter.id === "hackathon") drawHackathon(chapter);
  if (chapter.id === "reply") drawReply(chapter);
  if (chapter.id === "olympiad") drawOlympiad(chapter);
  if (chapter.id === "career") drawCareer(chapter);
}

function drawFade() {
  if (state.transition < 1) {
    const alpha = 1 - state.transition;
    ctx.fillStyle = `rgba(0, 0, 0, ${alpha * 0.58})`;
    ctx.fillRect(0, 0, width, height);
  }
}

function render() {
  const speed = state.reducedMotion ? 0.004 : 0.016;
  time += speed * 60;
  state.transition = clamp(state.transition + (state.reducedMotion ? 0.05 : 0.025), 0, 1);
  state.smoothPointer.x = lerp(state.smoothPointer.x, state.pointer.x, state.reducedMotion ? 0.12 : 0.045);
  state.smoothPointer.y = lerp(state.smoothPointer.y, state.pointer.y, state.reducedMotion ? 0.12 : 0.045);

  if (state.mode === "chapter") {
    drawChapter();
  } else {
    drawCorridor();
  }
  drawFade();
  requestAnimationFrame(render);
}

function setTone(chapter) {
  if (!state.started || state.reducedMotion) {
    return;
  }

  if (!state.tone) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      return;
    }
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 132;
    gain.gain.value = 0.012;
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    state.tone = { audio, oscillator, gain };
  }

  if (state.tone.audio.state === "suspended") {
    state.tone.audio.resume();
  }

  const frequency = chapter ? 110 + chapterData.findIndex((item) => item.id === chapter.id) * 22 : 132;
  state.tone.oscillator.frequency.setTargetAtTime(frequency, state.tone.audio.currentTime, 0.6);
  state.tone.gain.gain.setTargetAtTime(chapter ? 0.014 : 0.009, state.tone.audio.currentTime, 0.6);
}

function startExperience() {
  if (state.started) {
    return;
  }
  state.started = true;
  document.body.classList.add("experience-started");
  hero.classList.remove("active");
  enterButton.disabled = false;
  setCorridorHud();
  selectChapter(state.selected);
  instructions.textContent = "Click a portal, scroll through memories, or press Enter to enter the selected chapter. Press H to hide info.";
  syncInfoToggle();
  setTone(null);
}

function toggleReducedMotion() {
  state.reducedMotion = !state.reducedMotion;
  motionButton.textContent = `Reduced Motion: ${state.reducedMotion ? "On" : "Off"}`;
  if (state.tone) {
    state.tone.gain.gain.setTargetAtTime(
      state.reducedMotion ? 0 : 0.01,
      state.tone.audio.currentTime,
      0.4
    );
  }
}

function updatePointer(clientX, clientY) {
  state.pointer.x = clamp((clientX / width) * 2 - 1, -1, 1);
  state.pointer.y = clamp((clientY / height) * 2 - 1, -1, 1);
}

function updateHover(clientX, clientY) {
  state.hover = null;
  if (state.mode !== "corridor") {
    canvas.style.cursor = "default";
    return;
  }
  for (const area of portalHitAreas) {
    const distance = Math.hypot(clientX - area.x, clientY - area.y);
    if (distance <= area.radius) {
      state.hover = area.id;
      canvas.style.cursor = "pointer";
      return;
    }
  }
  canvas.style.cursor = "default";
}

function handleCanvasClick(event) {
  if (!state.started) {
    return;
  }

  if (state.mode === "chapter") {
    return;
  }

  updatePointer(event.clientX, event.clientY);
  updateHover(event.clientX, event.clientY);
  if (state.hover) {
    enterChapter(state.hover);
  }
}

function handleWheel(event) {
  if (!state.started) {
    return;
  }
  event.preventDefault();
  if (state.wheelLock) {
    return;
  }
  state.wheelLock = true;
  nextChapter(event.deltaY > 0 ? 1 : -1);
  window.setTimeout(() => {
    state.wheelLock = false;
  }, 360);
}

function handleKeydown(event) {
  if (!state.started) {
    if (event.key === "Enter" || event.key === " ") {
      startExperience();
    }
    return;
  }

  if (event.key.toLowerCase() === "h" && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    toggleInfoSheets();
    return;
  }

  if (event.key === "Escape" && state.mode === "chapter") {
    exitChapter();
  }
  if (event.key === "Enter" && state.mode === "corridor") {
    enterChapter();
  }
  if (event.key === "ArrowRight" || event.key === "PageDown") {
    nextChapter(1);
  }
  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    nextChapter(-1);
  }
}

startButton.addEventListener("click", startExperience);
hero.addEventListener("click", (event) => {
  if (event.target === motionButton) {
    return;
  }
  startExperience();
});
motionButton.addEventListener("click", toggleReducedMotion);
infoToggle.addEventListener("click", toggleInfoSheets);
enterButton.addEventListener("click", () => enterChapter());
exitButton.addEventListener("click", exitChapter);
canvas.addEventListener("click", handleCanvasClick);
window.addEventListener("pointermove", (event) => {
  updatePointer(event.clientX, event.clientY);
  updateHover(event.clientX, event.clientY);
});
window.addEventListener("wheel", handleWheel, { passive: false });
window.addEventListener("keydown", handleKeydown);
window.addEventListener("touchstart", (event) => {
  const touch = event.touches[0];
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
}, { passive: true });
window.addEventListener("touchend", (event) => {
  if (!state.started) {
    return;
  }
  const touch = event.changedTouches[0];
  const deltaX = touch.clientX - touchStartX;
  const deltaY = touch.clientY - touchStartY;
  if (Math.abs(deltaX) > 40 || Math.abs(deltaY) > 40) {
    nextChapter(deltaX < 0 || deltaY < 0 ? 1 : -1);
  }
}, { passive: true });
window.addEventListener("resize", resize);

buildTimeline();
seedParticles();
preloadSceneImages();
resize();
setCorridorHud();
selectChapter(state.selected);
render();
