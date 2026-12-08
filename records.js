const express = require("express");
const router = express.Router();
const db = require("../db");

// GET USER RECORDS
router.get("/:user_id", async (req, res) => {
  try {
    const user_id = req.params.user_id;

    const result = await db.query(
      `SELECT 
        mr.record_id,
        mr.user_id,
        mr.doctor_id,
        mr.hospital_id,
        mr.disease_id,
        u.full_name,
        d.name as doctor_name,
        h.name as hospital_name,
        dis.name as disease_name,
        dis.icd_code,
        mr.prescription,
        mr.checkup_date
       FROM medical_records mr
       LEFT JOIN users u ON mr.user_id = u.user_id
       LEFT JOIN doctors d ON mr.doctor_id = d.doctor_id
       LEFT JOIN hospitals h ON mr.hospital_id = h.hospital_id
       LEFT JOIN diseases dis ON mr.disease_id = dis.disease_id
       WHERE mr.user_id = ?
       ORDER BY mr.checkup_date DESC`,
      [user_id]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;