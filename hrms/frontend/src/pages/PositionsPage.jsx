import { useEffect, useState } from 'react';
import api from '../services/api.js';
import SearchBar from '../components/SearchBar.jsx';

function PositionsPage() {
  const [positions, setPositions] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ position_name: '', required_qualification: '' });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ position_name: '', required_qualification: '' });

  const loadPositions = async (query = '') => {
    const response = await api.get('/positions', { params: { search: query } });
    setPositions(response.data);
  };

  useEffect(() => {
    loadPositions();
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
    loadPositions(value);
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    await api.post('/positions', form);
    setForm({ position_name: '', required_qualification: '' });
    loadPositions(search);
  };

  const startEdit = (position) => {
    setEditingId(position.position_id);
    setEditForm({ position_name: position.position_name, required_qualification: position.required_qualification || '' });
  };

  const saveEdit = async () => {
    await api.put(`/positions/${editingId}`, editForm);
    setEditingId(null);
    setEditForm({ position_name: '', required_qualification: '' });
    loadPositions(search);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this position?')) return;
    await api.delete(`/positions/${id}`);
    loadPositions(search);
  };

  return (
    <div className="container-fluid">
      <h1 className="mb-4">Positions</h1>
      <div className="card shadow-sm p-3 mb-4">
        <form className="row g-3" onSubmit={handleCreate}>
          <div className="col-md-4">
            <input
              className="form-control"
              placeholder="Position name"
              value={form.position_name}
              onChange={(e) => setForm((prev) => ({ ...prev, position_name: e.target.value }))}
              required
            />
          </div>
          <div className="col-md-5">
            <input
              className="form-control"
              placeholder="Required qualification"
              value={form.required_qualification}
              onChange={(e) => setForm((prev) => ({ ...prev, required_qualification: e.target.value }))}
            />
          </div>
          <div className="col-md-3">
            <button className="btn btn-primary w-100" type="submit">Add Position</button>
          </div>
        </form>
      </div>
      <SearchBar value={search} onChange={handleSearch} placeholder="Search positions" />
      <div className="table-responsive bg-white shadow-sm rounded p-3">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Position Name</th>
              <th>Required Qualification</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {positions.length === 0 ? (
              <tr><td colSpan="3" className="text-center">No positions found.</td></tr>
            ) : (
              positions.map((position) => (
                <tr key={position.position_id}>
                  <td>
                    {editingId === position.position_id ? (
                      <input
                        className="form-control"
                        value={editForm.position_name}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, position_name: e.target.value }))}
                      />
                    ) : (
                      position.position_name
                    )}
                  </td>
                  <td>
                    {editingId === position.position_id ? (
                      <input
                        className="form-control"
                        value={editForm.required_qualification}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, required_qualification: e.target.value }))}
                      />
                    ) : (
                      position.required_qualification
                    )}
                  </td>
                  <td>
                    {editingId === position.position_id ? (
                      <>
                        <button className="btn btn-sm btn-success me-2" onClick={saveEdit}>Save</button>
                        <button className="btn btn-sm btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(position)}>Edit</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(position.position_id)}>Delete</button>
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

export default PositionsPage;
