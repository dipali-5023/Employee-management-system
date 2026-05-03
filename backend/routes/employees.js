const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all employees
router.get('/', (req, res) => {
  const sql = `
    SELECT e.*, d.name AS department_name 
    FROM employees e 
    LEFT JOIN departments d ON e.department_id = d.id
    ORDER BY e.id DESC`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET single employee
router.get('/:id', (req, res) => {
  db.query('SELECT * FROM employees WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0]);
  });
});

// POST add employee
router.post('/', (req, res) => {
  const { name, email, phone, position, department_id, hire_date } = req.body;
  const sql = 'INSERT INTO employees (name, email, phone, position, department_id, hire_date) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [name, email, phone, position, department_id, hire_date], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '✅ Employee added', id: result.insertId });
  });
});

// PUT update employee
router.put('/:id', (req, res) => {
  const { name, email, phone, position, department_id, hire_date } = req.body;
  const sql = 'UPDATE employees SET name=?, email=?, phone=?, position=?, department_id=?, hire_date=? WHERE id=?';
  db.query(sql, [name, email, phone, position, department_id, hire_date, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '✅ Employee updated' });
  });
});

// DELETE employee
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM employees WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '✅ Employee deleted' });
  });
});

module.exports = router;
