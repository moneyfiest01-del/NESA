const pool = require('../config/db');

exports.getEmployees = async (req, res, next) => {
  try {
    const search = req.query.search || '';
    const [rows] = await pool.query(
      'SELECT e.*, d.department_name, p.position_name'
      + ' FROM employee e'
      + ' INNER JOIN department d ON e.department_id = d.department_id'
      + ' INNER JOIN `position` p ON e.position_id = p.position_id'
      + ' WHERE e.first_name LIKE ? OR e.last_name LIKE ? OR e.email LIKE ? OR e.telephone LIKE ?'
      + ' ORDER BY e.last_name ASC, e.first_name ASC',
      [`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`]
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

exports.getEmployeeById = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM employee WHERE employee_id = ?', [req.params.id]);
    const employee = rows[0];
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    next(error);
  }
};

exports.createEmployee = async (req, res, next) => {
  try {
    const {
      first_name,
      last_name,
      gender,
      date_of_birth,
      email,
      telephone,
      address,
      hire_date,
      status,
      department_id,
      position_id,
    } = req.body;

    if (!first_name || !last_name || !gender || !date_of_birth || !status || !department_id || !position_id) {
      return res.status(400).json({ message: 'Required employee fields are missing' });
    }

    const [result] = await pool.query(
      `INSERT INTO employee
      (first_name, last_name, gender, date_of_birth, email, telephone, address, hire_date, status, department_id, position_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        first_name,
        last_name,
        gender,
        date_of_birth,
        email || null,
        telephone || null,
        address || null,
        hire_date || null,
        status,
        department_id,
        position_id,
      ]
    );

    res.status(201).json({ employee_id: result.insertId });
  } catch (error) {
    next(error);
  }
};

exports.updateEmployee = async (req, res, next) => {
  try {
    const {
      first_name,
      last_name,
      gender,
      date_of_birth,
      email,
      telephone,
      address,
      hire_date,
      status,
      department_id,
      position_id,
    } = req.body;

    const [result] = await pool.query(
      `UPDATE employee SET first_name = ?, last_name = ?, gender = ?, date_of_birth = ?, email = ?, telephone = ?, address = ?, hire_date = ?, status = ?, department_id = ?, position_id = ?
       WHERE employee_id = ?`,
      [
        first_name,
        last_name,
        gender,
        date_of_birth,
        email || null,
        telephone || null,
        address || null,
        hire_date || null,
        status,
        department_id,
        position_id,
        req.params.id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ message: 'Employee updated' });
  } catch (error) {
    next(error);
  }
};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM employee WHERE employee_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json({ message: 'Employee deleted' });
  } catch (error) {
    next(error);
  }
};
