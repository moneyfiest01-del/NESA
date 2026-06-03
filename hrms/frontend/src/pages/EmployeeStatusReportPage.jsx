import { useEffect, useState, useMemo } from 'react';
import api from '../services/api.js';

function EmployeeStatusReportPage() {
  const [range, setRange] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reportData, setReportData] = useState({ report: {}, totalOnLeave: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const queryParams = useMemo(() => {
    const params = {};
    if (range !== 'all') {
      params.range = range;
    }
    if (range === 'custom' && startDate && endDate) {
      params.start_date = startDate;
      params.end_date = endDate;
    }
    return params;
  }, [range, startDate, endDate]);

  const fetchReport = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/reports/onleave', { params: queryParams });
      setReportData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load report.');
      setReportData({ report: {}, totalOnLeave: 0 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [queryParams]);

  const handleRangeChange = (selectedRange) => {
    setRange(selectedRange);
    if (selectedRange !== 'custom') {
      setStartDate('');
      setEndDate('');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container-fluid">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start mb-4 gap-3">
        <div>
          <h1 className="mb-2">Employee Status Report</h1>
          <p className="text-muted mb-0">View employees currently on leave by date range.</p>
        </div>
        <button className="btn btn-outline-primary" onClick={handlePrint}>Print Report</button>
      </div>

      <div className="card shadow-sm p-4 mb-4">
        <div className="row gy-3">
          <div className="col-md-4">
            <label className="form-label">Report Range</label>
            <select className="form-select" value={range} onChange={(e) => handleRangeChange(e.target.value)}>
              <option value="all">All</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          {range === 'custom' && (
            <>
              <div className="col-md-4">
                <label className="form-label">Start Date</label>
                <input
                  className="form-control"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">End Date</label>
                <input
                  className="form-control"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </>
          )}
        </div>
      </div>

      <div className="card shadow-sm p-4 report-card" id="print-section">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h5 className="mb-1">Employees on Leave</h5>
            <small className="text-muted">
              {range === 'all' && 'All records'}
              {range === 'daily' && 'Today only'}
              {range === 'weekly' && 'Last 7 days'}
              {range === 'custom' && startDate && endDate && `From ${startDate} to ${endDate}`}
            </small>
          </div>
          <span className="badge bg-primary fs-6">{reportData.totalOnLeave} On Leave</span>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
          </div>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : Object.keys(reportData.report).length === 0 ? (
          <p>No employees currently on leave for this period.</p>
        ) : (
          Object.entries(reportData.report).map(([department, employees]) => (
            <div key={department} className="mb-5">
              <div className="bg-light rounded-3 p-3 mb-3">
                <h6 className="mb-0">Department: {department}</h6>
                <small className="text-muted">Total: {employees.length}</small>
              </div>
              <div className="table-responsive">
                <table className="table table-sm table-borderless align-middle">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Employee</th>
                      <th>Position</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((employee, index) => (
                      <tr key={`${department}-${index}`}>
                        <td>{index + 1}</td>
                        <td>{employee.fullName}</td>
                        <td>{employee.position_name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default EmployeeStatusReportPage;
