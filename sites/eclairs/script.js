"use strict";

const DESSERTS = [
  {
    id: "pistachio", name: "Фисташка–малина", kind: "Эклер", weight: 85, price: 330, image: "",
    tags: ["Ягодный", "Фисташка"], filters: ["berry", "hit"],
    art: ["eclair", "#e7e8cd", "#b8c17a", "#758244", "#aa3b59", "berry"],
    layers: [["Фисташковая глазурь", "#919d57"], ["Фисташковый крем", "#b9c282"], ["Малиновое конфи", "#ad3d5f"], ["Заварное тесто", "#c48d52"]]
  },
  {
    id: "caramel", name: "Солёная карамель", kind: "Эклер", weight: 80, price: 270, image: "",
    tags: ["Карамель", "Морская соль"], filters: ["nut-free", "hit"],
    art: ["eclair", "#f0e2cc", "#deaa6e", "#a36034", "#ffedc8", "drizzle"],
    layers: [["Карамельная глазурь", "#a86337"], ["Сливочный крем", "#f1dfbd"], ["Солёная карамель", "#cc8748"], ["Заварное тесто", "#c48d52"]]
  },
  {
    id: "chocolate", name: "Бельгийский шоколад", kind: "Эклер", weight: 90, price: 310, image: "",
    tags: ["Тёмный шоколад", "Какао"], filters: ["chocolate", "nut-free", "hit"],
    art: ["eclair", "#eadbd1", "#945e49", "#4d2b24", "#ce997f", "shards"],
    layers: [["Шоколадная глазурь", "#64362f"], ["Шоколадный крем", "#a06a56"], ["Ганаш из тёмного шоколада", "#4d2b24"], ["Заварное тесто", "#c48d52"]]
  },
  {
    id: "passion-fruit", name: "Манго–маракуйя", kind: "Эклер", weight: 85, price: 300, image: "",
    tags: ["Тропические фрукты", "Кислинка"], filters: ["nut-free"],
    art: ["eclair", "#f7e7c5", "#ffd77e", "#e99b3a", "#8c5130", "seeds"],
    layers: [["Глазурь манго", "#f4b740"], ["Крем с манго", "#f8d886"], ["Курд из маракуйи", "#e7983d"], ["Заварное тесто", "#c48d52"]]
  },
  {
    id: "vanilla", name: "Ваниль–клубника", kind: "Эклер", weight: 85, price: 290, image: "",
    tags: ["Ягодный", "Ваниль"], filters: ["berry", "nut-free", "hit"],
    art: ["eclair", "#f4e0df", "#f6d5bd", "#eaae9e", "#c65365", "berry"],
    layers: [["Ванильная глазурь", "#e9cfae"], ["Крем с ванилью", "#f5e8ce"], ["Клубничное конфи", "#ca596e"], ["Заварное тесто", "#c48d52"]]
  },
  {
    id: "coffee", name: "Кофе–бейлиз", kind: "Эклер", weight: 85, price: 320, image: "",
    tags: ["Кофе", "Сливочный ликёр"], filters: ["chocolate", "nut-free"],
    art: ["eclair", "#eee1d5", "#cfa080", "#925c48", "#513525", "shards"],
    layers: [["Глазурь с молочным шоколадом", "#9d6954"], ["Кофейный крем", "#c6987e"], ["Ганаш со сливочным ликёром", "#e4c4a0"], ["Заварное тесто", "#c48d52"]]
  },
  {
    id: "apple", name: "Спелое яблоко", kind: "Корпусный десерт", weight: 105, price: 350, image: "",
    tags: ["Яблоко", "Корица"], filters: ["nut-free"],
    art: ["apple", "#e5e9d8", "#c4cc87", "#7d984e", "#58683a", "leaf"],
    layers: [["Шоколадный велюр", "#8c9b57"], ["Ванильный мусс", "#efe2ba"], ["Яблочное компоте с корицей", "#bdac62"], ["Бисквит", "#c4915d"]]
  },
  {
    id: "mango", name: "Манго", kind: "Корпусный десерт", weight: 110, price: 360, image: "",
    tags: ["Манго", "Маракуйя"], filters: ["nut-free", "hit"],
    art: ["mango", "#f6e5c4", "#ffcf63", "#d8752e", "#628048", "leaf"],
    layers: [["Шоколадный велюр", "#ebac41"], ["Мусс из манго", "#f7d67d"], ["Конфи манго–маракуйя", "#eb9e33"], ["Ванильный бисквит", "#cc995e"]]
  },
  {
    id: "heart", name: "Сердце малина–личи", kind: "Корпусный десерт", weight: 115, price: 390, image: "",
    tags: ["Ягодный", "Личи"], filters: ["berry", "nut-free", "hit"],
    art: ["heart", "#f3dfe4", "#e17b92", "#a53254", "#ffd8d5", "spark"],
    layers: [["Малиновый велюр", "#b63c63"], ["Мусс из личи", "#f5dbc9"], ["Малиновое конфи", "#a92e53"], ["Бисквит", "#d5a077"]]
  },
  {
    id: "bean", name: "Кофейное зерно", kind: "Корпусный десерт", weight: 100, price: 370, image: "",
    tags: ["Эспрессо", "Шоколад"], filters: ["chocolate", "nut-free"],
    art: ["bean", "#eadcd5", "#ab765b", "#593429", "#4e2b23", "spark"],
    layers: [["Шоколадный корпус", "#684034"], ["Мусс из эспрессо", "#bc8d6a"], ["Шоколадный ганаш", "#754a3a"], ["Бисквит с какао", "#9f735d"]]
  },
  {
    id: "vanilla-cream", name: "Бурбонская ваниль", kind: "Эклер", weight: 80, price: 240, image: "",
    tags: ["Ваниль", "Сливки"], filters: ["nut-free"],
    art: ["eclair", "#f2e7d6", "#fff4d8", "#ddbe8a", "#80603f", "seeds"],
    layers: [["Ванильная глазурь", "#e0c495"], ["Крем с бурбонской ванилью", "#f1dfb6"], ["Заварное тесто", "#c48d52"]]
  },
  {
    id: "blackcurrant", name: "Чёрная смородина", kind: "Корпусный десерт", weight: 105, price: 380, image: "",
    tags: ["Ягодный", "Миндаль"], filters: ["berry"],
    art: ["dome", "#eee1ec", "#b784ab", "#683b68", "#532a51", "berry"],
    layers: [["Шоколадный велюр", "#8b5a85"], ["Мусс из смородины", "#c995b8"], ["Смородиновое конфи", "#743b6c"], ["Миндальный бисквит", "#cea175"]]
  }
];

const BOX_FORMATS = {
  4: { columns: 2, percent: 0 },
  6: { columns: 3, percent: 0 },
  9: { columns: 3, percent: 5 },
  12: { columns: 4, percent: 10 }
};

const CORPORATE_PRICING = {
  boxes: { 4: 1120, 6: 1660, 9: 2420 },
  cardPrice: 65,
  tiers: [[35, 15], [20, 10], [10, 5], [5, 0]]
};

const RIBBONS = [
  { name: "Кремовая", color: "#e1cba7", ink: "#513723" },
  { name: "Бордовая", color: "#87354e", ink: "#fff9ec" },
  { name: "Фисташковая", color: "#a9ae76", ink: "#3d4123" },
  { name: "Золотая", color: "#c89c53", ink: "#462d1b" }
];

const BRANCHES = [
  { name: "пр. Ленина, 43", detail: "1 этаж, рядом с Медуниверситетом", address: "проспект Ленина, 43" },
  { name: "ТРЦ «Гулливер парк»", detail: "Красноармейский пр., 51а, 1 этаж", address: "Красноармейский проспект, 51а" },
  { name: "ул. Шумакова, 11", detail: "1 этаж", address: "улица Шумакова, 11" },
  { name: "Змеиногорский тракт, 104п", detail: "1 этаж, новый филиал", address: "Змеиногорский тракт, 104п" },
  { name: "Доставка курьером по Барнаулу", detail: "Укажите адрес в форме", address: "" }
];

const FILTERS = [
  ["all", "Все"], ["eclair", "Эклеры"], ["mousse", "Корпусные десерты"],
  ["berry", "Ягодные"], ["chocolate", "Шоколадные"], ["nut-free", "Без орехов"], ["hit", "Хиты"]
];

const BRAND = "Эклерная Елены Токаревой";
const PHONE_TEMPLATE = "+7-(9XX)-XXX-XX-XX";
const PHONE_PREFIX = "+7-(9";
const TIME_ZONE = "Asia/Barnaul";
const BAKERY_HOURS = { open: "09:00", close: "20:30" };
const state = {
  size: 6,
  items: [],
  ribbon: 0,
  filter: "all",
  corporateSize: 6,
  branch: 0,
  orderType: "box"
};

const $ = (id) => document.getElementById(id);
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const rubles = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 });
const price = (amount) => rubles.format(amount);
const setPressed = (container, value) => {
  container.querySelectorAll("button[data-value]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.value === String(value)));
  });
};

const SHAPES = {
  eclair: "M47 64C47 46 61 39 82 39h76c24 0 41 8 41 25s-16 26-40 26H84c-23 0-37-9-37-26Z",
  apple: "M123 39c22-14 54-3 52 24-2 23-19 41-35 42-7 0-12-4-17-4s-11 5-18 4c-20-2-34-22-34-43 0-26 30-38 52-23Z",
  mango: "M153 28c21 4 33 23 25 39-12 25-41 41-68 37-21-3-31-16-26-33 6-24 44-50 69-43Z",
  heart: "M120 43c22-28 63-14 60 14-2 23-39 39-60 51-20-11-58-29-60-52-3-27 38-42 60-13Z",
  bean: "M159 32c25 15 18 42-4 58-26 19-64 18-77-4-11-18 5-38 24-50 18-11 41-14 57-4Z",
  dome: "M72 79c3-29 21-49 48-49s46 20 48 49c2 18-21 25-48 25S70 97 72 79Z"
};

const DECORATIONS = {
  berry: "M104 57c-1-7 8-11 12-6 7-1 10 5 7 11 1 4-6 7-9 5-6 2-12-4-10-10Zm29 3c-1-5 5-8 9-5 5-1 8 5 5 8 1 4-4 6-7 4-4 2-8-3-7-7Z",
  drizzle: "M72 63c8-11 17-11 25-2s17 9 25 0 17-9 25 0 17 9 25 0",
  shards: "m95 60 18-12 1 15Zm25 3 6-17 13 10Zm19 2 17-15-3 18Z",
  seeds: "M87 54a2 2 0 1 0 0 .1Zm16 11a2 2 0 1 0 0 .1Zm12-10a2 2 0 1 0 0 .1Zm13 8a2 2 0 1 0 0 .1Zm13-11a2 2 0 1 0 0 .1Zm17 12a2 2 0 1 0 0 .1Z",
  leaf: "M122 44c-3-13 6-23 19-26-1 13-7 23-19 26Z",
  spark: "m101 51 3 5-3 5-3-5Zm40 10 3 5-3 5-3-5Zm-7-16 2 3-2 3-2-3Z"
};

function dessertArt(dessert, instance, mini = false) {
  const [shape, , light, dark, accent, decoration] = dessert.art;
  const gradient = `glaze-${instance}`;
  const pastry = shape === "eclair"
    ? `<path d="M37 73c0-20 17-30 47-30h74c30 0 47 10 47 30S186 99 158 99H84c-28 0-47-6-47-26Z" fill="#be7941" stroke="#985e32" stroke-width="1.5"/><path d="M46 81c17 10 35 12 53 11h49c20 0 33-4 45-12" fill="none" stroke="#f0b575" stroke-width="3" stroke-linecap="round"/>`
    : "";
  const beanLine = shape === "bean" ? `<path d="M98 87c29-2 21-31 50-42" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>` : "";
  const appleStem = shape === "apple" ? '<path d="M122 46c1-8-2-14-6-19" fill="none" stroke="#734c34" stroke-width="4" stroke-linecap="round"/>' : "";
  const visual = `<svg viewBox="0 0 240 130" aria-hidden="true">
    <defs><linearGradient id="${gradient}" x2=".28" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
    <ellipse cx="121" cy="104" rx="${shape === "eclair" ? 77 : 49}" ry="8" fill="#573221" opacity=".14"/>
    <g ${shape === "eclair" ? 'transform="rotate(-8 120 67)"' : ""}>
      ${pastry}<path d="${SHAPES[shape]}" fill="url(#${gradient})" stroke="${dark}" stroke-width="1.5"/>
      <path d="${shape === "eclair" ? "M61 58c7-8 16-10 34-10h55" : "M91 59c3-9 13-15 25-17"}" fill="none" stroke="#fff9e6" stroke-width="3" stroke-linecap="round" opacity=".42"/>
      ${beanLine}${appleStem}<path d="${DECORATIONS[decoration]}" ${decoration === "drizzle" ? `fill="none" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"` : `fill="${accent}"`}/>
    </g></svg>`;

  if (!dessert.image) return visual;

  const photo = document.createElement("img");
  photo.src = dessert.image;
  photo.alt = mini ? "" : dessert.name;
  if (!mini) photo.loading = "lazy";
  photo.dataset.fallback = visual;
  return photo.outerHTML;
}

document.addEventListener("error", (event) => {
  const photo = event.target;
  if (!(photo instanceof HTMLImageElement) || !photo.dataset.fallback) return;
  photo.insertAdjacentHTML("afterend", photo.dataset.fallback);
  photo.remove();
}, true);

function renderCatalog() {
  $("dessert-grid").innerHTML = DESSERTS.map((dessert) => {
    const type = dessert.kind === "Эклер" ? "eclair" : "mousse";
    const hit = dessert.filters.includes("hit") ? '<span class="hit-label">Хит</span>' : "";
    const tags = dessert.tags.map((tag) => `<li>${tag}</li>`).join("");
    const layers = dessert.layers.map(([name, color]) => `<li style="--layer-color:${color}">${name}</li>`).join("");
    return `<article class="dessert-card" data-filters="${[type, ...dessert.filters].join(" ")}">
      <div class="dessert-visual" style="--visual:${dessert.art[1]}">${hit}${dessertArt(dessert, `card-${dessert.id}`)}</div>
      <div class="dessert-content">
        <p class="dessert-type">${dessert.kind} · ${dessert.weight} г</p>
        <h4>${dessert.name}</h4>
        <ul class="dessert-tags" aria-label="Вкус">${tags}</ul>
        <div class="dessert-action">
          <strong class="dessert-price">${price(dessert.price)}</strong>
          <button type="button" class="add-dessert" data-add="${dessert.id}" aria-label="В бокс: ${dessert.name}">${icon("plus")} В бокс</button>
        </div>
        <button type="button" class="slice-toggle" aria-expanded="false" aria-controls="slice-${dessert.id}">В разрезе ${icon("chevron")}</button>
        <div class="slice-panel" id="slice-${dessert.id}" aria-hidden="true"><ul class="slice-layers">${layers}</ul></div>
      </div>
    </article>`;
  }).join("");
}

function renderControls() {
  $("filters").innerHTML = FILTERS.map(([id, name]) =>
    `<button type="button" data-value="${id}">${name}</button>`).join("");
  $("box-sizes").innerHTML = Object.entries(BOX_FORMATS).map(([size, { percent }]) =>
    `<button type="button" data-value="${size}" aria-label="${size} десертов${percent ? `, скидка ${percent}%` : ""}">
      ${size} шт ${percent ? `<small>−${percent}%</small>` : ""}
    </button>`).join("");
  $("corporate-sizes").innerHTML = Object.keys(CORPORATE_PRICING.boxes).map((size) =>
    `<button type="button" data-value="${size}" aria-label="${size} десертов">${size} шт</button>`).join("");
  $("ribbons").innerHTML = RIBBONS.map(({ name, color, ink }, index) =>
    `<button type="button" class="ribbon-choice" data-value="${index}" title="${name}" aria-label="${name}" style="--swatch:${color};--swatch-ink:${ink}">${icon("check")}</button>`).join("");
}

function mapUrl(service, address = BRAND) {
  const query = encodeURIComponent(address === BRAND ? BRAND : `Барнаул, ${address}`);
  return service === "2gis" ? `https://2gis.ru/barnaul/search/${query}` : `https://yandex.ru/maps/197/barnaul/?text=${query}`;
}

function renderBranches() {
  $("branch-options").innerHTML = BRANCHES.map(({ name, detail, address }, index) =>
    `<div class="branch-card">
      <label class="branch-choice">
        <input type="radio" name="branch" value="${index}" ${index === state.branch ? "checked" : ""}>
        ${icon(address ? "pin" : "truck")}
        <span><strong>${name}</strong><small>${detail}</small></span>
      </label>
      ${address ? `<div class="branch-maps">
        <a href="${mapUrl("2gis", address)}" target="_blank" rel="noopener">2ГИС ${icon("link")}</a>
        <a href="${mapUrl("yandex", address)}" target="_blank" rel="noopener">Яндекс Карты ${icon("link")}</a>
      </div>` : ""}
    </div>`).join("");
  document.querySelectorAll("[data-map]").forEach((link) => { link.href = mapUrl(link.dataset.map); });
}

function updateFilter() {
  setPressed($("filters"), state.filter);
  $("dessert-grid").querySelectorAll(".dessert-card").forEach((card) => {
    card.hidden = state.filter !== "all" && !card.dataset.filters.split(" ").includes(state.filter);
  });
}

function giftQuote() {
  const subtotal = state.items.reduce((sum, dessert) => sum + dessert.price, 0);
  const complete = state.items.length === state.size;
  const percent = BOX_FORMATS[state.size].percent;
  const savings = complete ? Math.round(subtotal * percent / 100) : 0;
  return { complete, percent, savings, total: subtotal - savings };
}

function corporateQuote() {
  const count = Number($("corporate-quantity").value);
  const logo = $("corporate-card").checked;
  const [, percent] = CORPORATE_PRICING.tiers.find(([threshold]) => count >= threshold);
  const desserts = CORPORATE_PRICING.boxes[state.corporateSize] * count;
  const total = desserts - Math.round(desserts * percent / 100) + (logo ? count * CORPORATE_PRICING.cardPrice : 0);
  return { count, logo, percent, total };
}

function boxFeedback(message = "") {
  $("box-feedback").textContent = message;
}

function updateBox() {
  const { columns } = BOX_FORMATS[state.size];
  const { total, savings } = giftQuote();
  const count = state.items.length;
  const slots = $("box-slots");
  slots.style.setProperty("--columns", columns);
  slots.innerHTML = Array.from({ length: state.size }, (_, index) => {
    const dessert = state.items[index];
    if (!dessert) return `<li class="slot"><span class="sr-only">Свободная ячейка</span>${icon("plus")}</li>`;
    return `<li class="slot filled" style="--visual:${dessert.art[1]}">
      <span class="slot-art">${dessertArt(dessert, `slot-${index}`, true)}</span>
      <span class="slot-name" title="${dessert.name}">${dessert.name}</span>
      <button type="button" class="remove-dessert" data-remove="${index}" aria-label="Убрать: ${dessert.name}">${icon("close")}</button>
    </li>`;
  }).join("");
  setPressed($("box-sizes"), state.size);
  $("header-count").textContent = count;
  $("box-count").textContent = `${count} из ${state.size} десертов`;
  $("mobile-count").textContent = `Бокс: ${count} из ${state.size}`;
  $("box-total").textContent = price(total);
  $("mobile-total").textContent = price(total);
  $("box-savings").hidden = !savings;
  $("box-savings").textContent = savings ? `Скидка ${price(savings)}` : "";
  $("clear-box").disabled = count === 0;
  $("fill-hits").disabled = count === state.size;
  boxFeedback();
  updateOrderSummary();
}

function updateRibbon() {
  const ribbon = RIBBONS[state.ribbon];
  setPressed($("ribbons"), state.ribbon);
  $("box").style.setProperty("--ribbon", ribbon.color);
  $("ribbon-name").textContent = ribbon.name;
  updateOrderSummary();
}

function updateCorporate() {
  const { count, percent, total } = corporateQuote();
  setPressed($("corporate-sizes"), state.corporateSize);
  $("quantity-output").value = count;
  $("corporate-total").textContent = price(total);
  $("corporate-discount").textContent = percent ? `Объёмная скидка −${percent}%` : "Скидка от 10 коробок";
  updateOrderSummary();
}

function giftLines() {
  const quantities = new Map();
  state.items.forEach(({ name }) => quantities.set(name, (quantities.get(name) || 0) + 1));
  const flavors = [...quantities].map(([name, count]) => `${name} × ${count}`);
  const { savings, total } = giftQuote();
  return [
    `Подарочный бокс на ${state.size} десертов`,
    flavors.length ? `Состав: ${flavors.join(", ")}` : "Десерты ещё не выбраны",
    `Лента: ${RIBBONS[state.ribbon].name.toLowerCase()}`,
    `Открытка: ${$("greeting").value.trim() || "без подписи"}`,
    ...(savings ? [`Скидка: ${price(savings)}`] : []),
    `Итого: ${price(total)}`
  ];
}

function corporateLines() {
  const { count, logo, percent, total } = corporateQuote();
  return [
    "Праздничные и корпоративные наборы",
    `Коробок: ${count} · десертов в каждой: ${state.corporateSize}`,
    `Открытка с логотипом: ${logo ? "да" : "нет"}`,
    ...(percent ? [`Объёмная скидка: ${percent}%`] : []),
    `Ориентировочный бюджет: ${price(total)}`
  ];
}

function orderLines() {
  return state.orderType === "corporate" ? corporateLines() : giftLines();
}

function updateOrderSummary() {
  const summary = $("order-summary");
  const [heading, ...lines] = orderLines();
  const title = document.createElement("strong");
  const details = document.createElement("p");
  title.textContent = heading;
  details.textContent = lines.join("\n");
  summary.replaceChildren(title, details);

  if (state.orderType === "box" && !giftQuote().complete) {
    const link = document.createElement("a");
    link.href = "#builder";
    link.textContent = `Добавить десерты (${state.items.length} из ${state.size})`;
    summary.append(link);
  }
}

function chooseOrderType(type) {
  state.orderType = type;
  $("order-form").querySelectorAll("[data-order-type]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.orderType === type));
  });
  orderFeedback();
  updateOrderSummary();
}

function goTo(element) {
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: "start" });
}

function checkoutBox() {
  if (!giftQuote().complete) {
    boxFeedback("Добавьте десерты во все ячейки перед предзаказом.");
    goTo($("box"));
    return;
  }
  chooseOrderType("box");
  goTo($("order"));
}

function orderFeedback(message = "") {
  $("order-feedback").hidden = !message;
  $("order-feedback").textContent = message;
}

function watchGroup(id, handle) {
  $(id).addEventListener("click", (event) => {
    const button = event.target.closest("button[data-value]");
    if (button) handle(button.dataset.value);
  });
}

function updateMobileBar() {
  const header = document.querySelector(".site-header").offsetHeight;
  $("mobile-bar").hidden = $("builder").getBoundingClientRect().top > header + 50
    || $("branches").getBoundingClientRect().top < window.innerHeight * .72;
}

function wireBuilder() {
  watchGroup("filters", (filter) => {
    state.filter = filter;
    updateFilter();
  });

  watchGroup("box-sizes", (value) => {
    state.size = Number(value);
    const removed = Math.max(0, state.items.length - state.size);
    state.items = state.items.slice(0, state.size);
    updateBox();
    if (removed) boxFeedback(`Новая коробка меньше. Убрано десертов: ${removed}.`);
  });

  watchGroup("ribbons", (value) => {
    state.ribbon = Number(value);
    updateRibbon();
  });

  $("dessert-grid").addEventListener("click", (event) => {
    const add = event.target.closest("[data-add]");
    if (add) {
      if (state.items.length === state.size) {
        boxFeedback("Бокс уже полон. Выберите коробку побольше или освободите ячейку.");
        goTo($("box"));
        return;
      }
      state.items.push(DESSERTS.find(({ id }) => id === add.dataset.add));
      updateBox();
      return;
    }

    const toggle = event.target.closest(".slice-toggle");
    if (!toggle) return;
    const open = toggle.getAttribute("aria-expanded") !== "true";
    const panel = $(toggle.getAttribute("aria-controls"));
    toggle.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    panel.classList.toggle("open", open);
  });

  $("box-slots").addEventListener("click", (event) => {
    const remove = event.target.closest("[data-remove]");
    if (!remove) return;
    const index = Number(remove.dataset.remove);
    state.items.splice(index, 1);
    updateBox();
    const next = $("box-slots").querySelector(`[data-remove="${Math.min(index, state.items.length - 1)}"]`);
    (next || $("fill-hits")).focus({ preventScroll: true });
  });

  $("clear-box").addEventListener("click", () => {
    state.items = [];
    updateBox();
    $("fill-hits").focus({ preventScroll: true });
  });

  $("fill-hits").addEventListener("click", () => {
    const favorites = DESSERTS.filter(({ filters }) => filters.includes("hit"));
    const remaining = state.size - state.items.length;
    for (let index = 0; index < remaining; index += 1) {
      const next = favorites.reduce((leastUsed, favorite) => {
        const uses = (dessert) => state.items.filter((item) => item === dessert).length;
        return uses(favorite) < uses(leastUsed) ? favorite : leastUsed;
      }, favorites[0]);
      state.items.push(next);
    }
    updateBox();
    $("box-checkout").focus({ preventScroll: true });
  });

  $("greeting").addEventListener("input", (event) => {
    $("postcard-text").textContent = event.target.value.trim() || "Здесь будет ваше поздравление";
    updateOrderSummary();
  });

  $("box-checkout").addEventListener("click", checkoutBox);
  $("mobile-checkout").addEventListener("click", checkoutBox);
  window.addEventListener("scroll", updateMobileBar, { passive: true });
  window.addEventListener("resize", updateMobileBar);
}

function wireCorporate() {
  watchGroup("corporate-sizes", (value) => {
    state.corporateSize = Number(value);
    updateCorporate();
  });
  $("corporate-quantity").addEventListener("input", updateCorporate);
  $("corporate-card").addEventListener("change", updateCorporate);
  $("corporate-checkout").addEventListener("click", () => {
    chooseOrderType("corporate");
    goTo($("order"));
  });
}

function remainingPhoneDigits(value) {
  let number = value.replace(/\D/g, "");
  if (/^[78]/.test(number)) number = number.slice(1);
  return number.replace(/^9/, "").slice(0, 9);
}

function phoneValue(digits) {
  if (!digits) return PHONE_PREFIX;
  let index = 0;
  return PHONE_TEMPLATE.replace(/X|[)-]/g, (character, offset) => {
    if (offset < PHONE_PREFIX.length) return character;
    if (index >= digits.length) return "";
    return character === "X" ? digits[index++] : character;
  });
}

function wirePhone() {
  const input = $("phone");
  const guide = $("phone-guide");
  const completed = document.createElement("span");
  const placeholder = document.createTextNode("");
  guide.replaceChildren(completed, placeholder);

  function display(digits, caretDigit = digits.length) {
    const masked = phoneValue(digits);
    input.value = digits || document.activeElement === input ? masked : "";
    completed.textContent = input.value;
    placeholder.textContent = PHONE_TEMPLATE.slice(input.value.length);
    input.setCustomValidity(digits.length === 9 || !input.value ? "" : "Введите полный номер телефона.");

    if (document.activeElement === input) {
      const positions = [...PHONE_TEMPLATE.matchAll(/X/g)].map((match) => match.index + 1);
      const caret = caretDigit ? positions[caretDigit - 1] : PHONE_PREFIX.length;
      input.setSelectionRange(caret, caret);
    }
  }

  input.addEventListener("focus", () => {
    const digits = remainingPhoneDigits(input.value);
    if (!digits) display(digits);
  });
  input.addEventListener("blur", () => display(remainingPhoneDigits(input.value)));
  input.addEventListener("input", () => {
    const digits = remainingPhoneDigits(input.value);
    const before = remainingPhoneDigits(input.value.slice(0, input.selectionStart)).length;
    display(digits, Math.min(before, digits.length));
  });
  input.addEventListener("beforeinput", (event) => {
    if (!["deleteContentBackward", "deleteContentForward"].includes(event.inputType)) return;
    const { selectionStart, selectionEnd, value } = input;
    const digits = remainingPhoneDigits(value);
    let start = remainingPhoneDigits(value.slice(0, selectionStart)).length;
    let end = remainingPhoneDigits(value.slice(0, selectionEnd)).length;
    if (selectionStart === selectionEnd) {
      if (event.inputType === "deleteContentBackward") start = Math.max(0, start - 1);
      else end += 1;
    }
    if (event.cancelable) {
      event.preventDefault();
      display(digits.slice(0, start) + digits.slice(end), start);
    }
  });
  input.addEventListener("paste", (event) => {
    const pasted = event.clipboardData?.getData("text").replace(/\D/g, "");
    if (!pasted || !/^(?:[78])?9\d{9}$/.test(pasted)) return;
    event.preventDefault();
    display(remainingPhoneDigits(pasted));
  });
  display(remainingPhoneDigits(input.value));
}

const localDateTime = new Intl.DateTimeFormat("sv-SE", {
  timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});

function applyPickupBounds() {
  const date = $("order-date");
  const time = $("order-time");
  const [today, now] = localDateTime.format(new Date()).split(" ");
  date.min = today;
  date.setCustomValidity(date.value === today && now > BAKERY_HOURS.close ? "На сегодня предзаказ закрыт. Выберите другую дату." : "");
  time.min = date.value === today && now < BAKERY_HOURS.close && now > BAKERY_HOURS.open ? now : BAKERY_HOURS.open;
  time.max = BAKERY_HOURS.close;
}

function orderText(data) {
  const branch = BRANCHES[state.branch];
  const place = branch.address ? `Самовывоз: Барнаул, ${branch.address}` : `Доставка: Барнаул, ${data.get("address").trim()}`;
  return [
    `Предзаказ · ${BRAND}`, "", ...orderLines(), "", place,
    `Дата и время: ${data.get("date").split("-").reverse().join(".")} в ${data.get("time")}`,
    `Имя: ${data.get("customer").trim()}`, `Телефон: ${data.get("phone")}`, `Способ связи: ${data.get("contact")}`
  ].join("\n");
}

function wireOrder() {
  const form = $("order-form");
  const dialog = $("confirmation");
  $("branch-options").addEventListener("change", (event) => {
    state.branch = Number(event.target.value);
    const courier = !BRANCHES[state.branch].address;
    $("delivery-field").hidden = !courier;
    $("delivery-address").required = courier;
    $("delivery-address").disabled = !courier;
    orderFeedback();
  });

  form.querySelectorAll("[data-order-type]").forEach((button) => {
    button.addEventListener("click", () => chooseOrderType(button.dataset.orderType));
  });
  form.addEventListener("input", (event) => {
    orderFeedback();
    if (event.target.name === "customer" || event.target.name === "address") event.target.setCustomValidity("");
  });
  $("order-date").addEventListener("change", applyPickupBounds);
  form.querySelector('[type="submit"]').addEventListener("click", applyPickupBounds);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    applyPickupBounds();
    if (state.orderType === "box" && !giftQuote().complete) {
      orderFeedback("Сначала заполните все ячейки подарочного бокса.");
      return;
    }
    for (const field of [form.elements.customer, $("delivery-address")]) {
      if (field.required && !field.value.trim()) field.setCustomValidity("Заполните это поле.");
    }
    if (!form.reportValidity()) return;

    $("confirmation-summary").textContent = orderText(new FormData(form));
    $("copy-feedback").textContent = "";
    dialog.showModal();
  });

  $("copy-order").addEventListener("click", async () => {
    const summary = $("confirmation-summary");
    try {
      await navigator.clipboard.writeText(summary.textContent);
      $("copy-feedback").textContent = "Текст заказа скопирован.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(summary);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      const copied = document.execCommand("copy");
      $("copy-feedback").textContent = copied ? "Текст заказа скопирован." : "Текст выделен. Скопируйте его с помощью меню или клавиатуры.";
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

function wireMenu() {
  const menu = $("menu-button");
  const navigation = $("navigation");
  function show(open) {
    navigation.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  }
  menu.addEventListener("click", () => show(menu.getAttribute("aria-expanded") !== "true"));
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) show(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      show(false);
      menu.focus();
    }
  });
}

renderControls();
renderCatalog();
renderBranches();
updateFilter();
updateBox();
updateRibbon();
updateCorporate();
applyPickupBounds();
updateMobileBar();
wireBuilder();
wireCorporate();
wirePhone();
wireOrder();
wireMenu();
