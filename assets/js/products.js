// =========================================
// HADESE - PRODUCTS DATA
// =========================================
const products = [
    {
        id: 1,
        name: "دوربین مداربسته دام 5 مگاپیکسل",
        category: "camera",
        categoryName: "دوربین مداربسته",
        brand: "Hadese",
        price: 3500000,
        oldPrice: 3900000,
        discount: 10,
        rating: 4.8,
        image: "assets/images/cameras/dome-camera.jpg",
        description: "دوربین دام 5 مگاپیکسل مناسب برای محیط‌های داخلی و تجاری."
    },
    {
        id: 2,
        name: "دوربین مداربسته بولت 5 مگاپیکسل",
        category: "camera",
        categoryName: "دوربین مداربسته",
        brand: "Hadese",
        price: 4200000,
        oldPrice: 4700000,
        discount: 11,
        rating: 4.7,
        image: "assets/images/cameras/bullet-camera.jpg",
        description: "دوربین بولت مقاوم مناسب محیط‌های بیرونی."
    },
    {
        id: 3,
        name: "دوربین اسپید دام چرخشی",
        category: "camera",
        categoryName: "دوربین مداربسته",
        brand: "Hadese",
        price: 7800000,
        oldPrice: 8500000,
        discount: 8,
        rating: 4.9,
        image: "assets/images/cameras/speed-dome.jpg",
        description: "دوربین اسپید دام با قابلیت چرخش و زوم."
    },
    {
        id: 4,
        name: "دستگاه DVR هشت کانال",
        category: "dvr",
        categoryName: "DVR / NVR",
        brand: "Hadese",
        price: 5600000,
        oldPrice: 6200000,
        discount: 10,
        rating: 4.6,
        image: "assets/images/dvr/dvr-8ch.jpg",
        description: "دستگاه DVR هشت کانال مناسب سیستم‌های نظارتی کوچک و متوسط."
    },
    {
        id: 5,
        name: "دستگاه NVR شانزده کانال",
        category: "nvr",
        categoryName: "DVR / NVR",
        brand: "Hadese",
        price: 8900000,
        oldPrice: 9500000,
        discount: 6,
        rating: 4.8,
        image: "assets/images/nvr/nvr-16ch.jpg",
        description: "دستگاه NVR شانزده کانال مناسب سیستم‌های تحت شبکه."
    },
    {
        id: 6,
        name: "هارد مخصوص دوربین مداربسته 2TB",
        category: "hard",
        categoryName: "هارد دوربین",
        brand: "Hadese",
        price: 4900000,
        oldPrice: 5300000,
        discount: 7,
        rating: 4.5,
        image: "assets/images/accessories/hard-2tb.jpg",
        description: "هارد مناسب ذخیره‌سازی تصاویر دوربین مداربسته."
    },
    {
        id: 7,
        name: "سوئیچ شبکه 8 پورت",
        category: "network",
        categoryName: "تجهیزات شبکه",
        brand: "Hadese",
        price: 2800000,
        oldPrice: 3100000,
        discount: 9,
        rating: 4.4,
        image: "assets/images/accessories/network-switch.jpg",
        description: "سوئیچ شبکه هشت پورت مناسب سیستم‌های نظارتی."
    },
    {
        id: 8,
        name: "کابل شبکه CAT6",
        category: "cable",
        categoryName: "کابل و اتصالات",
        brand: "Hadese",
        price: 1250000,
        oldPrice: 1400000,
        discount: 10,
        rating: 4.6,
        image: "assets/images/accessories/cat6.jpg",
        description: "کابل شبکه CAT6 مناسب انتقال داده و سیستم‌های نظارتی."
    }
];

// =========================================
// تبدیل قیمت به تومان
// =========================================
function formatPrice(price) {
    return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
}

// =========================================
// ساخت کارت محصول
// =========================================
function createProductCard(product) {

    const isShopPage = window.location.pathname.includes("/pages/");
    const productUrl = isShopPage
        ? "product.html?id=" + product.id
        : "pages/product.html?id=" + product.id;

    const imageSrc = window.location.pathname.includes("/pages/")
        ? "../" + product.image
        : product.image;

    return `
        <article class="product-card">
            <div class="product-image">
                ${product.discount > 0
            ?
            `<span class="discount">
                        ${product.discount}٪-
                    </span>`
            :
            ""
        }
                <button
    class="favorite-btn ${getFavorites().includes(product.id) ? "active" : ""}"
    onclick="toggleFavorite(${product.id})">
    ${getFavorites().includes(product.id) ? "♥" : "♡"}
</button>
                
<img src="${imageSrc}" alt="${product.name}" onerror="this.style.display='none'">

            </div>

            <div class="product-info">
                <span class="product-category">
                    ${product.categoryName}
                </span>

                <h3 class="product-name">
                    <a href="${productUrl}">${product.name}</a>
                </h3>

                <div class="product-rating">
                    <span>
                        ★
                    </span>
                    ${product.rating}
                </div>

                <div class="product-price">
                    <div>
                        ${product.oldPrice
            ?
            `<del>
                                ${formatPrice(product.oldPrice)}
                            </del>`
            :
            ""
        }
                        <strong>
                            ${formatPrice(product.price)}
                        </strong>
                    </div>
                </div>

                <button
                    class="add-cart-btn"
                    onclick="addToCart(${product.id})">
                    🛒 افزودن به سبد خرید
                </button>
            </div>
        </article>
    `;
}

// =========================================
// نمایش محصولات صفحه اصلی
// =========================================
function displayHomeProducts() {
    const container =
        document.getElementById("homeProducts");
    if (!container) return;
    const popularProducts =
        products.slice(0, 4);
    container.innerHTML =
        popularProducts
            .map(product => createProductCard(product))
            .join("");
}

// =========================================
// علاقه‌مندی
// =========================================

// =========================================
// علاقه‌مندی‌ها
// =========================================
function getFavorites() {
    return JSON.parse(
        localStorage.getItem("hadeseFavorites")
    ) || [];
}

function toggleFavorite(productId) {
    let favorites = getFavorites();

    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
    } else {
        favorites.push(productId);
    }

    localStorage.setItem(
        "hadeseFavorites",
        JSON.stringify(favorites)
    );

    // به‌روزرسانی ظاهر قلب‌ها
    document.querySelectorAll(".favorite-btn").forEach(button => {
        const id = Number(
            button.getAttribute("onclick").match(/\d+/)[0]
        );

        if (id === productId) {
            button.classList.toggle(
                "active",
                favorites.includes(productId)
            );

            button.innerHTML = favorites.includes(productId) ? "♥" : "♡";
        }
    });
}


// =========================================
// اجرای محصولات
// =========================================
displayHomeProducts();