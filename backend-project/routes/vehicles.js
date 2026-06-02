const express = require("express");
const router = express.Router();
const db = require("../db");


// 📥 GET ALL VEHICLES
router.get("/", (req, res) => {
  db.query("SELECT * FROM vehicles", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});


// 📥 GET SINGLE VEHICLE
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM vehicles WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.json(err);
      res.json(result[0]);
    }
  );
});


// ➕ CREATE VEHICLE
router.post("/", (req, res) => {
  const { name, plate } = req.body;

  db.query(
    "INSERT INTO vehicles (name, plate) VALUES (?, ?)",
    [name, plate],
    (err, result) => {
      if (err) return res.json(err);
      res.json({ message: "Vehicle added", id: result.insertId });
    }
  );
});


// ✏️ UPDATE VEHICLE
router.put("/:id", (req, res) => {
  const { name, plate } = req.body;

  db.query(
    "UPDATE vehicles SET name=?, plate=? WHERE id=?",
    [name, plate, req.params.id],
    (err, result) => {
      if (err) return res.json(err);
      res.json({ message: "Vehicle updated" });
    }
  );
});


// ❌ DELETE VEHICLE
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM vehicles WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.json(err);
      res.json({ message: "Vehicle deleted" });
    }
  );
});


// 📦 EXPORT ROUTER
module.exports = router;