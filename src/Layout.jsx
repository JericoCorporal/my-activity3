import { NavLink, Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="layout-container">
      <nav className="navbar">
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          <span>🏠</span> Home
        </NavLink>
        <NavLink 
          to="/price-checker" 
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          <span>💰</span> Price Checker
        </NavLink>
      </nav>
      
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;