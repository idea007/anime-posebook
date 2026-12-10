import { catalog, categories, cc0License, librariesBySection, sources } from './catalog.js';
import { icon } from './icons.js';

const get = (id) => document.getElementById(id);
const library = get('library');
const grid = get('card-grid');
const filters = get('filter-list');
const libraries = get('library-sources');
const librarySelect = get('library-select');
const search = get('search-input');
const detailDialog = get('detail-dialog');
const sourceDialog = get('source-dialog');
const angleOptions = get('view-options');
const languageOptions = get('language-options');
const toast = get('toast');

const sections = {
  pose: ['standing', 'sitting', 'kneeling', 'lying', 'action', 'gesture'],
  expression: ['positive', 'negative', 'surprise', 'calm'],
  favorites: ['pose', 'expression'],
};
const typeLabels = { pose: '姿势', expression: '表情' };
const entries = new Map(catalog.map((entry) => [entry.id, entry]));
const entriesByLibrary = Object.fromEntries(
  Object.entries(librariesBySection).map(([type, libraries]) => {
    const typeEntries = catalog.filter((entry) => entry.type === type);
    const groups = Object.keys(libraries).map((key) => [
      key,
      key === 'all' ? typeEntries : typeEntries.filter((entry) => entry.library === key),
    ]);
    return [type, Object.fromEntries(groups)];
  }),
);
const favoritesKey = 'anime-posebook:favorites';

let favorites = readFavorites();
let section = null;
let lastBrowsePath = '#pose';
let activeLibrary = 'all';
let activeFilter = 'all';
let visibleEntries = [];
let activeEntry = null;
let detailEntries = [];
let activeAngle = 0;
let language = 'zh';
let toastTimeout;

function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(favoritesKey) ?? '[]');
    return new Set(Array.isArray(saved) ? saved.filter((id) => entries.has(id)) : []);
  } catch {
    return new Set();
  }
}

function announce(message, symbol = 'check') {
  (document.querySelector('dialog[open]') ?? document.body).append(toast);
  toast.replaceChildren();
  toast.insertAdjacentHTML('afterbegin', icon(symbol));
  toast.append(message);
  toast.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.hidden = true;
  }, 1900);
}

function favoriteCount() {
  const count = get('favorite-count');
  count.textContent = favorites.size;
  count.hidden = favorites.size === 0;
}

function updateFavoriteButton(button, entry, showText = false) {
  const saved = favorites.has(entry.id);
  const label = saved ? '取消收藏' : '收藏';
  button.setAttribute('aria-pressed', saved);
  button.setAttribute('aria-label', `${label} ${entry.title}`);
  button.title = `${label} ${entry.title}`;
  button.innerHTML = `${icon('heart')}${showText ? label : ''}`;
}

function changeFavorite(id) {
  const saved = favorites.has(id);
  if (saved) favorites.delete(id);
  else favorites.add(id);

  try {
    localStorage.setItem(favoritesKey, JSON.stringify([...favorites]));
  } catch {
    announce('收藏已更新，当前浏览器无法保存。', 'heart');
    refreshFavorites(id);
    return;
  }
  refreshFavorites(id);
  announce(saved ? '已取消收藏' : '已加入收藏');
}

function refreshFavorites(id) {
  favoriteCount();
  if (section === 'favorites') {
    const focusRemoved = grid.contains(document.activeElement);
    renderCards();
    if (focusRemoved) {
      (grid.querySelector('.reference-link') ?? get('empty-action')).focus({ preventScroll: true });
    }
  } else if (id) {
    const button = grid.querySelector(`[data-favorite="${id}"]`);
    if (button) updateFavoriteButton(button, entries.get(id));
  } else {
    for (const button of grid.querySelectorAll('[data-favorite]')) {
      updateFavoriteButton(button, entries.get(button.dataset.favorite));
    }
  }
  if (activeEntry) updateFavoriteButton(get('detail-favorite'), activeEntry, true);
}

function browsePath(type, key) {
  return key === 'all' ? `#${type}` : `#${type}/${key}`;
}

function sectionPath() {
  return browsePath(section, activeLibrary);
}

function updateLibraryPicker(sectionChanged) {
  const choices = librariesBySection[section];
  get('library-picker').hidden = !choices;
  if (!choices) return;

  if (sectionChanged) {
    const label = `${typeLabels[section]}素材库`;
    libraries.setAttribute('aria-label', label);
    get('library-select-label').textContent = label;
    const options = Object.entries(choices);
    libraries.innerHTML = options
      .map(([key, name]) => {
        const count = entriesByLibrary[section][key].length;
        return `<a href="${browsePath(section, key)}" data-library="${key}">${name}<span class="tab-count">${count}</span></a>`;
      })
      .join('');
    librarySelect.replaceChildren(
      ...options.map(
        ([key, name]) => new Option(`${name} · ${entriesByLibrary[section][key].length}`, key),
      ),
    );
  }
  librarySelect.value = activeLibrary;
  for (const link of libraries.querySelectorAll('[data-library]')) {
    if (link.dataset.library === activeLibrary) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

function updateSection(sectionChanged) {
  const isFavorites = section === 'favorites';
  get('hero').hidden = isFavorites;
  get('catalog-tabs').hidden = isFavorites;
  updateLibraryPicker(sectionChanged);
  get('library-title').textContent = isFavorites ? '我的收藏' : '参考图鉴';
  get('browse-link').href = lastBrowsePath;
  search.placeholder = isFavorites ? '搜索已收藏的参考…' : '搜索名称或标签…';

  for (const [id, current] of [
    ['browse-link', !isFavorites],
    ['favorites-link', isFavorites],
    ['pose-tab', section === 'pose'],
    ['expression-tab', section === 'expression'],
  ]) {
    if (current) get(id).setAttribute('aria-current', 'page');
    else get(id).removeAttribute('aria-current');
  }

  const matchingEntries = entriesByLibrary[section]?.[activeLibrary];
  const availableFilters = matchingEntries
    ? sections[section].filter((key) => matchingEntries.some((entry) => entry.category === key))
    : sections[section];
  if (!availableFilters.includes(activeFilter)) activeFilter = 'all';
  filters.innerHTML = ['all', ...availableFilters]
    .map((key) => {
      const label = key === 'all' ? '全部' : (categories[key] ?? typeLabels[key]);
      return `<button class="filter-chip" type="button" data-filter="${key}" aria-pressed="${key === activeFilter}">${label}</button>`;
    })
    .join('');
  renderCards();
}

function setFilter(filter) {
  activeFilter = filter;
  for (const chip of filters.querySelectorAll('[data-filter]')) {
    chip.setAttribute('aria-pressed', chip.dataset.filter === filter);
  }
  renderCards();
}

function card(entry, index) {
  const source = sources[entry.source];
  const license = source.license ?? cc0License;
  const meta =
    entry.images.length > 1
      ? `${entry.images.length} 个视角`
      : entry.type === 'expression'
        ? '面部特写'
        : entry.library === 'character'
          ? (source.imageLabel ?? '手绘立绘')
          : '单张参考图';
  const libraryLabel =
    entry.library === 'character' || entry.library === 'illustration' || license.requiresCredit
      ? ''
      : librariesBySection[entry.type][entry.library];
  const libraryMeta = libraryLabel
    ? `<span class="meta-library"><span class="meta-dot" aria-hidden="true">·</span>${libraryLabel}</span>`
    : '';
  const sourceUrl = entry.sourceUrl ?? source.url;
  const originalLink = source.authorUrl
    ? `<a href="${sourceUrl}" target="_blank" rel="noopener noreferrer" aria-label="原作 ${source.name}">原作</a>`
    : '';
  const modification = entry.modification ? `<span>${entry.modification}</span>` : '';
  const credit = license.requiresCredit
    ? `<p class="card-attribution">
        <a href="${source.authorUrl ?? sourceUrl}" target="_blank" rel="noopener noreferrer">绘图 ${source.author}</a>
        ${originalLink}
        <a href="${license.url}" target="_blank" rel="noopener noreferrer">${license.label}</a>
        ${modification}
      </p>`
    : '';
  const saved = favorites.has(entry.id);
  const favoriteLabel = `${saved ? '取消收藏' : '收藏'} ${entry.title}`;
  return `
    <article class="reference-card card-${entry.type}">
      <a class="reference-link" href="${sectionPath()}/${entry.id}" data-entry="${entry.id}">
        <div class="art-frame art-${entry.tone}">
          <img src="${entry.thumbnail}" alt="" loading="${index < 4 ? 'eager' : 'lazy'}" decoding="async" width="425" height="536">
        </div>
        <div class="card-copy">
          <h3>${entry.title}</h3>
          <p class="card-meta"><span class="meta-type">${categories[entry.category]}</span><span class="meta-dot" aria-hidden="true">·</span><span>${meta}</span>${libraryMeta}</p>
        </div>
      </a>
      ${credit}
      <button class="icon-button card-favorite" type="button" data-favorite="${entry.id}" aria-label="${favoriteLabel}" aria-pressed="${saved}" title="${favoriteLabel}">${icon('heart')}</button>
    </article>`;
}

function renderCards() {
  const words = search.value.trim().normalize('NFKC').toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const isFavorites = section === 'favorites';
  const list = isFavorites
    ? [...favorites].reverse().map((id) => entries.get(id))
    : entriesByLibrary[section][activeLibrary];
  visibleEntries = list.filter((entry) => {
    if (activeFilter !== 'all' && activeFilter !== (isFavorites ? entry.type : entry.category))
      return false;
    const terms = [
      entry.title,
      categories[entry.category],
      ...entry.tags,
      sources[entry.source].name,
      sources[entry.source].author,
      librariesBySection[entry.type][entry.library],
      entry.en,
    ];
    const haystack = terms.join(' ').normalize('NFKC').toLocaleLowerCase();
    return words.every((word) => haystack.includes(word));
  });

  get('result-count').textContent = `${visibleEntries.length} 条参考`;
  get('random-button').disabled = visibleEntries.length === 0;
  grid.innerHTML = visibleEntries.map(card).join('');
  get('empty-state').hidden = visibleEntries.length > 0;

  if (visibleEntries.length === 0) {
    const noFavorites = isFavorites && favorites.size === 0;
    get('empty-icon').innerHTML = icon(noFavorites ? 'heart' : 'search');
    get('empty-title').textContent = noFavorites ? '还没有收藏' : '没有找到匹配的参考';
    get('empty-description').textContent = noFavorites
      ? '点击卡片上的爱心，把喜欢的参考留在这里。'
      : '试试其他关键词，或清空当前筛选。';
    get('empty-action').textContent = noFavorites ? '探索图鉴' : '清空筛选';
  }
}

function syncRoute() {
  const [route, firstSlug, entrySlug] = location.hash.slice(1).split('/');
  const nextSection = Object.hasOwn(sections, route)
    ? route
    : route === 'library'
      ? (section ?? 'pose')
      : 'pose';
  const hasLibraryRoute =
    Object.hasOwn(librariesBySection, route) && Object.hasOwn(librariesBySection[route], firstSlug);
  const nextLibrary = hasLibraryRoute ? firstSlug : route === 'library' ? activeLibrary : 'all';
  const sectionChanged = nextSection !== section;
  const scopeChanged = sectionChanged || nextLibrary !== activeLibrary;
  if (scopeChanged) {
    if (sectionChanged) {
      activeFilter = 'all';
      search.value = '';
    }
    section = nextSection;
    activeLibrary = nextLibrary;
    if (section !== 'favorites') lastBrowsePath = sectionPath();
    updateSection(sectionChanged);
  }

  const entry = entries.get(hasLibraryRoute ? entrySlug : firstSlug);
  if (
    entry &&
    (section === 'favorites' || entry.type === section) &&
    (activeLibrary === 'all' || entry.library === activeLibrary)
  ) {
    if (scopeChanged || entry !== activeEntry) renderDetail(entry, scopeChanged);
  } else {
    if (detailDialog.open) detailDialog.close();
    activeEntry = null;
  }
}

function openEntry(entry) {
  const isOpen = detailDialog.open;
  const nextUrl = `${sectionPath()}/${entry.id}`;
  if (isOpen) history.replaceState(history.state, '', nextUrl);
  else history.pushState({ posebookDetail: true }, '', nextUrl);
  syncRoute();
}

function closeDetail() {
  if (history.state?.posebookDetail) history.back();
  else {
    history.replaceState(null, '', sectionPath());
    syncRoute();
  }
}

function renderDetail(entry, scopeChanged) {
  if (scopeChanged || !detailDialog.open || !detailEntries.includes(entry)) {
    detailEntries = visibleEntries.includes(entry)
      ? visibleEntries
      : entriesByLibrary[entry.type][activeLibrary];
  }
  activeEntry = entry;
  activeAngle = 0;
  get('detail-title').textContent = entry.title;
  get('detail-category').textContent = `${typeLabels[entry.type]} · ${categories[entry.category]}`;
  get('detail-tags').textContent = entry.tags.join(' · ');
  get('detail-note').textContent = entry.note;
  get('detail-visual').className = `detail-visual art-${entry.tone}`;

  const source = sources[entry.source];
  const license = source.license ?? cc0License;
  const author = source.author;
  const sourceUrl = entry.sourceUrl ?? source.url;
  const sourceLink = get('detail-source');
  if (sourceUrl) sourceLink.href = sourceUrl;
  else sourceLink.removeAttribute('href');
  sourceLink.innerHTML = icon('license');
  sourceLink.append(
    source.authorUrl
      ? source.name
      : license.requiresCredit
        ? `绘图 ${author}`
        : `${source.name} · ${author}`,
  );
  const authorLink = get('detail-author');
  authorLink.hidden = !source.authorUrl;
  if (source.authorUrl) {
    authorLink.href = source.authorUrl;
    authorLink.textContent = `绘图 ${author}`;
  }
  const licenseLink = get('detail-license');
  if (license.url) licenseLink.href = license.url;
  else licenseLink.removeAttribute('href');
  licenseLink.textContent = license.label;
  const editNote = get('detail-modification');
  editNote.hidden = !entry.modification;
  editNote.textContent = entry.modification ?? '';

  const modelDownload = get('detail-model-download');
  modelDownload.hidden = !source.modelPath;
  if (source.modelPath) modelDownload.href = source.modelPath;
  else modelDownload.removeAttribute('href');

  angleOptions.hidden = entry.images.length === 1;
  angleOptions.innerHTML = entry.images
    .map(
      ({ label }, index) =>
        `<button type="button" data-angle="${index}" aria-pressed="${index === 0}">${label}</button>`,
    )
    .join('');
  renderAngle();
  renderPrompt();
  updateFavoriteButton(get('detail-favorite'), entry, true);

  const position = detailEntries.indexOf(entry);
  get('detail-position').textContent = `${position + 1} / ${detailEntries.length}`;
  get('previous-entry').disabled = position <= 0;
  get('next-entry').disabled = position >= detailEntries.length - 1;

  if (!detailDialog.open) detailDialog.showModal();
  detailDialog.scrollTop = 0;
}

function renderAngle() {
  const image = activeEntry.images[activeAngle];
  const frame = get('detail-image');
  frame.src = image.path;
  frame.alt = `${activeEntry.title} · ${image.label}`;
  const download = get('detail-download');
  const extension = new URL(image.path, document.baseURI).pathname.split('.').at(-1);
  download.href = image.path;
  download.download = `${activeEntry.title}-${image.label}.${extension}`;
  get('detail-download-label').textContent = extension === 'svg' ? '下载 SVG 线稿' : '下载参考图';
  for (const button of angleOptions.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', Number(button.dataset.angle) === activeAngle);
  }
}

function renderPrompt() {
  const { type, title, tags, en, library } = activeEntry;
  const libraryPrompts = {
    character: '二次元角色全身',
    illustration: '二次元角色面部特写',
    lineart: '人物表情线稿，面部特写',
    model: '二次元三维角色，表情特写',
  };
  const intro = libraryPrompts[library] ?? (type === 'pose' ? '人体素体全身线稿' : '人物表情特写');
  get('detail-prompt').textContent =
    language === 'en' ? en : [intro, title, ...tags.filter((tag) => tag !== '全身')].join('，');
  for (const button of languageOptions.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', button.dataset.language === language);
  }
}

async function copyPrompt() {
  const prompt = get('detail-prompt').textContent;
  try {
    await navigator.clipboard.writeText(prompt);
    announce('已复制提示词');
  } catch {
    const field = document.createElement('textarea');
    field.className = 'sr-only';
    field.value = prompt;
    detailDialog.append(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      /* Clipboard access is browser-controlled. */
    }
    field.remove();
    get('copy-prompt').focus({ preventScroll: true });
    announce(copied ? '已复制提示词' : '请选中文本后手动复制', copied ? 'check' : 'copy');
  }
}

function moveDetail(offset) {
  const entry = detailEntries[detailEntries.indexOf(activeEntry) + offset];
  if (entry) openEntry(entry);
}

for (const element of document.querySelectorAll('[data-icon]')) {
  element.innerHTML ||= icon(element.dataset.icon);
}
get('pose-count').textContent = entriesByLibrary.pose.all.length;
get('expression-count').textContent = entriesByLibrary.expression.all.length;
favoriteCount();

librarySelect.addEventListener('change', () => {
  location.hash = browsePath(section, librarySelect.value);
});

get('source-list').innerHTML = Object.values(sources)
  .map(
    (source) => `
  <li><a${source.url ? ` href="${source.url}" target="_blank" rel="noopener noreferrer"` : ''}>
    <span><strong>${source.name}</strong><small>${source.author}</small></span><span class="source-pill">${(source.license ?? cc0License).label}</span>
  </a></li>`,
  )
  .join('');

for (const button of document.querySelectorAll('[data-sources]')) {
  button.addEventListener('click', () => sourceDialog.showModal());
}
get('source-close').addEventListener('click', () => sourceDialog.close());
get('detail-close').addEventListener('click', closeDetail);
detailDialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeDetail();
});
for (const [dialog, close] of [
  [detailDialog, closeDetail],
  [sourceDialog, () => sourceDialog.close()],
]) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
}

grid.addEventListener('click', (event) => {
  const favorite = event.target.closest('[data-favorite]');
  if (favorite) {
    changeFavorite(favorite.dataset.favorite);
    return;
  }
  const link = event.target.closest('[data-entry]');
  if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    openEntry(entries.get(link.dataset.entry));
  }
});
filters.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-filter]');
  if (chip) setFilter(chip.dataset.filter);
});
search.addEventListener('input', renderCards);

get('random-button').addEventListener('click', () => {
  if (visibleEntries.length)
    openEntry(visibleEntries[Math.floor(Math.random() * visibleEntries.length)]);
});
get('empty-action').addEventListener('click', () => {
  if (section === 'favorites' && favorites.size === 0) {
    location.hash = lastBrowsePath;
    return;
  }
  search.value = '';
  setFilter('all');
  search.focus();
});

angleOptions.addEventListener('click', (event) => {
  const button = event.target.closest('[data-angle]');
  if (!button) return;
  activeAngle = Number(button.dataset.angle);
  renderAngle();
});
languageOptions.addEventListener('click', (event) => {
  const button = event.target.closest('[data-language]');
  if (!button) return;
  language = button.dataset.language;
  renderPrompt();
});

get('copy-prompt').addEventListener('click', copyPrompt);
get('detail-favorite').addEventListener('click', () => changeFavorite(activeEntry.id));
get('previous-entry').addEventListener('click', () => moveDetail(-1));
get('next-entry').addEventListener('click', () => moveDetail(1));

document.addEventListener('keydown', (event) => {
  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.target.matches('input, textarea, [contenteditable]')
  )
    return;
  if (detailDialog.open && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
    event.preventDefault();
    moveDetail(event.key === 'ArrowLeft' ? -1 : 1);
  } else if (event.key === '/' && !detailDialog.open && !sourceDialog.open) {
    event.preventDefault();
    search.focus();
  }
});

for (const selector of ['.hero-cta', '.skip-link']) {
  document.querySelector(selector).addEventListener('click', (event) => {
    event.preventDefault();
    library.scrollIntoView({ behavior: 'instant' });
    library.focus({ preventScroll: true });
  });
}
for (const link of document.querySelectorAll('.brand, .primary-nav a')) {
  link.addEventListener('click', (event) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) window.scrollTo(0, 0);
  });
}

window.addEventListener('hashchange', syncRoute);
window.addEventListener('popstate', syncRoute);
window.addEventListener('storage', (event) => {
  if (event.key === favoritesKey || event.key === null) {
    favorites = readFavorites();
    refreshFavorites();
  }
});
syncRoute();
