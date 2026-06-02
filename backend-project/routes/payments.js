const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query("SELECT * FROM payments", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

router.post("/", (req, res) => {
  const { amount, date } = req.body;

  db.query(
    "INSERT INTO payments (amount, date) VALUES (?, ?)",
    [amount, date],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Payment added" });
    }
  );
});

router.put("/:id", (req, res) => {
  const { amount, date } = req.body;

  db.query(
    "UPDATE payments SET amount=?, date=? WHERE id=?",
    [amount, date, req.params.id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Updated" });
    }
  );
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM payments WHERE id=?", [req.params.id], (err) => {
    if (err) return res.json(err);
    res.json({ message: "Deleted" });
  });
});

module.exports = router;