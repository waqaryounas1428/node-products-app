// ─── Import packages ───────────────────────────────────────────────
const express = require('express');
const path    = require('path');

const app  = express();
const PORT = 3000;

// ─── Middleware ─────────────────────────────────────────────────────
app.use(express.json());                                  // parse JSON request body — must be before routes
app.use(express.static(path.join(__dirname, 'public')));  // serve HTML/CSS/JS files

// ─── Product Data ───────────────────────────────────────────────────
const products = [
  { id: 1, name: 'Laptop',       price: 999.99, category: 'Electronics', stock: 10, rating: 4.5 },
  { id: 2, name: 'Phone',        price: 699.99, category: 'Electronics', stock: 25, rating: 4.7 },
  { id: 3, name: 'Desk Chair',   price: 199.99, category: 'Furniture',   stock: 8,  rating: 4.2 },
  { id: 4, name: 'Monitor',      price: 299.99, category: 'Electronics', stock: 15, rating: 4.4 },
  { id: 5, name: 'Keyboard',     price: 89.99,  category: 'Electronics', stock: 30, rating: 4.6 },
  { id: 6, name: 'Bookshelf',    price: 149.99, category: 'Furniture',   stock: 5,  rating: 4.0 },
  { id: 7, name: 'Headphones',   price: 249.99, category: 'Electronics', stock: 20, rating: 4.8 },
  { id: 8, name: 'Standing Desk',price: 499.99, category: 'Furniture',   stock: 3,  rating: 4.3 },
];

// ─── Routes ─────────────────────────────────────────────────────────

// Health check — just to confirm the server is running
app.get('/health', (req, res) => {
  res.json({ status: 'OK', uptime: process.uptime() });
});

// GET all products
// Optional query params: minPrice, maxPrice, sortBy (price/name/rating/stock), order (asc/desc), page, limit
app.get('/products', (req, res) => {
  const { minPrice, maxPrice, sortBy, order, page = 1, limit = 100 } = req.query;

  // 1. Start with all products
  let result = [...products];

  // 2. Filter by price
  if (minPrice) result = result.filter(p => p.price >= parseFloat(minPrice));
  if (maxPrice) result = result.filter(p => p.price <= parseFloat(maxPrice));

  // 3. Sort
  const allowed = ['price', 'name', 'rating', 'stock'];
  if (sortBy && allowed.includes(sortBy)) {
    result.sort((a, b) => {
      if (a[sortBy] > b[sortBy]) return order === 'desc' ? -1 : 1;
      if (a[sortBy] < b[sortBy]) return order === 'desc' ? 1 : -1;
      return 0;
    });
  }

  // 4. Paginate
  const start = (parseInt(page) - 1) * parseInt(limit);
  const data  = result.slice(start, start + parseInt(limit));

  res.json({ total: result.length, page: parseInt(page), data });
});

// POST add a new product  — defined BEFORE GET /products/:id to avoid route conflicts
app.post('/products', (req, res) => {
  const { name, price, category, stock = 0, rating = 0 } = req.body;

  // Validate required fields
  if (!name || !price || !category) {
    return res.status(400).json({ error: 'name, price, and category are required' });
  }

  const newProduct = {
    id:       products.length + 1,
    name,
    price:    parseFloat(price),
    category,
    stock:    parseInt(stock),
    rating:   parseFloat(rating),
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// GET single product by ID  →  /products/1
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// ─── Start Server ───────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
});
