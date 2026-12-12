'use strict';

// Время визита считается по часовому поясу салона, даже если посетитель в другом городе.
const schedule = {
  timeZone: 'Asia/Barnaul',
  opensAt: 10 * 60,
  closesAt: 21 * 60,
  step: 30,
  daysAhead: 30,
};

const moneyFormat = new Intl.NumberFormat('ru-RU');
const salonClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: schedule.timeZone,
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const visitDateFormat = new Intl.DateTimeFormat('ru-RU', {
  timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric',
});

const headerMenu = document.querySelector('.header-menu');
const tabs = document.querySelector('.service-tabs');
const tabButtons = [...tabs.querySelectorAll('button')];
const servicesFooter = document.querySelector('.services-footer');
const serviceStatus = document.querySelector('#service-status');
const form = document.querySelector('#booking-form');
const picker = document.querySelector('#service-picker');
const addPicked = document.querySelector('#add-picked');
const selectionError = document.querySelector('#selection-error');
const dateInput = document.querySelector('#visit-date');
const timeInput = document.querySelector('#visit-time');
const scheduleHint = document.querySelector('#schedule-hint');
const nameInput = document.querySelector('#client-name');
const phoneInput = document.querySelector('#client-phone');
const phoneMask = document.querySelector('.phone-mask');
const phoneMaskEntered = phoneMask.querySelector('.phone-mask-entered');
const phoneMaskRemaining = phoneMask.querySelector('.phone-mask-remaining');
const selectedList = document.querySelector('#selected-services');
const emptySelection = document.querySelector('#empty-selection');
const totalPrice = document.querySelector('#total-price');
const totalDuration = document.querySelector('#total-duration');
const confirmation = document.querySelector('#confirmation');
const confirmationPrice = document.querySelector('#confirmation-price');
const confirmationDuration = document.querySelector('#confirmation-duration');
const services = new Map();
const selectedIds = new Set();
const phoneTemplate = phoneInput.placeholder;
const phonePrefix = phoneTemplate.slice(0, phoneTemplate.indexOf('X'));
const phoneSuffixLength = phoneTemplate.split('X').length - 1;

// На узких экранах меню закрывается после перехода, клика за его пределами или Escape.
document.addEventListener('click', (event) => {
  if (headerMenu.open && (!headerMenu.contains(event.target) || event.target.closest('.menu-panel a'))) {
    headerMenu.open = false;
  }
});

headerMenu.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !headerMenu.open) return;
  event.preventDefault();
  headerMenu.open = false;
  headerMenu.querySelector('summary').focus();
});

function displayPrice(amount, startingPrice = false) {
  return `${startingPrice ? 'от ' : ''}${moneyFormat.format(amount)} ₽`;
}

function displayDuration(minutes) {
  if (!minutes) return '—';
  if (minutes < 60) return `${minutes} мин`;
  const remainder = minutes % 60;
  return `${Math.floor(minutes / 60)} ч${remainder ? ` ${remainder} мин` : ''}`;
}

function displayTime(minutes) {
  const hour = String(Math.floor(minutes / 60)).padStart(2, '0');
  const minute = String(minutes % 60).padStart(2, '0');
  return `${hour}:${minute}`;
}

function visitTotals() {
  const items = [...selectedIds].map((id) => services.get(id));
  return items.reduce((totals, service) => {
    totals.amount += service.price;
    totals.minutes += service.minutes;
    totals.startingPrice ||= service.startingPrice;
    return totals;
  }, { items, amount: 0, minutes: 0, startingPrice: false });
}

function getSalonDate() {
  const parts = Object.fromEntries(salonClock.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return {
    today: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

function dateAfter(isoDate, days) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

// Предлагаем только время, при котором визит целиком укладывается в рабочий день.
function updateSchedule(minutes) {
  const now = getSalonDate();
  dateInput.min = now.today;
  dateInput.max = dateAfter(now.today, schedule.daysAhead);
  const visitDate = dateInput.value;
  const previousTime = timeInput.value;
  const options = [new Option('Выберите время', '')];
  let hint = `Время Барнаула. Запись открыта на ${schedule.daysAhead} дней вперёд.`;

  if (minutes > schedule.closesAt - schedule.opensAt) {
    hint = 'Услуги займут больше рабочего дня. Разделите их на два визита.';
  } else if (minutes && visitDate && dateInput.validity.valid) {
    for (let start = schedule.opensAt; start + minutes <= schedule.closesAt; start += schedule.step) {
      if (visitDate === now.today && start <= now.minutes) continue;
      const time = displayTime(start);
      options.push(new Option(time, time));
    }
    if (options.length === 1) hint = 'На эту дату подходящего времени нет. Выберите другой день.';
  }

  timeInput.replaceChildren(...options);
  timeInput.disabled = options.length === 1;
  if (options.some((option) => option.value === previousTime)) timeInput.value = previousTime;
  scheduleHint.textContent = hint;
}

function activateTab(tab, moveFocus = false) {
  tabButtons.forEach((button) => {
    const active = button === tab;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    document.getElementById(button.dataset.panel).hidden = !active;
  });
  if (moveFocus) tab.focus();
}

function changeSelection(id, restoreFocus = false) {
  if (selectedIds.has(id)) selectedIds.delete(id);
  else selectedIds.add(id);
  if (picker.value === id) picker.value = '';
  renderSelection();
  if (restoreFocus) (selectedList.querySelector('button') || picker).focus();
}

function selectedItem(service) {
  const item = document.createElement('li');
  const name = document.createElement('span');
  name.textContent = service.name;
  const price = document.createElement('span');
  price.textContent = displayPrice(service.price, service.startingPrice);
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'remove-service';
  remove.setAttribute('aria-label', `Убрать услугу «${service.name}»`);
  remove.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>';
  remove.addEventListener('click', () => changeSelection(service.id, true));
  item.append(name, price, remove);
  return item;
}

function renderSelection() {
  const { items, amount, minutes, startingPrice } = visitTotals();
  services.forEach((service) => {
    const selected = selectedIds.has(service.id);
    service.button.setAttribute('aria-pressed', String(selected));
    service.button.setAttribute('aria-label', `${selected ? 'Убрать' : 'Добавить'} услугу «${service.name}»`);
    service.button.querySelector('use').setAttribute('href', selected ? '#i-check' : '#i-plus');
    service.option.disabled = selected;
  });
  addPicked.disabled = !picker.value;
  selectedList.replaceChildren(...items.map(selectedItem));
  selectedList.hidden = !items.length;
  emptySelection.hidden = Boolean(items.length);
  selectionError.hidden = true;
  picker.removeAttribute('aria-invalid');
  totalPrice.textContent = displayPrice(amount, startingPrice);
  totalDuration.textContent = displayDuration(minutes);
  serviceStatus.textContent = items.length
    ? `Добавлено услуг: ${items.length} · ${displayPrice(amount, startingPrice)} · ${displayDuration(minutes)}`
    : 'Добавьте услуги, чтобы рассчитать стоимость визита.';
  updateSchedule(minutes);
}

// Прайс и форма читают цены и длительность из одних и тех же строк HTML.
tabs.setAttribute('role', 'tablist');
tabButtons.forEach((tab, index) => {
  const panel = document.getElementById(tab.dataset.panel);
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', (event) => {
    const destinations = {
      ArrowLeft: (index + tabButtons.length - 1) % tabButtons.length,
      ArrowRight: (index + 1) % tabButtons.length,
      Home: 0,
      End: tabButtons.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    activateTab(tabButtons[destinations[event.key]], true);
  });

  const group = document.createElement('optgroup');
  group.label = panel.dataset.category;
  panel.querySelectorAll('[data-service]').forEach((row) => {
    const id = row.dataset.service;
    const name = row.querySelector('h3').textContent;
    const priceElement = row.querySelector('.price');
    const price = Number(priceElement.value);
    const minutes = Number(row.querySelector('.duration').value);
    const startingPrice = priceElement.hasAttribute('data-starting-price');
    const button = row.querySelector('.add-service');
    const option = new Option(`${name} — ${displayPrice(price, startingPrice)}`, id);
    services.set(id, { id, name, price, minutes, startingPrice, button, option });
    group.append(option);
    button.addEventListener('click', () => changeSelection(id));
    button.hidden = false;
  });
  picker.append(group);
});

picker.addEventListener('change', () => { addPicked.disabled = !picker.value; });
addPicked.addEventListener('click', () => {
  if (!picker.value) return;
  changeSelection(picker.value);
  picker.focus();
});
dateInput.addEventListener('change', () => updateSchedule(visitTotals().minutes));
nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));

function phoneDigits(value) {
  return value.replace(/\D/g, '');
}

function formatPhone(suffix) {
  let index = 0;
  return phoneTemplate.replaceAll('X', () => suffix[index++] ?? 'X').split('X', 1)[0];
}

function updatePhoneMask() {
  const value = phoneInput.value;
  const remaining = phoneTemplate.slice(value.length);
  phoneMaskEntered.textContent = value;
  phoneMaskRemaining.textContent = remaining;
  phoneMask.hidden = !value || !remaining;
}

function setPhoneSuffix(suffix, cursor = suffix.length) {
  const digits = suffix.slice(0, phoneSuffixLength);
  const formatted = formatPhone(digits);
  if (phoneInput.value !== formatted) phoneInput.value = formatted;
  const position = formatPhone(digits.slice(0, cursor)).length;
  phoneInput.setSelectionRange(position, position);
  phoneInput.setCustomValidity('');
  updatePhoneMask();
}

function phoneDigitIndex(position) {
  return phoneDigits(phoneInput.value.slice(phonePrefix.length, position)).length;
}

function replacePhoneSelection(replacement) {
  const suffix = phoneDigits(phoneInput.value.slice(phonePrefix.length));
  const start = phoneDigitIndex(phoneInput.selectionStart);
  const end = phoneDigitIndex(phoneInput.selectionEnd);
  const available = phoneSuffixLength - (suffix.length - (end - start));
  const inserted = replacement.slice(0, available);
  setPhoneSuffix(suffix.slice(0, start) + inserted + suffix.slice(end), start + inserted.length);
}

// Вставка полного номера заменяет значение поля. При правке фрагмента считаем позиции по цифрам.
function phoneSuffixFrom(value) {
  const digits = phoneDigits(value);
  if (value.trimStart().startsWith('+')) return /^79\d{0,9}$/.test(digits) ? digits.slice(2) : null;
  if (/^[78]9\d{9}$/.test(digits)) return digits.slice(2);
  if (/^9\d{9}$/.test(digits)) return digits.slice(1);
  return digits.length <= phoneSuffixLength ? digits : null;
}

function insertPhoneText(value) {
  const suffix = phoneSuffixFrom(value);
  if (suffix === null) return;
  if (phoneDigits(value).length > phoneSuffixLength || value.trimStart().startsWith('+')) setPhoneSuffix(suffix);
  else if (suffix) replacePhoneSelection(suffix);
}

phoneInput.addEventListener('focus', () => {
  if (!phoneInput.value.startsWith(phonePrefix)) setPhoneSuffix(phoneSuffixFrom(phoneInput.value) ?? '');
  else updatePhoneMask();
});

phoneInput.addEventListener('paste', (event) => {
  event.preventDefault();
  insertPhoneText(event.clipboardData.getData('text/plain'));
});

phoneInput.addEventListener('beforeinput', (event) => {
  const { value, selectionStart: start, selectionEnd: end } = phoneInput;
  if (!event.cancelable || !value.startsWith(phonePrefix)) return;

  if (event.inputType === 'insertText') {
    const text = event.data ?? '';
    if (start >= phonePrefix.length && /^\d$/.test(text) && phoneDigitIndex(value.length) < phoneSuffixLength) return;
    event.preventDefault();
    insertPhoneText(text);
    return;
  }

  if (!event.inputType.startsWith('delete')) return;
  const backward = event.inputType.endsWith('Backward');
  if (start < phonePrefix.length || (backward && start === phonePrefix.length && start === end)) {
    event.preventDefault();
    replacePhoneSelection('');
    return;
  }

  // Скобку и дефисы пропускаем, чтобы удаление всегда переходило к соседней цифре.
  if (event.inputType !== 'deleteContentBackward' && event.inputType !== 'deleteContentForward') return;
  const separator = backward ? value[start - 1] : value[start];
  if (start !== end || (separator !== ')' && separator !== '-')) return;
  event.preventDefault();
  const suffix = phoneDigits(value.slice(phonePrefix.length));
  const index = phoneDigitIndex(start) - Number(backward);
  setPhoneSuffix(suffix.slice(0, index) + suffix.slice(index + 1), index);
});

phoneInput.addEventListener('input', () => {
  const value = phoneInput.value;
  if (value.startsWith(phonePrefix)) {
    setPhoneSuffix(phoneDigits(value.slice(phonePrefix.length)), phoneDigitIndex(phoneInput.selectionStart));
  } else {
    setPhoneSuffix(phoneSuffixFrom(value) ?? '');
  }
});

form.addEventListener('reset', () => { phoneMask.hidden = true; });

// После проверки полей показываем выбранные услуги, время и стоимость.
form.noValidate = true;
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const { items, amount, minutes, startingPrice } = visitTotals();

  if (!items.length) {
    selectionError.textContent = 'Добавьте хотя бы одну услугу.';
    selectionError.hidden = false;
    picker.setAttribute('aria-invalid', 'true');
    picker.focus();
    return;
  }

  updateSchedule(minutes);
  if (!dateInput.reportValidity()) return;
  if (timeInput.disabled) {
    dateInput.focus();
    return;
  }
  if (!timeInput.reportValidity()) return;

  const name = nameInput.value.trim();
  nameInput.setCustomValidity(name.length >= 2 && /\p{L}/u.test(name) ? '' : 'Введите имя, минимум два символа.');
  if (!nameInput.reportValidity()) return;
  phoneInput.setCustomValidity('');
  if (!phoneInput.validity.valid) phoneInput.setCustomValidity(`Введите номер полностью в формате ${phoneTemplate}.`);
  if (!phoneInput.reportValidity()) return;

  const date = new Date(`${dateInput.value}T00:00:00Z`);
  document.querySelector('#confirmation-date').textContent = `${visitDateFormat.format(date)} в ${timeInput.value}`;
  document.querySelector('#confirmation-services').replaceChildren(...items.map((service) => {
    const item = document.createElement('li');
    item.textContent = service.name;
    return item;
  }));
  confirmationPrice.textContent = displayPrice(amount, startingPrice);
  confirmationDuration.textContent = displayDuration(minutes);
  confirmation.showModal();

  form.reset();
  selectedIds.clear();
  renderSelection();
});

confirmation.querySelectorAll('[data-close-dialog]').forEach((button) => {
  button.addEventListener('click', () => confirmation.close());
});
confirmation.addEventListener('close', () => {
  document.querySelector('#confirmation-date').textContent = '';
  document.querySelector('#confirmation-services').replaceChildren();
  confirmationPrice.textContent = '';
  confirmationDuration.textContent = '';
});

activateTab(tabButtons[0]);
renderSelection();
tabs.hidden = false;
servicesFooter.hidden = false;
form.hidden = false;
