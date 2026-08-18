// =========================================// HADESE - CART PAGE// =========================================
function renderCart() {

    const cart = getCart();

    const cartItems = document.getElementById("cartItems");
    const cartLayout = document.getElementById("cartLayout");
    const emptyCart = document.getElementById("emptyCart");

    // اگر سبد خالی است    
    if (cart.length === 0) {

    cartLayout.style.display = "none";
    emptyCart.style.display = "flex";

    updateSummary();

    return;
}

// اگر سبد محصول دارد 
cartLayout.style.display = "grid";
emptyCart.style.display = "none";

cartItems.innerHTML = cart.map(function (item) {
    return `
                <div class="cart-item">
                <div class="cart-item-image">
                    <img
                        src="../${item.image}"
                        alt="${item.name}"
                    >
                </div>

                <div class="cart-item-info">
                    <span>
                        تجهیزات امنیتی 
                   </span>

                    <h3>
                        ${item.name}
                    </h3>

                    <strong>
                        ${formatCartPrice(item.price)}
                    </strong>
                </div>

                <div class="quantity-control">
                    <button
                        onclick="decreaseQuantity(${item.id})">
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="increaseQuantity(${item.id})">
                        +
                    </button>

                </div>
                <div class="cart-item-total">
                    ${formatCartPrice(item.price * item.quantity)}
                </div>

                <button
                    class="remove-item"
                    onclick="removeFromCart(${item.id})">
                    ×
                </button>

            </div>
        `;

}).join("");

updateSummary();

}

// =========================================// خلاصه سفارش// =========================================
function updateSummary() {
    const cart = getCart();
    const count = cart.reduce(function (total, item) { return total + item.quantity; }, 0);
    const total = getCartTotal();
    const summaryCount = document.getElementById("summaryCount");
    const summaryPrice = document.getElementById("summaryPrice");
    const summaryTotal = document.getElementById("summaryTotal");

    if (summaryCount) {
        summaryCount.textContent = count.toLocaleString("fa-IR");
    }

    if (summaryPrice) {
        summaryPrice.textContent = formatCartPrice(total);
    }

    if (summaryTotal) {
        summaryTotal.textContent = formatCartPrice(total);
    }
}

// =========================================// اجرای صفحه// =========================================
document.addEventListener("DOMContentLoaded", function () {
    renderCart();
    updateCartCount();
});