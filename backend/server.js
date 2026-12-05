const express = require("express");
const cors = require("cors");

const db = require("./db");

const bcrypt = require("bcrypt");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/register", async (req, res) => {

    const { name, phone, password } = req.body;

    // بررسی اطلاعات
    if (!name || !phone || !password) {
        return res.status(400).json({
            message: "لطفاً همه اطلاعات را وارد کنید."
        });
    }

    // بررسی شماره موبایل
    if (!/^09\d{9}$/.test(phone)) {
        return res.status(400).json({
            message: "شماره موبایل معتبر نیست."
        });
    }

    // بررسی رمز عبور
    if (password.length < 6) {
        return res.status(400).json({
            message: "رمز عبور باید حداقل ۶ کاراکتر باشد."
        });
    }

    try {

        // رمزنگاری رمز عبور
        const hashedPassword =
            await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users (name, phone, password)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [name, phone, hashedPassword],
            (err, result) => {

                if (err) {

                    if (err.code === "ER_DUP_ENTRY") {
                        return res.status(400).json({
                            message:
                                "این شماره موبایل قبلاً ثبت شده است."
                        });
                    }

                    console.error(err);

                    return res.status(500).json({
                        message: "خطا در ثبت کاربر."
                    });
                }

                res.status(201).json({
                    message:
                        "ثبت‌نام با موفقیت انجام شد.",
                    userId: result.insertId
                });

            }
        );

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
                "خطا در رمزنگاری رمز عبور."
        });
    }
});

app.post("/api/login", async (req, res) => {

    const { phone, password } = req.body;

    if (!phone || !password) {
        return res.status(400).json({
            message: "شماره موبایل و رمز عبور را وارد کنید."
        });
    }

    const sql = "SELECT * FROM users WHERE phone = ?";

    db.query(sql, [phone], async (err, results) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "خطا در ارتباط با دیتابیس."
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: "شماره موبایل یا رمز عبور اشتباه است."
            });
        }

        const user = results[0];

        try {

            const passwordMatch =
                await bcrypt.compare(password, user.password);

            if (!passwordMatch) {
                return res.status(401).json({
                    message: "شماره موبایل یا رمز عبور اشتباه است."
                });
            }

            res.json({
                message: "ورود با موفقیت انجام شد.",
                user: {
                    id: user.id,
                    name: user.name,
                    phone: user.phone
                }
            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: "خطا در بررسی رمز عبور."
            });
        }

    });

});

app.get("/", (req, res) => {
    res.send("Hadese Backend is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Hadese Backend running on port ${PORT}`);
});