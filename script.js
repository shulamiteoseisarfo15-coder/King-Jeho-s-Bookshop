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