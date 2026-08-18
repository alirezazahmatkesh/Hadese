// =========================================
// HADESE - HEADER USER
// =========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const headerUser =
            document.getElementById(
                "headerUser"
            );

        if (!headerUser) return;


        const loggedIn =
            localStorage.getItem(
                "hadeseLoggedIn"
            );

        const savedUser =
            localStorage.getItem(
                "hadeseUser"
            );


        // =====================================
        // کاربر وارد شده
        // =====================================

        if (
            loggedIn === "true" &&
            savedUser
        ) {

            const user =
                JSON.parse(savedUser);


            headerUser.href =
                "pages/profile.html";


            headerUser.innerHTML = `

                <span class="action-icon">
                    👤
                </span>

                <div>

                    <small>
                        خوش آمدید
                    </small>

                    <strong>
                        ${user.name}
                    </strong>

                </div>

            `;

        }


        // =====================================
        // کاربر وارد نشده
        // =====================================

        else {

            headerUser.href =
                "pages/login.html";


            headerUser.innerHTML = `

                <span class="action-icon">
                    👤
                </span>

                <div>

                    <small>
                        ورود / ثبت‌نام
                    </small>

                    <strong>
                        حساب کاربری
                    </strong>

                </div>

            `;

        }

    }
);