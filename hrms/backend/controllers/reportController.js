const pool = require('../config/db');

exports.getOnLeaveReport = async (req, res, next) => {
  try {
    const { range, start_date, end_date } = req.query;
    const conditions = ['e.status = ?'];
    const params = ['On Leave'];

    if (range === 'daily') {
      conditions.push('e.hire_date = ?');
      const today = new Date().toISOString().slice(0, 10);
      params.push(today);
    } else if (range === 'weekly') {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - 6);
      conditions.push('e.hire_date BETWEEN ? AND ?');
      params.push(startDate.toISOString().slice(0, 10), endDate.toISOString().slice(0, 10));
    } else if (start_date && end_date) {
      conditions.push('e.hire_date BETWEEN ? AND ?');
      params.push(start_date, end_date);
    }

    const query = [
      'SELECT d.department_name, e.first_name, e.last_name, p.position_name',
      'FROM employee e',
      'INNER JOIN department d ON e.department_id = d.department_id',
      'INNER JOIN `position` p ON e.position_id = p.position_id',
      `WHERE ${conditions.join(' AND ')}`,
      'ORDER BY d.department_name, e.last_name, e.first_name',
    ].join(' ');

    const [rows] = await pool.query(query, params);

    const report = rows.reduce((acc, item) => {
      const department = item.department_name;
      if (!acc[department]) {
        acc[department] = [];
      }
      acc[department].push({
        fullName: `${item.first_name} ${item.last_name}`,
        position_name: item.position_name,
      });
      return acc;
    }, {});

    res.json({ report, totalOnLeave: rows.length });
  } catch (error) {
    next(error);
  }
};
