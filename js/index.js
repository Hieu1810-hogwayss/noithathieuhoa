(() => {
  const main = document.querySelector('#main-content');
  if (!main || typeof db === 'undefined') return;

  // Tên collection trong Firestore phải trùng với cột bên trái trong ảnh.
  const categories = [
    { collection: 'ban an', id: 'ban-an', title: 'Bàn ăn', icon: '🍽️' },
    { collection: 'ghe', id: 'ghe', title: 'Ghế', icon: '🪑' },
    { collection: 'giuong', id: 'giuong', title: 'Giường', icon: '🛏️' },
    { collection: 'kesach', id: 'kesach', title: 'Kệ sách', icon: '📚' },
    { collection: 'tuquanao', id: 'tuquanao', title: 'Tủ quần áo', icon: '👔' }
  ];

  const escapeHtml = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[char]));

  const formatPrice = (price) => {
    const number = Number(price);
    return Number.isFinite(number) ? `${new Intl.NumberFormat('vi-VN').format(number)} đ` : 'Liên hệ';
  };

  const renderProduct = (product) => {
    const data = product.data();
    const image = data.image ? `<img class="anhsanpham" src="${escapeHtml(data.image)}" alt="${escapeHtml(data.name || 'Sản phẩm nội thất')}">` : '<div class="product-image-placeholder">Chưa có ảnh</div>';
    return `<article class="product-card">
      <div class="product-image">${image}</div>
      <div class="product-info">
        <h3 class="product-title">${escapeHtml(data.name || 'Sản phẩm nội thất')}</h3>
        ${data.decription ? `<p class="product-decription">${escapeHtml(data.decription)}</p>` : ''}
        ${data.size ? `<p class="product-specs">${escapeHtml(data.size)}</p>` : ''}
        <div class="product-footer"><strong class="product-price">${formatPrice(data.price)}</strong></div>
      </div>
    </article>`;
  };

  const section = (category) => {
    main.insertAdjacentHTML('beforeend', `<section class="product-section" id="${category.id}"><div class="section-header"><h2 class="section-title"><span>${category.icon}</span>${category.title}</h2><p class="section-description">Các sản phẩm ${category.title.toLowerCase()} được cập nhật từ cửa hàng.</p></div><div class="products-grid" data-products="${category.id}"><p class="products-loading">Đang tải sản phẩm...</p></div></section>`);
  };

  categories.forEach(section);
  categories.forEach((category) => {
    const target = main.querySelector(`[data-products="${category.id}"]`);
    db.collection(category.collection).onSnapshot((snapshot) => {
      if (snapshot.empty) {
        target.innerHTML = '<p class="products-empty">Chưa có sản phẩm trong danh mục này.</p>';
        return;
      }
      target.innerHTML = snapshot.docs.map(renderProduct).join('');
    }, (error) => {
      console.error(`Không thể tải collection ${category.collection}:`, error);
      target.innerHTML = '<p class="products-error">Không thể tải sản phẩm. Vui lòng kiểm tra quyền truy cập Firestore.</p>';
    });
  });
})();
