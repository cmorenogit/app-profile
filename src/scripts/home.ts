/** Interactions of the home page. All content is in the HTML; this only toggles it. */
import { track } from '@vercel/analytics';
import { LANG_COOKIE } from '@/i18n/preference';
import { breakEven } from '@/lib/break-even';
import type { Media } from '@/data/home/media';

type Device = 'mobile' | 'desktop';
type Shot = { label: string; text: string; detail?: boolean } & Record<Device, Media>;
type StudioView = { label: string; alt: string; caption: string; detail: string; image: Media };
type MessageMode = { subject: string; question: string; placeholder: string; greeting: string };

interface HomeData {
  lang: 'en' | 'es';
  works: Record<string, { title: string; proof: string; shots: Shot[] }>;
  devices: Record<Device, string>;
  studio: {
    enlarge: string;
    heading: string;
    fitHeading: string;
    views: Record<string, StudioView>;
  };
  calculator: Record<string, string>;
  message: { required: string; modes: Record<string, MessageMode> };
}

const by = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T;
const all = <T extends HTMLElement = HTMLElement>(selector: string) =>
  [...document.querySelectorAll<T>(selector)];
const put = (id: string, text: string) => {
  by(id).textContent = text;
};
const press = (el: Element, active: boolean) => el.setAttribute('aria-pressed', String(active));
const onClick = (id: string, fn: () => void) => by(id).addEventListener('click', fn);

const data: HomeData = JSON.parse(by('home-data').textContent ?? '');

/* Navigation */

/** Links to sections of the previous home page. */
const legacyHashes: Record<string, string> = {
  approach: 'metodo',
  experience: 'metodo',
  work: 'webs',
  built: 'scribe',
  projects: 'scribe',
  contact: 'contacto',
};

function focusOn(node: HTMLElement) {
  if (
    !node.hasAttribute('tabindex') &&
    !node.matches('input,select,button,a,textarea,summary')
  ) {
    node.tabIndex = -1;
  }
  node.focus({ preventScroll: true });
}

function jump(id: string) {
  const target = by(id);
  if (!target) return;
  focusOn(target);
  if (id === 'portada') window.scrollTo({ top: 0, behavior: 'instant' });
  else target.scrollIntoView({ block: 'start', behavior: 'instant' });
}

function visit(id: string) {
  const clean = location.pathname + location.search;
  const next = id === 'portada' ? clean : `${clean}#${id}`;
  if (next !== clean + location.hash) history.pushState(null, '', next);
  jump(id);
}

function followHash() {
  const hash = location.hash.slice(1);
  const id = legacyHashes[hash] ?? hash;
  if (!id || !by(id)) return;
  if (id !== hash) history.replaceState(history.state, '', `#${id}`);
  jump(id);
}

/* Dialogs */

const triggers = new WeakMap<HTMLDialogElement, HTMLElement>();

function show(id: string, origin: HTMLElement) {
  const dialog = by<HTMLDialogElement>(id);
  triggers.set(dialog, origin);
  dialog.showModal();
  dialog.scrollTop = 0;
  focusOn(dialog.querySelector<HTMLElement>('[data-close]')!);
}

function dismiss(dialog: HTMLDialogElement, destination = '') {
  const trigger = triggers.get(dialog);
  dialog.close();
  triggers.delete(dialog);
  if (destination) {
    visit(destination);
  } else if (trigger) {
    focusOn(trigger);
    const box = trigger.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) {
      trigger.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  }
}

for (const dialog of all<HTMLDialogElement>('dialog')) {
  dialog.querySelector('[data-close]')!.addEventListener('click', () => dismiss(dialog));
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    dismiss(dialog);
  });
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog || 'keepOpen' in dialog.dataset) return;
    const box = dialog.getBoundingClientRect();
    const outside =
      e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom;
    if (outside) dismiss(dialog);
  });
}

const isPlainClick = (e: MouseEvent) =>
  e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;

for (const link of all<HTMLAnchorElement>('a[href^="#"]')) {
  link.addEventListener('click', (e) => {
    if (!isPlainClick(e)) return;
    e.preventDefault();
    const id = link.hash.slice(1);
    const dialog = link.closest('dialog');
    if (dialog) dismiss(dialog, id);
    else visit(id);
  });
}

/* Groups of buttons that show one panel at a time */

function select(set: string, value: string) {
  for (const button of all(`button[data-set="${set}"]`)) {
    press(button, button.dataset.value === value);
  }
  for (const panel of all(`[data-panel="${set}"]`)) {
    panel.hidden = panel.dataset.value !== value;
  }
}

for (const button of all('button[data-set]')) {
  button.addEventListener('click', () => {
    const { set, value } = button.dataset as { set: string; value: string };
    select(set, value);
    if (set === 'product') showProduct(value);
  });
}

for (const group of all('.job-nav,.switch,.stages,.tabs')) {
  group.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const items = [...group.querySelectorAll<HTMLButtonElement>('button:not([hidden])')];
    const current = items.indexOf(e.target as HTMLButtonElement);
    if (current === -1) return;
    e.preventDefault();
    const step = e.key === 'ArrowLeft' ? -1 : 1;
    const next =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? items.length - 1
          : (current + step + items.length) % items.length;
    items[next].click();
    items[next].focus();
  });
}

for (const opener of all('[data-open]')) {
  opener.addEventListener('click', () => {
    const { open, case: topic } = opener.dataset;
    if (open === 'barra') select('bar', 'full');
    if (topic) {
      select('case', topic);
      const section = document.querySelector<HTMLElement>(
        `[data-panel="case"][data-value="${topic}"]`,
      )!;
      put('encargo-heading', section.dataset.heading!);
    }
    show(open!, opener);
  });
}

onClick('from-scribe', () => {
  select('scene', 'after');
  dismiss(by<HTMLDialogElement>('prueba'), 'scribe');
});

/* Images */

function setImage(img: HTMLImageElement, media: Media) {
  img.width = media.width;
  img.height = media.height;
  if (media.srcset) {
    img.sizes = media.sizes ?? '';
    img.srcset = media.srcset;
  } else {
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
  }
  img.src = media.src;
}

/* Website gallery */

const gallery = by<HTMLDialogElement>('galeria');
const detail = by<HTMLDialogElement>('detalle');
const largeImage = by<HTMLImageElement>('large-image');
const frame = largeImage.parentElement!;
let work = 'ubero';
let shot = 0;
let device: Device = 'mobile';

const defaultDevice = (): Device => (by('portada').clientWidth < 650 ? 'mobile' : 'desktop');

function renderGallery() {
  const { title, proof, shots } = data.works[work];
  const current = shots[shot];
  put('galeria-heading', title);
  by('gallery-proof').querySelector('span')!.textContent = proof;
  for (const tab of all('[data-shot]')) {
    const i = Number(tab.dataset.shot);
    tab.hidden = i >= shots.length;
    if (tab.hidden) continue;
    tab.textContent = shots[i].label;
    press(tab, i === shot);
  }
  for (const tab of all('[data-device]')) press(tab, tab.dataset.device === device);
  largeImage.dataset.detail = current.detail ? 'yes' : 'no';
  largeImage.dataset.format = device === 'mobile' ? 'm' : 'd';
  if (largeImage.getAttribute('src') !== current[device].src) {
    frame.setAttribute('aria-busy', 'true');
    setImage(largeImage, current[device]);
  }
  largeImage.alt = `${title} · ${current.label} · ${data.devices[device]}. ${current.text}`;
  put('gallery-description', current.text);
  gallery.scrollTop = 0;
}

for (const event of ['load', 'error']) {
  largeImage.addEventListener(event, () => frame.removeAttribute('aria-busy'));
}

function openGallery(name: string, index: number, origin: HTMLElement) {
  work = name;
  shot = index;
  device = defaultDevice();
  renderGallery();
  show('galeria', origin);
}

function openDetail(name: string, origin: HTMLElement) {
  put('detalle-heading', data.works[name].title);
  select('web', name);
  select('route', 'visible');
  select('names', 'one');
  select('food', 'cocoa');
  show('detalle', origin);
}

for (const card of all('[data-gallery]')) {
  card.addEventListener('click', () => openGallery(card.dataset.gallery!, 0, card));
}
for (const tab of all('[data-device]')) {
  tab.addEventListener('click', () => {
    device = tab.dataset.device as Device;
    renderGallery();
  });
}
for (const tab of all('[data-shot]')) {
  tab.addEventListener('click', () => {
    shot = Number(tab.dataset.shot);
    renderGallery();
  });
}
for (const button of all('[data-detail]')) {
  if (button instanceof HTMLButtonElement) {
    button.addEventListener('click', () => openDetail(button.dataset.detail!, button));
  }
}

// Gallery and detail link to each other. Going back closes the top one instead of stacking.
onClick('gallery-proof', () => {
  if (detail.open) dismiss(gallery);
  else openDetail(work, by('gallery-proof'));
});
onClick('see-catalog', () => {
  if (!gallery.open) {
    openGallery('daless', 2, by('see-catalog'));
    return;
  }
  dismiss(detail);
  work = 'daless';
  shot = 2;
  renderGallery();
  focusOn(gallery.querySelector<HTMLElement>('[data-shot="2"]')!);
});

/* 3D workshop viewer: two independent sets of images that never advance on their own */

const studio = by<HTMLDialogElement>('ampliar');
const canvas = by('studio-canvas');
const zoomKey = by('zoom-photo');
const closeUp = by<HTMLImageElement>('close-up');
const productViews = ['keychain', 'series', 'relief'];
const fitViews = ['base', 'lift', 'fit'];
let grip: { id: number; x: number; y: number } | null = null;

function showProduct(view: string) {
  const { alt, caption, image } = data.studio.views[view];
  const sample = by<HTMLImageElement>('sample');
  const opener = by('see-piece');
  setImage(sample, image);
  sample.alt = alt;
  opener.dataset.studio = view;
  opener.setAttribute('aria-label', `${data.studio.enlarge}: ${alt}`);
  put('sample-caption', caption);
}

function releaseGrip() {
  if (!grip) return;
  const { id } = grip;
  grip = null;
  canvas.classList.remove('dragging');
  if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
}

function zoom(enable: boolean) {
  press(zoomKey, enable);
  canvas.classList.toggle('zoomed', enable);
  by('zoom-help').hidden = !enable;
  if (enable) {
    canvas.tabIndex = 0;
    canvas.setAttribute('aria-describedby', 'zoom-help');
    canvas.scrollLeft = (canvas.scrollWidth - canvas.clientWidth) / 2;
    canvas.scrollTop = (canvas.scrollHeight - canvas.clientHeight) / 2;
  } else {
    releaseGrip();
    canvas.removeAttribute('tabindex');
    canvas.removeAttribute('aria-describedby');
    canvas.scrollTop = 0;
    canvas.scrollLeft = 0;
  }
}

function enlarge(view: string) {
  const isFit = fitViews.includes(view);
  const views = isFit ? fitViews : productViews;
  const { alt, detail: text, image } = data.studio.views[view];
  put('ampliar-heading', isFit ? data.studio.fitHeading : data.studio.heading);
  closeUp.src = image.src;
  closeUp.alt = alt;
  put('view-caption', text);
  all('[data-enlarged]').forEach((button, i) => {
    button.dataset.enlarged = views[i];
    button.textContent = data.studio.views[views[i]].label;
    press(button, views[i] === view);
  });
  zoom(false);
}

for (const opener of all('[data-studio]')) {
  opener.addEventListener('click', () => {
    enlarge(opener.dataset.studio!);
    show('ampliar', opener);
  });
}
for (const button of all('[data-enlarged]')) {
  button.addEventListener('click', () => enlarge(button.dataset.enlarged!));
}
zoomKey.addEventListener('click', () => {
  const enable = zoomKey.getAttribute('aria-pressed') !== 'true';
  zoom(enable);
  if (enable) canvas.focus({ preventScroll: true });
});
studio.addEventListener('close', () => zoom(false));

const panSteps: Record<string, [number, number]> = {
  ArrowLeft: [-40, 0],
  ArrowRight: [40, 0],
  ArrowUp: [0, -40],
  ArrowDown: [0, 40],
};

canvas.addEventListener('keydown', (e) => {
  if (!canvas.classList.contains('zoomed')) return;
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    zoom(false);
    zoomKey.focus();
    return;
  }
  // A native animated scroll could continue into the next enlarged image.
  const step = panSteps[e.key];
  if (step) {
    e.preventDefault();
    canvas.scrollBy({ left: step[0], top: step[1], behavior: 'instant' });
  }
});
canvas.addEventListener('pointerdown', (e) => {
  if (!e.isPrimary || grip || e.button !== 0 || e.target !== closeUp) return;
  if (!canvas.classList.contains('zoomed')) return;
  grip = { id: e.pointerId, x: e.clientX + canvas.scrollLeft, y: e.clientY + canvas.scrollTop };
  canvas.setPointerCapture(e.pointerId);
  canvas.classList.add('dragging');
});
canvas.addEventListener('pointermove', (e) => {
  if (grip?.id !== e.pointerId) return;
  canvas.scrollTo({ left: grip.x - e.clientX, top: grip.y - e.clientY, behavior: 'instant' });
});
canvas.addEventListener('lostpointercapture', (e) => {
  if (grip?.id === e.pointerId) releaseGrip();
});

/* Break-even calculator */

const projection = by<HTMLFormElement>('projection');
const fields = ['margin', 'cost', 'extra'].map((id) => by<HTMLInputElement>(id));
const format = (n: number) =>
  new Intl.NumberFormat(data.lang === 'es' ? 'es-ES' : 'en-US', { useGrouping: true }).format(n);
const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key]);

function calculate() {
  const text = data.calculator;
  for (const field of fields) field.setAttribute('aria-invalid', String(!field.validity.valid));
  const invalid = fields.find((field) => !field.validity.valid);
  if (invalid) {
    put('threshold', text.invalid);
    put(
      'net',
      fill(text.invalidField, {
        max: format(Number(invalid.max)),
        field: invalid.labels![0].textContent!.trim(),
      }),
    );
    return;
  }
  const [margin, cost, extra] = fields.map((field) => field.valueAsNumber);
  const { needed, net } = breakEven(margin, cost, extra);
  put(
    'threshold',
    needed === null
      ? text.noMargin
      : needed === 0
        ? text.noCost
        : needed === 1
          ? text.one
          : fill(text.many, { n: format(needed) }),
  );
  const balance = net === 0 ? text.even : net > 0 ? text.surplus : text.shortfall;
  put(
    'net',
    fill(text.sum, {
      extra: format(extra),
      margin: format(margin),
      cost: format(cost),
      net: format(net),
      balance: fill(balance, { n: format(Math.abs(net)) }),
    }),
  );
}

projection.addEventListener('input', calculate);
projection.addEventListener('submit', (e) => {
  e.preventDefault();
  calculate();
});
onClick('original-values', () => {
  projection.reset();
  calculate();
  fields[0].focus();
});
calculate();

/* Message for LinkedIn. The text never leaves the page: the visitor copies and sends it. */

const ask = by<HTMLFormElement>('ask');
const message = by<HTMLTextAreaElement>('message');
let mode = 'new';

function editMessage() {
  by('copied').hidden = true;
  by('copy-failed').hidden = true;
  ask.hidden = false;
  by('consulta').scrollTop = 0;
}

for (const button of all('[data-message]')) {
  button.addEventListener('click', () => {
    mode = button.dataset.message!;
    const { subject, question, placeholder } = data.message.modes[mode];
    message.setCustomValidity('');
    message.placeholder = placeholder;
    put('subject', subject);
    put('question', question);
    editMessage();
    show('consulta', button);
  });
}

message.addEventListener('input', () => {
  message.setCustomValidity('');
  by('copy-failed').hidden = true;
});
onClick('edit-message', () => {
  editMessage();
  message.focus();
});

ask.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = message.value.trim();
  const full = `${data.message.modes[mode].greeting}\n\n${text}`;
  try {
    await navigator.clipboard.writeText(full);
  } catch {
    by('copy-failed').hidden = false;
    message.focus();
    message.select();
    return;
  }
  put('echo', full);
  ask.hidden = true;
  by('copied').hidden = false;
  by('consulta').scrollTop = 0;
  focusOn(by('copied').querySelector('h3')!);
});
ask.querySelector('[type=submit]')!.addEventListener('click', () => {
  message.setCustomValidity(message.value.trim() ? '' : data.message.required);
});

/* Language switch: keeps query and hash, and remembers the choice */

for (const link of all<HTMLAnchorElement>('[data-lang-switch]')) {
  link.addEventListener('click', () => {
    document.cookie = `${LANG_COOKIE}=${link.dataset.langSwitch}; path=/; max-age=31536000; samesite=lax`;
    link.hash = location.hash;
  });
}

for (const link of all('[data-track]')) {
  link.addEventListener('click', () => track(`contact_${link.dataset.track}_click`));
}

window.addEventListener('hashchange', followHash);
followHash();
