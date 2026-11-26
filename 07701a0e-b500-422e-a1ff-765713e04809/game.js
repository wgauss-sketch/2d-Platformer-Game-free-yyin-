const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const startScreen = document.getElementById("startScreen");
const startButton = document.getElementById("startButton");
const menuPanel = startScreen.querySelector(".panel");
const levelSelect = document.getElementById("levelSelect");
const chatPanel = document.getElementById("chatPanel");
const chatToggle = document.getElementById("chatToggle");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

const W = canvas.width;
const H = canvas.height;
const keys = { left: false, right: false };

const world = {
  width: 3000,
  cameraX: 0,
  stars: 0,
  totalStars: 8,
  status: "menu",
  message: "",
  levelIndex: 0,
};

const characters = [
  { name: "Nova", shirt: "#ff715b", scarf: "#ffd66b" },
  { name: "Moss", shirt: "#67c895", scarf: "#b9ef7d" },
  { name: "Bolt", shirt: "#7e87ff", scarf: "#c5c9ff" },
];

const chants = ["Skyward!", "On we go!", "Stars ahead!", "Power up!", "High jump!"];
let characterIndex = 0;
let chant = "";
let chantTime = 0;

const player = {
  x: 100,
  y: 390,
  w: 38,
  h: 46,
  vx: 0,
  vy: 0,
  speed: 330,
  jump: 720,
  grounded: false,
  facing: 1,
  coyote: 0,
  spawnX: 100,
  spawnY: 390,
};

const levels = [
  {
    name: "Green Hills",
    width: 3000,
    palette: ["#4e93d9", "#86bce3", "#d9edf1"],
    spawn: { x: 100, y: 390 },
    platforms: [
      { x: 0, y: 470, w: 520, h: 70 }, { x: 610, y: 470, w: 330, h: 70 },
      { x: 1050, y: 470, w: 430, h: 70 }, { x: 1580, y: 470, w: 260, h: 70 },
      { x: 1940, y: 470, w: 1060, h: 70 }, { x: 330, y: 345, w: 180, h: 24 },
      { x: 610, y: 300, w: 210, h: 24 }, { x: 900, y: 225, w: 180, h: 24 },
      { x: 1120, y: 340, w: 220, h: 24 }, { x: 1410, y: 260, w: 160, h: 24 },
      { x: 1660, y: 330, w: 180, h: 24 }, { x: 1930, y: 255, w: 180, h: 24 },
      { x: 2200, y: 350, w: 210, h: 24 }, { x: 2490, y: 290, w: 180, h: 24 },
      { x: 2720, y: 220, w: 180, h: 24 },
    ],
    stars: [{ x:420,y:305 }, { x:710,y:260 }, { x:990,y:185 }, { x:1230,y:300 }, { x:1490,y:220 }, { x:1750,y:290 }, { x:2010,y:215 }, { x:2810,y:180 }],
    enemies: [
      { x:660,y:434,w:36,h:36,min:630,max:900,vx:80 },
      { x:1170,y:434,w:36,h:36,min:1080,max:1430,vx:-90 },
      { x:1990,y:434,w:36,h:36,min:1950,max:2290,vx:100 },
    ],
    spikes: [
      { x: 830, y: 446, w: 60, h: 24 },
      { x: 1460, y: 446, w: 48, h: 24 },
      { x: 2250, y: 446, w: 72, h: 24 },
    ],
    portal: { x:2890,y:390,w:72,h:80 },
  },
  {
    name: "Sunset Ruins",
    width: 2700,
    palette: ["#e17a52", "#b76275", "#f5bd78"],
    spawn: { x: 90, y: 390 },
    platforms: [
      { x:0,y:470,w:400,h:70 }, { x:500,y:470,w:280,h:70 }, { x:880,y:470,w:340,h:70 },
      { x:1320,y:470,w:260,h:70 }, { x:1680,y:470,w:360,h:70 }, { x:2140,y:470,w:560,h:70 },
      { x:230,y:330,w:170,h:24 }, { x:520,y:260,w:160,h:24 }, { x:760,y:350,w:190,h:24 },
      { x:1050,y:280,w:170,h:24 }, { x:1280,y:210,w:180,h:24 }, { x:1510,y:330,w:170,h:24 },
      { x:1780,y:250,w:200,h:24 }, { x:2050,y:330,w:170,h:24 }, { x:2320,y:260,w:180,h:24 },
    ],
    stars: [{ x:300,y:290 }, { x:600,y:220 }, { x:850,y:310 }, { x:1130,y:240 }, { x:1370,y:170 }, { x:1590,y:290 }, { x:1880,y:210 }, { x:2410,y:220 }],
    enemies: [
      { x:530,y:434,w:36,h:36,min:510,max:770,vx:-85 },
      { x:1360,y:434,w:36,h:36,min:1330,max:1570,vx:95 },
      { x:2180,y:434,w:36,h:36,min:2150,max:2600,vx:-110 },
    ],
    spikes: [
      { x: 410, y: 446, w: 72, h: 24 },
      { x: 790, y: 446, w: 60, h: 24 },
      { x: 1210, y: 446, w: 84, h: 24 },
      { x: 2010, y: 446, w: 60, h: 24 },
    ],
    portal: { x:2570,y:390,w:72,h:80 },
  },
  {
    name: "Moonlight Summit",
    width: 3400,
    palette: ["#252a67", "#5066a8", "#b9d6df"],
    spawn: { x: 90, y: 390 },
    platforms: [
      { x:0,y:470,w:350,h:70 }, { x:450,y:470,w:250,h:70 }, { x:800,y:470,w:300,h:70 },
      { x:1200,y:470,w:220,h:70 }, { x:1520,y:470,w:350,h:70 }, { x:1970,y:470,w:260,h:70 },
      { x:2330,y:470,w:310,h:70 }, { x:2740,y:470,w:660,h:70 },
      { x:220,y:340,w:150,h:24 }, { x:470,y:260,w:160,h:24 }, { x:740,y:330,w:170,h:24 },
      { x:980,y:220,w:180,h:24 }, { x:1250,y:320,w:170,h:24 }, { x:1540,y:240,w:200,h:24 },
      { x:1810,y:150,w:180,h:24 }, { x:2080,y:290,w:180,h:24 }, { x:2380,y:210,w:180,h:24 },
      { x:2670,y:330,w:180,h:24 }, { x:2950,y:250,w:180,h:24 }, { x:3200,y:170,w:150,h:24 },
    ],
    stars: [{ x:290,y:300 }, { x:550,y:220 }, { x:825,y:290 }, { x:1070,y:180 }, { x:1335,y:280 }, { x:1640,y:200 }, { x:1900,y:110 }, { x:2160,y:250 }, { x:2470,y:170 }, { x:3275,y:130 }],
    enemies: [
      { x:480,y:434,w:36,h:36,min:460,max:690,vx:90 },
      { x:1540,y:434,w:36,h:36,min:1530,max:1860,vx:-100 },
      { x:2360,y:434,w:36,h:36,min:2340,max:2630,vx:115 },
      { x:2800,y:434,w:36,h:36,min:2750,max:3300,vx:-120 },
    ],
    spikes: [
      { x: 370, y: 446, w: 48, h: 24 },
      { x: 710, y: 446, w: 60, h: 24 },
      { x: 1110, y: 446, w: 72, h: 24 },
      { x: 1880, y: 446, w: 60, h: 24 },
      { x: 2660, y: 446, w: 72, h: 24 },
      { x: 3180, y: 446, w: 48, h: 24 },
    ],
    portal: { x:3290,y:390,w:72,h:80 },
  },
];

function createExtraLevel(number) {
  const themes = [
    ["#376fa8", "#72a8c9", "#d4e4d5"],
    ["#b75f4e", "#d99363", "#f4d18a"],
    ["#292d68", "#596da7", "#b6c8df"],
    ["#41968a", "#78c5a5", "#d4f0bd"],
    ["#7559a5", "#b77cb3", "#f0c4d2"],
    ["#a56e35", "#d7a64e", "#f4df9b"],
    ["#397eac", "#73c2ce", "#c5e8e2"],
    ["#784b71", "#bd6680", "#f2ae91"],
    ["#486349", "#8ba36b", "#d4d69a"],
  ];
  const firstNames = ["Crystal", "Whispering", "Cloud", "Golden", "Frost", "Starlit", "Misty", "Cinder", "Jade"];
  const secondNames = ["Grove", "Canyon", "Harbor", "Garden", "Valley", "Heights", "Crossing", "Hollow", "Ridge"];
  const width = 3000 + (number % 4) * 120;
  const platforms = [];
  const stars = [];
  const enemies = [];
  const spikes = [];
  let groundX = 0;
  let segment = 0;

  while (groundX < width) {
    if (segment > 0) groundX += 70 + ((number + segment * 13) % 3) * 20;
    if (groundX >= width) break;
    const groundWidth = Math.min(width - groundX, 340 + ((number * 7 + segment * 29) % 100));
    platforms.push({ x: groundX, y: 470, w: groundWidth, h: 70 });

    if (segment > 0 && segment % 2 === 0 && groundWidth > 370) {
      enemies.push({
        x: groundX + 80,
        y: 434,
        w: 36,
        h: 36,
        min: groundX + 20,
        max: groundX + groundWidth - 10,
        vx: ((number + segment) % 2 === 0 ? 1 : -1) * (75 + (number % 5) * 8),
      });
    }

    if (segment > 0 && segment % 3 === 0 && groundWidth > 400) {
      spikes.push({ x: groundX + groundWidth - 100, y: 446, w: 48, h: 24 });
    }
    groundX += groundWidth;
    segment += 1;
  }

  const upperPlatformCount = 8;
  for (let i = 0; i < upperPlatformCount; i += 1) {
    const x = 200 + i * ((width - 430) / (upperPlatformCount - 1));
    const y = 300 + ((number * 11 + i * 17) % 5) * 10;
    platforms.push({ x, y, w: 150, h: 22 });
    stars.push({ x: x + 75, y: y + 48 });
  }

  return {
    name: `${firstNames[(number - 4) % firstNames.length]} ${secondNames[Math.floor((number - 4) / firstNames.length) % secondNames.length]}`,
    width,
    palette: themes[(number - 4) % themes.length],
    spawn: { x: 90, y: 390 },
    platforms,
    stars,
    enemies,
    spikes,
    portal: { x: width - 110, y: 390, w: 72, h: 80 },
  };
}

for (let number = 4; number <= 30; number += 1) {
  levels.push(createExtraLevel(number));
}

let platforms = [];
let stars = [];
let enemies = [];
let spikes = [];
let portal = { x:0,y:390,w:72,h:80 };

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function resetPlayer() {
  player.x = player.spawnX;
  player.y = player.spawnY;
  player.vx = 0;
  player.vy = 0;
  world.message = "";
}

function loadLevel(index) {
  world.levelIndex = ((index % levels.length) + levels.length) % levels.length;
  const level = levels[world.levelIndex];
  world.width = level.width;
  world.cameraX = 0;
  world.stars = 0;
  world.totalStars = level.stars.length;
  player.spawnX = level.spawn.x;
  player.spawnY = level.spawn.y;
  platforms = level.platforms.map((platform) => ({ ...platform }));
  stars = level.stars.map((star) => ({ ...star, collected: false }));
  enemies = level.enemies.map((enemy) => ({ ...enemy, alive: true }));
  spikes = level.spikes.map((spike) => ({ ...spike }));
  portal = { ...level.portal };
  player.x = player.spawnX;
  player.y = player.spawnY;
  player.vx = 0;
  player.vy = 0;
  player.vy = 0;
}

function resetGame(index = world.levelIndex) {
  loadLevel(index);
  world.status = "playing";
  world.message = "";
  startScreen.classList.add("hidden");
  chatPanel.classList.add("hidden");
  chatToggle.classList.remove("hidden");
  chatToggle.setAttribute("aria-expanded", "false");
  updateLevelSelection();
}

function showMenu() {
  world.status = "menu";
  keys.left = false;
  keys.right = false;
  menuPanel.scrollTop = 0;
  levelSelect.scrollTop = 0;
  startScreen.classList.remove("hidden");
  chatPanel.classList.add("hidden");
  chatToggle.classList.add("hidden");
  chatToggle.setAttribute("aria-expanded", "false");
}

function advanceLevel() {
  if (world.levelIndex < levels.length - 1) resetGame(world.levelIndex + 1);
  else resetGame(0);
}

function loseLife() {
  resetPlayer();
  world.message = "Try again!";
  setTimeout(() => {
    if (world.status === "playing") world.message = "";
  }, 700);
}

function startJump() {
  if (world.status !== "playing") return;
  if (player.grounded || player.coyote > 0) {
    player.vy = -player.jump;
    player.grounded = false;
    player.coyote = 0;
    chant = chants[Math.floor(Math.random() * chants.length)];
    chantTime = 0.85;
  }
}

window.addEventListener("keydown", (event) => {
  if (event.code === "Escape") {
    event.preventDefault();
    showMenu();
    return;
  }
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "KeyA", "KeyD", "KeyW", "Space"].includes(event.code)) {
    event.preventDefault();
  }
  if (event.code === "ArrowLeft" || event.code === "KeyA") keys.left = true;
  if (event.code === "ArrowRight" || event.code === "KeyD") keys.right = true;
  if (event.code === "ArrowUp" || event.code === "KeyW" || event.code === "Space") startJump();
  if (event.code === "Enter" && world.status !== "playing") {
    if (world.status === "won") advanceLevel();
    else resetGame();
  }
});

window.addEventListener("keyup", (event) => {
  if (event.code === "ArrowLeft" || event.code === "KeyA") keys.left = false;
  if (event.code === "ArrowRight" || event.code === "KeyD") keys.right = false;
});

startButton.addEventListener("click", () => resetGame(world.levelIndex));

function updateLevelSelection() {
  levelSelect.querySelectorAll("[data-level]").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.level) === world.levelIndex);
    button.setAttribute("aria-pressed", String(Number(button.dataset.level) === world.levelIndex));
  });
}

levels.forEach((level, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.level = String(index);
  button.textContent = String(index + 1);
  button.title = level.name;
  button.setAttribute("aria-label", `Play level ${index + 1}: ${level.name}`);
  button.addEventListener("click", () => resetGame(index));
  levelSelect.appendChild(button);
});
updateLevelSelection();

document.querySelectorAll("[data-character]").forEach((button) => {
  button.addEventListener("click", () => {
    characterIndex = Number(button.dataset.character);
    document.querySelectorAll("[data-character]").forEach((option) => {
      option.classList.toggle("active", option === button);
    });
  });
});

function bindButton(id, onDown, onUp) {
  const button = document.getElementById(id);
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    onDown();
  });
  button.addEventListener("pointerup", onUp);
  button.addEventListener("pointercancel", onUp);
}

bindButton("leftButton", () => (keys.left = true), () => (keys.left = false));
bindButton("rightButton", () => (keys.right = true), () => (keys.right = false));
bindButton("jumpButton", startJump, () => {});

function closeChat() {
  chatPanel.classList.add("hidden");
  chatToggle.setAttribute("aria-expanded", "false");
  chatToggle.focus();
}

chatToggle.addEventListener("click", () => {
  const isOpening = chatPanel.classList.contains("hidden");
  chatPanel.classList.toggle("hidden", !isOpening);
  chatToggle.setAttribute("aria-expanded", String(isOpening));
  if (isOpening) chatInput.focus();
});

document.getElementById("chatClose").addEventListener("click", closeChat);

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;
  const entry = document.createElement("p");
  entry.textContent = `You: ${message}`;
  chatMessages.appendChild(entry);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  chatInput.value = "";
  chatInput.focus();
});

let lastTime = performance.now();

function update(dt) {
  if (world.status !== "playing") return;
  if (chantTime > 0) chantTime -= dt;
  if (chantTime <= 0) chant = "";

  const direction = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  if (direction !== 0) {
    player.vx += direction * player.speed * 8 * dt;
    player.vx = Math.max(-player.speed, Math.min(player.speed, player.vx));
    player.facing = direction;
  } else {
    player.vx *= Math.pow(0.001, dt);
  }

  player.vy += 1500 * dt;
  player.vy = Math.min(player.vy, 900);

  player.x += player.vx * dt;
  player.x = Math.max(0, Math.min(world.width - player.w, player.x));

  for (const platform of platforms) {
    if (!rectsOverlap(player, platform)) continue;
    if (player.vx > 0) player.x = platform.x - player.w;
    else if (player.vx < 0) player.x = platform.x + platform.w;
  }

  player.y += player.vy * dt;
  player.grounded = false;
  for (const platform of platforms) {
    if (!rectsOverlap(player, platform)) continue;
    if (player.vy >= 0) {
      player.y = platform.y - player.h;
      player.vy = 0;
      player.grounded = true;
    } else {
      player.y = platform.y + platform.h;
      player.vy = 0;
    }
  }

  player.coyote = player.grounded ? 0.1 : Math.max(0, player.coyote - dt);

  for (const star of stars) {
    if (star.collected) continue;
    const dx = player.x + player.w / 2 - star.x;
    const dy = player.y + player.h / 2 - star.y;
    if (Math.sqrt(dx * dx + dy * dy) < 38) {
      star.collected = true;
      world.stars += 1;
    }
  }

  for (const enemy of enemies) {
    if (!enemy.alive) continue;
    enemy.x += enemy.vx * dt;
    if (enemy.x < enemy.min || enemy.x + enemy.w > enemy.max) {
      enemy.vx *= -1;
      enemy.x = Math.max(enemy.min, Math.min(enemy.max - enemy.w, enemy.x));
    }
    if (rectsOverlap(player, enemy)) {
      const playerBottom = player.y + player.h;
      const stompHit = player.vy > 120 && playerBottom - enemy.y < 20;
      if (stompHit) {
        enemy.alive = false;
        player.y = enemy.y - player.h;
        player.vy = -480;
        chant = "Boing!";
        chantTime = 0.85;
      } else {
        loseLife();
      }
    }
  }

  for (const spike of spikes) {
    const hitBox = {
      x: spike.x + 5,
      y: spike.y + 7,
      w: spike.w - 10,
      h: spike.h - 7,
    };
    if (rectsOverlap(player, hitBox)) loseLife();
  }

  if (player.y > H + 120) loseLife();

  if (world.stars === world.totalStars && rectsOverlap(player, portal)) {
    world.status = "won";
  }

  const targetCamera = player.x - W * 0.38;
  world.cameraX += (targetCamera - world.cameraX) * Math.min(1, dt * 5);
  world.cameraX = Math.max(0, Math.min(world.width - W, world.cameraX));
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function drawBackground() {
  const palette = levels[world.levelIndex].palette;
  const gradient = ctx.createLinearGradient(0, 0, 0, H);
  gradient.addColorStop(0, palette[0]);
  gradient.addColorStop(0.55, palette[1]);
  gradient.addColorStop(1, palette[2]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
  for (let i = 0; i < 18; i += 1) {
    const x = ((i * 193 - world.cameraX * 0.12) % (W + 160)) - 80;
    const y = 55 + (i * 67) % 220;
    ctx.beginPath();
    ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "rgba(70, 116, 133, 0.16)";
  for (let i = 0; i < 8; i += 1) {
    const x = i * 390 - (world.cameraX * 0.25) % 390;
    ctx.beginPath();
    ctx.moveTo(x - 160, 470);
    ctx.lineTo(x, 310 - (i % 2) * 40);
    ctx.lineTo(x + 180, 470);
    ctx.fill();
  }
}

function drawPlatform(platform) {
  ctx.fillStyle = "#4f8f66";
  ctx.fillRect(platform.x - world.cameraX, platform.y, platform.w, platform.h);
  ctx.fillStyle = "#78bb75";
  ctx.fillRect(platform.x - world.cameraX, platform.y, platform.w, 10);
  ctx.fillStyle = "#2f684c";
  ctx.fillRect(platform.x - world.cameraX, platform.y + platform.h - 8, platform.w, 8);
}

function drawStar(star, time) {
  if (star.collected) return;
  const x = star.x - world.cameraX;
  const y = star.y + Math.sin(time * 3 + star.x) * 5;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(time * 0.8);
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + i * Math.PI / 5;
    const radius = i % 2 === 0 ? 16 : 7;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = "#ffd66b";
  ctx.shadowColor = "#fff4ad";
  ctx.shadowBlur = 16;
  ctx.fill();
  ctx.restore();
}

function drawPlayer() {
  const selected = characters[characterIndex];
  const x = player.x - world.cameraX;
  const y = player.y;
  ctx.save();
  ctx.translate(x + player.w / 2, y + player.h / 2);
  ctx.scale(player.facing, 1);
  ctx.translate(-player.w / 2, -player.h / 2);

  ctx.fillStyle = "#17233e";
  ctx.fillRect(4, 28, 10, 18);
  ctx.fillRect(24, 28, 10, 18);

  ctx.fillStyle = selected.shirt;
  roundRect(3, 12, 32, 24, 8);

  ctx.fillStyle = selected.scarf;
  ctx.fillRect(4, 17, 30, 5);

  ctx.fillStyle = "#ffd5b8";
  roundRect(7, 0, 24, 20, 8);
  ctx.fillStyle = "#17233e";
  ctx.fillRect(15, 7, 4, 4);
  ctx.fillRect(25, 7, 4, 4);
  ctx.restore();

  if (chant) {
    ctx.save();
    ctx.font = "900 16px Inter, sans-serif";
    const textWidth = ctx.measureText(chant).width;
    const bubbleX = x + player.w / 2 - textWidth / 2 - 10;
    const bubbleY = y - 42;
    ctx.fillStyle = "rgba(8, 23, 48, 0.88)";
    roundRect(bubbleX, bubbleY, textWidth + 20, 30, 15);
    ctx.fillStyle = "#fff";
    ctx.fillText(chant, bubbleX + 10, bubbleY + 21);
    ctx.restore();
  }
}

function drawEnemy(enemy) {
  if (!enemy.alive) return;
  const x = enemy.x - world.cameraX;
  ctx.fillStyle = "#4d2d57";
  ctx.beginPath();
  ctx.arc(x + 18, enemy.y + 18, 18, Math.PI, 0);
  ctx.lineTo(x + 36, enemy.y + 36);
  ctx.lineTo(x, enemy.y + 36);
  ctx.fill();
  ctx.fillStyle = "#ffd66b";
  ctx.fillRect(x + 8, enemy.y + 16, 5, 5);
  ctx.fillRect(x + 23, enemy.y + 16, 5, 5);
}

function drawSpikes(spike) {
  const x = spike.x - world.cameraX;
  const count = Math.max(2, Math.floor(spike.w / 18));
  const spikeWidth = spike.w / count;
  ctx.fillStyle = "#d9e7f2";
  ctx.strokeStyle = "#71879a";
  ctx.lineWidth = 2;
  for (let i = 0; i < count; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + i * spikeWidth, spike.y + spike.h);
    ctx.lineTo(x + i * spikeWidth + spikeWidth / 2, spike.y);
    ctx.lineTo(x + (i + 1) * spikeWidth, spike.y + spike.h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function drawPortal(time) {
  const x = portal.x - world.cameraX;
  ctx.save();
  ctx.translate(x + portal.w / 2, portal.y + portal.h / 2);
  ctx.scale(1, 1);
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 38, 0, 0, Math.PI * 2);
  ctx.fillStyle = world.stars === world.totalStars ? "#9df3e4" : "#6b7b98";
  ctx.shadowColor = world.stars === world.totalStars ? "#75ffe2" : "transparent";
  ctx.shadowBlur = 24;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.8)";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();
}

function drawHud() {
  ctx.fillStyle = "rgba(8, 23, 48, 0.78)";
  roundRect(18, 18, 210, 50, 25);

  ctx.fillStyle = "#ffd66b";
  ctx.beginPath();
  ctx.moveTo(48, 30);
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + i * Math.PI / 5;
    const radius = i % 2 === 0 ? 11 : 5;
    ctx.lineTo(48 + Math.cos(angle) * radius, 44 + Math.sin(angle) * radius);
  }
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#fff";
  ctx.font = "800 20px Inter, sans-serif";
  ctx.fillText(`${world.stars} / ${world.totalStars}`, 70, 51);
  ctx.font = "700 13px Inter, sans-serif";
  ctx.fillStyle = "#cbd9ef";
  ctx.fillText(`${world.levelIndex + 1}. ${levels[world.levelIndex].name}`, 132, 47);

  if (world.message) {
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff";
    ctx.font = "900 24px Inter, sans-serif";
    ctx.fillText(world.message, W / 2, 60);
    ctx.textAlign = "left";
  }
}

function drawEndScreen() {
  ctx.fillStyle = "rgba(5, 14, 32, 0.72)";
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff";
  ctx.font = "900 64px Inter, sans-serif";
  const isFinalLevel = world.levelIndex === levels.length - 1;
  ctx.fillText(isFinalLevel ? "ALL LEVELS COMPLETE!" : "LEVEL COMPLETE!", W / 2, 230);
  ctx.fillStyle = "#cbd9ef";
  ctx.font = "700 22px Inter, sans-serif";
  ctx.fillText(isFinalLevel ? "Press Enter or tap to return to Level 1" : "Press Enter or tap for the next level", W / 2, 285);

  ctx.fillStyle = "#ffd66b";
  ctx.font = "900 24px Inter, sans-serif";
  ctx.fillText(`Stars collected: ${world.stars}`, W / 2, 330);
  ctx.textAlign = "left";
}

function draw(time) {
  drawBackground();
  ctx.save();
  for (const platform of platforms) drawPlatform(platform);
  for (const star of stars) drawStar(star, time);
  for (const enemy of enemies) drawEnemy(enemy);
  for (const spike of spikes) drawSpikes(spike);
  drawPortal(time);
  drawPlayer();
  ctx.restore();
  drawHud();
  if (world.status === "won") drawEndScreen();
}

function loop(now) {
  const dt = Math.min((now - lastTime) / 1000, 1 / 30);
  lastTime = now;
  update(dt);
  draw(now / 1000);
  requestAnimationFrame(loop);
}

canvas.addEventListener("pointerdown", () => {
  if (world.status === "won") advanceLevel();
});

loadLevel(0);
showMenu();
requestAnimationFrame(loop);
