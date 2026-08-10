const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "DIVYA13",
    database: "portfolio"
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed:", err);
    } else {
        console.log("Database Connected");
    }
});

// Contact Form API
app.post("/contact", (req, res) => {

    const { name, email, phone, message } = req.body;

    const sql = "INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, phone, message], (err, result) => {

        if (err) {
    console.error("MySQL Error:", err);
    return res.status(500).json({
        message: err.sqlMessage
    });
}

        res.status(200).json({
            message: "Message sent successfully!"
        });

    });

});

// Start Server
app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});