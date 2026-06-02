const express = require("express");
const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const SECRET = "garage_secret_key";

const router = express.Router();

// REGISTER
router.post("/register", (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.json({ message: "Fill all fields" });
  }

  const hash = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users(name, password) VALUES(?, ?)",
    [name, hash],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.json({ message: "Registration failed" });
      }
      res.json({ message: "Registered successfully" });
    }
  );
});

// LOGIN
router.post("/login", (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.json({ message: "Fill all fields" });
  }

  db.query("SELECT * FROM users WHERE name=?", [name], (err, result) => {
    if (err) return res.json({ message: "Database error" });
    if (result.length === 0) return res.json({ message: "User not found" });

    const user = result[0];

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.json({ message: "Wrong password" });

    const token = jwt.sign({ id: user.id, name: user.name }, SECRET, { expiresIn: "1d" });

    res.json({ message: "Login successful", token, user: { id: user.id, name: user.name } });
  });
});

module.exports = router;