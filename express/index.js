import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const app = express();
const PORT=3001;
app.use(cors());
app.use(express.json()); // parse JSON body

// app.get('/',(req,res)=>{
//     res.send("started")
// })

// 1️⃣ connect to MySQL
const db = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "sr@0407",
  database: "Userinfo",
});
console.log("databbase connected succesfully")

// we need to create db
// await db.execute(`create database Userinfo`)
// console.log( await db.execute("show databases"));

// 2️⃣ create table if not exists
// await db.execute(`
//   CREATE TABLE IF NOT EXISTS usi (
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     name VARCHAR(100),
//     email VARCHAR(100)
//   )
// `);

// 3️⃣ route to insert data
app.post("/api/users", async (req, res) => {
  const { name, email } = req.body;

  try {
    await db.execute("INSERT INTO usi (name, email) VALUES (?, ?)", [name, email]);
    res.json({ message: "User added successfully!" });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: "Failed to insert user" });
  }
});

app.listen(3001, () => console.log("✅ Server running on http://localhost:3001"));
