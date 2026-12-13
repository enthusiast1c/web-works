"use strict";

const DESSERTS = [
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

const DRINKS = {
  coffee: [
    { name: "Эспрессо", sizes: [[30, 170]] },
    { name: "Американо", sizes: [[200, 200], [300, 200]] },
    { name: "Капучино", sizes: [[200, 220], [300, 250]] },
    { name: "Флэт уайт", sizes: [[200, 250]] },
    { name: "Латте", sizes: [[300, 230], [400, 270]] },
    { name: "Раф классический", sizes: [[300, 269], [400, 289]] },
    { name: "Раф", variants: ["Раф лавандовый", "Раф медовый", "Раф арахисовый"], sizes: [[300, 279], [400, 299]] },
    { name: "Латте с добавками", variants: ["Латте карамельный", "Латте баунти"], sizes: [[300, 279], [400, 299]] },
    { name: "Латте банановый с корицей", sizes: [[300, 329]] }
  ],
  tea: [
    { name: "Листовой чай", variants: ["Чай молочный улун", "Чай чёрный «Белый храм»", "Чай травяной"], sizes: [[300, 200]] },
    { name: "Фруктовый чай", variants: ["Чай облепиха-маракуйя", "Чай лимон-имбирь"], sizes: [[300, 219], [400, 239]] },
    { name: "Какао с маршмеллоу", sizes: [[300, 249]] },
    { name: "Матча зелёная", sizes: [[300, 290]] },
    { name: "Горячий шоколад", sizes: [[300, 349]] }
  ]
};

const DRINK_EXTRAS = [
  { id: "milk", name: "Альтернативное молоко", price: 50 },
  { id: "syrup", name: "Дополнительный сироп", price: 50 }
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
  ["all", "Все"], ["hit", "Хиты"], ["classic", "Классика"], ["signature", "Авторские"],
  ["fruit", "Ягодные и цитрус"], ["chocolate", "Шоколад и карамель"]
];

const BRAND = "Эклерная Елены Токаревой";
const PHONE_TEMPLATE = "+7-(9XX)-XXX-XX-XX";
const PHONE_PREFIX = "+7-(9";
const TIME_ZONE = "Asia/Barnaul";
const BAKERY_HOURS = { open: "09:00", close: "20:30" };
const state = {
  size: 6,
  items: [],
  drinks: [],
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

const DECORATIONS = {
  berry: "M104 57c-1-7 8-11 12-6 7-1 10 5 7 11 1 4-6 7-9 5-6 2-12-4-10-10Zm29 3c-1-5 5-8 9-5 5-1 8 5 5 8 1 4-4 6-7 4-4 2-8-3-7-7Z",
  drizzle: "M72 63c8-11 17-11 25-2s17 9 25 0 17-9 25 0 17 9 25 0",
  shards: "m95 60 18-12 1 15Zm25 3 6-17 13 10Zm19 2 17-15-3 18Z",
  seeds: "M87 54a2 2 0 1 0 0 .1Zm16 11a2 2 0 1 0 0 .1Zm12-10a2 2 0 1 0 0 .1Zm13 8a2 2 0 1 0 0 .1Zm13-11a2 2 0 1 0 0 .1Zm17 12a2 2 0 1 0 0 .1Z",
  leaf: "M122 44c-3-13 6-23 19-26-1 13-7 23-19 26Z",
  spark: "m101 51 3 5-3 5-3-5Zm40 10 3 5-3 5-3-5Zm-7-16 2 3-2 3-2-3Z"
};

function dessertArt(dessert, instance, mini = false) {
  const [, light, dark, accent, decoration] = dessert.art;
  const gradient = `glaze-${instance}`;
  const visual = `<svg viewBox="0 0 240 130" aria-hidden="true">
    <defs><linearGradient id="${gradient}" x2=".28" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
    <ellipse cx="121" cy="104" rx="77" ry="8" fill="#573221" opacity=".14"/>
    <g transform="rotate(-8 120 67)">
      <path d="M37 73c0-20 17-30 47-30h74c30 0 47 10 47 30S186 99 158 99H84c-28 0-47-6-47-26Z" fill="#be7941" stroke="#985e32" stroke-width="1.5"/>
      <path d="M46 81c17 10 35 12 53 11h49c20 0 33-4 45-12" fill="none" stroke="#f0b575" stroke-width="3" stroke-linecap="round"/>
      <path d="M47 64c0-18 14-25 35-25h76c24 0 41 8 41 25s-16 26-40 26H84c-23 0-37-9-37-26Z" fill="url(#${gradient})" stroke="${dark}" stroke-width="1.5"/>
      <path d="M61 58c7-8 16-10 34-10h55" fill="none" stroke="#fff9e6" stroke-width="3" stroke-linecap="round" opacity=".42"/>
      <path d="${DECORATIONS[decoration]}" ${decoration === "drizzle" ? `fill="none" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"` : `fill="${accent}"`}/>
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
    const hit = dessert.filters.includes("hit") ? '<span class="hit-label">Хит</span>' : "";
    const tags = dessert.tags.filter((tag) => tag !== "Хит").map((tag) => `<li>${tag}</li>`).join("");
    const layers = [...dessert.layers, ["Заварное тесто", "#c48d52"]]
      .map(([name, color]) => `<li style="--layer-color:${color}">${name}</li>`).join("");
    return `<article class="dessert-card" data-filters="${dessert.filters.join(" ")}">
      <div class="dessert-visual" style="--visual:${dessert.art[0]}">${hit}${dessertArt(dessert, `card-${dessert.id}`)}</div>
      <div class="dessert-content">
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

function renderDrinkMenu() {
  for (const [group, drinks] of Object.entries(DRINKS)) {
    $(`drink-${group}`).innerHTML = drinks.map(({ name, sizes, variants }, index) => {
      const flavor = variants ? `<label>Вкус<select name="flavor">${variants.map((variant) => `<option>${variant}</option>`).join("")}</select></label>` : "";
      const volume = sizes.length > 1 ? `<label>Объём<select name="size">${sizes.map(([ml, amount], size) =>
        `<option value="${size}">${ml} мл · ${price(amount)}</option>`).join("")}</select></label>` : "";
      const extras = DRINK_EXTRAS.map((extra) =>
        `<label><input type="checkbox" name="extra" value="${extra.id}"><span>${extra.name} (+${price(extra.price)})</span></label>`).join("");
      const minPrice = sizes[0][1];
      const priceLabel = sizes.some(([, amount]) => amount !== minPrice) ? `от ${price(minPrice)}` : price(minPrice);
      const variantLabel = variants?.map((variant) => variant.replace(/^(Раф|Латте|Чай) /, "")).join(" · ");

      return `<details class="drink-option" name="drink-options">
        <summary>
          <span><strong>${name}</strong><small>${variantLabel ? `${variantLabel} · ` : ""}${sizes.map(([ml]) => ml).join(" / ")} мл</small></span>
          <span class="drink-base-price">${priceLabel}</span>${icon("chevron")}
        </summary>
        <form class="drink-form" data-group="${group}" data-drink="${index}">
          ${flavor}${volume}
          <fieldset class="drink-extras"><legend class="field-label">Добавки</legend>${extras}</fieldset>
          <div class="drink-add">
            <output class="drink-price" aria-label="Стоимость напитка">${price(minPrice)}</output>
            <button type="submit" class="button button-primary">${icon("plus")} Добавить к заказу</button>
          </div>
          <p class="drink-feedback" role="status"></p>
        </form>
      </details>`;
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
    name: data.get("flavor") || name,
    volume,
    extras: extras.map((extra) => extra.name.toLowerCase()).join(", "),
    unitPrice
  };
}

function drinksSubtotal() {
  return state.drinks.reduce((sum, { unitPrice, quantity }) => sum + unitPrice * quantity, 0);
}

function drinkLabel({ name, volume, extras }) {
  return `${name}, ${volume} мл${extras ? ` · ${extras}` : ""}`;
}

function updateDrinkCart() {
  const cart = $("drink-cart-items");
  const empty = state.drinks.length === 0;
  cart.hidden = empty;
  $("drinks-empty").hidden = !empty;
  $("drinks-subtotal").hidden = empty;
  cart.innerHTML = state.drinks.map((drink, index) => `<li>
    <div><strong>${drink.name}</strong><small>${drink.volume} мл × ${drink.quantity}${drink.extras ? ` · ${drink.extras}` : ""}</small></div>
    <span>${price(drink.unitPrice * drink.quantity)}</span>
    <button type="button" class="drink-remove" data-remove-drink="${index}" aria-label="Убрать одну порцию: ${drinkLabel(drink)}">${icon("close")}</button>
  </li>`).join("");
  $("drinks-total").textContent = price(drinksSubtotal());
  updateBoxTotals();
  updateOrderSummary();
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
    if (!form) return;
    form.querySelector(".drink-price").value = price(chosenDrink(form).unitPrice);
    form.querySelector(".drink-feedback").textContent = "";
  });

  $("drinks-menu").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    const drink = chosenDrink(form);
    const existing = state.drinks.find((item) =>
      item.name === drink.name && item.volume === drink.volume && item.extras === drink.extras);
    if (existing) existing.quantity += 1;
    else state.drinks.push({ ...drink, quantity: 1 });
    updateDrinkCart();
    form.querySelector(".drink-feedback").textContent = `Добавлено: ${drinkLabel(drink)}.`;
  });

  $("drink-cart-items").addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-drink]");
    if (!button) return;
    const index = Number(button.dataset.removeDrink);
    const drink = state.drinks[index];
    drink.quantity -= 1;
    if (!drink.quantity) state.drinks.splice(index, 1);
    updateDrinkCart();
    const next = $("drink-cart-items").querySelectorAll("[data-remove-drink]")[Math.min(index, state.drinks.length - 1)];
    (next || $("drinks-cart-title")).focus();
    $("drink-status").textContent = `Убрана одна порция: ${drinkLabel(drink)}. Напитки всего: ${price(drinksSubtotal())}.`;
  });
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
        <a href="${mapUrl("2gis", address)}" target="_blank" rel="noopener noreferrer">2ГИС ${icon("link")}</a>
        <a href="${mapUrl("yandex", address)}" target="_blank" rel="noopener noreferrer">Яндекс Карты ${icon("link")}</a>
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

function updateBoxTotals() {
  const { total, savings } = giftQuote();
  const drinks = drinksSubtotal();
  $("box-total").textContent = price(total + drinks);
  $("mobile-total").textContent = price(total + drinks);
  $("box-savings").hidden = !savings;
  $("box-savings").textContent = savings ? `Скидка ${price(savings)}` : "";
  $("box-drinks").hidden = !drinks;
  $("box-drinks").textContent = drinks ? `Напитки: ${price(drinks)}` : "";
}

function updateBox() {
  const { columns } = BOX_FORMATS[state.size];
  const count = state.items.length;
  const slots = $("box-slots");
  slots.style.setProperty("--columns", columns);
  slots.innerHTML = Array.from({ length: state.size }, (_, index) => {
    const dessert = state.items[index];
    if (!dessert) return `<li class="slot"><span class="sr-only">Свободная ячейка</span>${icon("plus")}</li>`;
    return `<li class="slot filled" style="--visual:${dessert.art[0]}">
      <span class="slot-art">${dessertArt(dessert, `slot-${index}`, true)}</span>
      <span class="slot-name" title="${dessert.name}">${dessert.name.replace(/^Эклер /, "")}</span>
      <button type="button" class="remove-dessert" data-remove="${index}" aria-label="Убрать: ${dessert.name}">${icon("close")}</button>
    </li>`;
  }).join("");
  setPressed($("box-sizes"), state.size);
  $("header-count").textContent = count;
  $("box-count").textContent = `${count} из ${state.size} десертов`;
  $("mobile-count").textContent = `Бокс: ${count} из ${state.size}`;
  updateBoxTotals();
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

function giftLines({ savings }) {
  const quantities = new Map();
  state.items.forEach(({ name }) => quantities.set(name, (quantities.get(name) || 0) + 1));
  const flavors = [...quantities].map(([name, count]) => `${name} × ${count}`);
  return [
    `Подарочный бокс на ${state.size} десертов`,
    flavors.length ? `Состав: ${flavors.join(", ")}` : "Десерты ещё не выбраны",
    `Лента: ${RIBBONS[state.ribbon].name.toLowerCase()}`,
    `Открытка: ${$("greeting").value.trim() || "без подписи"}`,
    ...(savings ? [`Скидка: ${price(savings)}`] : [])
  ];
}

function corporateLines({ count, logo, percent }) {
  return [
    "Праздничные и корпоративные наборы",
    `Коробок: ${count} · десертов в каждой: ${state.corporateSize}`,
    `Открытка с логотипом: ${logo ? "да" : "нет"}`,
    ...(percent ? [`Объёмная скидка: ${percent}%`] : [])
  ];
}

function orderLines() {
  const corporate = state.orderType === "corporate";
  const quote = corporate ? corporateQuote() : giftQuote();
  const lines = corporate ? corporateLines(quote) : giftLines(quote);
  const subtotal = drinksSubtotal();
  if (subtotal) {
    lines.push(`${corporate ? "Бюджет наборов" : "Стоимость бокса"}: ${price(quote.total)}`, "Напитки:");
    state.drinks.forEach((drink) => {
      lines.push(`- ${drinkLabel(drink)} × ${drink.quantity} — ${price(drink.unitPrice * drink.quantity)}`);
    });
    lines.push(`Напитки всего: ${price(subtotal)}`);
  }
  lines.push(`${corporate ? "Ориентировочный бюджет" : "Итого"}: ${price(quote.total + subtotal)}`);
  return lines;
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
renderDrinkMenu();
renderBranches();
updateFilter();
updateBox();
updateRibbon();
updateCorporate();
applyPickupBounds();
updateMobileBar();
wireBuilder();
wireDrinks();
wireCorporate();
wirePhone();
wireOrder();
wireMenu();
