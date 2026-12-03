const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "hadese_db",
    port: 3307
});

db.connect((err) => {
    if (err) {
        console.error("خطا در اتصال به دیتابیس:", err);
        return;
    }

    console.log("MySQL connected successfully!");
});

module.exports = db;