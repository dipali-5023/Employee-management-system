const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all departments
router.get('/', (req, res) => {
  db.query('SELECT * FROM departments ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST add department
router.post('/', (req, res) => {
  const { name, description } = req.body;
  db.query('INSERT INTO departments (name, description) VALUES (?, ?)', [name, description], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '✅ Department added', id: result.insertId });
  });
});

// PUT update department
router.put('/:id', (req, res) => {
  const { name, description } = req.body;
  db.query('UPDATE departments SET name=?, description=? WHERE id=?', [name, description, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '✅ Department updated' });
  });
});

// DELETE department
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM departments WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '✅ Department deleted' });
  });
});

module.exports = router;
