
// =========================================
// HADESE - FAVORITES PAGE
// =========================================

// دریافت علاقه‌مندی‌ها
function getFavoriteProducts() {
    const favoriteIds = JSON.parse(
        localStorage.getItem("hadeseFavorites")
    ) || [];

    return products.filter(product =>
        favoriteIds.includes(product.id)
    );
}

// نمایش محصولات
function renderFavorites() {
    const container = document.getElementById("favoritesProducts");
    const emptyMessage = document.getElementById("favoritesEmpty");
    const count = document.getElementById("favoritesCount");

    if (!container) return;

    const favoriteProducts = getFavoriteProducts();

    count.textContent =
        favoriteProducts.length.toLocaleString("fa-IR") + " محصول";

    if (favoriteProducts.length === 0) {
        container.innerHTML = "";
        emptyMessage.style.display = "flex";
        return;
    }

    emptyMessage.style.display = "none";

    container.innerHTML = favoriteProducts.map(product => `
        <article class="favorite-card">

            <div class="favorite-card-image">
                <img
                    src="../${product.image}"
                    alt="${product.name}"
                    onerror="this.style.display='none'"
                >
            </div>

            <div class="favorite-card-info">

                <h3>
                    <a href="product.html?id=${product.id}">
                        ${product.name}
                    </a>
                </h3>

                <span class="favorite-category">
                    ${product.categoryName}
                </span>

                <strong class="favorite-price">
                    ${formatPrice(product.price)}
                </strong>

                <div class="favorite-actions">

                    <button
                        class="favorite-add-cart"
                        onclick="addToCart(${product.id})">
                        🛒 افزودن به سبد خرید
                    </button>

                    <button
                        class="favorite-remove"
                        onclick="removeFavorite(${product.id})">
                        ♥ حذف
                    </button>

                </div>

            </div>
        </article>
    `).join("");
}

// حذف از علاقه‌مندی‌ها
function removeFavorite(productId) {
    let favorites = JSON.parse(
        localStorage.getItem("hadeseFavorites")
    ) || [];

    favorites = favorites.filter(id => id !== productId);

    localStorage.setItem(
        "hadeseFavorites",
        JSON.stringify(favorites)
    );

    renderFavorites();
}

// اجرای صفحه
document.addEventListener("DOMContentLoaded", function () {
    renderFavorites();
});
