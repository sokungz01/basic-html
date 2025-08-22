// ----------------- Config area --------------------------
const sqlite3 = require("sqlite3").verbose();
const express = require("express");
const init = require("./init/seedDatabase");

const db = new sqlite3.Database("database.db");

init.seedDatabase(db);

const app = express();

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,PUT,POST,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

app.use(express.json());

const port = 3000;

// ----------------- Coding area --------------------------

app.get("/api/example", (req, res) => {
  res.json({ message: "Hello, this is an example endpint " });
});

// Please help create a endpoint to showing JSON object
// key: message, value: "Hello, This is my endpoint"
// key: firstname, value: your firstname
// key: lastname, value: your lastname
// key: dob, value: your date of birth
// endpoint [GET] /api/hello

app.get("/api/users", (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.post("/api/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const sql = "INSERT INTO users (name, email) VALUES (?, ?);";
  db.run(sql, [name, email], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({ id: this.lastID, name, email });
  });
});

// Please help create a endpoint to showing JSON object
// Get all product
// endpoint [GET] /api/product

// Please help create a endpoint to showing JSON object
// Create new product
// endpoint [post] /api/product

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
