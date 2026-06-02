const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query("SELECT * FROM services", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

router.post("/", (req, res) => {
  const { vehicle_id, technician_id, service_name, date } = req.body;

  db.query(
    "INSERT INTO services (vehicle_id, technician_id, service_name, date) VALUES (?, ?, ?, ?)",
    [vehicle_id, technician_id, service_name, date],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Service added" });
    }
  );
});

router.put("/:id", (req, res) => {
  const { service_name, date } = req.body;

  db.query(
    "UPDATE services SET service_name=?, date=? WHERE id=?",
    [service_name, date, req.params.id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Updated" });
    }
  );
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM services WHERE id=?", [req.params.id], (err) => {
    if (err) return res.json(err);
    res.json({ message: "Deleted" });
  });
});

module.exports = router;