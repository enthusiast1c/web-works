const styles = {
  graphics: { base: 4500, perCm: 320, hours: 1.5, hoursPerCm: 0.18 },
  minimal: { base: 3500, perCm: 210, hours: 1, hoursPerCm: 0.13 },
  blackwork: { base: 5500, perCm: 460, hours: 2, hoursPerCm: 0.24 },
  realism: { base: 6500, perCm: 560, hours: 2.5, hoursPerCm: 0.29 }
};

const zones = {
  forearm: { price: 1, time: 1 },
  shoulder: { price: 1.05, time: 1.05 },
  leg: { price: 1.1, time: 1.1 },
  back: { price: 1.2, time: 1.15 }
};

const artistStyles = {
  artem: ['graphics', 'blackwork'],
  lera: ['minimal', 'graphics'],
  timur: ['realism']
};

const form = document.querySelector('#booking-form');
const { style, size, zone, cover, artist, date, phone } = form.elements;
const customerName = form.elements.namedItem('name');
const styleOptions = form.querySelectorAll('input[name="style"]');
const styleHint = document.querySelector('#style-hint');
const priceOutput = document.querySelector('#estimate-price');
const timeOutput = document.querySelector('#estimate-time');
const sizeOutput = document.querySelector('#size-value');
const numberFormat = new Intl.NumberFormat('ru-RU');
const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' });

styleOptions.forEach((option) => {
  option.labels[0].querySelector('small').textContent = `от ${numberFormat.format(styles[option.value].base)} ₽`;
});

function formattedRange(min, max) {
  return min === max ? numberFormat.format(min) : `${numberFormat.format(min)}–${numberFormat.format(max)}`;
}

function updateEstimate() {
  const dimension = size.valueAsNumber;
  const additionalCm = dimension - Number(size.min);
  const rate = styles[style.value];
  const area = zones[zone.value];
  const amount = (rate.base + rate.perCm * additionalCm) * area.price * (cover.checked ? 1.25 : 1);
  const hours = (rate.hours + rate.hoursPerCm * additionalCm) * area.time * (cover.checked ? 1.2 : 1);
  const minHours = Math.floor(hours * 2) / 2;
  const maxHours = Math.ceil(hours * 2.5) / 2;
  const minSessions = Math.ceil(minHours / 5);
  const maxSessions = Math.ceil(maxHours / 5);
  const sessionUnit = maxSessions === 1 ? 'сеанс' : 'сеанса';

  sizeOutput.textContent = `${dimension} см`;
  size.setAttribute('aria-valuetext', `${dimension} см`);
  size.style.setProperty('--progress', `${100 * additionalCm / (Number(size.max) - Number(size.min))}%`);
  priceOutput.textContent = `${formattedRange(Math.floor(amount / 500) * 500, Math.ceil(amount * 1.2 / 500) * 500)} ₽`;
  timeOutput.textContent = `${formattedRange(minHours, maxHours)} ч · ${formattedRange(minSessions, maxSessions)} ${sessionUnit}`;
}

form.addEventListener('input', ({ target }) => {
  if (['style', 'size', 'zone', 'cover'].includes(target.name)) updateEstimate();
});

function styleLabel() {
  return form.querySelector('input[name="style"]:checked').labels[0].querySelector('strong').textContent;
}

function updateArtistStyles(preferredStyle = style.value) {
  const availableStyles = artistStyles[artist.value];
  styleOptions.forEach((option) => {
    option.disabled = Boolean(availableStyles && !availableStyles.includes(option.value));
  });
  style.value = availableStyles && !availableStyles.includes(preferredStyle) ? availableStyles[0] : preferredStyle;
  styleHint.textContent = availableStyles
    ? `Доступны стили, в которых работает ${artist.selectedOptions[0].text}. Чтобы открыть все стили, выберите «Любой мастер».`
    : '';
  updateEstimate();
}

artist.addEventListener('change', () => updateArtistStyles());

function setBooking(selectedArtist, selectedStyle) {
  artist.value = selectedArtist;
  updateArtistStyles(selectedStyle);
}

document.querySelectorAll('.artist-action').forEach((link) => {
  link.addEventListener('click', () => setBooking(link.dataset.artist));
});

const filterButtons = document.querySelectorAll('[data-filter]');
const works = document.querySelectorAll('.work');
const lightbox = document.querySelector('#lightbox');
const similarWork = document.querySelector('#similar-work');
let activeWork;

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((filter) => filter.setAttribute('aria-pressed', String(button === filter)));
    works.forEach((work) => {
      work.hidden = button.dataset.filter !== 'all' && work.dataset.style !== button.dataset.filter;
    });
  });
});

works.forEach((work) => {
  work.addEventListener('click', () => {
    activeWork = work;
    const photo = work.querySelector('img').cloneNode();
    photo.loading = 'eager';
    document.querySelector('#lightbox-image').replaceChildren(photo);
    document.querySelector('#work-title').textContent = work.querySelector('.work-name').textContent;
    document.querySelector('#work-style').textContent = work.querySelector('.work-tag').textContent;
    document.querySelector('#work-zone').textContent = work.querySelector('.work-zone').textContent;
    document.querySelector('#work-time').textContent = work.querySelector('.work-time').textContent;
    document.querySelector('#work-artist').textContent = work.querySelector('.work-artist').textContent;
    lightbox.showModal();
  });
});

similarWork.addEventListener('click', () => {
  lightbox.close();
  setBooking(activeWork.dataset.artist, activeWork.dataset.style);
});

const phoneTemplate = '+7-(9XX)-XXX-XX-XX';
const phoneSlots = Array.from(phoneTemplate.matchAll(/X/g), (slot) => slot.index);
const phonePrefix = phoneTemplate.slice(0, phoneSlots[0]);
const hintPrefix = document.querySelector('#phone-prefix');
const hintTail = document.querySelector('#phone-tail');
const digitsOnly = (text) => text.replace(/\D/g, '');
const localDigits = () => digitsOnly(phone.value.slice(phonePrefix.length));

function refreshPhoneHint() {
  hintPrefix.textContent = phone.value;
  hintTail.textContent = phoneTemplate.slice(phone.value.length);
  phone.setCustomValidity('');
}

function writePhone(digits, caret = digits.length) {
  let index = 0;
  const end = digits.length ? phoneSlots[digits.length - 1] + 1 : phonePrefix.length;
  const position = caret ? phoneSlots[caret - 1] + 1 : phonePrefix.length;
  phone.value = phoneTemplate.slice(0, end).replace(/X/g, () => digits[index++]);
  phone.setSelectionRange(position, position);
  refreshPhoneHint();
}

function completeMobileNumber(digits) {
  if (/^[78]9\d{9}$/.test(digits)) return digits.slice(2);
  if (/^9\d{9}$/.test(digits)) return digits.slice(1);
  return null;
}

function phoneSelection() {
  return [phone.selectionStart, phone.selectionEnd].map((position) => phoneSlots.filter((slot) => slot < position).length);
}

function insertPhoneText(text) {
  const incoming = digitsOnly(text);
  const fullNumber = completeMobileNumber(incoming);
  if (fullNumber !== null) {
    writePhone(fullNumber);
    return;
  }
  if (!incoming || incoming.length > phoneSlots.length) return;

  const [start, end] = phoneSelection();
  const current = localDigits();
  const inserted = incoming.slice(0, phoneSlots.length - start);
  const next = current.slice(0, start) + inserted + current.slice(end);
  writePhone(next.slice(0, phoneSlots.length), start + inserted.length);
}

phone.addEventListener('focus', () => {
  if (!phone.value) writePhone('');
});

phone.addEventListener('blur', () => {
  if (phone.value === phonePrefix) {
    phone.value = '';
    refreshPhoneHint();
  }
});

phone.addEventListener('paste', (event) => {
  if (!event.clipboardData) return;
  event.preventDefault();
  insertPhoneText(event.clipboardData.getData('text/plain'));
});

phone.addEventListener('beforeinput', (event) => {
  if (!event.cancelable || event.isComposing) return;

  if (event.inputType.startsWith('insert') && event.data !== null) {
    event.preventDefault();
    insertPhoneText(event.data);
  }

  if (['deleteContentBackward', 'deleteContentForward', 'deleteByCut'].includes(event.inputType)) {
    event.preventDefault();
    const current = localDigits();
    let [start, end] = phoneSelection();

    // Удаляем цифру по её позиции в шаблоне, даже если курсор рядом со скобкой или дефисом.
    if (start === end && event.inputType === 'deleteContentBackward') start = Math.max(0, start - 1);
    if (start === end && event.inputType === 'deleteContentForward') end = Math.min(current.length, end + 1);
    writePhone(current.slice(0, start) + current.slice(end), start);
  }
});

phone.addEventListener('input', () => {
  if (!phone.value) {
    writePhone('');
    return;
  }
  const digits = digitsOnly(phone.value);
  const fullNumber = completeMobileNumber(digits);
  if (fullNumber !== null) {
    writePhone(fullNumber);
  } else {
    const remainder = phone.value.startsWith(phonePrefix) ? localDigits() : '';
    writePhone(remainder.slice(0, phoneSlots.length));
  }
});

const receipt = document.querySelector('#receipt');

function setMinimumDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  date.min = `${now.getFullYear()}-${month}-${day}`;
}

function receiptRow(label, value) {
  const row = document.createElement('div');
  const term = document.createElement('dt');
  const description = document.createElement('dd');
  term.textContent = label;
  description.textContent = value;
  row.append(term, description);
  return row;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  setMinimumDate();

  customerName.setCustomValidity(customerName.value.trim().length < 2 ? 'Введите имя, минимум два символа.' : '');
  phone.setCustomValidity(localDigits().length === phoneSlots.length ? '' : 'Введите мобильный номер полностью.');
  if (!form.reportValidity()) return;

  const details = [
    ['Имя', customerName.value.trim()],
    ['Стиль', styleLabel()],
    ['Размер и зона', `${sizeOutput.textContent} · ${zone.selectedOptions[0].text}`],
    ['Мастер', artist.selectedOptions[0].text],
    ['Желаемая дата', dateFormat.format(new Date(`${date.value}T12:00:00`))]
  ];
  if (cover.checked) details.splice(3, 0, ['Перекрытие', 'Старая татуировка или шрам']);
  const idea = form.elements.idea.value.trim();
  if (idea) details.push(['Идея', idea]);
  document.querySelector('#receipt-details').replaceChildren(...details.map(([label, value]) => receiptRow(label, value)));
  document.querySelector('#receipt-price').textContent = priceOutput.textContent;
  document.querySelector('#receipt-time').textContent = timeOutput.textContent;
  receipt.showModal();
});

customerName.addEventListener('input', () => customerName.setCustomValidity(''));
date.addEventListener('focus', setMinimumDate);

[lightbox, receipt].forEach((dialog) => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const { top, right, bottom, left } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#main-nav');

function setMenu(open) {
  menu.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  menuToggle.querySelector('use').setAttribute('href', open ? '#icon-close' : '#icon-menu');
  if (open) menu.querySelector('a').focus();
}

menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header') && menu.classList.contains('is-open')) setMenu(false);
});

matchMedia('(min-width: 1030px)').addEventListener('change', () => setMenu(false));

const quickAction = document.querySelector('.mobile-action');
const visibleTargets = new Set();
const actionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) visibleTargets.add(entry.target);
    else visibleTargets.delete(entry.target);
  });
  quickAction.hidden = visibleTargets.size > 0;
}, { rootMargin: '-20% 0px -18% 0px' });

actionObserver.observe(document.querySelector('.hero'));
actionObserver.observe(document.querySelector('#booking'));
actionObserver.observe(document.querySelector('#contacts'));

setMinimumDate();
updateArtistStyles();
