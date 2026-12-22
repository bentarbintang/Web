const express = require("express")
const mysql = require("mysql")
const app = express()
const cors = require("cors");

app.use(cors());

const database = mysql.createConnection({ //? connection ke database 
    host: "localhost",
    user: "root",
    password: "",
    database: "db_sport_wellness"
})

database.connect((err) => { //? ngecek connection database 
    if (err) throw err;
    console.log("Database Connected");
});

//? ambil semua data user
app.get("/api/v1/users", (req, res) => { //? method http get mengambil data pada alamat users, jika client yang mengakses halaman fungsi di dalamnya akan berjalan
    console.log("GET API USERS di REQUEST");
    database.query("SELECT * FROM users", (err, rows) => {
        if (err) throw err; //? jika error maka akan menghentikan program
        res.json({
            success: true, //? ngasih informasi apakah dia berhasil atau tidak mengambil datanya
            massage: "getting users data", //? kasih massage ketika berhasil
            data: rows, //? kasih data user
        });
    });
});

//? jalanin server di port 3001
app.listen(3001, () => {
    console.log("Server is running on port 3001");
});