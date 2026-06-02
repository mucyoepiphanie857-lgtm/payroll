const express = require("express");
const router = express.Router();
const db = require("../db");


// GET ALL USERS
router.get("/", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});


// GET ONE USER
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM users WHERE id=?", [req.params.id], (err, result) => {
    if (err) return res.json(err);
    res.json(result[0]);
  });
});


// CREATE USER
router.post("/", (req, res) => {
  const { name, email } = req.body;

  db.query(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    (err, result) => {
      if (err) return res.json(err);
      res.json({ message: "User created" });
    }
  );
});


// UPDATE USER
router.put("/:id", (req, res) => {
  const { name, email } = req.body;

  db.query(
    "UPDATE users SET name=?, email=? WHERE id=?",
    [name, email, req.params.id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "User updated" });
    }
  );
});


// DELETE USER
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM users WHERE id=?", [req.params.id], (err) => {
    if (err) return res.json(err);
    res.json({ message: "User deleted" });
  });
});

module.exports = router;