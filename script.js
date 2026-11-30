let currentSlide = 0;
const slides = document.querySelectorAll('.banner-slide');
const dots = document.querySelectorAll('.dot');

function showSlide(n) {
  if (slides.length === 0) return;

  if (n >= slides.length) currentSlide = 0;
  else if (n < 0) currentSlide = slides.length - 1;
  else currentSlide = n;

  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));

  slides[currentSlide].classList.add('active');
  if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

function moveSlide(step) {
  showSlide(currentSlide + step);
}

function goToSlide(n) {
  showSlide(n);
}

// Show first slide
showSlide(0);

// Auto move every 4 seconds
setInterval(() => {
  showSlide(currentSlide + 1);
}, 4000);

// ADD TO CART FUNCTIONALITY
let cartTotal = 0;

function addToCart(btn) {
  cartTotal++;
  
  // Update header cart number
  document.getElementById('cart-count').textContent = cartTotal;

  // Change + to number on that card (1, then 2, etc)
  let qty = parseInt(btn.dataset.qty || 0) + 1;
  btn.dataset.qty = qty;
  btn.textContent = qty;
  btn.classList.add('added');

  // Show green toast like Naivas
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

let cart = [];

function addToCart(btn) {
  const name = btn.dataset.name;
  const price = parseInt(btn.dataset.price);
  const img = btn.dataset.img;

  const found = cart.find(item => item.name === name);
  if (found) {
    found.qty++;
  } else {
    cart.push({ name, price, img, qty: 1 });
  }

  updateCartUI();

  // Update + button to show qty
  let totalQtyForThis = found ? found.qty : 1;
  btn.textContent = totalQtyForThis;
  btn.classList.add('added');

  // Toast
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);

  // Auto open drawer on first add? No - just keep toast. User clicks Cart to open.
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cart-count').textContent = totalItems;
  document.getElementById('deliveryCount').textContent = `Scheduled delivery (${totalItems} items)`;

  const container = document.getElementById('cartItems');
  const empty = document.getElementById('emptyCart');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    container.innerHTML = '';
    empty.style.display = 'block';
    footer.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  footer.style.display = 'block';

  container.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.img}">
      <div class="cart-item-info">
        <b>${item.name}</b>
        <span>KES ${item.price.toLocaleString()}</span><br>
        <button class="remove-link" onclick="removeItem(${index})">🗑 Remove</button>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty(${index}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${index}, 1)">+</button>
      </div>
    </div>
  `).join('');

  const subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
  document.getElementById('subtotal').textContent = 'Ksh ' + subtotal.toLocaleString();
  document.getElementById('orderTotal').textContent = 'Ksh ' + subtotal.toLocaleString();
}

function changeQty(index, change) {
  cart[index].qty += change;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCartUI();
  syncPlusButtons();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCartUI();
  syncPlusButtons();
}

function clearCart() {
  cart = [];
  updateCartUI();
  syncPlusButtons();
}

function syncPlusButtons() {
  document.querySelectorAll('.add-btn').forEach(btn => {
    const found = cart.find(i => i.name === btn.dataset.name);
    if (found) {
      btn.textContent = found.qty;
      btn.classList.add('added');
    } else {
      btn.textContent = '+';
      btn.classList.remove('added');
    }
  });
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('show');
}
function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('show');
}

function scrollBrands(dir) {
  const scrollBox = document.getElementById('brandScroll');
  scrollBox.scrollBy({ left: dir * 320, behavior: 'smooth' });
}