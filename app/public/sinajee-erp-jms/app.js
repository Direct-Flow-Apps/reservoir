import { icon } from './icons.js';
import { shortcuts, updates, dates } from './data.js';

const desktopNav = [
  ['Home', 'home'], ['Operations', 'briefcase'], ['People', 'people'], ['Safety', 'safety'],
  ['Resources', 'resources'], ['Compliance', 'checklist'], ['Finance', 'finance'], ['Admin', 'settings']
];
const phoneNav = [desktopNav[0], desktopNav[2], desktopNav[4], desktopNav[1]];
const phoneShortcuts = [shortcuts[2], shortcuts[3], shortcuts[1], ['Tools', 'tools']];
const quickLinks = [['Document Library', 'policies'], ['Forms', 'checklist'], ['Support', 'help']];
const resources = [['Templates', 'policies'], ['Guides', 'book'], ['SOPs', 'resources'], ['Tools', 'tools']];
const desktopTasks = [[2, 'Due Today'], [1, 'Due This Week']];
const phoneTasks = [[2, 'Due Today'], [1, 'This Week'], [1, 'Overdue']];
const forecast = [['Thu', 'sun', 24], ['Fri', 'cloud', 22], ['Sat', 'partly', 23]];

const app = document.querySelector('#app');
const dialog = document.querySelector('dialog');
const title = document.querySelector('#dialog-title');
const detail = document.querySelector('#detail');
const phone = matchMedia('(max-width: 767px)');

function control(label, content, classes = '') {
  return `<button type="button" class="${classes}" data-open="${label}">${content}</button>`;
}

function iconButton(label, glyph, classes = '') {
  return control(label, `${icon(glyph)}<span class="sr-only">${label}</span>`, classes);
}

function navItem([label, glyph]) {
  return control(label, `${icon(glyph)}<span>${label}</span>`, label === 'Home' ? 'selected' : '');
}

function tile([label, glyph]) {
  return control(label, `${icon(glyph)}<span>${label}</span>`, `tile tile-${glyph}`);
}

function searchForm(id, placeholder) {
  return `<form class="search-form" role="search">${icon('search')}
    <label for="${id}" class="sr-only">Search the intranet</label>
    <input id="${id}" type="search" name="query" placeholder="${placeholder}" required>
    <button type="submit" class="sr-only search-submit">Search</button>
  </form>`;
}

function header(isPhone) {
  return `<header class="topbar surface">
    ${iconButton('All modules', 'grid', 'launcher')}
    <p class="brand">${isPhone ? 'Home' : 'Staff <em>Intranet</em>'}</p>
    ${isPhone ? '' : searchForm('desktop-search', 'Search people, resources, forms…')}
    ${iconButton('Notifications', 'bell', 'notification')}
    ${isPhone ? iconButton('Profile', 'profile', 'profile') : control('Profile', '<span aria-hidden="true">TR</span><span class="sr-only">Profile</span>', 'profile')}
  </header>
  <nav class="topnav surface" aria-label="Primary navigation">
    ${(isPhone ? phoneNav : desktopNav).map(navItem).join('')}
  </nav>`;
}

function welcome(isPhone) {
  return `<section class="welcome surface light">
    <div><h1>Good Morning</h1><p>Your hub for people, resources and operations.</p></div>
    ${isPhone ? iconButton('All modules', 'arrow', 'round-action') : '<span class="welcome-date">' + icon('calendar') + 'Wed, 29 Oct</span>'}
  </section>`;
}

function tasks(isPhone) {
  const rows = isPhone ? phoneTasks : desktopTasks;
  const total = rows.reduce((sum, [count]) => sum + count, 0);
  return `<section class="tasks surface" aria-labelledby="tasks-title">
    <div class="card-heading">
      <div class="heading-label">${icon('target')}<div><h2 id="tasks-title">${isPhone ? 'Tasks' : 'Today’s Focus'}</h2>
      ${isPhone ? '' : `<small>${total} Tasks Due</small>`}</div></div>
      ${isPhone ? iconButton('Tasks', 'arrow', 'round-action') : ''}
    </div>
    <div class="task-content">
      <div class="task-ring" aria-label="${total} active tasks"><div><strong>${total}</strong>${isPhone ? '<span>Active</span>' : ''}</div></div>
      <div class="task-list">
        ${rows.map(([count, label]) => control(label, `<span class="task-count">${count}</span><span>${label}</span>${isPhone ? '' : icon('arrow')}`, 'task-item')).join('')}
      </div>
    </div>
  </section>`;
}

function dateRows(isPhone) {
  return dates.map(([day, month, label, time]) =>
    control(label, isPhone
      ? `${icon('calendar')}<span><strong>${day} Dec</strong><small>${label}</small></span>`
      : `<span class="date-badge"><strong>${day}</strong><small>${month}</small></span>
         <span><strong>${label}</strong><small>${time}</small></span>${icon('arrow')}`, 'date-row')).join('');
}

function keyDates(isPhone) {
  return `<section class="dates surface light" aria-labelledby="dates-title">
    <div class="card-heading"><div class="heading-label">${icon('calendar')}<h2 id="dates-title">Key Dates</h2></div>
    ${isPhone ? iconButton('Calendar', 'arrow') : control('Calendar', 'View Calendar ' + icon('arrow'), 'text-action')}</div>
    <div class="card-rows">${dateRows(isPhone)}</div>
  </section>`;
}

function updateRows(isPhone) {
  return updates.slice(0, isPhone ? 2 : 3).map(([label, summary, time], index) =>
    control(label, `${isPhone ? `<span class="update-icon">${icon(index === 0 ? 'news' : 'people')}</span>` : '<span class="update-dot"></span>'}
      <span class="row-copy"><strong>${label}</strong><small>${summary}</small></span>
      <span class="row-time">${isPhone && index === 1 ? '3 days ago' : time}</span>`, 'update-row')).join('');
}

function companyUpdates(isPhone) {
  return `<section class="updates surface ${isPhone ? '' : 'light'}" aria-labelledby="updates-title">
    <div class="card-heading"><div class="heading-label">${icon('news')}<h2 id="updates-title">Company Updates</h2></div>
    ${control('Company Updates', 'View all ' + icon('arrow'), 'text-action')}</div>
    <div class="card-rows">${updateRows(isPhone)}</div>
  </section>`;
}

function quickRows(isPhone) {
  return quickLinks.map(([label, glyph]) =>
    control(label, `${isPhone ? icon(glyph) : ''}<strong>${label}</strong>${icon('external')}`, 'quick-row')).join('');
}

function quickPanel(isPhone) {
  return `<section class="quick-links surface ${isPhone ? 'light' : ''}" aria-labelledby="quick-title">
    <div class="card-heading"><div class="heading-label">${icon('link')}<h2 id="quick-title">Quick Links</h2></div>
    ${isPhone ? iconButton('Quick Links', 'arrow') : ''}</div>
    <div class="card-rows">${quickRows(isPhone)}</div>
  </section>`;
}

function weather() {
  return `<section class="weather surface" aria-label="Sample weather for Geelong">
    <h2>${icon('pin')} Geelong</h2>
    <div class="weather-current">${icon('partly')}<div><strong>22°C</strong><p>Partly cloudy</p></div></div>
    <ul class="forecast">${forecast.map(([day, glyph, degrees]) =>
      `<li><span>${day}</span>${icon(glyph)}<strong>${degrees}°</strong></li>`).join('')}</ul>
  </section>`;
}

function resourcesPanel() {
  return `<section class="resources surface" aria-labelledby="resources-title">
    <div class="card-heading"><div class="heading-label">${icon('resources')}<h2 id="resources-title">Resources</h2></div></div>
    <div class="resources-grid">${resources.map(tile).join('')}</div>
  </section>`;
}

function supportPanel() {
  return `<section class="support surface" aria-labelledby="support-title">
    <svg class="corner-ribbon" aria-hidden="true" focusable="false"><use href="#staff-corner-ribbon" width="100%" height="100%"/></svg>
    <div class="card-heading"><div class="heading-label">${icon('help')}<h2 id="support-title">Need Help?</h2></div></div>
    <p>Find answers, submit a request or contact support.</p>
    ${control('Support', 'Get Support ' + icon('arrow'), 'primary')}
  </section>`;
}

function dock() {
  return `<nav class="dock surface" aria-label="Quick navigation">
    ${navItem(['Home', 'home'])}${navItem(['Calendar', 'calendar'])}
    ${iconButton('Quick actions', 'plus', 'dock-add')}
    ${navItem(['Search', 'search'])}${navItem(['More', 'grid'])}
  </nav>`;
}

function render() {
  const isPhone = phone.matches;
  const shortcutsPanel = `<section class="shortcuts" aria-label="Shortcuts">${(isPhone ? phoneShortcuts : shortcuts).map(tile).join('')}</section>`;
  const dashboard = isPhone
    ? welcome(true) + shortcutsPanel + tasks(true) + keyDates(true) + companyUpdates(true) + quickPanel(true) + weather()
    : `<div class="desktop-main">
        <div class="column">${welcome(false)}${shortcutsPanel}</div>
        <div class="column">${tasks(false)}${companyUpdates(false)}</div>
        ${keyDates(false)}
      </div>
      <div class="desktop-secondary">${quickPanel(false)}${resourcesPanel()}${supportPanel()}</div>`;
  app.innerHTML = `${isPhone ? '' : header(false)}<main class="dashboard">${dashboard}</main>${isPhone ? dock() : ''}`;
}

function menuRows(items) {
  return items.map(label => control(label, `<span>${label}</span>${icon('arrow')}`, 'menu-row')).join('');
}

function show(label, html) {
  title.textContent = label;
  detail.innerHTML = html;
  if (!dialog.open) dialog.showModal();
}

function open(label) {
  if (label === 'Home') {
    if (dialog.open) dialog.close();
    window.scrollTo({ top: 0 });
    return;
  }
  const isPhone = phone.matches;
  const menus = {
    'All modules': () => menuRows([...new Set([...desktopNav.slice(1), ...shortcuts, ...resources].map(([name]) => name))]),
    'More': () => menuRows(['All modules', 'Notifications', 'Profile', 'Quick Links']),
    'Quick actions': () => menuRows(['Calendar', 'Document Library', 'Forms', 'Support']),
    'Quick Links': () => quickRows(isPhone),
    'Search': () => searchForm('dialog-search', 'Search the intranet…'),
    'Calendar': () => dateRows(isPhone),
    'Company Updates': () => updateRows(isPhone),
    'Tasks': () => (isPhone ? phoneTasks : desktopTasks).map(([count, task]) => control(task, `${count} ${task}`, 'menu-row')).join(''),
    'Notifications': () => updateRows(isPhone),
    'Profile': () => '<p>TR · Staff member</p>',
    'Resources': () => menuRows(resources.map(([name]) => name))
  };
  if (Object.hasOwn(menus, label)) {
    show(label, menus[label]());
    if (label === 'Search') detail.querySelector('input').focus();
    return;
  }
  const update = updates.find(([name]) => name === label);
  const date = dates.find(([, , name]) => name === label);
  const task = (isPhone ? phoneTasks : desktopTasks).find(([, name]) => name === label);
  const description = update?.[1] ?? (date ? `${date[0]} ${isPhone ? 'Dec' : date[1]} · ${date[3]}` :
    task ? `${task[0]} sample ${task[0] === 1 ? 'task' : 'tasks'}.` : 'Module preview. Connect your intranet data to populate this view.');
  title.textContent = label;
  const paragraph = document.createElement('p');
  paragraph.textContent = description;
  detail.replaceChildren(paragraph);
  if (!dialog.open) dialog.showModal();
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-open]');
  if (button) open(button.dataset.open);
});

document.addEventListener('submit', event => {
  if (!event.target.matches('.search-form')) return;
  event.preventDefault();
  const query = event.target.elements.query.value.trim().toLowerCase();
  if (!query) return;
  const labels = new Set([
    ...desktopNav.slice(1).map(([name]) => name), ...shortcuts.map(([name]) => name),
    ...quickLinks.map(([name]) => name), ...resources.map(([name]) => name),
    ...updates.map(([name]) => name), ...dates.map(([, , name]) => name),
    'Company Updates', 'Quick Links', 'Calendar'
  ]);
  const results = [...labels].filter(name => name.toLowerCase().includes(query));
  show('Search results', results.length ? menuRows(results) : '<p>No matching items.</p>');
});

phone.addEventListener('change', render);
render();
