/* =============== Tema anahtarı (kalıcı) =============== */
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');

// localStorage -> başlangıç
const savedTheme = localStorage.getItem('gm_theme');
if (savedTheme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
  toggle.checked = false;
} else {
  document.documentElement.setAttribute('data-theme', 'dark');
  toggle.checked = true;
}

toggle.addEventListener('change', () => {
  const theme = toggle.checked ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('gm_theme', theme);
});

/* =============== Sekmeler / kategori filtre =============== */
const tabs = document.getElementById('tabs');
const grid = document.getElementById('grid');
const cards = Array.from(grid.querySelectorAll('.card'));

tabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab');
  if (!btn) return;

  tabs.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  const cat = btn.dataset.cat; // epin | gift | id | shop
  cards.forEach(c => {
    c.style.display = (c.dataset.cat === cat) ? '' : 'none';
  });
});

// başlangıçta sadece epin göster
(() => {
  const first = tabs.querySelector('.tab.active');
  if (first) first.click();
})();

/* =============== Placeholder canlı yazı efekti (opsiyonel) =============== */
const place = document.getElementById('placeholder');
const words = ['LoL RP', 'PUBG UC', 'Steam Cüzdan', 'Valorant VP', 'PlayStation Kartı'];
let wi = 0, ci = 0, back = false;

function type() {
  const w = words[wi];
  if (!back) {
    ci++;
    if (ci >= w.length + 3) back = true;
  } else {
    ci--;
    if (ci <= 0) { back = false; wi = (wi + 1) % words.length; }
  }
  place.placeholder = 'Ara: ' + w.slice(0, Math.max(0, Math.min(ci, w.length)));
  setTimeout(type, back ? 80 : 120);
}
type();
/* ---------- Auth helpers (Giriş/Kayıt) ---------- */
function bindEyeButtons() {
  document.querySelectorAll('.eye').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const target = document.querySelector(btn.dataset.target);
      if (!target) return;
      target.type = target.type === 'password' ? 'text' : 'password';
    });
  });
}
bindEyeButtons();

// (DEMO) Giriş
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = loginForm.email.value.trim();
    const pass  = loginForm.password.value.trim();
    if (!email || pass.length < 6) {
      alert('Lütfen geçerli bilgiler giriniz.');
      return;
    }
    alert('Giriş başarılı (demo).');
    window.location.href = 'index.html';
  });
}

// (DEMO) Kayıt
const regForm = document.getElementById('registerForm');
if (regForm) {
  regForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const p1 = regForm.password.value.trim();
    const p2 = regForm.password2.value.trim();
    if (p1.length < 6) return alert('Şifre en az 6 karakter olmalı.');
    if (p1 !== p2) return alert('Şifreler eşleşmiyor.');
    alert('Kayıt başarılı (demo).');
    window.location.href = 'login.html';
  });
}
