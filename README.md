# OneStopShop

A modern, responsive e-commerce landing page built with pure **HTML, CSS & JavaScript** , no frameworks, no backend. Inspired by Naivas / Jumia-style Kenyan online stores.

Built for fast loading, easy customization, and a clean shopping experience on mobile and desktop.


## 🚀 Live Demo

> Open `index.html` with Live Server in VS Code, or visit:
> `https://nicolex0.github.io/OneStopShop/`


## ✨ Features

### 🛍️ Shopping Experience
- **Featured Products** — Horizontal scroll with product cards (image, name, price, Add to Cart)
- **Shop by Brand** — 2x2 grid brand cards in Naivas style, now in a 2-column layout (Ramtons, Samsung, Colgate, Garnier, Sunlight, DOLA, Hisense, Dove, etc.)
- **Product Cards** — Uniform 220px cards with image, title, price & CTA
- **Cart Drawer** — Slide-in cart from the right, live item count, add/remove items
- **Category Navigation** — Scroll arrows (`‹` `›`) for browsing products & brands

### 🎨 UI / UX
- **Responsive Design** — Works on mobile, tablet & desktop
- **Naivas-style Brand Layout** — Grey container + white tiles, 2 cards side-by-side
- **Smooth Scrolling** — `scroll-behavior: smooth` for carousels
- **Hover Effects** — Card shadows, button hover states
- **Sticky Header** — Logo + Cart button always visible

### ⚡ Performance
- No frameworks / No build step
- Pure Vanilla JS — lightweight & fast
- Uses `object-fit: contain` for logos and `cover` for products so images never stretch

---

## 🛠️ Tech Stack

| Tech | Used For |
| :--- | :--- |
| **HTML5** | Page structure, sections, cart drawer |
| **CSS3** | Layout (Flexbox + CSS Grid), responsive design, animations |
| **JavaScript (Vanilla)** | Cart logic, scroll arrows, drawer toggle |
| **Clearbit Logo API** | Brand logos |
| **Unsplash** | Product images |

---

## 📁 Project Structure
OneStopShop/
│
├── index.html          # Main landing page (all sections)
├── style.css           # All styles - header, products, brands, cart
├── script.js           # Cart + scroll logic
├── README.md           # This file
└── Banners/            # Promotional banner images


## 📦 Sections Included

1.  **Header** — Logo `OneStopShop` + Cart button with count badge
2.  **Banners** — Hero / promo banners
3.  **Featured Products** — Products with Add to Cart
4.  **Shop by Brand** — 7 brand cards, 2 per row, each with 4 brands (2x2 grid)
5.  **Cart Drawer** — Slide-in panel showing selected items
6.  **Footer** — Links, contacts, payment methods (to be added)


## ▶️ How to Run

### Option 1: VS Code (Recommended)
1. Open folder `OneStopShop` in VS Code
2. Right-click `index.html` > **Open with Live Server**
3. Or install extension: `Live Server` by Ritwick Dey

### Option 2: Double Click
Just double-click `index.html` — it will open in your browser.

### Option 3: GitHub Pages
1. Push to GitHub
2. Go to Settings > Pages > Deploy from `main` branch
3. Your site is live at `https://nikki33x0.github.io/OneStopShop/`



