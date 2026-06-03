import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';

const statuses = ['On Leave', 'Left', 'Blacklisted', 'Deceased', 'On Mission'];

function AddEmployeePage() {
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    gender: 'Male',
    date_of_birth: '',
    email: '',
    telephone: '',
    address: '',
    hire_date: '',
    status: 'On Leave',
    department_id: '',
    position_id: '',
  });
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/departments').then((res) => setDepartments(res.data));
    api.get('/positions').then((res) => setPositions(res.data));
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await api.post('/employees', form);
      navigate('/employees');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create employee');
    }
  };

  return (
    <div className="container-fluid">
      <h1 className="mb-4">Add Employee</h1>
      <div className="card shadow-sm p-4">
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">First Name</label>
              <input className="form-control" name="first_name" value={form.first_name} onChange={handleChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Last Name</label>
              <input className="form-control" name="last_name" value={form.last_name} onChange={handleChange} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Gender</label>
              <select className="form-select" name="gender" value={form.gender} onChange={handleChange} required>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Date of Birth</label>
              <input type="date" className="form-control" name="date_of_birth" value={form.date_of_birth} onChange={handleChange} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Hire Date</label>
              <input type="date" className="form-control" name="hire_date" value={form.hire_date} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Telephone</label>
              <input className="form-control" name="telephone" value={form.telephone} onChange={handleChange} />
            </div>
            <div className="col-md-12">
              <label className="form-label">Address</label>
              <textarea className="form-control" name="address" value={form.address} onChange={handleChange} rows="2" />
            </div>
            <div className="col-md-4">
              <label className="form-label">Status</label>
              <select className="form-select" name="status" value={form.status} onChange={handleChange} required>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Department</label>
              <select className="form-select" name="department_id" value={form.department_id} onChange={handleChange} required>
                <option value="">Select department</option>
                {departments.map((department) => (
                  <option key={department.department_id} value={department.department_id}>{department.department_name}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Position</label>
              <select className="form-select" name="position_id" value={form.position_id} onChange={handleChange} required>
                <option value="">Select position</option>
                {positions.map((position) => (
                  <option key={position.position_id} value={position.position_id}>{position.position_name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4">
            <button className="btn btn-primary me-2" type="submit">Save Employee</button>
            <button type="button" className="btn btn-secondary" onClick={() => window.history.back()}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddEmployeePage;
