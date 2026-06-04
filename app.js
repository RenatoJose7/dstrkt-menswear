(() => {
  const config = window.DSTRKT_CONFIG || {};
  const money = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const storage = {
    cart: 'dstrkt-cart',
    wishlist: 'dstrkt-wishlist'
  };
  const products = [
    {
      id: 'camiseta-heavy',
      category: 'camisetas',
      name: 'Camiseta Heavy Off-White',
      price: 119.90,
      installment: '3x de R$ 39,97',
      badge: 'Novo',
      image: 'assets/images/camiseta-offwhite.webp',
      position: 'center 24%',
      colors: ['#eee8dc','#11171b'],
      description: 'Camiseta masculina de algodão encorpado com modelagem oversized, gola firme e caimento amplo.'
    },
    {
      id: 'camiseta-graphic',
      category: 'camisetas',
      name: 'Camiseta Graphic Night',
      price: 139.90,
      installment: '3x de R$ 46,63',
      badge: 'Drop',
      image: 'assets/images/camiseta-graphic.webp',
      position: 'center 32%',
      colors: ['#0c0e10','#bd4d33'],
      description: 'Camiseta preta oversized com estampa frontal marcante e toque macio de algodão premium.'
    },
    {
      id: 'overshirt-cord',
      category: 'camisas',
      name: 'Overshirt Cord Terra',
      price: 249.90,
      installment: '6x de R$ 41,65',
      badge: 'Destaque',
      image: 'assets/images/overshirt-cord.webp',
      position: 'center 32%',
      colors: ['#6a5244','#14181b'],
      description: 'Camisa masculina de sobreposição com textura canelada, bolsos frontais e corte urbano.'
    },
    {
      id: 'camisa-resort',
      category: 'camisas',
      name: 'Camisa Resort Bloom',
      price: 189.90,
      installment: '4x de R$ 47,48',
      badge: '',
      image: 'assets/images/camisa-resort.webp',
      position: 'center 35%',
      colors: ['#3f2c53','#ab6782'],
      description: 'Camisa leve de manga curta, estampa floral e gola resort para composições de verão.'
    },
    {
      id: 'blusa-core',
      category: 'blusas',
      name: 'Blusa Core Stone',
      price: 229.90,
      installment: '5x de R$ 45,98',
      badge: 'Essencial',
      image: 'assets/images/blusa-creme.webp',
      position: 'center 22%',
      colors: ['#ddd1bc','#0f1417'],
      description: 'Blusa masculina de moletom com corte relaxado, punhos ajustados e acabamento minimalista.'
    },
    {
      id: 'moletom-cream',
      category: 'blusas',
      name: 'Moletom Hoodie Cream',
      price: 279.90,
      installment: '6x de R$ 46,65',
      badge: 'Novo',
      image: 'assets/images/moletom-offwhite.webp',
      position: 'center 24%',
      colors: ['#eee9dc','#1b2024'],
      description: 'Moletom com capuz, modelagem ampla e textura macia para produções monocromáticas.'
    },
    {
      id: 'hoodie-black',
      category: 'blusas',
      name: 'Hoodie Black District',
      price: 259.90,
      installment: '6x de R$ 43,32',
      badge: '',
      image: 'assets/images/hoodie-black.webp',
      position: 'center 24%',
      colors: ['#0e1114','#586069'],
      description: 'Hoodie preto masculino com capuz estruturado, bolso frontal e presença streetwear.'
    },
    {
      id: 'camisa-check',
      category: 'camisas',
      name: 'Camisa Checks Graphite',
      price: 219.90,
      installment: '5x de R$ 43,98',
      badge: 'Edição',
      image: 'assets/images/camisa-xadrez.webp',
      position: 'center 30%',
      colors: ['#252727','#b5a898'],
      description: 'Camisa xadrez masculina para sobreposição, com visual sofisticado e acabamento encorpado.'
    }
  ];

  let cart = JSON.parse(localStorage.getItem(storage.cart) || '[]');
  let wishlist = JSON.parse(localStorage.getItem(storage.wishlist) || '[]');
  let activeFilter = 'todos';
  let query = '';
  let currentModalProduct = null;
  let toastTimeout;

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const grid = $('[data-product-grid]');
  const toast = $('[data-toast]');
  const backdrop = $('[data-backdrop]');
  const cartDrawer = $('[data-cart]');
  const modal = $('[data-modal]');

  function whatsAppLink(message) {
    const text = encodeURIComponent(message);
    return config.whatsappNumber ? `https://wa.me/${config.whatsappNumber}?text=${text}` : `https://wa.me/?text=${text}`;
  }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2450);
  }
  function saveState() {
    localStorage.setItem(storage.cart, JSON.stringify(cart));
    localStorage.setItem(storage.wishlist, JSON.stringify(wishlist));
    updateCounts();
  }
  function updateCounts() {
    const cartQty = cart.reduce((sum, item) => sum + item.qty, 0);
    $$('[data-cart-count]').forEach(node => node.textContent = cartQty);
    $$('[data-wishlist-count]').forEach(node => node.textContent = wishlist.length);
  }
  function productCard(product) {
    const saved = wishlist.includes(product.id);
    return `
      <article class="product-card" data-id="${product.id}" data-category="${product.category}">
        <div class="product-visual">
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
          <button type="button" class="product-heart ${saved ? 'saved' : ''}" data-heart="${product.id}" aria-label="Salvar ${product.name}">
            <svg viewBox="0 0 24 24"><path d="M20.8 8.4c0 5.1-8.8 10.5-8.8 10.5S3.2 13.5 3.2 8.4A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.8 1.9Z"/></svg>
          </button>
          <img src="${product.image}" alt="${product.name}" style="object-position:${product.position}" loading="lazy">
        </div>
        <div class="product-info">
          <small>${product.category}</small>
          <h3>${product.name}</h3>
          <div class="product-colors">${product.colors.map(color => `<i style="--color:${color}"></i>`).join('')}</div>
          <div class="product-bottom">
            <div class="product-price"><strong>${money(product.price)}</strong><span>${product.installment}</span></div>
            <button class="quick-add" type="button" data-quick="${product.id}" aria-label="Ver ${product.name}">
              <svg viewBox="0 0 24 24"><path d="M6.5 8h11l1 12h-13l1-12Zm3-1V5.8a2.5 2.5 0 0 1 5 0V7"/></svg>
            </button>
          </div>
        </div>
      </article>`;
  }
  function renderProducts() {
    const filtered = products.filter(product => {
      const categoryOk = activeFilter === 'todos' || product.category === activeFilter;
      const queryOk = !query || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query.toLowerCase());
      return categoryOk && queryOk;
    });
    grid.innerHTML = filtered.map(productCard).join('');
    $('[data-empty]').hidden = filtered.length !== 0;
    bindProductActions();
  }
  function bindProductActions() {
    $$('[data-heart]').forEach(button => button.onclick = () => toggleWishlist(button.dataset.heart));
    $$('[data-quick]').forEach(button => button.onclick = () => openProduct(button.dataset.quick));
  }
  function toggleWishlist(id) {
    if (wishlist.includes(id)) {
      wishlist = wishlist.filter(item => item !== id);
      showToast('Removido dos favoritos.');
    } else {
      wishlist.push(id);
      showToast('Salvo nos favoritos.');
    }
    saveState();
    renderProducts();
  }
  function openProduct(id) {
    currentModalProduct = products.find(item => item.id === id);
    if (!currentModalProduct) return;
    $('[data-modal-image]').src = currentModalProduct.image;
    $('[data-modal-image]').alt = currentModalProduct.name;
    $('[data-modal-image]').style.objectPosition = currentModalProduct.position;
    $('[data-modal-category]').textContent = currentModalProduct.category;
    $('[data-modal-name]').textContent = currentModalProduct.name;
    $('[data-modal-description]').textContent = currentModalProduct.description;
    $('[data-modal-price]').textContent = money(currentModalProduct.price);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('open');
    document.body.classList.add('lock');
  }
  function closeLayers() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('open');
    document.body.classList.remove('lock');
  }
  function addToCart(product, size='M') {
    const found = cart.find(item => item.id === product.id && item.size === size);
    if (found) found.qty += 1;
    else cart.push({ id: product.id, size, qty: 1 });
    saveState();
    renderCart();
    showToast(`${product.name} adicionado à sacola.`);
  }
  function renderCart() {
    const itemsNode = $('[data-cart-items]');
    const total = cart.reduce((sum, item) => {
      const product = products.find(p => p.id === item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
    $('[data-cart-total]').textContent = money(total);
    if (!cart.length) {
      itemsNode.innerHTML = '<p class="cart-empty">Sua sacola está vazia.<br>Escolha uma peça para começar.</p>';
      return;
    }
    itemsNode.innerHTML = cart.map((item, index) => {
      const product = products.find(p => p.id === item.id);
      if (!product) return '';
      return `<div class="cart-item">
        <img src="${product.image}" alt="${product.name}" style="object-position:${product.position}">
        <div><h4>${product.name}</h4><p>Tamanho ${item.size} • ${money(product.price)}</p>
          <div class="qty"><button data-minus="${index}">−</button><span>${item.qty}</span><button data-plus="${index}">+</button></div></div>
        <button class="remove" data-remove="${index}">Remover</button>
      </div>`;
    }).join('');
    $$('[data-minus]').forEach(btn => btn.onclick = () => changeQty(Number(btn.dataset.minus), -1));
    $$('[data-plus]').forEach(btn => btn.onclick = () => changeQty(Number(btn.dataset.plus), 1));
    $$('[data-remove]').forEach(btn => btn.onclick = () => removeItem(Number(btn.dataset.remove)));
  }
  function changeQty(index, amount) {
    cart[index].qty += amount;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveState(); renderCart();
  }
  function removeItem(index) {
    cart.splice(index, 1); saveState(); renderCart();
  }
  function openCart() {
    renderCart();
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('open');
    document.body.classList.add('lock');
  }
  function checkout() {
    if (!cart.length) return showToast('Adicione uma peça antes de finalizar.');
    const lines = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      return `${item.qty}x ${product.name} — Tam. ${item.size} — ${money(product.price * item.qty)}`;
    });
    const total = cart.reduce((sum, item) => sum + products.find(p => p.id === item.id).price * item.qty, 0);
    const message = `Olá! Quero finalizar meu pedido na DSTRKT Menswear:\n\n${lines.join('\n')}\n\nTotal: ${money(total)}\n\nCEP para entrega: `;
    window.open(whatsAppLink(message), '_blank', 'noopener');
  }

  // Navigation and filters
  $$('[data-category-link]').forEach(link => link.addEventListener('click', () => {
    activeFilter = link.dataset.categoryLink;
    query = '';
    $('[data-search-input]').value = '';
    updateFilterButtons();
    renderProducts();
  }));
  $$('[data-filter]').forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    updateFilterButtons();
    renderProducts();
  }));
  $$('[data-sale]').forEach(link => link.addEventListener('click', () => {
    activeFilter = 'todos'; query = 'hoodie'; updateFilterButtons(); renderProducts();
  }));
  function updateFilterButtons() {
    $$('[data-filter]').forEach(button => button.classList.toggle('active', button.dataset.filter === activeFilter));
  }
  $('[data-search-input]').addEventListener('input', event => {
    query = event.target.value.trim(); activeFilter = 'todos'; updateFilterButtons(); renderProducts();
  });
  $('[data-search-trigger]').onclick = () => {
    $('[data-search-panel]').classList.add('open');
    $('[data-search-input]').focus();
  };
  $('[data-search-close]').onclick = () => $('[data-search-panel]').classList.remove('open');
  $('[data-menu-toggle]').onclick = () => {
    const open = $('[data-nav-menu]').classList.toggle('open');
    $('[data-menu-toggle]').setAttribute('aria-expanded', String(open));
  };
  $$('[data-nav-menu] a').forEach(link => link.addEventListener('click', () => $('[data-nav-menu]').classList.remove('open')));

  // Modal/cart
  $('[data-modal-close]').onclick = closeLayers;
  backdrop.onclick = closeLayers;
  $('[data-cart-open]').onclick = openCart;
  $('[data-cart-close]').onclick = closeLayers;
  $('[data-modal-add]').onclick = () => {
    const size = $('input[name="size"]:checked').value;
    addToCart(currentModalProduct, size);
    closeLayers();
    openCart();
  };
  $('[data-checkout]').onclick = checkout;
  $$('[data-product-quick]').forEach(button => button.onclick = () => openProduct(button.dataset.productQuick));
  $('[data-wishlist-open]').onclick = () => {
    if (!wishlist.length) return showToast('Você ainda não salvou nenhuma peça.');
    query = '';
    activeFilter = 'todos';
    grid.innerHTML = wishlist.map(id => productCard(products.find(p => p.id === id))).join('');
    $('[data-empty]').hidden = true;
    bindProductActions();
    $('#produtos').scrollIntoView({ behavior: 'smooth' });
    showToast('Exibindo seus favoritos.');
  };

  // Slider
  const slides = $$('[data-slide]');
  const dotsNode = $('[data-slider-dots]');
  let slideIndex = 0;
  let timer;
  slides.forEach((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button'; dot.className = `slider-dot${index === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Mostrar campanha ${index + 1}`);
    dot.onclick = () => setSlide(index);
    dotsNode.append(dot);
  });
  const dots = $$('.slider-dot');
  function setSlide(index) {
    slideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === slideIndex));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === slideIndex));
    clearInterval(timer);
    timer = setInterval(() => setSlide(slideIndex + 1), 6500);
  }
  $('[data-prev]').onclick = () => setSlide(slideIndex - 1);
  $('[data-next]').onclick = () => setSlide(slideIndex + 1);
  setSlide(0);

  // Newsletter and external CTAs
  $('[data-newsletter]').addEventListener('submit', event => {
    event.preventDefault();
    const input = event.currentTarget.querySelector('input');
    showToast('Cadastro realizado. Você receberá os próximos drops.');
    input.value = '';
  });
  $$('[data-whatsapp]').forEach(link => {
    link.href = whatsAppLink('Olá! Vim pelo site e gostaria de comprar na DSTRKT Menswear.');
    link.target = '_blank'; link.rel = 'noopener';
  });

  // scroll reveal
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  }), { threshold: .14 });
  $$('.reveal').forEach(element => observer.observe(element));

  saveState();
  renderProducts();
  renderCart();
})();
