const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET ALL
router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM people');
  res.json(result.rows);
});

// GET ONE
router.get('/:id', async (req, res) => {
  const result = await pool.query('SELECT * FROM people WHERE id=$1', [req.params.id]);
  res.json(result.rows[0]);
});

// CREATE
router.post('/', async (req, res) => {
  const { full_name, email } = req.body;

  if (!full_name || !email) {
    return res.status(400).json({ error: "VALIDATION_ERROR" });
  }

  try {
    const result = await pool.query(
      'INSERT INTO people(full_name, email) VALUES($1,$2) RETURNING *',
      [full_name, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(409).json({ error: "EMAIL_ALREADY_EXISTS" });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  const { full_name, email } = req.body;

  const result = await pool.query(
    'UPDATE people SET full_name=$1, email=$2 WHERE id=$3 RETURNING *',
    [full_name, email, req.params.id]
  );

  res.json(result.rows[0]);
});

// DELETE
router.delete('/:id', async (req, res) => {
  await pool.query('DELETE FROM people WHERE id=$1', [req.params.id]);
  res.json({ message: "Deleted" });
});

module.exports = router;