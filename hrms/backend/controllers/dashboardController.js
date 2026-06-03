const pool = require('../config/db');

exports.getStats = async (req, res, next) => {
  try {
    const [[employeeCount]] = await pool.query('SELECT COUNT(*) AS count FROM employee');
    const [[departmentCount]] = await pool.query('SELECT COUNT(*) AS count FROM department');
    const [[positionCount]] = await pool.query('SELECT COUNT(*) AS count FROM `position`');
    const [[userCount]] = await pool.query('SELECT COUNT(*) AS count FROM users');

    res.json({
      totalEmployees: employeeCount.count,
      totalDepartments: departmentCount.count,
      totalPositions: positionCount.count,
      totalUsers: userCount.count,
    });
  } catch (error) {
    next(error);
  }
};
