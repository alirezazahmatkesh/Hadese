// =========================================
// HADESE - SHOP
// =========================================
let filteredProducts = [...products];
let currentCategory = "all";
let currentSearch = "";
let minPrice = 0;
let maxPrice = Infinity;
let currentSort = "default";


// =========================================
// دریافت جستجو از آدرس صفحه
// =========================================
function loadSearchFromURL() {

    const params = new URLSearchParams(window.location.search);

    currentSearch = params.get("search") || "";

    const searchInput =
        document.getElementById("searchInput") ||
        document.getElementById("shopSearch");

    if (searchInput) {
        searchInput.value = currentSearch;
    }
}

// =========================================
// نمایش محصولات
// =========================================
function renderShopProducts() {
    const container =
        document.getElementById("shopProducts");
    const productCount =
        document.getElementById("productCount");
    const noProducts =
        document.getElementById("noProducts");

    if (!container) {
        return;
    }

    // فیلتر دسته‌بندی
    filteredProducts =
        products.filter(function (product) {
            const categoryMatch =
                currentCategory === "all" ||
                product.category === currentCategory;

            // جستجو
            const searchText =
                (
                    product.name +
                    " " +
                    product.categoryName +
                    " " +
                    product.brand
                ).toLowerCase();

            const searchMatch =
                searchText.includes(
                    currentSearch.toLowerCase()
                );

            // قیمت
            const priceMatch =
                product.price >= minPrice &&
                product.price <= maxPrice;

            return (
                categoryMatch &&
                searchMatch &&
                priceMatch
            );
        });

    // =====================================
    // مرتب‌سازی
    // =====================================
    if (currentSort === "cheap") {
        filteredProducts.sort(
            function (a, b) {
                return a.price - b.price;
            }
        );
    }

    else if (currentSort === "expensive") {
        filteredProducts.sort(
            function (a, b) {
                return b.price - a.price;
            }
        );
    }

    else if (currentSort === "discount") {
        filteredProducts.sort(
            function (a, b) {
                return b.discount - a.discount;
            }
        );
    }

    else if (currentSort === "rating") {
        filteredProducts.sort(
            function (a, b) {
                return b.rating - a.rating;
            }
        );
    }

    // =====================================
    // تعداد محصولات
    // =====================================
    productCount.textContent =
        filteredProducts.length.toLocaleString("fa-IR") +
        " محصول";

    // =====================================
    // محصولی وجود ندارد
    // =====================================
    if (filteredProducts.length === 0) {
        container.innerHTML = "";
        noProducts.style.display = "flex";
        return;
    }

    noProducts.style.display = "none";

    // =====================================
    // ساخت کارت‌ها
    // =====================================
    container.innerHTML =
        filteredProducts
            .map(function (product) {
                return createProductCard(product);
            })
            .join("");
}


// =========================================
// جستجو
// =========================================
function setupSearch() {

    const searchInput =
        document.getElementById("searchInput") ||
        document.getElementById("shopSearch");

    const searchButton =
        document.getElementById("searchBtn");

    if (!searchInput) return;

    // جستجوی زنده هنگام تایپ
    searchInput.addEventListener("input", function () {

        currentSearch = searchInput.value.trim();
        renderShopProducts();

    });

    // کلیک روی ذره‌بین
    if (searchButton) {
        searchButton.addEventListener("click", function () {

            currentSearch = searchInput.value.trim();
            renderShopProducts();

        });
    }

    // جستجو با Enter
    searchInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            currentSearch = searchInput.value.trim();
            renderShopProducts();

        }

    });
}

// =========================================
// دسته‌بندی
// =========================================
function setupCategories() {
    const categoryInputs =
        document.querySelectorAll(
            'input[name="category"]'
        );

    categoryInputs.forEach(
        function (input) {
            input.addEventListener(
                "change",
                function () {
                    currentCategory =
                        input.value;
                    renderShopProducts();
                }
            );
        }
    );
}

// =========================================
// فیلتر قیمت
// =========================================
function setupPriceFilter() {
    const minInput =
        document.getElementById("minPrice");
    const maxInput =
        document.getElementById("maxPrice");
    const button =
        document.getElementById(
            "priceFilterBtn"
        );

    button.addEventListener(
        "click",
        function () {
            minPrice =
                Number(minInput.value) || 0;
            maxPrice =
                Number(maxInput.value) ||
                Infinity;

            renderShopProducts();
        }
    );
}

// =========================================
// مرتب‌سازی
// =========================================
function setupSort() {
    const sortSelect =
        document.getElementById(
            "sortProducts"
        );

    sortSelect.addEventListener(
        "change",
        function () {
            currentSort =
                sortSelect.value;
            renderShopProducts();
        }
    );
}

// =========================================
// حذف فیلترها
// =========================================
function setupReset() {
    const resetButton =
        document.getElementById(
            "resetFilters"
        );

    resetButton.addEventListener(
        "click",
        function () {
            currentCategory = "all";
            currentSearch = "";
            minPrice = 0;
            maxPrice = Infinity;
            currentSort = "default";

            const searchInput =
                document.getElementById(
                    "shopSearch"
                );
            const minInput =
                document.getElementById(
                    "minPrice"
                );
            const maxInput =
                document.getElementById(
                    "maxPrice"
                );
            const sortSelect =
                document.getElementById(
                    "sortProducts"
                );

            searchInput.value = "";
            minInput.value = "";
            maxInput.value = "";
            sortSelect.value = "default";

            document.querySelector(
                'input[value="all"]'
            ).checked = true;

            renderShopProducts();
        }
    );
}

// =========================================
// شروع فروشگاه
// =========================================
document.addEventListener("DOMContentLoaded", function () {

    loadSearchFromURL();

    renderShopProducts();
    setupSearch();
    setupCategories();
    setupPriceFilter();
    setupSort();
    setupReset();
    updateCartCount();

});