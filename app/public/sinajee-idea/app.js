const paths = {
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  safety: '<path d="M4 15a8 8 0 0 1 6-8m4 0a8 8 0 0 1 6 8M10 9V6a2 2 0 0 1 4 0v3M3 15h3l2 2h8l2-2h3v2l-3 3H6l-3-3z"/>',
  forms: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="5" rx="1"/><path d="m8 12 1 1 2-2m2 1h3m-8 5 1 1 2-2m2 1h3"/>',
  folder: '<path d="M3 19V6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0-8h18"/>',
  star: '<path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z"/>',
  cloud: '<path d="M7 19a4 4 0 1 1 .7-7.9A5.5 5.5 0 0 1 18 10a4.5 4.5 0 0 1 0 9z"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  logo: '<path d="m2 10 10-6 10 6-10 6z"/><path d="m3 15 9 5 9-5"/>',
  home: '<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
  hub: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  saved: '<path d="M6 4h12v16l-6-4-6 4z"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  updates: '<path d="M3 10v5h4l10 4V5L7 10zM7 15l2 5h3l-2-4M21 9v6"/>',
  people: '<circle cx="12" cy="8" r="3"/><path d="M6 20v-2a6 6 0 0 1 12 0v2M5 7a2.5 2.5 0 0 0 0 5m14-5a2.5 2.5 0 0 1 0 5M2 18a4 4 0 0 1 2-4m18 4a4 4 0 0 0-2-4"/>',
  resources: '<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  policies: '<path d="M12 6v14m0-14C8 3 5 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-2-1-5-2-9 1Z"/>',
  learning: '<path d="m2 9 10-5 10 5-10 5zM6 11v6c4 3 8 3 12 0v-6m4-2v7"/>',
  events: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h1m3 0h1m3 0h1"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',
  profile: '<circle cx="12" cy="8" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  building: '<path d="M4 21V5l8-2v18m0-12h8v12M2 21h20M7 8h2m-2 4h2m-2 4h2m6-3h2m-2 4h2"/>',
  document: '<path d="M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6"/>',
  shield: '<path d="M12 3l8 3v5c0 5-4 8-8 10-4-2-8-5-8-10V6z"/><path d="m8 12 3 3 5-6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

const sections = {
  updates: ['Updates', 'Company announcements and operational updates.'],
  people: ['People', 'Find the teams that support your work.'],
  resources: ['Resources', 'Workplace guides and internal support.'],
  policies: ['Policies', 'Company policies and standards.'],
  learning: ['Learning', 'Training and onboarding materials.'],
  events: ['Events', 'Find upcoming meetings and company events.']
};

const staffDesign = new URLSearchParams(location.search).get('design') === 'staff';
document.body.classList.toggle('staff-design', staffDesign);

const staffSections = {
  safety: ['Safety', 'Workplace safety information and reporting.'],
  forms: ['Forms', 'Find the right forms and checklists for staff requests.']
};

const nav = [
  ['home', 'Home'], ['hub', 'Hub'], ['search', 'Search'], ['saved', 'Saved'], ['more', 'More']
];
const staffNav = [['home', 'Home', 'home'], ['resources', 'Resources', 'resources'], ['saved', 'Favourites', 'star'], ['more', 'More', 'hub']];
const staffTiles = [
  ['safety', 'Safety', 'safety'], ['policies', 'Policies', 'document'], ['learning', 'Training', 'learning'],
  ['forms', 'Forms', 'forms'], ['people', 'People', 'people'], ['resources', 'Resources', 'folder']
];

const entries = [
  { id: 'process', section: 'updates', icon: 'document', title: 'Process Update', summary: 'Key changes effective this month', meta: 'Operations', detail: 'Use the updated request template for new operational requests. Include the owner, due date, and any supporting documents before submitting to Operations.' },
  { id: 'policy', section: 'policies', icon: 'shield', title: 'New Policy', summary: 'Now available for all staff', meta: 'People Operations', detail: 'The workplace policy summary is available for staff review. Direct questions about applying the policy to People Operations.' },
  { id: 'briefing', section: 'events', icon: 'events', title: 'Team Briefing', summary: 'This Friday at 10:00am', meta: 'Company event', detail: 'The Friday briefing covers operational changes, upcoming milestones, and an open Q&A. Bring questions for the team leads.' },
  { id: 'people-ops', section: 'people', icon: 'people', title: 'People Operations', summary: 'Onboarding, benefits, and workplace support', meta: 'Team', detail: 'People Operations supports new hires, benefits questions, and workplace policies.' },
  { id: 'it', section: 'people', icon: 'people', title: 'IT Support', summary: 'Accounts, equipment, and technical help', meta: 'Team', detail: 'IT Support helps with access requests, hardware setup, and technical issues. Include the device or application name when reporting an issue.' },
  { id: 'request', section: 'resources', icon: 'document', title: 'Request Checklist', summary: 'Details to include in an internal request', meta: 'Guide', detail: 'List the request owner, the expected outcome, the due date, and supporting documents. Share that information with the team responsible for the request.' },
  { id: 'onboarding', section: 'learning', icon: 'learning', title: 'New Starter Checklist', summary: 'First-week setup and orientation', meta: 'Guide', detail: 'Set up your account, review workplace policies, meet your team, and check in with your manager to agree on first-week priorities.' }
];

function stored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { /* Browser storage can be disabled. The in-memory state still works. */ }
}

const staffEntries = [
  { id: 'safety-guide', section: 'safety', icon: 'safety', title: 'Workplace Safety Guide', summary: 'Reporting hazards and near misses', meta: 'Guide', detail: 'Make sure you are safe first. Notify your supervisor about any hazard or near miss and follow your workplace incident reporting procedure.' },
  { id: 'staff-request', section: 'forms', icon: 'forms', title: 'Staff Request Checklist', summary: 'Information to prepare before submitting a request', meta: 'Checklist', detail: 'Prepare your department, request description, required date, and any supporting documents before sending a request to the relevant team.' }
];
const visibleEntries = staffDesign ? [...entries, ...staffEntries] : entries;
if (staffDesign) {
  Object.assign(sections, staffSections);
  sections.learning[0] = 'Training';
  sections.events[0] = 'Key Dates';
  sections.updates[0] = 'Announcements';
}

const saved = new Set(stored('cc.saved', []));
let read = stored('cc.read', false);
let query = '';
let toastTimer;
const main = document.querySelector('#main');
const dialog = document.querySelector('#detail');
const titles = { ...Object.fromEntries(nav), notifications: 'Notifications', profile: 'Profile' };

for (const [key, [title]] of Object.entries(sections)) titles[key] = title;
function navLink(key, label, glyph = key) {
  return `<a class="nav-link" href="#${key}">${icon(key === 'notifications' ? 'bell' : glyph)}<span>${label}</span></a>`;
}

if (staffDesign) {
  titles.saved = 'Favourites';
  document.querySelector('.reference-header').hidden = true;
  const header = document.querySelector('.staff-header');
  header.hidden = false;
  header.querySelectorAll('[data-route]').forEach(button => {
    const glyph = { more: 'menu', search: 'search', notifications: 'bell', profile: 'profile' };
    button.innerHTML = icon(glyph[button.dataset.route]);
  });
}
document.querySelector('#nav').innerHTML = (staffDesign ? staffNav : nav).map(args => navLink(...args)).join('');

function staffTileGrid() {
  return `<section class="staff-tiles" aria-label="Staff services">
    ${staffTiles.map(([key, label, glyph]) => `<a class="staff-card staff-tile" href="#${key}">${icon(glyph)}<span>${label}</span></a>`).join('')}
  </section>`;
}

function staffHome() {
  return `<section class="staff-artwork" aria-label="Welcome. Staff resources, policies and company information.">
    <img src="assets/staff-reference.jpg" width="590" height="1280" alt="" fetchpriority="high">
    ${staffTiles.map(([key, label]) => `<a class="staff-hit staff-hit-${key}" href="#${key}" aria-label="${label}"></a>`).join('')}
    <a class="staff-hit staff-hit-updates" href="#updates" aria-label="Announcements. Latest updates and notices"></a>
    <span class="staff-hit staff-hit-weather" role="img" aria-label="Sample weather. Geelong, 22 degrees"></span>
    <a class="staff-hit staff-hit-events" href="#events" aria-label="Key Dates. Upcoming events and training"></a>
  </section>`;
}

function heading(title, subtitle) {
  return `<div class="view-heading"><h1>${title}</h1><p>${subtitle}</p></div>`;
}

function tiles() {
  return `<div class="tiles">${Object.entries(sections).map(([key, [label]], index) =>
    `<a class="tile" href="#${key}"><img src="assets/${key}-tile.png" width="${key === 'people' ? 189 : 191}" height="${index < 3 ? 174 : 169}" alt="${label}"></a>`).join('')}</div>`;
}

function latestUpdates() {
  return `<section class="latest" aria-label="Latest Updates">
    <img src="assets/latest-updates.png" width="599" height="381" alt="">
    <a class="all-updates" href="#updates" aria-label="View all updates"></a>
    ${entries.slice(0, 3).map((item, index) =>
      `<button class="latest-row latest-row-${index + 1}" data-open="${item.id}" aria-label="${item.title}. ${item.summary}"></button>`).join('')}
  </section>`;
}

function list(items, empty) {
  return `<div class="results">${items.length ? items.map(item => `
    <div class="row">
      <button class="row-open" data-open="${item.id}"><span class="badge">${icon(item.icon)}</span><span><strong>${item.title}</strong><small>${item.summary}</small></span></button>
      <span class="row-meta">${item.meta}</span>
      <button class="save" data-save="${item.id}" aria-pressed="${saved.has(item.id)}" aria-label="Save ${item.title}">${icon('saved')}</button>
    </div>`).join('') : `<p class="status-text">${empty}</p>`}</div>`;
}

function route() {
  const key = location.hash.slice(1);
  return Object.hasOwn(titles, key) ? key : 'home';
}

function render() {
  const key = route();
  document.title = `${titles[key]} · CoreConnect`;
  document.body.classList.toggle('home-view', key === 'home');
  document.querySelector('.bell').setAttribute('aria-label', read ? 'Notifications' : 'Notifications, unread updates');
  document.querySelector('.reference-header').classList.toggle('all-read', read);
  if (staffDesign) {
    const bell = document.querySelector('.staff-bell');
    bell.classList.toggle('unread', !read);
    bell.setAttribute('aria-label', read ? 'Notifications' : 'Notifications, unread updates');
  }
  for (const link of document.querySelectorAll('#nav a')) {
    if (link.hash === '#' + key || (sections[key] && link.hash === '#hub')) {
      link.setAttribute('aria-current', link.hash === '#' + key ? 'page' : 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
  if (key === 'home' && staffDesign) {
    main.innerHTML = staffHome();
  } else if (key === 'home') {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    main.innerHTML = `
      <section class="greeting"><h1>${greeting}</h1><p>Company Hub</p></section>
      <section aria-label="Company Hub">${tiles()}</section>
      ${latestUpdates()}`;
  } else if (key === 'hub') {
    main.innerHTML = heading('Company Hub', 'Browse the company directory, resources, and updates.') + (staffDesign ? staffTileGrid() : tiles());
  } else if (key === 'search') {
    main.innerHTML = heading('Search', 'Find updates, people, resources, policies, and events.') +
      `<label class="search-field">${icon('search')}<input type="search" aria-label="Search the workspace" placeholder="Search the workspace..." autocomplete="off"></label><div id="search-results"></div>`;
    const input = main.querySelector('input');
    input.value = query;
    input.addEventListener('input', () => { query = input.value; renderSearch(); });
    renderSearch();
  } else if (key === 'saved') {
    main.innerHTML = heading(titles.saved, 'Keep important workspace items close at hand.') +
      list(visibleEntries.filter(item => saved.has(item.id)), 'No saved items yet. Use the bookmark button beside an item to save it here.');
  } else if (key === 'notifications') {
    main.innerHTML = heading('Notifications', read ? 'You’re all caught up.' : 'You have new workspace updates.') +
      (read ? '' : '<p class="section-head"><button class="secondary" data-read>Mark all as read</button></p>') + list(entries.slice(0, 3), '');
  } else if (key === 'profile') {
    main.innerHTML = heading('Profile', 'Your CoreConnect workspace profile.') + '<div class="panel"><span class="profile">AM</span><h2>Alex Morgan</h2><p>Demo employee profile</p></div>';
  } else if (key === 'more') {
    main.innerHTML = heading('More', 'Workspace activity and account information.') + `
      <div class="panel more-links">
        ${navLink('notifications', 'Notifications')}
        ${navLink('profile', 'Profile')}
        <a class="nav-link" href="${staffDesign ? './#home' : '?design=staff#home'}">${icon('hub')}${staffDesign ? 'Original CoreConnect design' : 'Staff Intranet design'}</a>
      </div>`;
  } else {
    main.innerHTML = heading(...sections[key]) + list(key === 'updates' ? entries.slice(0, 3) : visibleEntries.filter(item => item.section === key), 'No items yet.');
  }
}

function renderSearch() {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = terms.length ? visibleEntries.filter(item => {
    const haystack = [item.title, item.summary, item.meta, item.section].join(' ').toLowerCase();
    return terms.every(term => haystack.includes(term));
  }) : visibleEntries;
  document.querySelector('#search-results').innerHTML = list(results, 'No matching items. Try another search.');
}

function go(key) {
  if (route() !== key) location.hash = key;
  else if (key === 'search') main.querySelector('input').focus();
}

function openDetail(id) {
  const item = visibleEntries.find(entry => entry.id === id);
  if (!item) return;
  dialog.setAttribute('aria-labelledby', 'detail-title');
  dialog.querySelector('article').innerHTML = `
    <div class="dialog-top"><span class="badge">${icon(item.icon)}</span><form method="dialog"><button class="close" aria-label="Close">${icon('close')}</button></form></div>
    <span class="chip">${titles[item.section]}</span><h2 id="detail-title">${item.title}</h2><p>${item.detail}</p>
    <button class="secondary" data-save="${item.id}" aria-pressed="${saved.has(item.id)}">${saved.has(item.id) ? 'Remove from saved' : 'Save item'}</button>`;
  dialog.showModal();
}

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.route) go(button.dataset.route);
  if (button.dataset.open) openDetail(button.dataset.open);
  if (button.hasAttribute('data-read')) {
    read = true;
    persist('cc.read', read);
    render();
    main.focus();
  }
  const id = button.dataset.save;
  if (!id) return;
  const adding = !saved.has(id);
  if (adding) saved.add(id);
  else saved.delete(id);
  persist('cc.saved', [...saved]);
  for (const control of document.querySelectorAll(`[data-save="${id}"]`)) {
    control.setAttribute('aria-pressed', adding);
    if (control.closest('dialog')) control.textContent = adding ? 'Remove from saved' : 'Save item';
  }
  if (route() === 'saved') {
    render();
    if (!dialog.open) (main.querySelector('.save') ?? main).focus();
  }
  const toast = document.querySelector('.toast');
  toast.textContent = adding ? 'Item saved' : 'Item removed from saved';
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
});

window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
  (route() === 'search' ? main.querySelector('input') : main).focus({ preventScroll: true });
});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (dialog.open) dialog.close();
    go('search');
  }
});
render();
