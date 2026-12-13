const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menu?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
});
document.getElementById('today').textContent = new Date().toLocaleDateString('en-GH', {weekday:'long', day:'numeric', month:'long', year:'numeric'});
document.getElementById('year').textContent = new Date().getFullYear();

const searchPanel = document.querySelector('.search-panel');
document.querySelector('.search-open')?.addEventListener('click', () => { searchPanel.hidden = !searchPanel.hidden; document.getElementById('site-search')?.focus(); });
document.querySelector('.search-close')?.addEventListener('click', () => { searchPanel.hidden = true; });
async function runSearch() {
  const q = document.getElementById('site-search').value.trim().toLowerCase();
  const target = document.getElementById('search-results');
  if (!q) { target.innerHTML = '<p>Enter a keyword to search stories.</p>'; return; }
  try {
    const response = await fetch('/search-index.json');
    const stories = await response.json();
    const matches = stories.filter(s => [s.title,s.excerpt,s.category,s.author].join(' ').toLowerCase().includes(q));
    target.innerHTML = matches.length ? matches.map(s => `<a class="search-result" href="${s.url}"><small>${s.category} · ${s.date}</small><b>${escapeHtml(s.title)}</b><span>${escapeHtml(s.excerpt || '')}</span></a>`).join('') : '<p>No stories found. Try another keyword.</p>';
  } catch { target.textContent = 'Search is temporarily unavailable.'; }
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
document.getElementById('search-button')?.addEventListener('click', runSearch);
document.getElementById('site-search')?.addEventListener('keydown', e => { if (e.key === 'Enter') runSearch(); });
