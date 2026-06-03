import { useEffect, useState } from 'react';
import api from '../services/api.js';
import SearchBar from '../components/SearchBar.jsx';

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ username: '', password: '', employee_id: '' });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ username: '', password: '', employee_id: '' });
  const [message, setMessage] = useState('');

  const loadUsers = async (query = '') => {
    const response = await api.get('/users', { params: { search: query } });
    setUsers(response.data);
  };

  useEffect(() => {
    loadUsers();
    api.get('/employees').then((res) => setEmployees(res.data));
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
    loadUsers(value);
  };

  const createUser = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      await api.post('/users', form);
      setForm({ username: '', password: '', employee_id: '' });
      loadUsers(search);
      setMessage('User created successfully');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to create user');
    }
  };

  const startEdit = (user) => {
    setEditingId(user.user_id);
    setEditForm({ username: user.username, password: '', employee_id: user.employee_id });
  };

  const saveEdit = async () => {
    setMessage('');
    try {
      await api.put(`/users/${editingId}`, editForm);
      setEditingId(null);
      setEditForm({ username: '', password: '', employee_id: '' });
      loadUsers(search);
      setMessage('User updated successfully');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to update user');
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    await api.delete(`/users/${id}`);
    loadUsers(search);
  };

  return (
    <div className="container-fluid">
      <h1 className="mb-4">Users</h1>
      <div className="card shadow-sm p-3 mb-4">
        {message && <div className="alert alert-info">{message}</div>}
        <form className="row g-3" onSubmit={createUser}>
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Username"
              value={form.username}
              onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              required
            />
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              value={form.employee_id}
              onChange={(e) => setForm((prev) => ({ ...prev, employee_id: e.target.value }))}
              required
            >
              <option value="">Select employee</option>
              {employees.map((employee) => (
                <option key={employee.employee_id} value={employee.employee_id}>
                  {employee.first_name} {employee.last_name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" type="submit">Create User</button>
          </div>
        </form>
      </div>
      <SearchBar value={search} onChange={handleSearch} placeholder="Search users by username" />
      <div className="table-responsive bg-white shadow-sm rounded p-3">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Username</th>
              <th>Employee</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr><td colSpan="3" className="text-center">No users found.</td></tr>
            ) : (
              users.map((user) => (
                <tr key={user.user_id}>
                  <td>
                    {editingId === user.user_id ? (
                      <input
                        className="form-control"
                        value={editForm.username}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, username: e.target.value }))}
                      />
                    ) : (
                      user.username
                    )}
                  </td>
                  <td>{user.first_name} {user.last_name}</td>
                  <td>
                    {editingId === user.user_id ? (
                      <>
                        <button className="btn btn-sm btn-success me-2" onClick={saveEdit}>Save</button>
                        <button className="btn btn-sm btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(user)}>Edit</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => deleteUser(user.user_id)}>Delete</button>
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

export default UsersPage;
