// ========== DATA ==========
const COLORS = {
  'Texnika': '#0d2b0d',
  'Dasturlash': '#0a1f2e',
  'Matematika': '#1a1a2e',
  'Fizika': '#1f1a0d',
  'Ingliz tili': '#0d1f1a',
  'Iqtisodiyot': '#1a0d1a',
  'Tarix': '#2e1a0a',
  'Badiiy': '#1a0d0d',
};

let books = [
  { id:1, title:"Algoritm va ma'lumotlar tuzilmasi", author:"Niklaus Wirth", year:2019, category:"Dasturlash", emoji:"💻", rating:5, pages:450, status:"mavjud", desc:"Algoritmlar va ma'lumotlar tuzilmalari bo'yicha fundamental qo'llanma. Dasturlashni o'rganuvchilar uchun eng muhim kitoblardan biri.", badge:"mashhur" },
  { id:2, title:"Python dasturlash tili", author:"Guido van Rossum", year:2022, category:"Dasturlash", emoji:"🐍", rating:5, pages:380, status:"mavjud", desc:"Python dasturlash tiliga to'liq kirish. Amaliy misollar va loyihalar bilan.", badge:"yangi" },
  { id:3, title:"Yuqori matematika", author:"G.N. Berman", year:2018, category:"Matematika", emoji:"🔢", rating:4, pages:520, status:"mavjud", desc:"Oliy matematika kursining to'liq bayoni. Integral va differensial hisoblar.", badge:"" },
  { id:4, title:"Umumiy fizika kursi", author:"I.V. Savyel'ev", year:2020, category:"Fizika", emoji:"⚛️", rating:5, pages:640, status:"band", desc:"Mexanika, termodinamika, elektrodinamika va optika bo'limlarini o'z ichiga olgan fundamental fizika qo'llanmasi.", badge:"mashhur" },
  { id:5, title:"Elektrotexnika asoslari", author:"Bessonov L.A.", year:2021, category:"Texnika", emoji:"⚡", rating:4, pages:490, status:"mavjud", desc:"Elektr zanjirlari nazariyasi va amaliy elektrotexnikaning asoslarini o'rgatuvchi qo'llanma.", badge:"" },
  { id:6, title:"English Grammar in Use", author:"Raymond Murphy", year:2023, category:"Ingliz tili", emoji:"🌐", rating:5, pages:300, status:"mavjud", desc:"Ingliz tilining grammatikasi bo'yicha eng mashhur va samarali qo'llanma.", badge:"yangi" },
  { id:7, title:"Mikroiqtisodiyot", author:"Hal Varian", year:2019, category:"Iqtisodiyot", emoji:"📈", rating:4, pages:420, status:"mavjud", desc:"Zamonaviy mikroiqtisodiyot nazariyasi va amaliyoti. Talabalar va iqtisodchilar uchun.", badge:"tavsiya" },
  { id:8, title:"O'zbekiston tarixi", author:"Sh. Karimov", year:2020, category:"Tarix", emoji:"📜", rating:5, pages:350, status:"mavjud", desc:"O'zbekiston xalqining boy tarixi, madaniyati va sivilizatsiyasini qamrab olgan fundamental asar.", badge:"" },
  { id:9, title:"Robototexnika va avtomatika", author:"V.L. Vasilenko", year:2022, category:"Texnika", emoji:"🤖", rating:4, pages:380, status:"mavjud", desc:"Zamonaviy robototexnika tizimlari va ularni dasturlash asoslari.", badge:"yangi" },
  { id:10, title:"Web dasturlash asoslari", author:"Jon Dukket", year:2023, category:"Dasturlash", emoji:"🖥️", rating:5, pages:490, status:"mavjud", desc:"HTML, CSS va JavaScript orqali zamonaviy veb-saytlar yaratish. Yangi boshlovchilar uchun ideal.", badge:"yangi" },
  { id:11, title:"Chiziqli algebra", author:"D.V. Faddeev", year:2017, category:"Matematika", emoji:"📐", rating:4, pages:290, status:"tugagan", desc:"Matritsalar, vektorlar va chiziqli tenlamalar sistemasini o'z ichiga olgan klassik qo'llanma.", badge:"" },
  { id:12, title:"O'tkan kunlar", author:"Abdulla Qodiriy", year:1925, category:"Badiiy", emoji:"📕", rating:5, pages:280, status:"mavjud", desc:"O'zbek adabiyotining beqiyos durdonasi. Milliy romanistikamizning asosi.", badge:"mashhur" },
];

let favorites = [];
let readingList = [
  { bookId: 1, progress: 65 },
  { bookId: 6, progress: 30 },
  { bookId: 10, progress: 80 },
];
let selectedEmoji = '📚';
let currentFilter = 'Barchasi';

const categories = [
  { name:'Texnika', icon:'⚙️', color:'#0d2b0d' },
  { name:'Dasturlash', icon:'💻', color:'#0a1f2e' },
  { name:'Matematika', icon:'🔢', color:'#1a1a2e' },
  { name:'Fizika', icon:'⚛️', color:'#1f1a0d' },
  { name:'Ingliz tili', icon:'🌐', color:'#0d1f1a' },
  { name:'Iqtisodiyot', icon:'📈', color:'#1a0d1a' },
  { name:'Tarix', icon:'📜', color:'#2e1a0a' },
  { name:'Badiiy', icon:'📝', color:'#1a0d0d' },
];

const activities = [
  { icon:'📚', text:'<strong>Python dasturlash tili</strong> kitob qo\'shildi', time:'5 daqiqa oldin' },
  { icon:'⭐', text:'<strong>O\'tkan kunlar</strong> sevimlilarga qo\'shildi', time:'1 soat oldin' },
  { icon:'📖', text:'<strong>Umumiy fizika kursi</strong> o\'qilmoqda', time:'2 soat oldin' },
  { icon:'🔍', text:'<strong>"Dasturlash"</strong> bo\'yicha qidiruv', time:'3 soat oldin' },
  { icon:'📋', text:'<strong>Elektrotexnika asoslari</strong> ro\'yxatga olindi', time:'Bugun ertalab' },
];

// ========== RENDER FUNCTIONS ==========

function renderStars(n) {
  return '⭐'.repeat(n) + '☆'.repeat(5-n);
}

function bookCardHTML(book) {
  const isFav = favorites.includes(book.id);
  const badgeHTML = book.badge ? `<div class="book-badge ${book.badge}">${{yangi:'YANGI',mashhur:'MASHHUR',tavsiya:'TAVSIYA'}[book.badge]||book.badge}</div>` : '';
  return `
    <div class="book-card" onclick="showBookDetail(${book.id})">
      <div class="book-cover" style="background:${COLORS[book.category]||'var(--card)'}">
        ${badgeHTML}
        <span style="position:relative;z-index:1;font-size:52px">${book.emoji}</span>
        <div class="book-cover-overlay">
          <button class="cover-btn" onclick="event.stopPropagation();toggleFav(${book.id})" title="${isFav?'Sevimlilardan olib tashlash':'Sevimlilarga qo\'shish'}">${isFav?'💛':'🤍'}</button>
          <button class="cover-btn" onclick="event.stopPropagation();addToReading(${book.id})" title="O'qish ro'yxatiga qo'shish">📖</button>
        </div>
      </div>
      <div class="book-info">
        <div class="book-title">${book.title}</div>
        <div class="book-author">${book.author} · ${book.year}</div>
        <div class="book-meta">
          <span class="book-cat">${book.category}</span>
          <span class="book-stars">${renderStars(book.rating)}</span>
        </div>
      </div>
    </div>
  `;
}

function renderDashboard() {
  // Recent 4 books
  const recent = [...books].slice(-4).reverse();
  document.getElementById('dashRecentBooks').innerHTML = recent.map(bookCardHTML).join('');

  // Activity
  document.getElementById('activityList').innerHTML = activities.map(a => `
    <div class="activity-item">
      <div class="activity-icon">${a.icon}</div>
      <div class="activity-text">${a.text}</div>
      <div class="activity-time">${a.time}</div>
    </div>
  `).join('');

  updateCounters();
}

function renderCatalog(filter = 'Barchasi') {
  const filtered = filter === 'Barchasi' ? books : books.filter(b => b.category === filter);
  const grid = document.getElementById('catalogGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <div class="empty-icon">📭</div>
      <div class="empty-title">Kitoblar topilmadi</div>
      <div class="empty-desc">Bu kategoriyada hali kitoblar mavjud emas</div>
    </div>`;
    return;
  }
  grid.innerHTML = filtered.map(bookCardHTML).join('');
}

function renderCategories() {
  document.getElementById('categoriesGrid').innerHTML = categories.map(cat => {
    const count = books.filter(b => b.category === cat.name).length;
    return `
      <div class="cat-card" style="background:${cat.color}" onclick="goToCategory('${cat.name}')">
        <div class="cat-icon">${cat.icon}</div>
        <div class="cat-name">${cat.name}</div>
        <div class="cat-count">${count} ta kitob</div>
      </div>
    `;
  }).join('');
}

function renderReadingList() {
  const grid = document.getElementById('readingGrid');
  if (readingList.length === 0) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-icon">📖</div><div class="empty-title">O'qish ro'yxati bo'sh</div><div class="empty-desc">Kitob kartidan 📖 tugmasini bosing</div></div>`;
    return;
  }
  grid.innerHTML = readingList.map(item => {
    const b = books.find(x => x.id === item.bookId);
    if (!b) return '';
    return `
      <div class="reading-card">
        <div class="reading-emoji" style="background:${COLORS[b.category]||'var(--card)'}; border-radius:8px; width:64px;height:64px;display:flex;align-items:center;justify-content:center;font-size:36px;flex-shrink:0">${b.emoji}</div>
        <div class="reading-info">
          <div class="reading-title">${b.title}</div>
          <div class="reading-author">${b.author}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${item.progress}%"></div></div>
          <div class="progress-label">${item.progress}% o'qildi · ${Math.round(b.pages * item.progress / 100)} / ${b.pages} sahifa</div>
        </div>
      </div>
    `;
  }).join('');
}

function renderFavorites() {
  const grid = document.getElementById('favGrid');
  const favBooks = books.filter(b => favorites.includes(b.id));
  if (favBooks.length === 0) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-icon">⭐</div><div class="empty-title">Sevimlilar bo'sh</div><div class="empty-desc">Kitob kartidan 🤍 tugmasini bosing</div></div>`;
    return;
  }
  grid.innerHTML = favBooks.map(bookCardHTML).join('');
}

function renderAdmin() {
  document.getElementById('adminTableBody').innerHTML = books.map((b, i) => `
    <tr>
      <td style="color:var(--text-dim)">${i+1}</td>
      <td><strong>${b.emoji} ${b.title}</strong></td>
      <td style="color:var(--text-muted)">${b.author}</td>
      <td><span class="book-cat">${b.category}</span></td>
      <td style="color:var(--text-muted)">${b.year}</td>
      <td><span class="status-badge status-${b.status}">${{mavjud:'✅ Mavjud',band:'⏳ Band',tugagan:'❌ Tugagan'}[b.status]||b.status}</span></td>
      <td>
        <button class="btn btn-ghost" style="font-size:12px;padding:6px 10px" onclick="showBookDetail(${b.id})">Ko'rish</button>
        <button class="btn btn-ghost" style="font-size:12px;padding:6px 10px;color:#ff5050;border-color:rgba(255,80,80,0.3)" onclick="deleteBook(${b.id})">O'chirish</button>
      </td>
    </tr>
  `).join('');
}

function renderStats() {
  const total = books.length;
  document.getElementById('statsTotalBooks').textContent = total;
  document.getElementById('statsMavjud').textContent = books.filter(b=>b.status==='mavjud').length;
  const avgRating = total ? (books.reduce((s,b)=>s+b.rating,0)/total).toFixed(1) : '0.0';
  document.getElementById('statsAvgRating').textContent = avgRating;

  const catCounts = {};
  books.forEach(b => catCounts[b.category] = (catCounts[b.category]||0)+1);
  document.getElementById('catStatsBody').innerHTML = Object.entries(catCounts).sort((a,b)=>b[1]-a[1]).map(([cat,cnt])=>{
    const pct = Math.round(cnt/total*100);
    return `<tr>
      <td>${categories.find(c=>c.name===cat)?.icon||'📂'} ${cat}</td>
      <td><strong style="color:var(--green)">${cnt}</strong></td>
      <td style="color:var(--text-muted)">${pct}%</td>
      <td style="width:200px"><div style="height:8px;background:var(--black3);border-radius:4px;overflow:hidden"><div style="height:100%;width:${pct}%;background:var(--green);border-radius:4px"></div></div></td>
    </tr>`;
  }).join('');
}

function updateCounters() {
  document.getElementById('statTotal').textContent = books.length;
  document.getElementById('statFav').textContent = favorites.length;
  document.getElementById('sidebarTotal').textContent = books.length;
  document.getElementById('catalogBadge').textContent = books.length;
  document.getElementById('statsTotalBooks') && (document.getElementById('statsTotalBooks').textContent = books.length);
}

// ========== NAVIGATION ==========
function showPage(id, navEl) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id)?.classList.add('active');

  if (navEl) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    navEl.classList.add('active');
  }

  if (id === 'dashboard') renderDashboard();
  else if (id === 'catalog') renderCatalog(currentFilter);
  else if (id === 'categories') renderCategories();
  else if (id === 'reading') renderReadingList();
  else if (id === 'favorites') renderFavorites();
  else if (id === 'admin') renderAdmin();
  else if (id === 'stats') renderStats();

  closeSidebar();
}

function goToCategory(cat) {
  currentFilter = cat;
  showPage('catalog', null);
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.includes(cat));
  });
}

// ========== FILTERS ==========
function filterBooks(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCatalog(cat);
}

// ========== SIDEBAR TOGGLE ==========
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('open');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
}

// ========== MODALS ==========
function openAddModal() {
  document.getElementById('addModal').classList.add('open');
  // reset
  ['fTitle','fAuthor','fYear','fPages','fDesc'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('fCategory').value = '';
  document.getElementById('fStatus').value = 'mavjud';
  document.getElementById('fRating').value = '3';
  selectedEmoji = '📚';
  document.querySelectorAll('.emoji-opt').forEach(e => e.classList.remove('selected'));
  document.querySelector('.emoji-opt').classList.add('selected');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('open');
  });
});

// ========== EMOJI PICKER ==========
function selectEmoji(el) {
  document.querySelectorAll('.emoji-opt').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  selectedEmoji = el.textContent;
}

// ========== ADD BOOK ==========
function addBook() {
  const title = document.getElementById('fTitle').value.trim();
  const author = document.getElementById('fAuthor').value.trim();
  const category = document.getElementById('fCategory').value;

  if (!title || !author || !category) {
    showToast('⚠️ Iltimos, barcha majburiy maydonlarni to\'ldiring!', 'warn');
    return;
  }

  const newBook = {
    id: Date.now(),
    title,
    author,
    year: parseInt(document.getElementById('fYear').value) || new Date().getFullYear(),
    category,
    emoji: selectedEmoji,
    rating: parseInt(document.getElementById('fRating').value),
    pages: parseInt(document.getElementById('fPages').value) || 0,
    status: document.getElementById('fStatus').value,
    desc: document.getElementById('fDesc').value.trim() || 'Tavsif mavjud emas.',
    badge: 'yangi',
  };

  books.unshift(newBook);
  activities.unshift({ icon:'📚', text:`<strong>${title}</strong> kutubxonaga qo'shildi`, time:'Hozir' });

  closeModal('addModal');
  updateCounters();

  // Refresh active page
  const activePage = document.querySelector('.page.active')?.id.replace('page-','');
  if (activePage) showPage(activePage, null);

  showToast(`✅ "${title}" kitob muvaffaqiyatli qo'shildi!`);
}

// ========== DELETE BOOK ==========
function deleteBook(id) {
  const b = books.find(x => x.id === id);
  if (!b) return;
  if (!confirm(`"${b.title}" kitobini o'chirishni tasdiqlaysizmi?`)) return;
  books = books.filter(x => x.id !== id);
  favorites = favorites.filter(x => x !== id);
  renderAdmin();
  updateCounters();
  showToast(`🗑️ "${b.title}" o'chirildi`);
}

// ========== BOOK DETAIL ==========
function showBookDetail(id) {
  const b = books.find(x => x.id === id);
  if (!b) return;
  const isFav = favorites.includes(id);
  const isReading = readingList.some(r => r.bookId === id);

  document.getElementById('detailContent').innerHTML = `
    <div class="detail-cover" style="background:${COLORS[b.category]||'var(--card)'}">
      <span style="position:relative;z-index:1">${b.emoji}</span>
    </div>
    <div class="detail-title">${b.title}</div>
    <div class="detail-author">✍️ ${b.author} · ${b.year}</div>
    <div class="detail-tags">
      <span class="detail-tag">${b.category}</span>
      <span class="detail-tag">${renderStars(b.rating)} ${b.rating}/5</span>
      <span class="detail-tag status-badge status-${b.status}" style="font-size:11px">${{mavjud:'✅ Mavjud',band:'⏳ Band',tugagan:'❌ Tugagan'}[b.status]}</span>
    </div>
    <div class="detail-desc">${b.desc}</div>
    <div class="detail-info-grid">
      <div class="detail-info-item">
        <div class="detail-info-key">Sahifalar</div>
        <div class="detail-info-val">${b.pages || '—'} sahifa</div>
      </div>
      <div class="detail-info-item">
        <div class="detail-info-key">Kategoriya</div>
        <div class="detail-info-val">${b.category}</div>
      </div>
      <div class="detail-info-item">
        <div class="detail-info-key">Nashr yili</div>
        <div class="detail-info-val">${b.year}</div>
      </div>
      <div class="detail-info-item">
        <div class="detail-info-key">Holat</div>
        <div class="detail-info-val">${{mavjud:'Mavjud',band:'Band qilingan',tugagan:'Tugagan'}[b.status]}</div>
      </div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn btn-primary" style="flex:1" onclick="toggleFav(${id}); showBookDetail(${id})">
        ${isFav ? '💛 Sevimlilardan olib tashlash' : '🤍 Sevimlilarga qo\'shish'}
      </button>
      <button class="btn btn-outline" style="flex:1" onclick="addToReading(${id})">
        ${isReading ? '📖 O\'qilmoqda' : '📖 O\'qish ro\'yxatiga qo\'shish'}
      </button>
    </div>
  `;
  document.getElementById('detailModal').classList.add('open');
}

// ========== FAVORITES ==========
function toggleFav(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(x => x !== id);
    showToast('💔 Sevimlilardan olib tashlandi');
  } else {
    favorites.push(id);
    const b = books.find(x => x.id === id);
    showToast(`💛 "${b?.title}" sevimlilarga qo'shildi`);
    activities.unshift({ icon:'⭐', text:`<strong>${b?.title}</strong> sevimlilarga qo'shildi`, time:'Hozir' });
  }
  updateCounters();
  const activePage = document.querySelector('.page.active')?.id.replace('page-','');
  if (activePage === 'favorites') renderFavorites();
  if (activePage === 'catalog') renderCatalog(currentFilter);
  if (activePage === 'dashboard') renderDashboard();
}

// ========== READING LIST ==========
function addToReading(id) {
  if (readingList.some(r => r.bookId === id)) {
    showToast('ℹ️ Bu kitob allaqachon o\'qish ro\'yxatida');
    return;
  }
  readingList.push({ bookId: id, progress: 0 });
  const b = books.find(x => x.id === id);
  activities.unshift({ icon:'📖', text:`<strong>${b?.title}</strong> o'qish ro'yxatiga qo'shildi`, time:'Hozir' });
  showToast(`📖 "${b?.title}" o'qish ro'yxatiga qo'shildi`);
}

// ========== SEARCH ==========
let searchTimeout;
function globalSearchFn() {
  const q = document.getElementById('globalSearch').value.trim().toLowerCase();
  clearTimeout(searchTimeout);
  if (!q) { closeModal('searchModal'); return; }
  searchTimeout = setTimeout(() => {
    const results = books.filter(b =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q)
    );
    const modal = document.getElementById('searchModal');
    const container = document.getElementById('searchResults');
    if (results.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon">🔍</div><div class="empty-title">Natija topilmadi</div><div class="empty-desc">"${q}" bo'yicha hech narsa topilmadi</div></div>`;
    } else {
      container.innerHTML = `<div style="margin-bottom:14px;color:var(--text-muted);font-size:13px">${results.length} ta natija topildi</div><div class="books-grid" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">${results.map(bookCardHTML).join('')}</div>`;
    }
    modal.classList.add('open');
  }, 300);
}

// ========== TOAST ==========
function showToast(msg, type='success') {
  const el = document.createElement('div');
  el.className = 'toast';
  if (type === 'warn') el.style.borderColor = '#ffb800';
  el.innerHTML = `<span class="toast-icon">${type==='warn'?'⚠️':'✅'}</span><span>${msg}</span>`;
  document.getElementById('toastContainer').appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// ========== INIT ==========
renderDashboard();
updateCounters();