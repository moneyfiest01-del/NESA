CREATE DATABASE IF NOT EXISTS hrms;
USE hrms;

CREATE TABLE IF NOT EXISTS department (
    department_id INT AUTO_INCREMENT PRIMARY KEY,
    department_name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS `position` (
    position_id INT AUTO_INCREMENT PRIMARY KEY,
    position_name VARCHAR(100) NOT NULL,
    required_qualification VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS employee (
    employee_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    gender ENUM('Male','Female') NOT NULL,
    date_of_birth DATE NOT NULL,
    email VARCHAR(150) UNIQUE,
    telephone VARCHAR(20),
    address TEXT,
    hire_date DATE,
    status ENUM('On Leave','Left','Blacklisted','Deceased','On Mission') NOT NULL,
    department_id INT NOT NULL,
    position_id INT NOT NULL,
    FOREIGN KEY (department_id)
      REFERENCES department(department_id)
      ON UPDATE CASCADE
      ON DELETE RESTRICT,
    FOREIGN KEY (position_id)
      REFERENCES `position`(position_id)
      ON UPDATE CASCADE
      ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    employee_id INT UNIQUE NOT NULL,
    FOREIGN KEY (employee_id)
      REFERENCES employee(employee_id)
      ON UPDATE CASCADE
      ON DELETE RESTRICT
);

INSERT INTO department (department_name) VALUES
('Finance'),
('Human Resources'),
('Sales'),
('Procurement'),
('Operations');

INSERT INTO `position` (position_name, required_qualification) VALUES
('Accountant', 'Bachelor of Accounting'),
('HR Manager', 'Bachelor of Human Resource Management'),
('Sales Executive', 'Diploma in Sales'),
('Procurement Officer', 'Diploma in Procurement'),
('Site Supervisor', 'Diploma in Civil Engineering');

INSERT INTO employee (first_name, last_name, gender, date_of_birth, email, telephone, address, hire_date, status, department_id, position_id) VALUES
('John', 'Doe', 'Male', '1988-03-15', 'john.doe@dabenterprise.rw', '0788000001', 'Kigali, Rwanda', '2022-01-10', 'On Leave', 1, 1),
('Jane', 'Smith', 'Female', '1990-06-20', 'jane.smith@dabenterprise.rw', '0788000002', 'Kigali, Rwanda', '2021-09-15', 'On Mission', 2, 2),
('Peter', 'Brown', 'Male', '1985-11-05', 'peter.brown@dabenterprise.rw', '0788000003', 'Kigali, Rwanda', '2020-05-20', 'On Leave', 2, 2),
('Alice', 'Niyonsaba', 'Female', '1992-08-12', 'alice.niyonsaba@dabenterprise.rw', '0788000004', 'Kigali, Rwanda', '2023-03-08', 'On Mission', 3, 3);

-- Note: Add users with bcrypt hashed passwords after creating employee accounts.
