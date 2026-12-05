// =========================================
// HADESE - AUTH
// =========================================
//console.log("AUTH.JS LOADED");
// =========================================
// ثبت نام
// =========================================
document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            //console.log("REGISTER FORM SUBMITTED");

            const name = document
                .getElementById("registerName")
                .value
                .trim();

            const phone = document
                .getElementById("registerPhone")
                .value
                .trim();

            const password = document
                .getElementById("registerPassword")
                .value;

            const password2 = document
                .getElementById("registerPassword2")
                .value;

            const message = document.getElementById("registerMessage");


            // بررسی نام
            if (name.length < 3) {
                message.textContent =
                    "نام را درست وارد کنید.";
                return;
            }


            // بررسی شماره موبایل
            if (!/^09\d{9}$/.test(phone)) {
                message.textContent =
                    "شماره موبایل معتبر نیست.";
                return;
            }


            // بررسی رمز عبور
            if (password.length < 6) {
                message.textContent =
                    "رمز عبور باید حداقل ۶ کاراکتر باشد.";
                return;
            }


            // بررسی تکرار رمز
            if (password !== password2) {
                message.textContent =
                    "تکرار رمز عبور صحیح نیست.";
                return;
            }


            // ارسال اطلاعات به بک‌اند
            try {

                message.textContent =
                    "در حال ثبت نام...";

                //console.log("REGISTER FORM SUBMITTED");


                const response = await fetch(
                    "https://hadese-backend.onrender.com/api/register",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            name: name,
                            phone: phone,
                            password: password
                        })
                    }
                );


                const data = await response.json();


                // اگر ثبت نام ناموفق بود
                if (!response.ok) {

                    message.textContent =
                        data.message || "ثبت نام انجام نشد.";

                    return;
                }


                // ثبت نام موفق
                message.textContent =
                    "ثبت نام با موفقیت انجام شد.";


                setTimeout(function () {

                    window.location.href =
                        "../index.html";

                }, 1000);


            } catch (error) {

                console.error(error);

                message.textContent =
                    "ارتباط با سرور برقرار نشد.";
            }

        });
    }

    // =====================================
    // ورود
    // =====================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const phone = document
                .getElementById("loginPhone")
                .value
                .trim();

            const password = document
                .getElementById("loginPassword")
                .value;

            const message = document.getElementById("loginMessage");

            if (!/^09\d{9}$/.test(phone)) {
                message.textContent = "شماره موبایل معتبر نیست.";
                return;
            }

            if (!password) {
                message.textContent = "رمز عبور را وارد کنید.";
                return;
            }

            try {

                message.textContent = "در حال ورود...";

                const response = await fetch(
                    "https://hadese-backend.onrender.com/api/login",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            phone: phone,
                            password: password
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    message.textContent =
                        data.message || "ورود انجام نشد.";
                    return;
                }

                // ذخیره اطلاعات کاربر بدون ذخیره رمز عبور
                localStorage.setItem(
                    "hadeseUser",
                    JSON.stringify(data.user)
                );

                localStorage.setItem(
                    "hadeseLoggedIn",
                    "true"
                );

                message.textContent =
                    "ورود با موفقیت انجام شد.";

                setTimeout(function () {

                    window.location.href =
                        "../index.html";

                }, 1000);

            } catch (error) {

                console.error(error);

                message.textContent =
                    "ارتباط با سرور برقرار نشد.";
            }

        });

    }
});