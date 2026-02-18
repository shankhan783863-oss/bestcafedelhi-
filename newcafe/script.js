// ---------- Data: cafes (each has an id) ----------
const cafes = [
  {
    id: 1,
    name: "Blue Tokai Coffee Roasters",
    rating: 4.7,
    short: "Freshly roasted beans & cozy atmosphere.",
    desc: "Blue Tokai is a specialty coffee roaster serving single-origin espresso and filter brews. Popular for its artisanal beans, barista workshops and relaxed indoor seating.",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200",
    address: "Multiple locations across Delhi (e.g. Saket, Hauz Khas)",
    hours: "8:00 AM – 10:00 PM",
    map: "https://maps.google.com/?q=Blue+Tokai+Coffee+Delhi"
  },
  {
    id: 2,
    name: "Diggin Cafe",
    rating: 4.6,
    short: "Italian café with a romantic garden ambience.",
    desc: "Diggin is known for its lush garden seating, Italian-influenced menu and cozy, photo-friendly interiors — an ideal brunch spot.",
    img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200",
    address: "Shivaji Place / Hauz Khas (check exact branch)",
    hours: "9:00 AM – 11:00 PM",
    map: "https://maps.google.com/?q=Diggin+Cafe+Delhi"
  },
  {
    id: 3,
    name: "Rose Cafe",
    rating: 4.5,
    short: "Aesthetic pink café — brunch & desserts.",
    desc: "Rose Cafe offers whimsical interiors, artisan desserts and light brunch options. It's a great place for relaxed weekend brunches and dessert photography.",
    img: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200",
    address: "Khan Market / Saket (verify branch)",
    hours: "8:30 AM – 10:30 PM",
    map: "https://maps.google.com/?q=Rose+Cafe+Delhi"
  },
  {
    id: 4,
    name: "Perch Wine & Coffee Bar",
    rating: 4.6,
    short: "Coffee, wine and a calm, work-friendly atmosphere.",
    desc: "Perch mixes a café and wine bar concept — perfect for coffee during the day and wine in the evenings. Comfortable seating and fast Wi-Fi.",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200",
    address: "Khan Market / Greater Kailash areas",
    hours: "9:00 AM – 11:00 PM",
    map: "https://maps.google.com/?q=Perch+Wine+and+Coffee+Delhi"
  },
  {
    id: 5,
    name: "United Coffee House",
    rating: 4.4,
    short: "Iconic 1942 cafe serving heritage dishes.",
    desc: "An old-world, iconic coffee house serving classic Indian and Continental dishes in a heritage setting — a slice of Delhi history.",
    img: "https://images.unsplash.com/photo-1521017432541-72d8fef47330?w=1200",
    address: "Connaught Place (CP), New Delhi",
    hours: "8:00 AM – 11:00 PM",
    map: "https://maps.google.com/?q=United+Coffee+House+Delhi"
  },
  {
    id: 6,
    name: "Triveni Terrace Cafe",
    rating: 4.5,
    short: "Hidden gem with cultural vibe & outdoor seating.",
    desc: "Tucked away rooftop cafe with artsy vibes and open-air seating. Often visited after cultural performances nearby.",
    img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1200",
    address: "Near Triveni Kala Sangam / Mandi House area",
    hours: "10:00 AM – 10:30 PM",
    map: "https://maps.google.com/?q=Triveni+Terrace+Cafe+Delhi"
  },
  {
    id: 7,
    name: "Cafe Dori",
    rating: 4.5,
    short: "Modern European café. Pet friendly.",
    desc: "Cafe Dori mixes modern European menu choices with a warm, contemporary interior. Good for coffee dates and light meals.",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    address: "Defence Colony / Khan Market areas (check branch)",
    hours: "8:30 AM – 11:00 PM",
    map: "https://maps.google.com/?q=Cafe+Dori+Delhi"
  },
  {
    id: 8,
    name: "Fig & Maple",
    rating: 4.6,
    short: "Rooftop dining and creative dishes.",
    desc: "A rooftop-focused cafe known for creative plating and pleasant sunset views. Great for small gatherings and date nights.",
    img: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=1200",
    address: "Shalimar Bagh / North Delhi branch info varies",
    hours: "12:00 PM – 11:00 PM",
    map: "https://maps.google.com/?q=Fig+and+Maple+Delhi"
  },
  {
    id: 9,
    name: "Indian Coffee House",
    rating: 4.3,
    short: "Historic cafe serving filter coffee & snacks.",
    desc: "A classic, no-frills coffee house known for strong filter coffee and pocket-friendly Indian snacks — beloved by many generations.",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
    address: "Connaught Place (historic branch) & other locations",
    hours: "7:00 AM – 10:00 PM",
    map: "https://maps.google.com/?q=Indian+Coffee+House+Delhi"
  },
  {
    id: 10,
    name: "SodaBottleOpenerWala",
    rating: 4.4,
    short: "Parsi-themed cafe with quirky interiors.",
    desc: "Irani cafe concept with vintage Parsi/Irani flavors, quirky décor and signature Irani chai. Always lively and colorful.",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200",
    address: "Multiple locations — check local branch",
    hours: "10:00 AM – 11:00 PM",
    map: "https://maps.google.com/?q=SodaBottleOpenerWala+Delhi"
  }
];

// ---------- Persistent saved cafes (localStorage) ----------
const SAVED_KEY = 'savedCafes';
function getSaved(){
  try { return JSON.parse(localStorage.getItem(SAVED_KEY)) || []; }
  catch(e){ return []; }
}
function setSaved(arr){ localStorage.setItem(SAVED_KEY, JSON.stringify(arr)); }

// ---------- Elements ----------
const cafeListEl = document.getElementById('cafe-list');
const menuToggle = document.getElementById('menu-toggle');
const menuPanel = document.getElementById('menu-panel');
const menuClose = document.getElementById('menu-close');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const ratingChips = document.querySelectorAll('.rating-chip');

// modal elements
const modal = document.getElementById('cafe-modal');
const closeModalBtn = document.getElementById('close-modal');
const closeBtn = document.getElementById('close-btn');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalRating = document.getElementById('modal-rating');
const modalShort = document.getElementById('modal-short');
const modalDesc = document.getElementById('modal-desc');
const modalAddress = document.getElementById('modal-address');
const modalHours = document.getElementById('modal-hours');
const modalMap = document.getElementById('modal-map');
const modalSaveBtn = document.getElementById('modal-save');
const modalShareBtn = document.getElementById('modal-share');

// ---------- Rendering ----------
let currentFiltered = [...cafes];
let savedList = getSaved();

function renderCafes(list){
  cafeListEl.innerHTML = '';
  list.forEach(cafe => {
    const card = document.createElement('article');
    card.className = 'cafe-card';
    card.id = `cafe-${cafe.id}`;
    card.innerHTML = `
      <img src="${cafe.img}" alt="${escapeHtml(cafe.name)} image">
      <div class="card-body">
        <h3>${escapeHtml(cafe.name)}</h3>
        <p class="muted">⭐ ${cafe.rating.toFixed(1)} • ${escapeHtml(cafe.short)}</p>
      </div>
      <div class="rating-badge">${cafe.rating.toFixed(1)}</div>
      <div class="card-actions">
        <div class="card-left">
          <button class="btn btn-primary view-btn" data-id="${cafe.id}">View Details</button>
          <a class="btn btn-secondary" href="${cafe.map}" target="_blank" rel="noopener">Get Directions</a>
        </div>
        <div>
          <button class="icon-btn save-btn" data-id="${cafe.id}" title="Save cafe">${getHeartIcon(cafe.id)}</button>
        </div>
      </div>
    `;
    cafeListEl.appendChild(card);
  });
}

// helper to generate heart svg / icon markup based on saved state
function getHeartIcon(id){
  const saved = getSaved();
  const active = saved.includes(id);
  return active ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>';
}

// initial render
renderCafes(currentFiltered);

// ---------- Menu panel toggles ----------
function openMenu(){
  menuPanel.setAttribute('aria-hidden','false');
  menuToggle.setAttribute('aria-expanded','true');
}
function closeMenu(){
  menuPanel.setAttribute('aria-hidden','true');
  menuToggle.setAttribute('aria-expanded','false');
}
menuToggle.addEventListener('click', () => {
  const hidden = menuPanel.getAttribute('aria-hidden') === 'true';
  if(hidden) openMenu(); else closeMenu();
});
menuClose.addEventListener('click', closeMenu);

// close panel when clicking outside (on small screens)
document.addEventListener('click', (e) => {
  if (window.innerWidth <= 700) {
    if(!menuPanel.contains(e.target) && !menuToggle.contains(e.target) && menuPanel.getAttribute('aria-hidden') === 'false'){
      closeMenu();
    }
  }
});

// ---------- Filtering / Sorting ----------
function applyFilters(){
  const q = (searchInput.value || '').trim().toLowerCase();
  const sort = sortSelect.value;
  const activeChip = document.querySelector('.rating-chip.active');
  const minRating = activeChip ? parseFloat(activeChip.dataset.min) : 0;

  let filtered = cafes.filter(c => {
    const hay = `${c.name} ${c.short} ${c.desc}`.toLowerCase();
    const matchesQuery = q === '' || hay.includes(q);
    const matchesRating = !minRating || c.rating >= minRating;
    return matchesQuery && matchesRating;
  });

  // sort
  if(sort === 'rating-desc') filtered.sort((a,b)=> b.rating - a.rating);
  else if(sort === 'rating-asc') filtered.sort((a,b)=> a.rating - b.rating);
  else if(sort === 'name-asc') filtered.sort((a,b)=> a.name.localeCompare(b.name));
  else if(sort === 'name-desc') filtered.sort((a,b)=> b.name.localeCompare(a.name));
  // default: stable order

  currentFiltered = filtered;
  renderCafes(currentFiltered);
}

// hooks
searchInput.addEventListener('input', applyFilters);
sortSelect.addEventListener('change', applyFilters);
ratingChips.forEach(chip => {
  chip.addEventListener('click', () => {
    ratingChips.forEach(c=>c.classList.remove('active'));
    chip.classList.add('active');
    applyFilters();
  });
});

// ---------- Delegated listeners: view, save buttons ----------
cafeListEl.addEventListener('click', (e) => {
  // View details (open modal)
  const view = e.target.closest('.view-btn');
  if(view){
    const id = Number(view.dataset.id);
    openModalById(id);
    return;
  }

  // Save button on card
  const saveBtn = e.target.closest('.save-btn');
  if(saveBtn){
    const id = Number(saveBtn.dataset.id);
    toggleSave(id);
    // refresh icons
    saveBtn.innerHTML = getHeartIcon(id);
    // update modal save icon if modal showing same id
    const modalId = Number(modal.getAttribute('data-id'));
    if(modalId === id) updateModalSaveIcon();
  }
});

// ---------- Modal Logic ----------
function openModalById(id){
  const cafe = cafes.find(c => c.id === id);
  if (!cafe) return;
  modal.setAttribute('data-id', String(id));
  modalImg.src = cafe.img;
  modalImg.alt = `${cafe.name} image`;
  modalTitle.textContent = cafe.name;
  modalRating.textContent = `⭐ ${cafe.rating.toFixed(1)}`;
  modalShort.textContent = cafe.short;
  modalDesc.textContent = cafe.desc;
  modalAddress.textContent = cafe.address ? `Address: ${cafe.address}` : '';
  modalHours.textContent = cafe.hours ? `Hours: ${cafe.hours}` : '';
  modalMap.href = cafe.map;
  updateModalSaveIcon();
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden'; // prevent background scroll
}
function closeModal(){
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
closeModalBtn.addEventListener('click', closeModal);
closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });
window.addEventListener('keydown', (e) => { if(e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal(); });

// ---------- Save / Unsaved ----------
function toggleSave(id){
  savedList = getSaved();
  const idx = savedList.indexOf(id);
  if(idx === -1) savedList.push(id);
  else savedList.splice(idx,1);
  setSaved(savedList);
  // update all save buttons icons on page
  document.querySelectorAll('.save-btn').forEach(btn => {
    const bid = Number(btn.dataset.id);
    btn.innerHTML = getHeartIcon(bid);
    if(savedList.includes(bid)) btn.classList.add('saved'); else btn.classList.remove('saved');
  });
}
function updateModalSaveIcon(){
  const id = Number(modal.getAttribute('data-id'));
  const saved = getSaved();
  modalSaveBtn.innerHTML = getHeartIcon(id);
  modalSaveBtn.classList.toggle('saved', saved.includes(id));
  modalSaveBtn.setAttribute('aria-pressed', saved.includes(id) ? 'true' : 'false');
}

// modal save button behavior
modalSaveBtn.addEventListener('click', () => {
  const id = Number(modal.getAttribute('data-id'));
  toggleSave(id);
  updateModalSaveIcon();
});

// ---------- Share ----------
modalShareBtn.addEventListener('click', async () => {
  const id = Number(modal.getAttribute('data-id'));
  const cafe = cafes.find(c=>c.id===id);
  if(!cafe) return;
  const shareData = {
    title: cafe.name,
    text: `${cafe.name} — ${cafe.short}\nFind it on Maps`,
    url: cafe.map
  };
  if(navigator.share){
    try { await navigator.share(shareData); }
    catch(err){ copyToClipboard(`${shareData.title}\n${shareData.text}\n${shareData.url}`); alert('Link copied to clipboard'); }
  } else {
    copyToClipboard(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
    alert('Link copied to clipboard');
  }
});

function copyToClipboard(text){
  if(navigator.clipboard && window.isSecureContext){
    return navigator.clipboard.writeText(text);
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); }
    finally { ta.remove(); }
  }
}

// ---------- Utilities ----------
function escapeHtml(str){
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;')
    .replace(/'/g,'&#39;');
}

// initialize saved button visuals on load
(function initSavedUI(){
  const saved = getSaved();
  document.querySelectorAll('.save-btn').forEach(btn => {
    const id = Number(btn.dataset.id);
    if(saved.includes(id)) btn.classList.add('saved');
  });
})();

// ensure initial filter UI state
applyFilters();
