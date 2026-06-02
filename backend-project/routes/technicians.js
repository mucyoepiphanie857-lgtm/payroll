const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query("SELECT * FROM technicians", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

router.post("/", (req, res) => {
  const { name, skill } = req.body;

  db.query(
    "INSERT INTO technicians (name, skill) VALUES (?, ?)",
    [name, skill],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Technician added" });
    }
  );
});

router.put("/:id", (req, res) => {
  const { name, skill } = req.body;

  db.query(
    "UPDATE technicians SET name=?, skill=? WHERE id=?",
    [name, skill, req.params.id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Updated" });
    }
  );
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM technicians WHERE id=?", [req.params.id], (err) => {
    if (err) return res.json(err);
    res.json({ message: "Deleted" });
  });
});

module.exports = router;