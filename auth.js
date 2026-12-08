const express = require("express");
const router = express.Router();
const db = require("../db");

// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { name, email, mobile, aadhaar, password } = req.body;

    // Check duplicate Aadhaar
    const existing = await db.query(
      "SELECT * FROM users WHERE aadhaar_number = ?",
      [aadhaar]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({ error: "User already exists" });
    }

    const insertResult = await db.run(
      `INSERT INTO users(full_name,email,mobile,aadhaar_number,password,abha_linked)
       VALUES(?,?,?,?,?,?)`,
      [name, email, mobile, aadhaar, password, 1]
    );

    const newUser = await db.get(
      `SELECT * FROM users WHERE user_id = ?`,
      [insertResult.lastID]
    );

    res.json(newUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { aadhaar, password } = req.body;

    const result = await db.query(
      `SELECT * FROM users WHERE aadhaar_number = ? AND password = ?`,
      [aadhaar, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid Aadhaar or Password" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;