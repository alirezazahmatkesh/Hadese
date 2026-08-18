// =========================================
// HADESE - AUTH
// =========================================

// =========================================
// ثبت نام
// =========================================
document.addEventListener(
    "DOMContentLoaded",
    function () {

        const registerForm =
            document.getElementById(
                "registerForm"
            );

        if (registerForm) {
            registerForm.addEventListener(
                "submit",
                function (event) {
                    event.preventDefault();

                    const name =
                        document
                        .getElementById(
                            "registerName"
                        )
                        .value
                        .trim();

                    const phone =
                        document
                        .getElementById(
                            "registerPhone"
                        )
                        .value
                        .trim();

                    const password =
                        document
                        .getElementById(
                            "registerPassword"
                        )
                        .value;

                    const password2 =
                        document
                        .getElementById(
                            "registerPassword2"
                        )
                        .value;

                    const message =
                        document.getElementById(
                            "registerMessage"
                        );

                    if (name.length < 3) {
                        message.textContent =
                            "نام را درست وارد کنید.";
                        return;
                    }

                    if (!/^09\d{9}$/.test(phone)) {
                        message.textContent =
                            "شماره موبایل معتبر نیست.";
                        return;
                    }

                    if (password.length < 6) {
                        message.textContent =
                            "رمز عبور باید حداقل ۶ کاراکتر باشد.";
                        return;
                    }

                    if (password !== password2) {
                        message.textContent =
                            "تکرار رمز عبور صحیح نیست.";
                        return;
                    }

                    const user = {
                        name: name,
                        phone: phone,
                        password: password
                    };

                    localStorage.setItem(
                        "hadeseUser",
                        JSON.stringify(user)
                    );

                    localStorage.setItem(
                        "hadeseLoggedIn",
                        "true"
                    );

                    message.textContent =
                        "ثبت نام با موفقیت انجام شد.";

                    setTimeout(
                        function () {
                            window.location.href =
                                "../index.html";
                        },
                        800
                    );
                }
            );
        }

        // =====================================
        // ورود
        // =====================================

        const loginForm =
            document.getElementById(
                "loginForm"
            );

        if (loginForm) {
            loginForm.addEventListener(
                "submit",
                function (event) {
                    event.preventDefault();

                    const phone =
                        document
                        .getElementById(
                            "loginPhone"
                        )
                        .value
                        .trim();

                    const password =
                        document
.getElementById(
                            "loginPassword"
                        )
                        .value;

                    const message =
                        document.getElementById(
                            "loginMessage"
                        );

                    const savedUser =
                        localStorage.getItem(
                            "hadeseUser"
                        );

                    if (!savedUser) {
                        message.textContent =
                            "ابتدا باید ثبت نام کنید.";
                        return;
                    }

                    const user =
                        JSON.parse(savedUser);

                    if (
                        phone !== user.phone ||
                        password !== user.password
                    ) {
                        message.textContent =
                            "شماره موبایل یا رمز عبور اشتباه است.";
                        return;
                    }

                    localStorage.setItem(
                        "hadeseLoggedIn",
                        "true"
                    );

                    message.textContent =
                        "ورود موفق بود.";

                    setTimeout(
                        function () {
                            window.location.href =
                                "../index.html";
                        },
                        800
                    );
                }
            );
        }
    }
);