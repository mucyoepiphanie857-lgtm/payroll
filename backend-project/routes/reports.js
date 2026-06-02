const express = require("express");
const db = require("../db");
const router = express.Router();

// WEEKLY PAYMENTS
router.get("/weekly", (req, res) => {
  db.query(`
    SELECT * FROM payments
    WHERE WEEK(date) = WEEK(CURDATE())
  `, (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

// MONTHLY PAYMENTS
router.get("/monthly", (req, res) => {
  db.query(`
    SELECT * FROM payments
    WHERE MONTH(date) = MONTH(CURDATE())
  `, (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

module.exports = router;