// =========================================
// HADESE - SHOPPING CART
// =========================================

// گرفتن سبد خرید از LocalStorage
function getCart() {
    return JSON.parse(
        localStorage.getItem("hadeseCart")
    ) || [];
}

// ذخیره سبد خرید
function saveCart(cart) {
    localStorage.setItem(
        "hadeseCart",
        JSON.stringify(cart)
    );
}

// =========================================
// افزودن محصول به سبد خرید
// =========================================
function addToCart(productId) {
    const product =
        products.find(
            item => item.id === productId
        );
    if (!product) {
        console.error("Product not found:", productId);
        return;
    }

    let cart = getCart();

    // بررسی اینکه محصول قبلاً در سبد هست یا نه
    const existingProduct =
        cart.find(
            item => item.id === productId
        );

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    // ذخیره
    saveCart(cart);

    // بروزرسانی تعداد سبد
    updateCartCount();

    // نمایش پیام
    showCartMessage(
        `${product.name} به سبد خرید اضافه شد`
    );
}

// =========================================
// تعداد کل محصولات
// =========================================
function getCartCount() {
    const cart = getCart();
    return cart.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );
}

// =========================================
// بروزرسانی تعداد روی سبد خرید
// =========================================
function updateCartCount() {
    const count =
        getCartCount();

    const cartCount =
        document.getElementById("cartCount");

    const cartCountText =
        document.getElementById("cartCountText");

    if (cartCount) {
        cartCount.textContent =
            count.toLocaleString("fa-IR");
    }

    if (cartCountText) {
        cartCountText.textContent =
            count.toLocaleString("fa-IR");
    }
}

// =========================================
// حذف محصول از سبد
// =========================================
function removeFromCart(productId) {
    let cart = getCart();

    cart =
        cart.filter(
            item => item.id !== productId
        );

    saveCart(cart);

    updateCartCount();

    // اگر صفحه سبد خرید باز باشد
    if (typeof renderCart === "function") {
        renderCart();
    }
}

// =========================================
// افزایش تعداد
// =========================================
function increaseQuantity(productId) {
    let cart = getCart();

    const product =
        cart.find(
            item => item.id === productId
        );

    if (product) {
        product.quantity += 1;
    }

    saveCart(cart);

    updateCartCount();

    if (typeof renderCart === "function") {
        renderCart();
    }
}

// =========================================
// کاهش تعداد
// =========================================
function decreaseQuantity(productId) {
    let cart = getCart();

    const product =
        cart.find(
            item => item.id === productId
        );

    if (!product) return;

    if (product.quantity > 1) {
        product.quantity -= 1;
    } else {
        cart =
            cart.filter(
                item => item.id !== productId
            );
    }

    saveCart(cart);

    updateCartCount();

    if (typeof renderCart === "function") {
        renderCart();
    }
}

// =========================================
// خالی کردن کامل سبد
// =========================================
function clearCart() {
    localStorage.removeItem(
        "hadeseCart"
    );

    updateCartCount();

    if (typeof renderCart === "function") {
        renderCart();
    }
}

// =========================================
// محاسبه مبلغ کل
// =========================================
function getCartTotal() {
    const cart = getCart();

    return cart.reduce(
        (total, item) =>
            total +
            (item.price * item.quantity),
        0
    );
}

// =========================================
// فرمت قیمت
// =========================================
function formatCartPrice(price) {
    return new Intl.NumberFormat(
        "fa-IR"
    ).format(price) + " تومان";
}

// =========================================
// پیام اضافه شدن محصول
// =========================================
function showCartMessage(message) {
    let messageBox =
        document.getElementById(
            "cartMessage"
        );

    // اگر پیام قبلاً ساخته نشده
    if (!messageBox) {
        messageBox =
            document.createElement("div");
        messageBox.id =
            "cartMessage";
        messageBox.className =
            "cart-message";

        document.body.appendChild(
            messageBox
        );
    }

    messageBox.textContent =
        "✓ " + message;

    messageBox.classList.add(
        "show"
    );

    setTimeout(() => {
        messageBox.classList.remove(
            "show"
        );
    }, 2500);
}

// =========================================
// اجرای اولیه
// =========================================
document.addEventListener(
    "DOMContentLoaded",
    () => {
        updateCartCount();
    }
);