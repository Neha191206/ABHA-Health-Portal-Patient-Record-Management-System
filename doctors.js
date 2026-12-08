const express = require("express");
const router = express.Router();
const db = require("../db");

// GET ALL DOCTORS
router.get("/", async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM doctors ORDER BY name`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET DOCTOR BY ID
router.get("/:id", async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM doctors WHERE doctor_id = ?`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;