let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  updateCartCount();
  renderCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const countEl = document.getElementById("cart-count");
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  if(countEl) countEl.textContent = totalQty;
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
  updateCartCount();
}

function updateQty(id, change) {
  const index = cart.findIndex(item => item.id === id);
  if(index !== -1) {
    cart[index].qty += change;
    if(cart[index].qty <= 0) cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartCount();
  }
}

function renderCart() {
  const container = document.getElementById("cart-container");
  const totalEl = document.getElementById("cart-total");
  if(!container || !totalEl) return;

  if(cart.length === 0) {
    container.innerHTML = "<p class='text-gray-400'>Your cart is empty.</p>";
    totalEl.textContent = "0";
    return;
  }

  container.innerHTML = cart.map(item => {
    const game = games.find(g => g.id === item.id);
    if(!game) return "";
    return `
      <div class="cart-item">
        <img src="${game.img}" alt="${game.name}">
        <div class="cart-item-info">
          <h3 class="cart-item-title">${game.name}</h3>
          <p class="cart-item-price">₱${game.price.toLocaleString()}</p>
          <div class="mt-2 flex items-center gap-2">
            <button onclick="updateQty(${item.id}, -1)" class="cart-item-qty-btn">-</button>
            <span class="text-gray-200 px-2">${item.qty}</span>
            <button onclick="updateQty(${item.id}, 1)" class="cart-item-qty-btn">+</button>
            <button onclick="removeItem(${item.id})" class="cart-item-remove ml-4">Remove</button>
          </div>
        </div>
        <div class="font-bold text-indigo-400">₱${(game.price * item.qty).toLocaleString()}</div>
      </div>
    `;
  }).join("");

  const total = cart.reduce((sum, item) => {
    const game = games.find(g => g.id === item.id);
    return sum + (game ? game.price * item.qty : 0);
  }, 0);

  totalEl.textContent = total.toLocaleString();
}

document.getElementById("checkout-btn")?.addEventListener("click", () => {
  if(cart.length === 0) return alert("Your cart is empty!");
  alert("Thank you for your purchase!");
  cart = [];
  saveCart();
  renderCart();
  updateCartCount();
});

renderCart();
updateCartCount();
