const pool = require('../config/db');

exports.getPositions = async (req, res, next) => {
  try {
    const search = req.query.search || '';
    const [rows] = await pool.query(
      'SELECT * FROM `position` WHERE position_name LIKE ? ORDER BY position_name ASC',
      [`%${search}%`]
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

exports.getPositionById = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM `position` WHERE position_id = ?', [req.params.id]);
    const position = rows[0];
    if (!position) {
      return res.status(404).json({ message: 'Position not found' });
    }
    res.json(position);
  } catch (error) {
    next(error);
  }
};

exports.createPosition = async (req, res, next) => {
  try {
    const { position_name, required_qualification } = req.body;
    if (!position_name) {
      return res.status(400).json({ message: 'Position name is required' });
    }
    const [result] = await pool.query(
      'INSERT INTO `position` (position_name, required_qualification) VALUES (?, ?)',
      [position_name, required_qualification || null]
    );
    res.status(201).json({ position_id: result.insertId, position_name, required_qualification });
  } catch (error) {
    next(error);
  }
};

exports.updatePosition = async (req, res, next) => {
  try {
    const { position_name, required_qualification } = req.body;
    const [result] = await pool.query(
      'UPDATE `position` SET position_name = ?, required_qualification = ? WHERE position_id = ?',
      [position_name, required_qualification || null, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Position not found' });
    }
    res.json({ message: 'Position updated' });
  } catch (error) {
    next(error);
  }
};

exports.deletePosition = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM `position` WHERE position_id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Position not found' });
    }
    res.json({ message: 'Position deleted' });
  } catch (error) {
    next(error);
  }
};
