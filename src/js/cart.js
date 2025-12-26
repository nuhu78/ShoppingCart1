let cart = [];
// Promo state
let promo = { code: null, discount: 0, applied: false };

// Add item to cart
function addToCart(productId) {
    const item = cart.find(p => p.id === productId);

    if (item) {
        item.quantity++;
    } else {
        const product = products.find(p => p.id === productId);
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    updateCartUI();
}

// Change item quantity
function updateQuantity(productId, newQty) {
    const qty = parseInt(newQty, 10);
    if (isNaN(qty) || qty < 1) {
        alert("Quantity cannot be less than 1!");
        return;
    }

    const item = cart.find(p => p.id === productId);
    if (item) {
        item.quantity = qty;
    }

    updateCartUI();
}

// Remove item
function removeItem(productId) {
    cart = cart.filter(p => p.id !== productId);
    updateCartUI();
}

// Clear full cart
function clearCart() {
    cart = [];
    // reset promo on clearing cart/checkout
    promo = { code: null, discount: 0, applied: false };
    updateCartUI();
}

// Apply a promo code. Returns { success: boolean, message: string }
function applyPromoCode(code) {
    if (!code) return { success: false, message: 'Please enter a promo code.' };
    const normalized = String(code).trim().toLowerCase();
    if (promo.applied) return { success: false, message: 'A promo code has already been applied.' };

    if (normalized === 'ostad10') {
        promo = { code: 'ostad10', discount: 0.10, applied: true };
        return { success: true, message: 'Promo applied: 10% off.' };
    }

    if (normalized === 'ostad50') {
        promo = { code: 'ostad50', discount: 0.50, applied: true };
        return { success: true, message: 'Promo applied: 50% off.' };
    }

    return { success: false, message: 'Invalid Promo Code' };
}

function getPromo() {
    return promo;
}

// Remove currently applied promo
function removePromo() {
    promo = { code: null, discount: 0, applied: false };
    return true;
}

// Cart Count
function updateCartCount() {
    const count = cart.reduce((sum, p) => sum + Number(p.quantity || 0), 0);
    document.getElementById("cart-count").innerText = count;
}
