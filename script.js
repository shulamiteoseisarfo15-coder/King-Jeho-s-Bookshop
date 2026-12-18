const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}
const themeBtn = document.getElementById('themeBtn');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️ Light Mode' : '🌙 Dark Mode';
  });
}
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.menu-item').forEach(item => {
      item.style.display = (filter === 'all' || item.dataset.category === filter) ? 'block' : 'none';
    });
  });
});
const form = document.getElementById('orderForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const food = document.getElementById('food').value;
    const error = document.getElementById('formError');
    const success = document.getElementById('formSuccess');
    if (name.length < 3) { error.textContent = 'Please enter your full name.'; return; }
    if (phone.length < 10) { error.textContent = 'Please enter a valid phone number.'; return; }
    if (!food) { error.textContent = 'Please choose a book.'; return; }
    error.textContent = '';
    success.textContent = `Thank you ${name}! Your order for "${food}" has been received. King Jeho's will call ${phone} to confirm delivery.`;
    form.reset();
  });
}
// === KING JEHO'S UPGRADED SCRIPT ===
// WhatsApp number for orders: 0552407019 -> 233552407019
const WHATSAPP_NUMBER = "233552407019";
const SHOP_PHONE_2 = "0598104873";

let cart = [];

// 1. Mobile nav
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('show'));
}

// 2. Dark mode
const themeBtn = document.getElementById('themeBtn');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️ Light Mode' : '🌙 Dark Mode';
  });
}

// 3. Filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.menu-item').forEach(item => {
      item.style.display = (filter === 'all' || item.dataset.category === filter) ? 'block' : 'none';
    });
  });
});

// 4. Search - add <input id="searchInput"> in books.html
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const word = searchInput.value.toLowerCase();
    document.querySelectorAll('.menu-item').forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(word) ? 'block' : 'none';
    });
  });
}

// 5. CART - Add to Cart buttons
// In books.html, add button like: <button onclick="addToCart('Atomic Habits', 85)">Add to Cart</button>
function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
  alert(name + " added to cart! 🛒 Total items: " + cart.length);
}

function updateCart() {
  const cartCount = document.getElementById('cartCount');
  const cartList = document.getElementById('cartList');
  const cartTotal = document.getElementById('cartTotal');
  if (cartCount) cartCount.textContent = cart.length;
  if (cartList) {
    cartList.innerHTML = cart.map((item, i) => 
      `<p>${item.name} - GH₵ ${item.price} <button onclick="removeFromCart(${i})">x</button></p>`
    ).join('');
  }
  if (cartTotal) {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = "Total: GH₵ " + total;
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// 6. NEW ORDER FORM - Sends to WhatsApp (THIS IS THE BACKEND)
const form = document.getElementById('orderForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const food = document.getElementById('food').value;
    const message = document.getElementById('message').value.trim();
    const error = document.getElementById('formError');
    const success = document.getElementById('formSuccess');

    if (name.length < 3) { error.textContent = 'Please enter your full name.'; return; }
    if (phone.length < 10) { error.textContent = 'Please enter a valid phone number.'; return; }
    if (!food && cart.length === 0) { error.textContent = 'Please choose a book or add to cart.'; return; }

    // Build cart text
    let cartText = "";
    if (cart.length > 0) {
      cartText = cart.map(item => `- ${item.name} (GH₵ ${item.price})`).join('\n');
    } else {
      cartText = `- ${food}`;
    }
    const total = cart.length > 0 ? cart.reduce((s, i) => s + i.price, 0) : "";

    // WhatsApp message
    const text = `📚 NEW ORDER - King Jeho's Bookshop\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n\n📖 Books:\n${cartText}\n${total ? `\n💰 Total: GH₵ ${total}` : ''}\n\n📝 Note / Delivery: ${message || 'No note'}\n\nPlease confirm my order. Thank you!`;

    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    
    error.textContent = '';
    success.textContent = `Thank you ${name}! Opening WhatsApp to send your order...`;
    
    // Open WhatsApp
    window.open(waLink, '_blank');
    
    cart = [];
    updateCart();
    form.reset();
  });
}