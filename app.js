const PRODUCTS = [
  {
    id: 'bordo-sonil-buket',
    name: 'Bordo Şönil Buket',
    category: 'Yıldönümü',
    price: 1350,
    oldPrice: 1500,
    discount: '%10 İndirim',
    image: 'assets/images/shopier/bordo-sonil-1350.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/52835966',
    description:
      'Kadife dokulu bordo şönil zambaklar ve siyah-şeffaf lüks ambalajıyla hiç solmayan, çarpıcı el yapımı yıldönümü buketi.'
  },
  {
    id: 'pembe-cicek-buketi',
    name: 'Pembe Çiçek Buketi',
    category: 'Doğum Günü',
    price: 1100,
    oldPrice: null,
    discount: null,
    image: 'assets/images/shopier/pembe-buket-1100.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/53557409',
    description:
      'İnci detaylı pudra pembe şönil çiçekler, beyaz pilili ambalaj ve pembe organze kurdeleyle zarif el yapımı hediye buketi.'
  },
  {
    id: 'mavi-cicek-buketi',
    name: 'Mavi Çiçek Buketi',
    category: 'Yeni Bebek',
    price: 1100,
    oldPrice: null,
    discount: null,
    image: 'assets/images/shopier/mavi-buket-1100.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/53556830',
    description:
      'Gökyüzü mavisi tonlarında el işçiliği şönil çiçeklerle yeni başlangıçlar ve özel kutlamalar için kalıcı hatıra buketi.'
  },
  {
    id: 'mor-cicek-buketi',
    name: 'Mor Çiçek Buketi',
    category: 'Doğum Günü',
    price: 600,
    oldPrice: null,
    discount: null,
    image: 'assets/images/shopier/mor-buket-600.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/53557347',
    description:
      'Lavanta ve mor tonlardaki şirin şönil çiçekleriyle sevdiklerinize her gün gülümseme bırakan butik buket.'
  },
  {
    id: 'pembe-sonil-cicekler',
    name: 'Pembe Şönil Çiçekler',
    category: 'Düğün',
    price: 1500,
    oldPrice: 1700,
    discount: '%12 İndirim',
    image: 'assets/images/shopier/pembe-sonil-1500.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/53152259',
    description:
      'Dolgun pembe şönil çiçek aranjmanıyla nişan, düğün ve en özel anlarınızda solmadan yıllarca saklayabileceğiniz tasarım.'
  },
  {
    id: 'mavi-cicek-buketi-buyuk',
    name: 'Mavi Çiçek Buketi (Özel Boy)',
    category: 'Yıldönümü',
    price: 1500,
    oldPrice: 1700,
    discount: '%12 İndirim',
    image: 'assets/images/shopier/mavi-buket-1500.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/53152167',
    description:
      'Zengin dolgunlukta mavi şönil çiçekler ve zarif sargısıyla uzun ömürlü, gösterişli hediye alternatifi.'
  },
  {
    id: 'bordo-buket',
    name: 'Bordo Buket',
    category: 'Güller',
    price: 1200,
    oldPrice: 1300,
    discount: '%8 İndirim',
    image: 'assets/images/shopier/bordo-buket-1200.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/52836028',
    description:
      'Asil bordo tonları, siyah çerçeveli modern ambalajı ve holografik kurdelesiyle tutkulu ve iddialı tasarım.'
  },
  {
    id: 'sonil-mavi-zambak-buketi',
    name: 'Şönil Mavi Zambak Buketi',
    category: 'Düğün',
    price: 1250,
    oldPrice: 1500,
    discount: '%17 İndirim',
    image: 'assets/images/shopier/sonil-mavi-zambak-1250.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/52540851',
    description:
      'Saks mavisi ve lila geçişli el yapımı şönil zambaklar, gazete desenli şeffaf sargı ve mavi organze fiyonkla.'
  },
  {
    id: 'sonil-cicek-buketi',
    name: 'Şönil Çiçek Buketi',
    category: 'Güller',
    price: 1000,
    oldPrice: null,
    discount: null,
    image: 'assets/images/shopier/sonil-pembe-1000.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/52424315',
    description:
      'Pastel pembe kâğıt ambalajında zarif el yapımı şönil çiçek buketi. Son adetleriyle sınırlı özel seri.'
  },
  {
    id: 'sonil-cicek-buketi-ozel',
    name: 'Şönil Çiçek Buketi (İnci Seri)',
    category: 'Düğün',
    price: 1500,
    oldPrice: null,
    discount: null,
    image: 'assets/images/shopier/sonil-ozel-1500.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/52293691',
    description:
      'Pembe ve beyaz tonların uyumuyla hazırlanan büyük boy el yapımı şönil çiçek buketi.'
  },
  {
    id: 'pembe-cicek-buketi-mini',
    name: 'Pembe Çiçek Buketi (Mini)',
    category: 'Yeni Bebek',
    price: 600,
    oldPrice: null,
    discount: null,
    image: 'assets/images/shopier/pembe-mini-600.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers/53557451',
    description:
      'Üçlü pembe şönil çiçek ve minik çiçek detaylarıyla sade, şık ve her bütçeye uygun yeni nesil buket.'
  },
  {
    id: 'mavi-beyaz-sonil-buket',
    name: 'Mavi & Beyaz Şönil Buket',
    category: 'Yeni Bebek',
    price: 1250,
    oldPrice: null,
    discount: null,
    image: 'assets/images/shopier/mavi-beyaz-sonil-1250.jpg',
    shopierUrl: 'https://www.shopier.com/FloraFloweers',
    description:
      'Pastel bebek mavisi ve kar beyazı el yapımı şönil çiçeklerin yazılı şeffaf ambalaj ve mavi organze fiyonkla buluştuğu zarif buket.'
  }
];

const SOCIAL_CONFIG = {
  whatsappNumber: '905511381553',
  instagramUrl: 'https://www.instagram.com/florafloweers?avpt=MWlnczNoNW00Z3NvbA=='
};

const state = {
  category: 'all',
  searchQuery: '',
  favoritesOnly: false,
  favorites: JSON.parse(localStorage.getItem('flora_favorites') || '[]'),
  cart: JSON.parse(localStorage.getItem('flora_cart') || '[]'),
  activeProduct: null,
  selectedSize: 'Standart',
  selectedMultiplier: 1
};

const els = {
  header: document.getElementById('siteHeader'),
  mobileMenuToggle: document.getElementById('mobileMenuToggle'),
  mainNav: document.getElementById('mainNav'),
  searchToggleBtn: document.getElementById('searchToggleBtn'),
  searchBarPanel: document.getElementById('searchBarPanel'),
  searchInput: document.getElementById('searchInput'),
  searchCloseBtn: document.getElementById('searchCloseBtn'),
  favoritesToggleBtn: document.getElementById('favoritesToggleBtn'),
  favCountBadge: document.getElementById('favCountBadge'),
  cartOpenBtn: document.getElementById('cartOpenBtn'),
  cartCountBadge: document.getElementById('cartCountBadge'),
  categoryCards: document.querySelectorAll('.category-card'),
  activeFilterBar: document.getElementById('activeFilterBar'),
  activeFilterText: document.getElementById('activeFilterText'),
  resetFilterBtn: document.getElementById('resetFilterBtn'),
  emptyResetBtn: document.getElementById('emptyResetBtn'),
  productsGrid: document.getElementById('productsGrid'),
  emptyState: document.getElementById('emptyState'),
  modalBackdrop: document.getElementById('productModalBackdrop'),
  modalCloseBtn: document.getElementById('modalCloseBtn'),
  modalImage: document.getElementById('modalImage'),
  modalCategory: document.getElementById('modalCategory'),
  modalTitle: document.getElementById('modalTitle'),
  modalPrice: document.getElementById('modalPrice'),
  modalOldPrice: document.getElementById('modalOldPrice'),
  modalDescription: document.getElementById('modalDescription'),
  sizePills: document.getElementById('sizePills'),
  giftNoteInput: document.getElementById('giftNoteInput'),
  modalAddToCartBtn: document.getElementById('modalAddToCartBtn'),
  modalShopierBtn: document.getElementById('modalShopierBtn'),
  modalWhatsappBtn: document.getElementById('modalWhatsappBtn'),
  cartDrawerBackdrop: document.getElementById('cartDrawerBackdrop'),
  cartCloseBtn: document.getElementById('cartCloseBtn'),
  cartItemsList: document.getElementById('cartItemsList'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  cartWhatsappBtn: document.getElementById('cartWhatsappBtn'),
  contactForm: document.getElementById('contactForm'),
  bannerWhatsappBtn: document.getElementById('bannerWhatsappBtn'),
  contactWhatsappBtn: document.getElementById('contactWhatsappBtn'),
  wpChatBox: document.getElementById('wpChatBox'),
  wpChatToggleBtn: document.getElementById('wpChatToggleBtn'),
  wpChatCloseBtn: document.getElementById('wpChatCloseBtn'),
  wpQuickChips: document.getElementById('wpQuickChips'),
  wpChatForm: document.getElementById('wpChatForm'),
  wpChatInput: document.getElementById('wpChatInput'),
  toast: document.getElementById('toastNotification')
};

function openWhatsAppChat(message) {
  const url = `https://wa.me/${SOCIAL_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function toggleWpChat(forceOpen) {
  const shouldOpen =
    typeof forceOpen === 'boolean' ? forceOpen : els.wpChatBox.classList.contains('hidden');
  els.wpChatBox.classList.toggle('hidden', !shouldOpen);
  if (shouldOpen) {
    setTimeout(() => els.wpChatInput.focus(), 60);
  }
}

let toastTimer = null;

function formatPrice(amount) {
  return `₺${Number(amount).toLocaleString('tr-TR')}`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.add('hidden');
  }, 2800);
}

function saveState() {
  localStorage.setItem('flora_favorites', JSON.stringify(state.favorites));
  localStorage.setItem('flora_cart', JSON.stringify(state.cart));
}

function updateBadges() {
  const favCount = state.favorites.length;
  els.favCountBadge.textContent = favCount;
  els.favCountBadge.classList.toggle('hidden', favCount === 0);

  const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  els.cartCountBadge.textContent = cartCount;
}

function getFilteredProducts() {
  const query = state.searchQuery.trim().toLowerCase();
  return PRODUCTS.filter((p) => {
    const matchesCategory = state.category === 'all' || p.category === state.category;
    const matchesFav = !state.favoritesOnly || state.favorites.includes(p.id);
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);
    return matchesCategory && matchesFav && matchesQuery;
  });
}

function renderFilterBar() {
  const parts = [];
  if (state.category !== 'all') parts.push(`Kategori: ${state.category}`);
  if (state.favoritesOnly) parts.push('Sadece Favoriler');
  if (state.searchQuery.trim()) parts.push(`Arama: "${state.searchQuery.trim()}"`);

  if (parts.length > 0) {
    els.activeFilterText.textContent = `Aktif filtre (${parts.join(' • ')})`;
    els.activeFilterBar.classList.remove('hidden');
  } else {
    els.activeFilterBar.classList.add('hidden');
  }

  els.categoryCards.forEach((card) => {
    const isActive = card.dataset.category === state.category;
    card.classList.toggle('active', isActive);
    card.setAttribute('aria-selected', String(isActive));
  });
}

function renderProducts() {
  renderFilterBar();
  const list = getFilteredProducts();
  els.productsGrid.innerHTML = '';

  if (list.length === 0) {
    els.emptyState.classList.remove('hidden');
    return;
  }

  els.emptyState.classList.add('hidden');

  list.forEach((product) => {
    const isFav = state.favorites.includes(product.id);
    const card = document.createElement('article');
    card.className = 'product-card';

    card.innerHTML = `
      <div class="product-visual" data-open-id="${product.id}">
        <div class="product-pink-halo"></div>
        ${product.discount ? `<span class="product-discount-badge">${product.discount}</span>` : ''}
        <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" />
        <button type="button" class="product-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${product.id}" aria-label="${product.name} favorilere ekle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8.1 3.7 5 6.8 5c2 0 3.7 1.1 5.2 2.9C13.5 6.1 15.2 5 17.2 5c3.1 0 5.2 3.1 4 6.3-1.7 4.5-9.2 9.2-9.2 9.2z" />
          </svg>
        </button>
      </div>
      <span class="product-category">${product.category}</span>
      <h3 class="product-name" data-open-id="${product.id}">${product.name}</h3>
      <div class="product-price-row">
        <span class="product-price">${formatPrice(product.price)}</span>
        ${product.oldPrice ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>` : ''}
      </div>
      <div class="product-actions">
        <button type="button" class="btn-card-add" data-add-id="${product.id}">Sepete Ekle</button>
        <button type="button" class="btn-card-quick" data-open-id="${product.id}">İncele</button>
      </div>
    `;

    els.productsGrid.appendChild(card);
  });
}

function toggleFavorite(productId) {
  const index = state.favorites.indexOf(productId);
  if (index === -1) {
    state.favorites.push(productId);
    showToast('Buket favorilerinize eklendi.');
  } else {
    state.favorites.splice(index, 1);
    showToast('Buket favorilerinizden çıkarıldı.');
  }
  saveState();
  updateBadges();
  renderProducts();
}

function addToCart(product, size = 'Standart', multiplier = 1, giftNote = '') {
  const unitPrice = Math.round((product.price * multiplier) / 10) * 10;
  const cleanNote = giftNote.trim();
  const existing = state.cart.find(
    (item) => item.id === product.id && item.size === size && item.giftNote === cleanNote
  );

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key: `${product.id}-${size}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      id: product.id,
      name: product.name,
      image: product.image,
      size,
      unitPrice,
      giftNote: cleanNote,
      qty: 1
    });
  }

  saveState();
  updateBadges();
  renderCart();
  showToast(`"${product.name}" sepete eklendi.`);
}

function renderCart() {
  els.cartItemsList.innerHTML = '';

  if (state.cart.length === 0) {
    els.cartItemsList.innerHTML = `
      <div class="cart-empty">
        Sepetiniz henüz boş.<br />En çok satan buketlerimizi keşfetmeye başlayın!
      </div>
    `;
    els.cartSubtotal.textContent = formatPrice(0);
    return;
  }

  let total = 0;
  state.cart.forEach((item) => {
    total += item.unitPrice * item.qty;
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-thumb" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-meta">Boyut: ${item.size} • ${formatPrice(item.unitPrice)}</div>
        ${item.giftNote ? `<div class="cart-item-note">Not: “${item.giftNote}”</div>` : ''}
        <div class="cart-qty-controls">
          <button type="button" class="qty-btn" data-qty-delta="-1" data-item-key="${item.key}" aria-label="Azalt">−</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-delta="1" data-item-key="${item.key}" aria-label="Artır">+</button>
        </div>
      </div>
      <div class="cart-item-price">${formatPrice(item.unitPrice * item.qty)}</div>
    `;
    els.cartItemsList.appendChild(row);
  });

  els.cartSubtotal.textContent = formatPrice(total);
}

function updateModalPricing() {
  if (!state.activeProduct) return;
  const price = Math.round((state.activeProduct.price * state.selectedMultiplier) / 10) * 10;
  els.modalPrice.textContent = formatPrice(price);
  if (state.activeProduct.oldPrice) {
    const oldP = Math.round((state.activeProduct.oldPrice * state.selectedMultiplier) / 10) * 10;
    els.modalOldPrice.textContent = formatPrice(oldP);
    els.modalOldPrice.classList.remove('hidden');
  } else {
    els.modalOldPrice.classList.add('hidden');
  }
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.activeProduct = product;
  state.selectedSize = 'Standart';
  state.selectedMultiplier = 1;

  els.modalImage.src = product.image;
  els.modalImage.alt = product.name;
  els.modalCategory.textContent = product.category;
  els.modalTitle.textContent = product.name;
  els.modalDescription.textContent = product.description;
  els.modalShopierBtn.href = product.shopierUrl || 'https://www.shopier.com/FloraFloweers';
  els.giftNoteInput.value = '';

  els.sizePills.querySelectorAll('.size-pill').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === 0);
  });

  updateModalPricing();
  els.modalBackdrop.classList.remove('hidden');
}

function closeProductModal() {
  els.modalBackdrop.classList.add('hidden');
  state.activeProduct = null;
}

function openCartDrawer() {
  renderCart();
  els.cartDrawerBackdrop.classList.remove('hidden');
  els.cartDrawerBackdrop.setAttribute('aria-hidden', 'false');
}

function closeCartDrawer() {
  els.cartDrawerBackdrop.classList.add('hidden');
  els.cartDrawerBackdrop.setAttribute('aria-hidden', 'true');
}

function resetAllFilters() {
  state.category = 'all';
  state.searchQuery = '';
  state.favoritesOnly = false;
  els.searchInput.value = '';
  renderProducts();
}

// Event Listeners
window.addEventListener('scroll', () => {
  els.header.classList.toggle('scrolled', window.scrollY > 24);
});

els.mobileMenuToggle.addEventListener('click', () => {
  els.mainNav.classList.toggle('open');
});

els.searchToggleBtn.addEventListener('click', () => {
  const isHidden = els.searchBarPanel.classList.toggle('hidden');
  els.searchBarPanel.setAttribute('aria-hidden', String(isHidden));
  if (!isHidden) els.searchInput.focus();
});

els.searchCloseBtn.addEventListener('click', () => {
  els.searchBarPanel.classList.add('hidden');
  els.searchBarPanel.setAttribute('aria-hidden', 'true');
});

els.searchInput.addEventListener('input', (e) => {
  state.searchQuery = e.target.value;
  renderProducts();
  if (state.searchQuery.trim().length > 0) {
    document.getElementById('bestsellers').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

els.favoritesToggleBtn.addEventListener('click', () => {
  state.favoritesOnly = !state.favoritesOnly;
  renderProducts();
  document.getElementById('bestsellers').scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast(state.favoritesOnly ? 'Favori buketleriniz gösteriliyor.' : 'Tüm buketler gösteriliyor.');
});

els.categoryCards.forEach((card) => {
  card.addEventListener('click', () => {
    const clicked = card.dataset.category;
    state.category = state.category === clicked ? 'all' : clicked;
    state.favoritesOnly = false;
    renderProducts();
    document.getElementById('bestsellers').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

document.querySelectorAll('.dropdown-menu button').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.category = btn.dataset.filter;
    state.favoritesOnly = false;
    renderProducts();
    document.getElementById('bestsellers').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

els.resetFilterBtn.addEventListener('click', resetAllFilters);
els.emptyResetBtn.addEventListener('click', resetAllFilters);

els.productsGrid.addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav-id]');
  if (favBtn) {
    e.stopPropagation();
    toggleFavorite(favBtn.dataset.favId);
    return;
  }

  const addBtn = e.target.closest('[data-add-id]');
  if (addBtn) {
    const product = PRODUCTS.find((p) => p.id === addBtn.dataset.addId);
    if (product) addToCart(product);
    return;
  }

  const openTrigger = e.target.closest('[data-open-id]');
  if (openTrigger) {
    openProductModal(openTrigger.dataset.openId);
  }
});

els.sizePills.addEventListener('click', (e) => {
  const pill = e.target.closest('.size-pill');
  if (!pill) return;
  els.sizePills.querySelectorAll('.size-pill').forEach((p) => p.classList.remove('active'));
  pill.classList.add('active');
  state.selectedSize = pill.dataset.size;
  state.selectedMultiplier = Number(pill.dataset.multiplier);
  updateModalPricing();
});

els.modalAddToCartBtn.addEventListener('click', () => {
  if (!state.activeProduct) return;
  addToCart(
    state.activeProduct,
    state.selectedSize,
    state.selectedMultiplier,
    els.giftNoteInput.value
  );
  closeProductModal();
  openCartDrawer();
});

els.modalCloseBtn.addEventListener('click', closeProductModal);
els.modalBackdrop.addEventListener('click', (e) => {
  if (e.target === els.modalBackdrop) closeProductModal();
});

els.cartOpenBtn.addEventListener('click', openCartDrawer);
els.cartCloseBtn.addEventListener('click', closeCartDrawer);
els.cartDrawerBackdrop.addEventListener('click', (e) => {
  if (e.target === els.cartDrawerBackdrop) closeCartDrawer();
});

els.cartItemsList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-qty-delta]');
  if (!btn) return;
  const key = btn.dataset.itemKey;
  const delta = Number(btn.dataset.qtyDelta);
  const idx = state.cart.findIndex((item) => item.key === key);
  if (idx === -1) return;

  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveState();
  updateBadges();
  renderCart();
});

els.checkoutBtn.addEventListener('click', () => {
  if (state.cart.length === 0) {
    showToast('Sepetiniz boş. Lütfen önce bir buket seçin.');
    return;
  }
  state.cart = [];
  saveState();
  updateBadges();
  renderCart();
  closeCartDrawer();
  showToast('Siparişiniz alındı! Çiçekleriniz özenle hazırlanıyor.');
});

els.contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  els.contactForm.reset();
  showToast(`Teşekkürler ${name || 'değerli misafirimiz'}! Mesajınız atölyemize ulaştı.`);
});

// Instagram & WhatsApp Live Chat Interactions
els.modalWhatsappBtn.addEventListener('click', () => {
  if (!state.activeProduct) return;
  const price = Math.round((state.activeProduct.price * state.selectedMultiplier) / 10) * 10;
  const note = els.giftNoteInput.value.trim();
  const notePart = note ? `\nHediye Notu: "${note}"` : '';
  openWhatsAppChat(
    `Merhaba Flora Flowers! 🌸\n"${state.activeProduct.name}" (${state.selectedSize} - ${formatPrice(price)}) buketi hakkında bilgi / sipariş vermek istiyorum.${notePart}`
  );
});

els.cartWhatsappBtn.addEventListener('click', () => {
  if (state.cart.length === 0) {
    showToast('Sepetiniz boş. Önce buket ekleyin veya canlı sohbetten yazın.');
    return;
  }
  const lines = state.cart.map((item) => {
    const note = item.giftNote ? ` [Not: ${item.giftNote}]` : '';
    return `• ${item.qty}x ${item.name} (${item.size}) — ${formatPrice(item.unitPrice * item.qty)}${note}`;
  });
  const total = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  openWhatsAppChat(
    `Merhaba Flora Flowers! 🌸 Sepetimdeki buketleri sipariş vermek istiyorum:\n${lines.join('\n')}\nToplam: ${formatPrice(total)}`
  );
});

els.wpChatToggleBtn.addEventListener('click', () => toggleWpChat());
els.wpChatCloseBtn.addEventListener('click', () => toggleWpChat(false));
els.bannerWhatsappBtn.addEventListener('click', () => toggleWpChat(true));
els.contactWhatsappBtn.addEventListener('click', () => toggleWpChat(true));

els.wpQuickChips.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-msg]');
  if (!chip) return;
  openWhatsAppChat(chip.dataset.msg);
});

els.wpChatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = els.wpChatInput.value.trim();
  if (!text) {
    showToast('Lütfen göndermek istediğiniz mesajı yazın.');
    return;
  }
  openWhatsAppChat(text);
  els.wpChatInput.value = '';
});

// Initial setup
els.searchBarPanel.classList.add('hidden');
updateBadges();
renderProducts();
renderCart();
