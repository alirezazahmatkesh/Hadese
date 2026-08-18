// =========================================
// HADESE - PRODUCT PAGE
// =========================================

// محصول انتخاب شده
let currentProduct = null;

// تعداد
let productQuantity = 1;

// =========================================
// دریافت ID از URL
// =========================================
function getProductId() {
    const params =
        new URLSearchParams(
            window.location.search
        );
    return Number(
        params.get("id")
    );
}

// =========================================
// پیدا کردن محصول
// =========================================
function findProduct() {
    const productId =
        getProductId();
    return products.find(
        function (product) {
            return product.id === productId;
        }
    );
}

// =========================================
// نمایش محصول
// =========================================
function renderProduct() {
    currentProduct =
        findProduct();

    const container =
        document.getElementById(
            "productDetail"
        );

    if (!currentProduct) {
        container.innerHTML = `
            <div class="product-not-found">
                <div>
                    🔍
                </div>
                <h2>
                    محصول پیدا نشد
                </h2>
                <p>
                    محصول موردنظر وجود ندارد.
                </p>
                <a
                    href="shop.html"
                    class="btn btn-primary">
                    بازگشت به فروشگاه
                </a>
            </div>
        `;
        return;
    }

    // عنوان صفحه
    document.title =
        currentProduct.name +
        " | Hadese";

    // breadcrumb
    document.getElementById(
        "breadcrumbProduct"
    ).textContent =
        currentProduct.name;

    // اطلاعات محصول
    container.innerHTML = `
        <!-- IMAGE -->
        <div class="product-gallery">
            <div class="product-main-image">
                ${currentProduct.discount > 0
            ? `
                            <span class="product-discount">
                                ${currentProduct.discount}٪ تخفیف
                            </span>
                          `
            : ""
        }
                <img
                    src="../${currentProduct.image}"
                    alt="${currentProduct.name}"
                >
            </div>
        </div>

        <!-- INFO -->
        <div class="product-detail-info">
            <span class="product-detail-category">
                ${currentProduct.categoryName}
            </span>

            <h1>
                ${currentProduct.name}
            </h1>

            <div class="detail-rating">
                <span>
                    ★
                </span>
                ${currentProduct.rating}
                <small>
                    امتیاز کاربران
                </small>
            </div>

            <div class="detail-price">
                ${currentProduct.oldPrice
            ? `
                            <del>
                                ${formatPrice(
                currentProduct.oldPrice
            )}
                            </del>
                          `
            : ""
        }
                <strong>
                    ${formatPrice(
            currentProduct.price
        )}
                </strong>
            </div>

            <div class="stock-status">
                <span>
                    ✓
                </span>
                موجود در انبار
            </div>

            <div class="product-short-description">
                ${currentProduct.description}
            </div>

            <!-- QUANTITY -->
            <div class="product-buy-row">
                <div class="product-quantity">
                    <button
                        type="button"
                        onclick="decreaseProductQuantity()">
                        −
                    </button>
                    <span id="productQuantity">
                        ۱
                    </span>
                    <button
                        type="button"
                        onclick="increaseProductQuantity()">
                        +
                    </button>
                </div>

                <button
                    class="product-add-cart"
                    onclick="addCurrentProductToCart()">
                    🛒 افزودن به سبد خرید
                </button>
            </div>

            <div class="product-features">
                <div>
                    🚚
                    ارسال سریع
                </div>
                <div>
                    🛡️
                    ضمانت اصالت کالا
                </div>
                <div>
                    🔒
                    خرید امن
                </div>
            </div>
        </div>
    `;

    renderDescription();
    renderRelatedProducts();
}

// =========================================
// توضیحات
// =========================================
function renderDescription() {
    const box =
        document.getElementById(
            "productDescriptionBox"
        );

    box.innerHTML = `
        <h2>
            معرفی محصول
        </h2>
        <p>
            ${currentProduct.description}
        </p>
        <div class="specifications">
            <div>
                <span>
                    برند
                </span>
                <strong>
                    ${currentProduct.brand}
                </strong>
            </div>

            <div>
                <span>
                    دسته‌بندی
                </span>
                <strong>
                    ${currentProduct.categoryName}
                </strong>
            </div>

            <div>
                <span>
                    امتیاز
                </span>
                <strong>
                    ⭐ ${currentProduct.rating}
                </strong>
            </div>

            <div>
                <span>
                    وضعیت
                </span>
                <strong>
                    موجود
                </strong>
            </div>
        </div>
    `;
}

// =========================================
// محصولات مرتبط
// =========================================
function renderRelatedProducts() {
    const container =
        document.getElementById(
            "relatedProducts"
        );

    const related =
        products
            .filter(function (product) {
                return (
                    product.category ===
                    currentProduct.category &&
                    product.id !==
                    currentProduct.id
                );
            })
            .slice(0, 3);

    container.innerHTML =
        related
            .map(function (product) {
                return createProductCard(product);
            })
            .join("");
}

// =========================================
// افزایش تعداد
// =========================================
function increaseProductQuantity() {
    productQuantity++;
    document.getElementById(
        "productQuantity"
    ).textContent =
        productQuantity.toLocaleString("fa-IR");
}

// =========================================
// کاهش تعداد
// =========================================
function decreaseProductQuantity() {
    if (productQuantity <= 1) {
        return;
    }
    productQuantity--;
    document.getElementById(
        "productQuantity"
    ).textContent =
        productQuantity.toLocaleString("fa-IR");
}

// =========================================
// افزودن محصول به سبد
// =========================================
function addCurrentProductToCart() {
    if (!currentProduct) {
        return;
    }

    for (
        let i = 0;
        i < productQuantity;
        i++
    ) {
        addToCart(
            currentProduct.id
        );
    }

    productQuantity = 1;
    document.getElementById(
        "productQuantity"
    ).textContent = "۱";
}

// =========================================
// شروع
// =========================================
document.addEventListener(
    "DOMContentLoaded",
    function () {
        renderProduct();
        updateCartCount();
    }
);