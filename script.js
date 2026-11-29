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