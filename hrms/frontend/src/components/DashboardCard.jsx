function DashboardCard({ title, value, icon }) {
  return (
    <div className="col-md-3 mb-3">
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <h6 className="text-muted">{title}</h6>
              <h3>{value}</h3>
            </div>
            <div className="display-6 text-primary">{icon}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardCard;
