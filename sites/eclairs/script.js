"use strict";

const ECLAIRS = [
  {
    id: "strawberry", name: "Эклер Клубничный", price: 299, image: "",
    tags: ["Ягодный", "Хит"], filters: ["fruit", "hit"],
    art: ["#f3dfe4", "#ed9eaa", "#bd5c73", "#a13251", "berry"],
    layers: [["Дольки клубники", "#b74763"], ["Клубничный крем", "#e7a1ad"]]
  },
  {
    id: "chocolate", name: "Эклер Шоколадный", price: 249, image: "",
    tags: ["Шоколадный", "Классика"], filters: ["chocolate", "classic"],
    art: ["#eadbd1", "#945e49", "#4d2b24", "#ce997f", "shards"],
    layers: [["Шоколадная глазурь", "#64362f"], ["Шоколадный ганаш", "#996552"]]
  },
  {
    id: "berry", name: "Эклер Ягодный", price: 249, image: "",
    tags: ["Ягодный", "С кислинкой"], filters: ["fruit"],
    art: ["#eee1ec", "#b784ab", "#683b68", "#532a51", "berry"],
    layers: [["Ягодная глазурь", "#883c66"], ["Сливочный крем", "#e3c2b9"], ["Ягодная начинка", "#a44373"]]
  },
  {
    id: "aperol", name: "Эклер Апероль Шприц", price: 299, image: "",
    tags: ["Авторский", "Необычный"], filters: ["signature", "fruit"],
    art: ["#f7e3cf", "#fac184", "#de7d42", "#bd4f32", "spark"],
    layers: [["Апельсиновый ганаш", "#e19256"], ["Заварной крем с апельсином", "#f0bf7a"], ["Желе с шампанским", "#e9c997"]]
  },
  {
    id: "pear-dorblu", name: "Эклер Груша сыр Дорблю", price: 299, image: "",
    tags: ["Авторский", "Необычный", "Хит"], filters: ["signature", "hit"],
    art: ["#e8ebd9", "#c5ce94", "#909962", "#546843", "leaf"],
    layers: [["Сливочный мусс", "#eee1cb"], ["Ганаш пломбир", "#d9c99e"], ["Грушевая начинка с сыром Дорблю", "#a9af72"]]
  },
  {
    id: "snickers", name: "Эклер Сникерс", price: 249, image: "",
    tags: ["Шоколадный", "С орехами", "Хит"], filters: ["chocolate", "hit"],
    art: ["#f0e2d3", "#9d6951", "#5a382f", "#e5b577", "shards"],
    layers: [["Шоколадная глазурь", "#674134"], ["Карамелизированный арахис", "#d5a26d"], ["Карамельный крем", "#c48d59"]]
  },
  {
    id: "lemon", name: "Эклер Лимонный", price: 249, image: "",
    tags: ["С кислинкой", "Освежающий"], filters: ["fruit"],
    art: ["#f6efd2", "#fff1a8", "#dbbd69", "#fff9e4", "drizzle"],
    layers: [["Меренга и лимонная цедра", "#f1e2bd"], ["Ганаш пломбир", "#eddbb0"], ["Лимонный курд", "#dcb958"]]
  },
  {
    id: "caramel", name: "Эклер Карамельный", price: 249, image: "",
    tags: ["Классика", "Хит"], filters: ["classic", "chocolate", "hit"],
    art: ["#f0e2cc", "#deaa6e", "#a36034", "#ffedc8", "drizzle"],
    layers: [["Карамельная глазурь", "#a86337"], ["Заварной карамельный крем", "#d8a36f"], ["Мягкая карамель и хрустящая крошка", "#c1874b"]]
  },
  {
    id: "coffee-halva", name: "Эклер Кофе-халва", price: 249, image: "",
    tags: ["Авторский", "С орехами"], filters: ["signature"],
    art: ["#eee1d5", "#cfa080", "#925c48", "#eed0a6", "shards"],
    layers: [["Крошка халвы", "#c39a68"], ["Кофейный крем с халвой", "#ad7958"]]
  },
  {
    id: "honey", name: "Эклер Медовый", price: 249, image: "",
    tags: ["Классика"], filters: ["classic"],
    art: ["#f3e5c9", "#ecc78b", "#bb8544", "#fff3d4", "spark"],
    layers: [["Меренга и медовая крошка", "#e1bc84"], ["Ванильный заварной крем", "#ead2a3"], ["Медовый бисквит", "#bc844b"]]
  },
  {
    id: "vanilla", name: "Эклер Ванильный", price: 249, image: "",
    tags: ["Классика", "Без орехов"], filters: ["classic"],
    art: ["#f2e7d6", "#fff4d8", "#ddbe8a", "#80603f", "seeds"],
    layers: [["Глазурь и шоколадный декор", "#b59670"], ["Ванильный заварной крем", "#f1dfb6"]]
  },
  {
    id: "coconut-lime", name: "Эклер Кокос-лайм", price: 249, image: "",
    tags: ["Авторский", "Освежающий"], filters: ["signature", "fruit"],
    art: ["#e6ecdb", "#f5f2d6", "#b4bf86", "#fffbed", "seeds"],
    layers: [["Кокосовый ганаш и стружка", "#e4d8b5"], ["Заварной крем с кокосом и лаймом", "#bdc784"]]
  },
  {
    id: "butter", name: "Эклер Масляный", price: 259, image: "",
    tags: ["Классика"], filters: ["classic"],
    art: ["#f5edda", "#f7e2bb", "#d7b275", "#fffbef", "drizzle"],
    layers: [["Сливочный декор", "#e7c68b"], ["Масляный крем шарлотт", "#f1dbad"]]
  },
  {
    id: "exotic", name: "Эклер Экзотик", price: 249, image: "",
    tags: ["Фруктовый", "С кислинкой"], filters: [],
    art: ["#f8e6c6", "#ffd77e", "#e99b3a", "#fff0cb", "seeds"],
    layers: [["Фруктовая глазурь и кокосовая стружка", "#ebab55"], ["Заварной фруктовый крем", "#f1cc7b"], ["Ганаш пломбир", "#e5d7b2"]]
  }
];

const MOUSSE_DESSERTS = [
  {
    id: "heart", name: "Сердце малина–личи", price: 360, image: "",
    tags: ["Малина", "Личи"], filters: ["fruit", "signature", "hit"],
    art: ["#f3dfe4", "#e9879d", "#a53254", "#ffd9df", "spark", "heart"],
    layers: [["Малиновый велюр", "#b63c63"], ["Мусс из личи", "#f5dbc9"], ["Малиновое конфи", "#a92e53"], ["Бисквит", "#d5a077"]]
  },
  {
    id: "apple", name: "Спелое яблоко", price: 340, image: "",
    tags: ["Яблоко", "Корица"], filters: ["signature", "hit"],
    art: ["#e6ebd8", "#c5d48e", "#77934e", "#566c3e", "leaf", "apple"],
    layers: [["Шоколадный корпус", "#859e62"], ["Ванильный мусс", "#eadab2"], ["Яблочное компоте с корицей", "#adb274"], ["Бисквит", "#cc9b69"]]
  },
  {
    id: "mango-passion", name: "Манго–маракуйя", price: 360, image: "",
    tags: ["Тропические фрукты", "С кислинкой"], filters: ["signature", "hit"],
    art: ["#f7e7c6", "#ffd67f", "#dc782e", "#667a44", "leaf", "mango"],
    layers: [["Шоколадный велюр", "#e4a344"], ["Мусс из манго", "#f6d675"], ["Конфи из маракуйи", "#e3a23d"], ["Ванильный бисквит", "#cc995e"]]
  },
  {
    id: "coffee-bean", name: "Кофейное зерно", price: 320, image: "",
    tags: ["Эспрессо", "Шоколад"], filters: ["chocolate", "signature", "hit"],
    art: ["#eee1d9", "#a66f54", "#522e23", "#4b2920", "seam", "bean"],
    layers: [["Шоколадный корпус", "#6a4135"], ["Мусс с эспрессо", "#be967f"], ["Ганаш из тёмного шоколада", "#624033"], ["Бисквит с какао", "#92654d"]]
  },
  {
    id: "pear-vanilla", name: "Груша–ваниль", price: 340, image: "",
    tags: ["Груша", "Ваниль"], filters: ["signature"],
    art: ["#eef0d9", "#e4dc9c", "#99a263", "#58683c", "leaf", "pear"],
    layers: [["Шоколадный корпус", "#abaf72"], ["Ванильный мусс", "#f1dfb8"], ["Грушевое компоте", "#d4c779"], ["Бисквит", "#c99b69"]]
  },
  {
    id: "cherry", name: "Спелая вишня", price: 350, image: "",
    tags: ["Вишня", "С кислинкой"], filters: ["fruit", "signature"],
    art: ["#f2dfe5", "#de7d92", "#88223f", "#576545", "stem", "cherry"],
    layers: [["Вишнёвый велюр", "#af405a"], ["Сливочный мусс", "#ecd2cb"], ["Вишнёвое конфи", "#9d3352"], ["Бисквит", "#c58d66"]]
  }
];

const DESSERTS = [
  ...ECLAIRS.map((dessert) => ({ ...dessert, kind: "eclair" })),
  ...MOUSSE_DESSERTS.map((dessert) => ({ ...dessert, kind: "mousse" }))
];

const DRINKS = {
  coffee: [
    { name: "Эспрессо", sizes: [[30, 170]], image: "", art: ["espresso", "#eee1d7", "#53362b", "#ddbf91"] },
    { name: "Американо", sizes: [[200, 200], [300, 200]], image: "", art: ["tea", "#e9ded8", "#704935", "#cbab7c"] },
    { name: "Капучино", sizes: [[200, 220], [300, 250]], image: "", art: ["cup", "#f1e4d7", "#ad7351", "#f0d7b6", "foam"] },
    { name: "Флэт уайт", sizes: [[200, 250]], image: "", art: ["cup", "#eee6d8", "#946347", "#f3dbb9", "foam"] },
    { name: "Латте", sizes: [[300, 230], [400, 270]], image: "", art: ["glass", "#f2e6d9", "#a46749", "#f5e1c4", "foam"] },
    { name: "Раф классический", sizes: [[300, 269], [400, 289]], image: "", art: ["glass", "#f3e7d6", "#ba8b64", "#fff1d2", "foam"] },
    { name: "Раф лавандовый", sizes: [[300, 279], [400, 299]], image: "", art: ["glass", "#ece1eb", "#ad82a1", "#f5dfdb", "lavender"] },
    { name: "Раф медовый", sizes: [[300, 279], [400, 299]], image: "", art: ["glass", "#f6e8cd", "#c58d48", "#fae5b3", "honey"] },
    { name: "Раф арахисовый", sizes: [[300, 279], [400, 299]], image: "", art: ["glass", "#efdfcf", "#a77350", "#edcea9", "honey"] },
    { name: "Латте карамельный", sizes: [[300, 279], [400, 299]], image: "", art: ["glass", "#f0dfc9", "#a7653f", "#f3d4a0", "honey"] },
    { name: "Латте баунти", sizes: [[300, 279], [400, 299]], image: "", art: ["glass", "#eee0d5", "#754a3a", "#f6ead7", "cocoa"] },
    { name: "Латте банановый с корицей", sizes: [[300, 329]], image: "", art: ["glass", "#f5eacb", "#b4874d", "#ffedb5", "honey"] }
  ],
  tea: [
    { name: "Чай молочный улун", sizes: [[300, 200]], image: "", art: ["tea", "#eeedd6", "#bdac62", "#e9d483", "leaf"] },
    { name: "Чай чёрный «Белый храм»", sizes: [[300, 200]], image: "", art: ["tea", "#f1e2d4", "#aa6134", "#eabe74"] },
    { name: "Чай травяной", sizes: [[300, 200]], image: "", art: ["tea", "#e7ecd9", "#9d9a51", "#ded88a", "leaf"] },
    { name: "Чай облепиха-маракуйя", sizes: [[300, 219], [400, 239]], image: "", art: ["tea", "#f7e6cb", "#d38438", "#f4c578", "berries"] },
    { name: "Чай лимон-имбирь", sizes: [[300, 219], [400, 239]], image: "", art: ["tea", "#f4edce", "#c49448", "#f4d87a", "lemon"] },
    { name: "Какао с маршмеллоу", sizes: [[300, 249]], image: "", art: ["cup", "#efdfda", "#895948", "#e7b5a2", "marshmallow"] },
    { name: "Матча зелёная", sizes: [[300, 290]], image: "", art: ["glass", "#e5ead7", "#6f8c46", "#d9e3ad", "leaf"] },
    { name: "Горячий шоколад", sizes: [[300, 349]], image: "", art: ["cup", "#eadbd2", "#61392e", "#c99475", "cocoa"] }
  ]
};

const DRINK_EXTRAS = [
  { id: "milk", name: "Альтернативное молоко", label: "Альт. молоко", price: 50 },
  { id: "syrup", name: "Дополнительный сироп", label: "Сироп", price: 50 }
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
  ["hit", "Хиты"], ["classic", "Классика"], ["signature", "Авторские"],
  ["fruit", "Ягодные и цитрус"], ["chocolate", "Шоколад и карамель"]
];

const BOX_MODES = [["mix", "Ассорти (микс)"], ["eclair", "Только эклеры"], ["mousse", "Только корпусные"]];

const BRAND = "Эклерная Елены Токаревой";
const PHONE_TEMPLATE = "+7-(9XX)-XXX-XX-XX";
const PHONE_PREFIX = "+7-(9";
const TIME_ZONE = "Asia/Barnaul";
const BAKERY_HOURS = { open: "09:00", close: "20:30" };
const state = {
  size: 6,
  items: [],
  mode: "mix",
  cart: [],
  ribbon: 0,
  filter: "all",
  corporateSize: 6,
  branch: 0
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

const DECORATIONS = {
  berry: "M104 57c-1-7 8-11 12-6 7-1 10 5 7 11 1 4-6 7-9 5-6 2-12-4-10-10Zm29 3c-1-5 5-8 9-5 5-1 8 5 5 8 1 4-4 6-7 4-4 2-8-3-7-7Z",
  drizzle: "M72 63c8-11 17-11 25-2s17 9 25 0 17-9 25 0 17 9 25 0",
  shards: "m95 60 18-12 1 15Zm25 3 6-17 13 10Zm19 2 17-15-3 18Z",
  seeds: "M87 54a2 2 0 1 0 0 .1Zm16 11a2 2 0 1 0 0 .1Zm12-10a2 2 0 1 0 0 .1Zm13 8a2 2 0 1 0 0 .1Zm13-11a2 2 0 1 0 0 .1Zm17 12a2 2 0 1 0 0 .1Z",
  leaf: "M122 44c-3-13 6-23 19-26-1 13-7 23-19 26Z",
  spark: "m101 51 3 5-3 5-3-5Zm40 10 3 5-3 5-3-5Zm-7-16 2 3-2 3-2-3Z",
  seam: "M97 88c24-1 24-35 47-42",
  stem: "M120 45q-4-17 18-27"
};

const MOUSSE_SHAPES = {
  heart: "M120 44c21-27 56-23 61 4 5 28-33 48-61 61-28-13-66-34-61-61 5-27 40-31 61-4Z",
  apple: "M120 40c26-20 54-5 53 24-2 24-19 42-36 42-7 0-12-5-17-5s-10 5-17 5c-19 0-35-20-36-42-1-28 29-44 53-24Z",
  mango: "M153 28c21 4 33 23 25 39-12 25-41 41-68 37-21-3-31-16-26-33 6-24 44-50 69-43Z",
  bean: "M159 32c25 15 18 42-4 58-26 19-64 18-77-4-11-18 5-38 24-50 18-11 41-14 57-4Z",
  pear: "M120 29c19 0 18 16 28 28 10 11 19 18 17 33-3 15-24 20-45 20-23 0-42-6-44-21-3-16 7-25 16-35 11-11 9-25 28-25Z",
  cherry: "M120 41c13-10 36-9 47 7 11 16 8 34-3 47-12 14-30 14-44 8-14 6-32 6-44-8-11-13-14-31-3-47 11-16 34-17 47-7Z"
};

function dessertArt(dessert, instance, mini = false) {
  const [, light, dark, accent, decoration, shape] = dessert.art;
  const gradient = `glaze-${instance}`;
  const lineDecor = ["drizzle", "stem", "seam"].includes(decoration);
  const filling = shape
    ? `<path d="${MOUSSE_SHAPES[shape]}" fill="url(#${gradient})" stroke="${dark}" stroke-width="1.5"/>
       <path d="M92 66c4-8 9-13 17-17" fill="none" stroke="#fff9e6" stroke-width="4" stroke-linecap="round" opacity=".38"/>`
    : `<path d="M37 73c0-20 17-30 47-30h74c30 0 47 10 47 30S186 99 158 99H84c-28 0-47-6-47-26Z" fill="#be7941" stroke="#985e32" stroke-width="1.5"/>
       <path d="M46 81c17 10 35 12 53 11h49c20 0 33-4 45-12" fill="none" stroke="#f0b575" stroke-width="3" stroke-linecap="round"/>
       <path d="M47 64c0-18 14-25 35-25h76c24 0 41 8 41 25s-16 26-40 26H84c-23 0-37-9-37-26Z" fill="url(#${gradient})" stroke="${dark}" stroke-width="1.5"/>
       <path d="M61 58c7-8 16-10 34-10h55" fill="none" stroke="#fff9e6" stroke-width="3" stroke-linecap="round" opacity=".42"/>`;
  const visual = `<svg viewBox="0 0 240 130" aria-hidden="true">
    <defs><linearGradient id="${gradient}" x2=".28" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
    <ellipse cx="121" cy="105" rx="${shape ? 51 : 77}" ry="8" fill="#573221" opacity=".14"/>
    <g ${shape ? "" : 'transform="rotate(-8 120 67)"'}>
      ${filling}
      <path d="${DECORATIONS[decoration]}" ${lineDecor ? `fill="none" stroke="${accent}" stroke-width="3.3" stroke-linecap="round"` : `fill="${accent}"`}/>
    </g></svg>`;

  return productImage(dessert, visual, mini);
}

function productImage(product, visual, mini = false) {
  if (!product.image) return visual;

  const photo = document.createElement("img");
  photo.src = product.image;
  photo.alt = mini ? "" : product.name;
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
    const hit = dessert.filters.includes("hit") ? '<span class="hit-label">Хит</span>' : "";
    const tags = dessert.tags.filter((tag) => tag !== "Хит").map((tag) => `<li>${tag}</li>`).join("");
    const layers = (dessert.kind === "eclair" ? [...dessert.layers, ["Заварное тесто", "#c48d52"]] : dessert.layers)
      .map(([name, color]) => `<li style="--layer-color:${color}">${name}</li>`).join("");
    return `<article class="dessert-card" data-filters="${[dessert.kind, ...dessert.filters].join(" ")}">
      <div class="dessert-visual" style="--visual:${dessert.art[0]}">${hit}${dessertArt(dessert, `card-${dessert.id}`)}</div>
      <div class="dessert-content">
        <h4>${dessert.name}</h4>
        <ul class="dessert-tags" aria-label="Вкус">${tags}</ul>
        <div class="dessert-action">
          <strong class="dessert-price">${price(dessert.price)}</strong>
        </div>
        <div class="dessert-buttons">
          <button type="button" class="add-dessert" data-add="${dessert.id}" aria-label="В бокс: ${dessert.name}">${icon("plus")} В бокс</button>
          <button type="button" class="add-dessert add-loose" data-loose="${dessert.id}" aria-label="В корзину: ${dessert.name}">${icon("plus")} В корзину</button>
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
  $("box-modes").innerHTML = BOX_MODES.map(([id, name]) =>
    `<button type="button" data-value="${id}">${name}</button>`).join("");
  $("corporate-sizes").innerHTML = Object.keys(CORPORATE_PRICING.boxes).map((size) =>
    `<button type="button" data-value="${size}" aria-label="${size} десертов">${size} шт</button>`).join("");
  $("ribbons").innerHTML = RIBBONS.map(({ name, color, ink }, index) =>
    `<button type="button" class="ribbon-choice" data-value="${index}" title="${name}" aria-label="${name}" style="--swatch:${color};--swatch-ink:${ink}">${icon("check")}</button>`).join("");
}

const DRINK_GARNISH = {
  foam: '<path d="M108 43q12-12 24 0-5 5-12 9-7-4-12-9Z" fill="#fff5df" opacity=".8"/>',
  lavender: '<path d="m151 35 17-17m-12 13 3-10m1 6 9-2" fill="none" stroke="#92769d" stroke-width="3" stroke-linecap="round"/>',
  honey: '<path d="M101 41q9-6 18 0t18 0" fill="none" stroke="#a46337" stroke-width="2.5" stroke-linecap="round"/>',
  cocoa: '<path d="m104 41 12-6 2 9Zm17 3 6-10 10 8Z" fill="#69453a"/>',
  leaf: '<path d="M150 31q2-12 15-14-1 12-15 14Z" fill="#637b44"/>',
  berries: '<g fill="#e49a3e"><circle cx="153" cy="33" r="5"/><circle cx="163" cy="37" r="5"/><circle cx="161" cy="27" r="4"/></g>',
  lemon: '<path d="M146 34q11-14 25-2-8 12-25 2Z" fill="#f3d37e" stroke="#cea14c" stroke-width="1.5"/>',
  marshmallow: '<g fill="#fff2e5" stroke="#dec4bd"><rect x="98" y="28" width="17" height="13" rx="3" transform="rotate(-12 105 35)"/><rect x="120" y="29" width="17" height="13" rx="3" transform="rotate(10 125 35)"/></g>'
};

function drinkArt(drink, instance) {
  const [vessel, , tone, top, garnish] = drink.art;
  const gradient = `drink-color-${instance}`;
  const glass = vessel === "glass";
  const tea = vessel === "tea";
  const espresso = vessel === "espresso";
  const rim = glass ? 34 : 43;
  const body = glass
    ? "M88 34h64l-7 69q-1 8-9 8h-32q-8 0-9-8Z"
    : "M76 43h88l-5 34c-2 17-16 29-34 29h-10c-18 0-32-12-34-29Z";
  const visual = `<svg viewBox="0 0 240 130" aria-hidden="true">
    <defs><linearGradient id="${gradient}" x2="0" y2="1">
      <stop stop-color="${top}"/><stop offset="${glass ? ".43" : ".17"}" stop-color="${tone}"/><stop offset="1" stop-color="${glass ? top : tone}"/>
    </linearGradient></defs>
    <g ${espresso ? 'transform="translate(36 33) scale(.7)"' : ""}>
    <ellipse cx="121" cy="112" rx="${glass ? 45 : 63}" ry="8" fill="#573221" opacity=".16"/>
    ${glass ? "" : '<ellipse cx="122" cy="105" rx="63" ry="10" fill="#fff6e8" stroke="#cfb49c"/><path d="M160 53h10c22 0 22 25-2 29l-11 1" fill="none" stroke="#c6a792" stroke-width="6"/>'}
    <path d="${body}" fill="${glass || tea ? `url(#${gradient})` : "#fff3e0"}" stroke="#b89983" stroke-width="1.5"/>
    <ellipse cx="120" cy="${rim}" rx="${glass ? 32 : 44}" ry="${glass ? 8 : 10}" fill="${top}" stroke="#c4a48a" stroke-width="1.6"/>
    <ellipse cx="120" cy="${rim + 1}" rx="${glass ? 25 : 36}" ry="${glass ? 4 : 6}" fill="${garnish === "foam" ? top : tone}" opacity=".72"/>
    <path d="${glass ? "M99 48l5 48" : "M89 60l3 14c2 8 6 13 12 16"}" fill="none" stroke="#fff9ee" stroke-width="4" stroke-linecap="round" opacity=".55"/>
    <g ${glass ? 'transform="translate(0 -8)"' : ""}>${DRINK_GARNISH[garnish] || ""}</g>
    </g>
  </svg>`;
  return productImage(drink, visual);
}

function renderDrinkMenu() {
  for (const [group, drinks] of Object.entries(DRINKS)) {
    $(`drink-${group}`).innerHTML = drinks.map((drink, index) => {
      const { name, sizes, art } = drink;
      const volume = sizes.length > 1 ? `<label class="sr-only" for="volume-${group}-${index}">Объём</label>
        <select name="size" id="volume-${group}-${index}">${sizes.map(([ml], size) =>
          `<option value="${size}">${ml} мл</option>`).join("")}</select>`
        : `<span class="drink-volume">${sizes[0][0]} мл</span>`;
      const extras = DRINK_EXTRAS.map((extra) =>
        `<label><input type="checkbox" name="extra" value="${extra.id}"><span>${extra.label} <small>+${price(extra.price)}</small></span></label>`).join("");

      return `<article class="drink-card">
        <div class="dessert-visual drink-visual" style="--visual:${art[1]}">${drinkArt(drink, `${group}-${index}`)}</div>
        <form class="drink-form" data-group="${group}" data-drink="${index}">
          <h3>${name}</h3>
          ${volume}
          <fieldset class="drink-extras"><legend class="sr-only">Добавки</legend>${extras}</fieldset>
          <div class="drink-add">
            <output class="drink-price" aria-label="Стоимость напитка">${price(sizes[0][1])}</output>
            <button type="submit" class="button button-primary">${icon("plus")} В корзину</button>
          </div>
        </form>
      </article>`;
    }).join("");
  }
}

function chosenDrink(form) {
  const { name, sizes } = DRINKS[form.dataset.group][Number(form.dataset.drink)];
  const data = new FormData(form);
  const [volume, basePrice] = sizes[Number(data.get("size"))];
  const selectedExtras = data.getAll("extra");
  const extras = DRINK_EXTRAS.filter((extra) => selectedExtras.includes(extra.id));
  const unitPrice = extras.reduce((total, extra) => total + extra.price, basePrice);
  return {
    kind: "drink", title: name, unitPrice,
    details: [`Объём: ${volume} мл`, ...(extras.length ? [`Добавки: ${extras.map((extra) => extra.name.toLowerCase()).join(", ")}`] : [])]
  };
}

function wireDrinks() {
  const tabs = [...$("drink-tabs").querySelectorAll('[role="tab"]')];

  function activateTab(active) {
    tabs.forEach((tab) => {
      const selected = tab === active;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute("aria-selected", String(selected));
      $(tab.getAttribute("aria-controls")).hidden = !selected;
    });
  }

  $("drink-tabs").addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) activateTab(tab);
  });
  $("drink-tabs").addEventListener("keydown", (event) => {
    const current = tabs.indexOf(event.target);
    if (current === -1) return;
    const next = { ArrowLeft: tabs[1 - current], ArrowRight: tabs[1 - current], Home: tabs[0], End: tabs.at(-1) }[event.key];
    if (!next) return;
    event.preventDefault();
    activateTab(next);
    next.focus();
  });

  $("drinks-menu").addEventListener("input", (event) => {
    const form = event.target.closest(".drink-form");
    if (form) form.querySelector(".drink-price").value = price(chosenDrink(form).unitPrice);
  });
  $("drinks-menu").addEventListener("submit", (event) => {
    event.preventDefault();
    addToCart(chosenDrink(event.target));
  });
}

function mapUrl(service, address) {
  const query = encodeURIComponent(`Барнаул, ${address}`);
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
        <a href="${mapUrl("2gis", address)}" target="_blank" rel="noopener noreferrer">2ГИС ${icon("link")}</a>
        <a href="${mapUrl("yandex", address)}" target="_blank" rel="noopener noreferrer">Яндекс Карты ${icon("link")}</a>
      </div>` : ""}
    </div>`).join("");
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
  return { complete, savings, total: subtotal - savings };
}

function corporateQuote() {
  const count = Number($("corporate-quantity").value);
  const logo = $("corporate-card").checked;
  const [, percent] = CORPORATE_PRICING.tiers.find(([threshold]) => count >= threshold);
  const desserts = CORPORATE_PRICING.boxes[state.corporateSize] * count;
  const savings = Math.round(desserts * percent / 100);
  const total = desserts - savings + (logo ? count * CORPORATE_PRICING.cardPrice : 0);
  return { count, logo, percent, savings, total };
}

const plurals = new Intl.PluralRules("ru");

function boxComposition() {
  const eclairs = state.items.filter(({ kind }) => kind === "eclair").length;
  return { eclair: eclairs, mousse: state.items.length - eclairs };
}

function boxTitle() {
  const { eclair, mousse } = boxComposition();
  if (!eclair && !mousse) return "Ваш бокс";
  if (!mousse) return `Бокс эклеров (${eclair} шт)`;
  if (!eclair) return `Бокс корпусных десертов (${mousse} шт)`;
  const eclairLabel = { one: "эклер", few: "эклера", many: "эклеров" }[plurals.select(eclair)];
  const mousseLabel = mousse === 1 ? "корпусный" : "корпусных";
  return `Бокс ассорти (${eclair} ${eclairLabel} + ${mousse} ${mousseLabel})`;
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
    return `<li class="slot filled" data-kind="${dessert.kind}" style="--visual:${dessert.art[0]}">
      <span class="slot-art">${dessertArt(dessert, `slot-${index}`, true)}</span>
      <span class="slot-name" title="${dessert.name}">${dessert.name.replace(/^Эклер /, "")}</span>
      <button type="button" class="remove-dessert" data-remove="${index}" aria-label="Убрать: ${dessert.name}">${icon("close")}</button>
    </li>`;
  }).join("");
  setPressed($("box-sizes"), state.size);
  setPressed($("box-modes"), state.mode);
  $("box-title").textContent = boxTitle();
  $("box-count").textContent = `${count} из ${state.size}`;
  $("box-total").textContent = price(total);
  $("box-savings").hidden = !savings;
  $("box-savings").textContent = savings ? `Скидка ${price(savings)}` : "";
  $("clear-box").disabled = count === 0;
  $("fill-hits").disabled = count === state.size;
  boxFeedback();
}

function updateRibbon() {
  const ribbon = RIBBONS[state.ribbon];
  setPressed($("ribbons"), state.ribbon);
  $("box").style.setProperty("--ribbon", ribbon.color);
  $("ribbon-name").textContent = ribbon.name;
}

function updateCorporate() {
  const { count, percent, total } = corporateQuote();
  setPressed($("corporate-sizes"), state.corporateSize);
  $("quantity-output").value = count;
  $("corporate-total").textContent = price(total);
  $("corporate-discount").textContent = percent ? `Объёмная скидка −${percent}%` : "Скидка от 10 коробок";
}

function cartQuote() {
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = state.cart.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const savings = state.cart.reduce((sum, item) => sum + item.quantity * item.savings, 0);
  const approximate = state.cart.some((item) => item.kind === "corporate");
  return { count, total, savings, approximate };
}

function updateOrderSummary() {
  const summary = $("order-summary");
  const { count, total, savings, approximate } = cartQuote();
  if (!count) {
    const message = document.createElement("p");
    message.textContent = "Добавьте товары в корзину, чтобы оформить предзаказ.";
    const link = document.createElement("a");
    link.href = "#builder";
    link.textContent = "К десертам и боксам";
    summary.replaceChildren(message, link);
    return;
  }

  const list = document.createElement("ul");
  for (const item of state.cart) {
    const line = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = `${item.title} × ${item.quantity} · ${price(item.unitPrice * item.quantity)}`;
    line.append(title);
    if (item.details.length) {
      const details = document.createElement("p");
      details.textContent = item.details.join("\n");
      line.append(details);
    }
    list.append(line);
  }

  const amount = document.createElement("strong");
  amount.textContent = `${approximate ? "Ориентировочный итог" : "Итого"}: ${price(total)}`;
  const edit = document.createElement("button");
  edit.className = "text-button";
  edit.type = "button";
  edit.dataset.openCart = "";
  edit.setAttribute("aria-haspopup", "dialog");
  edit.textContent = "Изменить корзину";
  summary.replaceChildren(list);
  if (savings) {
    const discount = document.createElement("p");
    discount.textContent = `Скидка на наборы: ${price(savings)}`;
    summary.append(discount);
  }
  summary.append(amount, edit);
}

function cartItemRow(item, index) {
  const row = document.createElement("li");
  row.className = "cart-item";
  row.innerHTML = `<div class="cart-item-heading"><strong></strong><span>${price(item.unitPrice * item.quantity)}</span></div>
    <p class="cart-item-details"></p>
    <div class="cart-item-actions">
      <div class="cart-stepper">
        <button type="button" data-cart-action="decrease" data-cart-index="${index}">${icon("minus")}</button>
        <span>${item.quantity}</span>
        <button type="button" data-cart-action="increase" data-cart-index="${index}">${icon("plus")}</button>
      </div>
      <button type="button" class="cart-remove" data-cart-action="remove" data-cart-index="${index}">${icon("close")}</button>
    </div>`;
  row.querySelector("strong").textContent = item.title;
  const details = row.querySelector(".cart-item-details");
  details.textContent = item.details.join("\n");
  details.hidden = !item.details.length;
  const labels = { decrease: "Уменьшить количество", increase: "Увеличить количество", remove: "Удалить" };
  row.querySelectorAll("button").forEach((button) => button.setAttribute("aria-label", `${labels[button.dataset.cartAction]}: ${item.title}`));
  return row;
}

function updateCart() {
  const { count, total, savings, approximate } = cartQuote();
  const formatted = price(total);
  const label = { one: "позиция", few: "позиции", many: "позиций" }[plurals.select(count)];
  $("header-count").textContent = count;
  $("header-total").textContent = formatted;
  $("bar-count").textContent = `${count} ${label}`;
  $("bar-total").textContent = formatted;
  $("cart-bar").hidden = !count;
  document.body.classList.toggle("has-cart", Boolean(count));
  $("cart-empty").hidden = Boolean(count);
  $("cart-footer").hidden = !count;
  $("cart-items").hidden = !count;
  $("cart-items").replaceChildren(...state.cart.map(cartItemRow));
  $("cart-total-label").textContent = approximate ? "Ориентировочный итог" : "Итого";
  $("cart-total").textContent = formatted;
  $("cart-savings").hidden = !savings;
  $("cart-savings").textContent = savings ? `Скидка на наборы ${price(savings)}` : "";
  updateOrderSummary();
}

function addToCart({ kind, title, unitPrice, details = [], savings = 0 }) {
  const key = JSON.stringify([kind, title, unitPrice, details, savings]);
  const existing = state.cart.find((item) => item.key === key);
  if (existing) existing.quantity += 1;
  else state.cart.push({ key, kind, title, unitPrice, details, savings, quantity: 1 });
  updateCart();
  orderFeedback();
  $("cart-status").textContent = `Добавлено: ${title}. Сумма корзины: ${$("header-total").textContent}.`;
}

function goTo(element) {
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: "start" });
}

function wireCart() {
  const dialog = $("cart");
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-open-cart]") && !dialog.open) dialog.showModal();
  });
  $("cart-items").addEventListener("click", (event) => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;
    const index = Number(button.dataset.cartIndex);
    const action = button.dataset.cartAction;
    const item = state.cart[index];
    if (action === "increase") item.quantity += 1;
    else if (action === "decrease") item.quantity -= 1;

    const removed = action === "remove" || item.quantity === 0;
    if (removed) state.cart.splice(index, 1);
    updateCart();
    $("cart-status").textContent = `Позиций в корзине: ${$("header-count").textContent}. Сумма: ${$("cart-total").textContent}.`;
    const nextIndex = Math.min(index, state.cart.length - 1);
    const next = $("cart-items").querySelector(`[data-cart-index="${nextIndex}"][data-cart-action="${action}"]`);
    (next || dialog.querySelector(".dialog-close")).focus({ preventScroll: true });
  });
  $("cart-checkout").addEventListener("click", () => {
    dialog.close();
    goTo($("order"));
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog && event.clientX < dialog.getBoundingClientRect().left) dialog.close();
  });
}

function fitsBoxMode(dessert) {
  return state.mode === "mix" || dessert.kind === state.mode;
}

function addGiftBox() {
  if (!state.items.every(fitsBoxMode)) {
    boxFeedback("Состав бокса не соответствует выбранному формату. Уберите лишние десерты или выберите ассорти.");
    return;
  }
  const { complete, total, savings } = giftQuote();
  if (!complete) {
    boxFeedback("Добавьте десерты во все ячейки.");
    return;
  }
  const flavors = new Map();
  state.items.forEach(({ name }) => flavors.set(name, (flavors.get(name) || 0) + 1));
  const composition = [...flavors].sort(([first], [second]) => first.localeCompare(second, "ru"))
    .map(([name, count]) => `${name} × ${count}`);
  addToCart({
    kind: "box", title: boxTitle(), unitPrice: total, savings,
    details: [
      `Вкусы: ${composition.join(", ")}`,
      `Лента: ${RIBBONS[state.ribbon].name.toLowerCase()}`,
      `Открытка: ${$("greeting").value.trim() || "без подписи"}`
    ]
  });
  boxFeedback("Бокс добавлен в корзину.");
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

function fillBox() {
  const hits = DESSERTS.filter(({ filters }) => filters.includes("hit"));
  while (state.items.length < state.size) {
    const counts = boxComposition();
    const kind = state.mode === "mix" ? (counts.eclair <= counts.mousse ? "eclair" : "mousse") : state.mode;
    const favorites = hits.filter((dessert) => dessert.kind === kind);
    const uses = (dessert) => state.items.filter((item) => item === dessert).length;
    const next = favorites.reduce((leastUsed, favorite) => uses(favorite) < uses(leastUsed) ? favorite : leastUsed);
    state.items.push(next);
  }
  updateBox();
  $("add-box").focus({ preventScroll: true });
}

function wireBuilder() {
  const modeNotice = $("box-mode-notice");
  let modeNoticeTimer;

  watchGroup("filters", (filter) => {
    state.filter = filter;
    updateFilter();
  });
  watchGroup("box-modes", (mode) => {
    state.mode = mode;
    state.filter = mode === "mix" ? "all" : mode;
    const previousCount = state.items.length;
    state.items = state.items.filter(fitsBoxMode);
    updateFilter();
    updateBox();
    clearTimeout(modeNoticeTimer);
    modeNotice.textContent = "";
    if (state.items.length < previousCount) {
      modeNotice.textContent = "Убрали лишние позиции под выбранный формат бокса.";
      modeNoticeTimer = setTimeout(() => { modeNotice.textContent = ""; }, 2400);
    }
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
    const loose = event.target.closest("[data-loose]");
    if (loose) {
      const dessert = DESSERTS.find(({ id }) => id === loose.dataset.loose);
      addToCart({ kind: "dessert", title: dessert.name, unitPrice: dessert.price });
      return;
    }

    const add = event.target.closest("[data-add]");
    if (add) {
      if (state.items.length === state.size) {
        boxFeedback("Бокс уже полон. Выберите коробку побольше или освободите ячейку.");
        goTo($("box"));
        return;
      }
      const dessert = DESSERTS.find(({ id }) => id === add.dataset.add);
      if (state.mode !== "mix" && (state.mode !== dessert.kind || state.items.some((item) => item.kind !== dessert.kind))) {
        state.mode = "mix";
      }
      state.items.push(dessert);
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
  $("fill-hits").addEventListener("click", fillBox);
  $("greeting").addEventListener("input", (event) => {
    $("postcard-text").textContent = event.target.value.trim() || "Здесь будет ваше поздравление";
  });
  $("add-box").addEventListener("click", addGiftBox);
}

function wireReviews() {
  const track = $("review-grid");
  const slides = [...track.querySelectorAll(".review")];
  const dots = [...$("review-dots").querySelectorAll("button")];

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => track.scrollTo({ left: slides[index].offsetLeft }));
  });
  track.addEventListener("scroll", () => {
    const nearest = slides.reduce((closest, slide) =>
      Math.abs(slide.offsetLeft - track.scrollLeft) < Math.abs(closest.offsetLeft - track.scrollLeft) ? slide : closest);
    dots.forEach((dot, index) => {
      if (slides[index] === nearest) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }, { passive: true });
}

function wireCorporate() {
  watchGroup("corporate-sizes", (value) => {
    state.corporateSize = Number(value);
    updateCorporate();
  });
  $("corporate-quantity").addEventListener("input", updateCorporate);
  $("corporate-card").addEventListener("change", updateCorporate);
  $("add-corporate").addEventListener("click", () => {
    const { count, logo, percent, savings, total } = corporateQuote();
    addToCart({
      kind: "corporate", title: "Корпоративные наборы", unitPrice: total, savings,
      details: [
        `Коробок в расчёте: ${count} · десертов в каждой: ${state.corporateSize}`,
        `Открытка с логотипом: ${logo ? "да" : "нет"}`,
        ...(percent ? [`Объёмная скидка: ${percent}%`] : [])
      ]
    });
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
  const { total, savings, approximate } = cartQuote();
  const items = state.cart.map((item) =>
    [`${item.title} × ${item.quantity} — ${price(item.unitPrice * item.quantity)}`, ...item.details].join("\n")).join("\n\n");
  return [
    `Предзаказ · ${BRAND}`, "", items, "",
    ...(savings ? [`Скидка на наборы: ${price(savings)}`] : []),
    `${approximate ? "Ориентировочный итог" : "Итого"}: ${price(total)}`, "", place,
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

  form.addEventListener("input", (event) => {
    orderFeedback();
    if (event.target.name === "customer" || event.target.name === "address") event.target.setCustomValidity("");
  });
  $("order-date").addEventListener("change", applyPickupBounds);
  form.querySelector('[type="submit"]').addEventListener("click", applyPickupBounds);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    applyPickupBounds();
    if (!state.cart.length) {
      orderFeedback("Добавьте товары в корзину перед оформлением.");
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
renderDrinkMenu();
renderBranches();
updateFilter();
updateBox();
updateRibbon();
updateCorporate();
updateCart();
applyPickupBounds();
wireBuilder();
wireDrinks();
wireReviews();
wireCorporate();
wireCart();
wirePhone();
wireOrder();
wireMenu();
