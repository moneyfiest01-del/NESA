import { useEffect, useState } from 'react';
import api from '../services/api.js';
import SearchBar from '../components/SearchBar.jsx';

function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  const loadDepartments = async (query = '') => {
    const response = await api.get('/departments', { params: { search: query } });
    setDepartments(response.data);
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
    loadDepartments(value);
  };

  const addDepartment = async (event) => {
    event.preventDefault();
    await api.post('/departments', { department_name: name });
    setName('');
    loadDepartments(search);
  };

  const startEdit = (department) => {
    setEditingId(department.department_id);
    setEditingName(department.department_name);
  };

  const saveEdit = async () => {
    await api.put(`/departments/${editingId}`, { department_name: editingName });
    setEditingId(null);
    setEditingName('');
    loadDepartments(search);
  };

  const deleteDepartment = async (id) => {
    if (!window.confirm('Delete this department?')) return;
    await api.delete(`/departments/${id}`);
    loadDepartments(search);
  };

  return (
    <div className="container-fluid">
      <h1 className="mb-4">Departments</h1>
      <div className="card shadow-sm p-3 mb-4">
        <form className="row g-3" onSubmit={addDepartment}>
          <div className="col-md-9">
            <input
              className="form-control"
              placeholder="New department name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="col-md-3">
            <button className="btn btn-primary w-100" type="submit">Create Department</button>
          </div>
        </form>
      </div>
      <SearchBar value={search} onChange={handleSearch} placeholder="Search departments" />
      <div className="table-responsive bg-white shadow-sm rounded p-3">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Department Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.length === 0 ? (
              <tr><td colSpan="2" className="text-center">No departments found.</td></tr>
            ) : (
              departments.map((department) => (
                <tr key={department.department_id}>
                  <td>
                    {editingId === department.department_id ? (
                      <input
                        className="form-control"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                      />
                    ) : (
                      department.department_name
                    )}
                  </td>
                  <td>
                    {editingId === department.department_id ? (
                      <>
                        <button className="btn btn-sm btn-success me-2" onClick={saveEdit}>Save</button>
                        <button className="btn btn-sm btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(department)}>Edit</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => deleteDepartment(department.department_id)}>Delete</button>
                      </>
                    )}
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

export default DepartmentsPage;
