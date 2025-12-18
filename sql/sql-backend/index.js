const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

// MySQL connection (to existing database 'cse')
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "password1234", // <-- change to your MySQL root password
  database: "cse",           // <-- directly use your existing database
  port: 3306
});

// Test the connection
db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection error:", err.message);
  } else {
    console.log("✅ Connected to MySQL database 'cse'");
  }
});

// Express route
app.get("/", (req, res) => {
  res.send("Server connected to MySQL database 'cse'.");
});

app.get("/users", (req, res) => {
  const query = "SELECT * FROM users"; // Assuming there's a 'users' table in 'cse' database
  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Error fetching users:", err.message);
      return res.status(500).json({ error: "Database query error" });
    }
    res.json(results);
  });
});
app.post("/users", (req, res) => {
  const { name, email } = req.body;
  const query = "INSERT INTO users (name, email) VALUES (?, ?)";
  db.query(query, [name, email], (err, results) => {
    if (err) {
      console.error("❌ Error adding user:", err.message);
      return res.status(500).json({ error: "Database insert error" });
    }
    res.status(201).json({ message: "User added", userId: results.insertId });
  });
});

app.put("/users/:id", (req, res) => {
  const userId = req.params.id;
  const { name, email } = req.body;
  const query = "UPDATE users SET name = ?, email = ? WHERE id = ?";
  db.query(query, [name, email, userId], (err, results) => {
    if (err) {
      console.error("❌ Error updating user:", err.message);
      return res.status(500).json({ error: "Database update error" });
    }
    res.json({ message: "User updated" });
  });
});

app.delete("/users/:id", (req, res) => {
  try {
    const {id} = req.params;
    const [result] = db.query("DELETE FROM users WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ message: "User deleted" });
  } catch (err) {
    console.error("❌ Error deleting user:", err.message);
    res.status(500).json({ error: "Database delete error" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
