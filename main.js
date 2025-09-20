// main.js
import { products } from "./products.js";
import { cart, addToCart, removeFromCart, clearCart, updateQuantity, getTotal, applyPromo } from "./cart.js";
import { formatPrice } from "./utils.js";

const productsDiv = document.getElementById("products");
const cartList = document.getElementById("cart");
const totalEl = document.getElementById("total");
const cartBadge = document.getElementById("cartBadge");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const promoInput = document.getElementById("promoCode");
const applyPromoBtn = document.getElementById("applyPromoBtn");

// Render products
function renderProducts() {
    productsDiv.innerHTML = "";
    products.forEach(product => {
        const div = document.createElement("div");
        div.className = "p-4 bg-white rounded shadow flex flex-col items-center";
        div.innerHTML = `
      <img src="${product.image}" class="w-32 h-32 object-cover mb-2"/>
      <h3 class="font-bold text-lg">${product.name}</h3>
      <p>Price: ${formatPrice(product.price)}</p>
      <p>Stock: ${product.stock}</p>
      <button class="mt-2 px-3 py-1 bg-teal-500 text-white rounded hover:bg-teal-600">Add to Cart</button>
    `;
        div.querySelector("button").addEventListener("click", () => {
            addToCart(product);
            renderCart();
        });
        productsDiv.appendChild(div);
    });
}

// Render cart
function renderCart() {
    cartList.innerHTML = "";
    cart.forEach(item => {
        const li = document.createElement("li");
        li.className = "flex justify-between items-center bg-white p-2 rounded shadow";
        li.innerHTML = `
      <span>${item.name} x ${item.qty} = ${formatPrice(item.price * item.qty)}</span>
      <div class="flex gap-1">
        <button class="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500">-</button>
        <button class="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500">+</button>
        <button class="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">Remove</button>
      </div>
    `;
        const [decBtn, incBtn, rmBtn] = li.querySelectorAll("button");
        decBtn.addEventListener("click", () => updateQuantity(item.id, -1) || renderCart());
        incBtn.addEventListener("click", () => updateQuantity(item.id, 1) || renderCart());
        rmBtn.addEventListener("click", () => removeFromCart(item.id) || renderCart());
        cartList.appendChild(li);
    });

    totalEl.innerText = `Total: ${formatPrice(getTotal())}`;
    updateCartBadge();
}

// Update cart badge
function updateCartBadge() {
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    cartBadge.innerText = totalItems;
}

// Apply promo
applyPromoBtn.addEventListener("click", () => {
    const code = promoInput.value.trim();
    applyPromo(code);
    renderCart();
    if (code === "SAVE10") alert("Promo applied: 10% off!");
    else alert("Invalid code!");
});

// Clear cart
clearCartBtn.addEventListener("click", () => { clearCart(); renderCart(); });

// Checkout
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) { alert("Your cart is empty!"); return; }
    alert(`Checkout Summary:\n${cart.map(i => `${i.name} x${i.qty} = ${formatPrice(i.price * i.qty)}`).join("\n")}\nTotal: ${formatPrice(getTotal())}`);
});

// Initial render
renderProducts();
renderCart();
