const projects = {
  beauty: {
    name: "FORMA",
    category: "Салон красоты",
    image: "forma-hero.webp",
    alt: "Вечерняя укладка в салоне FORMA",
    position: "center 20%",
    summary: "Выберите услуги, проверьте сумму и длительность визита, затем запишитесь на удобное время.",
    goal: "Превратить интерес к услуге в онлайн-запись",
    mechanics: [
      ["Прайс с выбором услуг", "Клиент видит цену и добавляет несколько услуг прямо из прайса."],
      ["Расчёт длительности", "Запись сразу показывает общую стоимость и время визита. Проще выбрать подходящий день."],
      ["Маска и чек", "Маска помогает ввести телефон, а после отправки чек показывает детали записи."],
      ["Маршруты в картах", "Из контактов можно открыть салон в 2ГИС или Яндекс Картах и построить маршрут."]
    ]
  },
  tattoo: {
    name: "СЛОЙ",
    category: "Тату-студия",
    image: "hero.webp",
    alt: "Татуировка дракона на плече",
    position: "center",
    summary: "Отфильтруйте работы по стилю, рассмотрите детали и прикиньте стоимость сеанса у подходящего мастера.",
    goal: "Довести от выбора стиля до заявки мастеру",
    mechanics: [
      ["Фильтры в галерее", "Клиент находит работы в нужном стиле и быстрее решает, подходит ли ему студия."],
      ["Работы крупным планом", "Лайтбокс позволяет рассмотреть линии и детали каждой татуировки."],
      ["Стиль связан с мастером", "Калькулятор учитывает выбранный стиль и показывает мастеров, которые с ним работают."],
      ["Стоимость до заявки", "Размер и сложность сразу меняют ориентир по цене. В заявку попадают параметры татуировки."]
    ]
  },
  cleaning: {
    name: "Чистый Дом",
    category: "Выездная химчистка",
    image: "sofa.webp",
    alt: "Угловой диван после выездной химчистки",
    position: "center",
    summary: "Сравните мебель до и после чистки, соберите заказ и узнайте его стоимость и длительность.",
    goal: "Показать результат и собрать заказ на выезд",
    mechanics: [
      ["Шторка «До/После»", "Результат чистки виден уже на первом экране. Можно сравнить диван, матрас и ковёр."],
      ["Корзина с итогом", "Клиент добавляет предметы и услуги и сразу видит общую цену и время работы."],
      ["Гид по пятнам", "Подсказки объясняют, чего ждать от чистки и что сделать до приезда мастера."],
      ["Детали выезда в заказе", "Вместе с составом заказа клиент оставляет адрес и выбирает удобную дату."]
    ]
  },
  ceilings: {
    name: "Линия Света",
    category: "Натяжные потолки",
    image: "simulator.webp",
    alt: "Гостиная с натяжным потолком и несколькими сценариями освещения",
    position: "center",
    summary: "Переключите сценарии света, изучите узлы в разрезе и соберите смету по своим размерам.",
    goal: "Объяснить устройство потолка и привести к замеру",
    mechanics: [
      ["Симулятор света", "Переключение сценариев помогает понять, как точечный и контурный свет меняют комнату."],
      ["Узлы в разрезе", "SVG-схемы показывают разницу между способами примыкания и расположение деталей."],
      ["Чертёж и смета", "По размерам комнаты и выбранным опциям сайт перестраивает схему и показывает состав сметы."],
      ["Заявка на замер", "В заявку можно перейти со своим расчётом, чтобы обсудить конкретную комплектацию."]
    ]
  }
};

const plans = {
  basic: {
    audience: "Подойдёт салону, мастерской или частному специалисту, если нужно быстро собрать услуги, цены и контакты на одной странице. Клиент сможет сразу оставить заявку, написать или построить маршрут.",
    features: [
      ["Структура и тексты.", "Соберу информацию об услугах в понятные блоки и подготовлю тексты для страницы."],
      ["Дизайн и вёрстка.", "Разработаю оформление под вашу нишу и адаптирую страницу для смартфонов, планшетов и ПК."],
      ["Заявки и видимость в поиске.", "Настрою формы с проверкой полей, ссылки на мессенджеры, карты и базовые метаданные."]
    ]
  },
  interactive: {
    audience: "Подойдёт сервисам, салонам и компаниям с ценой, которая зависит от параметров заказа. Клиент сможет самостоятельно рассчитать сумму, сравнить варианты или выбрать услугу до звонка.",
    features: [
      ["Структура и тексты.", "Опишу этапы выбора и подготовлю подсказки, которые помогают посетителю дойти до заявки."],
      ["Дизайн и вёрстка.", "Разработаю адаптивную страницу и спроектирую все состояния интерактивного модуля."],
      ["Механика под задачу.", "Реализую согласованный сценарий, например расчёт цены, бронирование или подбор по параметрам. Выбор клиента попадёт в заявку."]
    ]
  },
  flagship: {
    audience: "Подойдёт производителям и компаниям со сложным продуктом или несколькими направлениями. Отдельные страницы, наглядная графика и интерактив помогут объяснить, чем отличаются варианты.",
    features: [
      ["Архитектура и тексты.", "Спроектирую переходы между страницами или сценариями и разложу сложный продукт по понятным блокам."],
      ["Дизайн и вёрстка.", "Разработаю визуальный стиль, индивидуальную графику и адаптивные компоненты для всех экранов."],
      ["Связанные механики.", "Соберу согласованный набор инструментов, например симулятор, схему и расчёт, которые используют один и тот же выбор клиента."]
    ]
  }
};

const testingPlanFeature = ["Тестирование.", "Проверю вёрстку, интерактив и путь до заявки на мобильных и десктопных экранах."];

const showroom = document.querySelector(".showroom");
const tabList = showroom.querySelector(".project-tabs");
const tabs = [...tabList.querySelectorAll(".project-tab")];
const preview = document.querySelector("#project-preview");
const liveStage = document.querySelector("#live-stage");
const deviceScreen = liveStage.querySelector(".device-screen");
const frame = document.querySelector("#site-frame");
const frameWidth = document.querySelector("#frame-width");
const projectPath = document.querySelector("#project-path");
const mobileProject = showroom.querySelector(".mobile-project");
const image = document.querySelector("#project-image");
const projectCategory = document.querySelector("#project-category");
const projectName = document.querySelector("#project-name");
const projectSummary = document.querySelector("#project-summary");
const openLinks = showroom.querySelectorAll("[data-open-project]");
const deviceButtons = showroom.querySelectorAll("[data-device]");
const xraySwitch = showroom.querySelector(".xray-switch");
const xrayPanel = document.querySelector("#xray-panel");
const xrayClip = xrayPanel.querySelector(".xray-clip");
const xrayLabel = document.querySelector("#xray-label");
const xrayTitle = document.querySelector("#xray-title");
const xrayMechanics = document.querySelector("#xray-mechanics");
const desktop = matchMedia("(min-width: 960px)");
const contactHint = document.querySelector("#contact-hint");
const contactSelection = document.querySelector("#contact-selection");
const pricingGrid = document.querySelector("#pricing-grid");
const pricingCards = [...pricingGrid.querySelectorAll(".price-card")];
const pricingControls = document.querySelector(".pricing-carousel-controls");
const pricingDots = [...pricingControls.querySelectorAll(".pricing-dots button")];
const mobilePricing = matchMedia("(width < 768px)");
const planDialog = document.querySelector(".plan-dialog");
const planDialogBody = planDialog.querySelector(".plan-dialog-body");
const planTitle = document.querySelector("#plan-title");
const planIndex = document.querySelector("#plan-index");
const planPrice = document.querySelector("#plan-price");
const planDuration = document.querySelector("#plan-duration");
const planAudience = document.querySelector("#plan-audience");
const planFeatures = document.querySelector("#plan-features");
let selectedProject;
let preferredProject = "";
let preferredPlan = "";
let pressedBackdrop = false;
let pricingAnimation = 0;

function projectLink(path) {
  // При открытии HTML с диска браузер показывает содержимое папки без index.html.
  return location.protocol === "file:" ? `${path}index.html` : path;
}

function syncFrame() {
  if (!desktop.matches) return;
  const path = projectLink(selectedProject.path);
  if (frame.getAttribute("src") !== path) frame.src = path;
}

function selectProject(tab) {
  const project = projects[tab.dataset.project];
  if (selectedProject === project) return;
  selectedProject = project;

  for (const item of tabs) {
    const active = item === tab;
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  }

  preview.setAttribute("aria-labelledby", tab.id);
  frame.title = `Живой сайт «${project.name}»`;
  projectPath.textContent = project.path;
  image.src = `${project.path}assets/${project.image}`;
  image.alt = project.alt;
  image.style.setProperty("--photo-position", project.position);
  projectCategory.textContent = project.category;
  projectName.textContent = project.name;
  projectSummary.textContent = project.summary;
  for (const link of openLinks) link.href = projectLink(project.path);

  xrayLabel.textContent = `${project.index} / ${project.name} · Бизнес-задача`;
  xrayTitle.textContent = project.goal;
  xrayMechanics.replaceChildren(...project.mechanics.map(([title, description]) => {
    const item = document.createElement("li");
    const copy = document.createElement("div");
    const heading = document.createElement("strong");
    const text = document.createElement("p");
    heading.textContent = title;
    text.textContent = description;
    copy.append(heading, text);
    item.append(copy);
    return item;
  }));
  xrayClip.scrollTop = 0;
  syncFrame();
}

function chooseDevice(device) {
  showroom.dataset.deviceView = device;
  for (const button of deviceButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.device === device));
  }
}

function showContactHint() {
  const values = [preferredProject, preferredPlan].filter(Boolean);
  contactSelection.textContent = values.join(" · ");
  contactHint.hidden = values.length === 0;
}

function pricingOffset(card) {
  const area = pricingGrid.getBoundingClientRect();
  const item = card.getBoundingClientRect();
  return item.left + item.width / 2 - area.left - area.width / 2;
}

function schedulePricingDots() {
  if (!mobilePricing.matches || pricingAnimation) return;
  pricingAnimation = requestAnimationFrame(() => {
    pricingAnimation = 0;
    const distances = pricingCards.map(card => Math.abs(pricingOffset(card)));
    const active = distances.indexOf(Math.min(...distances));
    for (const [index, dot] of pricingDots.entries()) {
      dot.setAttribute("aria-current", String(index === active));
    }
  });
}

function updatePricingLayout() {
  planDialogBody.tabIndex = mobilePricing.matches ? 0 : -1;
  schedulePricingDots();
}

tabList.setAttribute("role", "tablist");
tabList.setAttribute("aria-label", "Проекты");
preview.setAttribute("role", "tabpanel");

for (const tab of tabs) {
  const project = projects[tab.dataset.project];
  project.path = tab.getAttribute("href");
  project.task = tab.querySelector(".tab-task").textContent;
  project.index = tab.querySelector(".tab-index").textContent;
  tab.href = projectLink(project.path);
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", preview.id);
  tab.setAttribute("aria-label", `${tab.querySelector(".tab-name").textContent} — ${project.task}`);
  tab.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectProject(tab);
  });
}

tabList.addEventListener("keydown", event => {
  const current = tabs.indexOf(event.target);
  if (current === -1) return;
  const offsets = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
  let next;

  if (event.key === " ") {
    next = current;
  } else if (event.key === "Home") {
    next = 0;
  } else if (event.key === "End") {
    next = tabs.length - 1;
  } else if (event.key in offsets) {
    next = (current + offsets[event.key] + tabs.length) % tabs.length;
  } else {
    return;
  }

  event.preventDefault();
  selectProject(tabs[next]);
  tabs[next].focus();
});

for (const button of deviceButtons) {
  button.addEventListener("click", () => chooseDevice(button.dataset.device));
}

xraySwitch.addEventListener("click", () => {
  const showAnalysis = !showroom.hasAttribute("data-xray");
  showroom.toggleAttribute("data-xray", showAnalysis);
  xraySwitch.setAttribute("aria-checked", String(showAnalysis));
  xrayPanel.inert = !showAnalysis;
  liveStage.inert = showAnalysis;
  mobileProject.inert = showAnalysis;
  if (showAnalysis) xrayClip.scrollTop = 0;
});

document.querySelector("#similar-project").addEventListener("click", () => {
  preferredProject = selectedProject.name;
  showContactHint();
});

for (const [index, dot] of pricingDots.entries()) {
  dot.addEventListener("click", () => {
    pricingGrid.scrollTo({ left: pricingGrid.scrollLeft + pricingOffset(pricingCards[index]) });
  });
}

pricingControls.hidden = false;
pricingGrid.addEventListener("scroll", schedulePricingDots, { passive: true });
new ResizeObserver(schedulePricingDots).observe(pricingGrid);
mobilePricing.addEventListener("change", updatePricingLayout);
updatePricingLayout();

for (const button of document.querySelectorAll("[data-plan]")) {
  button.addEventListener("click", () => {
    const card = button.closest(".price-card");
    const plan = plans[button.dataset.plan];
    planTitle.textContent = card.querySelector("h3").textContent;
    planIndex.textContent = `${card.querySelector(".price-index").textContent} Формат`;
    planPrice.textContent = card.querySelector(".price").textContent;
    planDuration.textContent = card.querySelector(".price-duration").textContent;
    planAudience.textContent = plan.audience;
    planFeatures.replaceChildren(...[...plan.features, testingPlanFeature].map(([title, description]) => {
      const item = document.createElement("li");
      const heading = document.createElement("strong");
      heading.textContent = title;
      item.append(heading, ` ${description}`);
      return item;
    }));
    planDialog.showModal();
    planDialog.scrollTop = 0;
    planDialogBody.scrollTop = 0;
  });
}

planDialog.querySelector(".plan-close").addEventListener("click", () => planDialog.close());

planDialog.addEventListener("pointerdown", event => {
  pressedBackdrop = event.target === planDialog;
});

planDialog.addEventListener("click", event => {
  if (event.target === planDialog && pressedBackdrop) planDialog.close();
});

document.querySelector("#discuss-plan").addEventListener("click", () => {
  preferredPlan = `Формат «${planTitle.textContent}»`;
  showContactHint();
  planDialog.close();
});

const menu = document.querySelector(".site-menu");
menu.addEventListener("click", event => {
  if (event.target.closest("a")) menu.open = false;
});

menu.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !menu.open) return;
  menu.open = false;
  menu.querySelector("summary").focus();
});

function updateViewport() {
  tabList.setAttribute("aria-orientation", desktop.matches ? "vertical" : "horizontal");
  syncFrame();
}

selectProject(tabs[0]);
showroom.classList.add("is-ready");
updateViewport();
desktop.addEventListener("change", updateViewport);

new ResizeObserver(([entry]) => {
  const { width, height } = entry.contentRect;
  if (!width || !height || showroom.dataset.deviceView === "phone") return;
  // Сохраняем десктопную вёрстку всех проектов при узком окне шоурума.
  const desktopWidth = Math.max(1040, width);
  const scale = width / desktopWidth;
  deviceScreen.style.setProperty("--desktop-width", `${desktopWidth}px`);
  deviceScreen.style.setProperty("--desktop-height", `${height / scale}px`);
  deviceScreen.style.setProperty("--desktop-scale", scale);
}).observe(deviceScreen);

new ResizeObserver(([entry]) => {
  const { width, height } = entry.contentRect;
  if (width > 0) frameWidth.textContent = `${Math.round(width)} × ${Math.round(height)} PX`;
}).observe(frame);

const showcase = document.querySelector(".showcase");
const canvas = document.querySelector(".blueprint");
const coordinates = document.querySelector("#coordinates");
const context = canvas.getContext("2d");
const grid = document.createElement("canvas");
const gridContext = grid.getContext("2d");
const themeRoot = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const gridStep = 32;
const gridStart = gridStep / 2;
const glowRadius = 132;
const pointerMotion = matchMedia("(min-width: 960px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
const point = { x: 0, y: 0, strength: 0 };
let target = null;
let width = 0;
let height = 0;
let scale = 1;
let animation = 0;
let gridColors;

function syncTheme() {
  const dark = themeRoot.dataset.theme === "dark";
  const theme = getComputedStyle(themeRoot);
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.title = dark ? "Включить светлую тему" : "Включить тёмную тему";
  themeColor.content = theme.getPropertyValue("--paper").trim();
  gridColors = {
    line: theme.getPropertyValue("--grid-line").trim(),
    node: theme.getPropertyValue("--grid-node").trim(),
    glow: theme.getPropertyValue("--grid-glow").trim(),
    ray: theme.getPropertyValue("--grid-ray").trim()
  };
}

function cross(ctx, x, y, size) {
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size);
  ctx.lineTo(x, y + size);
}

function paintGrid() {
  context.clearRect(0, 0, width, height);
  context.drawImage(grid, 0, 0, width, height);
}

function sizeGrid() {
  ({ width, height } = canvas.getBoundingClientRect());
  if (!width || !height) return;
  scale = Math.min(devicePixelRatio || 1, 1.5);
  canvas.width = grid.width = Math.ceil(width * scale);
  canvas.height = grid.height = Math.ceil(height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  gridContext.setTransform(scale, 0, 0, scale, 0, 0);

  gridContext.strokeStyle = gridColors.line;
  gridContext.beginPath();
  for (let x = gridStart; x < width; x += gridStep) {
    gridContext.moveTo(x, 0);
    gridContext.lineTo(x, height);
  }
  for (let y = gridStart; y < height; y += gridStep) {
    gridContext.moveTo(0, y);
    gridContext.lineTo(width, y);
  }
  gridContext.stroke();

  gridContext.strokeStyle = gridColors.node;
  gridContext.beginPath();
  for (let x = gridStart; x < width; x += gridStep) {
    for (let y = gridStart; y < height; y += gridStep) cross(gridContext, x, y, 2.5);
  }
  gridContext.stroke();
  paintGrid();
  if (pointerMotion.matches && point.strength > .01) drawGlow();
}

function drawGlow() {
  const startX = Math.max(gridStart, gridStart + Math.floor((point.x - glowRadius - gridStart) / gridStep) * gridStep);
  const startY = Math.max(gridStart, gridStart + Math.floor((point.y - glowRadius - gridStart) / gridStep) * gridStep);
  const endX = Math.min(width, point.x + glowRadius);
  const endY = Math.min(height, point.y + glowRadius);
  const halo = context.createRadialGradient(point.x, point.y, 0, point.x, point.y, glowRadius);
  halo.addColorStop(0, `rgba(${gridColors.glow}, ${point.strength * .23})`);
  halo.addColorStop(1, `rgba(${gridColors.glow}, 0)`);
  context.fillStyle = halo;
  context.fillRect(point.x - glowRadius, point.y - glowRadius, glowRadius * 2, glowRadius * 2);

  for (let x = startX; x <= endX; x += gridStep) {
    for (let y = startY; y <= endY; y += gridStep) {
      const dx = point.x - x;
      const dy = point.y - y;
      const power = Math.max(0, 1 - Math.hypot(dx, dy) / glowRadius);
      if (!power) continue;

      const nodeX = x + dx * power * .09;
      const nodeY = y + dy * power * .09;
      context.strokeStyle = `rgba(${gridColors.ray}, ${power * point.strength * .64})`;
      context.beginPath();
      cross(context, nodeX, nodeY, 2 + power * 2);
      context.stroke();
      context.strokeStyle = `rgba(${gridColors.ray}, ${power * point.strength * .19})`;
      context.beginPath();
      context.moveTo(nodeX, nodeY);
      context.lineTo(point.x, point.y);
      context.stroke();
    }
  }
}

function animateGrid() {
  animation = 0;
  if (!width || !height) return;
  const strength = target ? 1 : 0;
  if (target) {
    point.x += (target.x - point.x) * .2;
    point.y += (target.y - point.y) * .2;
  }
  point.strength += (strength - point.strength) * .16;
  paintGrid();
  if (point.strength > .01) drawGlow();
  const moving = target && Math.hypot(target.x - point.x, target.y - point.y) > .3;
  if (moving || Math.abs(strength - point.strength) > .01) requestGridFrame();
}

function requestGridFrame() {
  if (!animation) animation = requestAnimationFrame(animateGrid);
}

function resetPointer() {
  target = null;
  if (pointerMotion.matches) requestGridFrame();
  coordinates.textContent = "GRID // ШАГ 32 PX";
}

syncTheme();
themeToggle.hidden = false;
themeToggle.addEventListener("click", () => {
  const next = themeRoot.dataset.theme === "dark" ? "light" : "dark";
  themeRoot.dataset.theme = next;
  try {
    localStorage.setItem("showcase-theme", next);
  } catch {}
  syncTheme();
  if (context && gridContext) sizeGrid();
});

if (context && gridContext) {
  new ResizeObserver(sizeGrid).observe(canvas);

  showcase.addEventListener("pointermove", event => {
    if (!pointerMotion.matches || event.pointerType !== "mouse") return;
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const format = number => String(Math.max(0, Math.round(number))).padStart(4, "0");
    coordinates.textContent = `GRID // X: ${format(x)} · Y: ${format(y)}`;
    if (!target && point.strength < .02) Object.assign(point, { x, y });
    target = { x, y };
    requestGridFrame();
  }, { passive: true });

  showcase.addEventListener("pointerleave", resetPointer);
  frame.addEventListener("pointerenter", resetPointer);
  window.addEventListener("scroll", resetPointer, { passive: true });
  pointerMotion.addEventListener("change", () => {
    cancelAnimationFrame(animation);
    animation = 0;
    target = null;
    point.strength = 0;
    coordinates.textContent = "GRID // ШАГ 32 PX";
    if (width && height) paintGrid();
  });
}
