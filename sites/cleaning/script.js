'use strict';

const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const menuIcon = menuToggle.querySelector('use');

function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  menuIcon.setAttribute('href', open ? '#i-close' : '#i-menu');
}

menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('click', (event) => {
  if (!header.contains(event.target) && navigation.classList.contains('is-open')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 1020px)').addEventListener('change', () => setMenu(false));

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const reviewTrack = document.querySelector('#review-carousel');
const reviewCards = Array.from(reviewTrack.querySelectorAll('.review'));
const reviewDots = document.querySelector('.review-dots');
const mobileReviews = window.matchMedia('(max-width: 768px)');

function horizontalCenter(element) {
  const bounds = element.getBoundingClientRect();
  return bounds.left + bounds.width / 2;
}

const reviewButtons = reviewCards.map((card, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'review-dot';
  button.setAttribute('aria-label', `Отзыв ${index + 1} из ${reviewCards.length}`);
  button.setAttribute('aria-controls', reviewTrack.id);
  button.addEventListener('click', () => {
    const offset = horizontalCenter(card) - horizontalCenter(reviewTrack);
    reviewTrack.scrollTo({ left: reviewTrack.scrollLeft + offset });
  });
  return button;
});
reviewDots.append(...reviewButtons);

function updateReviewDots() {
  if (!mobileReviews.matches) return;

  const center = horizontalCenter(reviewTrack);
  let activeIndex = 0;
  let nearest = Infinity;
  reviewCards.forEach((card, index) => {
    const distance = Math.abs(horizontalCenter(card) - center);
    if (distance < nearest) {
      activeIndex = index;
      nearest = distance;
    }
  });

  reviewButtons.forEach((button, index) => {
    const current = index === activeIndex;
    if (button.hasAttribute('aria-current') !== current) {
      if (current) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }
  });
}

reviewTrack.addEventListener('scroll', updateReviewDots, { passive: true });
mobileReviews.addEventListener('change', updateReviewDots);
new ResizeObserver(updateReviewDots).observe(reviewTrack);
updateReviewDots();

function bindTabs(list, panel, display) {
  const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
  const vertical = list.getAttribute('aria-orientation') === 'vertical';

  function activate(selected) {
    tabs.forEach((tab) => {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', selected.id);
    display(selected);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (event) => {
      let next;
      switch (event.key) {
        case vertical ? 'ArrowUp' : 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
        case vertical ? 'ArrowDown' : 'ArrowRight': next = (index + 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      tabs[next].focus();
      activate(tabs[next]);
    });
  });
}

const cases = {
  sofa: {
    subject: 'Угловой диван',
    beforeAlt: 'Угловой диван с засаленной тканью и разводами до чистки',
    stains: 'Убрать засаленность, разводы от чая и следы лап',
    time: '1 ч 30 мин',
    price: '4 200 ₽',
  },
  mattress: {
    subject: 'Двуспальный матрас',
    beforeAlt: 'Двуспальный матрас с жёлтыми разводами до чистки',
    stains: 'Вывести жёлтые разводы и въевшиеся пятна',
    time: '1 ч 15 мин',
    price: '3 600 ₽',
  },
  rug: {
    subject: 'Ковёр с ворсом',
    beforeAlt: 'Ковёр с потемневшим ворсом и крупными пятнами до чистки',
    stains: 'Убрать грязь с проходных зон и пятна от кофе',
    time: '45 мин',
    price: '2 520 ₽',
  },
};

const casePanel = document.querySelector('#case-panel');
const caseStains = document.querySelector('#case-stains');
const caseTime = document.querySelector('#case-time');
const casePrice = document.querySelector('#case-price');
const comparison = document.querySelector('.comparison');
const before = comparison.querySelector('.comparison-before');
const after = comparison.querySelector('.comparison-after');
const comparisonInput = comparison.querySelector('.comparison-input');
const caseTabs = document.querySelector('.case-tabs');
const caseImages = new Map();

function getCaseImages(caseId) {
  if (!caseImages.has(caseId)) {
    const images = [`./assets/${caseId}.webp`, `./assets/${caseId}-before.webp`].map((source) => {
      const photo = new Image();
      photo.src = source;
      return photo.decode();
    });
    caseImages.set(caseId, Promise.allSettled(images));
  }
  return caseImages.get(caseId);
}

async function selectCase(tab) {
  const caseId = tab.dataset.key;
  if (caseId === comparison.dataset.case) {
    casePanel.removeAttribute('aria-busy');
    return;
  }

  casePanel.setAttribute('aria-busy', 'true');
  await getCaseImages(caseId);
  if (tab.getAttribute('aria-selected') !== 'true') return;

  const details = cases[caseId];
  after.src = `./assets/${caseId}.webp`;
  after.alt = details.subject + ' после чистки';
  before.src = `./assets/${caseId}-before.webp`;
  before.alt = details.beforeAlt;
  comparison.dataset.case = caseId;
  caseStains.textContent = details.stains;
  caseTime.textContent = details.time;
  casePrice.textContent = details.price;
  comparisonInput.value = '50';
  updateComparison();
  casePanel.removeAttribute('aria-busy');
}

caseTabs.querySelectorAll('button').forEach((tab) => {
  tab.addEventListener('pointerenter', () => getCaseImages(tab.dataset.key), { once: true });
});
bindTabs(caseTabs, casePanel, selectCase);

function updateComparison() {
  const amount = comparisonInput.valueAsNumber;
  comparison.style.setProperty('--split', amount + '%');
  comparisonInput.setAttribute('aria-valuetext', `До ${amount}%, после ${100 - amount}%`);
}

function dragComparison(event) {
  const bounds = comparison.getBoundingClientRect();
  const amount = Math.round((event.clientX - bounds.left) / bounds.width * 100);
  comparisonInput.value = String(Math.max(0, Math.min(100, amount)));
  updateComparison();
}

comparisonInput.addEventListener('input', updateComparison);
comparisonInput.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  event.preventDefault();
  comparisonInput.focus({ preventScroll: true });
  comparisonInput.setPointerCapture(event.pointerId);
  dragComparison(event);
});
comparisonInput.addEventListener('pointermove', (event) => {
  if (comparisonInput.hasPointerCapture(event.pointerId)) dragComparison(event);
});

const guideTopics = {
  coffee: {
    time: '15–25 мин',
    method: 'Пятновыводителем для напитков. Затем промываем ткань экстрактором.',
    care: 'Проверяем стойкость цвета на скрытом участке. После высыхания обивкой можно пользоваться.',
    outlook: 'Свежие пятна обычно уходят полностью. На светлой ткани после старого вина может остаться тень.',
  },
  pets: {
    time: '20–35 мин',
    method: 'Энзимным средством для органических загрязнений. Промываем место обработки экстрактором.',
    care: 'Состав подбираем по типу волокна. Детей и питомцев пускаем к мебели, когда она высохнет.',
    outlook: 'Поверхностные метки обычно удаётся убрать. Если жидкость пропитала наполнитель, может понадобиться повторная обработка.',
  },
  marker: {
    time: '20–35 мин',
    method: 'Снимаем остатки пластилина и точечно обрабатываем следы составом для пигмента или жира.',
    care: 'Сначала делаем пробу. На деликатной ткани выбираем более мягкое средство и промываем обработанный участок.',
    outlook: 'Водные фломастеры и свежие следы пластилина обычно поддаются чистке. Перманентный маркер иногда оставляет след.',
  },
  allergens: {
    time: '30–60 мин',
    method: 'Собираем пыль, затем промываем волокна экстрактором с мягким средством без резкой отдушки.',
    care: 'Проверяем, допускает ли ткань влажную чистку. Пользоваться мебелью можно после полного высыхания.',
    outlook: 'Удаляем накопившуюся пыль и часть аллергенов. Результат зависит от конструкции мебели и состояния наполнителя.',
  },
  yellow: {
    time: '25–45 мин',
    method: 'Подбираем состав для старых органических следов и минеральных разводов. Проверяем результат после промывки.',
    care: 'Работаем по результатам пробы на скрытом участке. После обработки даём ткани полностью высохнуть.',
    outlook: 'Загрязнение обычно становится светлее. Если волокно уже изменило цвет, часть разводов может остаться.',
  },
};

const guidePanel = document.querySelector('#guide-panel');
const guideTitle = document.querySelector('#guide-topic');
const guideFields = Object.fromEntries(['time', 'method', 'care', 'outlook'].map((key) => [key, document.querySelector(`#guide-${key}`)]));

bindTabs(document.querySelector('.guide-tabs'), guidePanel, (tab) => {
  guideTitle.textContent = tab.textContent.trim();
  Object.entries(guideTopics[tab.dataset.key]).forEach(([key, copy]) => {
    guideFields[key].textContent = copy;
  });
});

const orderForm = document.querySelector('#order-form');
const catalog = document.querySelector('#catalog');
const catalogTitle = document.querySelector('#catalog-title');
const rugRange = document.querySelector('#rug-area');
const cart = document.querySelector('#cart');
const cartTotal = document.querySelector('#cart-total');
const cartCount = document.querySelector('#cart-count');
const cartTime = document.querySelector('#cart-time');
const cartMinimum = document.querySelector('#cart-minimum');
const checkoutButton = document.querySelector('#checkout-button');
const minimumOrder = 2000;
const maxQuantity = 20;
const numberFormat = new Intl.NumberFormat('ru-RU');
const positionFormat = new Intl.PluralRules('ru-RU');
const positionLabels = { one: 'позиция', few: 'позиции', many: 'позиций', other: 'позиции' };

const services = new Map(Array.from(catalog.querySelectorAll('[data-item]'), (card) => {
  const id = card.dataset.item;
  return [id, {
    card,
    title: card.querySelector('h3, h4').textContent,
    price: Number(card.dataset.price),
    minutes: Number(card.dataset.minutes),
    extra: card.hasAttribute('data-extra'),
    area: id === 'rug',
    quantity: 0,
    add: card.querySelector('.add-button'),
    stepper: card.querySelector('.stepper'),
    increase: card.querySelector('[data-step="1"]'),
    decrease: card.querySelector('[data-step="-1"]'),
    amount: card.querySelector('.quantity'),
  }];
}));

function money(amount) {
  return numberFormat.format(amount) + ' ₽';
}

function duration(minutes) {
  const rounded = Math.round(minutes / 5) * 5;
  const hours = Math.floor(rounded / 60);
  const rest = rounded % 60;
  if (!hours) return rest + ' мин';
  return hours + ' ч' + (rest ? ' ' + rest + ' мин' : '');
}

function hasPrimaryItem() {
  return Array.from(services.values()).some((item) => !item.extra && item.quantity > 0);
}

function calculateOrder() {
  const lines = [];
  let subtotal = 0;
  let minutes = 0;

  services.forEach((item) => {
    const quantity = item.quantity;
    if (!quantity) return;

    const label = item.area ? `${item.title}, ${quantity} м²` : `${item.title} × ${quantity}`;
    const cost = item.price * quantity;
    lines.push({ label, cost });
    subtotal += cost;
    minutes += item.minutes * quantity;
  });

  return { lines, subtotal, total: lines.length ? Math.max(subtotal, minimumOrder) : 0, minutes };
}

function updateCart() {
  const hasItems = hasPrimaryItem();

  services.forEach((item) => {
    if (!hasItems && item.extra) item.quantity = 0;
    const selected = item.quantity > 0;
    item.card.classList.toggle('is-selected', selected);
    item.add.hidden = selected;
    item.add.disabled = item.extra && !hasItems;
    item.stepper.hidden = !selected;
    item.increase.disabled = item.quantity >= maxQuantity;
    item.amount.textContent = item.area ? item.quantity + ' м²' : item.quantity;

    if (item.area) {
      rugRange.closest('.rug-area').hidden = !selected;
      rugRange.value = selected ? item.quantity : rugRange.min;
      rugRange.setAttribute('aria-valuetext', rugRange.value + ' м²');
    }
  });

  if (hasItems) {
    const order = calculateOrder();
    const count = order.lines.length;
    cartTotal.textContent = money(order.total);
    cartCount.textContent = count + ' ' + positionLabels[positionFormat.select(count)];
    cartTime.textContent = '≈ ' + duration(order.minutes);
    cartMinimum.hidden = order.total <= order.subtotal;
  }
  cart.classList.toggle('is-visible', hasItems);
  cart.inert = !hasItems;
  document.body.classList.toggle('has-cart', hasItems);
}

catalog.addEventListener('click', (event) => {
  const control = event.target.closest('button[data-step]');
  if (!control || control.disabled) return;
  const item = services.get(control.closest('[data-item]').dataset.item);
  const step = control.dataset.step;
  const minimum = item.area ? Number(rugRange.min) : 1;
  const next = step === 'add' ? minimum : item.quantity + Number(step);
  const restoreFocus = document.activeElement === control;

  item.quantity = next >= minimum ? Math.min(next, maxQuantity) : 0;
  updateCart();

  if (restoreFocus && (control.hidden || control.disabled || item.stepper.hidden)) {
    const target = item.quantity === 0 ? item.add : (item.increase.disabled ? item.decrease : item.increase);
    target.focus({ preventScroll: true });
  }
});

rugRange.addEventListener('input', () => {
  services.get('rug').quantity = rugRange.valueAsNumber;
  updateCart();
});
updateCart();

const phone = document.querySelector('#customer-phone');
const phoneGuide = document.querySelector('.phone-guide');
const phoneTemplate = '+7-(9XX)-XXX-XX-XX';
const phonePrefix = '+7-(9';
const phoneLength = 9;

function formatPhone(suffix) {
  if (!suffix) return phonePrefix;
  let index = 0;
  let formatted = '';
  for (const character of phoneTemplate) {
    formatted += character === 'X' ? suffix[index++] : character;
    if (index === suffix.length) break;
  }
  return formatted;
}

function readPhone(value) {
  const digits = value.replace(/\D/g, '');
  return (/^(?:[78])?9(\d{0,9})$/.exec(digits)?.[1] ?? digits).slice(0, phoneLength);
}

function updatePhoneGuide() {
  const hidden = document.createElement('span');
  hidden.textContent = phone.value;
  phoneGuide.replaceChildren(hidden, phoneTemplate.slice(phone.value.length));
  const incomplete = phone.value && phone.value.length !== phoneTemplate.length;
  phone.setCustomValidity(incomplete ? 'Введите номер полностью в формате +7-(9XX)-XXX-XX-XX.' : '');
}

function countPhoneDigits(position) {
  return phone.value.slice(phonePrefix.length, position).replace(/\D/g, '').length;
}

function writePhone(suffix, caret) {
  phone.value = formatPhone(suffix);
  const index = formatPhone(suffix.slice(0, caret)).length;
  phone.setSelectionRange(index, index);
  updatePhoneGuide();
}

function replacePhoneDigits(inserted, deleteType = '') {
  const suffix = phone.value.slice(phonePrefix.length).replace(/\D/g, '');
  let start = countPhoneDigits(Math.max(phonePrefix.length, phone.selectionStart));
  let end = countPhoneDigits(Math.max(phonePrefix.length, phone.selectionEnd));

  if (start === end && deleteType === 'deleteContentBackward') start = Math.max(0, start - 1);
  if (start === end && deleteType === 'deleteContentForward') end = Math.min(suffix.length, end + 1);
  const available = phoneLength - suffix.length + end - start;
  const addition = inserted.slice(0, available);
  writePhone(suffix.slice(0, start) + addition + suffix.slice(end), start + addition.length);
}

phone.addEventListener('focus', () => {
  if (!phone.value) writePhone('', 0);
});

phone.addEventListener('blur', () => {
  if (phone.value === phonePrefix) phone.value = '';
  updatePhoneGuide();
});

phone.addEventListener('beforeinput', (event) => {
  if (!event.cancelable || event.isComposing) return;
  if (event.inputType === 'insertText' && event.data !== null) {
    event.preventDefault();
    const digits = event.data.replace(/\D/g, '');
    if (digits) replacePhoneDigits(digits.length > 1 ? readPhone(digits) : digits);
  } else if (['deleteContentBackward', 'deleteContentForward', 'deleteByCut'].includes(event.inputType)) {
    event.preventDefault();
    replacePhoneDigits('', event.inputType);
  }
});

phone.addEventListener('paste', (event) => {
  const digits = event.clipboardData.getData('text').replace(/\D/g, '');
  event.preventDefault();
  if (!digits) return;
  if (/^(?:[78])?9\d{9}$/.test(digits)) {
    const suffix = readPhone(digits);
    writePhone(suffix, suffix.length);
  } else {
    const suffix = /^([78])9/.test(digits) ? readPhone(digits) : digits;
    replacePhoneDigits(suffix);
  }
});

phone.addEventListener('input', () => {
  const suffix = readPhone(phone.value);
  writePhone(suffix, suffix.length);
});
updatePhoneGuide();

const visitDate = document.querySelector('#visit-date');
const visitTime = document.querySelector('#visit-time');
const localClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Barnaul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
const visitFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeZone: 'UTC' });

function refreshVisitTimes() {
  const parts = Object.fromEntries(localClock.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  visitDate.min = `${parts.year}-${parts.month}-${parts.day}`;
  const currentMinute = Number(parts.hour) * 60 + Number(parts.minute);
  const sameDay = visitDate.value === visitDate.min;
  Array.from(visitTime.options).slice(1).forEach((option) => {
    option.disabled = sameDay && Number(option.dataset.end) <= currentMinute;
  });
  if (visitTime.selectedOptions[0]?.disabled) visitTime.value = '';
  const dayEnded = sameDay && currentMinute >= 22 * 60;
  visitDate.setCustomValidity(dayEnded ? 'Сегодня выезды закончились. Выберите другую дату.' : '');
}

visitDate.addEventListener('change', refreshVisitTimes);
visitDate.addEventListener('focus', refreshVisitTimes);
visitTime.addEventListener('focus', refreshVisitTimes);
window.addEventListener('pageshow', refreshVisitTimes);
refreshVisitTimes();

const customerFields = [
  [document.querySelector('#customer-name'), 'Введите имя.'],
  [document.querySelector('#customer-address'), 'Укажите район или адрес.'],
];

function validateCustomerField(input, message) {
  input.setCustomValidity(input.value.trim().length >= 2 ? '' : message);
}

customerFields.forEach(([input, message]) => {
  input.addEventListener('input', () => validateCustomerField(input, message));
});

const checkout = document.querySelector('#checkout');
const receipt = document.querySelector('#receipt');
const checkoutItems = document.querySelector('#checkout-items');
const checkoutPrice = document.querySelector('#checkout-price');
const checkoutTime = document.querySelector('#checkout-time');
const receiptItems = document.querySelector('#receipt-items');
const receiptVisit = document.querySelector('#receipt-visit');
const receiptPrice = document.querySelector('#receipt-price');
const receiptTime = document.querySelector('#receipt-time');

function renderOrderLines(list, order) {
  const lines = [...order.lines];
  if (order.total > order.subtotal) {
    lines.push({ label: 'До минимального выезда', cost: order.total - order.subtotal });
  }
  list.replaceChildren(...lines.map(({ label, cost }) => {
    const row = document.createElement('li');
    const name = document.createElement('span');
    const price = document.createElement('span');
    name.textContent = label;
    price.textContent = money(cost);
    row.append(name, price);
    return row;
  }));
}

checkoutButton.addEventListener('click', () => {
  if (!hasPrimaryItem()) return;
  const order = calculateOrder();

  renderOrderLines(checkoutItems, order);
  checkoutPrice.textContent = money(order.total);
  checkoutTime.textContent = 'Примерно ' + duration(order.minutes);
  refreshVisitTimes();
  checkout.showModal();
  checkout.scrollTop = 0;
});

document.querySelector('#checkout-close').addEventListener('click', () => checkout.close());
receipt.addEventListener('close', () => catalogTitle.focus({ preventScroll: true }));

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  refreshVisitTimes();
  customerFields.forEach(([input, message]) => validateCustomerField(input, message));
  if (!orderForm.reportValidity() || !hasPrimaryItem()) return;

  const order = calculateOrder();
  const day = new Date(visitDate.value + 'T00:00:00Z');

  renderOrderLines(receiptItems, order);
  receiptVisit.textContent = `${visitFormat.format(day)}, ${visitTime.value}`;
  receiptPrice.textContent = money(order.total);
  receiptTime.textContent = 'Примерно ' + duration(order.minutes);

  checkout.close();
  orderForm.reset();
  updatePhoneGuide();
  refreshVisitTimes();
  services.forEach((item) => { item.quantity = 0; });
  updateCart();
  receipt.showModal();
});
