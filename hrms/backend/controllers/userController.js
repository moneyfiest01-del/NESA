const bcrypt = require('bcryptjs');
const pool = require('../config/db');

exports.getUsers = async (req, res, next) => {
  try {
    const search = req.query.search || '';
    const [rows] = await pool.query(
      `SELECT u.*, e.first_name, e.last_name
       FROM users u
       INNER JOIN employee e ON u.employee_id = e.employee_id
       WHERE u.username LIKE ?
       ORDER BY u.username ASC`,
      [`%${search}%`]
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE user_id = ?', [req.params.id]);
    const user = rows[0];
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

exports.createUser = async (req, res, next) => {
  try {
    const { username, password, employee_id } = req.body;
    if (!username || !password || !employee_id) {
      return res.status(400).json({ message: 'Username, password, and employee are required' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      'INSERT INTO users (username, password, employee_id) VALUES (?, ?, ?)',
      [username, hashedPassword, employee_id]
    );

    res.status(201).json({ user_id: result.insertId, username, employee_id });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Username or employee already has a user account' });
    }
    next(error);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const { username, password, employee_id } = req.body;
    const [existing] = await pool.query('SELECT * FROM users WHERE user_id = ?', [req.params.id]);
    if (!existing[0]) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updatedPassword = password ? await bcrypt.hash(password, 10) : existing[0].password;
    const [result] = await pool.query(
      'UPDATE users SET username = ?, password = ?, employee_id = ? WHERE user_id = ?',
      [username || existing[0].username, updatedPassword, employee_id || existing[0].employee_id, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User updated' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Username or employee already has a user account' });
    }
    next(error);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM users WHERE user_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted' });
  } catch (error) {
    next(error);
  }
};
