const cars = [
  {
    id: "civic",
    name: "Civic Si",
    price: 22000,
    payment: 395,
    insurance: 165,
    fuel: 155,
    maintenance: 115,
    hp: 205,
    power: 38,
    grip: 48,
    reliability: 84,
    note: "Cheap parts, strong community, easy daily."
  },
  {
    id: "brz",
    name: "BRZ / 86",
    price: 24500,
    payment: 430,
    insurance: 185,
    fuel: 165,
    maintenance: 135,
    hp: 228,
    power: 42,
    grip: 66,
    reliability: 77,
    note: "Lightweight, balanced, rewards driver mods."
  },
  {
    id: "miata",
    name: "Miata",
    price: 21000,
    payment: 375,
    insurance: 145,
    fuel: 145,
    maintenance: 125,
    hp: 181,
    power: 32,
    grip: 70,
    reliability: 82,
    note: "Simple, light, fun before it gets expensive."
  },
  {
    id: "gti",
    name: "GTI",
    price: 26000,
    payment: 470,
    insurance: 175,
    fuel: 175,
    maintenance: 165,
    hp: 241,
    power: 54,
    grip: 55,
    reliability: 68,
    note: "Quick daily with huge tune potential."
  },
  {
    id: "mustang",
    name: "Mustang GT",
    price: 35500,
    payment: 640,
    insurance: 245,
    fuel: 245,
    maintenance: 190,
    hp: 450,
    power: 78,
    grip: 50,
    reliability: 70,
    note: "Big power now, big tire budget later."
  },
  {
    id: "z",
    name: "350Z",
    price: 17500,
    payment: 325,
    insurance: 190,
    fuel: 210,
    maintenance: 205,
    hp: 306,
    power: 60,
    grip: 52,
    reliability: 58,
    note: "Affordable entry, inspect hard before buying."
  }
];

const mods = [
  { id: "inspection", name: "Pre-purchase inspection", category: "Buy smart", cost: 180, power: 0, grip: 0, reliability: 8, xp: 28, stage: "Scout" },
  { id: "fluids", name: "Full fluids and filters", category: "Baseline", cost: 340, power: 0, grip: 0, reliability: 12, xp: 35, stage: "Bond" },
  { id: "tires", name: "Good summer tires", category: "Grip", cost: 920, power: 0, grip: 18, reliability: 2, xp: 55, stage: "Trust" },
  { id: "brakes", name: "Pads, rotors, fluid", category: "Control", cost: 780, power: 0, grip: 9, reliability: 6, xp: 48, stage: "Trust" },
  { id: "suspension", name: "Quality suspension kit", category: "Handling", cost: 1650, power: 0, grip: 16, reliability: -2, xp: 68, stage: "Style" },
  { id: "wheels", name: "Light wheels", category: "Feel", cost: 1450, power: 0, grip: 8, reliability: 0, xp: 42, stage: "Style" },
  { id: "intake", name: "Intake and exhaust", category: "Sound", cost: 1250, power: 7, grip: 0, reliability: -1, xp: 38, stage: "Voice" },
  { id: "tune", name: "Conservative tune", category: "Power", cost: 950, power: 16, grip: 0, reliability: -4, xp: 58, stage: "Power" },
  { id: "cooling", name: "Cooling support", category: "Reliable power", cost: 1050, power: 0, grip: 0, reliability: 10, xp: 44, stage: "Power" },
  { id: "detail", name: "Paint correction and tint", category: "Pride", cost: 720, power: 0, grip: 0, reliability: 1, xp: 30, stage: "Pride" }
];

const modPriorityByGoal = {
  daily: ["inspection", "fluids", "tires", "brakes", "cooling", "detail", "wheels", "suspension", "intake", "tune"],
  street: ["inspection", "fluids", "tires", "brakes", "intake", "cooling", "tune", "wheels", "suspension", "detail"],
  track: ["inspection", "fluids", "tires", "brakes", "cooling", "suspension", "wheels", "tune", "intake", "detail"],
  show: ["inspection", "detail", "fluids", "wheels", "suspension", "tires", "brakes", "intake", "cooling", "tune"]
};

const badges = [
  { id: "washed", name: "Cleaned inside and out", meta: "+12 bond" },
  { id: "logbook", name: "Started a service log", meta: "+16 bond" },
  { id: "torque", name: "Checked torque and tire pressure", meta: "+18 bond" },
  { id: "route", name: "Took a proper shakedown drive", meta: "+20 bond" },
  { id: "meet", name: "Went to a meet or track day", meta: "+26 bond" }
];

const serviceItems = [
  { id: "oil", name: "Oil and filter", interval: 5000, cost: 95, note: "Fresh oil is cheap insurance before adding power." },
  { id: "tires", name: "Tire pressure and tread check", interval: 3000, cost: 0, note: "Check wear before spirited drives or long trips." },
  { id: "brakes", name: "Brake inspection", interval: 10000, cost: 140, note: "Pads, rotors, and fluid decide how much fun is safe." },
  { id: "alignment", name: "Alignment check", interval: 12000, cost: 125, note: "Protects tires and keeps the car predictable." },
  { id: "coolant", name: "Coolant and belts lookover", interval: 30000, cost: 210, note: "Heat control matters more once the build gets faster." }
];

const defaultCustomCar = {
  year: new Date().getFullYear() - 10,
  makeModel: "",
  trim: "",
  price: 12000,
  payment: 250,
  insurance: 150,
  maintenance: 140,
  hp: 180,
  mpg: 26,
  tankSize: 14,
  fuelLevel: 50,
  fuelPrice: 4,
  weeklyMiles: 175
};

const defaultState = {
  carId: "civic",
  income: 3600,
  savings: 4500,
  monthlySpend: 750,
  modBudget: 250,
  selectedMods: ["inspection"],
  badges: ["logbook"],
  completedServices: [],
  customCar: { ...defaultCustomCar },
  nickname: "First build",
  goal: "daily",
  mileage: 68000
};

const STORAGE_KEY = "starterGarageState";

let state = loadState();

const $ = (selector) => document.querySelector(selector);
const money = (value) => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return normalizeState(saved ? JSON.parse(saved) : defaultState);
  } catch {
    return normalizeState(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeState(state)));
    $("#saveState").textContent = "Saved " + new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  } catch {
    $("#saveState").textContent = "Saving unavailable";
  }
}

function normalizeState(value) {
  const raw = value && typeof value === "object" ? value : defaultState;
  const customCar = normalizeCustomCar(raw.customCar);
  const carIds = getGarageCars(customCar).map((car) => car.id);
  const modIds = mods.map((mod) => mod.id);
  const badgeIds = badges.map((badge) => badge.id);
  const serviceIds = serviceItems.map((item) => item.id);
  const goals = ["daily", "street", "track", "show"];
  return {
    carId: carIds.includes(raw.carId) ? raw.carId : defaultState.carId,
    income: normalizeMoneyInput(raw.income, defaultState.income),
    savings: normalizeMoneyInput(raw.savings, defaultState.savings),
    monthlySpend: normalizeMoneyInput(raw.monthlySpend, defaultState.monthlySpend),
    modBudget: normalizeMoneyInput(raw.modBudget, defaultState.modBudget),
    selectedMods: normalizeIdList(raw.selectedMods, modIds, defaultState.selectedMods),
    badges: normalizeIdList(raw.badges, badgeIds, defaultState.badges),
    completedServices: normalizeIdList(raw.completedServices, serviceIds, defaultState.completedServices),
    customCar,
    nickname: normalizeNickname(raw.nickname),
    goal: goals.includes(raw.goal) ? raw.goal : defaultState.goal,
    mileage: normalizeMoneyInput(raw.mileage, defaultState.mileage)
  };
}

function normalizeMoneyInput(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.round(number)) : fallback;
}

function normalizeIdList(value, allowedIds, fallback) {
  const source = Array.isArray(value) ? value : fallback;
  return [...new Set(source.filter((id) => allowedIds.includes(id)))];
}

function normalizeNickname(value) {
  return String(value ?? defaultState.nickname).trim().slice(0, 32);
}

function normalizeCustomCar(value) {
  const raw = value && typeof value === "object" ? value : defaultCustomCar;
  return {
    year: clamp(normalizeMoneyInput(raw.year, defaultCustomCar.year), 1950, 2100),
    makeModel: String(raw.makeModel ?? defaultCustomCar.makeModel).trim().slice(0, 40),
    trim: String(raw.trim ?? defaultCustomCar.trim).trim().slice(0, 32),
    price: normalizeMoneyInput(raw.price, defaultCustomCar.price),
    payment: normalizeMoneyInput(raw.payment, defaultCustomCar.payment),
    insurance: normalizeMoneyInput(raw.insurance, defaultCustomCar.insurance),
    maintenance: normalizeMoneyInput(raw.maintenance, defaultCustomCar.maintenance),
    hp: clamp(normalizeMoneyInput(raw.hp, defaultCustomCar.hp), 40, 1200),
    mpg: clamp(normalizeMoneyInput(raw.mpg, defaultCustomCar.mpg), 1, 150),
    tankSize: clamp(Number.isFinite(Number(raw.tankSize)) ? Number(raw.tankSize) : defaultCustomCar.tankSize, 1, 60),
    fuelLevel: clamp(normalizeMoneyInput(raw.fuelLevel, defaultCustomCar.fuelLevel), 0, 100),
    fuelPrice: clamp(Number.isFinite(Number(raw.fuelPrice)) ? Number(raw.fuelPrice) : defaultCustomCar.fuelPrice, 0, 20),
    weeklyMiles: normalizeMoneyInput(raw.weeklyMiles, defaultCustomCar.weeklyMiles)
  };
}

function getCustomCarName(customCar = state.customCar) {
  if (!customCar.makeModel) return "My car";
  return [customCar.year, customCar.makeModel].filter(Boolean).join(" ").trim();
}

function getCustomCar(customCar = state.customCar) {
  const profile = normalizeCustomCar(customCar);
  const fuel = Math.round((profile.weeklyMiles * 4.33 / Math.max(profile.mpg, 1)) * profile.fuelPrice);
  const age = Math.max(0, new Date().getFullYear() - profile.year);
  return {
    id: "custom",
    name: getCustomCarName(profile),
    price: profile.price,
    payment: profile.payment,
    insurance: profile.insurance,
    fuel,
    maintenance: profile.maintenance,
    hp: profile.hp,
    power: clamp(Math.round((profile.hp - 80) / 4.6), 12, 95),
    grip: clamp(62 - Math.round(age / 2), 35, 74),
    reliability: clamp(88 - Math.round(age * 1.7), 35, 92),
    note: profile.trim ? profile.trim : "Uses the car details you entered."
  };
}

function getGarageCars(customCar = state.customCar) {
  return [...cars, getCustomCar(customCar)];
}

function getCar() {
  return getGarageCars().find((car) => car.id === state.carId) || cars[0];
}

function getSelectedMods() {
  return mods.filter((mod) => state.selectedMods.includes(mod.id));
}

function getCompletedBadges() {
  return badges.filter((badge) => state.badges.includes(badge.id));
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function calcBuild() {
  const car = getCar();
  const selected = getSelectedMods();
  const badgeXp = getCompletedBadges().reduce((total, badge) => {
    const points = Number((badge.meta.match(/\d+/) || [0])[0]);
    return total + points;
  }, 0);
  const xp = selected.reduce((total, mod) => total + mod.xp, 0) + badgeXp;
  const level = clamp(1 + Math.floor(xp / 100), 1, 12);
  const bond = clamp(xp % 100, 0, 100);
  const buildCost = selected.reduce((total, mod) => total + mod.cost, 0);
  const power = clamp(car.power + selected.reduce((total, mod) => total + mod.power, 0), 0, 100);
  const grip = clamp(car.grip + selected.reduce((total, mod) => total + mod.grip, 0), 0, 100);
  const reliability = clamp(car.reliability + selected.reduce((total, mod) => total + mod.reliability, 0), 0, 100);
  return { car, selected, xp, level, bond, buildCost, power, grip, reliability };
}

function calcMoney() {
  return calcMoneyForCar(getCar());
}

function calcMoneyForCar(car) {
  const ownership = car.payment + car.insurance + car.fuel + car.maintenance;
  const targetCash = Math.round(car.price * 0.2 + 1200);
  const gap = Math.max(0, targetCash - state.savings);
  const monthsReady = state.modBudget > 0 ? Math.ceil(gap / state.modBudget) : (gap > 0 ? Infinity : 0);
  const incomeCap = Math.round(state.income * 0.18);
  const spendFit = state.monthlySpend >= ownership;
  const incomeFit = ownership <= incomeCap;
  const monthlyGap = Math.max(0, ownership - state.monthlySpend);
  const cashScore = clamp((state.savings / targetCash) * 42, 0, 42);
  const spendScore = spendFit ? 33 : clamp((state.monthlySpend / ownership) * 33, 0, 33);
  const incomeScore = incomeFit ? 25 : clamp((incomeCap / ownership) * 25, 0, 25);
  const score = Math.round(cashScore + spendScore + incomeScore);
  return { ownership, targetCash, gap, monthsReady, incomeCap, score, spendFit, incomeFit, monthlyGap };
}

function calcCarFit(car) {
  const moneyPlan = calcMoneyForCar(car);
  const goalScore = getGoalScore(car);
  const reserveRoom = clamp(((state.monthlySpend - moneyPlan.ownership) / Math.max(state.monthlySpend, 1)) * 100, 0, 100);
  const score = Math.round((moneyPlan.score * 0.62) + (goalScore * 0.26) + (reserveRoom * 0.12));
  return {
    car,
    moneyPlan,
    goalScore,
    reserveRoom,
    score: clamp(score, 0, 100),
    label: getFitLabel(score),
    reason: getFitReason(car, moneyPlan, goalScore)
  };
}

function getGoalScore(car) {
  const goalWeights = {
    daily: { reliability: 0.56, grip: 0.18, power: 0.1, affordability: 0.16 },
    street: { reliability: 0.25, grip: 0.22, power: 0.36, affordability: 0.17 },
    track: { reliability: 0.24, grip: 0.42, power: 0.18, affordability: 0.16 },
    show: { reliability: 0.24, grip: 0.16, power: 0.2, affordability: 0.4 }
  };
  const weights = goalWeights[state.goal] || goalWeights.daily;
  const affordability = clamp(100 - ((car.price - 17000) / 19000) * 100, 0, 100);
  return Math.round(
    (car.reliability * weights.reliability) +
    (car.grip * weights.grip) +
    (car.power * weights.power) +
    (affordability * weights.affordability)
  );
}

function getFitLabel(score) {
  if (score >= 82) return "Best fit";
  if (score >= 70) return "Strong";
  if (score >= 58) return "Possible";
  return "Stretch";
}

function getFitReason(car, moneyPlan, goalScore) {
  if (moneyPlan.gap > 0) return money(moneyPlan.gap) + " more cash needed before this is comfortable.";
  if (!moneyPlan.spendFit) return money(moneyPlan.monthlyGap) + " over your monthly car budget.";
  if (!moneyPlan.incomeFit) return "Ownership is above the 18% income guide.";
  if (goalScore >= 76) return goalName(state.goal) + " goal lines up well with this platform.";
  return car.note;
}

function getRankedCars() {
  const rankableCars = state.carId === "custom" || state.customCar.makeModel ? getGarageCars() : cars;
  return rankableCars.map(calcCarFit).sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.moneyPlan.ownership - b.moneyPlan.ownership;
  });
}

function getServicePlan() {
  const mileage = Number(state.mileage || 0);
  const weeklyMiles = Math.max(state.customCar.weeklyMiles, 0);
  return serviceItems.map((item) => {
    const remainder = mileage % item.interval;
    const dueIn = remainder === 0 ? 0 : item.interval - remainder;
    const dueInWeeks = weeklyMiles > 0 ? Math.ceil(dueIn / weeklyMiles) : Infinity;
    const done = state.completedServices.includes(item.id);
    const priority = done ? "Logged" : dueIn <= 1000 ? "Due soon" : dueIn <= 3000 ? "Plan" : "Later";
    return { ...item, dueIn, dueInWeeks, done, priority };
  }).sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    return a.dueIn - b.dueIn;
  });
}

function getFuelPlan() {
  const profile = state.customCar;
  const car = getCustomCar(profile);
  const tankSize = Math.max(profile.tankSize, 1);
  const fuelLevel = clamp(profile.fuelLevel, 0, 100);
  const mpg = Math.max(profile.mpg, 1);
  const weeklyMiles = Math.max(profile.weeklyMiles, 0);
  const gallonsLeft = tankSize * (fuelLevel / 100);
  const rangeMiles = Math.round(gallonsLeft * mpg);
  const refillAtMiles = Math.round(tankSize * 0.2 * mpg);
  const milesUntilRefill = Math.max(0, rangeMiles - refillAtMiles);
  const daysUntilRefill = weeklyMiles > 0 ? Math.ceil(milesUntilRefill / (weeklyMiles / 7)) : Infinity;
  const fillCost = Math.round(Math.max(0, tankSize - gallonsLeft) * profile.fuelPrice);
  return { car, fuelLevel, rangeMiles, refillAtMiles, milesUntilRefill, daysUntilRefill, fillCost };
}

function getRemainingMods() {
  return mods.filter((mod) => !state.selectedMods.includes(mod.id));
}

function renderCarChoices() {
  $("#carSelectRow").innerHTML = getGarageCars().map((car) => `
    <button class="car-choice ${car.id === state.carId ? "active" : ""}" type="button" data-car="${car.id}">
      <strong>${car.name}</strong>
      <span>${money(car.price)} est.</span>
    </button>
  `).join("");
}

function renderHero() {
  const build = calcBuild();
  $("#garageTitle").textContent = state.nickname || build.car.name;
  $("#buildLevel").textContent = build.level;
  $("#bondScore").textContent = build.bond + "%";
  $("#buildCost").textContent = money(build.buildCost);
  $("#stageLabel").textContent = getStageLabel(build);
  $("#bondBar").style.width = build.bond + "%";
  const next = getNextMove();
  $("#nextLevelText").textContent = next ? money(next.cost) + " next" : "Build path complete";
}

function getStageLabel(build) {
  if (build.level >= 8) return "Dialed";
  if (build.level >= 6) return "Built";
  if (build.level >= 4) return "Trusted";
  if (build.level >= 2) return "Bonded";
  return "Stock";
}

function renderBuyPlan() {
  $("#incomeInput").value = state.income;
  $("#savingsInput").value = state.savings;
  $("#monthlyInput").value = state.monthlySpend;
  $("#modBudgetInput").value = state.modBudget;

  const car = getCar();
  const moneyPlan = calcMoney();
  $("#readinessScore").textContent = moneyPlan.score + "%";
  $("#cashTarget").textContent = money(moneyPlan.targetCash);
  $("#monthlyTotal").textContent = money(moneyPlan.ownership);
  $("#monthsReady").textContent = Number.isFinite(moneyPlan.monthsReady) ? String(moneyPlan.monthsReady) : "No plan";
  renderBudgetGaps(moneyPlan);
  renderCarRanking();

  if (moneyPlan.score >= 82) {
    $("#readinessBadge").textContent = "Ready";
    $("#readinessTitle").textContent = car.name + " is in range";
    $("#readinessText").textContent = "Cash, monthly budget, and income ratio are lined up. Keep the first mod money for inspection, tires, brakes, and fluids.";
  } else if (moneyPlan.score >= 58) {
    $("#readinessBadge").textContent = "Close";
    $("#readinessTitle").textContent = "Wait before buying";
    $("#readinessText").textContent = "The car is possible, but the budget is tight. Build the cash buffer first so repairs do not kill the build.";
  } else {
    $("#readinessBadge").textContent = "Stretch";
    $("#readinessTitle").textContent = "Pick cheaper or save longer";
    $("#readinessText").textContent = "This setup is too expensive right now. Lower the car price, raise savings, or reduce the monthly ownership target.";
  }
}

function renderCarRanking() {
  const ranked = getRankedCars();
  const top = ranked[0];
  $("#topRecommendationText").textContent = top.car.name + " is the strongest match for your current budget and " + goalName(state.goal).toLowerCase() + " goal.";
  $("#carRankingList").innerHTML = ranked.map((fit, index) => `
    <button class="ranking-item ${fit.car.id === state.carId ? "active" : ""}" type="button" data-car="${fit.car.id}">
      <span class="ranking-place">${index + 1}</span>
      <span class="ranking-main">
        <span class="ranking-title">${fit.car.name}</span>
        <span class="ranking-reason">${fit.reason}</span>
      </span>
      <span class="ranking-stats">
        <strong>${fit.score}%</strong>
        <small>${fit.label} / ${money(fit.moneyPlan.ownership)} monthly</small>
      </span>
    </button>
  `).join("");
}

function renderBudgetGaps(moneyPlan) {
  const incomeGap = Math.max(0, moneyPlan.ownership - moneyPlan.incomeCap);
  const gaps = [
    {
      label: "Cash buffer",
      value: moneyPlan.gap > 0 ? money(moneyPlan.gap) + " short" : "Covered",
      ok: moneyPlan.gap === 0
    },
    {
      label: "Monthly budget",
      value: moneyPlan.monthlyGap > 0 ? money(moneyPlan.monthlyGap) + " over" : money(state.monthlySpend - moneyPlan.ownership) + " room",
      ok: moneyPlan.spendFit
    },
    {
      label: "Income ratio",
      value: incomeGap > 0 ? money(incomeGap) + " over cap" : "Within 18%",
      ok: moneyPlan.incomeFit
    }
  ];

  $("#budgetGapList").innerHTML = gaps.map((item) => `
    <div class="gap-item ${item.ok ? "ok" : "warn"}">
      <span>${item.label}</span>
      <strong>${item.value}</strong>
    </div>
  `).join("");
}

function renderMods() {
  $("#modList").innerHTML = mods.map((mod) => `
    <label class="mod-item">
      <input type="checkbox" data-mod="${mod.id}" ${state.selectedMods.includes(mod.id) ? "checked" : ""}>
      <span>
        <span class="mod-title">${mod.name}</span>
        <span class="mod-meta">${mod.category} / ${mod.stage} / +${mod.xp} bond</span>
      </span>
      <strong class="mod-price">${money(mod.cost)}</strong>
    </label>
  `).join("");

  const build = calcBuild();
  $("#powerMeter").value = build.power;
  $("#gripMeter").value = build.grip;
  $("#reliabilityMeter").value = build.reliability;

  const next = getNextMove();
  if (next) {
    $("#nextMoveTitle").textContent = next.name;
    $("#nextMoveText").textContent = getNextMoveText(next);
    $("#completeNextBtn").disabled = false;
    $("#completeNextBtn").textContent = "Complete " + money(next.cost);
  } else {
    $("#nextMoveTitle").textContent = "Build path complete";
    $("#nextMoveText").textContent = "The starter path is finished. Keep logging maintenance before chasing bigger power.";
    $("#completeNextBtn").disabled = true;
    $("#completeNextBtn").textContent = "Complete";
  }
}

function getNextMove() {
  const orderedIds = modPriorityByGoal[state.goal] || modPriorityByGoal.daily;
  const orderedMods = orderedIds.map((id) => mods.find((mod) => mod.id === id)).filter(Boolean);
  return orderedMods.find((mod) => !state.selectedMods.includes(mod.id)) || mods.find((mod) => !state.selectedMods.includes(mod.id));
}

function getNextMoveText(next) {
  const car = getCar();
  const goal = goalName(state.goal).toLowerCase();
  return next.category + " is the next " + goal + " move for " + car.name + " because it improves the build without skipping basic reliability.";
}

function renderGarage() {
  const build = calcBuild();
  $("#nicknameInput").value = state.nickname;
  $("#goalInput").value = state.goal;
  $("#mileageInput").value = state.mileage;
  $("#customYearInput").value = state.customCar.year;
  $("#customMakeInput").value = state.customCar.makeModel;
  $("#customTrimInput").value = state.customCar.trim;
  $("#customHpInput").value = state.customCar.hp;
  $("#customPriceInput").value = state.customCar.price;
  $("#customPaymentInput").value = state.customCar.payment;
  $("#customInsuranceInput").value = state.customCar.insurance;
  $("#customMaintenanceInput").value = state.customCar.maintenance;
  $("#customMpgInput").value = state.customCar.mpg;
  $("#customTankInput").value = state.customCar.tankSize;
  $("#fuelLevelInput").value = state.customCar.fuelLevel;
  $("#fuelPriceInput").value = state.customCar.fuelPrice;
  $("#weeklyMilesInput").value = state.customCar.weeklyMiles;
  $("#badgeList").innerHTML = badges.map((badge) => `
    <label class="badge-item">
      <input type="checkbox" data-badge="${badge.id}" ${state.badges.includes(badge.id) ? "checked" : ""}>
      <span>
        <span class="badge-title">${badge.name}</span>
        <span class="badge-meta">${badge.meta}</span>
      </span>
      <strong class="mod-price">${state.badges.includes(badge.id) ? "Done" : "Open"}</strong>
    </label>
  `).join("");

  $("#buildCard").innerHTML = `
    <div><span>Platform</span><strong>${build.car.name}</strong></div>
    <div><span>Goal</span><strong>${goalName(state.goal)}</strong></div>
    <div><span>Power estimate</span><strong>${build.car.hp + build.selected.reduce((total, mod) => total + Math.round(mod.power * 2.4), 0)} hp</strong></div>
    <div><span>Mileage</span><strong>${Number(state.mileage || 0).toLocaleString()} mi</strong></div>
  `;
}

function goalName(goal) {
  return {
    daily: "Daily",
    street: "Street",
    track: "Track",
    show: "Show"
  }[goal] || "Daily";
}

function renderCosts() {
  const car = getCar();
  const costs = [
    ["Payment", car.payment],
    ["Insurance", car.insurance],
    ["Fuel", car.fuel],
    ["Maintenance reserve", car.maintenance],
    ["Mod fund", state.modBudget]
  ];
  $("#costList").innerHTML = costs.map(([label, value]) => `
    <div class="cost-item">
      <span>${label}</span>
      <strong>${money(value)}</strong>
    </div>
  `).join("");

  const selected = getSelectedMods();
  const total = selected.reduce((sum, mod) => sum + mod.cost, 0);
  const remainingTotal = getRemainingMods().reduce((sum, mod) => sum + mod.cost, 0);
  const reserveHealth = clamp(Math.round((state.modBudget / Math.max(car.maintenance + 100, 1)) * 100), 0, 100);
  $("#selectedModsCount").textContent = selected.length;
  $("#totalPartsEstimate").textContent = money(total);
  $("#modTimeline").textContent = state.modBudget > 0 ? Math.ceil(total / state.modBudget) + " months" : "No budget";
  $("#remainingPartsEstimate").textContent = money(remainingTotal);
  $("#reserveHealth").textContent = reserveHealth + "%";
  renderFuelPlan();
  renderServicePlan();
}

function renderFuelPlan() {
  const plan = getFuelPlan();
  const refillText = Number.isFinite(plan.daysUntilRefill)
    ? plan.daysUntilRefill <= 0 ? "Refuel now" : "About " + plan.daysUntilRefill + " days"
    : "Add weekly miles";
  $("#fuelCard").innerHTML = `
    <div><span>Current range</span><strong>${plan.rangeMiles.toLocaleString()} mi</strong></div>
    <div><span>Refuel timing</span><strong>${refillText}</strong></div>
    <div><span>Fill-up estimate</span><strong>${money(plan.fillCost)}</strong></div>
    <div><span>Based on</span><strong>${plan.car.name}</strong></div>
  `;
}

function renderServicePlan() {
  $("#serviceList").innerHTML = getServicePlan().map((item) => `
    <label class="service-item ${item.done ? "done" : ""}">
      <input type="checkbox" data-service="${item.id}" ${item.done ? "checked" : ""}>
      <span>
        <span class="service-title">${item.name}</span>
        <span class="service-meta">${item.note}</span>
      </span>
      <strong>
        <span>${item.priority}</span>
        <small>${item.done ? "This cycle" : getServiceDueText(item)}</small>
      </strong>
    </label>
  `).join("");
}

function getServiceDueText(item) {
  const mileageText = item.dueIn.toLocaleString() + " mi";
  if (!Number.isFinite(item.dueInWeeks)) return mileageText;
  if (item.dueInWeeks <= 0) return "Now";
  if (item.dueInWeeks < 8) return mileageText + " / " + item.dueInWeeks + " wk";
  return mileageText + " / " + Math.ceil(item.dueInWeeks / 4) + " mo";
}

function exportBuild() {
  const build = calcBuild();
  const payload = {
    exportedAt: new Date().toISOString(),
    car: build.car.name,
    customCar: state.customCar,
    nickname: state.nickname,
    goal: goalName(state.goal),
    mileage: Number(state.mileage || 0),
    level: build.level,
    selectedMods: getSelectedMods().map((mod) => ({ name: mod.name, cost: mod.cost })),
    completedBadges: getCompletedBadges().map((badge) => badge.name),
    servicePlan: getServicePlan().map((item) => ({
      name: item.name,
      priority: item.priority,
      dueInMiles: item.done ? 0 : item.dueIn,
      estimatedCost: item.cost
    }))
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "starter-garage-build.json";
  link.click();
  URL.revokeObjectURL(url);
  $("#garageActionNote").textContent = "Exported a build snapshot.";
}

function resetGarage() {
  if (!confirm("Reset this locally saved garage?")) return;
  state = normalizeState(defaultState);
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    $("#saveState").textContent = "Saving unavailable";
  }
  renderAll();
  $("#garageActionNote").textContent = "Garage reset to the starter setup.";
}

function renderAll() {
  state = normalizeState(state);
  renderCarChoices();
  renderHero();
  renderBuyPlan();
  renderMods();
  renderGarage();
  renderCosts();
  saveState();
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const carButton = event.target.closest("[data-car]");
    if (carButton) {
      state.carId = carButton.dataset.car;
      if (!state.nickname || state.nickname === "First build") {
        state.nickname = getCar().name;
      }
      renderAll();
      return;
    }

    const tab = event.target.closest("[data-view]");
    if (tab) {
      document.querySelectorAll(".tab").forEach((button) => button.classList.toggle("active", button === tab));
      document.querySelectorAll(".view").forEach((view) => view.classList.toggle("active", view.id === "view-" + tab.dataset.view));
      return;
    }

    const action = event.target.closest("[data-action]");
    if (action?.dataset.action === "export") {
      exportBuild();
      return;
    }

    if (action?.dataset.action === "use-custom-car") {
      state.carId = "custom";
      if (!state.nickname || state.nickname === "First build") {
        state.nickname = getCustomCarName();
      }
      renderAll();
      return;
    }

    if (action?.dataset.action === "reset") {
      resetGarage();
    }
  });

  document.addEventListener("change", (event) => {
    const mod = event.target.closest("[data-mod]");
    if (mod) {
      state.selectedMods = mod.checked
        ? [...new Set([...state.selectedMods, mod.dataset.mod])]
        : state.selectedMods.filter((id) => id !== mod.dataset.mod);
      renderAll();
      return;
    }

    const badge = event.target.closest("[data-badge]");
    if (badge) {
      state.badges = badge.checked
        ? [...new Set([...state.badges, badge.dataset.badge])]
        : state.badges.filter((id) => id !== badge.dataset.badge);
      renderAll();
      return;
    }

    const service = event.target.closest("[data-service]");
    if (service) {
      state.completedServices = service.checked
        ? [...new Set([...state.completedServices, service.dataset.service])]
        : state.completedServices.filter((id) => id !== service.dataset.service);
      renderAll();
    }
  });

  [
    ["incomeInput", "income"],
    ["savingsInput", "savings"],
    ["monthlyInput", "monthlySpend"],
    ["modBudgetInput", "modBudget"],
    ["mileageInput", "mileage"]
  ].forEach(([id, key]) => {
    $("#" + id).addEventListener("input", (event) => {
      state[key] = Number(event.target.value || 0);
      renderAll();
    });
  });

  $("#nicknameInput").addEventListener("input", (event) => {
    state.nickname = event.target.value;
    renderAll();
  });

  $("#goalInput").addEventListener("change", (event) => {
    state.goal = event.target.value;
    renderAll();
  });

  [
    ["customYearInput", "year"],
    ["customHpInput", "hp"],
    ["customPriceInput", "price"],
    ["customPaymentInput", "payment"],
    ["customInsuranceInput", "insurance"],
    ["customMaintenanceInput", "maintenance"],
    ["customMpgInput", "mpg"],
    ["customTankInput", "tankSize"],
    ["fuelLevelInput", "fuelLevel"],
    ["fuelPriceInput", "fuelPrice"],
    ["weeklyMilesInput", "weeklyMiles"]
  ].forEach(([id, key]) => {
    $("#" + id).addEventListener("input", (event) => {
      state.customCar[key] = Number(event.target.value || 0);
      renderAll();
    });
  });

  [
    ["customMakeInput", "makeModel"],
    ["customTrimInput", "trim"]
  ].forEach(([id, key]) => {
    $("#" + id).addEventListener("input", (event) => {
      state.customCar[key] = event.target.value;
      renderAll();
    });
  });

  $("#completeNextBtn").addEventListener("click", () => {
    const next = getNextMove();
    if (!next) return;
    state.selectedMods = [...new Set([...state.selectedMods, next.id])];
    renderAll();
  });
}

bindEvents();
renderAll();
