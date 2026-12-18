
function Header() {
    return (
        <header className="dashboard-header">

            <div>
                <h1>Dashboard</h1>
                <p>Welcome back! Here's your business overview.</p>
            </div>

            <div className="user-profile">
                <div className="user-avatar">A</div>
                <div>
                    <h4>Admin User</h4>
                    <span>Administrator</span>
                </div>
            </div>

        </header>
    );
}

export default Header;
