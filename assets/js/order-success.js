document.addEventListener("DOMContentLoaded", function () {

    const savedOrder = localStorage.getItem("hadeseLastOrder");

    const card = document.querySelector(".success-card");

    // اگر سفارش پیدا نشد    
    if (!savedOrder) {
    card.innerHTML = `
            <div class="success-icon">
                !            
            </div>

            <h1>
                سفارشی پیدا نشد 
            </h1>

            <p>
                اطلاعات سفارش در مرورگر پیدا نشد.
            </p>

            <div class="success-actions">

                <a
                    href="shop.html"
                    class="success-btn primary">
                    بازگشت به فروشگاه
                </a>
                
            </div>
        `;
    return;
}

    const order = JSON.parse(savedOrder);

// شماره سفارش
document.getElementById("orderNumber").textContent = order.id;

// تاریخ
document.getElementById("orderDate").textContent = order.date;

// مبلغ
document.getElementById("orderTotal").textContent = Number(order.total).toLocaleString("fa-IR") + " تومان";

// روش پرداخت
document.getElementById("paymentMethod").textContent = order.payment === "online" ? "پرداخت آنلاین" : "پرداخت در محل";

// روش ارسال
document.getElementById("shippingMethod").textContent = order.shipping === "express" ? "ارسال سریع" : "ارسال عادی";

// نام مشتری
document.getElementById("customerName").textContent = "👤 " + order.customer.name;

// شماره موبایل
document.getElementById("customerPhone").textContent = "📞 " + order.customer.phone;

// آدرس
document.getElementById("customerAddress").textContent = "📍 " + order.customer.province + " - " + order.customer.address;
});