import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="sidebar p-3">
      <h4 className="text-white mb-4">HRMS Menu</h4>
      <nav className="nav flex-column">
        <NavLink className={({isActive}) => 'nav-link mb-2' + (isActive? ' active':'')} to="/dashboard">Dashboard</NavLink>
        <NavLink className={({isActive}) => 'nav-link mb-2' + (isActive? ' active':'')} to="/employees">Employees</NavLink>
        <NavLink className={({isActive}) => 'nav-link mb-2' + (isActive? ' active':'')} to="/departments">Departments</NavLink>
        <NavLink className={({isActive}) => 'nav-link mb-2' + (isActive? ' active':'')} to="/positions">Positions</NavLink>
        <NavLink className={({isActive}) => 'nav-link mb-2' + (isActive? ' active':'')} to="/users">Users</NavLink>
        <NavLink className={({isActive}) => 'nav-link mb-2' + (isActive? ' active':'')} to="/report/onleave">On Leave Report</NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;
