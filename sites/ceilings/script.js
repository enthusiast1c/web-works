const rates = {
  fabrics: { matte: 440, satin: 560, textile: 1550 },
  profiles: { seamless: 420, shadow: 730, floating: 1290 },
  spots: 720,
  line: 2150,
  curtain: 1850,
  installation: 420,
  minimumInstallation: 4500
};

const diagrams = {
  shadow: `
    <path class="diagram-concrete" fill="url(#concrete)" d="M66 54h75v178H66z"/>
    <path class="diagram-metal" d="M141 112h49v8h-12v32h-12v-19h-15v10h-10z"/>
    <path class="diagram-fabric" d="M172 142v10h284"/>
    <path class="diagram-guide" d="M56 87h45m94-7h34v37h-44m193 70v-35m-47 35h47"/>
    <path class="diagram-measure" d="M141 155v48m29-48v48m-29-8h29m-33 4 8-8m21 8 8-8"/>
    <text class="diagram-text" x="22" y="81">Стена</text>
    <text class="diagram-text" x="198" y="73">Алюминиевый профиль</text>
    <text class="diagram-text" x="331" y="209">Полотно</text>
    <text class="diagram-dimension" x="155" y="225" text-anchor="middle">7 мм</text>
  `,
  floating: `
    <path class="diagram-concrete" fill="url(#concrete)" d="M66 54h75v178H66z"/>
    <path class="diagram-metal" d="M141 103h81v9h-10v42h-15v-22h-29v12h-9v-32h-18z"/>
    <path class="diagram-fabric" d="M206 141v13h250"/>
    <path class="diagram-led" d="M169 137h17v6h-17z"/>
    <path class="diagram-guide" d="M56 86h46m128-14h28v36h-42m-30 32 49 37h30m114 9v-32m-48 32h48"/>
    <path class="diagram-measure" d="M141 151v55m62-48v48m-62-8h62m-66 4 8-8m50 8 8-8"/>
    <text class="diagram-text" x="22" y="80">Стена</text>
    <text class="diagram-text" x="236" y="65">Парящий профиль</text>
    <text class="diagram-text" x="238" y="195">LED</text>
    <text class="diagram-text" x="331" y="208">Полотно</text>
    <text class="diagram-dimension" x="172" y="225" text-anchor="middle">20 мм</text>
  `,
  line: `
    <path class="diagram-concrete" fill="url(#concrete)" d="M66 54h388v29H141v149H66z"/>
    <path class="diagram-metal" d="M141 118h21v39h-11v-30h-10zm120-35h9v31h-9zm-22 31h52v35h15v8h-25v-35h-32v35h-26v-8h16z"/>
    <path class="diagram-fabric" d="M156 144v13h77m59 0h163"/>
    <path class="diagram-led" d="M252 127h25v5h-25zm-6 23h39v6h-39z"/>
    <path class="diagram-guide" d="M56 91h47m176 13h68m-70 25 36 57h22m42-29v46h-45"/>
    <path class="diagram-measure" d="M245 160v45m40-45v45m-40-8h40m-44 4 8-8m32 8 8-8"/>
    <text class="diagram-text" x="22" y="85">Стена</text>
    <text class="diagram-text" x="333" y="97">Профиль линии</text>
    <text class="diagram-text" x="339" y="190">LED</text>
    <text class="diagram-text" x="332" y="223">Полотно</text>
    <text class="diagram-dimension" x="265" y="224" text-anchor="middle">35 мм</text>
  `,
  curtain: `
    <path class="diagram-concrete" fill="url(#concrete)" d="M66 54h388v29H141v149H66z"/>
    <path class="diagram-metal" d="M159 86h117v14h-10v-6h-21v6h-26v-6h-22v6h-27v-6h-11zm130-3h10v63h25v12h-15v-6h-20z"/>
    <path class="diagram-curtain" d="M184 99v13q13 9 10 26l-8 71m45-110v17q13 10 10 32l-7 61"/>
    <path class="diagram-fabric" d="M317 151v7h139"/>
    <path class="diagram-guide" d="M56 91h47m166 0h82m-47 37h58m15 30v28h-44"/>
    <path class="diagram-measure" d="M141 201v27m148-72v72m-148-8h148m-152 4 8-8m140 8 8-8"/>
    <text class="diagram-text" x="22" y="85">Стена</text>
    <text class="diagram-text" x="347" y="105">Карниз</text>
    <text class="diagram-text" x="339" y="144">Профиль ниши</text>
    <text class="diagram-text" x="333" y="205">Полотно</text>
    <text class="diagram-dimension" x="215" y="246" text-anchor="middle">150 мм</text>
  `
};

const systems = {
  shadow: {
    name: "Теневой EuroKraab",
    description: "Чёрный алюминиевый профиль оставляет вдоль стены ровный теневой зазор 7 мм. Вставка по периметру не нужна.",
    application: "Гостиные и кухни с гладкими стенами.",
    rate: rates.profiles.shadow,
    option: "#profile"
  },
  floating: {
    name: "Парящий с LED",
    description: "Спрятанная в профиле LED-лента освещает стену по периметру. Контур можно включать отдельно от основного света.",
    application: "Спальни, гостиные и коридоры, где нужен мягкий вечерний свет.",
    rate: rates.profiles.floating,
    option: "#profile"
  },
  line: {
    name: "Световые линии",
    description: "Алюминиевый профиль с LED-лентой и матовым рассеивателем встроен в плоскость потолка. Ширина линии — 35 мм.",
    application: "Коридоры, кухонные зоны и домашние кабинеты.",
    rate: rates.line,
    option: "#line-count"
  },
  curtain: {
    name: "Скрытый карниз для штор",
    description: "Карниз крепится в нише у окна. Полотно подходит к краю ниши, а крепления и направляющие скрыты за шторой.",
    application: "Спальни и гостиные со шторами от потолка до пола.",
    rate: rates.curtain,
    option: "#curtain"
  }
};

const numberFormat = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });
const formatNumber = value => numberFormat.format(value);
const rubles = value => `${formatNumber(value)} ₽`;
const rangeLength = document.querySelector("#room-length");
const rangeWidth = document.querySelector("#room-width");
const fabric = document.querySelector("#fabric");
const profile = document.querySelector("#profile");
const curtain = document.querySelector("#curtain");
const counterValues = { spots: 0, line: 0 };
const maxCount = 40;
const steppers = [...document.querySelectorAll(".stepper")];
const roomDrawing = document.querySelector("#room-drawing");
const quoteItems = document.querySelector("#quote-items");
const quoteTotal = document.querySelector("#quote-total");
let currentTotal = 0;

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#navigation");

function setMenu(open) {
  navigation.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
}

menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});

const scene = document.querySelector("#scene");
document.querySelectorAll("[data-light]").forEach(control => {
  const updateLight = () => scene.classList.toggle(control.dataset.light, control.checked);
  control.addEventListener("change", updateLight);
  updateLight();
});

const hero = document.querySelector(".hero");
const glow = document.querySelector(".hero-glow");
const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
let glowFrame = 0;
let glowIsMoving = false;
let glowX = 0;
let glowY = 0;
let targetX = 0;
let targetY = 0;
let heroBounds;

function drawGlow() {
  glowFrame = 0;
  glowX += (targetX - glowX) * .17;
  glowY += (targetY - glowY) * .17;
  glow.style.transform = `translate3d(${glowX - 320}px, ${glowY - 320}px, 0)`;
  if (Math.hypot(targetX - glowX, targetY - glowY) > .5) {
    glowFrame = requestAnimationFrame(drawGlow);
  }
}

function clearGlow() {
  cancelAnimationFrame(glowFrame);
  glowFrame = 0;
  glowIsMoving = false;
  heroBounds = undefined;
  glow.classList.remove("is-active");
}

hero.addEventListener("pointermove", event => {
  if (!motion.matches || event.pointerType !== "mouse") return;
  heroBounds ??= hero.getBoundingClientRect();
  targetX = event.clientX - heroBounds.left;
  targetY = event.clientY - heroBounds.top;
  if (!glowIsMoving) {
    glowX = targetX;
    glowY = targetY;
    glowIsMoving = true;
    glow.classList.add("is-active");
  }
  if (!glowFrame) glowFrame = requestAnimationFrame(drawGlow);
});
hero.addEventListener("pointerleave", clearGlow);
motion.addEventListener("change", clearGlow);
window.addEventListener("resize", clearGlow);
window.addEventListener("scroll", () => { heroBounds = undefined; }, { passive: true });

const systemTabs = [...document.querySelectorAll("[data-system]")];
const systemPanel = document.querySelector("#system-panel");
const systemDrawing = document.querySelector("#system-drawing");
const addSystem = document.querySelector("#add-system");
let selectedSystem;

function selectSystem(tab) {
  selectedSystem = tab.dataset.system;
  const system = systems[selectedSystem];
  for (const button of systemTabs) {
    const active = button === tab;
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  }
  systemPanel.setAttribute("aria-labelledby", tab.id);
  document.querySelector("#drawing-number").textContent = `Разрез А–А / ${tab.querySelector("span").textContent}`;
  document.querySelector("#system-name").textContent = system.name;
  document.querySelector("#system-description").textContent = system.description;
  document.querySelector("#system-application").textContent = system.application;
  document.querySelector("#system-price").textContent = `${rubles(system.rate)} / м.п.`;
  systemDrawing.setAttribute("aria-label", `Схема узла «${system.name}»`);
  systemDrawing.innerHTML = `
    <defs>
      <pattern id="concrete" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="9" height="9" fill="#292a2d"/>
        <path d="M0 0v9" stroke="#6b6b68" stroke-width="1"/>
      </pattern>
    </defs>
    ${diagrams[selectedSystem]}
  `;
}

systemTabs.forEach(tab => tab.addEventListener("click", () => selectSystem(tab)));
document.querySelector(".system-tabs").addEventListener("keydown", event => {
  const index = systemTabs.indexOf(event.target);
  if (index < 0) return;
  const last = systemTabs.length - 1;
  const destination = {
    ArrowLeft: index === 0 ? last : index - 1,
    ArrowRight: index === last ? 0 : index + 1,
    Home: 0,
    End: last
  }[event.key];
  if (destination === undefined) return;
  event.preventDefault();
  selectSystem(systemTabs[destination]);
  systemTabs[destination].focus();
});

function drawRoom(length, width, area, perimeter) {
  const scale = Math.min(196 / length, 110 / width);
  const w = length * scale;
  const h = width * scale;
  const left = 155 - w / 2;
  const right = left + w;
  const top = 104 - h / 2;
  const bottom = top + h;
  const measureY = top - 13;
  const measureX = right + 13;
  roomDrawing.setAttribute("aria-label", `План комнаты: ${formatNumber(length)} на ${formatNumber(width)} м, площадь ${formatNumber(area)} м², периметр ${formatNumber(perimeter)} м.п.`);
  roomDrawing.innerHTML = `
    <rect class="room-shape" x="${left}" y="${top}" width="${w}" height="${h}"/>
    <path class="room-guide"
      d="M${left} ${top - 4}V${top - 19} M${right} ${top - 4}V${top - 19} M${left} ${measureY}H${right}
         M${left - 4} ${measureY + 4}l8 -8 M${right - 4} ${measureY + 4}l8 -8
         M${right + 4} ${top}H${right + 19} M${right + 4} ${bottom}H${right + 19} M${measureX} ${top}V${bottom}
         M${measureX - 4} ${top + 4}l8 -8 M${measureX - 4} ${bottom + 4}l8 -8"/>
    <text class="room-svg-text" x="155" y="${measureY - 7}">${formatNumber(length)} м</text>
    <text class="room-svg-text" x="${measureX + 16}" y="104" transform="rotate(-90 ${measureX + 16} 104)">${formatNumber(width)} м</text>
    <text class="room-svg-text room-svg-area" x="155" y="110">${formatNumber(area)} м²</text>
  `;
}

function updateRange(range, output, value) {
  const min = Number(range.min);
  const progress = (value - min) / (Number(range.max) - min) * 100;
  range.style.setProperty("--progress", `${progress}%`);
  const label = `${formatNumber(value)} м`;
  range.setAttribute("aria-valuetext", label);
  output.textContent = label;
}

function updateEstimate() {
  const length = Number(rangeLength.value);
  const width = Number(rangeWidth.value);
  const area = Math.round(length * width * 100) / 100;
  const perimeter = Math.round(2 * (length + width) * 10) / 10;
  const nicheLength = Math.min(length, width);
  const { spots, line } = counterValues;
  const fabricName = fabric.selectedOptions[0].textContent;
  const profileName = profile.selectedOptions[0].textContent;
  const installation = Math.round(area * rates.installation);
  const rows = [
    ["Полотно", `${fabricName} · ${formatNumber(area)} м² × ${rubles(rates.fabrics[fabric.value])}`, area * rates.fabrics[fabric.value]],
    ["Профиль по периметру", `${profileName} · ${formatNumber(perimeter)} м.п. × ${rubles(rates.profiles[profile.value])}`, perimeter * rates.profiles[profile.value]],
    ["Точечные светильники", spots ? `${spots} шт. × ${rubles(rates.spots)}` : "Без светильников", spots * rates.spots],
    ["Световые линии", line ? `${line} м.п. × ${rubles(rates.line)}` : "Без световых линий", line * rates.line],
    ["Ниша под карниз", curtain.checked ? `${formatNumber(nicheLength)} м.п. × ${rubles(rates.curtain)}` : "Без ниши", curtain.checked ? nicheLength * rates.curtain : 0],
    ["Монтаж", installation < rates.minimumInstallation ? "Минимальная стоимость работ" : `${formatNumber(area)} м² × ${rubles(rates.installation)}`, Math.max(installation, rates.minimumInstallation)]
  ];

  updateRange(rangeLength, document.querySelector("#length-value"), length);
  updateRange(rangeWidth, document.querySelector("#width-value"), width);
  document.querySelector("#area-value").textContent = `${formatNumber(area)} м²`;
  document.querySelector("#perimeter-value").textContent = `${formatNumber(perimeter)} м.п.`;
  document.querySelector("#profile-note").hidden = fabric.value !== "textile";
  drawRoom(length, width, area, perimeter);

  for (const stepper of steppers) {
    const kind = stepper.dataset.counter;
    const value = counterValues[kind];
    stepper.querySelector("output").textContent = `${value} ${kind === "spots" ? "шт." : "м"}`;
    stepper.querySelector('[data-step="-1"]').disabled = value === 0;
    stepper.querySelector('[data-step="1"]').disabled = value === maxCount;
  }

  currentTotal = rows.reduce((total, [, , sum]) => total + Math.round(sum), 0);
  quoteItems.innerHTML = rows.map(([name, details, sum]) =>
    `<tr><td>${name}<small>${details}</small></td><td>${sum ? formatNumber(Math.round(sum)) : "—"}</td></tr>`
  ).join("");
  quoteTotal.value = rubles(currentTotal);
}

document.querySelector("#estimate-controls").addEventListener("input", updateEstimate);
steppers.forEach(stepper => stepper.addEventListener("click", event => {
  const button = event.target.closest("[data-step]");
  if (!button) return;
  counterValues[stepper.dataset.counter] += Number(button.dataset.step);
  updateEstimate();
  if (button.disabled) {
    stepper.querySelector("button:enabled").focus({ preventScroll: true });
  }
}));

addSystem.addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (selectedSystem === "curtain") curtain.checked = true;
  else if (selectedSystem === "line") counterValues.line = Math.max(1, counterValues.line);
  else profile.value = selectedSystem;
  updateEstimate();
  if (location.hash !== "#estimate") history.pushState(null, "", "#estimate");
  const option = document.querySelector(systems[selectedSystem].option);
  const focusTarget = selectedSystem === "line" ? option.parentElement.querySelector("button:enabled") : option;
  focusTarget.focus({ preventScroll: true });
  document.querySelector("#estimate").scrollIntoView();
});

const booking = document.querySelector("#booking");
const bookingFields = document.querySelector("#booking-fields");
const bookingReceipt = document.querySelector("#booking-receipt");
const form = document.querySelector("#booking-form");
const phone = document.querySelector("#customer-phone");
const phoneTemplate = document.querySelector(".phone-template");
const phoneError = document.querySelector("#phone-error");
const nameField = document.querySelector("#customer-name");
const addressField = document.querySelector("#customer-address");
const timeField = document.querySelector("#customer-time");
const mask = "+7-(9XX)-XXX-XX-XX";
const prefix = "+7-(9";
const digitSlots = [...mask.matchAll(/X/g)].map(match => match.index);
let subscriberDigits = "";

function formatPhone(digits) {
  let value = "";
  let index = 0;
  for (const character of mask) {
    if (value.length >= prefix.length && index >= digits.length) break;
    value += character === "X" ? digits[index++] : character;
  }
  return value;
}

function subscriberFrom(value) {
  if (value.startsWith(prefix)) return value.slice(prefix.length).replace(/\D/g, "");
  const digits = value.replace(/\D/g, "");
  if (/^[78]9\d{9}$/.test(digits)) return digits.slice(2);
  if (/^9\d{9}$/.test(digits)) return digits.slice(1);
  return digits;
}

function showPhoneError(show) {
  phoneError.hidden = !show;
  if (show) phone.setAttribute("aria-invalid", "true");
  else phone.removeAttribute("aria-invalid");
}

function renderPhone(caretIndex = subscriberDigits.length) {
  const formatted = formatPhone(subscriberDigits);
  phone.value = formatted;
  phoneTemplate.textContent = " ".repeat(formatted.length) + mask.slice(formatted.length);
  const position = caretIndex === 0 ? prefix.length : digitSlots[caretIndex - 1] + 1;
  phone.setSelectionRange(position, position);
  if (subscriberDigits.length === digitSlots.length) showPhoneError(false);
}

function editPhone(text, direction = 0) {
  const start = phone.selectionStart;
  const end = phone.selectionEnd;
  const before = position => digitSlots.filter(slot => slot < position).length;
  let first = Math.min(before(start), subscriberDigits.length);
  let last = Math.min(before(end), subscriberDigits.length);
  if (start === end && direction < 0) first = Math.max(0, first - 1);
  if (start === end && direction > 0) last = Math.min(subscriberDigits.length, last + 1);
  const incoming = subscriberFrom(text);
  const hasFullNumber = incoming.length === digitSlots.length && text.replace(/\D/g, "").length >= 10;
  if (hasFullNumber) {
    subscriberDigits = incoming;
    renderPhone();
    return;
  }
  const capacity = digitSlots.length - subscriberDigits.length + last - first;
  const inserted = incoming.slice(0, capacity);
  subscriberDigits = subscriberDigits.slice(0, first) + inserted + subscriberDigits.slice(last);
  renderPhone(first + inserted.length);
}

phone.addEventListener("focus", () => {
  if (!phone.value) renderPhone();
});

phone.addEventListener("beforeinput", event => {
  if (!event.cancelable || event.isComposing) return;
  if (event.inputType === "deleteContentBackward" || event.inputType === "deleteContentForward") {
    event.preventDefault();
    editPhone("", event.inputType === "deleteContentBackward" ? -1 : 1);
  } else if (event.inputType === "insertText") {
    event.preventDefault();
    if (/\d/.test(event.data ?? "")) editPhone(event.data);
  }
});

phone.addEventListener("paste", event => {
  if (!event.clipboardData) return;
  event.preventDefault();
  const pasted = event.clipboardData.getData("text");
  if (/\d/.test(pasted)) editPhone(pasted);
});

phone.addEventListener("input", () => {
  subscriberDigits = subscriberFrom(phone.value).slice(0, digitSlots.length);
  renderPhone();
});

form.noValidate = true;
for (const field of [nameField, addressField, timeField]) {
  field.addEventListener("input", () => field.setCustomValidity(""));
}

function openBooking() {
  setMenu(false);
  form.reset();
  subscriberDigits = "";
  renderPhone();
  showPhoneError(false);
  for (const field of [nameField, addressField, timeField]) field.setCustomValidity("");
  bookingFields.hidden = false;
  bookingReceipt.hidden = true;
  booking.setAttribute("aria-labelledby", "booking-title");
  booking.showModal();
  nameField.focus();
}

document.querySelectorAll("[data-book]").forEach(button => button.addEventListener("click", openBooking));
booking.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => booking.close()));
booking.addEventListener("click", event => {
  if (event.target === booking) booking.close();
});

form.addEventListener("submit", event => {
  event.preventDefault();
  nameField.setCustomValidity(nameField.value.trim() ? "" : "Введите имя.");
  addressField.setCustomValidity(addressField.value.trim() ? "" : "Введите адрес.");
  timeField.setCustomValidity(timeField.value ? "" : "Выберите удобное время.");
  if (!nameField.reportValidity()) return;
  if (subscriberDigits.length !== digitSlots.length) {
    showPhoneError(true);
    phone.focus();
    return;
  }
  if (!addressField.reportValidity() || !timeField.reportValidity()) return;

  const details = [
    ["Имя", nameField.value.trim()],
    ["Телефон", phone.value],
    ["Адрес", addressField.value.trim()],
    ["Время", timeField.value],
    ["Площадь", document.querySelector("#area-value").textContent]
  ];
  const receiptItems = details.map(([label, value]) => {
    const item = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    item.append(term, description);
    return item;
  });
  document.querySelector("#receipt-details").replaceChildren(...receiptItems);
  document.querySelector("#receipt-total").textContent = rubles(currentTotal);
  bookingFields.hidden = true;
  bookingReceipt.hidden = false;
  booking.setAttribute("aria-labelledby", "receipt-title");
  document.querySelector("#receipt-title").focus();
});

document.querySelector("#copyright-year").textContent = new Date().getFullYear();
selectSystem(systemTabs[0]);
updateEstimate();
