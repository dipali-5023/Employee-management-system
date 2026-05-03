const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all salaries
router.get('/', (req, res) => {
  const sql = `
    SELECT s.*, e.name AS employee_name, e.position 
    FROM salaries s 
    JOIN employees e ON s.employee_id = e.id
    ORDER BY s.id DESC`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST add salary
router.post('/', (req, res) => {
  const { employee_id, basic_salary, bonus, deductions, pay_date } = req.body;
  const net_salary = parseFloat(basic_salary) + parseFloat(bonus || 0) - parseFloat(deductions || 0);
  const sql = 'INSERT INTO salaries (employee_id, basic_salary, bonus, deductions, net_salary, pay_date) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [employee_id, basic_salary, bonus, deductions, net_salary, pay_date], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '✅ Salary record added', id: result.insertId });
  });
});

// DELETE salary record
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM salaries WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: '✅ Salary record deleted' });
  });
});

module.exports = router;
