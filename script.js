// ===== البيانات الأساسية =====
const DELIVERY_FEE = 25;
const FREE_DELIVERY_THRESHOLD = 350;
const EXTRA_SHOT_PRICE = 25;

const CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'hot', label: 'إسبريسو وحار' },
  { id: 'cold', label: 'مشروبات باردة' },
  { id: 'tea', label: 'شاي وماتشا' },
  { id: 'pastry', label: 'مخبوزات وحلويات' },
];

const SIZE_OPTIONS = [
  { id: 'medium', label: 'وسط', addPrice: 0 },
  { id: 'large', label: 'كبير', addPrice: 20 },
];

const MILK_OPTIONS = [
  { id: 'regular', label: 'حليب كامل الدسم', addPrice: 0 },
  { id: 'skim', label: 'خالي الدسم', addPrice: 0 },
  { id: 'oat', label: 'حليب شوفان', addPrice: 22 },
  { id: 'almond', label: 'حليب لوز', addPrice: 22 },
];

const SUGAR_OPTIONS = [
  { id: 'none', label: 'بدون سكر' },
  { id: 'low', label: 'سكر قليل' },
  { id: 'medium', label: 'مضبوط' },
  { id: 'extra', label: 'زيادة' },
];

const MENU_ITEMS = [
  {
    id: 'flat-white',
    name: 'فلات وايت كلاسيك',
    category: 'hot',
    categoryLabel: 'إسبريسو وحار',
    price: 85,
    description: 'دبل شوت إسبريسو متوازن مع رغوة حليب حريرية ناعمة بدرجة حرارة مثالية.',
    notes: ['شوكولاتة داكنة', 'بندق محمص'],
    calories: 145,
    prepMinutes: 4,
    image: 'images/latte.jpg',
    customizableMilk: true,
    isSignature: true,
  },
  {
    id: 'spanish-hot',
    name: 'سبانش لاتيه حار',
    category: 'hot',
    categoryLabel: 'إسبريسو وحار',
    price: 95,
    description: 'إسبريسو غني ممزوج بالحليب المبخر ولمسة دافئة من الحليب المكثف المحلى.',
    notes: ['كراميل', 'فانيليا'],
    calories: 210,
    prepMinutes: 4,
    image: 'images/latte.jpg',
    customizableMilk: true,
  },
  {
    id: 'v60-ethiopia',
    name: 'قهوة مقطرة V60',
    category: 'hot',
    categoryLabel: 'إسبريسو وحار',
    price: 105,
    description: 'تحضير يدوي من بن إثيوبي أحادي المصدر بإيحاءات عطرية مشرقة ونهاية نظيفة.',
    notes: ['ياسمين', 'خوخ ناضج'],
    calories: 5,
    prepMinutes: 6,
    image: 'images/pour.jpg',
    customizableMilk: false,
    isSignature: true,
  },
  {
    id: 'iced-spanish',
    name: 'آيس سبانش لاتيه',
    category: 'cold',
    categoryLabel: 'مشروبات باردة',
    price: 105,
    description: 'طبقات منعشة من الحليب البارد والمكثف مع دبل شوت إسبريسو طازج فوق الثلج.',
    notes: ['حلاوة متوازنة', 'قوام كريمي'],
    calories: 225,
    prepMinutes: 3,
    image: 'images/iced.jpg',
    customizableMilk: true,
    isSignature: true,
  },
  {
    id: 'cold-brew',
    name: 'كولد برو محضر على البارد',
    category: 'cold',
    categoryLabel: 'مشروبات باردة',
    price: 95,
    description: 'بن منقوع ببطء لمدة 18 ساعة لمنحك مذاقاً عميقاً سلساً بمرارة أقل.',
    notes: ['كاكاو', 'قصب السكر'],
    calories: 10,
    prepMinutes: 2,
    image: 'images/pour.jpg',
    customizableMilk: false,
  },
  {
    id: 'iced-caramel-latte',
    name: 'آيس سولتد كراميل لاتيه',
    category: 'cold',
    categoryLabel: 'مشروبات باردة',
    price: 110,
    description: 'إسبريسو بارد مع حليب طازج وصوص كراميل مملح محضر داخل المقهى.',
    notes: ['كراميل مملح', 'إسبريسو'],
    calories: 240,
    prepMinutes: 4,
    image: 'images/iced.jpg',
    customizableMilk: true,
  },
  {
    id: 'iced-matcha',
    name: 'آيس ماتشا لاتيه',
    category: 'tea',
    categoryLabel: 'شاي وماتشا',
    price: 120,
    description: 'ماتشا يابانية فاخرة مخفوقة يدوياً فوق الحليب البارد والثلج النقي.',
    notes: ['شاي أخضر فاخر', 'نعومة عشبية'],
    calories: 130,
    prepMinutes: 4,
    image: 'images/matcha.jpg',
    customizableMilk: true,
    isSignature: true,
  },
  {
    id: 'matcha-vanilla',
    name: 'ماتشا بالفانيليا والشوفان',
    category: 'tea',
    categoryLabel: 'شاي وماتشا',
    price: 135,
    description: 'ماتشا احتفالية متوازنة مع حليب الشوفان الكريمي ولمسة فانيليا طبيعية.',
    notes: ['فانيليا مدغشقر', 'شوفان'],
    calories: 155,
    prepMinutes: 4,
    image: 'images/matcha.jpg',
    customizableMilk: true,
  },
  {
    id: 'artisan-chai',
    name: 'شاي كرك بالتوابل',
    category: 'tea',
    categoryLabel: 'شاي وماتشا',
    price: 75,
    description: 'شاي أسود غني مطهو على نار هادئة مع الهيل الأخضر والزنجبيل والقرفة.',
    notes: ['هيل', 'قرفة دافئة'],
    calories: 120,
    prepMinutes: 5,
    image: 'images/latte.jpg',
    customizableMilk: true,
  },
  {
    id: 'butter-croissant',
    name: 'كرواسون بالزبدة الفرنسية',
    category: 'pastry',
    categoryLabel: 'مخبوزات وحلويات',
    price: 68,
    description: 'طبقات هشة مقرمشة مخبوزة يومياً بالزبدة الطبيعية وتُقدم دافئة عند الطلب.',
    notes: ['مخبوز طازج', 'زبدة فرنسية'],
    calories: 310,
    prepMinutes: 2,
    image: 'images/pastry.jpg',
    customizableMilk: false,
    isPastry: true,
  },
  {
    id: 'basque-cheesecake',
    name: 'تشيز كيك باسك مكرمل',
    category: 'pastry',
    categoryLabel: 'مخبوزات وحلويات',
    price: 115,
    description: 'تشيز كيك كريمي بسطح مكرمل غني ولمسة من البندق المحمص المجروش.',
    notes: ['كراميل', 'بندق محمص'],
    calories: 390,
    prepMinutes: 2,
    image: 'images/pastry.jpg',
    customizableMilk: false,
    isPastry: true,
    isSignature: true,
  },
  {
    id: 'morning-pair',
    name: 'كومبو الصباح المميز',
    category: 'pastry',
    categoryLabel: 'مخبوزات وحلويات',
    price: 165,
    description: 'قطعة كرواسون طازجة مع شريحة تشيز كيك باسك مكرمل لمشاركة القهوة.',
    notes: ['للشخصين', 'توفير 18 ج.م'],
    calories: 700,
    prepMinutes: 3,
    image: 'images/pastry.jpg',
    customizableMilk: false,
    isPastry: true,
  },
];

// ===== التخزين المحلي (localStorage) =====
const KEYS = {
  cart: 'bean_brew_cart_v1',
  favDrinks: 'bean_brew_fav_drinks_v1',
  savedOrders: 'bean_brew_saved_orders_v1',
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

// ===== حالة التطبيق =====
const state = {
  cart: loadJSON(KEYS.cart, []),
  favDrinks: loadJSON(KEYS.favDrinks, []),
  savedOrders: loadJSON(KEYS.savedOrders, []),
  activeCategory: 'all',
  searchQuery: '',
  favOnly: false,
  customItem: null,
  custom: null,
  customQty: 1,
  saveModal: null,
  drawerStep: 'cart',
  paymentMethod: 'electronic',
  electronicChannel: 'card',
  fulfillment: 'delivery',
  customer: { name: '', phone: '', address: '', branchNote: '' },
  cardLast4: '',
  walletNumber: '',
  checkoutError: '',
  lastOrder: null,
};

// ===== دوال مساعدة =====
function formatPrice(num) {
  return num.toLocaleString('en-US') + ' ج.م';
}

function getDefaultCustom(item) {
  return {
    size: 'medium',
    milk: item.customizableMilk ? 'regular' : 'none',
    sugar: item.isPastry ? 'none' : 'low',
    extraShot: false,
    warmed: item.isPastry ? true : false,
    note: '',
  };
}

function calcUnitPrice(item, c) {
  if (item.isPastry) return item.price;
  const sizeObj = SIZE_OPTIONS.find((s) => s.id === c.size);
  const milkObj = MILK_OPTIONS.find((m) => m.id === c.milk);
  const sAdd = sizeObj ? sizeObj.addPrice : 0;
  const mAdd = item.customizableMilk && milkObj ? milkObj.addPrice : 0;
  const shotAdd = c.extraShot ? EXTRA_SHOT_PRICE : 0;
  return item.price + sAdd + mAdd + shotAdd;
}

function formatCustomSummary(c, isPastry) {
  if (isPastry) {
    const parts = [c.warmed ? 'دافئ' : 'بدرجة حرارة الغرفة'];
    if (c.note && c.note.trim()) parts.push(c.note.trim());
    return parts.join(' · ');
  }
  const sizeObj = SIZE_OPTIONS.find((s) => s.id === c.size);
  const milkObj = MILK_OPTIONS.find((m) => m.id === c.milk);
  const sugarObj = SUGAR_OPTIONS.find((s) => s.id === c.sugar);
  const parts = [sizeObj ? sizeObj.label : 'وسط'];
  if (c.milk !== 'none' && milkObj) parts.push(milkObj.label);
  if (sugarObj) parts.push(sugarObj.label);
  if (c.extraShot) parts.push('شوت إضافي');
  if (c.note && c.note.trim()) parts.push(c.note.trim());
  return parts.join(' · ');
}

function buildCartKey(itemId, c) {
  return [
    itemId,
    c.size,
    c.milk,
    c.sugar,
    c.extraShot ? 'shot' : 'no',
    c.warmed ? 'warm' : 'room',
    (c.note || '').trim().toLowerCase(),
  ].join('|');
}

function handleImageError(img, title) {
  const div = document.createElement('div');
  div.className = 'img-fallback';
  div.innerHTML = '☕<br><span>' + (title || 'Bean & Brew') + '</span>';
  img.replaceWith(div);
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function getCartSubtotal() {
  return state.cart.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
}

function getCartCount() {
  return state.cart.reduce((sum, i) => sum + i.quantity, 0);
}

// ===== عرض الهيدر والهيرو والبانر =====
function renderSummaryAreas() {
  const count = getCartCount();
  const sub = getCartSubtotal();
  const fee = state.cart.length === 0 || sub >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

  document.getElementById('headerCartCount').textContent = count > 0 ? '(' + count + ')' : '';

  const usual = state.savedOrders.find((o) => o.isDefault);
  const heroBtn = document.getElementById('heroFavoriteBtn');
  if (usual) {
    heroBtn.textContent = 'اطلب المعتاد: ' + usual.title;
    heroBtn.onclick = () => reorderSaved(usual.id, true);
  } else {
    heroBtn.textContent =
      state.savedOrders.length > 0
        ? 'طلبك المفضل (' + state.savedOrders.length + ')'
        : 'طلبك المفضل';
    heroBtn.onclick = () => document.getElementById('favorites').scrollIntoView({ behavior: 'smooth' });
  }

  const bannerSummary = document.getElementById('orderBannerSummary');
  if (state.cart.length > 0) {
    const names = state.cart
      .map((i) => i.quantity + '× ' + i.name + ' (' + formatCustomSummary(i.customization, i.isPastry) + ')')
      .join(' · ');
    const feeText = fee === 0 ? ' (توصيل مجاني)' : ' (شامل توصيل ' + formatPrice(fee) + ')';
    bannerSummary.innerHTML =
      'لديك <strong>' + count + '</strong> أصناف بإجمالي <strong class="tabular">' +
      formatPrice(sub + fee) + '</strong>' + feeText + '.<br><span class="small">' + names + '</span>';
  } else {
    bannerSummary.textContent =
      'اختر مشروباتك المفضلة من القائمة بالأعلى ثم عد إلى هنا لإتمام الدفع الإلكتروني أو الدفع عند الاستلام مع إمكانية حفظ طلبك المفضل.';
  }
}

// ===== عرض التصنيفات والمنيو =====
function renderCategories() {
  const wrap = document.getElementById('categoryTabs');
  wrap.innerHTML = CATEGORIES.map((c) => {
    const activeCls = state.activeCategory === c.id && !state.favOnly ? 'active' : '';
    return '<button type="button" class="tab-btn ' + activeCls + '" data-cat="' + c.id + '">' + c.label + '</button>';
  }).join('');

  wrap.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.cat;
      state.favOnly = false;
      renderAll();
    });
  });

  document.getElementById('favFilterBtn').classList.toggle('btn-primary', state.favOnly);
  document.getElementById('favFilterBtn').classList.toggle('btn-outline', !state.favOnly);
}

function menuCardHTML(item) {
  const isFav = state.favDrinks.includes(item.id);
  const qty = state.cart
    .filter((c) => c.itemId === item.id)
    .reduce((s, c) => s + c.quantity, 0);

  return (
    '<article class="card">' +
      '<div class="card-img-wrap" data-open="' + item.id + '">' +
        '<img src="' + item.image + '" alt="' + item.name + '" onerror="handleImageError(this, \'' + item.name + '\')" />' +
        '<button type="button" class="icon-circle card-fav-btn ' + (isFav ? 'active' : '') + '" data-fav="' + item.id + '" aria-label="المفضلة">' +
          (isFav ? '♥️' : '♡') +
        '</button>' +
      '</div>' +
      '<div class="card-body">' +
        '<p class="card-meta">' +
          item.categoryLabel +
          (item.isSignature ? ' · <span style="color:var(--amber);font-weight:600">اختيار المقهى</span>' : '') +
          (qty > 0 ? ' · <span style="color:var(--cardamom);font-weight:600">' + qty + ' في السلة</span>' : '') +
        '</p>' +
        '<button type="button" class="card-title" data-open="' + item.id + '">' + item.name + '</button>' +
        '<p class="card-desc">' + item.description + '</p>' +
        '<p class="card-notes">' + item.notes.join(' · ') + '</p>' +
        '<div class="card-footer">' +
          '<span class="price tabular">' + formatPrice(item.price) + '</span>' +
          '<div class="row-gap">' +
            '<button type="button" class="btn btn-outline btn-sm" data-open="' + item.id + '">تخصيص</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-quick="' + item.id + '">+ أضف</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

function renderMenu() {
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    if (state.activeCategory !== 'all' && item.category !== state.activeCategory) return false;
    if (state.favOnly && !state.favDrinks.includes(item.id)) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.notes.some((n) => n.toLowerCase().includes(q))
    );
  });

  document.getElementById('menuCount').textContent = filtered.length + ' صنف معروض';
  const container = document.getElementById('menuContainer');

  if (filtered.length === 0) {
    container.innerHTML =
      '<div class="empty-box">' +
        '<strong>لم نجد أصنافاً مطابقة</strong>' +
        '<p class="muted small">جرّب البحث بكلمة أخرى أو تصفح كامل القائمة.</p>' +
        '<button type="button" id="resetFilterBtn" class="btn btn-primary btn-sm">عرض كامل القائمة</button>' +
      '</div>';
    document.getElementById('resetFilterBtn').onclick = () => {
      state.activeCategory = 'all';
      state.searchQuery = '';
      state.favOnly = false;
      document.getElementById('searchInput').value = '';
      renderAll();
    };
    return;
  }

  const groupAll = state.activeCategory === 'all' && !q && !state.favOnly;
  if (groupAll) {
    container.innerHTML = CATEGORIES.filter((c) => c.id !== 'all')
      .map((cat) => {
        const list = MENU_ITEMS.filter((i) => i.category === cat.id);
        return (
          '<div class="cat-group">' +
            '<div class="cat-group-head">' +
              '<h3>' + cat.label + '</h3>' +
              '<span class="muted small tabular">' + list.length + ' أصناف</span>' +
            '</div>' +
            '<div class="menu-grid">' + list.map(menuCardHTML).join('') + '</div>' +
          '</div>'
        );
      })
      .join('');
  } else {
    container.innerHTML = '<div class="menu-grid">' + filtered.map(menuCardHTML).join('') + '</div>';
  }

  container.querySelectorAll('[data-open]').forEach((el) => {
    el.addEventListener('click', () => openCustomizer(el.dataset.open));
  });
  container.querySelectorAll('[data-fav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavDrink(el.dataset.fav);
    });
  });
  container.querySelectorAll('[data-quick]').forEach((el) => {
    el.addEventListener('click', () => {
      const item = MENU_ITEMS.find((i) => i.id === el.dataset.quick);
      if (item) addToCart(item, getDefaultCustom(item), 1);
    });
  });
}

// ===== عرض الطلبات المفضلة والأصناف المفضلة =====
function renderFavorites() {
  const sorted = [...state.savedOrders].sort(
    (a, b) => Number(Boolean(b.isDefault)) - Number(Boolean(a.isDefault))
  );
  document.getElementById('savedOrdersCount').textContent = sorted.length ? '(' + sorted.length + ')' : '';

  const ordersWrap = document.getElementById('savedOrdersContainer');
  if (sorted.length === 0) {
    ordersWrap.innerHTML =
      '<div class="empty-box">' +
        '<strong>لم تحفظ أي طلب كامل بعد</strong>' +
        '<p class="muted small">أضف مشروباتك للسلة ثم اضغط «حفظ الطلب المفضل»، أو احفظ توليفة مباشرة من نافذة التخصيص.</p>' +
      '</div>';
  } else {
    ordersWrap.innerHTML = sorted
      .map((order) => {
        const itemsHtml = order.items
          .map(
            (i) =>
              '<li>' +
                '<div class="row-between small">' +
                  '<span><strong class="tabular">' + i.quantity + '×</strong> ' + i.name + '</span>' +
                  '<span class="muted tabular">' + formatPrice(i.unitPrice * i.quantity) + '</span>' +
                '</div>' +
                '<p class="muted" style="font-size:11px">' + formatCustomSummary(i.customization, i.isPastry) + '</p>' +
              '</li>'
          )
          .join('');

        return (
          '<div class="saved-card">' +
            '<div class="row-between">' +
              '<div>' +
                '<p class="muted small">' +
                  (order.isDefault ? '<span style="color:var(--amber);font-weight:700">طلبك المعتاد</span> · ' : '') +
                  order.createdAt + ' · <span class="tabular">' + order.items.length + ' أصناف</span>' +
                '</p>' +
                '<h4>' + order.title + '</h4>' +
              '</div>' +
              '<span class="price tabular">' + formatPrice(order.total) + '</span>' +
            '</div>' +
            '<ul class="saved-items-list">' + itemsHtml + '</ul>' +
            '<div class="row-between" style="flex-wrap:wrap">' +
              '<div class="row-gap">' +
                '<button type="button" class="btn btn-outline btn-sm" data-pin="' + order.id + '">' + (order.isDefault ? '★ معتاد' : '☆ معتاد') + '</button>' +
                '<button type="button" class="btn btn-outline btn-sm" data-rename="' + order.id + '">تعديل</button>' +
                '<button type="button" class="btn btn-outline btn-sm" data-del="' + order.id + '">حذف</button>' +
              '</div>' +
              '<div class="row-gap">' +
                '<button type="button" class="btn btn-outline btn-sm" data-add-saved="' + order.id + '">أضف للسلة</button>' +
                '<button type="button" class="btn btn-primary btn-sm" data-buy-saved="' + order.id + '">اطلب الآن</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    ordersWrap.querySelectorAll('[data-pin]').forEach((b) => (b.onclick = () => toggleDefaultOrder(b.dataset.pin)));
    ordersWrap.querySelectorAll('[data-del]').forEach((b) => (b.onclick = () => deleteSavedOrder(b.dataset.del)));
    ordersWrap.querySelectorAll('[data-add-saved]').forEach((b) => (b.onclick = () => reorderSaved(b.dataset.addSaved, false)));
    ordersWrap.querySelectorAll('[data-buy-saved]').forEach((b) => (b.onclick = () => reorderSaved(b.dataset.buySaved, true)));
    ordersWrap.querySelectorAll('[data-rename]').forEach((b) => {
      b.onclick = () => {
        const order = state.savedOrders.find((o) => o.id === b.dataset.rename);
        if (order) openSaveModal('rename', order.items, order.title, Boolean(order.isDefault), order.id);
      };
    });
  }

  const drinksWrap = document.getElementById('favoriteDrinksContainer');
  const favItems = MENU_ITEMS.filter((i) => state.favDrinks.includes(i.id));
  if (favItems.length === 0) {
    drinksWrap.innerHTML =
      '<div class="empty-box">' +
        '<strong>قائمة مشروباتك المفضلة فارغة</strong>' +
        '<p class="muted small">اضغط على علامة القلب أعلى أي مشروب لتصل إليه بسرعة هنا.</p>' +
      '</div>';
  } else {
    drinksWrap.innerHTML =
      '<ul class="fav-drink-list">' +
      favItems
        .map(
          (d) =>
            '<li class="fav-drink-item">' +
              '<div class="thumb-sm">' +
                '<img src="' + d.image + '" alt="' + d.name + '" onerror="handleImageError(this, \'' + d.name + '\')" />' +
              '</div>' +
              '<div class="flex-1">' +
                '<strong>' + d.name + '</strong>' +
                '<p class="muted small tabular">' + formatPrice(d.price) + '</p>' +
              '</div>' +
              '<div class="row-gap">' +
                '<button type="button" class="btn btn-primary btn-sm" data-fav-add="' + d.id + '">أضف</button>' +
                '<button type="button" class="icon-circle-plain" data-fav-rm="' + d.id + '" style="color:var(--amber)">♥️</button>' +
              '</div>' +
            '</li>'
        )
        .join('') +
      '</ul>';

    drinksWrap.querySelectorAll('[data-fav-add]').forEach((b) => {
      b.onclick = () => {
        const item = MENU_ITEMS.find((i) => i.id === b.dataset.favAdd);
        if (item) addToCart(item, getDefaultCustom(item), 1);
      };
    });
    drinksWrap.querySelectorAll('[data-fav-rm]').forEach((b) => (b.onclick = () => toggleFavDrink(b.dataset.favRm)));
  }
}

// ===== التفاعل مع المفضلة والسلة =====
function toggleFavDrink(id) {
  const item = MENU_ITEMS.find((i) => i.id === id);
  const name = item ? item.name : 'الصنف';
  if (state.favDrinks.includes(id)) {
    state.favDrinks = state.favDrinks.filter((x) => x !== id);
    showToast('تمت إزالة ' + name + ' من المفضلة');
  } else {
    state.favDrinks.push(id);
    showToast('تم حفظ ' + name + ' في المفضلة');
  }
  saveJSON(KEYS.favDrinks, state.favDrinks);
  renderAll();
  if (state.customItem && state.customItem.id === id) updateCustFavIcon();
}

function addToCart(item, custom, qty) {
  const quantity = qty || 1;
  const cartKey = buildCartKey(item.id, custom);
  const unitPrice = calcUnitPrice(item, custom);
  const existing = state.cart.find((c) => c.cartKey === cartKey);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({
      cartKey: cartKey,
      itemId: item.id,
      name: item.name,
      image: item.image,
      unitPrice: unitPrice,
      quantity: quantity,
      customization: Object.assign({}, custom),
      isPastry: Boolean(item.isPastry),
    });
  }
  saveJSON(KEYS.cart, state.cart);
  showToast('تمت إضافة ' + item.name + ' إلى السلة');
  renderAll();
}

function updateCartQty(cartKey, delta) {
  state.cart = state.cart
    .map((c) => (c.cartKey === cartKey ? Object.assign({}, c, { quantity: c.quantity + delta }) : c))
    .filter((c) => c.quantity > 0);
  saveJSON(KEYS.cart, state.cart);
  renderAll();
  renderDrawer();
}

function removeCartItem(cartKey) {
  state.cart = state.cart.filter((c) => c.cartKey !== cartKey);
  saveJSON(KEYS.cart, state.cart);
  renderAll();
  renderDrawer();
}

function toggleDefaultOrder(id) {
  const target = state.savedOrders.find((o) => o.id === id);
  if (!target) return;
  const nextVal = !target.isDefault;
  state.savedOrders = state.savedOrders.map((o) => {
    if (o.id === id) return Object.assign({}, o, { isDefault: nextVal });
    return nextVal ? Object.assign({}, o, { isDefault: false }) : o;
  });
  saveJSON(KEYS.savedOrders, state.savedOrders);
  showToast(nextVal ? 'تم تعيين "' + target.title + '" كطلبك المعتاد' : 'تم إلغاء التعيين كطلب معتاد');
  renderAll();
}

function deleteSavedOrder(id) {
  state.savedOrders = state.savedOrders.filter((o) => o.id !== id);
  saveJSON(KEYS.savedOrders, state.savedOrders);
  showToast('تم حذف الطلب المحفوظ');
  renderAll();
}

function reorderSaved(id, goCheckout) {
  const order = state.savedOrders.find((o) => o.id === id);
  if (!order) return;
  order.items.forEach((saved) => {
    const idx = state.cart.findIndex((c) => c.cartKey === saved.cartKey);
    if (idx >= 0) {
      state.cart[idx].quantity += saved.quantity;
    } else {
      state.cart.push(Object.assign({}, saved, { customization: Object.assign({}, saved.customization) }));
    }
  });
  saveJSON(KEYS.cart, state.cart);
  showToast('تمت إضافة "' + order.title + '" إلى السلة');
  renderAll();
  openDrawer(goCheckout ? 'checkout' : 'cart', state.paymentMethod);
}

// ===== نافذة تخصيص المشروب =====
function openCustomizer(itemId) {
  const item = MENU_ITEMS.find((i) => i.id === itemId);
  if (!item) return;
  state.customItem = item;
  state.custom = getDefaultCustom(item);
  state.customQty = 1;

  const imgEl = document.getElementById('custImg');
  imgEl.src = item.image;
  imgEl.alt = item.name;
  document.getElementById('custMeta').textContent =
    item.categoryLabel + ' · ' + item.calories + ' سعرة · ' + item.prepMinutes + ' دقائق تحضير';
  document.getElementById('custTitle').textContent = item.name;
  document.getElementById('custBasePrice').textContent = formatPrice(item.price);
  document.getElementById('custDesc').textContent = item.description;
  document.getElementById('custNotes').textContent = item.notes.join(' · ');
  document.getElementById('custNote').value = '';
  updateCustFavIcon();
  renderCustomizerOptions();
  document.getElementById('customizerModal').classList.remove('hidden');
}

function updateCustFavIcon() {
  const btn = document.getElementById('custFavBtn');
  const isFav = state.customItem && state.favDrinks.includes(state.customItem.id);
  btn.textContent = isFav ? '♥️' : '♡';
  btn.classList.toggle('active', Boolean(isFav));
}

function renderCustomizerOptions() {
  const item = state.customItem;
  const c = state.custom;
  const wrap = document.getElementById('custOptionsContainer');

  if (item.isPastry) {
    wrap.innerHTML =
      '<div>' +
        '<p class="opt-group-title">طريقة التقديم</p>' +
        '<div class="opt-grid-2">' +
          '<button type="button" class="opt-btn ' + (c.warmed ? 'active' : '') + '" data-warm="1">تُقدم دافئة</button>' +
          '<button type="button" class="opt-btn ' + (!c.warmed ? 'active' : '') + '" data-warm="0">بدرجة حرارة الغرفة</button>' +
        '</div>' +
      '</div>';
    wrap.querySelectorAll('[data-warm]').forEach((b) => {
      b.onclick = () => {
        c.warmed = b.dataset.warm === '1';
        renderCustomizerOptions();
      };
    });
  } else {
    const sizeHtml = SIZE_OPTIONS.map((s) => {
      const priceLabel = s.addPrice ? '+' + formatPrice(s.addPrice) : 'أساسي';
      return (
        '<button type="button" class="opt-btn ' + (c.size === s.id ? 'active' : '') + '" data-size="' + s.id + '">' +
          '<span>' + s.label + '</span>' +
          '<span class="small tabular">' + priceLabel + '</span>' +
        '</button>'
      );
    }).join('');

    const milkHtml = item.customizableMilk
      ? '<div>' +
          '<p class="opt-group-title">نوع الحليب</p>' +
          '<div class="opt-grid-2">' +
            MILK_OPTIONS.map(
              (m) =>
                '<button type="button" class="opt-btn ' + (c.milk === m.id ? 'active' : '') + '" data-milk="' + m.id + '">' +
                  '<span>' + m.label + '</span>' +
                  (m.addPrice ? '<span class="small tabular">+' + m.addPrice + '</span>' : '') +
                '</button>'
            ).join('') +
          '</div>' +
        '</div>'
      : '';

    const sugarHtml = SUGAR_OPTIONS.map(
      (s) =>
        '<button type="button" class="opt-btn ' + (c.sugar === s.id ? 'active' : '') + '" data-sugar="' + s.id + '" style="justify-content:center">' +
          s.label +
        '</button>'
    ).join('');

    wrap.innerHTML =
      '<div><p class="opt-group-title">الحجم</p><div class="opt-grid-2">' + sizeHtml + '</div></div>' +
      milkHtml +
      '<div><p class="opt-group-title">مستوى السكر</p><div class="opt-grid-4">' + sugarHtml + '</div></div>' +
      '<label class="opt-btn" style="cursor:pointer">' +
        '<span>إضافة شوت إسبريسو (+' + formatPrice(EXTRA_SHOT_PRICE) + ')</span>' +
        '<input type="checkbox" id="extraShotChk" ' + (c.extraShot ? 'checked' : '') + ' />' +
      '</label>';

    wrap.querySelectorAll('[data-size]').forEach((b) => (b.onclick = () => { c.size = b.dataset.size; renderCustomizerOptions(); }));
    wrap.querySelectorAll('[data-milk]').forEach((b) => (b.onclick = () => { c.milk = b.dataset.milk; renderCustomizerOptions(); }));
    wrap.querySelectorAll('[data-sugar]').forEach((b) => (b.onclick = () => { c.sugar = b.dataset.sugar; renderCustomizerOptions(); }));
    document.getElementById('extraShotChk').onchange = (e) => {
      c.extraShot = e.target.checked;
      updateCustTotal();
    };
  }
  updateCustTotal();
}

function updateCustTotal() {
  document.getElementById('custQtyValue').textContent = state.customQty;
  const total = calcUnitPrice(state.customItem, state.custom) * state.customQty;
  document.getElementById('custTotalBtnPrice').textContent = formatPrice(total);
}

function closeCustomizer() {
  document.getElementById('customizerModal').classList.add('hidden');
  state.customItem = null;
}

// ===== نافذة حفظ وتعديل الطلب المفضل =====
function openSaveModal(mode, items, initialTitle, isDefault, editingId) {
  if (!items || items.length === 0) {
    showToast('أضف أصنافاً للسلة أولاً لحفظ طلبك المفضل');
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  state.saveModal = { mode: mode, items: items, editingId: editingId || null };
  document.getElementById('saveFavHeading').textContent =
    mode === 'rename' ? 'تعديل اسم الطلب المفضل' : 'حفظ الطلب المفضل';
  document.getElementById('saveFavTitleInput').value = initialTitle || '';
  document.getElementById('saveFavDefaultChk').checked = Boolean(isDefault);

  const total = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const previewRows = items
    .map(
      (i) =>
        '<div>' +
          '<div class="row-between"><span><strong>' + i.quantity + '×</strong> ' + i.name + '</span><span class="muted tabular">' + formatPrice(i.unitPrice * i.quantity) + '</span></div>' +
          '<p class="muted" style="font-size:11px">' + formatCustomSummary(i.customization, i.isPastry) + '</p>' +
        '</div>'
    )
    .join('');

  document.getElementById('saveFavPreview').innerHTML =
    previewRows +
    '<div class="row-between" style="border-top:1px solid var(--line);padding-top:8px;font-weight:700"><span>الإجمالي</span><span class="tabular">' + formatPrice(total) + '</span></div>';

  document.getElementById('saveFavModal').classList.remove('hidden');
}

function closeSaveModal() {
  document.getElementById('saveFavModal').classList.add('hidden');
  state.saveModal = null;
}

// ===== درج السلة والدفع =====
function openDrawer(step, method) {
  state.drawerStep = step || 'cart';
  state.paymentMethod = method || 'electronic';
  state.checkoutError = '';
  renderDrawer();
  document.getElementById('cartDrawer').classList.remove('hidden');
}

function closeDrawer() {
  document.getElementById('cartDrawer').classList.add('hidden');
}

function renderDrawer() {
  const titleEl = document.getElementById('drawerTitle');
  const backBtn = document.getElementById('drawerBackBtn');
  const body = document.getElementById('drawerBody');
  const footer = document.getElementById('drawerFooter');

  const sub = getCartSubtotal();
  const fee =
    state.cart.length === 0 || state.fulfillment === 'pickup' || sub >= FREE_DELIVERY_THRESHOLD
      ? 0
      : DELIVERY_FEE;
  const total = sub + fee;
  const remain = Math.max(0, FREE_DELIVERY_THRESHOLD - sub);

  backBtn.classList.toggle('hidden', state.drawerStep !== 'checkout');

  if (state.drawerStep === 'cart') {
    titleEl.textContent = 'سلة طلباتك';
    if (state.cart.length === 0) {
      body.innerHTML =
        '<div class="empty-box" style="margin:auto 0">' +
          '<strong>سلتك فارغة حالياً</strong>' +
          '<p class="muted small">اختر مشروبك المفضل أو مخبوزاتك من القائمة وابدأ بتجهيز طلبك.</p>' +
          '<button type="button" id="emptyBrowseBtn" class="btn btn-primary btn-sm">تصفح القائمة</button>' +
        '</div>';
      footer.innerHTML = '';
      document.getElementById('emptyBrowseBtn').onclick = closeDrawer;
      return;
    }

    const noticeHtml =
      state.fulfillment === 'delivery'
        ? remain > 0
          ? '<div class="notice-box">أضف <strong>' + formatPrice(remain) + '</strong> للحصول على توصيل مجاني.</div>'
          : '<div class="notice-box notice-success">طلبك مؤهل للتوصيل المجاني ✓</div>'
        : '';

    const itemsHtml = state.cart
      .map(
        (i) =>
          '<div class="cart-item">' +
            '<div class="thumb-sm">' +
              '<img src="' + i.image + '" alt="' + i.name + '" onerror="handleImageError(this, \'' + i.name + '\')" />' +
            '</div>' +
            '<div class="flex-1">' +
              '<div class="row-between">' +
                '<strong>' + i.name + '</strong>' +
                '<button type="button" class="icon-circle-plain" data-rm="' + i.cartKey + '">✕</button>' +
              '</div>' +
              '<p class="muted small">' + formatCustomSummary(i.customization, i.isPastry) + '</p>' +
              '<div class="row-between" style="margin-top:8px">' +
                '<div class="stepper">' +
                  '<button type="button" data-dec="' + i.cartKey + '">−</button>' +
                  '<span class="tabular">' + i.quantity + '</span>' +
                  '<button type="button" data-inc="' + i.cartKey + '">+</button>' +
                '</div>' +
                '<span class="price tabular">' + formatPrice(i.unitPrice * i.quantity) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>'
      )
      .join('');

    body.innerHTML =
      noticeHtml +
      '<div>' + itemsHtml + '</div>' +
      '<button type="button" id="drawerSaveFavBtn" class="btn btn-outline full">حفظ هذا الطلب كطلب مفضل</button>';

    footer.innerHTML =
      '<div class="row-between small muted"><span>المجموع الفرعي</span><span class="tabular">' + formatPrice(sub) + '</span></div>' +
      '<div class="row-between small muted"><span>' + (state.fulfillment === 'pickup' ? 'الاستلام من الفرع' : 'رسوم التوصيل') + '</span><span class="tabular">' + (fee === 0 ? 'مجاني' : formatPrice(fee)) + '</span></div>' +
      '<div class="row-between" style="font-weight:700;padding-top:8px;border-top:1px solid var(--line)"><span>الإجمالي</span><span class="tabular">' + formatPrice(total) + '</span></div>' +
      '<div class="two-col">' +
        '<button type="button" id="goElectronicBtn" class="btn btn-primary btn-sm">الدفع الإلكتروني</button>' +
        '<button type="button" id="goCodBtn" class="btn btn-outline-dark btn-sm">عند الاستلام</button>' +
      '</div>';

    body.querySelectorAll('[data-inc]').forEach((b) => (b.onclick = () => updateCartQty(b.dataset.inc, 1)));
    body.querySelectorAll('[data-dec]').forEach((b) => (b.onclick = () => updateCartQty(b.dataset.dec, -1)));
    body.querySelectorAll('[data-rm]').forEach((b) => (b.onclick = () => removeCartItem(b.dataset.rm)));
    document.getElementById('drawerSaveFavBtn').onclick = () =>
      openSaveModal('create', state.cart, '', state.savedOrders.length === 0);
    document.getElementById('goElectronicBtn').onclick = () => openDrawer('checkout', 'electronic');
    document.getElementById('goCodBtn').onclick = () => openDrawer('checkout', 'cod');
    return;
  }

  if (state.drawerStep === 'checkout') {
    titleEl.textContent = 'إتمام الطلب والدفع';

    const electronicBox =
      '<div class="pay-box">' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">' +
          '<button type="button" class="opt-btn small ' + (state.electronicChannel === 'card' ? 'active' : '') + '" data-ch="card" style="justify-content:center">بطاقة بنكية</button>' +
          '<button type="button" class="opt-btn small ' + (state.electronicChannel === 'instapay' ? 'active' : '') + '" data-ch="instapay" style="justify-content:center">InstaPay</button>' +
          '<button type="button" class="opt-btn small ' + (state.electronicChannel === 'wallet' ? 'active' : '') + '" data-ch="wallet" style="justify-content:center">محفظة</button>' +
        '</div>' +
        (state.electronicChannel === 'card'
          ? '<div class="field"><label>آخر 4 أرقام من البطاقة (عرض تجريبي)</label><input id="payCardInput" maxlength="4" value="' + state.cardLast4 + '" placeholder="4242" /></div>'
          : '<div class="field"><label>' + (state.electronicChannel === 'instapay' ? 'عنوان أو رقم InstaPay' : 'رقم المحفظة الإلكترونية') + '</label><input id="payWalletInput" value="' + state.walletNumber + '" placeholder="' + (state.electronicChannel === 'instapay' ? 'name@instapay' : '01012345678') + '" /></div>') +
        '<p class="muted" style="font-size:11px">نموذج تجريبي للدفع الإلكتروني ولا يتم خصم أي مبالغ حقيقية.</p>' +
      '</div>';

    const codBox =
      '<div class="notice-box">ستدفع قيمة الطلب كاملة (<strong>' + formatPrice(total) + '</strong>) نقداً عند ' +
      (state.fulfillment === 'pickup' ? 'الاستلام من الفرع' : 'وصول المندوب') + '.</div>';

    body.innerHTML =
      '<div>' +
        '<p class="opt-group-title">طريقة الاستلام</p>' +
        '<div class="two-col">' +
          '<button type="button" class="opt-btn ' + (state.fulfillment === 'delivery' ? 'active' : '') + '" data-ful="delivery" style="justify-content:center">توصيل للعنوان</button>' +
          '<button type="button" class="opt-btn ' + (state.fulfillment === 'pickup' ? 'active' : '') + '" data-ful="pickup" style="justify-content:center">استلام من الفرع</button>' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<p class="opt-group-title">طريقة الدفع</p>' +
        '<div class="two-col" style="margin-bottom:10px">' +
          '<button type="button" class="opt-btn ' + (state.paymentMethod === 'electronic' ? 'active' : '') + '" data-pay="electronic" style="justify-content:center">الدفع الإلكتروني</button>' +
          '<button type="button" class="opt-btn ' + (state.paymentMethod === 'cod' ? 'active' : '') + '" data-pay="cod" style="justify-content:center">الدفع عند الاستلام</button>' +
        '</div>' +
        (state.paymentMethod === 'electronic' ? electronicBox : codBox) +
      '</div>' +
      '<div class="field"><label>الاسم الكامل</label><input id="cName" value="' + state.customer.name + '" placeholder="مثال: حبيبة حمادة" /></div>' +
      '<div class="field"><label>رقم الهاتف</label><input id="cPhone" type="tel" value="' + state.customer.phone + '" placeholder="01000000000" /></div>' +
      (state.fulfillment === 'delivery'
        ? '<div class="field"><label>عنوان التوصيل</label><textarea id="cAddress" rows="2" placeholder="المنطقة، الشارع، رقم العمارة...">' + state.customer.address + '</textarea></div>'
        : '<div class="field"><label>ملاحظة الاستلام (اختياري)</label><input id="cBranch" value="' + state.customer.branchNote + '" placeholder="سأصل خلال 15 دقيقة" /></div>') +
      (state.checkoutError ? '<div class="error-box">' + state.checkoutError + '</div>' : '');

    footer.innerHTML =
      '<div class="row-between" style="font-weight:700"><span>الإجمالي المستحق</span><span class="tabular">' + formatPrice(total) + '</span></div>' +
      '<button type="button" id="confirmOrderBtn" class="btn btn-primary full">' +
        (state.paymentMethod === 'electronic' ? 'تأكيد الطلب والدفع الإلكتروني' : 'تأكيد الطلب (عند الاستلام)') +
      '</button>';

    body.querySelectorAll('[data-ful]').forEach((b) => (b.onclick = () => { state.fulfillment = b.dataset.ful; renderDrawer(); }));
    body.querySelectorAll('[data-pay]').forEach((b) => (b.onclick = () => { state.paymentMethod = b.dataset.pay; renderDrawer(); }));
    body.querySelectorAll('[data-ch]').forEach((b) => (b.onclick = () => { state.electronicChannel = b.dataset.ch; renderDrawer(); }));

    const syncInputs = () => {
      state.customer.name = document.getElementById('cName') ? document.getElementById('cName').value : '';
      state.customer.phone = document.getElementById('cPhone') ? document.getElementById('cPhone').value : '';
      if (document.getElementById('cAddress')) state.customer.address = document.getElementById('cAddress').value;
      if (document.getElementById('cBranch')) state.customer.branchNote = document.getElementById('cBranch').value;
      if (document.getElementById('payCardInput')) state.cardLast4 = document.getElementById('payCardInput').value;
      if (document.getElementById('payWalletInput')) state.walletNumber = document.getElementById('payWalletInput').value;
    };
    body.querySelectorAll('input, textarea').forEach((inp) => (inp.oninput = syncInputs));

    document.getElementById('confirmOrderBtn').onclick = () => {
      syncInputs();
      if (!state.customer.name.trim()) return showCheckoutErr('من فضلك أدخل الاسم الكامل.');
      if (state.customer.phone.trim().length < 8) return showCheckoutErr('من فضلك أدخل رقم هاتف صحيح.');
      if (state.fulfillment === 'delivery' && state.customer.address.trim().length < 6) {
        return showCheckoutErr('من فضلك أدخل عنوان التوصيل بالتفصيل.');
      }
      if (state.paymentMethod === 'electronic' && state.electronicChannel === 'card' && state.cardLast4.replace(/\D/g, '').length < 4) {
        return showCheckoutErr('أدخل آخر 4 أرقام من البطاقة لتجربة الدفع.');
      }
      if (state.paymentMethod === 'electronic' && state.electronicChannel !== 'card' && state.walletNumber.trim().length < 8) {
        return showCheckoutErr('أدخل رقم المحفظة أو حساب InstaPay.');
      }

      state.lastOrder = {
        orderNumber: 'BB-' + Math.floor(1000 + Math.random() * 9000),
        items: [...state.cart],
        total: total,
        paymentMethod: state.paymentMethod,
        fulfillment: state.fulfillment,
        customer: Object.assign({}, state.customer),
      };
      state.cart = [];
      saveJSON(KEYS.cart, state.cart);
      state.drawerStep = 'confirmation';
      renderAll();
      renderDrawer();
    };
    return;
  }

  // تأكيد الطلب
  titleEl.textContent = 'تم تأكيد طلبك';
  const o = state.lastOrder;
  const rowsHtml = o.items
    .map(
      (i) =>
        '<li class="row-between small"><span><strong>' + i.quantity + '×</strong> ' + i.name + '</span><span class="tabular">' + formatPrice(i.unitPrice * i.quantity) + '</span></li>'
    )
    .join('');

  body.innerHTML =
    '<div style="text-align:center;padding:16px 0">' +
      '<div style="font-size:36px;color:var(--cardamom)">✓</div>' +
      '<h3>شكراً لك يا ' + o.customer.name + '</h3>' +
      '<p class="muted small">تم استلام طلبك رقم <strong class="tabular">#' + o.orderNumber + '</strong> ويجري تحضيره الآن.</p>' +
    '</div>' +
    '<div class="pay-box">' +
      '<p class="muted small">' + (o.paymentMethod === 'electronic' ? 'الدفع الإلكتروني (تم التأكيد)' : 'الدفع عند الاستلام') + ' · ' + (o.fulfillment === 'pickup' ? 'استلام خلال ~12 دقيقة' : 'توصيل خلال ~30 دقيقة') + '</p>' +
      '<ul class="saved-items-list">' + rowsHtml + '</ul>' +
      '<div class="row-between" style="font-weight:700"><span>الإجمالي</span><span class="tabular">' + formatPrice(o.total) + '</span></div>' +
    '</div>';

  footer.innerHTML =
    '<button type="button" id="confSaveFavBtn" class="btn btn-outline-dark full">حفظ هذا الطلب في المفضلة</button>' +
    '<button type="button" id="confDoneBtn" class="btn btn-primary full">العودة إلى القائمة</button>';
  document.getElementById('confSaveFavBtn').onclick = () =>
    openSaveModal('create', o.items, '', state.savedOrders.length === 0);
  document.getElementById('confDoneBtn').onclick = closeDrawer;
}

function showCheckoutErr(msg) {
  state.checkoutError = msg;
  renderDrawer();
}

// ===== ربط الأحداث العامة =====
function renderAll() {
  renderSummaryAreas();
  renderCategories();
  renderMenu();
  renderFavorites();
}

document.getElementById('searchInput').addEventListener('input', (e) => {
  state.searchQuery = e.target.value;
  renderMenu();
});

document.getElementById('favFilterBtn').addEventListener('click', () => {
  state.favOnly = !state.favOnly;
  renderAll();
});

document.getElementById('openCartBtn').addEventListener('click', () => openDrawer('cart'));
document.getElementById('drawerCloseBtn').addEventListener('click', closeDrawer);
document.getElementById('drawerBackBtn').addEventListener('click', () => openDrawer('cart'));

document.getElementById('bottomElectronicBtn').addEventListener('click', () => {
  if (state.cart.length === 0) {
    showToast('أضف مشروباً واحداً على الأقل لإتمام الطلب');
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  openDrawer('checkout', 'electronic');
});

document.getElementById('bottomCodBtn').addEventListener('click', () => {
  if (state.cart.length === 0) {
    showToast('أضف مشروباً واحداً على الأقل لإتمام الطلب');
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  openDrawer('checkout', 'cod');
});

document.getElementById('saveCurrentCartBtn').addEventListener('click', () =>
  openSaveModal('create', state.cart, '', state.savedOrders.length === 0)
);
document.getElementById('bottomSaveFavBtn').addEventListener('click', () =>
  openSaveModal('create', state.cart, '', state.savedOrders.length === 0)
);

document.getElementById('custCloseBtn').addEventListener('click', closeCustomizer);
document.getElementById('custFavBtn').addEventListener('click', () => {
  if (state.customItem) toggleFavDrink(state.customItem.id);
});
document.getElementById('custQtyMinus').addEventListener('click', () => {
  state.customQty = Math.max(1, state.customQty - 1);
  updateCustTotal();
});
document.getElementById('custQtyPlus').addEventListener('click', () => {
  state.customQty = Math.min(20, state.customQty + 1);
  updateCustTotal();
});
document.getElementById('custNote').addEventListener('input', (e) => {
  if (state.custom) state.custom.note = e.target.value;
});
document.getElementById('custAddBtn').addEventListener('click', () => {
  if (state.customItem) {
    addToCart(state.customItem, state.custom, state.customQty);
    closeCustomizer();
  }
});
document.getElementById('custSaveBlendBtn').addEventListener('click', () => {
  if (!state.customItem) return;
  const item = state.customItem;
  const c = Object.assign({}, state.custom);
  const qty = state.customQty;
  const blendItem = {
    cartKey: buildCartKey(item.id, c),
    itemId: item.id,
    name: item.name,
    image: item.image,
    unitPrice: calcUnitPrice(item, c),
    quantity: qty,
    customization: c,
    isPastry: Boolean(item.isPastry),
  };
  closeCustomizer();
  openSaveModal('create', [blendItem], 'توليفة ' + item.name, state.savedOrders.length === 0);
});

document.getElementById('saveFavCloseBtn').addEventListener('click', closeSaveModal);
document.getElementById('saveFavCancelBtn').addEventListener('click', closeSaveModal);
document.querySelectorAll('.preset-btn').forEach((b) => {
  b.addEventListener('click', () => {
    document.getElementById('saveFavTitleInput').value = b.dataset.name;
  });
});

document.getElementById('saveFavForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!state.saveModal) return;
  const title = document.getElementById('saveFavTitleInput').value.trim() || 'طلبي المفضل';
  const isDefault = document.getElementById('saveFavDefaultChk').checked;

  if (state.saveModal.mode === 'rename' && state.saveModal.editingId) {
    state.savedOrders = state.savedOrders.map((o) => {
      if (o.id === state.saveModal.editingId) return Object.assign({}, o, { title: title, isDefault: isDefault });
      return isDefault ? Object.assign({}, o, { isDefault: false }) : o;
    });
    showToast('تم تحديث "' + title + '"');
  } else {
    const items = state.saveModal.items;
    const total = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const created = {
      id: 'fav-' + Date.now(),
      title: title,
      createdAt: new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' }),
      items: items.map((i) => Object.assign({}, i, { customization: Object.assign({}, i.customization) })),
      total: total,
      isDefault: isDefault,
    };
    state.savedOrders = [
      created,
      ...(isDefault ? state.savedOrders.map((o) => Object.assign({}, o, { isDefault: false })) : state.savedOrders),
    ];
    showToast('تم حفظ "' + title + '" في الطلبات المفضلة');
  }

  saveJSON(KEYS.savedOrders, state.savedOrders);
  closeSaveModal();
  renderAll();
});

['customizerModal', 'saveFavModal', 'cartDrawer'].forEach((id) => {
  document.getElementById(id).addEventListener('click', (e) => {
    if (e.target.id === id) {
      if (id === 'customizerModal') closeCustomizer();
      if (id === 'saveFavModal') closeSaveModal();
      if (id === 'cartDrawer') closeDrawer();
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCustomizer();
    closeSaveModal();
    closeDrawer();
  }
});

// تشغيل أولي
renderAll();