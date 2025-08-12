document.addEventListener('DOMContentLoaded', () => {
  const cardsEl = document.getElementById('cards');
  const filterType = document.getElementById('filterType');
  const filterCountry = document.getElementById('filterCountry');

  // fill country filter
  const countries = Array.from(new Set(DESTINATIONS.map(d=>d.country))).sort();
  countries.forEach(c => {
    const opt = document.createElement('option'); opt.value = c; opt.textContent = c;
    filterCountry.appendChild(opt);
  });

  function renderList(type='all', country='all'){
    cardsEl.innerHTML = '';
    let list = DESTINATIONS.filter(d => (type === 'all' || (type === 'country' ? d.type === 'country' : d.type === type)));
    if(country !== 'all') list = list.filter(d => d.country === country);

    if(list.length === 0){
      cardsEl.innerHTML = '<p>No recommendations found for your filters.</p>'; return;
    }

    list.forEach(dest => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <h3>${escapeHtml(dest.title)}</h3>
        <p><em>${escapeHtml(dest.country)}</em></p>
        <div class="images">
          ${dest.images.map(src => `<img src="${src}" alt="${escapeHtml(dest.title)} image">`).join('')}
        </div>
        <p>${escapeHtml(dest.description)}</p>
      `;
      cardsEl.appendChild(card);
    });
  }

  // basic escaping helper
  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  // initial render
  renderList();

  filterType.addEventListener('change', () => renderList(filterType.value, filterCountry.value));
  filterCountry.addEventListener('change', () => renderList(filterType.value, filterCountry.value));

  // nav toggle (mobile)
  document.querySelectorAll('.nav-toggle').forEach(btn => {
    btn.addEventListener('click', () => document.querySelector('.nav').classList.toggle('open'));
  });

  // mark active page link
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('.nav a').forEach(a => {
    if(a.getAttribute('href') === path || (a.getAttribute('href') === 'index.html' && path === '')) {
      a.classList.add('active');
    }
  });

  // footer year
  const y = new Date().getFullYear();
  document.getElementById('year') && (document.getElementById('year').textContent = y);
});