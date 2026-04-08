# Products Store

A simple product listing app built with HTML, CSS, and JavaScript. No frameworks, no API calls — everything runs in the browser.

---

## Project Structure

```
products-store/
├── public/
│   ├── index.html   → page structure
│   ├── style.css    → all styles
│   └── app.js       → all logic (data, add, filter, sort)
├── index.js         → Express server (optional, only needed to serve files)
├── package.json
└── README.md
```

---

## How to Run

### Option 1 — Open directly in browser (no server needed)
Just double-click `public/index.html` or drag it into your browser.

### Option 2 — Run with Node.js server
```bash
npm install
npm start
```
Then open `http://localhost:3000`

---

## Features

| Feature | Description |
|--------|-------------|
| View Products | All products shown as cards on load |
| Search | Filter products by name in real time |
| Filter by Price | Set a min and/or max price range |
| Sort | Sort by price, rating, or stock |
| Add Product | Fill the form to add a new product to the list |
| Reset | Clear all filters and show all products |

---

## How to Add a Product

1. Fill in the form at the top of the page
2. Name, Price, and Category are required
3. Stock and Rating are optional (default to 0)
4. Click **Add Product** — the card appears instantly

---

## How to Edit the Product Data

Open `public/app.js` and edit the `products` array at the top:

```js
let products = [
  { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics', stock: 10, rating: 4.5 },
  // add more here...
];
```

---

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid)
- Vanilla JavaScript (no libraries)
- Node.js + Express (optional, for serving files)
