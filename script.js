// =========================================================
// Swiggy Campus Hub v2 — Login/Logout, Multi-Page & Cart
// =========================================================

const state = {
  user: null,
  block: 'Block A',
  window: '1:00 PM Lunch',
  poolMembers: [
    { name: 'Rahul', item: 'Chicken Roll', price: 150 },
    { name: 'Ananya', item: 'Veg Biryani', price: 180 },
    { name: 'Karthik', item: 'Paneer Wrap', price: 120 }
  ],
  cart: [],
  complaints: [],
  weeklyMeals: [
    {
      day: 'Monday',
      img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80',
      lunch: 'Veg Mini Biryani + Raita',
      dinner: '2 Chapathi + Paneer Masala',
      price: 210
    },
    {
      day: 'Tuesday',
      img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80',
      lunch: 'South Indian Mini Meals',
      dinner: 'Veg Fried Rice + Manchurian',
      price: 200
    },
    {
      day: 'Wednesday',
      img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=80',
      lunch: 'Chicken Roll + Lime Soda',
      dinner: 'Parotta + Salna',
      price: 215
    },
    {
      day: 'Thursday',
      img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80',
      lunch: 'Curd Rice + Pickle + Fry',
      dinner: 'Veg Noodles + Chilli Paneer',
      price: 199
    }
  ]
};

// Toast Helper
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// ==================== AUTH LOGIC ====================
function switchAuthTab(mode) {
  document.getElementById('tabLoginBtn').classList.toggle('active', mode === 'login');
  document.getElementById('tabRegisterBtn').classList.toggle('active', mode === 'register');
  document.getElementById('loginForm').classList.toggle('active', mode === 'login');
  document.getElementById('registerForm').classList.toggle('active', mode === 'register');
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const block = document.getElementById('regBlock').value;
  const password = document.getElementById('regPassword').value;

  const user = { name, email, block, password };
  localStorage.setItem('campusHubUser', JSON.stringify(user));
  enterApp(user);
  showToast(`Registered! Welcome to Campus Hub, ${name}`);
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const stored = JSON.parse(localStorage.getItem('campusHubUser') || 'null');
  const user = stored && stored.email === email
    ? stored
    : { name: email.split('@')[0], email, block: 'Block A' };
  enterApp(user);
  showToast(`Logged in as ${user.name}`);
}

function enterApp(user) {
  state.user = user;
  state.block = user.block || 'Block A';
  document.getElementById('globalBlock').value = state.block;
  document.getElementById('navUserGreeting').textContent = `Welcome, ${user.name} • ${state.block}`;
  document.getElementById('heroDropTitle').textContent = `${state.block} • 11:30 PM Night Crave`;
  document.getElementById('poolBlockName').textContent = state.block;

  document.getElementById('authView').style.display = 'none';
  document.getElementById('appView').style.display = 'block';
  navigateTo('home');
}

function handleLogout() {
  state.user = null;
  document.getElementById('appView').style.display = 'none';
  document.getElementById('authView').style.display = 'grid';
  showToast('Logged out successfully.');
}

// ==================== MULTI-PAGE ROUTER ====================
function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(`page-${pageId}`).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === pageId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Hostel Block Sync
document.getElementById('globalBlock').addEventListener('change', (e) => {
  state.block = e.target.value;
  if (state.user) {
    document.getElementById('navUserGreeting').textContent = `Welcome, ${state.user.name} • ${state.block}`;
  }
  document.getElementById('heroDropTitle').textContent = `${state.block} • 11:30 PM Night Crave`;
  document.getElementById('poolBlockName').textContent = state.block;
  showToast(`Switched drop zone to ${state.block}`);
});

// Drop Window Tabs
document.querySelectorAll('#windowTabs .tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#windowTabs .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.window = btn.dataset.window;
    document.getElementById('activePoolWindow').textContent = state.window;
  });
});

// Pool & Cart
function renderPool() {
  const container = document.getElementById('poolMembersContainer');
  container.innerHTML = state.poolMembers.map(m => `
    <div class="member-row">
      <div>
        <strong>${m.name}</strong>
        <div class="muted" style="font-size:12px;">${m.item} • UPI Split Link Ready</div>
      </div>
      <strong>₹${m.price}</strong>
    </div>
  `).join('');

  const total = state.poolMembers.reduce((s, m) => s + m.price, 0);
  document.getElementById('poolTotalAmount').textContent = `₹${total}`;
  document.getElementById('heroJoined').textContent = state.poolMembers.length;
  document.getElementById('heroProgress').style.width = `${Math.min(100, (state.poolMembers.length / 4) * 100)}%`;
}

function addDish(item, price) {
  const who = state.user ? `${state.user.name} (You)` : 'You';
  state.poolMembers.push({ name: who, item, price });
  state.cart.push({ item, price });
  renderPool();
  renderCart();
  showToast(`Added ${item} to ${state.block} pool (₹0 fee)!`);
}

// BudgetBite
function renderMeals() {
  document.getElementById('mealGrid').innerHTML = state.weeklyMeals.map(m => `
    <div class="meal-card">
      <img src="${m.img}" alt="${m.day} meal" />
      <div class="meal-card-body">
        <div class="meal-day">${m.day}</div>
        <div style="font-size:13px;"><strong>Lunch:</strong> ${m.lunch}</div>
        <div style="font-size:13px;"><strong>Dinner:</strong> ${m.dinner}</div>
        <div style="margin-top:6px; font-weight:800; color:var(--blue);">Est. ~₹${m.price}/day</div>
      </div>
    </div>
  `).join('');
}

function setPassType(type) {
  document.getElementById('weeklyPassBtn').classList.toggle('active', type === 'weekly');
  document.getElementById('monthlyPassBtn').classList.toggle('active', type === 'monthly');
  if (type === 'weekly') {
    document.getElementById('passHeading').textContent = '5-Day Student Lunch Pass';
    document.getElementById('passDesc').textContent = 'Fixed price at ~₹99–₹120/meal • Includes 1:00 PM Gate Drop & weekend Dineout streak points.';
    document.getElementById('passPrice').textContent = '₹499';
  } else {
    document.getElementById('passHeading').textContent = '20-Day Student Meal Pass';
    document.getElementById('passDesc').textContent = 'Best value at ~₹95/meal • Zero delivery fees + priority Dineout weekend rewards.';
    document.getElementById('passPrice').textContent = '₹1,899';
  }
}

function activateBudgetPass() {
  showToast(`BudgetBite Pass (${document.getElementById('passPrice').textContent}) activated! (Demo)`);
}

// AI Concierge
function usePrompt(text) {
  document.getElementById('aiPromptInput').value = text;
  runAiConcierge();
}

function runAiConcierge() {
  const input = document.getElementById('aiPromptInput');
  const text = input.value.trim();
  if (!text) return;

  const box = document.getElementById('chatMessages');
  const userBubble = document.createElement('div');
  userBubble.className = 'chat-bubble user';
  userBubble.textContent = text;
  box.appendChild(userBubble);

  const aiBubble = document.createElement('div');
  aiBubble.className = 'chat-bubble ai';
  aiBubble.innerHTML = `
    Executing simulated <strong>Swiggy MCP</strong> pipeline...
    <div class="mcp-code">mcp.search_restaurants(campus="KRCE", veg=true)
mcp.filter_budget(max_total=450)
mcp.apply_best_pass_coupon("BUDGETBITE")
mcp.create_split_cart(drop="${state.block} • ${state.window}")</div>
    <div style="margin-top:8px;">
      <strong>Recommended Cart:</strong> 4× South Indian Mini Meals (₹99 each = <strong>₹396</strong>)<br/>
      <strong>Delivery Fee:</strong> ₹0 (CravePool unlocked) • <strong>Split:</strong> ₹99/student via UPI
    </div>
  `;
  box.appendChild(aiBubble);
  box.scrollTop = box.scrollHeight;
  input.value = '';
}

document.getElementById('aiSendBtn').addEventListener('click', runAiConcierge);
document.getElementById('aiPromptInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') runAiConcierge();
});

// OrderSure
document.querySelectorAll('.radio-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.radio-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    pill.querySelector('input').checked = true;
  });
});

document.getElementById('osPhoto').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const img = document.getElementById('osPreview');
  img.src = URL.createObjectURL(file);
  img.style.display = 'block';
});

document.getElementById('orderSureForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const item = document.getElementById('osMissingItem').value;
  const resolution = document.querySelector('input[name="resolution"]:checked').value;
  const id = 'OS-2026-' + Math.floor(100 + Math.random() * 900);

  state.complaints.unshift({ id, item, resolution, step: 2 });
  renderComplaints();
  showToast(`OrderSure Report submitted • ID: ${id}`);

  setTimeout(() => {
    const found = state.complaints.find(c => c.id === id);
    if (found) {
      found.step = 3;
      renderComplaints();
    }
  }, 2000);
});

function renderComplaints() {
  const list = document.getElementById('complaintHistoryList');
  if (!state.complaints.length) return;
  list.innerHTML = state.complaints.map(c => `
    <div class="complaint-card">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong>${c.id}</strong>
        <span style="font-size:11px; font-weight:800; color:var(--teal);">${c.resolution}</span>
      </div>
      <div style="font-size:13px; margin-top:4px;">Missing Item: ${c.item}</div>
      <div class="status-steps">
        <div class="step-badge done">1. Reported</div>
        <div class="step-badge ${c.step >= 2 ? 'done' : ''}">2. Verified</div>
        <div class="step-badge ${c.step >= 3 ? 'done' : ''}">3. Resolved</div>
      </div>
    </div>
  `).join('');
}

// Cart Drawer
const cartOverlay = document.getElementById('cartOverlay');
document.getElementById('openCartBtn').addEventListener('click', () => cartOverlay.classList.add('show'));
document.getElementById('closeCartBtn').addEventListener('click', () => cartOverlay.classList.remove('show'));
cartOverlay.addEventListener('click', (e) => { if (e.target === cartOverlay) cartOverlay.classList.remove('show'); });

function renderCart() {
  document.getElementById('cartCount').textContent = state.cart.length;
  const container = document.getElementById('cartItemsContainer');
  if (!state.cart.length) {
    container.innerHTML = '<div class="empty-state">Your cart is empty. Add a dish from Home or CravePools!</div>';
    document.getElementById('cartTotal').textContent = '₹0';
    return;
  }
  container.innerHTML = state.cart.map(c => `
    <div class="member-row">
      <span>${c.item}</span>
      <strong>₹${c.price}</strong>
    </div>
  `).join('');
  document.getElementById('cartTotal').textContent = `₹${state.cart.reduce((s, c) => s + c.price, 0)}`;
}

function checkoutCart() {
  if (!state.cart.length) return showToast('Add an item first!');
  showToast('UPI Split Link generated for your hostel pool! (Demo)');
  cartOverlay.classList.remove('show');
}

// Timer
let remaining = 14 * 60 + 22;
setInterval(() => {
  if (remaining > 0) remaining--;
  const m = String(Math.floor(remaining / 60)).padStart(2, '0');
  const s = String(remaining % 60).padStart(2, '0');
  document.getElementById('heroTimer').textContent = `${m}:${s}`;
}, 1000);

// Init
renderPool();
renderMeals();
renderCart();
