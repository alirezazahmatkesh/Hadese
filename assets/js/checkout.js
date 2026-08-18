// =========================================
// HADESE - CHECKOUT
// =========================================
const EXPRESS_PRICE = 150000;

// =========================================
// نمایش خلاصه سفارش
// =========================================
function renderCheckout() {
    const cart = getCart();
    const itemsContainer =
        document.getElementById("checkoutItems");
    const countElement =
        document.getElementById("checkoutCount");
    const priceElement =
        document.getElementById("checkoutPrice");

    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div class="checkout-empty">
                🛒
                <p>
                    سبد خرید شما خالی است.
                </p>
                <a href="shop.html">
                    بازگشت به فروشگاه
                </a>
            </div>
        `;
        return;
    }

    itemsContainer.innerHTML =
        cart.map(function (item) {
            return `
                <div class="checkout-item">
                    <div class="checkout-item-image">
                        <img
                            src="../${item.image}"
                            alt="${item.name}"
                        >
                    </div>
                    <div>
                        <strong>
                            ${item.name}
                        </strong>
                        <span>
                            ${item.quantity} عدد
                        </span>
                    </div>
                    <b>
                        ${formatCartPrice(
                item.price *
                item.quantity
            )}
                    </b>
                </div>
            `;
        }).join("");

    const count =
        cart.reduce(
            function (total, item) {
                return total + item.quantity;
            },
            0
        );

    const price =
        getCartTotal();

    countElement.textContent =
        count.toLocaleString("fa-IR");

    priceElement.textContent =
        formatCartPrice(price);

    updateCheckoutTotal();
}

// =========================================
// محاسبه مبلغ نهایی
// =========================================
function updateCheckoutTotal() {
    const cartTotal =
        getCartTotal();

    const shipping =
        document.querySelector(
            'input[name="shipping"]:checked'
        );

    let shippingPrice = 0;

    if (
        shipping &&
        shipping.value === "express"
    ) {
        shippingPrice =
            EXPRESS_PRICE;
    }

    const shippingElement =
        document.getElementById(
            "shippingPrice"
        );

    const totalElement =
        document.getElementById(
            "checkoutTotal"
        );

    shippingElement.textContent =
        shippingPrice === 0
            ? "رایگان"
            : formatCartPrice(shippingPrice);

    totalElement.textContent =
        formatCartPrice(
            cartTotal + shippingPrice
        );
}

// =========================================
// اعتبارسنجی
// =========================================
function validateCheckout() {
    let valid = true;

    const name =
        document.getElementById("fullName");

    const phone =
        document.getElementById("phone");

    const province =
        document.getElementById("province");

    const address =
        document.getElementById("address");

    const postalCode =
        document.getElementById("postalCode");

    const nameError =
        document.getElementById("nameError");

    const phoneError =
        document.getElementById("phoneError");

    nameError.textContent = "";
    phoneError.textContent = "";

    if (name.value.trim().length < 3) {
        nameError.textContent =
            "نام و نام خانوادگی را وارد کنید.";
        valid = false;
    }

    const phoneRegex =
        /^09\d{9}$/;

    if (
        !phoneRegex.test(
            phone.value.trim()
        )
    ) {
        phoneError.textContent =
            "شماره موبایل معتبر وارد کنید.";
        valid = false;
    }

    if (province.value === "") {
        alert(
            "لطفاً استان را انتخاب کنید."
        );
        valid = false;
    }

    if (address.value.trim().length < 10) {
        alert(
            "لطفاً آدرس کامل را وارد کنید."
        );
        valid = false;
    }

    if (
        postalCode.value.trim().length !== 10
    ) {
        alert(
            "کد پستی باید ۱۰ رقم باشد."
        );
        valid = false;
    }

    return valid;
}

// =========================================
// ثبت سفارش
// =========================================
function submitOrder() {
    const cart = getCart();

    if (cart.length === 0) {
        alert(
            "سبد خرید شما خالی است."
        );
        return;
    }

    if (!validateCheckout()) {
        return;
    }

    const shipping =
        document.querySelector(
            'input[name="shipping"]:checked'
        );

    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        );

    const order = {
        id:
            "HD" +
            Date.now(),
        date:
            new Date().toLocaleString(
                "fa-IR"
            ),
        customer: {
            name:
                document.getElementById(
                    "fullName"
                ).value.trim(),
            phone:
                document.getElementById(
                    "phone"
                ).value.trim(),
            province:
                document.getElementById(
                    "province"
                ).value,
            address:
                document.getElementById(
                    "address"
                ).value.trim(),
            postalCode:
                document.getElementById(
                    "postalCode"
                ).value.trim()
        },
        items: cart,
        shipping:
            shipping.value,
        payment:
            payment.value,
        total:
            getFinalCheckoutTotal()
    };

    // =========================================
    // ذخیره سفارش در لیست سفارش‌های کاربر
    // =========================================

    let orders = JSON.parse(
        localStorage.getItem("hadeseOrders")
    ) || [];


    // اضافه کردن سفارش جدید
    orders.push(order);


    // ذخیره همه سفارش‌ها
    localStorage.setItem(
        "hadeseOrders",
        JSON.stringify(orders)
    );


    // برای سازگاری با بخش قبلی
    localStorage.setItem(
        "hadeseLastOrder",
        JSON.stringify(order)
    );

    //خالی کردن سبد خرید
    clearCart();

    //رفتن به صفحه سفارش موفق
    window.location.href =
        "order-success.html";
}

// =========================================
// مبلغ نهایی
// =========================================
function getFinalCheckoutTotal() {
    const shipping =
        document.querySelector(
            'input[name="shipping"]:checked'
        );

    let shippingPrice = 0;

    if (
        shipping &&
        shipping.value === "express"
    ) {
        shippingPrice =
            EXPRESS_PRICE;
    }

    return getCartTotal() +
        shippingPrice;
}

// =========================================
// شروع
// =========================================
document.addEventListener(
    "DOMContentLoaded",
    function () {
        renderCheckout();
        updateCartCount();

        const shippingOptions =
            document.querySelectorAll(
                'input[name="shipping"]'
            );

        shippingOptions.forEach(
            function (option) {
                option.addEventListener(
                    "change",
                    updateCheckoutTotal
                );
            }
        );

        document
            .getElementById("submitOrder")
            .addEventListener(
                "click",
                submitOrder
            );
    }
);