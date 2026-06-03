import { useEffect, useState } from 'react';
import api from '../services/api.js';
import DashboardCard from '../components/DashboardCard.jsx';

function DashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/dashboard/stats').then((res) => setStats(res.data));
  }, []);

  if (!stats) {
    return <div className="spinner-border text-primary" role="status"></div>;
  }

  return (
    <div className="container-fluid">
      <h1 className="mb-4">Dashboard</h1>
      <div className="row">
        <DashboardCard title="Total Employees" value={stats.totalEmployees} icon="👥" />
        <DashboardCard title="Total Departments" value={stats.totalDepartments} icon="🏢" />
        <DashboardCard title="Total Positions" value={stats.totalPositions} icon="📌" />
        <DashboardCard title="Total Users" value={stats.totalUsers} icon="🛡️" />
      </div>
      <div className="card mt-4 report-card p-3">
        <h5>HRMS Overview</h5>
        <p>The HRMS centralizes employee, department, position, and user management for DAB Enterprise LTD.</p>
      </div>
    </div>
  );
}

export default DashboardPage;
