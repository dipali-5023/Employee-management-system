const express = require('express');
const router = express.Router();
const db = require('../db');

// Report: Employees per Department
router.get('/employees-per-department', (req, res) => {
  const sql = `
    SELECT d.name AS department, COUNT(e.id) AS total_employees
    FROM departments d
    LEFT JOIN employees e ON e.department_id = d.id
    GROUP BY d.id, d.name
    ORDER BY total_employees DESC`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Report: Highest Salary per Department
router.get('/highest-salary', (req, res) => {
  const sql = `
    SELECT e.name AS employee, d.name AS department, MAX(s.net_salary) AS highest_salary
    FROM salaries s
    JOIN employees e ON s.employee_id = e.id
    JOIN departments d ON e.department_id = d.id
    GROUP BY d.id, d.name, e.id, e.name
    ORDER BY highest_salary DESC
    LIMIT 10`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Report: Salary Distribution
router.get('/salary-distribution', (req, res) => {
  const sql = `
    SELECT 
      CASE 
        WHEN net_salary < 30000 THEN 'Below 30K'
        WHEN net_salary BETWEEN 30000 AND 60000 THEN '30K - 60K'
        WHEN net_salary BETWEEN 60001 AND 100000 THEN '60K - 1L'
        ELSE 'Above 1L'
      END AS salary_range,
      COUNT(*) AS count
    FROM salaries
    GROUP BY salary_range`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Report: Dashboard stats
router.get('/stats', (req, res) => {
  const queries = {
    totalEmployees: 'SELECT COUNT(*) AS count FROM employees',
    totalDepartments: 'SELECT COUNT(*) AS count FROM departments',
    avgSalary: 'SELECT ROUND(AVG(net_salary), 2) AS avg FROM salaries',
    totalSalaryPaid: 'SELECT SUM(net_salary) AS total FROM salaries'
  };

  Promise.all([
    new Promise((res, rej) => db.query(queries.totalEmployees, (e, r) => e ? rej(e) : res(r[0].count))),
    new Promise((res, rej) => db.query(queries.totalDepartments, (e, r) => e ? rej(e) : res(r[0].count))),
    new Promise((res, rej) => db.query(queries.avgSalary, (e, r) => e ? rej(e) : res(r[0].avg))),
    new Promise((res, rej) => db.query(queries.totalSalaryPaid, (e, r) => e ? rej(e) : res(r[0].total)))
  ]).then(([totalEmployees, totalDepartments, avgSalary, totalSalaryPaid]) => {
    res.json({ totalEmployees, totalDepartments, avgSalary, totalSalaryPaid });
  }).catch(err => res.status(500).json({ error: err.message }));
});

module.exports = router;
