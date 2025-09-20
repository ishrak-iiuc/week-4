// cart.js
export let cart = JSON.parse(localStorage.getItem("cart")) || [];
export let discount = 0;

export function addToCart(product) {
    let existing = cart.find(item => item.id === product.id);
    if (existing) {
        if (existing.qty < product.stock) existing.qty++;
        else alert("No more stock available!");
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart();
}

export function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

export function clearCart() {
    cart = [];
    discount = 0;
    saveCart();
}

export function updateQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    saveCart();
}

export function getTotal() {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    return total * (1 - discount);
}

export function applyPromo(code) {
    if (code === "SAVE10") discount = 0.1;
    else discount = 0;
    return discount;
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
