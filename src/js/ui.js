// Load Product List
function loadProducts() {
    const productList = document.getElementById("product-list");

    products.forEach(p => {
        productList.innerHTML += `
        <div class="bg-white p-4 shadow rounded-lg transform transition-all duration-200 hover:shadow-xl hover:-translate-y-1 group">
            <div class="overflow-hidden rounded-md">
                    <img src="${p.image}" class="product-img max-h-full w-auto object-contain transform transition-transform duration-300 group-hover:scale-105">
            </div>
            <h3 class="text-lg font-bold mt-2">${p.name}</h3>
            <p class="text-gray-600 text-sm">${p.description}</p>
            <p class="text-blue-600 text-xl font-bold mt-2">$${p.price}</p>
            <button onclick="addToCart(${p.id})"
                class="mt-3 bg-blue-600 text-white w-full py-2 rounded-md transition transform duration-150 hover:bg-blue-700 hover:scale-105 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-300">
                Add to Cart
            </button>
        </div>`;
    });
}

// Load cart items
function updateCartUI() {
    const cartSection = document.getElementById("cart-section");
    const cartTable = document.getElementById("cart-items");
    const grandTotal = document.getElementById("grand-total");

    cartTable.innerHTML = "";

    if (cart.length === 0) {
        cartTable.innerHTML = `
        <tr>
            <td colspan="5" class="p-6 text-center text-gray-600">Your cart is empty</td>
        </tr>`;
        grandTotal.innerText = "0.00";
        updateCartCount();
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartTable.innerHTML += `
        <tr class="border-b">
            <td class="p-3">${item.name}</td>
            <td class="p-3">$${item.price}</td>
            <td class="p-3">
                <input type="number" min="1"
                    value="${item.quantity}"
                    onchange="updateQuantity(${item.id}, this.value)"
                    class="w-16 border rounded p-1 text-center">
            </td>
            <td class="p-3">$${itemTotal.toFixed(2)}</td>
            <td class="p-3">
                <button onclick="removeItem(${item.id})"
                    class="bg-red-500 text-white px-3 py-1 rounded">X</button>
            </td>
        </tr>`;
    });

    grandTotal.innerText = total.toFixed(2);
    updateCartCount();

    // Promo handling: display discounted total if a promo is applied
    const promoMsgEl = document.getElementById('promo-message');
    const promoInput = document.getElementById('promo-code');
    const promoBtn = document.getElementById('apply-promo');
    if (typeof getPromo === 'function') {
        const currentPromo = getPromo();
        if (currentPromo && currentPromo.applied) {
            const discountAmount = total * currentPromo.discount;
            const discountedTotal = total - discountAmount;
            grandTotal.innerText = discountedTotal.toFixed(2);
            if (promoMsgEl) {
                promoMsgEl.innerText = `Code '${currentPromo.code}' applied — ${Math.round(currentPromo.discount*100)}% off`;
                promoMsgEl.classList.remove('text-red-600');
                promoMsgEl.classList.add('text-green-600');
            }
            if (promoInput) promoInput.disabled = true;
            if (promoBtn) promoBtn.disabled = true;
            // show remove button so user can unapply and edit the code
            const removeBtn = document.getElementById('remove-promo');
            if (removeBtn) removeBtn.classList.remove('hidden');
        } else {
            // no promo applied
            if (promoMsgEl) {
                // clear any previous message
                promoMsgEl.innerText = '';
                promoMsgEl.classList.remove('text-green-600');
                promoMsgEl.classList.add('text-red-600');
            }
            if (promoInput) promoInput.disabled = false;
            if (promoBtn) promoBtn.disabled = false;
            const removeBtn = document.getElementById('remove-promo');
            if (removeBtn) removeBtn.classList.add('hidden');
        }
    }
}

// Show/hide cart section (inline)
document.getElementById('cart-btn').addEventListener('click', () => {
    updateCartUI();
    document.getElementById('cart-section').classList.toggle('hidden');
});

document.getElementById('clear-cart').addEventListener('click', () => { clearCart(); updateCartUI(); });

// Initialize
loadProducts();

// Promo apply handler
const applyBtn = document.getElementById('apply-promo');
if (applyBtn) {
    applyBtn.addEventListener('click', () => {
        const code = document.getElementById('promo-code')?.value || '';
        if (typeof applyPromoCode === 'function') {
            const res = applyPromoCode(code);
            const promoMsgEl = document.getElementById('promo-message');
            if (res.success) {
                if (promoMsgEl) {
                    promoMsgEl.innerText = res.message;
                    promoMsgEl.classList.remove('text-red-600');
                    promoMsgEl.classList.add('text-green-600');
                }
                updateCartUI();
            } else {
                if (promoMsgEl) {
                    promoMsgEl.innerText = res.message || 'Invalid Promo Code';
                    promoMsgEl.classList.remove('text-green-600');
                    promoMsgEl.classList.add('text-red-600');
                }
            }
        }
    });
}

// Remove promo handler (unapply)
const removeBtn = document.getElementById('remove-promo');
if (removeBtn) {
    removeBtn.addEventListener('click', () => {
        if (typeof removePromo === 'function') {
            removePromo();
            const promoMsgEl = document.getElementById('promo-message');
            if (promoMsgEl) {
                promoMsgEl.innerText = '';
                promoMsgEl.classList.remove('text-green-600');
                promoMsgEl.classList.add('text-red-600');
            }
            const promoInput = document.getElementById('promo-code');
            const promoApply = document.getElementById('apply-promo');
            if (promoInput) {
                promoInput.disabled = false;
                promoInput.value = '';
            }
            if (promoApply) promoApply.disabled = false;
            removeBtn.classList.add('hidden');
            updateCartUI();
        }
    });
}
