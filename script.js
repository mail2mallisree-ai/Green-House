const navItems = document.querySelectorAll(".nav-item");
const pageTitle = document.getElementById("pageTitle");
const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const toast = document.getElementById("toast");
const addDevice = document.getElementById("addDevice");
const greenhouseCanvas = document.getElementById("greenhouseCanvas");
const cropStatusGrid = document.getElementById("cropStatusGrid");
const cropCount = document.getElementById("cropCount");
const lightControl = document.getElementById("lightControl");
const waterControl = document.getElementById("waterControl");
const temperatureControl = document.getElementById("temperatureControl");
const lightControlValue = document.getElementById("lightControlValue");
const waterControlValue = document.getElementById("waterControlValue");
const temperatureControlValue = document.getElementById("temperatureControlValue");
const temperatureValue = document.getElementById("temperatureValue");
const soilMoistureValue = document.getElementById("soilMoistureValue");
const lightLevelValue = document.getElementById("lightLevelValue");
const environmentSummary = document.getElementById("environmentSummary");
const temperatureTrend = document.getElementById("temperatureTrend");
const soilMoistureTrend = document.getElementById("soilMoistureTrend");
const lightLevelTrend = document.getElementById("lightLevelTrend");
const gameHudLevel = document.getElementById("gameHudLevel");
const gameHudScore = document.getElementById("gameHudScore");
const gameHudRemainingTime = document.getElementById("gameHudRemainingTime");
const gameHudCropHealth = document.getElementById("gameHudCropHealth");
const gameHudCropHealthDetail = document.getElementById("gameHudCropHealthDetail");
const gameHudCropHealthTrack = document.getElementById("gameHudCropHealthTrack");
const gameHudCropHealthBar = document.getElementById("gameHudCropHealthBar");
const gameHudProgressLabel = document.getElementById("gameHudProgressLabel");
const gameHudProgressText = document.getElementById("gameHudProgressText");
const gameHudProgressTrack = document.getElementById("gameHudProgressTrack");
const gameHudProgressBar = document.getElementById("gameHudProgressBar");
const gameHudProgressDetail = document.getElementById("gameHudProgressDetail");
const levelOnePanel = document.querySelector(".level-one-panel");
const levelTwoButton = document.getElementById("levelTwoButton");
const levelObjectiveText = document.getElementById("levelObjectiveText");
const objectiveProgressText = document.getElementById("objectiveProgressText");
const objectiveProgressBar = document.getElementById("objectiveProgressBar");
const levelTwoPanel = document.getElementById("levelTwoPanel");
const levelOneReturnButton = document.getElementById("levelOneReturnButton");
const levelTwoStatus = document.getElementById("levelTwoStatus");
const levelTwoResult = document.getElementById("levelTwoResult");
const levelTwoResultMark = document.getElementById("levelTwoResultMark");
const levelTwoResultHeading = document.getElementById("levelTwoResultHeading");
const levelTwoResultMessage = document.getElementById("levelTwoResultMessage");
const hazardPhaseLabel = document.getElementById("hazardPhaseLabel");
const activeHazardList = document.getElementById("activeHazardList");
const waterReserveValue = document.getElementById("waterReserveValue");
const waterReserveBar = document.getElementById("waterReserveBar");
const energyReserveValue = document.getElementById("energyReserveValue");
const energyReserveBar = document.getElementById("energyReserveBar");
const levelTwoStartButton = document.getElementById("levelTwoStartButton");
const levelTwoRestartButton = document.getElementById("levelTwoRestartButton");
const levelTwoControlsButton = document.getElementById("levelTwoControlsButton");
const levelOneProgress = { adjustedControls: new Set(), unlocked: false };
const gameScore = { points: 0 };
const levelTwoState = {
  started: false,
  active: false,
  complete: false,
  failed: false,
  elapsed: 0,
  duration: 60,
  phaseDuration: 12,
  phaseIndex: -1,
  water: 100,
  energy: 100,
  currentHazards: [],
  cropSnapshot: null,
  scoreSnapshot: null,
  failedCropName: null,
  lastUiUpdate: 0
};
const levelTwoHazards = {
  heatwave: {
    name: "Heatwave",
    type: "heat",
    description: "Temperature +5°C · light +2k lux · soil dries by 12%",
    temperature: 5,
    light: 2,
    moisture: -12,
    waterDrain: .02,
    energyDrain: .05
  },
  drought: {
    name: "Drought",
    type: "heat",
    description: "Temperature +2°C · soil dries by 22% · water use rises",
    temperature: 2,
    light: .5,
    moisture: -22,
    waterDrain: .12,
    energyDrain: .01
  },
  coldFront: {
    name: "Cold front",
    type: "cold",
    description: "Temperature -6°C · heating demand rises",
    temperature: -6,
    light: 0,
    moisture: 4,
    waterDrain: 0,
    energyDrain: .12
  },
  overcast: {
    name: "Overcast skies",
    type: "overcast",
    description: "Light -3k lux · soil stays damp",
    temperature: -1,
    light: -3,
    moisture: 5,
    waterDrain: 0,
    energyDrain: .03
  }
};
const levelTwoHazardPatterns = [
  { label: "Pattern 1 of 5", hazards: ["heatwave"] },
  { label: "Pattern 2 of 5", hazards: ["heatwave", "drought"] },
  { label: "Pattern 3 of 5", hazards: ["coldFront", "overcast"] },
  { label: "Pattern 4 of 5", hazards: ["coldFront", "drought"] },
  { label: "Pattern 5 of 5", hazards: ["heatwave", "overcast"] }
];

try {
  levelOneProgress.unlocked = window.localStorage.getItem("green-house-level-2-unlocked") === "true";
} catch (error) {
  console.error("Could not restore the Level 2 unlock state.", error);
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((navItem) => navItem.classList.remove("active"));
    item.classList.add("active");

    const section = item.dataset.section;
    if (section && section !== "Overview") {
      pageTitle.textContent = section;
    } else {
      pageTitle.textContent = "Good morning, Alex";
    }
    sidebar.classList.remove("open");
  });
});

menuButton.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

addDevice.addEventListener("click", () => {
  toast.textContent = "Device setup started";
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2400);
});

document.querySelectorAll(".text-button, .icon-button").forEach((button) => {
  button.addEventListener("click", () => {
    toast.textContent = button.classList.contains("icon-button")
      ? "No new notifications"
      : "Opening all devices";
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2400);
  });
});

const dateElement = document.getElementById("currentDate");
const now = new Date();
dateElement.textContent = now
  .toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
  .toUpperCase();

const greenhouseContext = greenhouseCanvas.getContext("2d");
const greenhouseMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const greenhouseScene = { width: 1000, height: 400 };
const greenhouseBackgroundCanvas = document.createElement("canvas");
greenhouseBackgroundCanvas.width = greenhouseScene.width;
greenhouseBackgroundCanvas.height = greenhouseScene.height;
const greenhouseBackgroundContext = greenhouseBackgroundCanvas.getContext("2d");
const greenhouseEnvironment = { light: 8.2, moisture: 42, temperature: 24.8 };
const greenhouseControlSettings = { light: 8.2, moisture: 42, temperature: 24.8 };
const greenhouseBeds = [
  { x: 218, y: 297, w: 215, h: 42, plantSize: 54, count: 5 },
  { x: 460, y: 290, w: 220, h: 50, plantSize: 66, count: 5 },
  { x: 702, y: 297, w: 106, h: 42, plantSize: 53, count: 3 }
];
const cropProfiles = [
  { name: "Butterhead", health: 94, growth: 73, requirements: { temperature: [16, 22], light: [5, 8], moisture: [55, 75] } },
  { name: "Romaine", health: 86, growth: 48, requirements: { temperature: [15, 24], light: [6, 10], moisture: [45, 65] } },
  { name: "Basil", health: 69, growth: 31, requirements: { temperature: [20, 30], light: [7, 12], moisture: [40, 60] } },
  { name: "Spinach", health: 91, growth: 84, requirements: { temperature: [12, 20], light: [4, 8], moisture: [50, 70] } },
  { name: "Kale", health: 78, growth: 58, requirements: { temperature: [13, 22], light: [5, 9], moisture: [45, 65] } },
  { name: "Cherry tomato", health: 96, growth: 66, requirements: { temperature: [20, 28], light: [8, 12], moisture: [50, 70] } },
  { name: "Sweet pepper", health: 82, growth: 39, requirements: { temperature: [20, 30], light: [7, 11], moisture: [45, 65] } },
  { name: "Cucumber", health: 72, growth: 22, requirements: { temperature: [20, 28], light: [7, 11], moisture: [60, 80] } },
  { name: "Green bean", health: 89, growth: 91, requirements: { temperature: [18, 28], light: [6, 10], moisture: [45, 65] } },
  { name: "Zucchini", health: 49, growth: 52, requirements: { temperature: [18, 28], light: [6, 10], moisture: [50, 70] } },
  { name: "Mint", health: 93, growth: 77, requirements: { temperature: [15, 24], light: [4, 8], moisture: [55, 75] } },
  { name: "Arugula", health: 76, growth: 44, requirements: { temperature: [12, 22], light: [4, 8], moisture: [45, 65] } },
  { name: "Coriander", health: 88, growth: 18, requirements: { temperature: [15, 25], light: [5, 9], moisture: [45, 65] } }
];
let nextCropProfile = 0;
const greenhouseCrops = greenhouseBeds.flatMap((bed, bedIndex) =>
  Array.from({ length: bed.count }, (_, plantIndex) => {
    const profile = cropProfiles[nextCropProfile];
    const crop = {
      id: `crop-${nextCropProfile + 1}`,
      name: profile.name,
      zone: `Zone ${String.fromCharCode(65 + bedIndex)}`,
      health: profile.health,
      growth: profile.growth,
      growthRate: .018,
      requirements: profile.requirements,
      x: bed.x + 24 + plantIndex * ((bed.w - 48) / Math.max(1, bed.count - 1)),
      y: bed.y + 10,
      baseSize: bed.plantSize * (1 - (Math.abs(plantIndex - (bed.count - 1) / 2) * .08))
    };
    nextCropProfile += 1;
    return crop;
  })
);
const cropById = new Map(greenhouseCrops.map((crop) => [crop.id, crop]));
const cropCardsById = new Map();
const greenhouseKeys = new Set();
let selectedCropId = null;
const greenhousePlayer = {
  x: 160,
  y: 374,
  width: 24,
  height: 49,
  speed: 175,
  facing: "down",
  walking: false,
  walkPhase: 0
};

function getCropStage(growth) {
  if (growth < 30) return "Seedling";
  if (growth < 70) return "Growing";
  if (growth < 100) return "Maturing";
  return "Mature";
}

function getCropPlantSize(crop) {
  return crop.baseSize * (.5 + crop.growth / 200);
}

function getCropHealthStatus(health) {
  if (health < 55) return "Needs care";
  if (health < 75) return "Fair";
  return "Healthy";
}

function getCropEnvironmentFit(crop) {
  const readings = [
    { value: greenhouseEnvironment.temperature, range: crop.requirements.temperature, tolerance: 6 },
    { value: greenhouseEnvironment.light, range: crop.requirements.light, tolerance: 4 },
    { value: greenhouseEnvironment.moisture, range: crop.requirements.moisture, tolerance: 25 }
  ];
  const scores = readings.map(({ value, range, tolerance }) => {
    if (value >= range[0] && value <= range[1]) return 100;
    const distance = value < range[0] ? range[0] - value : value - range[1];
    return Math.max(0, 100 - distance / tolerance * 100);
  });

  crop.environmentInRange = readings.every(({ value, range }) => value >= range[0] && value <= range[1]);
  return Math.round(scores.reduce((total, score) => total + score, 0) / scores.length);
}

function getCropRequirementsText(crop) {
  const { temperature, light, moisture } = crop.requirements;
  return `Ideal: ${temperature[0]}–${temperature[1]}°C · ${light[0]}–${light[1]}k lux · ${moisture[0]}–${moisture[1]}% soil`;
}

function refreshCropCard(card, crop) {
  const growthPercent = Math.floor(crop.growth);
  const healthPercent = Math.round(crop.health);
  const healthStatus = getCropHealthStatus(crop.health);
  const environmentFit = crop.environmentFit;
  card.querySelector(".crop-stage").textContent = getCropStage(crop.growth);
  card.querySelector(".crop-growth-value").textContent = `${growthPercent}%`;
  card.querySelector(".crop-growth-track i").style.setProperty("--value", `${growthPercent}%`);
  card.querySelector(".crop-requirements").textContent = getCropRequirementsText(crop);
  card.querySelector(".crop-fit-value").textContent = `${environmentFit}%`;
  card.querySelector(".fit-track i").style.setProperty("--value", `${environmentFit}%`);
  card.querySelector(".crop-health-value").textContent = `${healthPercent}%`;
  card.querySelector(".crop-health-track i").style.setProperty("--value", `${healthPercent}%`);
  card.querySelector(".crop-health-label").textContent = healthStatus;
  card.classList.toggle("health-fair", healthStatus === "Fair");
  card.classList.toggle("health-poor", healthStatus === "Needs care");
  card.classList.toggle("fit-low", environmentFit < 70);
  card.classList.toggle("selected", crop.id === selectedCropId);
  card.setAttribute(
    "aria-label",
    `${crop.name}, ${crop.zone}, ${getCropStage(crop.growth)}, ${growthPercent}% grown, ${healthPercent}% health, ${healthStatus}, environmental fit ${environmentFit}%, ${getCropRequirementsText(crop)}`
  );
  card.setAttribute("aria-pressed", crop.id === selectedCropId ? "true" : "false");
}

function createCropCard(crop, index) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "crop-status-card";
  card.dataset.cropId = crop.id;
  card.innerHTML = `
    <span class="crop-card-title">
      <span class="crop-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="crop-card-name"><strong></strong><small></small></span>
    </span>
    <span class="crop-card-growth"><span class="crop-stage"></span><strong class="crop-growth-value"></strong></span>
    <span class="crop-growth-track"><i></i></span>
    <span class="crop-requirements"></span>
    <span class="crop-card-fit"><span>Environment fit</span><strong class="crop-fit-value"></strong></span>
    <span class="fit-track"><i></i></span>
    <span class="crop-card-health">
      <span class="crop-health-label"></span>
      <span class="crop-health-track"><i></i></span>
      <strong class="crop-health-value"></strong>
    </span>`;
  card.querySelector(".crop-card-name strong").textContent = crop.name;
  card.querySelector(".crop-card-name small").textContent = crop.zone;
  refreshCropCard(card, crop);
  return card;
}

function renderCropStatusCards() {
  cropCount.textContent = `${greenhouseCrops.length} crops monitored`;
  const fragment = document.createDocumentFragment();
  cropCardsById.clear();
  greenhouseCrops.forEach((crop, index) => {
    const card = createCropCard(crop, index);
    cropCardsById.set(crop.id, card);
    fragment.appendChild(card);
  });
  cropStatusGrid.replaceChildren(fragment);
}

function updateLevelOneProgress() {
  const adjustedCount = levelOneProgress.adjustedControls.size;
  const thrivingCount = greenhouseCrops.filter((crop) => crop.environmentFit >= 80).length;
  const thrivingTarget = Math.min(thrivingCount, 3);
  const progressPercent = (adjustedCount + thrivingTarget) / 6 * 100;
  const completed = adjustedCount === 3 && thrivingCount >= 3;

  objectiveProgressText.textContent = `${adjustedCount} / 3 controls adjusted · ${thrivingTarget} / 3 crops thriving`;
  objectiveProgressBar.style.width = `${progressPercent}%`;
  levelOnePanel.classList.toggle("complete", completed || levelOneProgress.unlocked);

  if (completed && !levelOneProgress.unlocked) {
    gameScore.points += 250;
    levelOneProgress.unlocked = true;
    try {
      window.localStorage.setItem("green-house-level-2-unlocked", "true");
    } catch (error) {
      console.error("Could not save the Level 2 unlock state.", error);
    }
  }

  if (levelOneProgress.unlocked) {
    levelObjectiveText.textContent = "Objective complete — you balanced the greenhouse for multiple crops";
    objectiveProgressText.textContent = "Level 1 complete · Level 2 unlocked";
    objectiveProgressBar.style.width = "100%";
    levelTwoButton.disabled = false;
    levelTwoButton.classList.add("unlocked");
    levelTwoButton.innerHTML = 'Play Level 2 <span aria-hidden="true">→</span>';
    levelTwoButton.setAttribute("aria-label", "Play Level 2");
    levelOnePanel.classList.add("complete");
  }
  renderGameHud();
}

function formatChallengeTime(seconds) {
  const remaining = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(remaining / 60);
  const secondsPart = remaining % 60;
  return `${String(minutes).padStart(2, "0")}:${String(secondsPart).padStart(2, "0")}`;
}

function renderGameHud() {
  const isLevelTwo = !levelTwoPanel.hidden;
  const averageHealth = greenhouseCrops.reduce((total, crop) => total + crop.health, 0) / greenhouseCrops.length;
  const lowestHealth = Math.min(...greenhouseCrops.map((crop) => crop.health));
  const roundedHealth = Math.round(averageHealth);
  const progress = isLevelTwo
    ? levelTwoState.elapsed / levelTwoState.duration * 100
    : levelOneProgress.unlocked
      ? 100
      : (levelOneProgress.adjustedControls.size
        + Math.min(greenhouseCrops.filter((crop) => crop.environmentFit >= 80).length, 3)) / 6 * 100;
  const roundedProgress = Math.min(100, Math.round(progress));

  gameHudLevel.textContent = isLevelTwo ? "Level 2" : "Level 1";
  gameHudScore.textContent = Math.floor(gameScore.points).toLocaleString();
  gameHudRemainingTime.textContent = isLevelTwo
    ? formatChallengeTime(levelTwoState.duration - levelTwoState.elapsed)
    : "No limit";
  gameHudRemainingTime.setAttribute(
    "aria-label",
    isLevelTwo ? `${formatChallengeTime(levelTwoState.duration - levelTwoState.elapsed)} remaining` : "No time limit"
  );
  gameHudCropHealth.textContent = String(roundedHealth);
  gameHudCropHealthDetail.textContent = `Lowest crop: ${Math.round(lowestHealth)}%`;
  gameHudCropHealthTrack.setAttribute("aria-valuenow", String(roundedHealth));
  gameHudCropHealthBar.style.width = `${roundedHealth}%`;
  gameHudCropHealthTrack.parentElement.parentElement.classList.toggle("crop-health-warning", lowestHealth < 55);
  gameHudProgressLabel.textContent = isLevelTwo ? "Level 2 survival progress" : "Level 1 objective progress";
  gameHudProgressText.textContent = `${roundedProgress}%`;
  gameHudProgressTrack.setAttribute("aria-valuenow", String(roundedProgress));
  gameHudProgressBar.style.width = `${roundedProgress}%`;

  if (isLevelTwo) {
    gameHudProgressDetail.textContent = levelTwoState.complete
      ? "Level complete · all 13 crops survived"
      : levelTwoState.failed
        ? `Failed after ${Math.floor(levelTwoState.elapsed)}s · ${levelTwoState.failedCropName || "A crop"} reached critical health`
        : `${Math.floor(levelTwoState.elapsed)}s survived · protect all 13 crops`;
  } else if (levelOneProgress.unlocked) {
    gameHudProgressDetail.textContent = "Level 1 complete · Level 2 unlocked";
  } else {
    const thrivingCount = greenhouseCrops.filter((crop) => crop.environmentFit >= 80).length;
    gameHudProgressDetail.textContent = `${levelOneProgress.adjustedControls.size}/3 controls adjusted · ${Math.min(thrivingCount, 3)}/3 crops thriving`;
  }
}

function getHazardEffects() {
  return levelTwoState.currentHazards.reduce((effects, hazardId) => {
    const hazard = levelTwoHazards[hazardId];
    effects.temperature += hazard.temperature;
    effects.light += hazard.light;
    effects.moisture += hazard.moisture;
    effects.waterDrain += hazard.waterDrain;
    effects.energyDrain += hazard.energyDrain;
    return effects;
  }, { temperature: 0, light: 0, moisture: 0, waterDrain: 0, energyDrain: 0 });
}

function applyGreenhouseConditions() {
  const hazards = levelTwoState.active ? getHazardEffects() : {
    temperature: 0,
    light: 0,
    moisture: 0,
    waterDrain: 0,
    energyDrain: 0
  };
  const energyFraction = levelTwoState.active ? levelTwoState.energy / 100 : 1;
  const waterFraction = levelTwoState.active ? levelTwoState.water / 100 : 1;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  greenhouseEnvironment.light = clamp(
    greenhouseControlSettings.light * (.65 + .35 * energyFraction)
      - (1 - energyFraction) * 2.5
      + hazards.light,
    0,
    14
  );
  greenhouseEnvironment.moisture = clamp(
    greenhouseControlSettings.moisture + hazards.moisture - (1 - waterFraction) * 18,
    0,
    100
  );
  greenhouseEnvironment.temperature = clamp(
    20 + (greenhouseControlSettings.temperature - 20) * (.65 + .35 * energyFraction) + hazards.temperature,
    10,
    40
  );

  greenhouseCrops.forEach((crop) => {
    crop.environmentFit = getCropEnvironmentFit(crop);
  });
}

function refreshEnvironmentReadings(refreshCropCards) {
  lightLevelValue.textContent = greenhouseEnvironment.light.toFixed(1);
  soilMoistureValue.textContent = `${Math.round(greenhouseEnvironment.moisture)}`;
  temperatureValue.textContent = greenhouseEnvironment.temperature.toFixed(1);

  if (refreshCropCards) {
    greenhouseCrops.forEach((crop) => {
      const card = cropCardsById.get(crop.id);
      if (card) refreshCropCard(card, crop);
    });
  }

  const cropsInRange = greenhouseCrops.filter((crop) => crop.environmentInRange).length;
  environmentSummary.textContent = `${cropsInRange} / ${greenhouseCrops.length} crops in range`;
  updateLevelOneProgress();
}

function refreshGreenhouseConditions(markAdjusted = false) {
  greenhouseControlSettings.light = Number(lightControl.value);
  greenhouseControlSettings.moisture = Number(waterControl.value);
  greenhouseControlSettings.temperature = Number(temperatureControl.value);

  lightControlValue.textContent = `${greenhouseControlSettings.light.toFixed(1)}k lux`;
  waterControlValue.textContent = `${Math.round(greenhouseControlSettings.moisture)}%`;
  temperatureControlValue.textContent = `${greenhouseControlSettings.temperature.toFixed(1)}°C`;

  if (markAdjusted) {
    [temperatureTrend, soilMoistureTrend, lightLevelTrend].forEach((trend) => {
      trend.textContent = "Adjusted manually";
      trend.classList.remove("positive", "negative");
      trend.classList.add("neutral");
    });
  }

  applyGreenhouseConditions();
  refreshEnvironmentReadings(true);
}

function selectCrop(cropId) {
  if (selectedCropId === cropId) return;

  const previousCrop = cropById.get(selectedCropId);
  const previousCard = cropCardsById.get(selectedCropId);
  selectedCropId = cropId;
  if (previousCrop && previousCard) refreshCropCard(previousCard, previousCrop);

  const crop = cropById.get(cropId);
  const card = cropCardsById.get(cropId);
  if (crop && card) refreshCropCard(card, crop);
}

function playerCollidesAt(x, y) {
  const playerBounds = {
    left: x - greenhousePlayer.width / 2,
    right: x + greenhousePlayer.width / 2,
    top: y - greenhousePlayer.height,
    bottom: y - 3
  };

  if (playerBounds.left < 140 || playerBounds.right > 860 || playerBounds.top < 286 || playerBounds.bottom > 390) {
    return true;
  }

  return greenhouseBeds.some((bed) => {
    const obstacle = {
      left: bed.x + 5,
      right: bed.x + bed.w - 5,
      top: bed.y - bed.plantSize * .82,
      bottom: bed.y + bed.h
    };

    return playerBounds.left < obstacle.right
      && playerBounds.right > obstacle.left
      && playerBounds.top < obstacle.bottom
      && playerBounds.bottom > obstacle.top;
  });
}

function updateGreenhousePlayer(deltaTime, timestamp) {
  const horizontal = Number(greenhouseKeys.has("d") || greenhouseKeys.has("arrowright"))
    - Number(greenhouseKeys.has("a") || greenhouseKeys.has("arrowleft"));
  const vertical = Number(greenhouseKeys.has("s") || greenhouseKeys.has("arrowdown"))
    - Number(greenhouseKeys.has("w") || greenhouseKeys.has("arrowup"));
  const magnitude = Math.hypot(horizontal, vertical) || 1;
  const moveX = horizontal / magnitude * greenhousePlayer.speed * deltaTime;
  const moveY = vertical / magnitude * greenhousePlayer.speed * deltaTime;
  let moved = false;

  if (horizontal !== 0) greenhousePlayer.facing = horizontal < 0 ? "left" : "right";
  if (vertical !== 0 && horizontal === 0) greenhousePlayer.facing = vertical < 0 ? "up" : "down";

  if (moveX !== 0 && !playerCollidesAt(greenhousePlayer.x + moveX, greenhousePlayer.y)) {
    greenhousePlayer.x += moveX;
    moved = true;
  }
  if (moveY !== 0 && !playerCollidesAt(greenhousePlayer.x, greenhousePlayer.y + moveY)) {
    greenhousePlayer.y += moveY;
    moved = true;
  }

  greenhousePlayer.walking = moved;
  if (moved) greenhousePlayer.walkPhase = timestamp / 90;
}

function updateCropGrowth(deltaTime) {
  let growthEarned = 0;
  greenhouseCrops.forEach((crop) => {
    const fit = crop.environmentFit / 100;
    const healthTrend = levelTwoState.active
      ? fit >= .8 ? .08 : fit >= .65 ? -.04 : fit >= .45 ? -.22 : -.55
      : fit >= .8 ? .004 : fit >= .55 ? -.006 : -.02;
    crop.health = Math.max(0, Math.min(100, crop.health + healthTrend * deltaTime));

    if (crop.growth < 100) {
      const previousGrowth = crop.growth;
      crop.growth = Math.min(100, crop.growth + crop.growthRate * fit * (crop.health / 100) * deltaTime);
      growthEarned += crop.growth - previousGrowth;
    }
  });
  gameScore.points += growthEarned * 10;
}

function renderActiveHazards() {
  activeHazardList.replaceChildren();

  if (levelTwoState.currentHazards.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "hazard-empty";
    emptyState.textContent = levelTwoState.complete
      ? "The greenhouse is stable. No active hazards."
      : levelTwoState.failed
        ? "A crop reached critical health. Try again with adjusted controls."
        : levelTwoState.started
          ? "Challenge paused. Resume to continue managing conditions."
          : "Start the challenge to reveal incoming conditions.";
    activeHazardList.appendChild(emptyState);
    return;
  }

  levelTwoState.currentHazards.forEach((hazardId) => {
    const hazard = levelTwoHazards[hazardId];
    const card = document.createElement("article");
    const indicator = document.createElement("span");
    const details = document.createElement("div");
    const name = document.createElement("strong");
    const description = document.createElement("p");

    card.className = `hazard-card ${hazard.type}`;
    indicator.className = "hazard-indicator";
    indicator.setAttribute("aria-hidden", "true");
    name.textContent = hazard.name;
    description.textContent = hazard.description;
    details.append(name, description);
    card.append(indicator, details);
    activeHazardList.appendChild(card);
  });
}

function renderLevelTwoStatus() {
  const hasResult = levelTwoState.complete || levelTwoState.failed;
  const phase = levelTwoHazardPatterns[levelTwoState.phaseIndex];
  const phaseRemaining = levelTwoState.phaseIndex < 0
    ? levelTwoState.phaseDuration
    : levelTwoState.phaseDuration - (levelTwoState.elapsed % levelTwoState.phaseDuration);

  hazardPhaseLabel.textContent = levelTwoState.active
    ? `${phase.label} · changes in ${Math.ceil(phaseRemaining)}s`
    : levelTwoState.complete
      ? "Challenge complete"
      : levelTwoState.failed
        ? "Challenge ended"
        : levelTwoState.started
          ? "Challenge paused"
          : "Hazards begin when you start";
  levelTwoStatus.textContent = levelTwoState.active
    ? "Protect every crop · adapt before the next hazard shift."
    : levelTwoState.complete
      ? "All crops survived the changing conditions. Greenhouse protected!"
      : levelTwoState.failed
        ? "A crop reached critical health. Retune the controls and try again."
        : levelTwoState.started
          ? "Challenge paused. Resume when you are ready."
          : "Start the challenge to begin the first hazard pattern.";

  levelTwoResult.hidden = !hasResult;
  levelTwoResult.classList.toggle("win", levelTwoState.complete);
  levelTwoResult.classList.toggle("loss", levelTwoState.failed);
  levelTwoResultMark.textContent = levelTwoState.complete ? "✓" : "!";
  levelTwoResultHeading.textContent = levelTwoState.complete
    ? "Level 2 complete — greenhouse protected!"
    : levelTwoState.failed
      ? "Challenge over — a crop needs recovery."
      : "";
  levelTwoResultMessage.textContent = levelTwoState.complete
    ? "All 13 crops stayed above 25% health through every hazard. Restart Level 2 to play again."
    : levelTwoState.failed
      ? `${levelTwoState.failedCropName || "A crop"} reached 25% health. Adjust the controls, then restart the challenge.`
      : "";

  waterReserveValue.textContent = `${Math.round(levelTwoState.water)}%`;
  waterReserveBar.style.width = `${levelTwoState.water}%`;
  waterReserveBar.parentElement.parentElement.classList.toggle("low", levelTwoState.water < 45);
  waterReserveBar.parentElement.parentElement.classList.toggle("critical", levelTwoState.water < 20);
  energyReserveValue.textContent = `${Math.round(levelTwoState.energy)}%`;
  energyReserveBar.style.width = `${levelTwoState.energy}%`;
  energyReserveBar.parentElement.parentElement.classList.toggle("low", levelTwoState.energy < 45);
  energyReserveBar.parentElement.parentElement.classList.toggle("critical", levelTwoState.energy < 20);
  levelTwoStartButton.disabled = levelTwoState.active || hasResult;
  levelTwoStartButton.textContent = levelTwoState.active
    ? "Challenge in progress"
    : levelTwoState.complete
      ? "Level complete"
      : levelTwoState.failed
        ? "Challenge ended"
        : levelTwoState.started
      ? "Resume challenge"
        : "Start Level 2";
  levelTwoRestartButton.hidden = !levelTwoState.started;
  levelTwoRestartButton.disabled = !levelTwoState.started;

  renderActiveHazards();
  renderGameHud();
}

function updateLevelTwoChallenge(deltaTime) {
  if (!levelTwoState.active) return;

  levelTwoState.elapsed = Math.min(levelTwoState.duration, levelTwoState.elapsed + deltaTime);
  const phaseIndex = Math.min(
    Math.floor(levelTwoState.elapsed / levelTwoState.phaseDuration),
    levelTwoHazardPatterns.length - 1
  );
  const phaseChanged = phaseIndex !== levelTwoState.phaseIndex;
  levelTwoState.phaseIndex = phaseIndex;
  levelTwoState.currentHazards = levelTwoHazardPatterns[phaseIndex].hazards;

  const hazards = getHazardEffects();
  const waterDrain = .18 + Math.max(0, greenhouseControlSettings.moisture - 45) * .018 + hazards.waterDrain;
  const energyDrain = .12
    + greenhouseControlSettings.light * .055
    + Math.abs(greenhouseControlSettings.temperature - 20) * .025
    + hazards.energyDrain;
  levelTwoState.water = Math.max(0, levelTwoState.water - waterDrain * deltaTime);
  levelTwoState.energy = Math.max(0, levelTwoState.energy - energyDrain * deltaTime);

  applyGreenhouseConditions();
  updateCropGrowth(deltaTime);

  const criticalCrop = greenhouseCrops.find((crop) => crop.health <= 25);
  if (criticalCrop) {
    levelTwoState.failed = true;
    levelTwoState.failedCropName = criticalCrop.name;
    levelTwoState.active = false;
  } else if (levelTwoState.elapsed >= levelTwoState.duration) {
    levelTwoState.complete = true;
    levelTwoState.active = false;
    gameScore.points += 500;
  }

  levelTwoState.lastUiUpdate += deltaTime;
  if (phaseChanged || levelTwoState.lastUiUpdate >= .5 || !levelTwoState.active) {
    refreshEnvironmentReadings(true);
    renderLevelTwoStatus();
    levelTwoState.lastUiUpdate = 0;
  }
}

function setLevelTwoPatternFromElapsed() {
  const phaseIndex = Math.min(
    Math.floor(levelTwoState.elapsed / levelTwoState.phaseDuration),
    levelTwoHazardPatterns.length - 1
  );
  levelTwoState.phaseIndex = phaseIndex;
  levelTwoState.currentHazards = levelTwoHazardPatterns[phaseIndex].hazards;
}

function startLevelTwoChallenge() {
  if (levelTwoState.cropSnapshot === null) {
    levelTwoState.cropSnapshot = greenhouseCrops.map((crop) => ({
      health: crop.health,
      growth: crop.growth
    }));
    levelTwoState.scoreSnapshot = gameScore.points;
  } else {
    greenhouseCrops.forEach((crop, index) => {
      crop.health = levelTwoState.cropSnapshot[index].health;
      crop.growth = levelTwoState.cropSnapshot[index].growth;
    });
    gameScore.points = levelTwoState.scoreSnapshot;
  }

  levelTwoState.started = true;
  levelTwoState.active = true;
  levelTwoState.complete = false;
  levelTwoState.failed = false;
  levelTwoState.failedCropName = null;
  levelTwoState.elapsed = 0;
  levelTwoState.water = 100;
  levelTwoState.energy = 100;
  levelTwoState.lastUiUpdate = 0;
  setLevelTwoPatternFromElapsed();
  applyGreenhouseConditions();
  refreshEnvironmentReadings(true);
  renderLevelTwoStatus();
}

function showLevelTwo() {
  if (!levelOneProgress.unlocked) return;

  levelOnePanel.hidden = true;
  levelTwoPanel.hidden = false;
  if (levelTwoState.started && !levelTwoState.active && !levelTwoState.complete && !levelTwoState.failed) {
    levelTwoState.active = true;
    setLevelTwoPatternFromElapsed();
    applyGreenhouseConditions();
    refreshEnvironmentReadings(true);
  }
  renderLevelTwoStatus();
  levelTwoPanel.scrollIntoView({ block: "start", behavior: greenhouseMotionPreference.matches ? "auto" : "smooth" });
}

function showLevelOne() {
  levelTwoState.active = false;
  levelTwoState.currentHazards = [];
  levelTwoPanel.hidden = true;
  levelOnePanel.hidden = false;
  applyGreenhouseConditions();
  refreshEnvironmentReadings(true);
  renderLevelTwoStatus();
  levelOnePanel.scrollIntoView({ block: "start", behavior: greenhouseMotionPreference.matches ? "auto" : "smooth" });
}

function drawGreenhousePlayer(context) {
  const { x, y, facing, walking, walkPhase } = greenhousePlayer;
  const step = walking && !greenhouseMotionPreference.matches ? Math.sin(walkPhase) * 2 : 0;
  const sideFacing = facing === "left" || facing === "right";
  const faceDirection = facing === "left" ? -1 : 1;

  context.save();
  context.translate(x, y);
  context.fillStyle = "rgba(54,75,53,.2)";
  context.beginPath();
  context.ellipse(0, -1, 16, 5, 0, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = "#4e5547";
  context.lineWidth = 5;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(-5, -12);
  context.lineTo(-6 - step, -3);
  context.moveTo(5, -12);
  context.lineTo(6 + step, -3);
  context.stroke();

  context.fillStyle = "#ead6aa";
  context.beginPath();
  context.roundRect(-11, -34, 22, 23, 6);
  context.fill();
  context.fillStyle = "#557c62";
  context.beginPath();
  context.roundRect(-9, -32, 18, 19, 5);
  context.fill();
  context.fillStyle = "#c78e5b";
  context.beginPath();
  context.roundRect(-6, -29, 12, 16, 3);
  context.fill();

  context.fillStyle = "#e7b98c";
  context.beginPath();
  context.arc(0, -41, 8, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#554335";
  context.beginPath();
  context.arc(0, -44, 8, Math.PI, Math.PI * 2);
  context.fill();
  context.fillRect(-8, -44, 16, 4);

  if (facing !== "up") {
    context.fillStyle = "#4c4037";
    context.beginPath();
    context.arc(sideFacing ? faceDirection * 4 : -3, -41, 1, 0, Math.PI * 2);
    context.arc(sideFacing ? faceDirection * 4 : 3, -41, 1, 0, Math.PI * 2);
    context.fill();
  }

  context.restore();
}

function drawLeaf(context, x, y, angle, scale, color) {
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.scale(scale, scale);
  context.beginPath();
  context.moveTo(0, 0);
  context.quadraticCurveTo(-15, -13, -2, -28);
  context.quadraticCurveTo(13, -16, 0, 0);
  context.fillStyle = color;
  context.fill();
  context.beginPath();
  context.moveTo(0, -2);
  context.lineTo(-2, -23);
  context.strokeStyle = "rgba(255,255,255,.48)";
  context.lineWidth = 1;
  context.stroke();
  context.restore();
}

function drawPlant(context, x, y, size, sway, health) {
  const leafColors = health < 55
    ? ["#a1a46b", "#92985d", "#b2b47a", "#9aa367", "#b2b47a"]
    : health < 75
      ? ["#83a36a", "#75965f", "#9ab879", "#7d9f67", "#97b47a"]
      : ["#75a66d", "#64945f", "#8bb77b", "#6e9e67", "#8ab67b"];
  context.save();
  context.translate(x, y);
  context.strokeStyle = "#557b54";
  context.lineWidth = 3;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(0, 0);
  context.quadraticCurveTo(sway * 7, -size * .45, sway * 12, -size);
  context.stroke();

  const topX = sway * 12;
  const topY = -size;
  drawLeaf(context, topX, topY + size * .22, -.9 + sway * .15, size / 38, leafColors[0]);
  drawLeaf(context, topX, topY + size * .37, 1.05 + sway * .12, size / 40, leafColors[1]);
  drawLeaf(context, topX * .68, topY + size * .56, -.85 + sway * .1, size / 47, leafColors[2]);
  drawLeaf(context, topX * .68, topY + size * .69, 1 + sway * .1, size / 48, leafColors[3]);
  drawLeaf(context, topX, topY, -.2, size / 43, leafColors[4]);
  context.restore();
}

function drawGreenhouseBackground() {
  const context = greenhouseBackgroundContext;
  const { width, height } = greenhouseScene;
  context.clearRect(0, 0, width, height);

  const sky = context.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#dcebe7");
  sky.addColorStop(.58, "#eff2df");
  sky.addColorStop(1, "#d2dfc8");
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#c5d9c1";
  context.beginPath();
  context.moveTo(0, 215);
  context.quadraticCurveTo(240, 150, 490, 218);
  context.quadraticCurveTo(760, 150, 1000, 207);
  context.lineTo(1000, 400);
  context.lineTo(0, 400);
  context.closePath();
  context.fill();

  context.fillStyle = "rgba(255,255,255,.22)";
  context.beginPath();
  context.moveTo(115, 91);
  context.lineTo(500, 18);
  context.lineTo(885, 91);
  context.lineTo(850, 304);
  context.lineTo(150, 304);
  context.closePath();
  context.fill();

  context.strokeStyle = "rgba(255,255,255,.72)";
  context.lineWidth = 8;
  context.lineJoin = "round";
  context.beginPath();
  context.moveTo(115, 304);
  context.lineTo(115, 91);
  context.lineTo(500, 18);
  context.lineTo(885, 91);
  context.lineTo(885, 304);
  context.stroke();

  context.strokeStyle = "rgba(116,151,134,.36)";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(500, 18);
  context.lineTo(500, 304);
  context.moveTo(307, 55);
  context.lineTo(307, 304);
  context.moveTo(693, 55);
  context.lineTo(693, 304);
  context.moveTo(119, 177);
  context.lineTo(881, 177);
  context.stroke();

  const floor = context.createLinearGradient(0, 290, 0, 400);
  floor.addColorStop(0, "#b9c9ad");
  floor.addColorStop(1, "#91aa89");
  context.fillStyle = floor;
  context.fillRect(115, 304, 770, 96);

  context.strokeStyle = "rgba(255,255,255,.35)";
  context.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    const startX = 180 + i * 105;
    context.beginPath();
    context.moveTo(startX, 304);
    context.lineTo(500 + (startX - 500) * 1.8, 400);
    context.stroke();
  }
  greenhouseBeds.forEach((bed) => {
    context.fillStyle = "rgba(52,76,53,.12)";
    context.beginPath();
    context.ellipse(bed.x + bed.w / 2, bed.y + bed.h + 9, bed.w / 2 + 12, 12, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#9a7958";
    context.beginPath();
    context.moveTo(bed.x, bed.y);
    context.lineTo(bed.x + bed.w, bed.y);
    context.lineTo(bed.x + bed.w - 8, bed.y + bed.h);
    context.lineTo(bed.x + 8, bed.y + bed.h);
    context.closePath();
    context.fill();

    context.fillStyle = "#594d3f";
    context.beginPath();
    context.moveTo(bed.x + 8, bed.y + 4);
    context.lineTo(bed.x + bed.w - 8, bed.y + 4);
    context.lineTo(bed.x + bed.w - 13, bed.y + 13);
    context.lineTo(bed.x + 13, bed.y + 13);
    context.closePath();
    context.fill();

  });
}

function drawGreenhouse(timestamp) {
  const context = greenhouseContext;
  const { width, height } = greenhouseScene;
  const sway = greenhouseMotionPreference.matches ? 0 : Math.sin(timestamp / 900);

  context.setTransform(greenhouseCanvas.width / width, 0, 0, greenhouseCanvas.height / height, 0, 0);
  context.clearRect(0, 0, width, height);
  context.drawImage(greenhouseBackgroundCanvas, 0, 0, width, height);

  context.fillStyle = "rgba(255,248,213,.62)";
  context.beginPath();
  context.arc(780, 95, 43, 0, Math.PI * 2);
  context.globalAlpha = .35 + greenhouseEnvironment.light / 14 * .65;
  context.fill();
  context.globalAlpha = 1;

  greenhouseCrops.forEach((crop) => {
    const plantSize = getCropPlantSize(crop);
    drawPlant(context, crop.x, crop.y, plantSize, sway * (crop.zone === "Zone B" ? 1 : -1), crop.health);

    if (crop.id === selectedCropId) {
      context.save();
      context.beginPath();
      context.ellipse(crop.x, crop.y - plantSize * .5, 23, plantSize * .7, 0, 0, Math.PI * 2);
      context.strokeStyle = "rgba(255,255,255,.9)";
      context.lineWidth = 2;
      context.setLineDash([5, 4]);
      context.stroke();
      context.restore();
    }
  });

  context.strokeStyle = "rgba(255,255,255,.58)";
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(145, 304);
  context.lineTo(855, 304);
  context.stroke();

  drawGreenhousePlayer(context);
}

function resizeGreenhouseCanvas() {
  const bounds = greenhouseCanvas.getBoundingClientRect();
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  greenhouseCanvas.width = Math.round(bounds.width * pixelRatio);
  greenhouseCanvas.height = Math.round(bounds.height * pixelRatio);
  drawGreenhouse(0);
}

drawGreenhouseBackground();
const greenhouseResizeObserver = new ResizeObserver(resizeGreenhouseCanvas);
greenhouseResizeObserver.observe(greenhouseCanvas);

greenhouseCrops.forEach((crop) => {
  crop.environmentFit = getCropEnvironmentFit(crop);
});
renderCropStatusCards();
refreshGreenhouseConditions();
[lightControl, waterControl, temperatureControl].forEach((control) => {
  control.addEventListener("input", () => {
    const environmentKey = {
      lightControl: "light",
      waterControl: "moisture",
      temperatureControl: "temperature"
    }[control.id];
    if (Number(control.value) !== greenhouseEnvironment[environmentKey]) {
      levelOneProgress.adjustedControls.add(control.id);
    }
    refreshGreenhouseConditions(true);
  });
});
levelTwoButton.addEventListener("click", () => {
  showLevelTwo();
});
levelTwoStartButton.addEventListener("click", () => {
  if (levelTwoState.active || levelTwoState.complete || levelTwoState.failed) return;
  if (!levelTwoState.started) {
    startLevelTwoChallenge();
  } else {
    levelTwoState.active = true;
    setLevelTwoPatternFromElapsed();
    applyGreenhouseConditions();
    refreshEnvironmentReadings(true);
    renderLevelTwoStatus();
  }
});
levelTwoRestartButton.addEventListener("click", () => {
  if (levelTwoState.started) startLevelTwoChallenge();
});
levelOneReturnButton.addEventListener("click", showLevelOne);
levelTwoControlsButton.addEventListener("click", () => {
  const controlsPanel = document.getElementById("environmentControlsPanel");
  controlsPanel.scrollIntoView({ block: "center", behavior: greenhouseMotionPreference.matches ? "auto" : "smooth" });
  controlsPanel.focus();
});
greenhouseCanvas.addEventListener("pointerdown", () => greenhouseCanvas.focus());
greenhouseCanvas.addEventListener("click", (event) => {
  const bounds = greenhouseCanvas.getBoundingClientRect();
  const sceneX = (event.clientX - bounds.left) / bounds.width * greenhouseScene.width;
  const sceneY = (event.clientY - bounds.top) / bounds.height * greenhouseScene.height;
  let selectedCrop = null;
  let nearestDistance = Infinity;
  greenhouseCrops.forEach((crop) => {
    const plantSize = getCropPlantSize(crop);
    const horizontalDistance = (sceneX - crop.x) / 30;
    const verticalDistance = (sceneY - (crop.y - plantSize * .825)) / (plantSize * .825 + 8);
    const distance = horizontalDistance * horizontalDistance + verticalDistance * verticalDistance;
    if (distance <= 1 && distance < nearestDistance) {
      nearestDistance = distance;
      selectedCrop = crop;
    }
  });

  if (selectedCrop) selectCrop(selectedCrop.id);
});
cropStatusGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".crop-status-card");
  if (card) selectCrop(card.dataset.cropId);
});
document.addEventListener("keydown", (event) => {
  if (document.activeElement !== greenhouseCanvas) return;

  const key = event.key.toLowerCase();
  if (["w", "a", "s", "d", "arrowup", "arrowleft", "arrowdown", "arrowright"].includes(key)) {
    event.preventDefault();
    greenhouseKeys.add(key);
  }
});
document.addEventListener("keyup", (event) => greenhouseKeys.delete(event.key.toLowerCase()));
greenhouseCanvas.addEventListener("blur", () => greenhouseKeys.clear());
window.addEventListener("blur", () => greenhouseKeys.clear());
renderLevelTwoStatus();

let previousGreenhouseFrame = 0;
let lastCropCardUpdate = 0;
let lastHudUpdate = 0;
function renderGreenhouse(timestamp) {
  const deltaTime = previousGreenhouseFrame
    ? Math.min((timestamp - previousGreenhouseFrame) / 1000, .05)
    : 0;
  previousGreenhouseFrame = timestamp;
  updateGreenhousePlayer(deltaTime, timestamp);
  if (levelTwoState.active) {
    updateLevelTwoChallenge(deltaTime);
  } else {
    updateCropGrowth(deltaTime);
  }
  if (timestamp - lastCropCardUpdate >= 1000) {
    greenhouseCrops.forEach((crop) => {
      const card = cropCardsById.get(crop.id);
      if (card) refreshCropCard(card, crop);
    });
    lastCropCardUpdate = timestamp;
  }
  if (timestamp - lastHudUpdate >= 250) {
    renderGameHud();
    lastHudUpdate = timestamp;
  }
  drawGreenhouse(timestamp);
  window.requestAnimationFrame(renderGreenhouse);
}

window.requestAnimationFrame(renderGreenhouse);
