import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import SearchBar from '../components/SearchBar.jsx';

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');

  const loadEmployees = async (query = '') => {
    const response = await api.get('/employees', { params: { search: query } });
    setEmployees(response.data);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
    loadEmployees(value);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    await api.delete(`/employees/${id}`);
    setEmployees((prev) => prev.filter((employee) => employee.employee_id !== id));
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>Employees</h1>
        <Link to="/employees/add" className="btn btn-primary">Add Employee</Link>
      </div>
      <SearchBar value={search} onChange={handleSearch} placeholder="Search employees by name, email, or telephone" />
      <div className="table-responsive bg-white shadow-sm rounded p-3">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Full Name</th>
              <th>Gender</th>
              <th>Email</th>
              <th>Telephone</th>
              <th>Department</th>
              <th>Position</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr><td colSpan="8" className="text-center">No employees found.</td></tr>
            ) : (
              employees.map((employee) => (
                <tr key={employee.employee_id}>
                  <td>{employee.first_name} {employee.last_name}</td>
                  <td>{employee.gender}</td>
                  <td>{employee.email}</td>
                  <td>{employee.telephone}</td>
                  <td>{employee.department_name}</td>
                  <td>{employee.position_name}</td>
                  <td>{employee.status}</td>
                  <td>
                    <Link to={`/employees/edit/${employee.employee_id}`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(employee.employee_id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeesPage;
