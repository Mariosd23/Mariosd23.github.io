const projects = [...document.querySelectorAll('.project[data-category]')];
const projectList = document.getElementById('project-list');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const searchInput = document.getElementById('project-search');
const filterStatus = document.getElementById('filter-status');
const noResults = document.getElementById('no-results');
const clearFiltersButton = document.getElementById('clear-filters');
const toggleAllButton = document.getElementById('toggle-all');
const copyStatus = document.getElementById('copy-status');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeFilter = 'all';

function visibleProjects() {
  return projects.filter((project) => !project.hidden);
}

function updateToggleAll() {
  const visible = visibleProjects();
  const shouldExpand = visible.some((project) => !project.open);
  toggleAllButton.textContent = shouldExpand ? 'Expand all' : 'Collapse all';
  toggleAllButton.setAttribute('aria-expanded', String(visible.length > 0 && !shouldExpand));
  toggleAllButton.disabled = visible.length === 0;
}

function applyFilters() {
  const query = searchInput.value.trim().toLocaleLowerCase('en');
  let count = 0;

  projects.forEach((project) => {
    const categoryMatches = activeFilter === 'all' || project.dataset.category === activeFilter;
    const searchMatches = !query || project.textContent.toLocaleLowerCase('en').includes(query);
    const visible = categoryMatches && searchMatches;
    project.hidden = !visible;
    if (visible) count += 1;
  });

  filterStatus.textContent = `Showing ${count} of ${projects.length} project${projects.length === 1 ? '' : 's'}`;
  noResults.hidden = count !== 0;
  projectList.hidden = count === 0;
  updateToggleAll();
}

function resetFilters() {
  activeFilter = 'all';
  searchInput.value = '';
  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === 'all'));
  });
  applyFilters();
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    applyFilters();
  });
});

searchInput.addEventListener('input', applyFilters);
clearFiltersButton.addEventListener('click', () => {
  resetFilters();
  searchInput.focus();
});

toggleAllButton.setAttribute('aria-controls', 'project-list');
toggleAllButton.addEventListener('click', () => {
  const visible = visibleProjects();
  const shouldExpand = visible.some((project) => !project.open);
  visible.forEach((project) => { project.open = shouldExpand; });
  updateToggleAll();
});

projects.forEach((project) => {
  project.addEventListener('toggle', updateToggleAll);
});

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.className = 'sr-only';
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  textarea.remove();
  if (!copied) throw new Error('Copy command was unavailable');
}

document.querySelectorAll('.copy-link').forEach((button) => {
  button.addEventListener('click', async () => {
    const projectId = button.dataset.project;
    const project = document.getElementById(projectId);
    const title = project.querySelector('.project-title').textContent;
    const url = `${window.location.origin}${window.location.pathname}#${projectId}`;
    const originalLabel = button.textContent;

    try {
      await copyText(url);
      button.textContent = 'Copied';
      button.classList.add('is-copied');
      copyStatus.textContent = `Direct link to ${title} copied.`;
    } catch {
      button.textContent = 'Copy failed';
      copyStatus.textContent = `The direct link to ${title} could not be copied.`;
    }

    window.setTimeout(() => {
      button.textContent = originalLabel;
      button.classList.remove('is-copied');
    }, 1600);
  });
});

function openLinkedProject({ instant = false } = {}) {
  let id;
  try {
    id = decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return;
  }
  if (!id) return;

  const target = document.getElementById(id);
  if (!target || !target.matches('details.project')) return;
  if (target.hidden) resetFilters();
  target.open = true;
  target.scrollIntoView({ block: 'start', behavior: instant || reduceMotion.matches ? 'auto' : 'smooth' });
}

window.addEventListener('hashchange', () => openLinkedProject());
if (window.location.hash) {
  window.requestAnimationFrame(() => openLinkedProject({ instant: true }));
}

let printOpenState = [];
window.addEventListener('beforeprint', () => {
  printOpenState = projects.map((project) => project.open);
  projects.forEach((project) => { project.open = true; });
});
window.addEventListener('afterprint', () => {
  projects.forEach((project, index) => { project.open = printOpenState[index]; });
});

document.getElementById('current-year').textContent = new Date().getFullYear();
applyFilters();
