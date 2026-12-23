const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
// Konfigurasi koneksi ke database MySQL db_sport_wellness
const database = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_sport_wellness",
});

database.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
        return;
    }
    console.log("Database Connected");
});

// Helper untuk menjalankan query SELECT dan mengirim respons JSON yang seragam
function sendQueryResult(res, sql, message) {
    database.query(sql, (err, rows) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message,
                data: [],
            });
        }
        return res.json({
            success: true,
            message,
            data: rows,
        });
    });
}

//? Ambil semua data user
app.get("/api/v1/users", (req, res) => {
    sendQueryResult(res, "SELECT * FROM users ORDER BY id ASC", "getting users data");
});

//? Ambil semua data alat olahraga dari tabel equipment
app.get("/api/v1/equipment", (req, res) => {
    sendQueryResult(res, "SELECT * FROM equipment ORDER BY id ASC", "getting equipment data");
});

//? Ambil semua data rekomendasi makanan dari tabel nutrition_foods
app.get("/api/v1/foods", (req, res) => {
    sendQueryResult(res, "SELECT * FROM nutrition_foods ORDER BY id ASC", "getting foods data");
});

//? Ambil semua data program latihan dari tabel workouts
app.get("/api/v1/workouts", (req, res) => {
    sendQueryResult(res, "SELECT * FROM workouts ORDER BY id ASC", "getting workouts data");
});

//? Jalankan server di port 3001
app.listen(3001, () => {
    console.log("Server is running on port 3001");
});