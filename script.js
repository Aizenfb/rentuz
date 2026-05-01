/* ===========================================
   RENTU — JavaScript логика
   =========================================== */

// ===== БАЗА ДАННЫХ ТОВАРОВ (стартовые товары) =====
let items = [
  {
    id: 1,
    title: 'Зеркальная камера Canon EOS R6',
    category: 'Электроника',
    description: 'Профессиональная полнокадровая камера. Идеально для свадеб, путешествий и видеосъёмки. В комплекте: объектив 24-70mm, 2 батареи, карта памяти 64GB, сумка.',
    price: 250000,
    location: 'Ташкент, Юнусабад',
    image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800&h=600&fit=crop',
    owner: 'Алишер К.',
    rating: 4.9,
  },
  {
    id: 2,
    title: 'Электродрель Bosch Professional',
    category: 'Инструменты',
    description: 'Мощная ударная дрель для домашнего ремонта. Аккумуляторная, идёт с двумя АКБ и кейсом. Подойдёт для бетона, дерева и металла.',
    price: 80000,
    location: 'Ташкент, Чиланзар',
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&h=600&fit=crop',
    owner: 'Дильшод М.',
    rating: 4.8,
  },
  {
    id: 3,
    title: 'Горный велосипед Trek Marlin 7',
    category: 'Спорт',
    description: 'Лёгкий алюминиевый горный велосипед, размер рамы M. Идеален для города и лёгкого off-road. Гидравлические тормоза, 21 скорость.',
    price: 120000,
    location: 'Ташкент, Мирзо-Улугбек',
    image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop',
    owner: 'Сардор Р.',
    rating: 5.0,
  },
  {
    id: 4,
    title: 'Вечернее платье Zara',
    category: 'Одежда',
    description: 'Элегантное чёрное платье в пол, размер S. Надевалось 1 раз на свадьбу. Идеально для торжественных мероприятий и фотосессий.',
    price: 90000,
    location: 'Ташкент, Яккасарай',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=600&fit=crop',
    owner: 'Малика А.',
    rating: 4.7,
  },
  {
    id: 5,
    title: 'Дрон DJI Mini 3 Pro',
    category: 'Электроника',
    description: 'Компактный дрон с 4K камерой. Идеален для аэросъёмки и контента в Instagram. Время полёта — 34 минуты. В комплекте 3 аккумулятора и пульт.',
    price: 200000,
    location: 'Ташкент, Сергели',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop',
    owner: 'Тимур Х.',
    rating: 4.9,
  },
  {
    id: 6,
    title: 'Палатка туристическая на 4 человека',
    category: 'Спорт',
    description: 'Двухслойная палатка для походов. Выдерживает дождь и ветер. Лёгкая установка за 5 минут. В комплекте — тент и колышки.',
    price: 60000,
    location: 'Ташкент, Юнусабад',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop',
    owner: 'Бекзод Н.',
    rating: 4.8,
  },
  {
    id: 7,
    title: 'Газонокосилка электрическая',
    category: 'Инструменты',
    description: 'Электрическая газонокосилка для дачи. Ширина скашивания 38 см. Лёгкая, простая в управлении. Корзина для травы в комплекте.',
    price: 70000,
    location: 'Ташкентская область',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&h=600&fit=crop',
    owner: 'Шерзод К.',
    rating: 4.6,
  },
  {
    id: 8,
    title: 'Игровая консоль PlayStation 5',
    category: 'Электроника',
    description: 'PS5 с двумя джойстиками и тремя играми (Spider-Man 2, FIFA 24, God of War). Идеально для вечеринок или геймерского отпуска.',
    price: 150000,
    location: 'Ташкент, Мирабад',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=600&fit=crop',
    owner: 'Жасур Ю.',
    rating: 5.0,
  },
];

// ===== ЗАГРУЗКА ИЗ LOCALSTORAGE =====
function loadItems() {
  const saved = localStorage.getItem('rentu_items');
  if (saved) {
    try {
      const userItems = JSON.parse(saved);
      // Объединяем стартовые и пользовательские
      const existingIds = items.map((i) => i.id);
      userItems.forEach((item) => {
        if (!existingIds.includes(item.id)) items.push(item);
      });
    } catch (e) {
      console.error('Не удалось загрузить товары:', e);
    }
  }
}

function saveUserItems() {
  // Сохраняем только пользовательские товары (id > 1000)
  const userItems = items.filter((i) => i.id >= 1000);
  localStorage.setItem('rentu_items', JSON.stringify(userItems));
}

// ===== НАВИГАЦИЯ МЕЖДУ "СТРАНИЦАМИ" =====
function showPage(pageName) {
  document.querySelectorAll('.page').forEach((p) => p.classList.add('hidden'));
  const target = document.getElementById('page-' + pageName);
  if (target) {
    target.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Перерисовать каталог при переходе на него
  if (pageName === 'catalog') renderCatalog();
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('hidden');
}

// ===== РЕНДЕР КАРТОЧКИ ТОВАРА =====
function createItemCard(item) {
  return `
    <div class="item-card" onclick="openItem(${item.id})">
      <div class="item-card-image">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" onerror="this.src='https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&h=600&fit=crop'" />
        <div class="item-card-badge">${escapeHtml(item.category)}</div>
        <div class="item-card-fav" onclick="event.stopPropagation(); this.innerHTML = this.innerHTML === '♡' ? '❤️' : '♡'">♡</div>
      </div>
      <div class="item-card-body">
        <h3 class="item-card-title">${escapeHtml(item.title)}</h3>
        <div class="item-card-location">📍 ${escapeHtml(item.location)} · ★ ${item.rating || '5.0'}</div>
        <div class="item-card-footer">
          <div>
            <div class="item-card-price">${formatPrice(item.price)} <span class="item-card-price-unit">сум/день</span></div>
          </div>
          <button class="item-card-btn" onclick="event.stopPropagation(); openItem(${item.id})">Подробнее</button>
        </div>
      </div>
    </div>
  `;
}

// ===== РЕНДЕР: ПОПУЛЯРНЫЕ НА ГЛАВНОЙ =====
function renderFeatured() {
  const container = document.getElementById('featuredItems');
  if (!container) return;
  const featured = items.slice(0, 4);
  container.innerHTML = featured.map(createItemCard).join('');
}

// ===== РЕНДЕР: КАТАЛОГ =====
let currentCategory = 'Все';

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const empty = document.getElementById('emptyCatalog');
  if (!grid) return;

  const filtered =
    currentCategory === 'Все'
      ? items
      : items.filter((i) => i.category === currentCategory);

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
    grid.innerHTML = filtered.map(createItemCard).join('');
  }
}

function filterCategory(category) {
  currentCategory = category;

  // Перейти на каталог если не там
  const catalogPage = document.getElementById('page-catalog');
  if (catalogPage.classList.contains('hidden')) {
    showPage('catalog');
  }

  // Обновить активную кнопку
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    if (btn.dataset.cat === category) {
      btn.classList.add('active');
      btn.classList.remove('border-ink/20');
      btn.classList.add('border-ink');
    } else {
      btn.classList.remove('active');
      btn.classList.add('border-ink/20');
      btn.classList.remove('border-ink');
    }
  });

  renderCatalog();
}

// ===== ОТКРЫТЬ СТРАНИЦУ ТОВАРА =====
function openItem(id) {
  const item = items.find((i) => i.id === id);
  if (!item) return;

  const container = document.getElementById('itemDetails');
  container.innerHTML = `
    <div class="grid lg:grid-cols-2 gap-12">
      <div>
        <div class="item-detail-image mb-4">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" onerror="this.src='https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&h=600&fit=crop'" />
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div class="aspect-square rounded-xl overflow-hidden bg-sand">
            <img src="${escapeHtml(item.image)}" class="w-full h-full object-cover opacity-80 hover:opacity-100 transition cursor-pointer" />
          </div>
          <div class="aspect-square rounded-xl bg-sand flex items-center justify-center text-ink/30 text-3xl">📷</div>
          <div class="aspect-square rounded-xl bg-sand flex items-center justify-center text-ink/30 text-3xl">📷</div>
        </div>
      </div>

      <div class="space-y-6">
        <div>
          <span class="inline-block bg-sand px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">${escapeHtml(item.category)}</span>
          <h1 class="font-display text-4xl md:text-5xl font-bold leading-tight mb-3">${escapeHtml(item.title)}</h1>
          <div class="flex items-center gap-4 text-sm text-ink/60">
            <span>📍 ${escapeHtml(item.location)}</span>
            <span>★ ${item.rating || '5.0'} (24 отзыва)</span>
          </div>
        </div>

        <div class="bg-sand rounded-3xl p-6">
          <div class="flex items-baseline gap-2 mb-1">
            <span class="font-display text-5xl font-bold">${formatPrice(item.price)}</span>
            <span class="text-ink/60">сум / день</span>
          </div>
          <p class="text-sm text-ink/60">Депозит: ${formatPrice(item.price * 3)} сум (возвращается)</p>
        </div>

        <div>
          <h3 class="font-display text-xl font-bold mb-3">Описание</h3>
          <p class="text-ink/80 leading-relaxed">${escapeHtml(item.description)}</p>
        </div>

        <div class="flex items-center gap-4 p-4 rounded-2xl border border-ink/10">
          <div class="w-14 h-14 rounded-full bg-clay flex items-center justify-center text-cream font-display text-xl font-bold">
            ${escapeHtml((item.owner || 'А').charAt(0))}
          </div>
          <div>
            <div class="font-semibold">${escapeHtml(item.owner || 'Анонимный пользователь')}</div>
            <div class="text-sm text-ink/60">Арендодатель · отвечает за 5 мин</div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider mb-2">Дата начала</label>
            <input type="date" id="dateStart" class="w-full px-4 py-3 rounded-xl border-2 border-ink/10 focus:border-clay focus:outline-none bg-cream" />
          </div>
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider mb-2">Дата окончания</label>
            <input type="date" id="dateEnd" class="w-full px-4 py-3 rounded-xl border-2 border-ink/10 focus:border-clay focus:outline-none bg-cream" />
          </div>
        </div>

        <button
          onclick="openBookingModal(${item.id})"
          class="w-full bg-ink text-cream py-5 rounded-2xl font-semibold text-lg hover:bg-clay transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
        >
          Арендовать →
        </button>

        <div class="flex gap-4 text-sm text-ink/60">
          <div class="flex items-center gap-2">✓ Безопасная сделка</div>
          <div class="flex items-center gap-2">✓ Возврат депозита</div>
        </div>
      </div>
    </div>
  `;

  // Установка дефолтных дат
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById('dateStart').value = today.toISOString().split('T')[0];
  document.getElementById('dateEnd').value = tomorrow.toISOString().split('T')[0];

  showPage('item');
}

// ===== БРОНИРОВАНИЕ =====
function openBookingModal(itemId) {
  const item = items.find((i) => i.id === itemId);
  if (!item) return;

  const dateStart = document.getElementById('dateStart')?.value;
  const dateEnd = document.getElementById('dateEnd')?.value;

  let days = 1;
  if (dateStart && dateEnd) {
    const diff = (new Date(dateEnd) - new Date(dateStart)) / (1000 * 60 * 60 * 24);
    days = Math.max(1, Math.ceil(diff));
  }

  const total = days * item.price;
  const deposit = item.price * 3;

  document.getElementById('bookingContent').innerHTML = `
    <div class="text-center mb-6">
      <div class="w-16 h-16 mx-auto bg-sand rounded-full flex items-center justify-center text-3xl mb-4">📋</div>
      <h2 class="font-display text-3xl font-bold mb-2">Подтверждение аренды</h2>
      <p class="text-ink/60 text-sm">Проверьте детали и подтвердите</p>
    </div>

    <div class="bg-sand rounded-2xl p-5 mb-6 space-y-3">
      <div class="flex gap-4">
        <img src="${escapeHtml(item.image)}" class="w-16 h-16 rounded-xl object-cover" />
        <div>
          <div class="font-semibold">${escapeHtml(item.title)}</div>
          <div class="text-xs text-ink/60">${escapeHtml(item.location)}</div>
        </div>
      </div>
      <div class="border-t border-ink/10 pt-3 space-y-2 text-sm">
        <div class="flex justify-between"><span>${formatPrice(item.price)} сум × ${days} дн.</span><span>${formatPrice(total)} сум</span></div>
        <div class="flex justify-between text-ink/60"><span>Депозит (возвращается)</span><span>${formatPrice(deposit)} сум</span></div>
        <div class="flex justify-between font-bold text-lg pt-2 border-t border-ink/10">
          <span>Итого</span><span>${formatPrice(total + deposit)} сум</span>
        </div>
      </div>
    </div>

    <button
      onclick="confirmBooking()"
      class="w-full bg-ink text-cream py-4 rounded-2xl font-semibold hover:bg-clay transition-all hover:scale-[1.02]"
    >
      Подтвердить аренду
    </button>
    <button
      onclick="closeBookingModal()"
      class="w-full mt-3 text-ink/60 py-2 text-sm hover:text-clay transition"
    >
      Отмена
    </button>
  `;

  const modal = document.getElementById('bookingModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function confirmBooking() {
  closeBookingModal();
  showToast('✓ Заявка отправлена! Арендодатель свяжется с вами');
}

// ===== TOAST УВЕДОМЛЕНИЯ =====
function showToast(text) {
  const toast = document.getElementById('toast');
  document.getElementById('toastText').textContent = text;
  toast.classList.remove('hidden');
  toast.classList.add('flex');

  setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 3500);
}

// ===== ФОРМА ДОБАВЛЕНИЯ ТОВАРА =====
document.addEventListener('DOMContentLoaded', () => {
  loadItems();
  renderFeatured();
  renderCatalog();

  const form = document.getElementById('addItemForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const newItem = {
        id: Date.now(),
        title: document.getElementById('itemTitle').value.trim(),
        category: document.getElementById('itemCategory').value,
        description: document.getElementById('itemDescription').value.trim(),
        price: parseInt(document.getElementById('itemPrice').value),
        location: document.getElementById('itemLocation').value.trim(),
        image: document.getElementById('itemImage').value.trim(),
        owner: 'Вы',
        rating: 5.0,
      };

      items.unshift(newItem);
      saveUserItems();
      form.reset();

      showToast('✓ Товар успешно добавлен!');
      renderFeatured();
      renderCatalog();

      setTimeout(() => {
        showPage('catalog');
      }, 800);
    });
  }
});

// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU').format(price);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = String(text);
  return div.innerHTML;
}
