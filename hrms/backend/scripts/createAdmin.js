const readline = require('readline');
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(q) {
  return new Promise((resolve) => rl.question(q, resolve));
}

(async () => {
  try {
    const username = (await question('Admin username (default: admin): ')) || 'admin';
    const password = (await question('Admin password (default: Admin@123): ')) || 'Admin@123';
    const employeeIdInput = (await question('Employee ID to link (existing employee_id, default 1): ')) || '1';
    const employee_id = parseInt(employeeIdInput, 10);

    console.log('Hashing password...');
    const hashed = await bcrypt.hash(password, 10);

    const [result] = await pool.query('INSERT INTO users (username, password, employee_id) VALUES (?, ?, ?)', [username, hashed, employee_id]);
    console.log('Admin created with user_id:', result.insertId);
  } catch (err) {
    console.error('Error creating admin:', err.message || err);
  } finally {
    rl.close();
    process.exit(0);
  }
})();
