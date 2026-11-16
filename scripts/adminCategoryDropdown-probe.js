'use strict';

/*
 * Focused, database-free contract probe for the admin toolbar category menus.
 * Run with: node scripts/adminCategoryDropdown-probe.js
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const read = (relativePath) => fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
const failures = [];

function check(label, condition) {
  const passed = Boolean(condition);
  console.log(`  [${passed ? 'PASS' : 'FAIL'}] ${label}`);
  if (!passed) failures.push(label);
}

const newsView = read('views/admin/news.ejs');
const campusMapView = read('views/admin/campus-map.ejs');
const usersView = read('views/admin/users.ejs');
const adminStyles = read('public/css/admin-styles.css');
const adminMain = read('public/js/admin/main.js');
const adminNews = read('public/js/admin/admin-news.js');
const adminBuildings = read('public/js/admin/admin-buildings.js');
const adminUsers = read('public/js/admin/admin-users.js');

console.log('\n[admin category dropdown] source contracts');

for (const [name, source, triggerId, menuId] of [
  ['news', newsView, 'cat-filter-btn', 'cat-filter-menu'],
  ['campus-map', campusMapView, 'bld-cat-filter-btn', 'bld-cat-filter-menu'],
  ['users-role', usersView, 'role-filter-btn', 'role-filter-menu'],
  ['users-status', usersView, 'status-filter-btn', 'status-filter-menu'],
]) {
  check(`${name} has an anchored filter wrapper`,
    source.includes('class="admin-filter-dropdown relative inline-block text-left"'));
  check(`${name} trigger exposes menu state`,
    source.includes(`id="${triggerId}"`) &&
    source.includes('aria-haspopup="menu"') &&
    source.includes('aria-expanded="false"'));
  check(`${name} menu uses local anchor placement`,
    source.includes(`id="${menuId}"`) &&
    source.includes('data-dropdown-placement="anchor"') &&
    source.includes('role="menu"'));
  check(`${name} options are native buttons with radio state`,
    source.includes('<button type="button" class="dropdown-menu-item') &&
    source.includes('role="menuitemradio"') &&
    source.includes('aria-checked="true"'));
}

check('shared dropdown logic skips page coordinates for anchored menus',
  adminMain.includes("getAttribute('data-dropdown-placement') === 'anchor'") &&
  adminMain.includes("targetMenu.style.removeProperty('top')") &&
  adminMain.includes("targetMenu.style.removeProperty('right')"));
check('anchored menus can flip upward when a long list reaches the viewport edge',
  adminMain.includes('const fitsBelow = menuRect.bottom <= window.innerHeight') &&
  adminMain.includes("targetMenu.style.bottom = 'calc(100% + 0.5rem)'") &&
  adminMain.includes('const fitsAbove = triggerRect.top >= menuRect.height + 8'));
check('shared dropdown logic retains placement for other menus',
  adminMain.includes('rect.bottom + window.scrollY + 8') &&
  adminMain.includes('targetMenu.style.right = (window.innerWidth - rect.right)'));
check('shared dropdown logic synchronizes aria-expanded and Escape close',
  adminMain.includes("setAttribute('aria-expanded', String(expanded))") &&
  adminMain.includes("e.key !== 'Escape'") &&
  adminMain.includes('trigger.focus()'));

check('news tab rebuild keeps options keyboard-operable and stateful',
  adminNews.includes('<button type="button" class="dropdown-menu-item${activeClass}"') &&
  adminNews.includes("i.setAttribute('aria-checked','false')") &&
  adminNews.includes("item.setAttribute('aria-checked','true')"));
check('campus-map filter keeps selected option state synchronized',
  adminBuildings.includes("i.setAttribute('aria-checked','false')") &&
  adminBuildings.includes("item.setAttribute('aria-checked','true')"));
check('users role and status filters keep selected state and close after selection',
  adminUsers.includes("roleFilterMenu.removeAttribute('data-state')") &&
  adminUsers.includes("statusFilterMenu.removeAttribute('data-state')") &&
  adminUsers.includes("roleFilterBtn.setAttribute('aria-expanded', 'false')") &&
  adminUsers.includes("statusFilterBtn.setAttribute('aria-expanded', 'false')") &&
  adminUsers.includes("i.setAttribute('aria-checked', 'false')") &&
  adminUsers.includes("item.setAttribute('aria-checked', 'true')"));

check('admin CSS anchors the menu below its filter',
  adminStyles.includes('.dropdown-menu-content[data-dropdown-placement="anchor"]') &&
  adminStyles.includes('top: calc(100% + 0.5rem);') &&
  adminStyles.includes('right: 0;'));
check('admin CSS restores the missing menu surface and selected styling',
  adminStyles.includes('padding: 0.25rem;') &&
  adminStyles.includes('min-height: 44px;') &&
  adminStyles.includes('background: var(--accent);') &&
  adminStyles.includes(':focus-visible'));
check('users role filter wraps long labels and keeps its icon from shrinking',
  usersView.includes('class="users-actions"') && usersView.includes('class="users-filters"') &&
  /#role-filter-btn \{[^}]*height: auto;[^}]*white-space: normal;/.test(usersView) &&
  /#role-filter-btn > span \{[^}]*overflow-wrap: anywhere;/.test(usersView) &&
  /#role-filter-btn > svg \{[^}]*flex-shrink: 0;/.test(usersView));
check('users role menu scrolls within short viewports and controls retain 44px targets',
  /#role-filter-menu \{[^}]*max-height: calc\(50vh - 2rem\);[^}]*max-height: calc\(50dvh - 2rem\);[^}]*overflow-y: auto;/.test(usersView) &&
  usersView.includes('.users-actions .ui-button, .users-search .ui-input { min-height: 44px; }'));

// Execute the complete shipped users client. The small DOM fixture supplies only
// browser primitives; filtering, event handlers, rendering and refreshes come from
// admin-users.js itself. Fetch is an in-memory response queue, never a real service.
async function usersFixture(users) {
  const escape = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const nodes = new Map(), intervals = new Map(), calls = [], replies = [];
  let document, actions = [];
  class Element {
    constructor(id = '') {
      this.id = id; this.dataset = {}; this.style = {}; this.value = '';
      this.attributes = new Map(); this.events = new Map(); this.parts = new Map();
      const classes = new Set();
      this.classList = { add: (...v) => v.forEach(x => classes.add(x)),
        remove: (...v) => v.forEach(x => classes.delete(x)), contains: v => classes.has(v) };
    }
    addEventListener(type, fn) { this.events.set(type, [...(this.events.get(type) || []), fn]); }
    async fire(type) { for (const fn of this.events.get(type) || []) await fn({ target: this, preventDefault() {}, stopPropagation() {} }); }
    setAttribute(key, value) { this.attributes.set(key, String(value)); }
    getAttribute(key) { return this.attributes.get(key) ?? null; }
    removeAttribute(key) { this.attributes.delete(key); }
    focus() { document.activeElement = this; }
    set textContent(value) { this.text = String(value); this.html = escape(value); }
    get textContent() { return this.text || ''; }
    set innerHTML(value) {
      this.html = String(value);
      if (this.id === 'user-table-body') {
        actions = [...this.html.matchAll(/class="[^"]*\b(btn-edit-user|btn-delete-user)\b[^"]*" data-user-id="(\d+)"/g)]
          .map(m => { const e = new Element(); e.action = m[1]; e.dataset.userId = m[2]; return e; });
      }
    }
    get innerHTML() { return this.html || ''; }
    querySelector(selector) { if (!this.parts.has(selector)) this.parts.set(selector, new Element()); return this.parts.get(selector); }
    querySelectorAll(selector) { return selector === '.dropdown-menu-item' ? this.items || [] : []; }
  }
  function element(id) { const e = new Element(id); nodes.set(id, e); return e; }
  for (const id of ['user-table-body', 'user-count-label', 'user-search-input', 'role-filter-btn', 'status-filter-btn',
    'admin-toast', 'add-user-btn', 'create-user-modal', 'edit-user-modal', 'delete-user-modal',
    'confirm-delete-btn', 'cancel-delete-btn', 'delete-user-name']) element(id);
  const roleNames = { all: 'All Roles', 'student-cspc': 'Student', instructor: 'Instructor', admin: 'Admin',
    'department-admin': 'Department Administrator', guest: 'Guest' };
  for (const [id, values] of [['role-filter-menu', roleNames], ['status-filter-menu', { all: 'All Presence', online: 'Online', offline: 'Offline' }]]) {
    element(id).items = Object.entries(values).map(([value, label]) => { const e = new Element(); e.dataset.value = value; e.textContent = label; return e; });
  }
  element('users-data-json').textContent = JSON.stringify(users);
  for (const id of ['create-user-form', 'edit-user-form']) {
    const form = element(id);
    for (const name of ['role', 'department_code', 'first_name', 'last_name', 'email', 'password']) form[name] = new Element();
    form.reset = () => { for (const name of ['role', 'department_code', 'first_name', 'last_name', 'email', 'password']) form[name].value = ''; };
  }
  document = new Element(); document.visibilityState = 'visible'; document.body = new Element();
  document.getElementById = id => nodes.get(id) || null;
  document.createElement = () => new Element();
  document.querySelectorAll = selector => selector === '.dropdown-menu-content'
    ? [nodes.get('role-filter-menu'), nodes.get('status-filter-menu')]
    : actions.filter(e => selector === '.' + e.action);
  const snapshot = () => ({ serverNow: new Date().toISOString(), users: users.map(u => ({ id: u.id, lastSeenAt: u.last_seen_at })) });
  const box = { document, window: {}, console, Date, Map, setTimeout: () => 1,
    setInterval: (fn, delay) => { intervals.set(delay, fn); return delay; }, clearInterval: id => intervals.delete(id),
    fetch: async (url, options = {}) => {
      calls.push({ url, method: options.method || 'GET' });
      if (replies.length) { const reply = replies.shift(); if (reply instanceof Error) throw reply; return { ok: reply.ok !== false, json: async () => reply.body }; }
      if (url !== '/admin/api/users/presence' || options.method !== 'GET') throw new Error('Unscripted fixture request');
      return { ok: true, json: async () => snapshot() };
    } };
  vm.runInNewContext(adminUsers, box, { filename: 'admin-users.js', timeout: 2000 });
  await document.fire('DOMContentLoaded');
  const settle = () => new Promise(resolve => setImmediate(resolve));
  await settle();
  return { nodes, document, calls, replies, settle,
    ids: () => [...nodes.get('user-table-body').innerHTML.matchAll(/<tr data-user-id="(\d+)">/g)].map(m => Number(m[1])),
    select: async (kind, value) => { await nodes.get(kind + '-filter-menu').items.find(e => e.dataset.value === value).fire('click'); },
    search: async value => { nodes.get('user-search-input').value = value; await nodes.get('user-search-input').fire('input'); },
    action: (kind, id) => actions.find(e => e.action === 'btn-' + kind + '-user' && Number(e.dataset.userId) === id),
    poll: async () => { intervals.get(30000)(); await settle(); } };
}

async function runUsersChecks() {
  console.log('\n[admin users] executed client filtering and rerender regression');
  const roles = ['student-cspc', 'instructor', 'admin', 'department-admin', 'guest'];
  const now = Date.now();
  const users = roles.flatMap((role, index) => [0, 1].map(n => ({ id: index * 2 + n + 1, role,
    department_code: role === 'department-admin' ? 'ccs' : null, first_name: n ? 'Offline' : 'Online',
    last_name: role, email: `${role}-${n}@example.invalid`, created_at: new Date(now).toISOString(),
    last_seen_at: n ? null : new Date(now - 1000).toISOString() })));
  const fixture = await usersFixture(users), { nodes } = fixture;
  const idsEqual = expected => JSON.stringify(fixture.ids()) === JSON.stringify(expected);
  check('initial All Roles includes the complete mixed collection', idsEqual(users.map(u => u.id)));
  for (const role of roles) {
    await fixture.select('role', role);
    check(`${role} selection renders only exact matching users`, idsEqual(users.filter(u => u.role === role).map(u => u.id)));
    check(`${role} selection updates count, checked state and trigger focus`,
      nodes.get('user-count-label').textContent === 'All Users (2)' &&
      nodes.get('role-filter-menu').items.filter(e => e.getAttribute('aria-checked') === 'true').length === 1 &&
      fixture.document.activeElement === nodes.get('role-filter-btn') && nodes.get('role-filter-btn').getAttribute('aria-expanded') === 'false');
  }
  await fixture.select('role', 'department-admin');
  check('Department Admin has one badge and no raw department line',
    /<td><span[^>]*>Department Admin<\/span><\/td>/.test(nodes.get('user-table-body').innerHTML) &&
    !/<div[^>]*>ccs<\/div>/.test(nodes.get('user-table-body').innerHTML));
  await fixture.select('status', 'online'); await fixture.search('DEPARTMENT-ADMIN-0@');
  check('role, presence and case-insensitive email search intersect', idsEqual([7]) && nodes.get('user-count-label').textContent === 'All Users (1)');
  await fixture.poll();
  check('successful presence refresh preserves selected role, status and search', idsEqual([7]));
  fixture.replies.push(new Error('synthetic presence failure')); await fixture.poll();
  check('failed presence refresh retains the filtered rows', idsEqual([7]));
  await fixture.search('no match');
  check('filtered empty state has zero count and existing message', idsEqual([]) && nodes.get('user-count-label').textContent === 'All Users (0)' && /No users found/.test(nodes.get('user-table-body').innerHTML));
  await fixture.search('Offline'); await fixture.select('status', 'offline');
  check('name search combines with Offline without broadening the role', idsEqual([8]));
  await fixture.search(''); await fixture.select('status', 'all'); await fixture.select('role', 'all');
  check('All Roles restores the full collection', idsEqual(users.map(u => u.id)));
  await fixture.select('role', 'department-admin'); await fixture.action('edit', 7).fire('click');
  const edit = nodes.get('edit-user-form');
  check('editing retains the complete saved role and department', edit.role.value === 'department-admin' && edit.department_code.value === 'ccs');
  fixture.replies.push({ body: { success: true, user: { ...users[6], first_name: 'Changed' } } });
  await edit.fire('submit');
  check('edit response rerenders within the current role filter', idsEqual([7, 8]));
  const create = nodes.get('create-user-form');
  for (const [key, value] of Object.entries({ first_name: 'Added', last_name: 'Admin', email: 'added@example.invalid', password: 'fixture-only', role: 'department-admin', department_code: 'ccs' })) create[key].value = value;
  fixture.replies.push({ body: { success: true, user: { ...users[6], id: 11 } } });
  await create.fire('submit');
  check('add response includes the matching new user without resetting the role', idsEqual([11, 7, 8]));
  await fixture.action('delete', 11).fire('click'); fixture.replies.push({ body: { success: true } });
  await nodes.get('confirm-delete-btn').fire('click');
  check('delete response preserves the role filter and correct count', idsEqual([7, 8]) && nodes.get('user-count-label').textContent === 'All Users (2)');
  await fixture.action('edit', 7).fire('click'); edit.role.value = 'guest';
  fixture.replies.push({ body: { success: true, user: { ...users[6], role: 'guest', department_code: null } } });
  await edit.fire('submit');
  check('an edited user leaving the selected role disappears from that view', idsEqual([8]));
  const empty = await usersFixture([]); await empty.select('role', 'department-admin');
  check('an empty collection stays empty for a specific role', empty.ids().length === 0 && empty.nodes.get('user-count-label').textContent === 'All Users (0)');
  const missing = await usersFixture(users.filter(u => u.role !== 'department-admin')); await missing.select('role', 'department-admin');
  check('a role with no matching users does not expose other roles', missing.ids().length === 0 && /No users found/.test(missing.nodes.get('user-table-body').innerHTML));
}

runUsersChecks().catch(error => check('executed client fixture completes without errors: ' + error.message, false)).finally(() => {
  console.log(`\n${failures.length ? 'ADMIN CATEGORY DROPDOWN PROBE FAILED' : 'ADMIN CATEGORY DROPDOWN PROBE PASSED'}`);
  if (failures.length) process.exitCode = 1;
});
