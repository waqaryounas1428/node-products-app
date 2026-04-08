// ─── Product Data ───────────────────────────────────────────────────
let products = [
  { id: 1, name: 'Laptop',        price: 999.99, category: 'Electronics', stock: 10, rating: 4.5 },
  { id: 2, name: 'Phone',         price: 699.99, category: 'Electronics', stock: 25, rating: 4.7 },
  { id: 3, name: 'Desk Chair',    price: 199.99, category: 'Furniture',   stock: 8,  rating: 4.2 },
  { id: 4, name: 'Monitor',       price: 299.99, category: 'Electronics', stock: 15, rating: 4.4 },
  { id: 5, name: 'Keyboard',      price: 89.99,  category: 'Electronics', stock: 30, rating: 4.6 },
  { id: 6, name: 'Bookshelf',     price: 149.99, category: 'Furniture',   stock: 5,  rating: 4.0 },
  { id: 7, name: 'Headphones',    price: 249.99, category: 'Electronics', stock: 20, rating: 4.8 },
  { id: 8, name: 'Standing Desk', price: 499.99, category: 'Furniture',   stock: 3,  rating: 4.3 },
];

// Auto-incrementing ID counter — avoids duplicate IDs if products are removed
let nextId = products.length + 1;

// ─── Helper: safely parse a number, return fallback if empty/NaN ────
function toNum(value, fallback = 0) {
  const n = parseFloat(value);
  return isNaN(n) ? fallback : n;
}

// ─── Add a new product ──────────────────────────────────────────────
function addProduct() {
  const name     = document.getElementById('f-name').value.trim();
  const price    = toNum(document.getElementById('f-price').value);
  const category = document.getElementById('f-category').value;
  const stock    = Math.floor(toNum(document.getElementById('f-stock').value, 0));
  const rating   = toNum(document.getElementById('f-rating').value, 0);
  const msg      = document.getElementById('form-msg');

  // Validate required fields
  if (!name) {
    showMsg(msg, 'error', 'Product name is required.');
    return;
  }
  if (!price || price <= 0) {
    showMsg(msg, 'error', 'A valid price is required.');
    return;
  }
  if (!category) {
    showMsg(msg, 'error', 'Please select a category.');
    return;
  }
  if (rating < 0 || rating > 5) {
    showMsg(msg, 'error', 'Rating must be between 0 and 5.');
    return;
  }

  // Add to array
  products.push({ id: nextId++, name, price, category, stock, rating });

  // Clear form
  ['f-name', 'f-price', 'f-stock', 'f-rating'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('f-category').value = '';

  // Show success, auto-clear after 3 seconds
  showMsg(msg, 'success', `"${name}" added successfully!`);
  setTimeout(() => { msg.textContent = ''; }, 3000);

  applyFilters();
}

// ─── Show a message (success or error) ─────────────────────────────
function showMsg(el, type, text) {
  el.style.color  = type === 'error' ? '#ef4444' : '#10b981';
  el.textContent  = text;
}

// ─── Filter & sort ──────────────────────────────────────────────────
function applyFilters() {
  const search = document.getElementById('search').value.trim().toLowerCase();
  const minRaw = document.getElementById('minPrice').value;
  const maxRaw = document.getElementById('maxPrice').value;
  const sort   = document.getElementById('sort').value; // e.g. "price-asc"

  // Use null to mean "no limit" so $0 min price works correctly
  const minPrice = minRaw !== '' ? toNum(minRaw) : null;
  const maxPrice = maxRaw !== '' ? toNum(maxRaw) : null;

  // 1. Filter
  let result = products.filter(p => {
    if (search && !p.name.toLowerCase().includes(search)) return false;
    if (minPrice !== null && p.price < minPrice) return false;
    if (maxPrice !== null && p.price > maxPrice) return false;
    return true;
  });

  // 2. Sort — sort value is "field-order" e.g. "price-asc"
  if (sort) {
    const [field, order] = sort.split('-');
    result.sort((a, b) => {
      if (a[field] > b[field]) return order === 'desc' ? -1 : 1;
      if (a[field] < b[field]) return order === 'desc' ? 1 : -1;
      return 0;
    });
  }

  // 3. Update count and render
  document.getElementById('count').textContent   = `${result.length} items`;
  document.getElementById('summary').textContent = `Showing ${result.length} of ${products.length} product(s)`;
  renderCards(result);
}

// ─── Reset all filters ──────────────────────────────────────────────
function resetFilters() {
  document.getElementById('search').value   = '';
  document.getElementById('minPrice').value = '';
  document.getElementById('maxPrice').value = '';
  document.getElementById('sort').value     = '';
  applyFilters();
}

// ─── Render product cards ───────────────────────────────────────────
function renderCards(list) {
  const grid = document.getElementById('product-grid');

  if (list.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:#aaa;padding:40px">No products found.</p>';
    return;
  }

  // Max stock used to draw the stock bar proportionally
  const maxStock = Math.max(...list.map(p => p.stock), 1); // min 1 to avoid divide by zero

  grid.innerHTML = list.map(p => `
    <div class="card">
      <div class="card-header">
        <h3>${p.name}</h3>
        <span class="badge">${p.category}</span>
      </div>
      <div class="price">$${p.price.toFixed(2)}</div>
      <div class="meta">
        <span class="stars">${starIcons(p.rating)}</span>
        <span>${p.rating.toFixed(1)} / 5</span>
      </div>
      <div class="stock-bar-wrap">
        <div class="stock-bar" style="width:${Math.round((p.stock / maxStock) * 100)}%"></div>
      </div>
      <div class="stock-label">${p.stock} in stock</div>
    </div>
  `).join('');
}

// ─── Star icons e.g. ★★★★☆ ─────────────────────────────────────────
function starIcons(rating) {
  const filled = Math.round(rating);
  return '★'.repeat(filled) + '☆'.repeat(5 - filled);
}

// ─── Run on page load ───────────────────────────────────────────────
applyFilters();
