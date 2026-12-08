const express = require("express");
const router = express.Router();
const db = require("../db");

// GET ALL HOSPITALS
router.get("/", async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM hospitals ORDER BY name`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET HOSPITAL BY ID
router.get("/:id", async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM hospitals WHERE hospital_id = ?`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Hospital not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;