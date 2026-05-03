-- ============================================
-- ============================================
-- EMPLOYEE MANAGEMENT SYSTEM - DATABASE SCHEMA
-- ============================================

CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;

-- Admins Table
CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Departments Table
CREATE TABLE IF NOT EXISTS departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Employees Table
CREATE TABLE IF NOT EXISTS employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE,
  phone VARCHAR(20),
  position VARCHAR(100),
  department_id INT,
  hire_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
);

-- Salaries Table
CREATE TABLE IF NOT EXISTS salaries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employee_id INT NOT NULL,
  basic_salary DECIMAL(10, 2) NOT NULL,
  bonus DECIMAL(10, 2) DEFAULT 0,
  deductions DECIMAL(10, 2) DEFAULT 0,
  net_salary DECIMAL(10, 2) NOT NULL,
  pay_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

-- ============================================
-- SEED DATA
-- ============================================

-- Default admin (password: admin123)
INSERT INTO admins (username, password) VALUES 
('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy');

-- Sample Departments
INSERT INTO departments (name, description) VALUES
('Engineering', 'Software and hardware development'),
('HR', 'Human Resources and recruitment'),
('Finance', 'Accounts and financial operations'),
('Marketing', 'Brand and digital marketing'),
('Operations', 'Day-to-day business operations');

-- Sample Employees
INSERT INTO employees (name, email, phone, position, department_id, hire_date) VALUES
('Rahul Sharma', 'rahul@company.com', '9876543210', 'Senior Developer', 1, '2022-03-15'),
('Priya Patel', 'priya@company.com', '9876543211', 'HR Manager', 2, '2021-06-01'),
('Amit Verma', 'amit@company.com', '9876543212', 'Financial Analyst', 3, '2023-01-10'),
('Sneha Gupta', 'sneha@company.com', '9876543213', 'Marketing Lead', 4, '2022-09-20'),
('Ravi Kumar', 'ravi@company.com', '9876543214', 'Operations Head', 5, '2020-11-05');

-- Sample Salaries
INSERT INTO salaries (employee_id, basic_salary, bonus, deductions, net_salary, pay_date) VALUES
(1, 85000, 10000, 5000, 90000, '2024-04-30'),
(2, 70000, 8000, 4000, 74000, '2024-04-30'),
(3, 75000, 9000, 4500, 79500, '2024-04-30'),
(4, 65000, 7000, 3500, 68500, '2024-04-30'),
(5, 90000, 12000, 6000, 96000, '2024-04-30');
