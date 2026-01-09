import { Link } from 'react-router-dom';
import { useAuth, useTheme, useNotifications } from '../../app/store';
import { FaBars, FaBell, FaUser, FaSignOutAlt, FaMoon, FaSun } from 'react-icons/fa';

const Topbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { notifications } = useNotifications();

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
      <div className="container-fluid">
        <button className="btn btn-outline-secondary me-3" onClick={onMenuClick}>
          <FaBars />
        </button>

        <div className="navbar-nav ms-auto">
          <div className="nav-item dropdown">
            <button className="btn btn-outline-secondary position-relative me-2" data-bs-toggle="dropdown">
              <FaBell />
              {unreadCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {unreadCount}
                </span>
              )}
            </button>
            <ul className="dropdown-menu">
              <li><h6 className="dropdown-header">Notifications</h6></li>
              {notifications.slice(0, 5).map(notification => (
                <li key={notification.id}>
                  <a className="dropdown-item" href="#">
                    {notification.message}
                  </a>
                </li>
              ))}
              <li><hr className="dropdown-divider" /></li>
              <li><Link className="dropdown-item" to="/notifications">View All</Link></li>
            </ul>
          </div>

          <button className="btn btn-outline-secondary me-2" onClick={toggleTheme}>
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>

          <div className="nav-item dropdown">
            <button className="btn btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
              <FaUser className="me-1" />
              {user?.name}
            </button>
            <ul className="dropdown-menu">
              <li><Link className="dropdown-item" to={`/${user?.role}/profile`}>Profile</Link></li>
              <li><Link className="dropdown-item" to={`/${user?.role}/settings`}>Settings</Link></li>
              <li><hr className="dropdown-divider" /></li>
              <li><button className="dropdown-item" onClick={handleLogout}><FaSignOutAlt className="me-1" />Logout</button></li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Topbar;
