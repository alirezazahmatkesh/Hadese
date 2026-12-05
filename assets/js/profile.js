// =========================================
// HADESE - PROFILE
// =========================================
document.addEventListener("DOMContentLoaded", function () {
    const loggedIn = localStorage.getItem("hadeseLoggedIn");

    // اگر وارد نشده        
    if (loggedIn !== "true") {
        window.location.href = "login.html";
        return;
    }

    const savedUser = localStorage.getItem("hadeseUser");

    if (!savedUser) {
        window.location.href = "login.html";
        return;
    }

    const user = JSON.parse(savedUser);

    // اطلاعات کاربر
    document.getElementById("profileName").textContent = user.name;

    document.getElementById("profilePhone").textContent = user.phone;

    document.getElementById("infoName").textContent = user.name;

    document.getElementById("infoPhone").textContent = user.phone;

    // =========================================
    // نمایش علاقه‌مندی‌های کاربر
    // =========================================
    const profileFavorites = document.getElementById("profileFavorites");

    const favoriteIds = JSON.parse(
        localStorage.getItem("hadeseFavorites")
    ) || [];

    const favoriteProducts = products.filter(product =>
        favoriteIds.includes(product.id)
    );

    if (favoriteProducts.length === 0) {

        profileFavorites.innerHTML = `
        <p>هنوز محصولی به علاقه‌مندی‌ها اضافه نشده است.</p>
    `;

    } else {

        profileFavorites.innerHTML = `
        <div class="profile-favorites-list">

            ${favoriteProducts.map(product => `
                <div class="profile-favorite-item">

                    <img
                        src="../${product.image}"
                        alt="${product.name}"
                        onerror="this.style.display='none'"
                    >

                    <div>
                        <strong>${product.name}</strong>
                        <p>${formatPrice(product.price)}</p>
                    </div>

                </div>
            `).join("")}

        </div>

        <p>
            تعداد علاقه‌مندی‌ها:
            ${favoriteProducts.length.toLocaleString("fa-IR")}
        </p>
    `;
    }
    // =========================================
    // نمایش سفارش‌های کاربر
    // =========================================
    const orders = JSON.parse(localStorage.getItem("hadeseOrders")) || [];

    const lastOrder = document.getElementById("lastOrder");

    if (orders.length === 0) {
        lastOrder.innerHTML = `
        <div class="empty-orders">
            📦
            <p>
                هنوز سفارشی ثبت نکرده‌اید.
            </p>
            <a href="shop.html">
                مشاهده فروشگاه
            </a>
        </div>
    `;
    } else {
        // جدیدترین سفارش اول نمایش داده شود 
        const sortedOrders = [...orders].reverse();

        lastOrder.innerHTML = sortedOrders.map(function (order) {
            const total = Number(order.total).toLocaleString("fa-IR");

            const itemCount = order.items.reduce(function (total, item) {
                return total + Number(item.quantity);
            }, 0);

            return `
                    <div class="profile-order-card">
                        <div class="order-card-header">
                            <strong>
                                سفارش ${order.id}
                            </strong>
                            <span>
                                ${order.date}
                            </span>
                        </div>

                        <div class="order-card-info">
                            <div>
                                <span>
                                    تعداد کالا
                                </span>
                                <strong>
                                    ${itemCount.toLocaleString("fa-IR")}
                                </strong>
                            </div>

                            <div>
                                <span>
                                    مبلغ 
                                </span>
                                <strong>
                                    ${total} تومان 
                                </strong>
                            </div>

                            <div>
                                <span>
                                    وضعیت
                                </span>
                                <strong class="order-status">
                                    ثبت شده
                                </strong>
                            </div>
                        </div>
                    </div>
                `;
        }).join("");
    }

    // خروج
    const logoutBtn = document.getElementById("logoutBtn");

    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("hadeseLoggedIn");

        window.location.href = "../index.html";
    });
});