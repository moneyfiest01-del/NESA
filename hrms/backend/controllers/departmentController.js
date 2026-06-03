const pool = require('../config/db');

exports.getDepartments = async (req, res, next) => {
  try {
    const search = req.query.search || '';
    const [rows] = await pool.query(
      'SELECT * FROM department WHERE department_name LIKE ? ORDER BY department_name ASC',
      [`%${search}%`]
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

exports.getDepartmentById = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM department WHERE department_id = ?', [req.params.id]);
    const department = rows[0];
    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }
    res.json(department);
  } catch (error) {
    next(error);
  }
};

exports.createDepartment = async (req, res, next) => {
  try {
    const { department_name } = req.body;
    if (!department_name) {
      return res.status(400).json({ message: 'Department name is required' });
    }
    const [result] = await pool.query(
      'INSERT INTO department (department_name) VALUES (?)',
      [department_name]
    );
    res.status(201).json({ department_id: result.insertId, department_name });
  } catch (error) {
    next(error);
  }
};

exports.updateDepartment = async (req, res, next) => {
  try {
    const { department_name } = req.body;
    const [result] = await pool.query(
      'UPDATE department SET department_name = ? WHERE department_id = ?',
      [department_name, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Department not found' });
    }
    res.json({ message: 'Department updated' });
  } catch (error) {
    next(error);
  }
};

exports.deleteDepartment = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM department WHERE department_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Department not found' });
    }
    res.json({ message: 'Department deleted' });
  } catch (error) {
    next(error);
  }
};
