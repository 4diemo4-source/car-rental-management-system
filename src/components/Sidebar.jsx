
import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <h2>CAR RENTAL</h2>
                <span>Management System</span>
            </div>

            <nav className="sidebar-nav">

                <p className="nav-heading">MAIN MENU</p>

                <NavLink to="/" end className="nav-item">
                    Dashboard
                </NavLink>

                <NavLink to="/customers" className="nav-item">
                    Customers
                </NavLink>

                <NavLink to="/vehicles" className="nav-item">
                    Vehicles
                </NavLink>

                <NavLink to="/branches" className="nav-item">
                    Branches
                </NavLink>

                <NavLink to="/employees" className="nav-item">
                    Employees
                </NavLink>

                <p className="nav-heading">OPERATIONS</p>

                <NavLink to="/rentals" className="nav-item">
                    Rental Contracts
                </NavLink>

                <NavLink to="/insurance" className="nav-item">
                    Insurance
                </NavLink>

                <NavLink to="/maintenance" className="nav-item">
                    Maintenance
                </NavLink>

            </nav>

        </aside>
    );
}

export default Sidebar;
